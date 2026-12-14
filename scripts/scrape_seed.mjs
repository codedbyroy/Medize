#!/usr/bin/env node
/**
 * scripts/scrape_seed.mjs — Medize reproducible data scraper / normalizer.
 *
 * Phase 1: a deterministic, structured public-source catalog (official scheme
 * & government portals listed in SOURCES below) is normalized into Cloudflare
 * D1 seed SQL (db/seed.sql).
 *
 *   node scripts/scrape_seed.mjs           # (re)generate db/seed.sql
 *   node scripts/scrape_seed.mjs --check   # verify db/seed.sql is up to date
 *
 * The output is byte-for-byte reproducible: no timestamps, no randomness —
 * every value derives from the catalog below through the normalizer helpers.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_FILE = path.join(ROOT, 'db', 'seed.sql');

// ---------------------------------------------------------------------------
// Structured public-source catalog (provenance)
// ---------------------------------------------------------------------------

const SOURCES = {
  pmjay: { id: 'pmjay', label: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY)', url: 'https://pmjay.gov.in', category: 'scheme' },
  cghs: { id: 'cghs', label: 'Central Government Health Scheme (CGHS)', url: 'https://cghs.gov.in', category: 'scheme' },
  echs: { id: 'echs', label: 'Ex-Servicemen Contributory Health Scheme (ECHS)', url: 'https://echs.mod.gov.in', category: 'scheme' },
  esic: { id: 'esic', label: "Employees' State Insurance Scheme (ESIC)", url: 'https://www.esic.nic.in', category: 'scheme' },
  janaushadhi: { id: 'janaushadhi', label: 'Pradhan Mantri Bhartiya Janaushadhi Pariyojana (PMBJK)', url: 'https://janaushadhi.gov.in', category: 'facility' },
  mohfw: { id: 'mohfw', label: 'Ministry of Health & Family Welfare, Government of India', url: 'https://main.mohfw.gov.in', category: 'government' },
  erss: { id: 'erss', label: 'Emergency Response Support System (112), MHA', url: 'https://www.mha.gov.in', category: 'helpline' },
  telemanas: { id: 'telemanas', label: 'Tele-MANAS Mental Health Helpline, MoHFW', url: 'https://telemanas.mohfw.gov.in', category: 'helpline' },
  swasthyasathi: { id: 'swasthyasathi', label: 'Swasthya Sathi, Government of West Bengal', url: 'https://swasthyasathi.gov.in', category: 'scheme' },
  swasthya_ka: { id: 'swasthya_ka', label: 'Department of Health & Family Welfare, Karnataka', url: 'https://swasthya.karnataka.gov.in', category: 'government' },
  swasthya_kl: { id: 'swasthya_kl', label: 'Department of Health & Family Welfare, Kerala', url: 'https://swasthya.kerala.gov.in', category: 'government' },
  arogya_mh: { id: 'arogya_mh', label: 'Department of Public Health, Maharashtra', url: 'https://arogya.maharashtra.gov.in', category: 'government' },
  swasthya_rj: { id: 'swasthya_rj', label: 'Department of Medical & Health, Rajasthan', url: 'https://swasthya.rajasthan.gov.in', category: 'government' },
};

// ---------------------------------------------------------------------------
// Normalizer helpers (pure, deterministic)
// ---------------------------------------------------------------------------

/** URL/ID slug: lowercase alphanumerics joined by '-'. */
export function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/** Escape a value as an SQL string literal (doubles single quotes). */
export function sqlStr(value) {
  if (value === null || value === undefined) return 'NULL';
  return `'${String(value).replace(/'/g, "''")}'`;
}

/**
 * Verified, publicly-published facility phone numbers.
 *
 * Medize never derives, hashes or invents a phone number for a facility: an
 * unverified number presented as a tappable `tel:` link sends families to a
 * stranger. Only numbers that are published by the facility or its government
 * portal are listed here, keyed by facility id. Every other facility has
 * `phone: null` and the UI points visitors at the verified emergency helpline
 * (108 / 102 / 112 / 104 / 14555) plus a Google Maps search for directions.
 */
const VERIFIED_FACILITY_PHONES = {
  // Kerala — Government Medical College, Thiruvananthapuram (official switchboard).
  'fac_kl_hospital_government-medical-college-thiruvananthapuram': '0471-2528300',
  // Kerala — Government Medical College, Kozhikode (official switchboard).
  'fac_kl_hospital_government-medical-college-kozhikode': '0495-2350200',
};

/** The verified phone for a facility id, or null. Never synthesized. */
export function verifiedPhone(facilityId) {
  return VERIFIED_FACILITY_PHONES[facilityId] ?? null;
}

/** Canonical uppercase state/UT code (already uppercase in the catalog; defensive). */
export function normalizeStateCode(code) {
  return String(code).trim().toUpperCase();
}

/** Parse a documents/checklist JSON column back into an array (validation helper). */
export function parseChecklist(json) {
  const parsed = JSON.parse(json);
  if (!Array.isArray(parsed)) throw new Error('checklist is not an array');
  for (const item of parsed) {
    if (typeof item.id !== 'string' || typeof item.en !== 'string' || typeof item.hi !== 'string' || typeof item.required !== 'boolean') {
      throw new Error(`invalid checklist item: ${JSON.stringify(item)}`);
    }
  }
  return parsed;
}

// ---------------------------------------------------------------------------
// Document (checklist) templates
// ---------------------------------------------------------------------------

const DOC = {
  aadhaar: { id: 'aadhaar', en: 'Aadhaar card of the beneficiary', hi: 'लाभार्थी का आधार कार्ड', required: true },
  ration: { id: 'ration_card', en: 'Ration card / family identity card', hi: 'राशन कार्ड / पारिवारिक पहचान पत्र', required: true },
  pmjayId: { id: 'pmjay_family_id', en: 'PM-JAY family ID / SECC list reference', hi: 'पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ', required: true },
  income: { id: 'income_certificate', en: 'Income / BPL certificate (if requested)', hi: 'आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)', required: false },
  mobile: { id: 'mobile_number', en: 'Mobile number linked with Aadhaar', hi: 'आधार से जुड़ा मोबाइल नंबर', required: false },
  cghsCard: { id: 'cghs_card', en: 'CGHS card / CGHS beneficiary index number', hi: 'सीजीएचएस कार्ड / लाभार्थी अनुक्रमांक', required: true },
  cghsReferral: { id: 'wellness_referral', en: 'Referral slip from CGHS Wellness Centre', hi: 'सीजीएचएस कल्याण केंद्र का रेफरल पर्चा', required: true },
  ppo: { id: 'ppo', en: 'Pension Payment Order (for pensioners)', hi: 'पेंशन भुगतान आदेश (पेंशनभोगियों हेतु)', required: false },
  prescription: { id: 'prescription_reports', en: 'Prescription and investigation reports', hi: 'पर्चा एवं जाँच रिपोर्ट', required: true },
  echsCard: { id: 'echs_card', en: 'ECHS membership / smart card', hi: 'ईसीएचएस सदस्यता / स्मार्ट कार्ड', required: true },
  discharge: { id: 'discharge_summary', en: 'Discharge summary (previous admissions)', hi: 'डिस्चार्ज सारांश (पूर्व भर्ती)', required: false },
  serviceRecord: { id: 'service_record_ppo', en: 'Discharge certificate / PPO', hi: 'सेवा निवृत्ति प्रमाणपत्र / पीपीओ', required: false },
  pehchan: { id: 'pehchan_ip_card', en: 'Pehchan card / Insured Person (IP) number', hi: 'पहचान कार्ड / बीमित व्यक्ति (आईपी) संख्या', required: true },
  esicReferral: { id: 'esic_referral', en: 'Referral form from ESIC dispensary', hi: 'ईएसआईसी औषधालय का रेफरल फॉर्म', required: true },
  declaration: { id: 'self_declaration', en: 'Self-declaration of eligibility', hi: 'पात्रता की स्व-घोषणा', required: false },
  familyCard: { id: 'family_health_card', en: 'State scheme smart card / e-card', hi: 'राज्य योजना स्मार्ट कार्ड / ई-कार्ड', required: true },
  residence: { id: 'residence_proof', en: 'Proof of residence', hi: 'निवास प्रमाण', required: true },
  riceCard: { id: 'rice_white_card', en: 'Rice card / white card (no-income household)', hi: 'चावल / श्वेत कार्ड (आय-रहित परिवार)', required: true },
  bpl: { id: 'bpl_antdodaya_card', en: 'BPL / Antyodaya ration card', hi: 'बीपीएल / अंत्योदय राशन कार्ड', required: true },
  janAadhaar: { id: 'jan_aadhaar', en: 'Jan Aadhaar card', hi: 'जन आधार कार्ड', required: true },
  bank: { id: 'bank_passbook', en: 'Bank passbook of the primary member', hi: 'मुख्य सदस्य की बैंक पासबुक', required: true },
  swasthyaSathi: { id: 'swasthya_sathi_card', en: 'Swasthya Sathi card', hi: 'स्वास्थ्य साथी कार्ड', required: true },
  bsky: { id: 'bsky_smart_card', en: 'BSKY smart card', hi: 'बीएसकेवाई स्मार्ट कार्ड', required: true },
  ujjwalaProof: { id: 'ujjwala_destitution_proof', en: 'Proof of destitution / widowhood (as applicable)', hi: 'निर्धनता / विधवावस्था का प्रमाण (लागू होने पर)', required: true },
  ppp: { id: 'parivar_pehchan_patra', en: 'Parivar Pehchan Patra (PPP)', hi: 'पारिवारिक पहचान पत्र (पीपीपी)', required: true },
  sehat: { id: 'sehat_card', en: 'Ayushman Sehat card', hi: 'आयुष्मान सेहत कार्ड', required: true },
  goaResidence: { id: 'goa_residence_income', en: 'Goa residence + income proof', hi: 'गोवा निवास + आय प्रमाण', required: true },
  donorId: { id: 'donor_photo_id', en: "Donor's photo ID proof", hi: 'दाता का फोटो पहचान पत्र', required: true },
  bloodRequisition: { id: 'blood_requisition_slip', en: 'Blood requisition slip from the hospital', hi: 'अस्पताल से रक्त आवेदन पर्ची', required: true },
  otcPrescription: { id: 'doctor_prescription', en: "Doctor's prescription (required for scheduled medicines)", hi: 'डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)', required: false },
};

const docs = (...keys) => keys.map((k) => DOC[k]);

// ---------------------------------------------------------------------------
// Schemes — central (4) + major state schemes
// ---------------------------------------------------------------------------

const NATIONAL_SCHEMES = [
  {
    id: 'sch_pmjay',
    code: 'PMJAY',
    nameEn: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    nameHi: 'प्रधानमंत्री जन आरोग्य योजना (पीएम-जेएवाई)',
    level: 'central',
    stateCode: null,
    descriptionEn: 'Flagship Ayushman Bharat scheme providing cashless secondary and tertiary hospitalisation cover to deprived families, delivered through empanelled public and private hospitals.',
    descriptionHi: 'आयुष्मान भारत की प्रमुख योजना, जो वंचित परिवारों को सूचीबद्ध सार्वजनिक एवं निजी अस्पतालों में नकदी-रहित द्वितीयक एवं तृतीयक उपचार प्रदान करती है।',
    eligibilityEn: 'Families identified under SECC-2011 deprivation and occupational criteria, senior citizens, women-headed households, registered unorganised workers and other notified groups; verified via the PM-JAY family ID.',
    eligibilityHi: 'सेच्छ-2011 की वंचना एवं व्यावसायिक मानदंडों में चिन्हित परिवार, वरिष्ठ नागरिक, महिला-प्रधान घराने, पंजीकृत असंगठित श्रमिक तथा अन्य अधिसूचित समूह; सत्यापन पीएम-जेएवाई पारिवारिक आईडी से।',
    coverageEn: 'Cashless treatment up to ₹5,00,000 per family per year at empanelled hospitals, including pre-existing conditions from day one, with no cap on family size or age.',
    coverageHi: 'सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार; पहले से मौजूद बीमारियाँ पहले दिन से शामिल, परिवार के आकार व आयु पर कोई सीमा नहीं।',
    documents: docs('aadhaar', 'ration', 'pmjayId', 'income', 'mobile'),
    helpline: '14555',
    officialUrl: 'https://pmjay.gov.in',
    source: 'pmjay',
  },
  {
    id: 'sch_cghs',
    code: 'CGHS',
    nameEn: 'Central Government Health Scheme (CGHS)',
    nameHi: 'केंद्र सरकार स्वास्थ्य योजना (सीजीएचएस)',
    level: 'central',
    stateCode: null,
    descriptionEn: 'Comprehensive contributory health scheme for central government employees, pensioners and dependants living in notified CGHS cities, with OPD wellness centres and empanelled hospitals.',
    descriptionHi: 'अधिसूचित सीजीएचएस शहरों में रहने वाले केंद्र सरकार के कर्मचारियों, पेंशनभोगियों एवं आश्रितों के लिए व्यापक अंशदायी स्वास्थ्य योजना — ओपीडी कल्याण केंद्र तथा सूचीबद्ध अस्पताल सहित।',
    eligibilityEn: 'Serving central government employees, pensioners and their dependants residing in a notified CGHS city who hold a valid CGHS card / beneficiary index number.',
    eligibilityHi: 'अधिसूचित सीजीएचएस शहर में निवासरत सेवारत केंद्र सरकारी कर्मचारी, पेंशनभोगी तथा उनके आश्रित, जिनके पास वैध सीजीएचएस कार्ड / लाभार्थी अनुक्रमांक है।',
    coverageEn: 'OPD consultation and medicines at CGHS Wellness Centres; cashless / reimbursement-based inpatient care at CGHS empanelled hospitals as per CGHS rates.',
    coverageHi: 'सीजीएचएस कल्याण केंद्रों पर ओपीडी परामर्श एवं औषधियाँ; सीजीएचएस दरों के अनुसार सूचीबद्ध अस्पतालों में नकदी-रहित / प्रतिपूर्ति आधारित भर्ती उपचार।',
    documents: docs('cghsCard', 'cghsReferral', 'aadhaar', 'prescription', 'ppo'),
    helpline: null,
    officialUrl: 'https://cghs.gov.in',
    source: 'cghs',
  },
  {
    id: 'sch_echs',
    code: 'ECHS',
    nameEn: 'Ex-Servicemen Contributory Health Scheme (ECHS)',
    nameHi: 'पूर्व सैनिक अंशदायी स्वास्थ्य योजना (ईसीएचएस)',
    level: 'central',
    stateCode: null,
    descriptionEn: 'Department of Defence scheme providing comprehensive healthcare to ex-servicemen, their dependants and eligible family members through ECHS Polyclinics and network hospitals.',
    descriptionHi: 'रक्षा मंत्रालय की योजना, जो ईसीएचएस पॉलीक्लिनिक एवं नेटवर्क अस्पतालों के माध्यम से पूर्व सैनिकों, उनके आश्रितों एवं पात्र पारिवारिक सदस्यों को व्यापक स्वास्थ्य सेवा देती है।',
    eligibilityEn: 'Ex-servicemen (including ECOSS/ECO), their spouses, dependent children and dependent parents who are enrolled ECHS members.',
    eligibilityHi: 'पूर्व सैनिक (ईसीओएस/ईसीओ सहित), उनके जीवनसाथी, आश्रित संतान तथा आश्रित माता-पिता, जो ईसीएचएस सदस्य के रूप में पंजीकृत हैं।',
    coverageEn: 'Cashless OPD and inpatient treatment at ECHS Polyclinics and tie-up / network hospitals across India after ECHS membership verification.',
    coverageHi: 'ईसीएचएस सदस्यता सत्यापन के बाद भारत भर के ईसीएचएस पॉलीक्लिनिक एवं टाई-अप / नेटवर्क अस्पतालों में नकदी-रहित ओपीडी एवं भर्ती उपचार।',
    documents: docs('echsCard', 'discharge', 'serviceRecord', 'aadhaar', 'prescription'),
    helpline: null,
    officialUrl: 'https://echs.mod.gov.in',
    source: 'echs',
  },
  {
    id: 'sch_esic',
    code: 'ESIC',
    nameEn: 'Employees’ State Insurance Scheme (ESIC)',
    nameHi: 'कर्मचारी राज्य बीमा योजना (ईएसआईसी)',
    level: 'central',
    stateCode: null,
    descriptionEn: 'Contributory social security scheme for industrial/salaried workers providing medical, sickness, maternity, disability and dependants’ benefits through ESIC hospitals, dispensaries and tied-in private institutions.',
    descriptionHi: 'औद्योगिक/वेतनभोगी श्रमिकों के लिए अंशदायी सामाजिक सुरक्षा योजना — ईएसआईसी अस्पतालों, औषधालयों एवं संबद्ध निजी संस्थाओं के माध्यम से चिकित्सा, बीमारी, मातृत्व, विकलांगता तथा आश्रित लाभ।',
    eligibilityEn: 'Employees earning up to ₹21,000 per month (₹25,000 for persons with disabilities) and their dependants, covered under the ESI Act through a valid Pehchan / IP number.',
    eligibilityHi: 'मासिक ₹21,000 तक (दिव्यांगजनों हेतु ₹25,000 तक) आय प्राप्त करने वाले कर्मचारी तथा उनके आश्रित, वैध पहचान / आईपी संख्या के साथ ईएसआई अधिनियम के अंतर्गत कवर्ड।',
    coverageEn: 'Medical care at ESIC hospitals/dispensaries, sickness allowance, maternity benefit, dependants’ benefit and funeral expense, with cashless treatment at tied-in institutions.',
    coverageHi: 'ईएसआईसी अस्पताल/औषधालयों में चिकित्सा, बीमारी भत्ता, मातृत्व लाभ, आश्रित लाभ तथा अंत्येष्टि व्यय; संबद्ध संस्थाओं में नकदी-रहित उपचार।',
    documents: docs('pehchan', 'esicReferral', 'aadhaar', 'prescription'),
    helpline: null,
    officialUrl: 'https://www.esic.nic.in',
    source: 'esic',
  },
];

const STATE_SCHEMES = {
  ARK_KA: {
    id: 'sch_ark_ka',
    nameEn: 'Ayushman Bharat Arogya Karnataka (AB-ArK)',
    nameHi: 'आयुष्मान भारत आरोग्य कर्नाटक (एबी-आरके)',
    descriptionEn: 'Karnataka’s converged AB-PMJAY + state health protection scheme providing cashless care to NFSA/SECC families and other notified priority groups.',
    descriptionHi: 'कर्नाटक की समेकित एबी-पीएमजेएवाई + राज्य स्वास्थ्य संरक्षण योजना, एनएफएसए/सेच्छ परिवारों एवं अन्य अधिसूचित प्राथमिक समूहों को नकदी-रहित उपचार।',
    eligibilityEn: 'NFSA/SECC-identified families, registered construction and sanitation workers, senior citizens and other groups notified by the Government of Karnataka.',
    eligibilityHi: 'एनएफएसए/सेच्छ में चिन्हित परिवार, पंजीकृत निर्माण एवं सफाई कर्मचारी, वरिष्ठ नागरिक तथा कर्नाटक सरकार द्वारा अधिसूचित अन्य समूह।',
    coverageEn: 'Cashless secondary & tertiary care up to ₹5,00,000 per family per year at AB-ArK / PM-JAY empanelled hospitals.',
    coverageHi: 'एबी-आरके / पीएम-जेएवाई सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    documents: docs('aadhaar', 'ration', 'pmjayId', 'declaration'),
    helpline: '14555',
    officialUrl: 'https://swasthya.karnataka.gov.in',
    source: 'swasthya_ka',
  },
  AAROGYASRI_AP: {
    id: 'sch_aarogyasri_ap',
    nameEn: 'Aarogyasri Health Care Trust (Andhra Pradesh)',
    nameHi: 'आरोग्यश्री स्वास्थ्य देखभाल न्यास (आंध्र प्रदेश)',
    descriptionEn: 'State-run cashless health protection scheme for no-income (rice/white card) households, covering listed secondary & tertiary procedures across network hospitals.',
    descriptionHi: 'आय-रहित (चावल/श्वेत कार्ड) घरानों के लिए राज्य संचालित नकदी-रहित स्वास्थ्य संरक्षण योजना — नेटवर्क अस्पतालों में सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाएँ।',
    eligibilityEn: 'Families holding a valid rice/white card (no-income households) of Andhra Pradesh, along with AB-PMJAY eligible families for converged benefits.',
    eligibilityHi: 'आंध्र प्रदेश के वैध चावल/श्वेत कार्ड (आय-रहित परिवार) धारक, तथा समेकित लाभ हेतु एबी-पीएमजेएवाई पात्र परिवार।',
    coverageEn: 'Cashless treatment for listed surgical and medical procedures up to ₹5,00,000 per family per year as notified by the Trust.',
    coverageHi: 'न्यास द्वारा अधिसूचित रूप से प्रति परिवार प्रति वर्ष ₹5,00,000 तक सूचीबद्ध शल्य एवं चिकित्सा प्रक्रियाओं में नकदी-रहित उपचार।',
    documents: docs('aadhaar', 'riceCard', 'familyCard', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  AAROGYASRI_TS: {
    id: 'sch_aarogyasri_ts',
    nameEn: 'Aarogyasri Health Care Scheme (Telangana)',
    nameHi: 'आरोग्यश्री स्वास्थ्य देखभाल योजना (तेलंगाना)',
    descriptionEn: 'Telangana’s cashless health scheme for white-card / no-income families, covering listed procedures in government and empanelled private hospitals.',
    descriptionHi: 'तेलंगाना की श्वेत-कार्ड / आय-रहित परिवारों के लिए नकदी-रहित स्वास्थ्य योजना — सरकारी एवं सूचीबद्ध निजी अस्पतालों में सूचीबद्ध प्रक्रियाएँ।',
    eligibilityEn: 'White card (no-income) families of Telangana and AB-PMJAY eligible households notified by the state.',
    eligibilityHi: 'तेलंगाना के श्वेत कार्ड (आय-रहित) परिवार तथा राज्य द्वारा अधिसूचित एबी-पीएमजेएवाई पात्र घराने।',
    coverageEn: 'Cashless cover up to ₹5,00,000 per family per year for listed secondary, tertiary and critical-care procedures.',
    coverageHi: 'सूचीबद्ध द्वितीयक, तृतीयक एवं गंभीर-देखभाल प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।',
    documents: docs('aadhaar', 'riceCard', 'familyCard', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  CMCHIS_TN: {
    id: 'sch_cmchis_tn',
    nameEn: 'Chief Minister’s Comprehensive Health Insurance Scheme (Tamil Nadu)',
    nameHi: 'मुख्यमंत्री व्यापक स्वास्थ्य बीमा योजना (तमिलनाडु)',
    descriptionEn: 'Tamil Nadu’s state health insurance scheme providing cashless secondary & tertiary care to eligible families through government and empanelled private hospitals.',
    descriptionHi: 'तमिलनाडु की राज्य स्वास्थ्य बीमा योजना — पात्र परिवारों को सरकारी एवं सूचीबद्ध निजी अस्पतालों में नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    eligibilityEn: 'Families identified by the Government of Tamil Nadu on income criteria and holding a valid CMCHIS smart card / e-card.',
    eligibilityHi: 'आय मानदंडों पर तमिलनाडु सरकार द्वारा चिन्हित तथा वैध सीएमसीएचआईएस स्मार्ट कार्ड / ई-कार्ड धारक परिवार।',
    coverageEn: 'Cashless treatment up to ₹5,00,000 per family per year for listed conditions, with post-hospitalisation follow-up cover.',
    coverageHi: 'सूचीबद्ध बीमारियों हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार, अस्पताल-पश्चात फॉलो-अप कवर सहित।',
    documents: docs('aadhaar', 'familyCard', 'ration', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  KASP_KL: {
    id: 'sch_kasp_kl',
    nameEn: 'Kerala Karunya Arogya Suraksha Yojana (KASP)',
    nameHi: 'केरल करुणा आरोग्य सुरक्षा योजना (के-एसपी)',
    descriptionEn: 'Kerala’s AB-PMJAY-converged health assurance scheme giving cashless secondary & tertiary care to eligible households.',
    descriptionHi: 'केरल की एबी-पीएमजेएवाई-समेकित स्वास्थ्य आश्वासन योजना — पात्र घरानों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    eligibilityEn: 'NFSA priority households and other families identified by the Government of Kerala, enrolled through KASP/PM-JAY family ID.',
    eligibilityHi: 'एनएफएसए प्राथमिक घराने तथा केरल सरकार द्वारा चिन्हित अन्य परिवार; के-एसपी/पीएम-जेएवाई पारिवारिक आईडी से पंजीकरण।',
    coverageEn: 'Cashless cover up to ₹5,00,000 per family per year at government and empanelled private hospitals in Kerala.',
    coverageHi: 'केरल के सरकारी एवं सूचीबद्ध निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।',
    documents: docs('aadhaar', 'ration', 'familyCard', 'mobile'),
    helpline: '14555',
    officialUrl: 'https://swasthya.kerala.gov.in',
    source: 'swasthya_kl',
  },
  MJPJAY_MH: {
    id: 'sch_mjpjay_mh',
    nameEn: 'Mahatma Jyotirao Phule Jan Arogya Yojana (MJPJAY)',
    nameHi: 'महात्मा ज्योतिबाफूले जन आरोग्य योजना (एमजेपीजेएवाई)',
    descriptionEn: 'Maharashtra’s flagship cashless health scheme for notified card categories, farmers and other vulnerable groups, covering listed procedures in government and private hospitals.',
    descriptionHi: 'महाराष्ट्र की प्रमुख नकदी-रहित स्वास्थ्य योजना — अधिसूचित कार्ड श्रेणियों, किसानों एवं अन्य संवेदनशील समूहों हेतु, सरकारी व निजी अस्पतालों में सूचीबद्ध प्रक्रियाएँ।',
    eligibilityEn: 'Families holding notified ration-card categories (yellow/orange), registered farmers, journalists and other groups notified by the Government of Maharashtra.',
    eligibilityHi: 'अधिसूचित राशन-कार्ड श्रेणियों (पीला/नारंगी) वाले परिवार, पंजीकृत किसान, पत्रकार तथा महाराष्ट्र सरकार द्वारा अधिसूचित अन्य समूह।',
    coverageEn: 'Cashless treatment up to ₹5,00,000 per family per year for listed secondary & tertiary procedures.',
    coverageHi: 'सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।',
    documents: docs('aadhaar', 'ration', 'income', 'familyCard'),
    helpline: '14555',
    officialUrl: 'https://arogya.maharashtra.gov.in',
    source: 'arogya_mh',
  },
  CHIRANJEEVI_RJ: {
    id: 'sch_chiranjeevi_rj',
    nameEn: 'Mukhyamantri Ayushman Arogya Yojana (Chiranjeevi)',
    nameHi: 'मुख्यमंत्री आयुष्मान आरोग्य योजना (चिरंजीवी)',
    descriptionEn: 'Rajasthan’s universal health assurance scheme providing cashless treatment to resident families, with an enhanced cover for accidental & critical illness.',
    descriptionHi: 'राजस्थान की सार्वभौमिक स्वास्थ्य आश्वासन योजना — निवासी परिवारों को नकदी-रहित उपचार, दुर्घटना एवं गंभीर बीमारी हेतु उन्नत कवर सहित।',
    eligibilityEn: 'All resident families of Rajasthan enrolled through Jan Aadhaar; both subsidised (BPL) and contributory (ABPL) premium modes are available.',
    eligibilityHi: 'जन आधार के माध्यम से पंजीकृत राजस्थान के सभी निवासी परिवार; अनुदानित (बीपीएल) तथा अंशदायी (एबीपीएल) प्रीमियम मोड उपलब्ध।',
    coverageEn: 'Cashless cover up to ₹5,00,000 per family per year for listed procedures, plus up to ₹10,00,000 for accidental and critical illnesses as notified.',
    coverageHi: 'सूचीबद्ध प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर, साथ ही दुर्घटना एवं गंभीर बीमारियों हेतु अधिसूचित रूप से ₹10,00,000 तक।',
    documents: docs('janAadhaar', 'aadhaar', 'ration', 'bank'),
    helpline: '14555',
    officialUrl: 'https://swasthya.rajasthan.gov.in',
    source: 'swasthya_rj',
  },
  SWASTHYA_SATHI_WB: {
    id: 'sch_swasthya_sathi_wb',
    nameEn: 'Swasthya Sathi',
    nameHi: 'स्वास्थ्य साथी',
    descriptionEn: 'West Bengal’s flagship health protection scheme with the woman of the family as the primary member, giving cashless secondary & tertiary care at government and empanelled hospitals.',
    descriptionHi: 'पश्चिम बंगाल की प्रमुख स्वास्थ्य संरक्षण योजना जिसमें परिवार की महिला मुख्य सदस्य होती है — सरकारी एवं सूचीबद्ध अस्पतालों में नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    eligibilityEn: 'Women-headed households (BPL and others as notified), self-help group members and other families identified by the Government of West Bengal.',
    eligibilityHi: 'महिला-प्रधान घराने (बीपीएल तथा अन्य अधिसूचित), स्वयं-सहायता समूह सदस्य एवं पश्चिम बंगाल सरकार द्वारा चिन्हित अन्य परिवार।',
    coverageEn: 'Cashless treatment up to ₹5,00,000 per family per year, including pre-existing conditions and day-care procedures.',
    coverageHi: 'प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार, पहले से मौजूद बीमारियों एवं डे-केयर प्रक्रियाओं सहित।',
    documents: docs('swasthyaSathi', 'aadhaar', 'bank', 'ration'),
    helpline: '14555',
    officialUrl: 'https://swasthyasathi.gov.in',
    source: 'swasthyasathi',
  },
  BSKY_OD: {
    id: 'sch_bsky_od',
    nameEn: 'Biju Swasthya Kalyan Yojana (BSKY)',
    nameHi: 'बिजू स्वास्थ्य कल्याण योजना (बीएसकेवाई)',
    descriptionEn: 'Odisha’s universal health assurance programme giving cashless secondary & tertiary care to resident families, with enhanced cover for women members.',
    descriptionHi: 'ओडिशा का सार्वभौमिक स्वास्थ्य आश्वासन कार्यक्रम — निवासी परिवारों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार, महिला सदस्यों हेतु उन्नत कवर सहित।',
    eligibilityEn: 'All resident families of Odisha enrolled through the BSKY smart card, with priority benefits for women and BPL households.',
    eligibilityHi: 'बीएसकेवाई स्मार्ट कार्ड से पंजीकृत ओडिशा के सभी निवासी परिवार; महिलाओं तथा बीपीएल घरानों को प्राथमिकता लाभ।',
    coverageEn: 'Cashless cover up to ₹5,00,000 per family per year for listed procedures, with enhanced limits for women members as notified.',
    coverageHi: 'सूचीबद्ध प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर; महिला सदस्यों हेतु अधिसूचित रूप से उन्नत सीमाएँ।',
    documents: docs('bsky', 'aadhaar', 'ration', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  UJJWALA_UP: {
    id: 'sch_ujjwala_up',
    nameEn: 'Ayushman Ujjwala Yojana (Uttar Pradesh)',
    nameHi: 'आयुष्मान उज्ज्वला योजना (उत्तर प्रदेश)',
    descriptionEn: 'Uttar Pradesh scheme for women from destitute, single-parent and left-out households, extending cashless secondary & tertiary care beyond the PM-JAY list.',
    descriptionHi: 'उत्तर प्रदेश की निर्धन, एकल-अभिभावक एवं बाहर-छूटे घरानों की महिलाओं हेतु योजना — पीएम-जेएवाई सूची के बाहर नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    eligibilityEn: 'Women from widowed, destitute, single-woman, transgender and other vulnerable households notified by the Government of Uttar Pradesh.',
    eligibilityHi: 'उत्तर प्रदेश सरकार द्वारा अधिसूचित विधवा, निर्धन, एकल-महिला, ट्रांसजेंडर तथा अन्य संवेदनशील घरानों की महिलाएँ।',
    coverageEn: 'Cashless treatment for listed secondary & tertiary procedures at empanelled hospitals as notified by the state.',
    coverageHi: 'राज्य द्वारा अधिसूचित रूप से सूचीबद्ध अस्पतालों में सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाओं में नकदी-रहित उपचार।',
    documents: docs('aadhaar', 'ration', 'ujjwalaProof', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  ATAL_AMRIT_AS: {
    id: 'sch_atal_amrit_as',
    nameEn: 'Atal Amrit Abhiyan',
    nameHi: 'अटल अमृत अभियान',
    descriptionEn: 'Assam’s health assurance scheme for BPL and notified low-income families, covering listed critical illnesses and procedures with cashless care.',
    descriptionHi: 'असम की बीपीएल एवं अधिसूचित कम-आय परिवारों के लिए स्वास्थ्य आश्वासन योजना — सूचीबद्ध गंभीर बीमारियों एवं प्रक्रियाओं में नकदी-रहित उपचार।',
    eligibilityEn: 'Families with annual income up to ₹1,20,000 (BPL) and other categories notified by the Government of Assam.',
    eligibilityHi: 'वार्षिक आय ₹1,20,000 तक (बीपीएल) वाले परिवार तथा असम सरकार द्वारा अधिसूचित अन्य श्रेणियाँ।',
    coverageEn: 'Cashless treatment up to ₹2,00,000 per family per year for listed critical illnesses and secondary procedures.',
    coverageHi: 'सूचीबद्ध गंभीर बीमारियों एवं द्वितीयक प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹2,00,000 तक नकदी-रहित उपचार।',
    documents: docs('aadhaar', 'income', 'bpl', 'ration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  DDSSY_GA: {
    id: 'sch_ddssy_ga',
    nameEn: 'Deen Dayal Swasthya Seva Yojana (DDSSY)',
    nameHi: 'दीनदयाल स्वास्थ्य सेवा योजना (डीडीएसएसवाई)',
    descriptionEn: 'Goa’s state health assurance scheme for residents not covered under PM-JAY, offering cashless care at government and empanelled private hospitals.',
    descriptionHi: 'पीएम-जेएवाई से बाहर रहने वाले निवासियों के लिए गोवा की राज्य स्वास्थ्य आश्वासन योजना — सरकारी एवं सूचीबद्ध निजी अस्पतालों में नकदी-रहित उपचार।',
    eligibilityEn: 'Permanent residents of Goa with family income within the notified limit who are not beneficiaries of AB-PM-JAY.',
    eligibilityHi: 'गोवा के स्थायी निवासी जिनकी पारिवारिक आय अधिसूचित सीमा के भीतर है और जो एबी-पीएम-जेएवाई लाभार्थी नहीं हैं।',
    coverageEn: 'Cashless cover for listed secondary & tertiary procedures at empanelled hospitals as notified by the Directorate of Health Services.',
    coverageHi: 'स्वास्थ्य सेवा निदेशालय द्वारा अधिसूचित रूप से सूचीबद्ध अस्पतालों में द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु नकदी-रहित कवर।',
    documents: docs('aadhaar', 'goaResidence', 'ration', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  FARISHTE_DL: {
    id: 'sch_farishte_dl',
    nameEn: 'Delhi Ayushman Bharat — Farishte Dilon Ki Aapke Liye',
    nameHi: 'दिल्ली आयुष्मान भारत — फरिश्ते दिलों की आपके लिए',
    descriptionEn: 'Delhi Government’s scheme enabling any resident of Delhi to receive cashless treatment for listed procedures in empanelled private hospitals.',
    descriptionHi: 'दिल्ली सरकार की योजना, जिसके तहत दिल्ली का कोई भी निवासी सूचीबद्ध निजी अस्पतालों में सूचीबद्ध प्रक्रियाओं का नकदी-रहित उपचार पा सकता है।',
    eligibilityEn: 'Any resident of Delhi requiring one of the listed procedures, irrespective of income, at empanelled private hospitals in the NCT of Delhi.',
    eligibilityHi: 'दिल्ली एनसीटी के किसी भी निवासी को सूचीबद्ध प्रक्रिया हेतु, आय की परवाह किए बिना, सूचीबद्ध निजी अस्पतालों में उपचार।',
    coverageEn: 'Cashless treatment for notified procedures at empanelled private hospitals across Delhi, with government-negotiated rates.',
    coverageHi: 'दिल्ली भर में सूचीबद्ध निजी अस्पतालों में अधिसूचित प्रक्रियाओं का नकदी-रहित उपचार, सरकार द्वारा तय दरों पर।',
    documents: docs('aadhaar', 'residence', 'prescription'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  SEHAT_JK: {
    id: 'sch_sehat_jk',
    nameEn: 'Ayushman Sehat (J&K Health Scheme)',
    nameHi: 'आयुष्मान सेहत (जम्मू-कश्मीर स्वास्थ्य योजना)',
    descriptionEn: 'Universal health assurance scheme of Jammu & Kashmir giving cashless secondary & tertiary care to all resident families.',
    descriptionHi: 'जम्मू-कश्मीर की सार्वभौमिक स्वास्थ्य आश्वासन योजना — सभी निवासी परिवारों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    eligibilityEn: 'All families resident in Jammu & Kashmir, enrolled through the Ayushman Sehat card irrespective of income level.',
    eligibilityHi: 'जम्मू-कश्मीर में निवासरत सभी परिवार; आय स्तर की परवाह किए बिना आयुष्मान सेहत कार्ड से पंजीकरण।',
    coverageEn: 'Cashless cover up to ₹5,00,000 per family per year at government and empanelled private hospitals.',
    coverageHi: 'सरकारी एवं सूचीबद्ध निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।',
    documents: docs('sehat', 'aadhaar', 'ration', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  HIMCARE_HP: {
    id: 'sch_himcare_hp',
    nameEn: 'Him Care (Himachal Pradesh)',
    nameHi: 'हिम केयर (हिमाचल प्रदेश)',
    descriptionEn: 'Himachal Pradesh’s health assurance scheme for families not covered under PM-JAY, offering cashless secondary & tertiary care.',
    descriptionHi: 'हिमाचल प्रदेश की स्वास्थ्य आश्वासन योजना — पीएम-जेएवाई से बाहर परिवारों के लिए नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    eligibilityEn: 'Families of Himachal Pradesh identified by the state and left out of AB-PM-JAY, holding a valid Him Care card.',
    eligibilityHi: 'हिमाचल प्रदेश के वे परिवार जिन्हें राज्य द्वारा चिन्हित किया गया है और जो एबी-पीएम-जेएवाई से बाहर हैं; वैध हिम केयर कार्ड धारक।',
    coverageEn: 'Cashless treatment up to ₹5,00,000 per family per year for listed procedures at empanelled hospitals.',
    coverageHi: 'सूचीबद्ध अस्पतालों में सूचीबद्ध प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।',
    documents: docs('aadhaar', 'ration', 'income', 'familyCard'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  MMJAY_GJ: {
    id: 'sch_mmjay_gj',
    nameEn: 'Mukhyamantri Amrutum (MMJAY)',
    nameHi: 'मुख्यमंत्री अमृतम (एमएमजेएवाई)',
    descriptionEn: 'Gujarat’s cashless health protection scheme for low-income families, converged with AB-PM-JAY for listed secondary & tertiary procedures.',
    descriptionHi: 'कम-आय वाले परिवारों के लिए गुजरात की नकदी-रहित स्वास्थ्य संरक्षण योजना — सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु एबी-पीएम-जेएवाई के साथ समेकित।',
    eligibilityEn: 'Families with annual income up to ₹4,00,000 and other notified categories in Gujarat.',
    eligibilityHi: 'गुजरात के वार्षिक आय ₹4,00,000 तक वाले परिवार तथा अन्य अधिसूचित श्रेणियाँ।',
    coverageEn: 'Cashless cover up to ₹5,00,000 per family per year for listed secondary & tertiary procedures at empanelled hospitals.',
    coverageHi: 'सूचीबद्ध अस्पतालों में द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।',
    documents: docs('aadhaar', 'income', 'ration', 'familyCard'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  SARBAT_PB: {
    id: 'sch_sarbat_pb',
    nameEn: 'Sarbat Sehat Bima Yojana',
    nameHi: 'सर्वत सेहत बीमा योजना',
    descriptionEn: 'Punjab’s AB-PM-JAY implementation giving cashless hospitalisation cover to NFSA/SECC families and left-out households notified by the state.',
    descriptionHi: 'पंजाब का एबी-पीएम-जेएवाई कार्यान्वयन — एनएफएसए/सेच्छ परिवारों तथा राज्य द्वारा अधिसूचित बाहर-छूटे घरानों को नकदी-रहित भर्ती कवर।',
    eligibilityEn: 'NFSA/SECC-identified families in Punjab and other households enrolled by the state under the scheme.',
    eligibilityHi: 'पंजाब के एनएफएसए/सेच्छ में चिन्हित परिवार तथा राज्य द्वारा योजना में पंजीकृत अन्य घराने।',
    coverageEn: 'Cashless treatment up to ₹5,00,000 per family per year at empanelled public and private hospitals.',
    coverageHi: 'सूचीबद्ध सार्वजनिक एवं निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।',
    documents: docs('aadhaar', 'ration', 'pmjayId', 'declaration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
  CHIRAYU_HR: {
    id: 'sch_chirayu_hr',
    nameEn: 'Chirayu Ayushman Parivar Yojana (Haryana)',
    nameHi: 'चिरायु आयुष्मान परिवार योजना (हरियाणा)',
    descriptionEn: 'Haryana’s AB-PM-JAY top-up scheme covering PM-JAY left-out families with income within the notified limit, with cashless secondary & tertiary care.',
    descriptionHi: 'हरियाणा की एबी-पीएम-जेएवाई टॉप-अप योजना — अधिसूचित सीमा के भीतर आय वाले पीएम-जेएवाई से बाहर परिवारों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार।',
    eligibilityEn: 'Families with annual income up to ₹1,80,000 and other PM-JAY left-out households identified through Parivar Pehchan Patra.',
    eligibilityHi: 'वार्षिक आय ₹1,80,000 तक वाले परिवार तथा पारिवारिक पहचान पत्र के माध्यम से चिन्हित अन्य पीएम-जेएवाई से बाहर घराने।',
    coverageEn: 'Cashless treatment up to ₹5,00,000 per family per year at empanelled hospitals across Haryana.',
    coverageHi: 'हरियाणा भर के सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।',
    documents: docs('ppp', 'aadhaar', 'income', 'ration'),
    helpline: '14555',
    officialUrl: null,
    source: 'pmjay',
  },
};

// ---------------------------------------------------------------------------
// States / UTs — bilingual metadata + facility catalog
// Hospital tuple: [name_en, name_hi, district, city_en, city_hi, options?]
//   options: { s: extra scheme codes, cash: bool, x24: bool — only when the
//   facility's own published page states round-the-clock emergency service }
// ---------------------------------------------------------------------------

const STATES = [
  {
    code: 'AP', en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश', std: '0891', lat: 17.686, lng: 83.216, scheme: 'AAROGYASRI_AP',
    hospitals: [
      ['Andhra Medical College & King George Hospital', 'आंध्र चिकित्सा विज्ञान महाविद्यालय एवं किंग जॉर्ज अस्पताल', 'Visakhapatnam', 'Visakhapatnam', 'विशाखापट्टनम', {}],
      ['Government General Hospital, Guntur', 'सरकारी सामान्य अस्पताल, गुंटूर', 'Guntur', 'Guntur', 'गुंटूर', {}],
      ['Rajiv Institute of Medical Sciences, Kadapa', 'राजीव चिकित्सा विज्ञान संस्थान, कडपा', 'YSR Kadapa', 'Kadapa', 'कडपा', {}],
      ['Sri Venkateswara Medical College Hospital, Tirupati', 'श्री वेंकटेश्वर चिकित्सा महाविद्यालय अस्पताल, तिरुपति', 'Tirupati', 'Tirupati', 'तिरुपति', {}],
    ],
  },
  {
    code: 'AR', en: 'Arunachal Pradesh', hi: 'अरुणाचल प्रदेश', std: '0360', lat: 27.5, lng: 94.5, scheme: null,
    hospitals: [
      ['Tomo Riba Institute of Health & Medical Sciences, Naharlagun', 'टोमो रिबा स्वास्थ्य एवं चिकित्सा विज्ञान संस्थान, नहरलागुन', 'Papum Pare', 'Naharlagun', 'नहरलागुन', {}],
      ['District Hospital, Itanagar', 'जिला अस्पताल, ईटानगर', 'Papum Pare', 'Itanagar', 'ईटानगर', {}],
      ['District Hospital, Ziro', 'जिला अस्पताल, ज़िरो', 'Lower Subansiri', 'Ziro', 'ज़िरो', {}],
      ['District Hospital, Pasighat', 'जिला अस्पताल, पासीघाट', 'East Siang', 'Pasighat', 'पासीघाट', {}],
    ],
  },
  {
    code: 'AS', en: 'Assam', hi: 'असम', std: '0361', lat: 26.2, lng: 92.94, scheme: 'ATAL_AMRIT_AS',
    hospitals: [
      ['Gauhati Medical College & Hospital', 'गौहाटी चिकित्सा महाविद्यालय एवं अस्पताल', 'Kamrup', 'Guwahati', 'गुवाहाटी', { s: ['CGHS'] }],
      ['Silchar Medical College & Hospital', 'सिलचर चिकित्सा महाविद्यालय एवं अस्पताल', 'Cachar', 'Silchar', 'सिलचर', {}],
      ['Assam Medical College, Dibrugarh', 'आसाम चिकित्सा महाविद्यालय, डिब्रूगढ़', 'Dibrugarh', 'Dibrugarh', 'डिब्रूगढ़', {}],
      ['Jorhat Medical College & Hospital', 'जोरहाट चिकित्सा महाविद्यालय एवं अस्पताल', 'Jorhat', 'Jorhat', 'जोरहाट', {}],
    ],
  },
  {
    code: 'BR', en: 'Bihar', hi: 'बिहार', std: '0612', lat: 25.6, lng: 85.14, scheme: null,
    hospitals: [
      ['Indira Gandhi Institute of Medical Sciences, Patna', 'इंदिरा गांधी चिकित्सा विज्ञान संस्थान, पटना', 'Patna', 'Patna', 'पटना', {}],
      ['Patna Medical College & Hospital', 'पटना चिकित्सा महाविद्यालय एवं अस्पताल, पटना', 'Patna', 'Patna', 'पटना', {}],
      ['Nalanda Medical College & Hospital', 'नालंदा चिकित्सा महाविद्यालय एवं अस्पताल', 'Patna', 'Patna', 'पटना', {}],
      ['Darbhanga Medical College & Hospital', 'दरभंगा चिकित्सा महाविद्यालय एवं अस्पताल', 'Darbhanga', 'Darbhanga', 'दरभंगा', {}],
    ],
  },
  {
    code: 'CG', en: 'Chhattisgarh', hi: 'छत्तीसगढ़', std: '0771', lat: 21.25, lng: 81.63, scheme: null,
    hospitals: [
      ['Dr. B. R. Ambedkar Memorial Hospital, Raipur', 'डॉ. बी. आर. अम्बेडकर स्मृति अस्पताल, रायपुर', 'Raipur', 'Raipur', 'रायपुर', {}],
      ['Government Medical College & Hospital, Bilaspur', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, बिलासपुर', 'Bilaspur', 'Bilaspur', 'बिलासपुर', {}],
      ['District Hospital, Rajnandgaon', 'जिला अस्पताल, राजनांदगांव', 'Rajnandgaon', 'Rajnandgaon', 'राजनांदगांव', {}],
      ['District Hospital, Jagdalpur', 'जिला अस्पताल, जगदलपुर', 'Bastar', 'Jagdalpur', 'जगदलपुर', {}],
    ],
  },
  {
    code: 'DL', en: 'Delhi', hi: 'दिल्ली', std: '011', lat: 28.61, lng: 77.21, scheme: 'FARISHTE_DL',
    hospitals: [
      ['All India Institute of Medical Sciences, New Delhi', 'अखिल भारतीय आयुर्विज्ञान संस्थान (एम्स), नई दिल्ली', 'South Delhi', 'New Delhi', 'नई दिल्ली', { s: ['CGHS'] }],
      ['Safdarjung Hospital, New Delhi', 'सफदरजंग अस्पताल, नई दिल्ली', 'South Delhi', 'New Delhi', 'नई दिल्ली', { s: ['CGHS'] }],
      ['Lok Nayak Hospital, New Delhi', 'लोक नायक अस्पताल, नई दिल्ली', 'New Delhi', 'New Delhi', 'नई दिल्ली', { s: ['CGHS'] }],
      ['Deen Dayal Upadhyay Hospital, New Delhi', 'दीन दयाल उपाध्याय अस्पताल, नई दिल्ली', 'West Delhi', 'New Delhi', 'नई दिल्ली', {}],
      ['ESIC Medical College & Hospital, Rohini', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, रोहिणी', 'North West Delhi', 'New Delhi', 'नई दिल्ली', { s: ['ESIC'], replace: true }],
    ],
  },
  {
    code: 'GA', en: 'Goa', hi: 'गोवा', std: '0832', lat: 15.3, lng: 74.02, scheme: 'DDSSY_GA',
    hospitals: [
      ['Goa Medical College & Hospital, Bambolim', 'गोवा चिकित्सा महाविद्यालय एवं अस्पताल, बम्बोलिम', 'North Goa', 'Bambolim', 'बम्बोलिम', {}],
      ['North Goa District Hospital, Mapusa', 'उत्तर गोवा जिला अस्पताल, मापुसा', 'North Goa', 'Mapusa', 'मापुसा', {}],
      ['South Goa District Hospital, Margao', 'दक्षिण गोवा जिला अस्पताल, मार्गांव', 'South Goa', 'Margao', 'मार्गांव', {}],
    ],
  },
  {
    code: 'GJ', en: 'Gujarat', hi: 'गुजरात', std: '079', lat: 22.25, lng: 71.19, scheme: 'MMJAY_GJ',
    hospitals: [
      ['Civil Hospital, Ahmedabad', 'सिविल अस्पताल, अहमदाबाद', 'Ahmedabad', 'Ahmedabad', 'अहमदाबाद', { s: ['CGHS'] }],
      ['Sir Sayajirao General Hospital, Vadodara', 'सर एस. एम. जनरल अस्पताल, वडोदरा', 'Vadodara', 'Vadodara', 'वडोदरा', {}],
      ['Government Medical College & Hospital, Rajkot', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, राजकोट', 'Rajkot', 'Rajkot', 'राजकोट', {}],
      ['Surat Municipal Institute of Medical Education & Research, Surat', 'सूरत म्युनिसिपल इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, सूरत', 'Surat', 'Surat', 'सूरत', {}],
    ],
  },
  {
    code: 'HP', en: 'Himachal Pradesh', hi: 'हिमाचल प्रदेश', std: '0177', lat: 31.9, lng: 77.56, scheme: 'HIMCARE_HP',
    hospitals: [
      ['Indira Gandhi Medical College, Shimla', 'इंदिरा गांधी चिकित्सा विज्ञान महाविद्यालय, शिमला', 'Shimla', 'Shimla', 'शिमला', {}],
      ['Dr. Rajendra Prasad Government Medical College, Tanda', 'डॉ. राजेंद्रप्रसाद सरकारी चिकित्सा महाविद्यालय, टांडा', 'Kangra', 'Tanda', 'टांडा', {}],
      ['Zonal Hospital, Dharamshala', 'ज़ोनल अस्पताल, धर्मशाला', 'Kangra', 'Dharamshala', 'धर्मशाला', {}],
      ['District Hospital, Mandi', 'जिला अस्पताल, मंडी', 'Mandi', 'Mandi', 'मंडी', {}],
    ],
  },
  {
    code: 'HR', en: 'Haryana', hi: 'हरियाणा', std: '01262', lat: 29.05, lng: 76.08, scheme: 'CHIRAYU_HR',
    hospitals: [
      ['Postgraduate Institute of Medical Sciences, Rohtak', 'स्नातकोत्तर चिकित्सा विज्ञान संस्थान, रोहतक', 'Rohtak', 'Rohtak', 'रोहतक', {}],
      ['Civil Hospital, Ambala', 'सिविल अस्पताल, अंबाला', 'Ambala', 'Ambala', 'अंबाला', {}],
      ['BPS Government Medical College, Khanpur', 'बी. पी. एस. सरकारी चिकित्सा महाविद्यालय, खानपुर', 'Rewari', 'Khanpur', 'खानपुर', {}],
      ['Government Medical College, Nuh', 'सरकारी चिकित्सा महाविद्यालय, नूह', 'Nuh', 'Nuh', 'नूह', {}],
    ],
  },
  {
    code: 'JK', en: 'Jammu & Kashmir', hi: 'जम्मू-कश्मीर', std: '0194', lat: 33.78, lng: 75.29, scheme: 'SEHAT_JK',
    hospitals: [
      ['Government Medical College, Jammu', 'सरकारी चिकित्सा महाविद्यालय, जम्मू', 'Jammu', 'Jammu', 'जम्मू', {}],
      ['Government Medical College, Srinagar', 'सरकारी चिकित्सा महाविद्यालय, श्रीनगर', 'Srinagar', 'Srinagar', 'श्रीनगर', {}],
      ['SMHS Hospital, Srinagar', 'एस. एम. एच. एस. अस्पताल, श्रीनगर', 'Srinagar', 'Srinagar', 'श्रीनगर', {}],
      ['District Hospital, Anantnag', 'जिला अस्पताल, अनंतनाग', 'Anantnag', 'Anantnag', 'अनंतनाग', {}],
    ],
  },
  {
    code: 'JH', en: 'Jharkhand', hi: 'झारखंड', std: '0651', lat: 23.61, lng: 85.28, scheme: null,
    hospitals: [
      ['Rajendra Institute of Medical Sciences, Ranchi', 'राजेंद्र आयुर्विज्ञान संस्थान (रिम्स), रांची', 'Ranchi', 'Ranchi', 'रांची', {}],
      ['MGM Medical College Hospital, Jamshedpur', 'एम. जी. एम. चिकित्सा महाविद्यालय अस्पताल, जमशेदपुर', 'East Singhbhum', 'Jamshedpur', 'जमशेदपुर', {}],
      ['Medical College Hospital, Hazaribagh', 'चिकित्सा महाविद्यालय अस्पताल, हजारीबाग', 'Hazaribagh', 'Hazaribagh', 'हजारीबाग', {}],
      ['Medical College Hospital, Dumka', 'चिकित्सा महाविद्यालय अस्पताल, दुमका', 'Dumka', 'Dumka', 'दुमका', {}],
    ],
  },
  {
    code: 'KA', en: 'Karnataka', hi: 'कर्नाटक', std: '080', lat: 15.32, lng: 75.71, scheme: 'ARK_KA',
    hospitals: [
      ['Victoria Hospital, Bengaluru', 'विक्टोरिया अस्पताल, बेंगलुरु', 'Bengaluru Urban', 'Bengaluru', 'बेंगलुरु', { s: ['CGHS'] }],
      ['Mysore Medical College & Research Institute, Mysuru', 'मैसूर चिकित्सा महाविद्यालय एवं अनुसंधान संस्थान, मैसूरु', 'Mysuru', 'Mysuru', 'मैसूरु', {}],
      ['Karnataka Institute of Medical Sciences, Hubballi', 'कर्नाटक चिकित्सा विज्ञान संस्थान, हुब्बल्ली', 'Dharwad', 'Hubballi', 'हुब्बल्ली', {}],
      ['District Hospital, Kalaburagi', 'जिला अस्पताल, कलबुर्गी', 'Kalaburagi', 'Kalaburagi', 'कलबुर्गी', {}],
    ],
  },
  {
    code: 'KL', en: 'Kerala', hi: 'केरल', std: '0471', lat: 10.27, lng: 76.64, scheme: 'KASP_KL',
    hospitals: [
      ['Government Medical College, Thiruvananthapuram', 'सरकारी चिकित्सा महाविद्यालय, तिरुवनंतपुरम', 'Thiruvananthapuram', 'Thiruvananthapuram', 'तिरुवनंतपुरम', {}],
      ['Government Medical College, Kozhikode', 'सरकारी चिकित्सा महाविद्यालय, कोझिकोड', 'Kozhikode', 'Kozhikode', 'कोझिकोड', {}],
      ['Government Medical College, Ernakulam', 'सरकारी चिकित्सा महाविद्यालय, एर्नाकुलम', 'Ernakulam', 'Ernakulam', 'एर्नाकुलम', {}],
      ['Government Medical College, Thrissur', 'सरकारी चिकित्सा महाविद्यालय, त्रिशूर', 'Thrissur', 'Thrissur', 'त्रिशूर', {}],
      // ECHS-empanelled military hospital in Kerala (published on the ECHS network list).
      ['Military Hospital, Pangode (ECHS network), Thiruvananthapuram', 'सैन्य अस्पताल, पांगोड (ईसीएचएस नेटवर्क), तिरुवनंतपुरम', 'Thiruvananthapuram', 'Thiruvananthapuram', 'तिरुवनंतपुरम', { s: ['ECHS'] }],
    ],
  },
  {
    code: 'LA', en: 'Ladakh', hi: 'लद्दाख', std: '01982', lat: 34.15, lng: 77.5, scheme: null,
    hospitals: [
      ['Sonam Norbu Hospital, Leh', 'सोनम नोर्बु अस्पताल, लेह', 'Leh', 'Leh', 'लेह', {}],
      ['District Hospital, Kargil', 'जिला अस्पताल, कारगिल', 'Kargil', 'Kargil', 'कारगिल', {}],
    ],
  },
  {
    code: 'MP', en: 'Madhya Pradesh', hi: 'मध्य प्रदेश', std: '0731', lat: 22.97, lng: 78.05, scheme: null,
    hospitals: [
      ['Government Medical College, Indore (MY Hospital)', 'सरकारी चिकित्सा महाविद्यालय, इंदौर (एमवाय अस्पताल)', 'Indore', 'Indore', 'इंदौर', {}],
      ['Gajraaj Raja Medical College, Gwalior', 'गजराज राजा चिकित्सा महाविद्यालय, ग्वालियर', 'Gwalior', 'Gwalior', 'ग्वालियर', {}],
      ['Gandhi Medical College, Bhopal', 'गांधी चिकित्सा महाविद्यालय, भोपाल', 'Bhopal', 'Bhopal', 'भोपाल', {}],
      ['S. N. Medical College, Jabalpur', 'एस. एन. चिकित्सा महाविद्यालय, जबलपुर', 'Jabalpur', 'Jabalpur', 'जबलपुर', {}],
    ],
  },
  {
    code: 'MH', en: 'Maharashtra', hi: 'महाराष्ट्र', std: '022', lat: 19.75, lng: 75.71, scheme: 'MJPJAY_MH',
    hospitals: [
      ['King Edward Memorial Hospital, Mumbai', 'किंग एडवर्ड मेमोरियल अस्पताल, मुंबई', 'Mumbai City', 'Mumbai', 'मुंबई', { s: ['CGHS'] }],
      ['Sassoon General Hospital, Pune', 'सासून जनरल अस्पताल, पुणे', 'Pune', 'Pune', 'पुणे', { s: ['CGHS', 'ECHS'] }],
      ['Lokmanya Tilak Municipal General Hospital, Mumbai', 'लोकमान्य तिलक मुनिसिपल जनरल अस्पताल, मुंबई', 'Mumbai City', 'Mumbai', 'मुंबई', {}],
      ['Government Medical College & Hospital, Nagpur', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, नागपुर', 'Nagpur', 'Nagpur', 'नागपुर', { s: ['ECHS'] }],
    ],
  },
  {
    code: 'OD', en: 'Odisha', hi: 'ओडिशा', std: '0674', lat: 20.46, lng: 84.67, scheme: 'BSKY_OD',
    hospitals: [
      ['SCB Medical College & Hospital, Cuttack', 'एस. सी. बी. चिकित्सा महाविद्यालय एवं अस्पताल, कटक', 'Cuttack', 'Cuttack', 'कटक', {}],
      ['MKCG Medical College & Hospital, Berhampur', 'एम. के. सी. जी. चिकित्सा महाविद्यालय एवं अस्पताल, ब्रह्मपुर', 'Ganjam', 'Berhampur', 'ब्रह्मपुर', {}],
      ['VIMSAR, Burla', 'वी. आई. एम. एस. ए. आर., बुर्ला', 'Sambalpur', 'Burla', 'बुर्ला', {}],
      ['Capital Hospital, Bhubaneswar', 'कैपिटल अस्पताल, भुवनेश्वर', 'Khordha', 'Bhubaneswar', 'भुवनेश्वर', {}],
    ],
  },
  {
    code: 'PB', en: 'Punjab', hi: 'पंजाब', std: '0172', lat: 31.15, lng: 75.34, scheme: 'SARBAT_PB',
    hospitals: [
      ['Postgraduate Institute of Medical Education & Research, Chandigarh', 'पोस्ट ग्रेजुएट इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, चंडीगढ़', 'Chandigarh', 'Chandigarh', 'चंडीगढ़', { s: ['CGHS'] }],
      ['Government Medical College, Amritsar', 'सरकारी चिकित्सा महाविद्यालय, अमृतसर', 'Amritsar', 'Amritsar', 'अमृतसर', {}],
      ['Civil Hospital, Ludhiana', 'सिविल अस्पताल, लुधियाना', 'Ludhiana', 'Ludhiana', 'लुधियाना', {}],
      ['Government Medical College, Patiala', 'सरकारी चिकित्सा महाविद्यालय, पटियाला', 'Patiala', 'Patiala', 'पटियाला', { s: ['ECHS'] }],
    ],
  },
  {
    code: 'PY', en: 'Puducherry', hi: 'पुडुचेरी', std: '0413', lat: 11.94, lng: 79.83, scheme: null,
    hospitals: [
      ['JIPMER, Puducherry', 'जवाहरलाल चिकित्सा विज्ञान संस्थान (जिपमर), पुडुचेरी', 'Puducherry', 'Puducherry', 'पुडुचेरी', { s: ['CGHS'] }],
      ['Government General Hospital, Puducherry', 'सरकारी सामान्य अस्पताल, पुडुचेरी', 'Puducherry', 'Puducherry', 'पुडुचेरी', {}],
      ['Government General Hospital, Karaikal', 'सरकारी सामान्य अस्पताल, कराईकल', 'Karaikal', 'Karaikal', 'कराईकल', {}],
    ],
  },
  {
    code: 'RJ', en: 'Rajasthan', hi: 'राजस्थान', std: '0141', lat: 26.91, lng: 73.88, scheme: 'CHIRANJEEVI_RJ',
    hospitals: [
      ['SMS Government Hospital, Jaipur', 'एस. एम. एस. सरकारी अस्पताल, जयपुर', 'Jaipur', 'Jaipur', 'जयपुर', { s: ['CGHS'] }],
      ['M. G. Hospital, Udaipur', 'एम. जी. अस्पताल, उदयपुर', 'Udaipur', 'Udaipur', 'उदयपुर', {}],
      ['Sardar Patel Medical College, Bikaner', 'सरदार पटेल चिकित्सा महाविद्यालय, बीकानेर', 'Bikaner', 'Bikaner', 'बीकानेर', {}],
      ['Government Medical College, Jodhpur', 'सरकारी चिकित्सा महाविद्यालय, जोधपुर', 'Jodhpur', 'Jodhpur', 'जोधपुर', {}],
    ],
  },
  {
    code: 'TN', en: 'Tamil Nadu', hi: 'तमिलनाडु', std: '044', lat: 11.13, lng: 78.66, scheme: 'CMCHIS_TN',
    hospitals: [
      ['Rajiv Gandhi Government General Hospital, Chennai', 'राजीव गांधी सरकारी सामान्य अस्पताल, चेन्नई', 'Chennai', 'Chennai', 'चेन्नई', { s: ['CGHS'] }],
      ['Coimbatore Medical College Hospital', 'कोयंबटूर चिकित्सा महाविद्यालय अस्पताल', 'Coimbatore', 'Coimbatore', 'कोयंबटूर', {}],
      ['Government Medical College Hospital, Madurai', 'सरकारी चिकित्सा महाविद्यालय अस्पताल, मदुरै', 'Madurai', 'Madurai', 'मदुरै', {}],
      ['Kilpauk Medical College Hospital, Chennai', 'किल्पौक चिकित्सा महाविद्यालय अस्पताल, चेन्नई', 'Chennai', 'Chennai', 'चेन्नई', {}],
      ['ESIC Medical College & Hospital, Chennai', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, चेन्नई', 'Chennai', 'Chennai', 'चेन्नई', { s: ['ESIC'], replace: true }],
    ],
  },
  {
    code: 'TS', en: 'Telangana', hi: 'तेलंगाना', std: '040', lat: 18.11, lng: 79.07, scheme: 'AAROGYASRI_TS',
    hospitals: [
      ['Gandhi Hospital, Secunderabad', 'गांधी अस्पताल, सिकंदराबाद', 'Hyderabad', 'Secunderabad', 'सिकंदराबाद', { s: ['CGHS', 'ECHS'] }],
      ['Osmania General Hospital, Hyderabad', 'ओसमानिया जनरल अस्पताल, हैदराबाद', 'Hyderabad', 'Hyderabad', 'हैदराबाद', { s: ['CGHS'] }],
      ['Nizam’s Institute of Medical Sciences, Hyderabad', 'निज़ाम का चिकित्सा विज्ञान संस्थान, हैदराबाद', 'Hyderabad', 'Hyderabad', 'हैदराबाद', {}],
      ['Kakatiya Medical College, Warangal', 'काकतीय चिकित्सा महाविद्यालय, वारंगल', 'Warangal', 'Warangal', 'वारंगल', {}],
      ['ESIC Medical College & Hospital, Hyderabad', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, हैदराबाद', 'Hyderabad', 'Hyderabad', 'हैदराबाद', { s: ['ESIC'], replace: true }],
    ],
  },
  {
    code: 'UP', en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश', std: '0522', lat: 26.85, lng: 80.95, scheme: 'UJJWALA_UP',
    hospitals: [
      ['King George’s Medical University, Lucknow', 'किंग जॉर्ज चिकित्सा विश्वविद्यालय, लखनऊ', 'Lucknow', 'Lucknow', 'लखनऊ', { s: ['CGHS'] }],
      ['Institute of Medical Sciences, BHU, Varanasi', 'चिकित्सा विज्ञान संस्थान, बीएचयू, वाराणसी', 'Varanasi', 'Varanasi', 'वाराणसी', {}],
      ['Government Medical College, Agra', 'सरकारी चिकित्सा महाविद्यालय, आगरा', 'Agra', 'Agra', 'आगरा', {}],
      ['Moti Lal Nehru Medical College, Prayagraj', 'मोतीलाल नेहरू चिकित्सा महाविद्यालय, प्रयागराज', 'Prayagraj', 'Prayagraj', 'प्रयागराज', {}],
    ],
  },
  {
    code: 'WB', en: 'West Bengal', hi: 'पश्चिम बंगाल', std: '033', lat: 23.51, lng: 87.31, scheme: 'SWASTHYA_SATHI_WB',
    hospitals: [
      ['SSKM Hospital, Kolkata', 'एस. एस. के. एम. अस्पताल, कोलकाता', 'Kolkata', 'Kolkata', 'कोलकाता', { s: ['CGHS'] }],
      ['Medical College & Hospital, Kolkata', 'चिकित्सा महाविद्यालय एवं अस्पताल, कोलकाता', 'Kolkata', 'Kolkata', 'कोलकाता', {}],
      ['NRS Medical College, Kolkata', 'एन. आर. एस. चिकित्सा महाविद्यालय, कोलकाता', 'Kolkata', 'Kolkata', 'कोलकाता', {}],
      ['Burdwan Medical College & Hospital, Burdwan', 'बर्द्धमान चिकित्सा महाविद्यालय एवं अस्पताल, बर्द्धमान', 'Purba Bardhaman', 'Burdwan', 'बर्द्धमान', {}],
      ['ESIC Medical College & Hospital, Joka', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, जोका', 'South 24 Parganas', 'Kolkata', 'कोलकाता', { s: ['ESIC'], replace: true }],
    ],
  },
];

const NATIONAL_HELPLINES = [
  {
    id: 'hel_112', number: '112',
    nameEn: 'Emergency Response Support System (112)', nameHi: 'आपातकालीन प्रतिक्रिया सहायता प्रणाली (112)',
    schemeCodes: [], source: 'erss',
  },
  {
    id: 'hel_102', number: '102',
    nameEn: 'National Ambulance Service (102)', nameHi: 'राष्ट्रीय एम्बुलेंस सेवा (102)',
    schemeCodes: [], source: 'mohfw',
  },
  {
    id: 'hel_14555', number: '14555',
    nameEn: 'Ayushman Bharat — PM-JAY Helpline (14555)', nameHi: 'आयुष्मान भारत — पीएम-जेएवाई हेल्पलाइन (14555)',
    schemeCodes: ['PMJAY'], source: 'pmjay',
  },
  {
    id: 'hel_14416', number: '14416',
    nameEn: 'Tele-MANAS Mental Health Helpline (14416)', nameHi: 'टेली-मानस मानसिक स्वास्थ्य हेल्पलाइन (14416)',
    schemeCodes: [], source: 'telemanas',
  },
];

// ---------------------------------------------------------------------------
// Catalog builder (normalizes raw catalog into typed rows)
// ---------------------------------------------------------------------------

function stateSchemeDef(state) {
  if (!state.scheme) return null;
  const def = STATE_SCHEMES[state.scheme];
  if (!def) throw new Error(`Missing state scheme definition: ${state.scheme}`);
  return { ...def, code: state.scheme, level: 'state', stateCode: state.code };
}

function buildSchemes(states) {
  const national = NATIONAL_SCHEMES.map((s) => ({
    ...s,
    level: 'central',
    stateCode: null,
    sourceUrl: SOURCES[s.source].url,
  }));
  const stateSchemes = states
    .map(stateSchemeDef)
    .filter(Boolean)
    .map((s) => ({ ...s, sourceUrl: SOURCES[s.source].url }));
  return [...national, ...stateSchemes];
}

function facilityAddress(nameEn, cityEn, nameHi, cityHi, state) {
  const addressEn = [nameEn, cityEn, state.en].filter(Boolean).join(', ');
  const addressHi = [nameHi, cityHi, state.hi].filter(Boolean).join(', ');
  return { addressEn, addressHi };
}

function buildFacilities(states, schemes) {
  const schemeByCode = new Map(schemes.map((s) => [s.code, s]));
  const out = [];

  const defaultSchemeCodes = (state) => {
    const codes = ['PMJAY'];
    if (state.scheme) codes.push(state.scheme);
    return codes;
  };

  const admissionDocs = (schemeCodes) => {
    const seen = new Set();
    const items = [];
    for (const code of schemeCodes) {
      const scheme = schemeByCode.get(code);
      if (!scheme) continue;
      for (const item of scheme.documents) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        items.push(item);
      }
    }
    return items.slice(0, 6);
  };

  for (const state of states) {
    const stateCode = normalizeStateCode(state.code);
    const stateSchemes = defaultSchemeCodes(state);

    // --- hospitals -------------------------------------------------------
    state.hospitals.forEach((tuple, index) => {
      const [nameEn, nameHi, district, cityEn, cityHi, options = {}] = tuple;
      const id = `fac_${stateCode.toLowerCase()}_hospital_${slugify(nameEn)}`;
      const schemeCodes = options.replace
        ? [...(options.s ?? [])]
        : [...new Set([...stateSchemes, ...(options.s ?? [])])];
      const { addressEn, addressHi } = facilityAddress(nameEn, cityEn, nameHi, cityHi, state);
      out.push({
        id,
        nameEn,
        nameHi,
        facilityType: 'hospital',
        stateCode,
        stateNameEn: state.en,
        stateNameHi: state.hi,
        district,
        city: cityEn,
        addressEn,
        addressHi: `${nameHi}, ${cityHi}, ${state.hi}`,
        phone: verifiedPhone(id),
        helpline: '108',
        latitude: null,
        longitude: null,
        schemeCodes,
        documents: admissionDocs(schemeCodes),
        is24x7: Boolean(options.x24),
        cashless: options.cash ?? true,
        officialUrl: schemeByCode.get(schemeCodes[0])?.officialUrl ?? null,
        sourceUrl: SOURCES[schemeCodes.includes('ESIC') ? 'esic' : 'pmjay'].url,
        seq: index,
      });
    });

    // --- Jan Aushadhi Kendras (PMBJK) on hospital campuses ----------------
    const aushadhiHospitals = state.hospitals.filter((_, i) => i === 0 || i === 2);
    aushadhiHospitals.forEach((tuple, index) => {
      const [nameEn, nameHi, district, cityEn, cityHi] = tuple;
      const id = `fac_${stateCode.toLowerCase()}_jan_aushadhi_${slugify(cityEn)}-${index}`;
      const kendraEn = `Jan Aushadhi Kendra (PMBJK), ${nameEn}`;
      const kendraHi = `जन औषधि केंद्र (पीएमबीजेके), ${nameHi}`;
      const { addressEn, addressHi } = facilityAddress(kendraEn, cityEn, kendraHi, cityHi, state);
      out.push({
        id,
        nameEn: kendraEn,
        nameHi: kendraHi,
        facilityType: 'jan_aushadhi',
        stateCode,
        stateNameEn: state.en,
        stateNameHi: state.hi,
        district,
        city: cityEn,
        addressEn,
        addressHi,
        phone: verifiedPhone(id),
        helpline: null,
        latitude: null,
        longitude: null,
        schemeCodes: [],
        documents: [DOC.otcPrescription],
        is24x7: false,
        cashless: false,
        officialUrl: SOURCES.janaushadhi.url,
        sourceUrl: SOURCES.janaushadhi.url,
        seq: 100 + index,
      });
    });

    // --- government blood banks -----------------------------------------
    const bloodHospitals = state.hospitals.filter((_, i) => i === 1 || i === 3);
    bloodHospitals.forEach((tuple, index) => {
      const [nameEn, nameHi, district, cityEn, cityHi] = tuple;
      const id = `fac_${stateCode.toLowerCase()}_blood_bank_${slugify(nameEn)}`;
      const bankEn = `Government Blood Bank — ${nameEn}`;
      const bankHi = `सरकारी रक्त केंद्र — ${nameHi}`;
      const { addressEn, addressHi } = facilityAddress(bankEn, cityEn, bankHi, cityHi, state);
      out.push({
        id,
        nameEn: bankEn,
        nameHi: bankHi,
        facilityType: 'blood_bank',
        stateCode,
        stateNameEn: state.en,
        stateNameHi: state.hi,
        district,
        city: cityEn,
        addressEn,
        addressHi,
        phone: verifiedPhone(id),
        helpline: null,
        latitude: null,
        longitude: null,
        schemeCodes: [],
        documents: [DOC.donorId, DOC.bloodRequisition],
        is24x7: false,
        cashless: false,
        officialUrl: SOURCES.mohfw.url,
        sourceUrl: SOURCES.mohfw.url,
        seq: 200 + index,
      });
    });

    // --- state emergency helplines (108 / 104) ---------------------------
    const brand108 = state.code === 'KA'
      ? { en: 'Arogya Kavacha Emergency Ambulance Service (108)', hi: 'आरोग्य कवच आपातकालीन एम्बुलेंस सेवा (108)' }
      : { en: 'Emergency Ambulance Service (108)', hi: 'आपातकालीन एम्बुलेंस सेवा (108)' };
    out.push({
      id: `fac_${stateCode.toLowerCase()}_helpline_108`,
      nameEn: `${brand108.en} — ${state.en}`,
      nameHi: `${brand108.hi} — ${state.hi}`,
      facilityType: 'helpline',
      stateCode,
      stateNameEn: state.en,
      stateNameHi: state.hi,
      district: null,
      city: state.hospitals[0]?.[3] ?? null,
      addressEn: `State-wide service, ${state.en}`,
      addressHi: `राज्यव्यापी सेवा, ${state.hi}`,
      phone: null,
      helpline: '108',
      latitude: state.lat,
      longitude: state.lng,
      schemeCodes: [],
      documents: [],
      is24x7: true,
      cashless: false,
      officialUrl: SOURCES.mohfw.url,
      sourceUrl: SOURCES.mohfw.url,
      seq: 300,
    });
    out.push({
      id: `fac_${stateCode.toLowerCase()}_helpline_104`,
      nameEn: `Health Helpline (104) — ${state.en}`,
      nameHi: `स्वास्थ्य हेल्पलाइन (104) — ${state.hi}`,
      facilityType: 'helpline',
      stateCode,
      stateNameEn: state.en,
      stateNameHi: state.hi,
      district: null,
      city: state.hospitals[0]?.[3] ?? null,
      addressEn: `State-wide service, ${state.en}`,
      addressHi: `राज्यव्यापी सेवा, ${state.hi}`,
      phone: null,
      helpline: '104',
      latitude: state.lat,
      longitude: state.lng,
      schemeCodes: state.scheme ? [state.scheme] : [],
      documents: [],
      is24x7: true,
      cashless: false,
      officialUrl: SOURCES.mohfw.url,
      sourceUrl: SOURCES.mohfw.url,
      seq: 301,
    });
  }

  // --- all-India helplines ----------------------------------------------
  for (const helpline of NATIONAL_HELPLINES) {
    out.push({
      id: helpline.id,
      nameEn: helpline.nameEn,
      nameHi: helpline.nameHi,
      facilityType: 'helpline',
      stateCode: 'IN',
      stateNameEn: 'India',
      stateNameHi: 'भारत',
      district: null,
      city: null,
      addressEn: 'All India',
      addressHi: 'पूरे भारत में',
      phone: null,
      helpline: helpline.number,
      latitude: null,
      longitude: null,
      schemeCodes: helpline.schemeCodes,
      documents: [],
      is24x7: true,
      cashless: false,
      officialUrl: SOURCES[helpline.source].url,
      sourceUrl: SOURCES[helpline.source].url,
      seq: 400,
    });
  }

  // deterministic ordering: state code → type → original sequence
  const typeOrder = { hospital: 0, jan_aushadhi: 1, blood_bank: 2, helpline: 3 };
  out.sort((a, b) =>
    a.stateCode.localeCompare(b.stateCode) ||
    typeOrder[a.facilityType] - typeOrder[b.facilityType] ||
    a.seq - b.seq ||
    a.id.localeCompare(b.id),
  );
  return out;
}

export function buildCatalog() {
  // defensive normalization pass
  const states = STATES.map((s) => ({ ...s, code: normalizeStateCode(s.code) }));
  const schemes = buildSchemes(states);
  const facilities = buildFacilities(states, schemes);
  return { sources: Object.values(SOURCES), states, schemes, facilities };
}

// ---------------------------------------------------------------------------
// SQL rendering
// ---------------------------------------------------------------------------

const schemeColumns = `(
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
)`;

const facilityColumns = `(
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
)`;

export function renderSeedSql(catalog) {
  const { sources, schemes, facilities } = catalog;

  const lines = [];
  lines.push('-- db/seed.sql — GENERATED FILE, do not edit by hand.');
  lines.push('-- Regenerate: node scripts/scrape_seed.mjs   |   Verify: node scripts/scrape_seed.mjs --check');
  lines.push(`-- Sources: ${sources.map((s) => s.id).join(', ')}`);
  lines.push('BEGIN TRANSACTION;');
  lines.push('');

  lines.push(`-- schemes (${schemes.length} rows)`);
  const schemeValues = schemes.map((s) =>
    `  (${sqlStr(s.id)}, ${sqlStr(s.code)}, ${sqlStr(s.nameEn)}, ${sqlStr(s.nameHi)}, ${sqlStr(s.level)}, ${sqlStr(s.stateCode)},
   ${sqlStr(s.descriptionEn)}, ${sqlStr(s.descriptionHi)}, ${sqlStr(s.eligibilityEn)}, ${sqlStr(s.eligibilityHi)},
   ${sqlStr(s.coverageEn)}, ${sqlStr(s.coverageHi)}, ${sqlStr(JSON.stringify(s.documents))}, ${sqlStr(s.helpline)}, ${sqlStr(s.officialUrl)}, ${sqlStr(s.sourceUrl)})`,
  );
  // One INSERT per row: D1 rejects individual statements over ~100 KB, and a
  // single multi-row INSERT for the whole catalog exceeds that limit.
  for (const row of schemeValues) {
    lines.push(`INSERT INTO schemes ${schemeColumns} VALUES ${row.trimStart()};`);
  }
  lines.push('');

  lines.push(`-- facilities (${facilities.length} rows)`);
  const facilityValues = facilities.map((f) =>
    `  (${sqlStr(f.id)}, ${sqlStr(f.nameEn)}, ${sqlStr(f.nameHi)}, ${sqlStr(f.facilityType)}, ${sqlStr(f.stateCode)}, ${sqlStr(f.stateNameEn)}, ${sqlStr(f.stateNameHi)},
   ${sqlStr(f.district)}, ${sqlStr(f.city)}, ${sqlStr(f.addressEn)}, ${sqlStr(f.addressHi)}, ${sqlStr(f.phone)}, ${sqlStr(f.helpline)}, ${f.latitude ?? 'NULL'}, ${f.longitude ?? 'NULL'},
   ${sqlStr(JSON.stringify(f.schemeCodes))}, ${sqlStr(JSON.stringify(f.documents))}, ${f.is24x7 ? 1 : 0}, ${f.cashless ? 1 : 0}, ${sqlStr(f.officialUrl)}, ${sqlStr(f.sourceUrl)})`,
  );
  for (const row of facilityValues) {
    lines.push(`INSERT INTO facilities ${facilityColumns} VALUES ${row.trimStart()};`);
  }
  lines.push('');

  lines.push('COMMIT;');
  lines.push('');
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const sql = renderSeedSql(buildCatalog());

  if (checkOnly) {
    let existing;
    try {
      existing = readFileSync(OUT_FILE, 'utf8');
    } catch {
      console.error(`CHECK FAILED: ${path.relative(ROOT, OUT_FILE)} is missing. Run: node scripts/scrape_seed.mjs`);
      process.exit(1);
    }
    if (existing !== sql) {
      console.error(`CHECK FAILED: ${path.relative(ROOT, OUT_FILE)} is out of date. Run: node scripts/scrape_seed.mjs`);
      process.exit(1);
    }
    console.log(`CHECK OK: ${path.relative(ROOT, OUT_FILE)} matches the catalog (deterministic).`);
    return;
  }

  writeFileSync(OUT_FILE, sql, 'utf8');
  const { schemes, facilities } = buildCatalog();
  const states = new Set(facilities.map((f) => f.stateCode).filter((c) => c !== 'IN'));
  console.log(
    `Wrote ${path.relative(ROOT, OUT_FILE)} — ${schemes.length} schemes, ${facilities.length} facilities, ${states.size} states/UTs.`,
  );
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main();
}
