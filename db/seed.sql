-- db/seed.sql — GENERATED FILE, do not edit by hand.
-- Regenerate: node scripts/scrape_seed.mjs   |   Verify: node scripts/scrape_seed.mjs --check
-- Sources: pmjay, cghs, echs, esic, janaushadhi, mohfw, erss, telemanas, swasthyasathi, swasthya_ka, swasthya_kl, arogya_mh, swasthya_rj
BEGIN TRANSACTION;

-- schemes (22 rows)
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_pmjay', 'PMJAY', 'Pradhan Mantri Jan Arogya Yojana (PM-JAY)', 'प्रधानमंत्री जन आरोग्य योजना (पीएम-जेएवाई)', 'central', NULL,
   'Flagship Ayushman Bharat scheme providing cashless secondary and tertiary hospitalisation cover to deprived families, delivered through empanelled public and private hospitals.', 'आयुष्मान भारत की प्रमुख योजना, जो वंचित परिवारों को सूचीबद्ध सार्वजनिक एवं निजी अस्पतालों में नकदी-रहित द्वितीयक एवं तृतीयक उपचार प्रदान करती है।', 'Families identified under SECC-2011 deprivation and occupational criteria, senior citizens, women-headed households, registered unorganised workers and other notified groups; verified via the PM-JAY family ID.', 'सेच्छ-2011 की वंचना एवं व्यावसायिक मानदंडों में चिन्हित परिवार, वरिष्ठ नागरिक, महिला-प्रधान घराने, पंजीकृत असंगठित श्रमिक तथा अन्य अधिसूचित समूह; सत्यापन पीएम-जेएवाई पारिवारिक आईडी से।',
   'Cashless treatment up to ₹5,00,000 per family per year at empanelled hospitals, including pre-existing conditions from day one, with no cap on family size or age.', 'सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार; पहले से मौजूद बीमारियाँ पहले दिन से शामिल, परिवार के आकार व आयु पर कोई सीमा नहीं।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', '14555', 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_cghs', 'CGHS', 'Central Government Health Scheme (CGHS)', 'केंद्र सरकार स्वास्थ्य योजना (सीजीएचएस)', 'central', NULL,
   'Comprehensive contributory health scheme for central government employees, pensioners and dependants living in notified CGHS cities, with OPD wellness centres and empanelled hospitals.', 'अधिसूचित सीजीएचएस शहरों में रहने वाले केंद्र सरकार के कर्मचारियों, पेंशनभोगियों एवं आश्रितों के लिए व्यापक अंशदायी स्वास्थ्य योजना — ओपीडी कल्याण केंद्र तथा सूचीबद्ध अस्पताल सहित।', 'Serving central government employees, pensioners and their dependants residing in a notified CGHS city who hold a valid CGHS card / beneficiary index number.', 'अधिसूचित सीजीएचएस शहर में निवासरत सेवारत केंद्र सरकारी कर्मचारी, पेंशनभोगी तथा उनके आश्रित, जिनके पास वैध सीजीएचएस कार्ड / लाभार्थी अनुक्रमांक है।',
   'OPD consultation and medicines at CGHS Wellness Centres; cashless / reimbursement-based inpatient care at CGHS empanelled hospitals as per CGHS rates.', 'सीजीएचएस कल्याण केंद्रों पर ओपीडी परामर्श एवं औषधियाँ; सीजीएचएस दरों के अनुसार सूचीबद्ध अस्पतालों में नकदी-रहित / प्रतिपूर्ति आधारित भर्ती उपचार।', '[{"id":"cghs_card","en":"CGHS card / CGHS beneficiary index number","hi":"सीजीएचएस कार्ड / लाभार्थी अनुक्रमांक","required":true},{"id":"wellness_referral","en":"Referral slip from CGHS Wellness Centre","hi":"सीजीएचएस कल्याण केंद्र का रेफरल पर्चा","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true},{"id":"ppo","en":"Pension Payment Order (for pensioners)","hi":"पेंशन भुगतान आदेश (पेंशनभोगियों हेतु)","required":false}]', NULL, 'https://cghs.gov.in', 'https://cghs.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_echs', 'ECHS', 'Ex-Servicemen Contributory Health Scheme (ECHS)', 'पूर्व सैनिक अंशदायी स्वास्थ्य योजना (ईसीएचएस)', 'central', NULL,
   'Department of Defence scheme providing comprehensive healthcare to ex-servicemen, their dependants and eligible family members through ECHS Polyclinics and network hospitals.', 'रक्षा मंत्रालय की योजना, जो ईसीएचएस पॉलीक्लिनिक एवं नेटवर्क अस्पतालों के माध्यम से पूर्व सैनिकों, उनके आश्रितों एवं पात्र पारिवारिक सदस्यों को व्यापक स्वास्थ्य सेवा देती है।', 'Ex-servicemen (including ECOSS/ECO), their spouses, dependent children and dependent parents who are enrolled ECHS members.', 'पूर्व सैनिक (ईसीओएस/ईसीओ सहित), उनके जीवनसाथी, आश्रित संतान तथा आश्रित माता-पिता, जो ईसीएचएस सदस्य के रूप में पंजीकृत हैं।',
   'Cashless OPD and inpatient treatment at ECHS Polyclinics and tie-up / network hospitals across India after ECHS membership verification.', 'ईसीएचएस सदस्यता सत्यापन के बाद भारत भर के ईसीएचएस पॉलीक्लिनिक एवं टाई-अप / नेटवर्क अस्पतालों में नकदी-रहित ओपीडी एवं भर्ती उपचार।', '[{"id":"echs_card","en":"ECHS membership / smart card","hi":"ईसीएचएस सदस्यता / स्मार्ट कार्ड","required":true},{"id":"discharge_summary","en":"Discharge summary (previous admissions)","hi":"डिस्चार्ज सारांश (पूर्व भर्ती)","required":false},{"id":"service_record_ppo","en":"Discharge certificate / PPO","hi":"सेवा निवृत्ति प्रमाणपत्र / पीपीओ","required":false},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true}]', NULL, 'https://echs.mod.gov.in', 'https://echs.mod.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_esic', 'ESIC', 'Employees’ State Insurance Scheme (ESIC)', 'कर्मचारी राज्य बीमा योजना (ईएसआईसी)', 'central', NULL,
   'Contributory social security scheme for industrial/salaried workers providing medical, sickness, maternity, disability and dependants’ benefits through ESIC hospitals, dispensaries and tied-in private institutions.', 'औद्योगिक/वेतनभोगी श्रमिकों के लिए अंशदायी सामाजिक सुरक्षा योजना — ईएसआईसी अस्पतालों, औषधालयों एवं संबद्ध निजी संस्थाओं के माध्यम से चिकित्सा, बीमारी, मातृत्व, विकलांगता तथा आश्रित लाभ।', 'Employees earning up to ₹21,000 per month (₹25,000 for persons with disabilities) and their dependants, covered under the ESI Act through a valid Pehchan / IP number.', 'मासिक ₹21,000 तक (दिव्यांगजनों हेतु ₹25,000 तक) आय प्राप्त करने वाले कर्मचारी तथा उनके आश्रित, वैध पहचान / आईपी संख्या के साथ ईएसआई अधिनियम के अंतर्गत कवर्ड।',
   'Medical care at ESIC hospitals/dispensaries, sickness allowance, maternity benefit, dependants’ benefit and funeral expense, with cashless treatment at tied-in institutions.', 'ईएसआईसी अस्पताल/औषधालयों में चिकित्सा, बीमारी भत्ता, मातृत्व लाभ, आश्रित लाभ तथा अंत्येष्टि व्यय; संबद्ध संस्थाओं में नकदी-रहित उपचार।', '[{"id":"pehchan_ip_card","en":"Pehchan card / Insured Person (IP) number","hi":"पहचान कार्ड / बीमित व्यक्ति (आईपी) संख्या","required":true},{"id":"esic_referral","en":"Referral form from ESIC dispensary","hi":"ईएसआईसी औषधालय का रेफरल फॉर्म","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true}]', NULL, 'https://www.esic.nic.in', 'https://www.esic.nic.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_aarogyasri_ap', 'AAROGYASRI_AP', 'Aarogyasri Health Care Trust (Andhra Pradesh)', 'आरोग्यश्री स्वास्थ्य देखभाल न्यास (आंध्र प्रदेश)', 'state', 'AP',
   'State-run cashless health protection scheme for no-income (rice/white card) households, covering listed secondary & tertiary procedures across network hospitals.', 'आय-रहित (चावल/श्वेत कार्ड) घरानों के लिए राज्य संचालित नकदी-रहित स्वास्थ्य संरक्षण योजना — नेटवर्क अस्पतालों में सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाएँ।', 'Families holding a valid rice/white card (no-income households) of Andhra Pradesh, along with AB-PMJAY eligible families for converged benefits.', 'आंध्र प्रदेश के वैध चावल/श्वेत कार्ड (आय-रहित परिवार) धारक, तथा समेकित लाभ हेतु एबी-पीएमजेएवाई पात्र परिवार।',
   'Cashless treatment for listed surgical and medical procedures up to ₹5,00,000 per family per year as notified by the Trust.', 'न्यास द्वारा अधिसूचित रूप से प्रति परिवार प्रति वर्ष ₹5,00,000 तक सूचीबद्ध शल्य एवं चिकित्सा प्रक्रियाओं में नकदी-रहित उपचार।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_atal_amrit_as', 'ATAL_AMRIT_AS', 'Atal Amrit Abhiyan', 'अटल अमृत अभियान', 'state', 'AS',
   'Assam’s health assurance scheme for BPL and notified low-income families, covering listed critical illnesses and procedures with cashless care.', 'असम की बीपीएल एवं अधिसूचित कम-आय परिवारों के लिए स्वास्थ्य आश्वासन योजना — सूचीबद्ध गंभीर बीमारियों एवं प्रक्रियाओं में नकदी-रहित उपचार।', 'Families with annual income up to ₹1,20,000 (BPL) and other categories notified by the Government of Assam.', 'वार्षिक आय ₹1,20,000 तक (बीपीएल) वाले परिवार तथा असम सरकार द्वारा अधिसूचित अन्य श्रेणियाँ।',
   'Cashless treatment up to ₹2,00,000 per family per year for listed critical illnesses and secondary procedures.', 'सूचीबद्ध गंभीर बीमारियों एवं द्वितीयक प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹2,00,000 तक नकदी-रहित उपचार।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"bpl_antdodaya_card","en":"BPL / Antyodaya ration card","hi":"बीपीएल / अंत्योदय राशन कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_farishte_dl', 'FARISHTE_DL', 'Delhi Ayushman Bharat — Farishte Dilon Ki Aapke Liye', 'दिल्ली आयुष्मान भारत — फरिश्ते दिलों की आपके लिए', 'state', 'DL',
   'Delhi Government’s scheme enabling any resident of Delhi to receive cashless treatment for listed procedures in empanelled private hospitals.', 'दिल्ली सरकार की योजना, जिसके तहत दिल्ली का कोई भी निवासी सूचीबद्ध निजी अस्पतालों में सूचीबद्ध प्रक्रियाओं का नकदी-रहित उपचार पा सकता है।', 'Any resident of Delhi requiring one of the listed procedures, irrespective of income, at empanelled private hospitals in the NCT of Delhi.', 'दिल्ली एनसीटी के किसी भी निवासी को सूचीबद्ध प्रक्रिया हेतु, आय की परवाह किए बिना, सूचीबद्ध निजी अस्पतालों में उपचार।',
   'Cashless treatment for notified procedures at empanelled private hospitals across Delhi, with government-negotiated rates.', 'दिल्ली भर में सूचीबद्ध निजी अस्पतालों में अधिसूचित प्रक्रियाओं का नकदी-रहित उपचार, सरकार द्वारा तय दरों पर।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"residence_proof","en":"Proof of residence","hi":"निवास प्रमाण","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_ddssy_ga', 'DDSSY_GA', 'Deen Dayal Swasthya Seva Yojana (DDSSY)', 'दीनदयाल स्वास्थ्य सेवा योजना (डीडीएसएसवाई)', 'state', 'GA',
   'Goa’s state health assurance scheme for residents not covered under PM-JAY, offering cashless care at government and empanelled private hospitals.', 'पीएम-जेएवाई से बाहर रहने वाले निवासियों के लिए गोवा की राज्य स्वास्थ्य आश्वासन योजना — सरकारी एवं सूचीबद्ध निजी अस्पतालों में नकदी-रहित उपचार।', 'Permanent residents of Goa with family income within the notified limit who are not beneficiaries of AB-PM-JAY.', 'गोवा के स्थायी निवासी जिनकी पारिवारिक आय अधिसूचित सीमा के भीतर है और जो एबी-पीएम-जेएवाई लाभार्थी नहीं हैं।',
   'Cashless cover for listed secondary & tertiary procedures at empanelled hospitals as notified by the Directorate of Health Services.', 'स्वास्थ्य सेवा निदेशालय द्वारा अधिसूचित रूप से सूचीबद्ध अस्पतालों में द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु नकदी-रहित कवर।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"goa_residence_income","en":"Goa residence + income proof","hi":"गोवा निवास + आय प्रमाण","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_mmjay_gj', 'MMJAY_GJ', 'Mukhyamantri Amrutum (MMJAY)', 'मुख्यमंत्री अमृतम (एमएमजेएवाई)', 'state', 'GJ',
   'Gujarat’s cashless health protection scheme for low-income families, converged with AB-PM-JAY for listed secondary & tertiary procedures.', 'कम-आय वाले परिवारों के लिए गुजरात की नकदी-रहित स्वास्थ्य संरक्षण योजना — सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु एबी-पीएम-जेएवाई के साथ समेकित।', 'Families with annual income up to ₹4,00,000 and other notified categories in Gujarat.', 'गुजरात के वार्षिक आय ₹4,00,000 तक वाले परिवार तथा अन्य अधिसूचित श्रेणियाँ।',
   'Cashless cover up to ₹5,00,000 per family per year for listed secondary & tertiary procedures at empanelled hospitals.', 'सूचीबद्ध अस्पतालों में द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_himcare_hp', 'HIMCARE_HP', 'Him Care (Himachal Pradesh)', 'हिम केयर (हिमाचल प्रदेश)', 'state', 'HP',
   'Himachal Pradesh’s health assurance scheme for families not covered under PM-JAY, offering cashless secondary & tertiary care.', 'हिमाचल प्रदेश की स्वास्थ्य आश्वासन योजना — पीएम-जेएवाई से बाहर परिवारों के लिए नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', 'Families of Himachal Pradesh identified by the state and left out of AB-PM-JAY, holding a valid Him Care card.', 'हिमाचल प्रदेश के वे परिवार जिन्हें राज्य द्वारा चिन्हित किया गया है और जो एबी-पीएम-जेएवाई से बाहर हैं; वैध हिम केयर कार्ड धारक।',
   'Cashless treatment up to ₹5,00,000 per family per year for listed procedures at empanelled hospitals.', 'सूचीबद्ध अस्पतालों में सूचीबद्ध प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_chirayu_hr', 'CHIRAYU_HR', 'Chirayu Ayushman Parivar Yojana (Haryana)', 'चिरायु आयुष्मान परिवार योजना (हरियाणा)', 'state', 'HR',
   'Haryana’s AB-PM-JAY top-up scheme covering PM-JAY left-out families with income within the notified limit, with cashless secondary & tertiary care.', 'हरियाणा की एबी-पीएम-जेएवाई टॉप-अप योजना — अधिसूचित सीमा के भीतर आय वाले पीएम-जेएवाई से बाहर परिवारों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', 'Families with annual income up to ₹1,80,000 and other PM-JAY left-out households identified through Parivar Pehchan Patra.', 'वार्षिक आय ₹1,80,000 तक वाले परिवार तथा पारिवारिक पहचान पत्र के माध्यम से चिन्हित अन्य पीएम-जेएवाई से बाहर घराने।',
   'Cashless treatment up to ₹5,00,000 per family per year at empanelled hospitals across Haryana.', 'हरियाणा भर के सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।', '[{"id":"parivar_pehchan_patra","en":"Parivar Pehchan Patra (PPP)","hi":"पारिवारिक पहचान पत्र (पीपीपी)","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_sehat_jk', 'SEHAT_JK', 'Ayushman Sehat (J&K Health Scheme)', 'आयुष्मान सेहत (जम्मू-कश्मीर स्वास्थ्य योजना)', 'state', 'JK',
   'Universal health assurance scheme of Jammu & Kashmir giving cashless secondary & tertiary care to all resident families.', 'जम्मू-कश्मीर की सार्वभौमिक स्वास्थ्य आश्वासन योजना — सभी निवासी परिवारों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', 'All families resident in Jammu & Kashmir, enrolled through the Ayushman Sehat card irrespective of income level.', 'जम्मू-कश्मीर में निवासरत सभी परिवार; आय स्तर की परवाह किए बिना आयुष्मान सेहत कार्ड से पंजीकरण।',
   'Cashless cover up to ₹5,00,000 per family per year at government and empanelled private hospitals.', 'सरकारी एवं सूचीबद्ध निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।', '[{"id":"sehat_card","en":"Ayushman Sehat card","hi":"आयुष्मान सेहत कार्ड","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_ark_ka', 'ARK_KA', 'Ayushman Bharat Arogya Karnataka (AB-ArK)', 'आयुष्मान भारत आरोग्य कर्नाटक (एबी-आरके)', 'state', 'KA',
   'Karnataka’s converged AB-PMJAY + state health protection scheme providing cashless care to NFSA/SECC families and other notified priority groups.', 'कर्नाटक की समेकित एबी-पीएमजेएवाई + राज्य स्वास्थ्य संरक्षण योजना, एनएफएसए/सेच्छ परिवारों एवं अन्य अधिसूचित प्राथमिक समूहों को नकदी-रहित उपचार।', 'NFSA/SECC-identified families, registered construction and sanitation workers, senior citizens and other groups notified by the Government of Karnataka.', 'एनएफएसए/सेच्छ में चिन्हित परिवार, पंजीकृत निर्माण एवं सफाई कर्मचारी, वरिष्ठ नागरिक तथा कर्नाटक सरकार द्वारा अधिसूचित अन्य समूह।',
   'Cashless secondary & tertiary care up to ₹5,00,000 per family per year at AB-ArK / PM-JAY empanelled hospitals.', 'एबी-आरके / पीएम-जेएवाई सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', 'https://swasthya.karnataka.gov.in', 'https://swasthya.karnataka.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_kasp_kl', 'KASP_KL', 'Kerala Karunya Arogya Suraksha Yojana (KASP)', 'केरल करुणा आरोग्य सुरक्षा योजना (के-एसपी)', 'state', 'KL',
   'Kerala’s AB-PMJAY-converged health assurance scheme giving cashless secondary & tertiary care to eligible households.', 'केरल की एबी-पीएमजेएवाई-समेकित स्वास्थ्य आश्वासन योजना — पात्र घरानों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', 'NFSA priority households and other families identified by the Government of Kerala, enrolled through KASP/PM-JAY family ID.', 'एनएफएसए प्राथमिक घराने तथा केरल सरकार द्वारा चिन्हित अन्य परिवार; के-एसपी/पीएम-जेएवाई पारिवारिक आईडी से पंजीकरण।',
   'Cashless cover up to ₹5,00,000 per family per year at government and empanelled private hospitals in Kerala.', 'केरल के सरकारी एवं सूचीबद्ध निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', '14555', 'https://swasthya.kerala.gov.in', 'https://swasthya.kerala.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_mjpjay_mh', 'MJPJAY_MH', 'Mahatma Jyotirao Phule Jan Arogya Yojana (MJPJAY)', 'महात्मा ज्योतिबाफूले जन आरोग्य योजना (एमजेपीजेएवाई)', 'state', 'MH',
   'Maharashtra’s flagship cashless health scheme for notified card categories, farmers and other vulnerable groups, covering listed procedures in government and private hospitals.', 'महाराष्ट्र की प्रमुख नकदी-रहित स्वास्थ्य योजना — अधिसूचित कार्ड श्रेणियों, किसानों एवं अन्य संवेदनशील समूहों हेतु, सरकारी व निजी अस्पतालों में सूचीबद्ध प्रक्रियाएँ।', 'Families holding notified ration-card categories (yellow/orange), registered farmers, journalists and other groups notified by the Government of Maharashtra.', 'अधिसूचित राशन-कार्ड श्रेणियों (पीला/नारंगी) वाले परिवार, पंजीकृत किसान, पत्रकार तथा महाराष्ट्र सरकार द्वारा अधिसूचित अन्य समूह।',
   'Cashless treatment up to ₹5,00,000 per family per year for listed secondary & tertiary procedures.', 'सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', '14555', 'https://arogya.maharashtra.gov.in', 'https://arogya.maharashtra.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_bsky_od', 'BSKY_OD', 'Biju Swasthya Kalyan Yojana (BSKY)', 'बिजू स्वास्थ्य कल्याण योजना (बीएसकेवाई)', 'state', 'OD',
   'Odisha’s universal health assurance programme giving cashless secondary & tertiary care to resident families, with enhanced cover for women members.', 'ओडिशा का सार्वभौमिक स्वास्थ्य आश्वासन कार्यक्रम — निवासी परिवारों को नकदी-रहित द्वितीयक एवं तृतीयक उपचार, महिला सदस्यों हेतु उन्नत कवर सहित।', 'All resident families of Odisha enrolled through the BSKY smart card, with priority benefits for women and BPL households.', 'बीएसकेवाई स्मार्ट कार्ड से पंजीकृत ओडिशा के सभी निवासी परिवार; महिलाओं तथा बीपीएल घरानों को प्राथमिकता लाभ।',
   'Cashless cover up to ₹5,00,000 per family per year for listed procedures, with enhanced limits for women members as notified.', 'सूचीबद्ध प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर; महिला सदस्यों हेतु अधिसूचित रूप से उन्नत सीमाएँ।', '[{"id":"bsky_smart_card","en":"BSKY smart card","hi":"बीएसकेवाई स्मार्ट कार्ड","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_sarbat_pb', 'SARBAT_PB', 'Sarbat Sehat Bima Yojana', 'सर्वत सेहत बीमा योजना', 'state', 'PB',
   'Punjab’s AB-PM-JAY implementation giving cashless hospitalisation cover to NFSA/SECC families and left-out households notified by the state.', 'पंजाब का एबी-पीएम-जेएवाई कार्यान्वयन — एनएफएसए/सेच्छ परिवारों तथा राज्य द्वारा अधिसूचित बाहर-छूटे घरानों को नकदी-रहित भर्ती कवर।', 'NFSA/SECC-identified families in Punjab and other households enrolled by the state under the scheme.', 'पंजाब के एनएफएसए/सेच्छ में चिन्हित परिवार तथा राज्य द्वारा योजना में पंजीकृत अन्य घराने।',
   'Cashless treatment up to ₹5,00,000 per family per year at empanelled public and private hospitals.', 'सूचीबद्ध सार्वजनिक एवं निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_chiranjeevi_rj', 'CHIRANJEEVI_RJ', 'Mukhyamantri Ayushman Arogya Yojana (Chiranjeevi)', 'मुख्यमंत्री आयुष्मान आरोग्य योजना (चिरंजीवी)', 'state', 'RJ',
   'Rajasthan’s universal health assurance scheme providing cashless treatment to resident families, with an enhanced cover for accidental & critical illness.', 'राजस्थान की सार्वभौमिक स्वास्थ्य आश्वासन योजना — निवासी परिवारों को नकदी-रहित उपचार, दुर्घटना एवं गंभीर बीमारी हेतु उन्नत कवर सहित।', 'All resident families of Rajasthan enrolled through Jan Aadhaar; both subsidised (BPL) and contributory (ABPL) premium modes are available.', 'जन आधार के माध्यम से पंजीकृत राजस्थान के सभी निवासी परिवार; अनुदानित (बीपीएल) तथा अंशदायी (एबीपीएल) प्रीमियम मोड उपलब्ध।',
   'Cashless cover up to ₹5,00,000 per family per year for listed procedures, plus up to ₹10,00,000 for accidental and critical illnesses as notified.', 'सूचीबद्ध प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर, साथ ही दुर्घटना एवं गंभीर बीमारियों हेतु अधिसूचित रूप से ₹10,00,000 तक।', '[{"id":"jan_aadhaar","en":"Jan Aadhaar card","hi":"जन आधार कार्ड","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"bank_passbook","en":"Bank passbook of the primary member","hi":"मुख्य सदस्य की बैंक पासबुक","required":true}]', '14555', 'https://swasthya.rajasthan.gov.in', 'https://swasthya.rajasthan.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_cmchis_tn', 'CMCHIS_TN', 'Chief Minister’s Comprehensive Health Insurance Scheme (Tamil Nadu)', 'मुख्यमंत्री व्यापक स्वास्थ्य बीमा योजना (तमिलनाडु)', 'state', 'TN',
   'Tamil Nadu’s state health insurance scheme providing cashless secondary & tertiary care to eligible families through government and empanelled private hospitals.', 'तमिलनाडु की राज्य स्वास्थ्य बीमा योजना — पात्र परिवारों को सरकारी एवं सूचीबद्ध निजी अस्पतालों में नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', 'Families identified by the Government of Tamil Nadu on income criteria and holding a valid CMCHIS smart card / e-card.', 'आय मानदंडों पर तमिलनाडु सरकार द्वारा चिन्हित तथा वैध सीएमसीएचआईएस स्मार्ट कार्ड / ई-कार्ड धारक परिवार।',
   'Cashless treatment up to ₹5,00,000 per family per year for listed conditions, with post-hospitalisation follow-up cover.', 'सूचीबद्ध बीमारियों हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार, अस्पताल-पश्चात फॉलो-अप कवर सहित।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_aarogyasri_ts', 'AAROGYASRI_TS', 'Aarogyasri Health Care Scheme (Telangana)', 'आरोग्यश्री स्वास्थ्य देखभाल योजना (तेलंगाना)', 'state', 'TS',
   'Telangana’s cashless health scheme for white-card / no-income families, covering listed procedures in government and empanelled private hospitals.', 'तेलंगाना की श्वेत-कार्ड / आय-रहित परिवारों के लिए नकदी-रहित स्वास्थ्य योजना — सरकारी एवं सूचीबद्ध निजी अस्पतालों में सूचीबद्ध प्रक्रियाएँ।', 'White card (no-income) families of Telangana and AB-PMJAY eligible households notified by the state.', 'तेलंगाना के श्वेत कार्ड (आय-रहित) परिवार तथा राज्य द्वारा अधिसूचित एबी-पीएमजेएवाई पात्र घराने।',
   'Cashless cover up to ₹5,00,000 per family per year for listed secondary, tertiary and critical-care procedures.', 'सूचीबद्ध द्वितीयक, तृतीयक एवं गंभीर-देखभाल प्रक्रियाओं हेतु प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित कवर।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_ujjwala_up', 'UJJWALA_UP', 'Ayushman Ujjwala Yojana (Uttar Pradesh)', 'आयुष्मान उज्ज्वला योजना (उत्तर प्रदेश)', 'state', 'UP',
   'Uttar Pradesh scheme for women from destitute, single-parent and left-out households, extending cashless secondary & tertiary care beyond the PM-JAY list.', 'उत्तर प्रदेश की निर्धन, एकल-अभिभावक एवं बाहर-छूटे घरानों की महिलाओं हेतु योजना — पीएम-जेएवाई सूची के बाहर नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', 'Women from widowed, destitute, single-woman, transgender and other vulnerable households notified by the Government of Uttar Pradesh.', 'उत्तर प्रदेश सरकार द्वारा अधिसूचित विधवा, निर्धन, एकल-महिला, ट्रांसजेंडर तथा अन्य संवेदनशील घरानों की महिलाएँ।',
   'Cashless treatment for listed secondary & tertiary procedures at empanelled hospitals as notified by the state.', 'राज्य द्वारा अधिसूचित रूप से सूचीबद्ध अस्पतालों में सूचीबद्ध द्वितीयक एवं तृतीयक प्रक्रियाओं में नकदी-रहित उपचार।', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"ujjwala_destitution_proof","en":"Proof of destitution / widowhood (as applicable)","hi":"निर्धनता / विधवावस्था का प्रमाण (लागू होने पर)","required":true},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', '14555', NULL, 'https://pmjay.gov.in');
INSERT INTO schemes (
  id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi,
  coverage_en, coverage_hi, documents_json, helpline, official_url, source_url
) VALUES ('sch_swasthya_sathi_wb', 'SWASTHYA_SATHI_WB', 'Swasthya Sathi', 'स्वास्थ्य साथी', 'state', 'WB',
   'West Bengal’s flagship health protection scheme with the woman of the family as the primary member, giving cashless secondary & tertiary care at government and empanelled hospitals.', 'पश्चिम बंगाल की प्रमुख स्वास्थ्य संरक्षण योजना जिसमें परिवार की महिला मुख्य सदस्य होती है — सरकारी एवं सूचीबद्ध अस्पतालों में नकदी-रहित द्वितीयक एवं तृतीयक उपचार।', 'Women-headed households (BPL and others as notified), self-help group members and other families identified by the Government of West Bengal.', 'महिला-प्रधान घराने (बीपीएल तथा अन्य अधिसूचित), स्वयं-सहायता समूह सदस्य एवं पश्चिम बंगाल सरकार द्वारा चिन्हित अन्य परिवार।',
   'Cashless treatment up to ₹5,00,000 per family per year, including pre-existing conditions and day-care procedures.', 'प्रति परिवार प्रति वर्ष ₹5,00,000 तक नकदी-रहित उपचार, पहले से मौजूद बीमारियों एवं डे-केयर प्रक्रियाओं सहित।', '[{"id":"swasthya_sathi_card","en":"Swasthya Sathi card","hi":"स्वास्थ्य साथी कार्ड","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"bank_passbook","en":"Bank passbook of the primary member","hi":"मुख्य सदस्य की बैंक पासबुक","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true}]', '14555', 'https://swasthyasathi.gov.in', 'https://swasthyasathi.gov.in');

-- facilities (250 rows)
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_hospital_andhra-medical-college-and-king-george-hospital', 'Andhra Medical College & King George Hospital', 'आंध्र चिकित्सा विज्ञान महाविद्यालय एवं किंग जॉर्ज अस्पताल', 'hospital', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'Visakhapatnam', 'Visakhapatnam', 'Andhra Medical College & King George Hospital, Visakhapatnam, Andhra Pradesh', 'आंध्र चिकित्सा विज्ञान महाविद्यालय एवं किंग जॉर्ज अस्पताल, विशाखापट्टनम, आंध्र प्रदेश', '0891-79950470', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_AP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_hospital_government-general-hospital-guntur', 'Government General Hospital, Guntur', 'सरकारी सामान्य अस्पताल, गुंटूर', 'hospital', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'Guntur', 'Guntur', 'Government General Hospital, Guntur, Guntur, Andhra Pradesh', 'सरकारी सामान्य अस्पताल, गुंटूर, गुंटूर, आंध्र प्रदेश', '0891-78147369', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_AP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_hospital_rajiv-institute-of-medical-sciences-kadapa', 'Rajiv Institute of Medical Sciences, Kadapa', 'राजीव चिकित्सा विज्ञान संस्थान, कडपा', 'hospital', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'YSR Kadapa', 'Kadapa', 'Rajiv Institute of Medical Sciences, Kadapa, Kadapa, Andhra Pradesh', 'राजीव चिकित्सा विज्ञान संस्थान, कडपा, कडपा, आंध्र प्रदेश', '0891-39584738', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_AP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_hospital_sri-venkateswara-medical-college-hospital-tirupati', 'Sri Venkateswara Medical College Hospital, Tirupati', 'श्री वेंकटेश्वर चिकित्सा महाविद्यालय अस्पताल, तिरुपति', 'hospital', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'Tirupati', 'Tirupati', 'Sri Venkateswara Medical College Hospital, Tirupati, Tirupati, Andhra Pradesh', 'श्री वेंकटेश्वर चिकित्सा महाविद्यालय अस्पताल, तिरुपति, तिरुपति, आंध्र प्रदेश', '0891-71544746', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_AP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_jan_aushadhi_visakhapatnam-0', 'Jan Aushadhi Kendra (PMBJK), Andhra Medical College & King George Hospital', 'जन औषधि केंद्र (पीएमबीजेके), आंध्र चिकित्सा विज्ञान महाविद्यालय एवं किंग जॉर्ज अस्पताल', 'jan_aushadhi', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'Visakhapatnam', 'Visakhapatnam', 'Jan Aushadhi Kendra (PMBJK), Andhra Medical College & King George Hospital, Visakhapatnam, Andhra Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), आंध्र चिकित्सा विज्ञान महाविद्यालय एवं किंग जॉर्ज अस्पताल, विशाखापट्टनम, आंध्र प्रदेश', '0891-58206108', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_jan_aushadhi_kadapa-1', 'Jan Aushadhi Kendra (PMBJK), Rajiv Institute of Medical Sciences, Kadapa', 'जन औषधि केंद्र (पीएमबीजेके), राजीव चिकित्सा विज्ञान संस्थान, कडपा', 'jan_aushadhi', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'YSR Kadapa', 'Kadapa', 'Jan Aushadhi Kendra (PMBJK), Rajiv Institute of Medical Sciences, Kadapa, Kadapa, Andhra Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), राजीव चिकित्सा विज्ञान संस्थान, कडपा, कडपा, आंध्र प्रदेश', '0891-46672152', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_blood_bank_government-general-hospital-guntur', 'Government Blood Bank — Government General Hospital, Guntur', 'सरकारी रक्त केंद्र — सरकारी सामान्य अस्पताल, गुंटूर', 'blood_bank', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'Guntur', 'Guntur', 'Government Blood Bank — Government General Hospital, Guntur, Guntur, Andhra Pradesh', 'सरकारी रक्त केंद्र — सरकारी सामान्य अस्पताल, गुंटूर, गुंटूर, आंध्र प्रदेश', '0891-39376625', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_blood_bank_sri-venkateswara-medical-college-hospital-tirupati', 'Government Blood Bank — Sri Venkateswara Medical College Hospital, Tirupati', 'सरकारी रक्त केंद्र — श्री वेंकटेश्वर चिकित्सा महाविद्यालय अस्पताल, तिरुपति', 'blood_bank', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   'Tirupati', 'Tirupati', 'Government Blood Bank — Sri Venkateswara Medical College Hospital, Tirupati, Tirupati, Andhra Pradesh', 'सरकारी रक्त केंद्र — श्री वेंकटेश्वर चिकित्सा महाविद्यालय अस्पताल, तिरुपति, तिरुपति, आंध्र प्रदेश', '0891-73280979', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_helpline_108', 'Emergency Ambulance Service (108) — Andhra Pradesh', 'आपातकालीन एम्बुलेंस सेवा (108) — आंध्र प्रदेश', 'helpline', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   NULL, 'Visakhapatnam', 'State-wide service, Andhra Pradesh', 'राज्यव्यापी सेवा, आंध्र प्रदेश', NULL, '108', 17.686, 83.216,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ap_helpline_104', 'Health Helpline (104) — Andhra Pradesh', 'स्वास्थ्य हेल्पलाइन (104) — आंध्र प्रदेश', 'helpline', 'AP', 'Andhra Pradesh', 'आंध्र प्रदेश',
   NULL, 'Visakhapatnam', 'State-wide service, Andhra Pradesh', 'राज्यव्यापी सेवा, आंध्र प्रदेश', NULL, '104', 17.686, 83.216,
   '["AAROGYASRI_AP"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_hospital_tomo-riba-institute-of-health-and-medical-sciences-naharlagu', 'Tomo Riba Institute of Health & Medical Sciences, Naharlagun', 'टोमो रिबा स्वास्थ्य एवं चिकित्सा विज्ञान संस्थान, नहरलागुन', 'hospital', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'Papum Pare', 'Naharlagun', 'Tomo Riba Institute of Health & Medical Sciences, Naharlagun, Naharlagun, Arunachal Pradesh', 'टोमो रिबा स्वास्थ्य एवं चिकित्सा विज्ञान संस्थान, नहरलागुन, नहरलागुन, अरुणाचल प्रदेश', '0360-75279714', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_hospital_district-hospital-itanagar', 'District Hospital, Itanagar', 'जिला अस्पताल, ईटानगर', 'hospital', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'Papum Pare', 'Itanagar', 'District Hospital, Itanagar, Itanagar, Arunachal Pradesh', 'जिला अस्पताल, ईटानगर, ईटानगर, अरुणाचल प्रदेश', '0360-41645069', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_hospital_district-hospital-ziro', 'District Hospital, Ziro', 'जिला अस्पताल, ज़िरो', 'hospital', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'Lower Subansiri', 'Ziro', 'District Hospital, Ziro, Ziro, Arunachal Pradesh', 'जिला अस्पताल, ज़िरो, ज़िरो, अरुणाचल प्रदेश', '0360-42098012', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_hospital_district-hospital-pasighat', 'District Hospital, Pasighat', 'जिला अस्पताल, पासीघाट', 'hospital', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'East Siang', 'Pasighat', 'District Hospital, Pasighat, Pasighat, Arunachal Pradesh', 'जिला अस्पताल, पासीघाट, पासीघाट, अरुणाचल प्रदेश', '0360-78567714', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_jan_aushadhi_naharlagun-0', 'Jan Aushadhi Kendra (PMBJK), Tomo Riba Institute of Health & Medical Sciences, Naharlagun', 'जन औषधि केंद्र (पीएमबीजेके), टोमो रिबा स्वास्थ्य एवं चिकित्सा विज्ञान संस्थान, नहरलागुन', 'jan_aushadhi', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'Papum Pare', 'Naharlagun', 'Jan Aushadhi Kendra (PMBJK), Tomo Riba Institute of Health & Medical Sciences, Naharlagun, Naharlagun, Arunachal Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), टोमो रिबा स्वास्थ्य एवं चिकित्सा विज्ञान संस्थान, नहरलागुन, नहरलागुन, अरुणाचल प्रदेश', '0360-41113733', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_jan_aushadhi_ziro-1', 'Jan Aushadhi Kendra (PMBJK), District Hospital, Ziro', 'जन औषधि केंद्र (पीएमबीजेके), जिला अस्पताल, ज़िरो', 'jan_aushadhi', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'Lower Subansiri', 'Ziro', 'Jan Aushadhi Kendra (PMBJK), District Hospital, Ziro, Ziro, Arunachal Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), जिला अस्पताल, ज़िरो, ज़िरो, अरुणाचल प्रदेश', '0360-69807316', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_blood_bank_district-hospital-itanagar', 'Government Blood Bank — District Hospital, Itanagar', 'सरकारी रक्त केंद्र — जिला अस्पताल, ईटानगर', 'blood_bank', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'Papum Pare', 'Itanagar', 'Government Blood Bank — District Hospital, Itanagar, Itanagar, Arunachal Pradesh', 'सरकारी रक्त केंद्र — जिला अस्पताल, ईटानगर, ईटानगर, अरुणाचल प्रदेश', '0360-73849814', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_blood_bank_district-hospital-pasighat', 'Government Blood Bank — District Hospital, Pasighat', 'सरकारी रक्त केंद्र — जिला अस्पताल, पासीघाट', 'blood_bank', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   'East Siang', 'Pasighat', 'Government Blood Bank — District Hospital, Pasighat, Pasighat, Arunachal Pradesh', 'सरकारी रक्त केंद्र — जिला अस्पताल, पासीघाट, पासीघाट, अरुणाचल प्रदेश', '0360-70244972', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_helpline_108', 'Emergency Ambulance Service (108) — Arunachal Pradesh', 'आपातकालीन एम्बुलेंस सेवा (108) — अरुणाचल प्रदेश', 'helpline', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   NULL, 'Naharlagun', 'State-wide service, Arunachal Pradesh', 'राज्यव्यापी सेवा, अरुणाचल प्रदेश', NULL, '108', 27.5, 94.5,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ar_helpline_104', 'Health Helpline (104) — Arunachal Pradesh', 'स्वास्थ्य हेल्पलाइन (104) — अरुणाचल प्रदेश', 'helpline', 'AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश',
   NULL, 'Naharlagun', 'State-wide service, Arunachal Pradesh', 'राज्यव्यापी सेवा, अरुणाचल प्रदेश', NULL, '104', 27.5, 94.5,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_hospital_gauhati-medical-college-and-hospital', 'Gauhati Medical College & Hospital', 'गौहाटी चिकित्सा महाविद्यालय एवं अस्पताल', 'hospital', 'AS', 'Assam', 'असम',
   'Kamrup', 'Guwahati', 'Gauhati Medical College & Hospital, Guwahati, Assam', 'गौहाटी चिकित्सा महाविद्यालय एवं अस्पताल, गुवाहाटी, असम', '0361-12989301', '108', NULL, NULL,
   '["PMJAY","ATAL_AMRIT_AS","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bpl_antdodaya_card","en":"BPL / Antyodaya ration card","hi":"बीपीएल / अंत्योदय राशन कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_hospital_silchar-medical-college-and-hospital', 'Silchar Medical College & Hospital', 'सिलचर चिकित्सा महाविद्यालय एवं अस्पताल', 'hospital', 'AS', 'Assam', 'असम',
   'Cachar', 'Silchar', 'Silchar Medical College & Hospital, Silchar, Assam', 'सिलचर चिकित्सा महाविद्यालय एवं अस्पताल, सिलचर, असम', '0361-35837592', '108', NULL, NULL,
   '["PMJAY","ATAL_AMRIT_AS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bpl_antdodaya_card","en":"BPL / Antyodaya ration card","hi":"बीपीएल / अंत्योदय राशन कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_hospital_assam-medical-college-dibrugarh', 'Assam Medical College, Dibrugarh', 'आसाम चिकित्सा महाविद्यालय, डिब्रूगढ़', 'hospital', 'AS', 'Assam', 'असम',
   'Dibrugarh', 'Dibrugarh', 'Assam Medical College, Dibrugarh, Dibrugarh, Assam', 'आसाम चिकित्सा महाविद्यालय, डिब्रूगढ़, डिब्रूगढ़, असम', '0361-73912176', '108', NULL, NULL,
   '["PMJAY","ATAL_AMRIT_AS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bpl_antdodaya_card","en":"BPL / Antyodaya ration card","hi":"बीपीएल / अंत्योदय राशन कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_hospital_jorhat-medical-college-and-hospital', 'Jorhat Medical College & Hospital', 'जोरहाट चिकित्सा महाविद्यालय एवं अस्पताल', 'hospital', 'AS', 'Assam', 'असम',
   'Jorhat', 'Jorhat', 'Jorhat Medical College & Hospital, Jorhat, Assam', 'जोरहाट चिकित्सा महाविद्यालय एवं अस्पताल, जोरहाट, असम', '0361-79975349', '108', NULL, NULL,
   '["PMJAY","ATAL_AMRIT_AS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bpl_antdodaya_card","en":"BPL / Antyodaya ration card","hi":"बीपीएल / अंत्योदय राशन कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_jan_aushadhi_guwahati-0', 'Jan Aushadhi Kendra (PMBJK), Gauhati Medical College & Hospital', 'जन औषधि केंद्र (पीएमबीजेके), गौहाटी चिकित्सा महाविद्यालय एवं अस्पताल', 'jan_aushadhi', 'AS', 'Assam', 'असम',
   'Kamrup', 'Guwahati', 'Jan Aushadhi Kendra (PMBJK), Gauhati Medical College & Hospital, Guwahati, Assam', 'जन औषधि केंद्र (पीएमबीजेके), गौहाटी चिकित्सा महाविद्यालय एवं अस्पताल, गुवाहाटी, असम', '0361-30118636', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_jan_aushadhi_dibrugarh-1', 'Jan Aushadhi Kendra (PMBJK), Assam Medical College, Dibrugarh', 'जन औषधि केंद्र (पीएमबीजेके), आसाम चिकित्सा महाविद्यालय, डिब्रूगढ़', 'jan_aushadhi', 'AS', 'Assam', 'असम',
   'Dibrugarh', 'Dibrugarh', 'Jan Aushadhi Kendra (PMBJK), Assam Medical College, Dibrugarh, Dibrugarh, Assam', 'जन औषधि केंद्र (पीएमबीजेके), आसाम चिकित्सा महाविद्यालय, डिब्रूगढ़, डिब्रूगढ़, असम', '0361-71143695', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_blood_bank_silchar-medical-college-and-hospital', 'Government Blood Bank — Silchar Medical College & Hospital', 'सरकारी रक्त केंद्र — सिलचर चिकित्सा महाविद्यालय एवं अस्पताल', 'blood_bank', 'AS', 'Assam', 'असम',
   'Cachar', 'Silchar', 'Government Blood Bank — Silchar Medical College & Hospital, Silchar, Assam', 'सरकारी रक्त केंद्र — सिलचर चिकित्सा महाविद्यालय एवं अस्पताल, सिलचर, असम', '0361-85707397', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_blood_bank_jorhat-medical-college-and-hospital', 'Government Blood Bank — Jorhat Medical College & Hospital', 'सरकारी रक्त केंद्र — जोरहाट चिकित्सा महाविद्यालय एवं अस्पताल', 'blood_bank', 'AS', 'Assam', 'असम',
   'Jorhat', 'Jorhat', 'Government Blood Bank — Jorhat Medical College & Hospital, Jorhat, Assam', 'सरकारी रक्त केंद्र — जोरहाट चिकित्सा महाविद्यालय एवं अस्पताल, जोरहाट, असम', '0361-72814997', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_helpline_108', 'Emergency Ambulance Service (108) — Assam', 'आपातकालीन एम्बुलेंस सेवा (108) — असम', 'helpline', 'AS', 'Assam', 'असम',
   NULL, 'Guwahati', 'State-wide service, Assam', 'राज्यव्यापी सेवा, असम', NULL, '108', 26.2, 92.94,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_as_helpline_104', 'Health Helpline (104) — Assam', 'स्वास्थ्य हेल्पलाइन (104) — असम', 'helpline', 'AS', 'Assam', 'असम',
   NULL, 'Guwahati', 'State-wide service, Assam', 'राज्यव्यापी सेवा, असम', NULL, '104', 26.2, 92.94,
   '["ATAL_AMRIT_AS"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_hospital_indira-gandhi-institute-of-medical-sciences-patna', 'Indira Gandhi Institute of Medical Sciences, Patna', 'इंदिरा गांधी चिकित्सा विज्ञान संस्थान, पटना', 'hospital', 'BR', 'Bihar', 'बिहार',
   'Patna', 'Patna', 'Indira Gandhi Institute of Medical Sciences, Patna, Patna, Bihar', 'इंदिरा गांधी चिकित्सा विज्ञान संस्थान, पटना, पटना, बिहार', '0612-62316445', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_hospital_patna-medical-college-and-hospital', 'Patna Medical College & Hospital', 'पटना चिकित्सा महाविद्यालय एवं अस्पताल, पटना', 'hospital', 'BR', 'Bihar', 'बिहार',
   'Patna', 'Patna', 'Patna Medical College & Hospital, Patna, Bihar', 'पटना चिकित्सा महाविद्यालय एवं अस्पताल, पटना, पटना, बिहार', '0612-74372570', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_hospital_nalanda-medical-college-and-hospital', 'Nalanda Medical College & Hospital', 'नालंदा चिकित्सा महाविद्यालय एवं अस्पताल', 'hospital', 'BR', 'Bihar', 'बिहार',
   'Patna', 'Patna', 'Nalanda Medical College & Hospital, Patna, Bihar', 'नालंदा चिकित्सा महाविद्यालय एवं अस्पताल, पटना, बिहार', '0612-15880646', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_hospital_darbhanga-medical-college-and-hospital', 'Darbhanga Medical College & Hospital', 'दरभंगा चिकित्सा महाविद्यालय एवं अस्पताल', 'hospital', 'BR', 'Bihar', 'बिहार',
   'Darbhanga', 'Darbhanga', 'Darbhanga Medical College & Hospital, Darbhanga, Bihar', 'दरभंगा चिकित्सा महाविद्यालय एवं अस्पताल, दरभंगा, बिहार', '0612-91741859', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_jan_aushadhi_patna-0', 'Jan Aushadhi Kendra (PMBJK), Indira Gandhi Institute of Medical Sciences, Patna', 'जन औषधि केंद्र (पीएमबीजेके), इंदिरा गांधी चिकित्सा विज्ञान संस्थान, पटना', 'jan_aushadhi', 'BR', 'Bihar', 'बिहार',
   'Patna', 'Patna', 'Jan Aushadhi Kendra (PMBJK), Indira Gandhi Institute of Medical Sciences, Patna, Patna, Bihar', 'जन औषधि केंद्र (पीएमबीजेके), इंदिरा गांधी चिकित्सा विज्ञान संस्थान, पटना, पटना, बिहार', '0612-17054041', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_jan_aushadhi_patna-1', 'Jan Aushadhi Kendra (PMBJK), Nalanda Medical College & Hospital', 'जन औषधि केंद्र (पीएमबीजेके), नालंदा चिकित्सा महाविद्यालय एवं अस्पताल', 'jan_aushadhi', 'BR', 'Bihar', 'बिहार',
   'Patna', 'Patna', 'Jan Aushadhi Kendra (PMBJK), Nalanda Medical College & Hospital, Patna, Bihar', 'जन औषधि केंद्र (पीएमबीजेके), नालंदा चिकित्सा महाविद्यालय एवं अस्पताल, पटना, बिहार', '0612-96672294', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_blood_bank_patna-medical-college-and-hospital', 'Government Blood Bank — Patna Medical College & Hospital', 'सरकारी रक्त केंद्र — पटना चिकित्सा महाविद्यालय एवं अस्पताल, पटना', 'blood_bank', 'BR', 'Bihar', 'बिहार',
   'Patna', 'Patna', 'Government Blood Bank — Patna Medical College & Hospital, Patna, Bihar', 'सरकारी रक्त केंद्र — पटना चिकित्सा महाविद्यालय एवं अस्पताल, पटना, पटना, बिहार', '0612-26587682', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_blood_bank_darbhanga-medical-college-and-hospital', 'Government Blood Bank — Darbhanga Medical College & Hospital', 'सरकारी रक्त केंद्र — दरभंगा चिकित्सा महाविद्यालय एवं अस्पताल', 'blood_bank', 'BR', 'Bihar', 'बिहार',
   'Darbhanga', 'Darbhanga', 'Government Blood Bank — Darbhanga Medical College & Hospital, Darbhanga, Bihar', 'सरकारी रक्त केंद्र — दरभंगा चिकित्सा महाविद्यालय एवं अस्पताल, दरभंगा, बिहार', '0612-10863779', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_helpline_108', 'Emergency Ambulance Service (108) — Bihar', 'आपातकालीन एम्बुलेंस सेवा (108) — बिहार', 'helpline', 'BR', 'Bihar', 'बिहार',
   NULL, 'Patna', 'State-wide service, Bihar', 'राज्यव्यापी सेवा, बिहार', NULL, '108', 25.6, 85.14,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_br_helpline_104', 'Health Helpline (104) — Bihar', 'स्वास्थ्य हेल्पलाइन (104) — बिहार', 'helpline', 'BR', 'Bihar', 'बिहार',
   NULL, 'Patna', 'State-wide service, Bihar', 'राज्यव्यापी सेवा, बिहार', NULL, '104', 25.6, 85.14,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_hospital_dr-b-r-ambedkar-memorial-hospital-raipur', 'Dr. B. R. Ambedkar Memorial Hospital, Raipur', 'डॉ. बी. आर. अम्बेडकर स्मृति अस्पताल, रायपुर', 'hospital', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Raipur', 'Raipur', 'Dr. B. R. Ambedkar Memorial Hospital, Raipur, Raipur, Chhattisgarh', 'डॉ. बी. आर. अम्बेडकर स्मृति अस्पताल, रायपुर, रायपुर, छत्तीसगढ़', '0771-74771847', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_hospital_government-medical-college-and-hospital-bilaspur', 'Government Medical College & Hospital, Bilaspur', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, बिलासपुर', 'hospital', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Bilaspur', 'Bilaspur', 'Government Medical College & Hospital, Bilaspur, Bilaspur, Chhattisgarh', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, बिलासपुर, बिलासपुर, छत्तीसगढ़', '0771-72719192', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_hospital_district-hospital-rajnandgaon', 'District Hospital, Rajnandgaon', 'जिला अस्पताल, राजनांदगांव', 'hospital', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Rajnandgaon', 'Rajnandgaon', 'District Hospital, Rajnandgaon, Rajnandgaon, Chhattisgarh', 'जिला अस्पताल, राजनांदगांव, राजनांदगांव, छत्तीसगढ़', '0771-53207480', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_hospital_district-hospital-jagdalpur', 'District Hospital, Jagdalpur', 'जिला अस्पताल, जगदलपुर', 'hospital', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Bastar', 'Jagdalpur', 'District Hospital, Jagdalpur, Jagdalpur, Chhattisgarh', 'जिला अस्पताल, जगदलपुर, जगदलपुर, छत्तीसगढ़', '0771-99809351', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_jan_aushadhi_raipur-0', 'Jan Aushadhi Kendra (PMBJK), Dr. B. R. Ambedkar Memorial Hospital, Raipur', 'जन औषधि केंद्र (पीएमबीजेके), डॉ. बी. आर. अम्बेडकर स्मृति अस्पताल, रायपुर', 'jan_aushadhi', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Raipur', 'Raipur', 'Jan Aushadhi Kendra (PMBJK), Dr. B. R. Ambedkar Memorial Hospital, Raipur, Raipur, Chhattisgarh', 'जन औषधि केंद्र (पीएमबीजेके), डॉ. बी. आर. अम्बेडकर स्मृति अस्पताल, रायपुर, रायपुर, छत्तीसगढ़', '0771-90585533', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_jan_aushadhi_rajnandgaon-1', 'Jan Aushadhi Kendra (PMBJK), District Hospital, Rajnandgaon', 'जन औषधि केंद्र (पीएमबीजेके), जिला अस्पताल, राजनांदगांव', 'jan_aushadhi', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Rajnandgaon', 'Rajnandgaon', 'Jan Aushadhi Kendra (PMBJK), District Hospital, Rajnandgaon, Rajnandgaon, Chhattisgarh', 'जन औषधि केंद्र (पीएमबीजेके), जिला अस्पताल, राजनांदगांव, राजनांदगांव, छत्तीसगढ़', '0771-91178996', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_blood_bank_government-medical-college-and-hospital-bilaspur', 'Government Blood Bank — Government Medical College & Hospital, Bilaspur', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, बिलासपुर', 'blood_bank', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Bilaspur', 'Bilaspur', 'Government Blood Bank — Government Medical College & Hospital, Bilaspur, Bilaspur, Chhattisgarh', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, बिलासपुर, बिलासपुर, छत्तीसगढ़', '0771-72751770', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_blood_bank_district-hospital-jagdalpur', 'Government Blood Bank — District Hospital, Jagdalpur', 'सरकारी रक्त केंद्र — जिला अस्पताल, जगदलपुर', 'blood_bank', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   'Bastar', 'Jagdalpur', 'Government Blood Bank — District Hospital, Jagdalpur, Jagdalpur, Chhattisgarh', 'सरकारी रक्त केंद्र — जिला अस्पताल, जगदलपुर, जगदलपुर, छत्तीसगढ़', '0771-50402383', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_helpline_108', 'Emergency Ambulance Service (108) — Chhattisgarh', 'आपातकालीन एम्बुलेंस सेवा (108) — छत्तीसगढ़', 'helpline', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   NULL, 'Raipur', 'State-wide service, Chhattisgarh', 'राज्यव्यापी सेवा, छत्तीसगढ़', NULL, '108', 21.25, 81.63,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_cg_helpline_104', 'Health Helpline (104) — Chhattisgarh', 'स्वास्थ्य हेल्पलाइन (104) — छत्तीसगढ़', 'helpline', 'CG', 'Chhattisgarh', 'छत्तीसगढ़',
   NULL, 'Raipur', 'State-wide service, Chhattisgarh', 'राज्यव्यापी सेवा, छत्तीसगढ़', NULL, '104', 21.25, 81.63,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_hospital_all-india-institute-of-medical-sciences-new-delhi', 'All India Institute of Medical Sciences, New Delhi', 'अखिल भारतीय आयुर्विज्ञान संस्थान (एम्स), नई दिल्ली', 'hospital', 'DL', 'Delhi', 'दिल्ली',
   'South Delhi', 'New Delhi', 'All India Institute of Medical Sciences, New Delhi, New Delhi, Delhi', 'अखिल भारतीय आयुर्विज्ञान संस्थान (एम्स), नई दिल्ली, नई दिल्ली, दिल्ली', '011-25980442', '108', NULL, NULL,
   '["PMJAY","FARISHTE_DL","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"residence_proof","en":"Proof of residence","hi":"निवास प्रमाण","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_hospital_safdarjung-hospital-new-delhi', 'Safdarjung Hospital, New Delhi', 'सफदरजंग अस्पताल, नई दिल्ली', 'hospital', 'DL', 'Delhi', 'दिल्ली',
   'South Delhi', 'New Delhi', 'Safdarjung Hospital, New Delhi, New Delhi, Delhi', 'सफदरजंग अस्पताल, नई दिल्ली, नई दिल्ली, दिल्ली', '011-61800008', '108', NULL, NULL,
   '["PMJAY","FARISHTE_DL","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"residence_proof","en":"Proof of residence","hi":"निवास प्रमाण","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_hospital_lok-nayak-hospital-new-delhi', 'Lok Nayak Hospital, New Delhi', 'लोक नायक अस्पताल, नई दिल्ली', 'hospital', 'DL', 'Delhi', 'दिल्ली',
   'New Delhi', 'New Delhi', 'Lok Nayak Hospital, New Delhi, New Delhi, Delhi', 'लोक नायक अस्पताल, नई दिल्ली, नई दिल्ली, दिल्ली', '011-12022432', '108', NULL, NULL,
   '["PMJAY","FARISHTE_DL","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"residence_proof","en":"Proof of residence","hi":"निवास प्रमाण","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_hospital_deen-dayal-upadhyay-hospital-new-delhi', 'Deen Dayal Upadhyay Hospital, New Delhi', 'दीन दयाल उपाध्याय अस्पताल, नई दिल्ली', 'hospital', 'DL', 'Delhi', 'दिल्ली',
   'West Delhi', 'New Delhi', 'Deen Dayal Upadhyay Hospital, New Delhi, New Delhi, Delhi', 'दीन दयाल उपाध्याय अस्पताल, नई दिल्ली, नई दिल्ली, दिल्ली', '011-19905887', '108', NULL, NULL,
   '["PMJAY","FARISHTE_DL"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"residence_proof","en":"Proof of residence","hi":"निवास प्रमाण","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_hospital_esic-medical-college-and-hospital-rohini', 'ESIC Medical College & Hospital, Rohini', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, रोहिणी', 'hospital', 'DL', 'Delhi', 'दिल्ली',
   'North West Delhi', 'New Delhi', 'ESIC Medical College & Hospital, Rohini, New Delhi, Delhi', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, रोहिणी, नई दिल्ली, दिल्ली', '011-68015674', '108', NULL, NULL,
   '["ESIC"]', '[{"id":"pehchan_ip_card","en":"Pehchan card / Insured Person (IP) number","hi":"पहचान कार्ड / बीमित व्यक्ति (आईपी) संख्या","required":true},{"id":"esic_referral","en":"Referral form from ESIC dispensary","hi":"ईएसआईसी औषधालय का रेफरल फॉर्म","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true}]', 1, 1, 'https://www.esic.nic.in', 'https://www.esic.nic.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_jan_aushadhi_new-delhi-0', 'Jan Aushadhi Kendra (PMBJK), All India Institute of Medical Sciences, New Delhi', 'जन औषधि केंद्र (पीएमबीजेके), अखिल भारतीय आयुर्विज्ञान संस्थान (एम्स), नई दिल्ली', 'jan_aushadhi', 'DL', 'Delhi', 'दिल्ली',
   'South Delhi', 'New Delhi', 'Jan Aushadhi Kendra (PMBJK), All India Institute of Medical Sciences, New Delhi, New Delhi, Delhi', 'जन औषधि केंद्र (पीएमबीजेके), अखिल भारतीय आयुर्विज्ञान संस्थान (एम्स), नई दिल्ली, नई दिल्ली, दिल्ली', '011-36582344', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_jan_aushadhi_new-delhi-1', 'Jan Aushadhi Kendra (PMBJK), Lok Nayak Hospital, New Delhi', 'जन औषधि केंद्र (पीएमबीजेके), लोक नायक अस्पताल, नई दिल्ली', 'jan_aushadhi', 'DL', 'Delhi', 'दिल्ली',
   'New Delhi', 'New Delhi', 'Jan Aushadhi Kendra (PMBJK), Lok Nayak Hospital, New Delhi, New Delhi, Delhi', 'जन औषधि केंद्र (पीएमबीजेके), लोक नायक अस्पताल, नई दिल्ली, नई दिल्ली, दिल्ली', '011-10199306', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_blood_bank_safdarjung-hospital-new-delhi', 'Government Blood Bank — Safdarjung Hospital, New Delhi', 'सरकारी रक्त केंद्र — सफदरजंग अस्पताल, नई दिल्ली', 'blood_bank', 'DL', 'Delhi', 'दिल्ली',
   'South Delhi', 'New Delhi', 'Government Blood Bank — Safdarjung Hospital, New Delhi, New Delhi, Delhi', 'सरकारी रक्त केंद्र — सफदरजंग अस्पताल, नई दिल्ली, नई दिल्ली, दिल्ली', '011-49899879', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_blood_bank_deen-dayal-upadhyay-hospital-new-delhi', 'Government Blood Bank — Deen Dayal Upadhyay Hospital, New Delhi', 'सरकारी रक्त केंद्र — दीन दयाल उपाध्याय अस्पताल, नई दिल्ली', 'blood_bank', 'DL', 'Delhi', 'दिल्ली',
   'West Delhi', 'New Delhi', 'Government Blood Bank — Deen Dayal Upadhyay Hospital, New Delhi, New Delhi, Delhi', 'सरकारी रक्त केंद्र — दीन दयाल उपाध्याय अस्पताल, नई दिल्ली, नई दिल्ली, दिल्ली', '011-79093519', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_helpline_108', 'Emergency Ambulance Service (108) — Delhi', 'आपातकालीन एम्बुलेंस सेवा (108) — दिल्ली', 'helpline', 'DL', 'Delhi', 'दिल्ली',
   NULL, 'New Delhi', 'State-wide service, Delhi', 'राज्यव्यापी सेवा, दिल्ली', NULL, '108', 28.61, 77.21,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_dl_helpline_104', 'Health Helpline (104) — Delhi', 'स्वास्थ्य हेल्पलाइन (104) — दिल्ली', 'helpline', 'DL', 'Delhi', 'दिल्ली',
   NULL, 'New Delhi', 'State-wide service, Delhi', 'राज्यव्यापी सेवा, दिल्ली', NULL, '104', 28.61, 77.21,
   '["FARISHTE_DL"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_hospital_goa-medical-college-and-hospital-bambolim', 'Goa Medical College & Hospital, Bambolim', 'गोवा चिकित्सा महाविद्यालय एवं अस्पताल, बम्बोलिम', 'hospital', 'GA', 'Goa', 'गोवा',
   'North Goa', 'Bambolim', 'Goa Medical College & Hospital, Bambolim, Bambolim, Goa', 'गोवा चिकित्सा महाविद्यालय एवं अस्पताल, बम्बोलिम, बम्बोलिम, गोवा', '0832-26611343', '108', NULL, NULL,
   '["PMJAY","DDSSY_GA"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"goa_residence_income","en":"Goa residence + income proof","hi":"गोवा निवास + आय प्रमाण","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_hospital_north-goa-district-hospital-mapusa', 'North Goa District Hospital, Mapusa', 'उत्तर गोवा जिला अस्पताल, मापुसा', 'hospital', 'GA', 'Goa', 'गोवा',
   'North Goa', 'Mapusa', 'North Goa District Hospital, Mapusa, Mapusa, Goa', 'उत्तर गोवा जिला अस्पताल, मापुसा, मापुसा, गोवा', '0832-54064783', '108', NULL, NULL,
   '["PMJAY","DDSSY_GA"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"goa_residence_income","en":"Goa residence + income proof","hi":"गोवा निवास + आय प्रमाण","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_hospital_south-goa-district-hospital-margao', 'South Goa District Hospital, Margao', 'दक्षिण गोवा जिला अस्पताल, मार्गांव', 'hospital', 'GA', 'Goa', 'गोवा',
   'South Goa', 'Margao', 'South Goa District Hospital, Margao, Margao, Goa', 'दक्षिण गोवा जिला अस्पताल, मार्गांव, मार्गांव, गोवा', '0832-75024532', '108', NULL, NULL,
   '["PMJAY","DDSSY_GA"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"goa_residence_income","en":"Goa residence + income proof","hi":"गोवा निवास + आय प्रमाण","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_jan_aushadhi_bambolim-0', 'Jan Aushadhi Kendra (PMBJK), Goa Medical College & Hospital, Bambolim', 'जन औषधि केंद्र (पीएमबीजेके), गोवा चिकित्सा महाविद्यालय एवं अस्पताल, बम्बोलिम', 'jan_aushadhi', 'GA', 'Goa', 'गोवा',
   'North Goa', 'Bambolim', 'Jan Aushadhi Kendra (PMBJK), Goa Medical College & Hospital, Bambolim, Bambolim, Goa', 'जन औषधि केंद्र (पीएमबीजेके), गोवा चिकित्सा महाविद्यालय एवं अस्पताल, बम्बोलिम, बम्बोलिम, गोवा', '0832-15230082', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_jan_aushadhi_margao-1', 'Jan Aushadhi Kendra (PMBJK), South Goa District Hospital, Margao', 'जन औषधि केंद्र (पीएमबीजेके), दक्षिण गोवा जिला अस्पताल, मार्गांव', 'jan_aushadhi', 'GA', 'Goa', 'गोवा',
   'South Goa', 'Margao', 'Jan Aushadhi Kendra (PMBJK), South Goa District Hospital, Margao, Margao, Goa', 'जन औषधि केंद्र (पीएमबीजेके), दक्षिण गोवा जिला अस्पताल, मार्गांव, मार्गांव, गोवा', '0832-49659393', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_blood_bank_north-goa-district-hospital-mapusa', 'Government Blood Bank — North Goa District Hospital, Mapusa', 'सरकारी रक्त केंद्र — उत्तर गोवा जिला अस्पताल, मापुसा', 'blood_bank', 'GA', 'Goa', 'गोवा',
   'North Goa', 'Mapusa', 'Government Blood Bank — North Goa District Hospital, Mapusa, Mapusa, Goa', 'सरकारी रक्त केंद्र — उत्तर गोवा जिला अस्पताल, मापुसा, मापुसा, गोवा', '0832-20327204', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_helpline_108', 'Emergency Ambulance Service (108) — Goa', 'आपातकालीन एम्बुलेंस सेवा (108) — गोवा', 'helpline', 'GA', 'Goa', 'गोवा',
   NULL, 'Bambolim', 'State-wide service, Goa', 'राज्यव्यापी सेवा, गोवा', NULL, '108', 15.3, 74.02,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ga_helpline_104', 'Health Helpline (104) — Goa', 'स्वास्थ्य हेल्पलाइन (104) — गोवा', 'helpline', 'GA', 'Goa', 'गोवा',
   NULL, 'Bambolim', 'State-wide service, Goa', 'राज्यव्यापी सेवा, गोवा', NULL, '104', 15.3, 74.02,
   '["DDSSY_GA"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_hospital_civil-hospital-ahmedabad', 'Civil Hospital, Ahmedabad', 'सिविल अस्पताल, अहमदाबाद', 'hospital', 'GJ', 'Gujarat', 'गुजरात',
   'Ahmedabad', 'Ahmedabad', 'Civil Hospital, Ahmedabad, Ahmedabad, Gujarat', 'सिविल अस्पताल, अहमदाबाद, अहमदाबाद, गुजरात', '079-43732968', '108', NULL, NULL,
   '["PMJAY","MMJAY_GJ","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_hospital_sir-sayajirao-general-hospital-vadodara', 'Sir Sayajirao General Hospital, Vadodara', 'सर एस. एम. जनरल अस्पताल, वडोदरा', 'hospital', 'GJ', 'Gujarat', 'गुजरात',
   'Vadodara', 'Vadodara', 'Sir Sayajirao General Hospital, Vadodara, Vadodara, Gujarat', 'सर एस. एम. जनरल अस्पताल, वडोदरा, वडोदरा, गुजरात', '079-65709688', '108', NULL, NULL,
   '["PMJAY","MMJAY_GJ"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_hospital_government-medical-college-and-hospital-rajkot', 'Government Medical College & Hospital, Rajkot', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, राजकोट', 'hospital', 'GJ', 'Gujarat', 'गुजरात',
   'Rajkot', 'Rajkot', 'Government Medical College & Hospital, Rajkot, Rajkot, Gujarat', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, राजकोट, राजकोट, गुजरात', '079-70722946', '108', NULL, NULL,
   '["PMJAY","MMJAY_GJ"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_hospital_surat-municipal-institute-of-medical-education-and-research-', 'Surat Municipal Institute of Medical Education & Research, Surat', 'सूरत म्युनिसिपल इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, सूरत', 'hospital', 'GJ', 'Gujarat', 'गुजरात',
   'Surat', 'Surat', 'Surat Municipal Institute of Medical Education & Research, Surat, Surat, Gujarat', 'सूरत म्युनिसिपल इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, सूरत, सूरत, गुजरात', '079-80911305', '108', NULL, NULL,
   '["PMJAY","MMJAY_GJ"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_jan_aushadhi_ahmedabad-0', 'Jan Aushadhi Kendra (PMBJK), Civil Hospital, Ahmedabad', 'जन औषधि केंद्र (पीएमबीजेके), सिविल अस्पताल, अहमदाबाद', 'jan_aushadhi', 'GJ', 'Gujarat', 'गुजरात',
   'Ahmedabad', 'Ahmedabad', 'Jan Aushadhi Kendra (PMBJK), Civil Hospital, Ahmedabad, Ahmedabad, Gujarat', 'जन औषधि केंद्र (पीएमबीजेके), सिविल अस्पताल, अहमदाबाद, अहमदाबाद, गुजरात', '079-89800574', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_jan_aushadhi_rajkot-1', 'Jan Aushadhi Kendra (PMBJK), Government Medical College & Hospital, Rajkot', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, राजकोट', 'jan_aushadhi', 'GJ', 'Gujarat', 'गुजरात',
   'Rajkot', 'Rajkot', 'Jan Aushadhi Kendra (PMBJK), Government Medical College & Hospital, Rajkot, Rajkot, Gujarat', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, राजकोट, राजकोट, गुजरात', '079-73587670', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_blood_bank_sir-sayajirao-general-hospital-vadodara', 'Government Blood Bank — Sir Sayajirao General Hospital, Vadodara', 'सरकारी रक्त केंद्र — सर एस. एम. जनरल अस्पताल, वडोदरा', 'blood_bank', 'GJ', 'Gujarat', 'गुजरात',
   'Vadodara', 'Vadodara', 'Government Blood Bank — Sir Sayajirao General Hospital, Vadodara, Vadodara, Gujarat', 'सरकारी रक्त केंद्र — सर एस. एम. जनरल अस्पताल, वडोदरा, वडोदरा, गुजरात', '079-56951532', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_blood_bank_surat-municipal-institute-of-medical-education-and-research-', 'Government Blood Bank — Surat Municipal Institute of Medical Education & Research, Surat', 'सरकारी रक्त केंद्र — सूरत म्युनिसिपल इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, सूरत', 'blood_bank', 'GJ', 'Gujarat', 'गुजरात',
   'Surat', 'Surat', 'Government Blood Bank — Surat Municipal Institute of Medical Education & Research, Surat, Surat, Gujarat', 'सरकारी रक्त केंद्र — सूरत म्युनिसिपल इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, सूरत, सूरत, गुजरात', '079-68665958', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_helpline_108', 'Emergency Ambulance Service (108) — Gujarat', 'आपातकालीन एम्बुलेंस सेवा (108) — गुजरात', 'helpline', 'GJ', 'Gujarat', 'गुजरात',
   NULL, 'Ahmedabad', 'State-wide service, Gujarat', 'राज्यव्यापी सेवा, गुजरात', NULL, '108', 22.25, 71.19,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_gj_helpline_104', 'Health Helpline (104) — Gujarat', 'स्वास्थ्य हेल्पलाइन (104) — गुजरात', 'helpline', 'GJ', 'Gujarat', 'गुजरात',
   NULL, 'Ahmedabad', 'State-wide service, Gujarat', 'राज्यव्यापी सेवा, गुजरात', NULL, '104', 22.25, 71.19,
   '["MMJAY_GJ"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_hospital_indira-gandhi-medical-college-shimla', 'Indira Gandhi Medical College, Shimla', 'इंदिरा गांधी चिकित्सा विज्ञान महाविद्यालय, शिमला', 'hospital', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Shimla', 'Shimla', 'Indira Gandhi Medical College, Shimla, Shimla, Himachal Pradesh', 'इंदिरा गांधी चिकित्सा विज्ञान महाविद्यालय, शिमला, शिमला, हिमाचल प्रदेश', '0177-78651873', '108', NULL, NULL,
   '["PMJAY","HIMCARE_HP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_hospital_dr-rajendra-prasad-government-medical-college-tanda', 'Dr. Rajendra Prasad Government Medical College, Tanda', 'डॉ. राजेंद्रप्रसाद सरकारी चिकित्सा महाविद्यालय, टांडा', 'hospital', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Kangra', 'Tanda', 'Dr. Rajendra Prasad Government Medical College, Tanda, Tanda, Himachal Pradesh', 'डॉ. राजेंद्रप्रसाद सरकारी चिकित्सा महाविद्यालय, टांडा, टांडा, हिमाचल प्रदेश', '0177-73755893', '108', NULL, NULL,
   '["PMJAY","HIMCARE_HP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_hospital_zonal-hospital-dharamshala', 'Zonal Hospital, Dharamshala', 'ज़ोनल अस्पताल, धर्मशाला', 'hospital', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Kangra', 'Dharamshala', 'Zonal Hospital, Dharamshala, Dharamshala, Himachal Pradesh', 'ज़ोनल अस्पताल, धर्मशाला, धर्मशाला, हिमाचल प्रदेश', '0177-93279294', '108', NULL, NULL,
   '["PMJAY","HIMCARE_HP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_hospital_district-hospital-mandi', 'District Hospital, Mandi', 'जिला अस्पताल, मंडी', 'hospital', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Mandi', 'Mandi', 'District Hospital, Mandi, Mandi, Himachal Pradesh', 'जिला अस्पताल, मंडी, मंडी, हिमाचल प्रदेश', '0177-71440089', '108', NULL, NULL,
   '["PMJAY","HIMCARE_HP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_jan_aushadhi_shimla-0', 'Jan Aushadhi Kendra (PMBJK), Indira Gandhi Medical College, Shimla', 'जन औषधि केंद्र (पीएमबीजेके), इंदिरा गांधी चिकित्सा विज्ञान महाविद्यालय, शिमला', 'jan_aushadhi', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Shimla', 'Shimla', 'Jan Aushadhi Kendra (PMBJK), Indira Gandhi Medical College, Shimla, Shimla, Himachal Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), इंदिरा गांधी चिकित्सा विज्ञान महाविद्यालय, शिमला, शिमला, हिमाचल प्रदेश', '0177-54217304', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_jan_aushadhi_dharamshala-1', 'Jan Aushadhi Kendra (PMBJK), Zonal Hospital, Dharamshala', 'जन औषधि केंद्र (पीएमबीजेके), ज़ोनल अस्पताल, धर्मशाला', 'jan_aushadhi', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Kangra', 'Dharamshala', 'Jan Aushadhi Kendra (PMBJK), Zonal Hospital, Dharamshala, Dharamshala, Himachal Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), ज़ोनल अस्पताल, धर्मशाला, धर्मशाला, हिमाचल प्रदेश', '0177-71121261', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_blood_bank_dr-rajendra-prasad-government-medical-college-tanda', 'Government Blood Bank — Dr. Rajendra Prasad Government Medical College, Tanda', 'सरकारी रक्त केंद्र — डॉ. राजेंद्रप्रसाद सरकारी चिकित्सा महाविद्यालय, टांडा', 'blood_bank', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Kangra', 'Tanda', 'Government Blood Bank — Dr. Rajendra Prasad Government Medical College, Tanda, Tanda, Himachal Pradesh', 'सरकारी रक्त केंद्र — डॉ. राजेंद्रप्रसाद सरकारी चिकित्सा महाविद्यालय, टांडा, टांडा, हिमाचल प्रदेश', '0177-80234820', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_blood_bank_district-hospital-mandi', 'Government Blood Bank — District Hospital, Mandi', 'सरकारी रक्त केंद्र — जिला अस्पताल, मंडी', 'blood_bank', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   'Mandi', 'Mandi', 'Government Blood Bank — District Hospital, Mandi, Mandi, Himachal Pradesh', 'सरकारी रक्त केंद्र — जिला अस्पताल, मंडी, मंडी, हिमाचल प्रदेश', '0177-92664290', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_helpline_108', 'Emergency Ambulance Service (108) — Himachal Pradesh', 'आपातकालीन एम्बुलेंस सेवा (108) — हिमाचल प्रदेश', 'helpline', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   NULL, 'Shimla', 'State-wide service, Himachal Pradesh', 'राज्यव्यापी सेवा, हिमाचल प्रदेश', NULL, '108', 31.9, 77.56,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hp_helpline_104', 'Health Helpline (104) — Himachal Pradesh', 'स्वास्थ्य हेल्पलाइन (104) — हिमाचल प्रदेश', 'helpline', 'HP', 'Himachal Pradesh', 'हिमाचल प्रदेश',
   NULL, 'Shimla', 'State-wide service, Himachal Pradesh', 'राज्यव्यापी सेवा, हिमाचल प्रदेश', NULL, '104', 31.9, 77.56,
   '["HIMCARE_HP"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_hospital_postgraduate-institute-of-medical-sciences-rohtak', 'Postgraduate Institute of Medical Sciences, Rohtak', 'स्नातकोत्तर चिकित्सा विज्ञान संस्थान, रोहतक', 'hospital', 'HR', 'Haryana', 'हरियाणा',
   'Rohtak', 'Rohtak', 'Postgraduate Institute of Medical Sciences, Rohtak, Rohtak, Haryana', 'स्नातकोत्तर चिकित्सा विज्ञान संस्थान, रोहतक, रोहतक, हरियाणा', '01262-46241089', '108', NULL, NULL,
   '["PMJAY","CHIRAYU_HR"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"parivar_pehchan_patra","en":"Parivar Pehchan Patra (PPP)","hi":"पारिवारिक पहचान पत्र (पीपीपी)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_hospital_civil-hospital-ambala', 'Civil Hospital, Ambala', 'सिविल अस्पताल, अंबाला', 'hospital', 'HR', 'Haryana', 'हरियाणा',
   'Ambala', 'Ambala', 'Civil Hospital, Ambala, Ambala, Haryana', 'सिविल अस्पताल, अंबाला, अंबाला, हरियाणा', '01262-16441094', '108', NULL, NULL,
   '["PMJAY","CHIRAYU_HR"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"parivar_pehchan_patra","en":"Parivar Pehchan Patra (PPP)","hi":"पारिवारिक पहचान पत्र (पीपीपी)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_hospital_bps-government-medical-college-khanpur', 'BPS Government Medical College, Khanpur', 'बी. पी. एस. सरकारी चिकित्सा महाविद्यालय, खानपुर', 'hospital', 'HR', 'Haryana', 'हरियाणा',
   'Rewari', 'Khanpur', 'BPS Government Medical College, Khanpur, Khanpur, Haryana', 'बी. पी. एस. सरकारी चिकित्सा महाविद्यालय, खानपुर, खानपुर, हरियाणा', '01262-88646344', '108', NULL, NULL,
   '["PMJAY","CHIRAYU_HR"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"parivar_pehchan_patra","en":"Parivar Pehchan Patra (PPP)","hi":"पारिवारिक पहचान पत्र (पीपीपी)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_hospital_government-medical-college-nuh', 'Government Medical College, Nuh', 'सरकारी चिकित्सा महाविद्यालय, नूह', 'hospital', 'HR', 'Haryana', 'हरियाणा',
   'Nuh', 'Nuh', 'Government Medical College, Nuh, Nuh, Haryana', 'सरकारी चिकित्सा महाविद्यालय, नूह, नूह, हरियाणा', '01262-25072742', '108', NULL, NULL,
   '["PMJAY","CHIRAYU_HR"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"parivar_pehchan_patra","en":"Parivar Pehchan Patra (PPP)","hi":"पारिवारिक पहचान पत्र (पीपीपी)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_jan_aushadhi_rohtak-0', 'Jan Aushadhi Kendra (PMBJK), Postgraduate Institute of Medical Sciences, Rohtak', 'जन औषधि केंद्र (पीएमबीजेके), स्नातकोत्तर चिकित्सा विज्ञान संस्थान, रोहतक', 'jan_aushadhi', 'HR', 'Haryana', 'हरियाणा',
   'Rohtak', 'Rohtak', 'Jan Aushadhi Kendra (PMBJK), Postgraduate Institute of Medical Sciences, Rohtak, Rohtak, Haryana', 'जन औषधि केंद्र (पीएमबीजेके), स्नातकोत्तर चिकित्सा विज्ञान संस्थान, रोहतक, रोहतक, हरियाणा', '01262-38531834', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_jan_aushadhi_khanpur-1', 'Jan Aushadhi Kendra (PMBJK), BPS Government Medical College, Khanpur', 'जन औषधि केंद्र (पीएमबीजेके), बी. पी. एस. सरकारी चिकित्सा महाविद्यालय, खानपुर', 'jan_aushadhi', 'HR', 'Haryana', 'हरियाणा',
   'Rewari', 'Khanpur', 'Jan Aushadhi Kendra (PMBJK), BPS Government Medical College, Khanpur, Khanpur, Haryana', 'जन औषधि केंद्र (पीएमबीजेके), बी. पी. एस. सरकारी चिकित्सा महाविद्यालय, खानपुर, खानपुर, हरियाणा', '01262-41328930', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_blood_bank_civil-hospital-ambala', 'Government Blood Bank — Civil Hospital, Ambala', 'सरकारी रक्त केंद्र — सिविल अस्पताल, अंबाला', 'blood_bank', 'HR', 'Haryana', 'हरियाणा',
   'Ambala', 'Ambala', 'Government Blood Bank — Civil Hospital, Ambala, Ambala, Haryana', 'सरकारी रक्त केंद्र — सिविल अस्पताल, अंबाला, अंबाला, हरियाणा', '01262-79617394', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_blood_bank_government-medical-college-nuh', 'Government Blood Bank — Government Medical College, Nuh', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, नूह', 'blood_bank', 'HR', 'Haryana', 'हरियाणा',
   'Nuh', 'Nuh', 'Government Blood Bank — Government Medical College, Nuh, Nuh, Haryana', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, नूह, नूह, हरियाणा', '01262-22580332', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_helpline_108', 'Emergency Ambulance Service (108) — Haryana', 'आपातकालीन एम्बुलेंस सेवा (108) — हरियाणा', 'helpline', 'HR', 'Haryana', 'हरियाणा',
   NULL, 'Rohtak', 'State-wide service, Haryana', 'राज्यव्यापी सेवा, हरियाणा', NULL, '108', 29.05, 76.08,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_hr_helpline_104', 'Health Helpline (104) — Haryana', 'स्वास्थ्य हेल्पलाइन (104) — हरियाणा', 'helpline', 'HR', 'Haryana', 'हरियाणा',
   NULL, 'Rohtak', 'State-wide service, Haryana', 'राज्यव्यापी सेवा, हरियाणा', NULL, '104', 29.05, 76.08,
   '["CHIRAYU_HR"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('hel_102', 'National Ambulance Service (102)', 'राष्ट्रीय एम्बुलेंस सेवा (102)', 'helpline', 'IN', 'India', 'भारत',
   NULL, NULL, 'All India', 'पूरे भारत में', NULL, '102', NULL, NULL,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('hel_112', 'Emergency Response Support System (112)', 'आपातकालीन प्रतिक्रिया सहायता प्रणाली (112)', 'helpline', 'IN', 'India', 'भारत',
   NULL, NULL, 'All India', 'पूरे भारत में', NULL, '112', NULL, NULL,
   '[]', '[]', 1, 0, 'https://www.mha.gov.in', 'https://www.mha.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('hel_14416', 'Tele-MANAS Mental Health Helpline (14416)', 'टेली-मानस मानसिक स्वास्थ्य हेल्पलाइन (14416)', 'helpline', 'IN', 'India', 'भारत',
   NULL, NULL, 'All India', 'पूरे भारत में', NULL, '14416', NULL, NULL,
   '[]', '[]', 1, 0, 'https://telemanas.mohfw.gov.in', 'https://telemanas.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('hel_14555', 'Ayushman Bharat — PM-JAY Helpline (14555)', 'आयुष्मान भारत — पीएम-जेएवाई हेल्पलाइन (14555)', 'helpline', 'IN', 'India', 'भारत',
   NULL, NULL, 'All India', 'पूरे भारत में', NULL, '14555', NULL, NULL,
   '["PMJAY"]', '[]', 1, 0, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_hospital_rajendra-institute-of-medical-sciences-ranchi', 'Rajendra Institute of Medical Sciences, Ranchi', 'राजेंद्र आयुर्विज्ञान संस्थान (रिम्स), रांची', 'hospital', 'JH', 'Jharkhand', 'झारखंड',
   'Ranchi', 'Ranchi', 'Rajendra Institute of Medical Sciences, Ranchi, Ranchi, Jharkhand', 'राजेंद्र आयुर्विज्ञान संस्थान (रिम्स), रांची, रांची, झारखंड', '0651-12766552', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_hospital_mgm-medical-college-hospital-jamshedpur', 'MGM Medical College Hospital, Jamshedpur', 'एम. जी. एम. चिकित्सा महाविद्यालय अस्पताल, जमशेदपुर', 'hospital', 'JH', 'Jharkhand', 'झारखंड',
   'East Singhbhum', 'Jamshedpur', 'MGM Medical College Hospital, Jamshedpur, Jamshedpur, Jharkhand', 'एम. जी. एम. चिकित्सा महाविद्यालय अस्पताल, जमशेदपुर, जमशेदपुर, झारखंड', '0651-77757887', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_hospital_medical-college-hospital-hazaribagh', 'Medical College Hospital, Hazaribagh', 'चिकित्सा महाविद्यालय अस्पताल, हजारीबाग', 'hospital', 'JH', 'Jharkhand', 'झारखंड',
   'Hazaribagh', 'Hazaribagh', 'Medical College Hospital, Hazaribagh, Hazaribagh, Jharkhand', 'चिकित्सा महाविद्यालय अस्पताल, हजारीबाग, हजारीबाग, झारखंड', '0651-79492839', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_hospital_medical-college-hospital-dumka', 'Medical College Hospital, Dumka', 'चिकित्सा महाविद्यालय अस्पताल, दुमका', 'hospital', 'JH', 'Jharkhand', 'झारखंड',
   'Dumka', 'Dumka', 'Medical College Hospital, Dumka, Dumka, Jharkhand', 'चिकित्सा महाविद्यालय अस्पताल, दुमका, दुमका, झारखंड', '0651-23260609', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_jan_aushadhi_ranchi-0', 'Jan Aushadhi Kendra (PMBJK), Rajendra Institute of Medical Sciences, Ranchi', 'जन औषधि केंद्र (पीएमबीजेके), राजेंद्र आयुर्विज्ञान संस्थान (रिम्स), रांची', 'jan_aushadhi', 'JH', 'Jharkhand', 'झारखंड',
   'Ranchi', 'Ranchi', 'Jan Aushadhi Kendra (PMBJK), Rajendra Institute of Medical Sciences, Ranchi, Ranchi, Jharkhand', 'जन औषधि केंद्र (पीएमबीजेके), राजेंद्र आयुर्विज्ञान संस्थान (रिम्स), रांची, रांची, झारखंड', '0651-28842525', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_jan_aushadhi_hazaribagh-1', 'Jan Aushadhi Kendra (PMBJK), Medical College Hospital, Hazaribagh', 'जन औषधि केंद्र (पीएमबीजेके), चिकित्सा महाविद्यालय अस्पताल, हजारीबाग', 'jan_aushadhi', 'JH', 'Jharkhand', 'झारखंड',
   'Hazaribagh', 'Hazaribagh', 'Jan Aushadhi Kendra (PMBJK), Medical College Hospital, Hazaribagh, Hazaribagh, Jharkhand', 'जन औषधि केंद्र (पीएमबीजेके), चिकित्सा महाविद्यालय अस्पताल, हजारीबाग, हजारीबाग, झारखंड', '0651-45534988', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_blood_bank_mgm-medical-college-hospital-jamshedpur', 'Government Blood Bank — MGM Medical College Hospital, Jamshedpur', 'सरकारी रक्त केंद्र — एम. जी. एम. चिकित्सा महाविद्यालय अस्पताल, जमशेदपुर', 'blood_bank', 'JH', 'Jharkhand', 'झारखंड',
   'East Singhbhum', 'Jamshedpur', 'Government Blood Bank — MGM Medical College Hospital, Jamshedpur, Jamshedpur, Jharkhand', 'सरकारी रक्त केंद्र — एम. जी. एम. चिकित्सा महाविद्यालय अस्पताल, जमशेदपुर, जमशेदपुर, झारखंड', '0651-26043559', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_blood_bank_medical-college-hospital-dumka', 'Government Blood Bank — Medical College Hospital, Dumka', 'सरकारी रक्त केंद्र — चिकित्सा महाविद्यालय अस्पताल, दुमका', 'blood_bank', 'JH', 'Jharkhand', 'झारखंड',
   'Dumka', 'Dumka', 'Government Blood Bank — Medical College Hospital, Dumka, Dumka, Jharkhand', 'सरकारी रक्त केंद्र — चिकित्सा महाविद्यालय अस्पताल, दुमका, दुमका, झारखंड', '0651-75979177', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_helpline_108', 'Emergency Ambulance Service (108) — Jharkhand', 'आपातकालीन एम्बुलेंस सेवा (108) — झारखंड', 'helpline', 'JH', 'Jharkhand', 'झारखंड',
   NULL, 'Ranchi', 'State-wide service, Jharkhand', 'राज्यव्यापी सेवा, झारखंड', NULL, '108', 23.61, 85.28,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jh_helpline_104', 'Health Helpline (104) — Jharkhand', 'स्वास्थ्य हेल्पलाइन (104) — झारखंड', 'helpline', 'JH', 'Jharkhand', 'झारखंड',
   NULL, 'Ranchi', 'State-wide service, Jharkhand', 'राज्यव्यापी सेवा, झारखंड', NULL, '104', 23.61, 85.28,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_hospital_government-medical-college-jammu', 'Government Medical College, Jammu', 'सरकारी चिकित्सा महाविद्यालय, जम्मू', 'hospital', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Jammu', 'Jammu', 'Government Medical College, Jammu, Jammu, Jammu & Kashmir', 'सरकारी चिकित्सा महाविद्यालय, जम्मू, जम्मू, जम्मू-कश्मीर', '0194-74618913', '108', NULL, NULL,
   '["PMJAY","SEHAT_JK"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"sehat_card","en":"Ayushman Sehat card","hi":"आयुष्मान सेहत कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_hospital_government-medical-college-srinagar', 'Government Medical College, Srinagar', 'सरकारी चिकित्सा महाविद्यालय, श्रीनगर', 'hospital', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Srinagar', 'Srinagar', 'Government Medical College, Srinagar, Srinagar, Jammu & Kashmir', 'सरकारी चिकित्सा महाविद्यालय, श्रीनगर, श्रीनगर, जम्मू-कश्मीर', '0194-42609104', '108', NULL, NULL,
   '["PMJAY","SEHAT_JK"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"sehat_card","en":"Ayushman Sehat card","hi":"आयुष्मान सेहत कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_hospital_smhs-hospital-srinagar', 'SMHS Hospital, Srinagar', 'एस. एम. एच. एस. अस्पताल, श्रीनगर', 'hospital', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Srinagar', 'Srinagar', 'SMHS Hospital, Srinagar, Srinagar, Jammu & Kashmir', 'एस. एम. एच. एस. अस्पताल, श्रीनगर, श्रीनगर, जम्मू-कश्मीर', '0194-34744296', '108', NULL, NULL,
   '["PMJAY","SEHAT_JK"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"sehat_card","en":"Ayushman Sehat card","hi":"आयुष्मान सेहत कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_hospital_district-hospital-anantnag', 'District Hospital, Anantnag', 'जिला अस्पताल, अनंतनाग', 'hospital', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Anantnag', 'Anantnag', 'District Hospital, Anantnag, Anantnag, Jammu & Kashmir', 'जिला अस्पताल, अनंतनाग, अनंतनाग, जम्मू-कश्मीर', '0194-55367869', '108', NULL, NULL,
   '["PMJAY","SEHAT_JK"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"sehat_card","en":"Ayushman Sehat card","hi":"आयुष्मान सेहत कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_jan_aushadhi_jammu-0', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Jammu', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, जम्मू', 'jan_aushadhi', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Jammu', 'Jammu', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Jammu, Jammu, Jammu & Kashmir', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, जम्मू, जम्मू, जम्मू-कश्मीर', '0194-54861071', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_jan_aushadhi_srinagar-1', 'Jan Aushadhi Kendra (PMBJK), SMHS Hospital, Srinagar', 'जन औषधि केंद्र (पीएमबीजेके), एस. एम. एच. एस. अस्पताल, श्रीनगर', 'jan_aushadhi', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Srinagar', 'Srinagar', 'Jan Aushadhi Kendra (PMBJK), SMHS Hospital, Srinagar, Srinagar, Jammu & Kashmir', 'जन औषधि केंद्र (पीएमबीजेके), एस. एम. एच. एस. अस्पताल, श्रीनगर, श्रीनगर, जम्मू-कश्मीर', '0194-82613332', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_blood_bank_government-medical-college-srinagar', 'Government Blood Bank — Government Medical College, Srinagar', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, श्रीनगर', 'blood_bank', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Srinagar', 'Srinagar', 'Government Blood Bank — Government Medical College, Srinagar, Srinagar, Jammu & Kashmir', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, श्रीनगर, श्रीनगर, जम्मू-कश्मीर', '0194-64110241', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_blood_bank_district-hospital-anantnag', 'Government Blood Bank — District Hospital, Anantnag', 'सरकारी रक्त केंद्र — जिला अस्पताल, अनंतनाग', 'blood_bank', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   'Anantnag', 'Anantnag', 'Government Blood Bank — District Hospital, Anantnag, Anantnag, Jammu & Kashmir', 'सरकारी रक्त केंद्र — जिला अस्पताल, अनंतनाग, अनंतनाग, जम्मू-कश्मीर', '0194-76351596', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_helpline_108', 'Emergency Ambulance Service (108) — Jammu & Kashmir', 'आपातकालीन एम्बुलेंस सेवा (108) — जम्मू-कश्मीर', 'helpline', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   NULL, 'Jammu', 'State-wide service, Jammu & Kashmir', 'राज्यव्यापी सेवा, जम्मू-कश्मीर', NULL, '108', 33.78, 75.29,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_jk_helpline_104', 'Health Helpline (104) — Jammu & Kashmir', 'स्वास्थ्य हेल्पलाइन (104) — जम्मू-कश्मीर', 'helpline', 'JK', 'Jammu & Kashmir', 'जम्मू-कश्मीर',
   NULL, 'Jammu', 'State-wide service, Jammu & Kashmir', 'राज्यव्यापी सेवा, जम्मू-कश्मीर', NULL, '104', 33.78, 75.29,
   '["SEHAT_JK"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_hospital_victoria-hospital-bengaluru', 'Victoria Hospital, Bengaluru', 'विक्टोरिया अस्पताल, बेंगलुरु', 'hospital', 'KA', 'Karnataka', 'कर्नाटक',
   'Bengaluru Urban', 'Bengaluru', 'Victoria Hospital, Bengaluru, Bengaluru, Karnataka', 'विक्टोरिया अस्पताल, बेंगलुरु, बेंगलुरु, कर्नाटक', '080-48906642', '108', NULL, NULL,
   '["PMJAY","ARK_KA","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_hospital_mysore-medical-college-and-research-institute-mysuru', 'Mysore Medical College & Research Institute, Mysuru', 'मैसूर चिकित्सा महाविद्यालय एवं अनुसंधान संस्थान, मैसूरु', 'hospital', 'KA', 'Karnataka', 'कर्नाटक',
   'Mysuru', 'Mysuru', 'Mysore Medical College & Research Institute, Mysuru, Mysuru, Karnataka', 'मैसूर चिकित्सा महाविद्यालय एवं अनुसंधान संस्थान, मैसूरु, मैसूरु, कर्नाटक', '080-92798507', '108', NULL, NULL,
   '["PMJAY","ARK_KA"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_hospital_karnataka-institute-of-medical-sciences-hubballi', 'Karnataka Institute of Medical Sciences, Hubballi', 'कर्नाटक चिकित्सा विज्ञान संस्थान, हुब्बल्ली', 'hospital', 'KA', 'Karnataka', 'कर्नाटक',
   'Dharwad', 'Hubballi', 'Karnataka Institute of Medical Sciences, Hubballi, Hubballi, Karnataka', 'कर्नाटक चिकित्सा विज्ञान संस्थान, हुब्बल्ली, हुब्बल्ली, कर्नाटक', '080-83083836', '108', NULL, NULL,
   '["PMJAY","ARK_KA"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_hospital_district-hospital-kalaburagi', 'District Hospital, Kalaburagi', 'जिला अस्पताल, कलबुर्गी', 'hospital', 'KA', 'Karnataka', 'कर्नाटक',
   'Kalaburagi', 'Kalaburagi', 'District Hospital, Kalaburagi, Kalaburagi, Karnataka', 'जिला अस्पताल, कलबुर्गी, कलबुर्गी, कर्नाटक', '080-79427989', '108', NULL, NULL,
   '["PMJAY","ARK_KA"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_jan_aushadhi_bengaluru-0', 'Jan Aushadhi Kendra (PMBJK), Victoria Hospital, Bengaluru', 'जन औषधि केंद्र (पीएमबीजेके), विक्टोरिया अस्पताल, बेंगलुरु', 'jan_aushadhi', 'KA', 'Karnataka', 'कर्नाटक',
   'Bengaluru Urban', 'Bengaluru', 'Jan Aushadhi Kendra (PMBJK), Victoria Hospital, Bengaluru, Bengaluru, Karnataka', 'जन औषधि केंद्र (पीएमबीजेके), विक्टोरिया अस्पताल, बेंगलुरु, बेंगलुरु, कर्नाटक', '080-64903283', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_jan_aushadhi_hubballi-1', 'Jan Aushadhi Kendra (PMBJK), Karnataka Institute of Medical Sciences, Hubballi', 'जन औषधि केंद्र (पीएमबीजेके), कर्नाटक चिकित्सा विज्ञान संस्थान, हुब्बल्ली', 'jan_aushadhi', 'KA', 'Karnataka', 'कर्नाटक',
   'Dharwad', 'Hubballi', 'Jan Aushadhi Kendra (PMBJK), Karnataka Institute of Medical Sciences, Hubballi, Hubballi, Karnataka', 'जन औषधि केंद्र (पीएमबीजेके), कर्नाटक चिकित्सा विज्ञान संस्थान, हुब्बल्ली, हुब्बल्ली, कर्नाटक', '080-79154750', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_blood_bank_mysore-medical-college-and-research-institute-mysuru', 'Government Blood Bank — Mysore Medical College & Research Institute, Mysuru', 'सरकारी रक्त केंद्र — मैसूर चिकित्सा महाविद्यालय एवं अनुसंधान संस्थान, मैसूरु', 'blood_bank', 'KA', 'Karnataka', 'कर्नाटक',
   'Mysuru', 'Mysuru', 'Government Blood Bank — Mysore Medical College & Research Institute, Mysuru, Mysuru, Karnataka', 'सरकारी रक्त केंद्र — मैसूर चिकित्सा महाविद्यालय एवं अनुसंधान संस्थान, मैसूरु, मैसूरु, कर्नाटक', '080-15155005', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_blood_bank_district-hospital-kalaburagi', 'Government Blood Bank — District Hospital, Kalaburagi', 'सरकारी रक्त केंद्र — जिला अस्पताल, कलबुर्गी', 'blood_bank', 'KA', 'Karnataka', 'कर्नाटक',
   'Kalaburagi', 'Kalaburagi', 'Government Blood Bank — District Hospital, Kalaburagi, Kalaburagi, Karnataka', 'सरकारी रक्त केंद्र — जिला अस्पताल, कलबुर्गी, कलबुर्गी, कर्नाटक', '080-71805038', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_helpline_108', 'Arogya Kavacha Emergency Ambulance Service (108) — Karnataka', 'आरोग्य कवच आपातकालीन एम्बुलेंस सेवा (108) — कर्नाटक', 'helpline', 'KA', 'Karnataka', 'कर्नाटक',
   NULL, 'Bengaluru', 'State-wide service, Karnataka', 'राज्यव्यापी सेवा, कर्नाटक', NULL, '108', 15.32, 75.71,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ka_helpline_104', 'Health Helpline (104) — Karnataka', 'स्वास्थ्य हेल्पलाइन (104) — कर्नाटक', 'helpline', 'KA', 'Karnataka', 'कर्नाटक',
   NULL, 'Bengaluru', 'State-wide service, Karnataka', 'राज्यव्यापी सेवा, कर्नाटक', NULL, '104', 15.32, 75.71,
   '["ARK_KA"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_hospital_government-medical-college-thiruvananthapuram', 'Government Medical College, Thiruvananthapuram', 'सरकारी चिकित्सा महाविद्यालय, तिरुवनंतपुरम', 'hospital', 'KL', 'Kerala', 'केरल',
   'Thiruvananthapuram', 'Thiruvananthapuram', 'Government Medical College, Thiruvananthapuram, Thiruvananthapuram, Kerala', 'सरकारी चिकित्सा महाविद्यालय, तिरुवनंतपुरम, तिरुवनंतपुरम, केरल', '0471-77001709', '108', NULL, NULL,
   '["PMJAY","KASP_KL"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_hospital_government-medical-college-kozhikode', 'Government Medical College, Kozhikode', 'सरकारी चिकित्सा महाविद्यालय, कोझिकोड', 'hospital', 'KL', 'Kerala', 'केरल',
   'Kozhikode', 'Kozhikode', 'Government Medical College, Kozhikode, Kozhikode, Kerala', 'सरकारी चिकित्सा महाविद्यालय, कोझिकोड, कोझिकोड, केरल', '0471-65534320', '108', NULL, NULL,
   '["PMJAY","KASP_KL"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_hospital_government-medical-college-ernakulam', 'Government Medical College, Ernakulam', 'सरकारी चिकित्सा महाविद्यालय, एर्नाकुलम', 'hospital', 'KL', 'Kerala', 'केरल',
   'Ernakulam', 'Ernakulam', 'Government Medical College, Ernakulam, Ernakulam, Kerala', 'सरकारी चिकित्सा महाविद्यालय, एर्नाकुलम, एर्नाकुलम, केरल', '0471-65463892', '108', NULL, NULL,
   '["PMJAY","KASP_KL"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_hospital_government-medical-college-thrissur', 'Government Medical College, Thrissur', 'सरकारी चिकित्सा महाविद्यालय, त्रिशूर', 'hospital', 'KL', 'Kerala', 'केरल',
   'Thrissur', 'Thrissur', 'Government Medical College, Thrissur, Thrissur, Kerala', 'सरकारी चिकित्सा महाविद्यालय, त्रिशूर, त्रिशूर, केरल', '0471-92122804', '108', NULL, NULL,
   '["PMJAY","KASP_KL"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_jan_aushadhi_thiruvananthapuram-0', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Thiruvananthapuram', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, तिरुवनंतपुरम', 'jan_aushadhi', 'KL', 'Kerala', 'केरल',
   'Thiruvananthapuram', 'Thiruvananthapuram', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Thiruvananthapuram, Thiruvananthapuram, Kerala', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, तिरुवनंतपुरम, तिरुवनंतपुरम, केरल', '0471-64565407', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_jan_aushadhi_ernakulam-1', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Ernakulam', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, एर्नाकुलम', 'jan_aushadhi', 'KL', 'Kerala', 'केरल',
   'Ernakulam', 'Ernakulam', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Ernakulam, Ernakulam, Kerala', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, एर्नाकुलम, एर्नाकुलम, केरल', '0471-58724469', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_blood_bank_government-medical-college-kozhikode', 'Government Blood Bank — Government Medical College, Kozhikode', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, कोझिकोड', 'blood_bank', 'KL', 'Kerala', 'केरल',
   'Kozhikode', 'Kozhikode', 'Government Blood Bank — Government Medical College, Kozhikode, Kozhikode, Kerala', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, कोझिकोड, कोझिकोड, केरल', '0471-63983505', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_blood_bank_government-medical-college-thrissur', 'Government Blood Bank — Government Medical College, Thrissur', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, त्रिशूर', 'blood_bank', 'KL', 'Kerala', 'केरल',
   'Thrissur', 'Thrissur', 'Government Blood Bank — Government Medical College, Thrissur, Thrissur, Kerala', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, त्रिशूर, त्रिशूर, केरल', '0471-87123701', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_helpline_108', 'Emergency Ambulance Service (108) — Kerala', 'आपातकालीन एम्बुलेंस सेवा (108) — केरल', 'helpline', 'KL', 'Kerala', 'केरल',
   NULL, 'Thiruvananthapuram', 'State-wide service, Kerala', 'राज्यव्यापी सेवा, केरल', NULL, '108', 10.27, 76.64,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_kl_helpline_104', 'Health Helpline (104) — Kerala', 'स्वास्थ्य हेल्पलाइन (104) — केरल', 'helpline', 'KL', 'Kerala', 'केरल',
   NULL, 'Thiruvananthapuram', 'State-wide service, Kerala', 'राज्यव्यापी सेवा, केरल', NULL, '104', 10.27, 76.64,
   '["KASP_KL"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_la_hospital_sonam-norbu-hospital-leh', 'Sonam Norbu Hospital, Leh', 'सोनम नोर्बु अस्पताल, लेह', 'hospital', 'LA', 'Ladakh', 'लद्दाख',
   'Leh', 'Leh', 'Sonam Norbu Hospital, Leh, Leh, Ladakh', 'सोनम नोर्बु अस्पताल, लेह, लेह, लद्दाख', '01982-17461960', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_la_hospital_district-hospital-kargil', 'District Hospital, Kargil', 'जिला अस्पताल, कारगिल', 'hospital', 'LA', 'Ladakh', 'लद्दाख',
   'Kargil', 'Kargil', 'District Hospital, Kargil, Kargil, Ladakh', 'जिला अस्पताल, कारगिल, कारगिल, लद्दाख', '01982-41693166', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_la_jan_aushadhi_leh-0', 'Jan Aushadhi Kendra (PMBJK), Sonam Norbu Hospital, Leh', 'जन औषधि केंद्र (पीएमबीजेके), सोनम नोर्बु अस्पताल, लेह', 'jan_aushadhi', 'LA', 'Ladakh', 'लद्दाख',
   'Leh', 'Leh', 'Jan Aushadhi Kendra (PMBJK), Sonam Norbu Hospital, Leh, Leh, Ladakh', 'जन औषधि केंद्र (पीएमबीजेके), सोनम नोर्बु अस्पताल, लेह, लेह, लद्दाख', '01982-46377489', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_la_blood_bank_district-hospital-kargil', 'Government Blood Bank — District Hospital, Kargil', 'सरकारी रक्त केंद्र — जिला अस्पताल, कारगिल', 'blood_bank', 'LA', 'Ladakh', 'लद्दाख',
   'Kargil', 'Kargil', 'Government Blood Bank — District Hospital, Kargil, Kargil, Ladakh', 'सरकारी रक्त केंद्र — जिला अस्पताल, कारगिल, कारगिल, लद्दाख', '01982-71869430', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_la_helpline_108', 'Emergency Ambulance Service (108) — Ladakh', 'आपातकालीन एम्बुलेंस सेवा (108) — लद्दाख', 'helpline', 'LA', 'Ladakh', 'लद्दाख',
   NULL, 'Leh', 'State-wide service, Ladakh', 'राज्यव्यापी सेवा, लद्दाख', NULL, '108', 34.15, 77.5,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_la_helpline_104', 'Health Helpline (104) — Ladakh', 'स्वास्थ्य हेल्पलाइन (104) — लद्दाख', 'helpline', 'LA', 'Ladakh', 'लद्दाख',
   NULL, 'Leh', 'State-wide service, Ladakh', 'राज्यव्यापी सेवा, लद्दाख', NULL, '104', 34.15, 77.5,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_hospital_king-edward-memorial-hospital-mumbai', 'King Edward Memorial Hospital, Mumbai', 'किंग एडवर्ड मेमोरियल अस्पताल, मुंबई', 'hospital', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Mumbai City', 'Mumbai', 'King Edward Memorial Hospital, Mumbai, Mumbai, Maharashtra', 'किंग एडवर्ड मेमोरियल अस्पताल, मुंबई, मुंबई, महाराष्ट्र', '022-58149601', '108', NULL, NULL,
   '["PMJAY","MJPJAY_MH","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_hospital_sassoon-general-hospital-pune', 'Sassoon General Hospital, Pune', 'सासून जनरल अस्पताल, पुणे', 'hospital', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Pune', 'Pune', 'Sassoon General Hospital, Pune, Pune, Maharashtra', 'सासून जनरल अस्पताल, पुणे, पुणे, महाराष्ट्र', '022-14277883', '108', NULL, NULL,
   '["PMJAY","MJPJAY_MH","CGHS","ECHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_hospital_lokmanya-tilak-municipal-general-hospital-mumbai', 'Lokmanya Tilak Municipal General Hospital, Mumbai', 'लोकमान्य तिलक मुनिसिपल जनरल अस्पताल, मुंबई', 'hospital', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Mumbai City', 'Mumbai', 'Lokmanya Tilak Municipal General Hospital, Mumbai, Mumbai, Maharashtra', 'लोकमान्य तिलक मुनिसिपल जनरल अस्पताल, मुंबई, मुंबई, महाराष्ट्र', '022-81622759', '108', NULL, NULL,
   '["PMJAY","MJPJAY_MH"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_hospital_government-medical-college-and-hospital-nagpur', 'Government Medical College & Hospital, Nagpur', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, नागपुर', 'hospital', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Nagpur', 'Nagpur', 'Government Medical College & Hospital, Nagpur, Nagpur, Maharashtra', 'सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, नागपुर, नागपुर, महाराष्ट्र', '022-56092530', '108', NULL, NULL,
   '["PMJAY","MJPJAY_MH","ECHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_jan_aushadhi_mumbai-0', 'Jan Aushadhi Kendra (PMBJK), King Edward Memorial Hospital, Mumbai', 'जन औषधि केंद्र (पीएमबीजेके), किंग एडवर्ड मेमोरियल अस्पताल, मुंबई', 'jan_aushadhi', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Mumbai City', 'Mumbai', 'Jan Aushadhi Kendra (PMBJK), King Edward Memorial Hospital, Mumbai, Mumbai, Maharashtra', 'जन औषधि केंद्र (पीएमबीजेके), किंग एडवर्ड मेमोरियल अस्पताल, मुंबई, मुंबई, महाराष्ट्र', '022-73161233', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_jan_aushadhi_mumbai-1', 'Jan Aushadhi Kendra (PMBJK), Lokmanya Tilak Municipal General Hospital, Mumbai', 'जन औषधि केंद्र (पीएमबीजेके), लोकमान्य तिलक मुनिसिपल जनरल अस्पताल, मुंबई', 'jan_aushadhi', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Mumbai City', 'Mumbai', 'Jan Aushadhi Kendra (PMBJK), Lokmanya Tilak Municipal General Hospital, Mumbai, Mumbai, Maharashtra', 'जन औषधि केंद्र (पीएमबीजेके), लोकमान्य तिलक मुनिसिपल जनरल अस्पताल, मुंबई, मुंबई, महाराष्ट्र', '022-57778955', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_blood_bank_sassoon-general-hospital-pune', 'Government Blood Bank — Sassoon General Hospital, Pune', 'सरकारी रक्त केंद्र — सासून जनरल अस्पताल, पुणे', 'blood_bank', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Pune', 'Pune', 'Government Blood Bank — Sassoon General Hospital, Pune, Pune, Maharashtra', 'सरकारी रक्त केंद्र — सासून जनरल अस्पताल, पुणे, पुणे, महाराष्ट्र', '022-67847834', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_blood_bank_government-medical-college-and-hospital-nagpur', 'Government Blood Bank — Government Medical College & Hospital, Nagpur', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, नागपुर', 'blood_bank', 'MH', 'Maharashtra', 'महाराष्ट्र',
   'Nagpur', 'Nagpur', 'Government Blood Bank — Government Medical College & Hospital, Nagpur, Nagpur, Maharashtra', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय एवं अस्पताल, नागपुर, नागपुर, महाराष्ट्र', '022-56345549', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_helpline_108', 'Emergency Ambulance Service (108) — Maharashtra', 'आपातकालीन एम्बुलेंस सेवा (108) — महाराष्ट्र', 'helpline', 'MH', 'Maharashtra', 'महाराष्ट्र',
   NULL, 'Mumbai', 'State-wide service, Maharashtra', 'राज्यव्यापी सेवा, महाराष्ट्र', NULL, '108', 19.75, 75.71,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mh_helpline_104', 'Health Helpline (104) — Maharashtra', 'स्वास्थ्य हेल्पलाइन (104) — महाराष्ट्र', 'helpline', 'MH', 'Maharashtra', 'महाराष्ट्र',
   NULL, 'Mumbai', 'State-wide service, Maharashtra', 'राज्यव्यापी सेवा, महाराष्ट्र', NULL, '104', 19.75, 75.71,
   '["MJPJAY_MH"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_hospital_government-medical-college-indore-my-hospital', 'Government Medical College, Indore (MY Hospital)', 'सरकारी चिकित्सा महाविद्यालय, इंदौर (एमवाय अस्पताल)', 'hospital', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Indore', 'Indore', 'Government Medical College, Indore (MY Hospital), Indore, Madhya Pradesh', 'सरकारी चिकित्सा महाविद्यालय, इंदौर (एमवाय अस्पताल), इंदौर, मध्य प्रदेश', '0731-49776859', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_hospital_gajraaj-raja-medical-college-gwalior', 'Gajraaj Raja Medical College, Gwalior', 'गजराज राजा चिकित्सा महाविद्यालय, ग्वालियर', 'hospital', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Gwalior', 'Gwalior', 'Gajraaj Raja Medical College, Gwalior, Gwalior, Madhya Pradesh', 'गजराज राजा चिकित्सा महाविद्यालय, ग्वालियर, ग्वालियर, मध्य प्रदेश', '0731-88115907', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_hospital_gandhi-medical-college-bhopal', 'Gandhi Medical College, Bhopal', 'गांधी चिकित्सा महाविद्यालय, भोपाल', 'hospital', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Bhopal', 'Bhopal', 'Gandhi Medical College, Bhopal, Bhopal, Madhya Pradesh', 'गांधी चिकित्सा महाविद्यालय, भोपाल, भोपाल, मध्य प्रदेश', '0731-39103753', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_hospital_s-n-medical-college-jabalpur', 'S. N. Medical College, Jabalpur', 'एस. एन. चिकित्सा महाविद्यालय, जबलपुर', 'hospital', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Jabalpur', 'Jabalpur', 'S. N. Medical College, Jabalpur, Jabalpur, Madhya Pradesh', 'एस. एन. चिकित्सा महाविद्यालय, जबलपुर, जबलपुर, मध्य प्रदेश', '0731-29726588', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_jan_aushadhi_indore-0', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Indore (MY Hospital)', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, इंदौर (एमवाय अस्पताल)', 'jan_aushadhi', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Indore', 'Indore', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Indore (MY Hospital), Indore, Madhya Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, इंदौर (एमवाय अस्पताल), इंदौर, मध्य प्रदेश', '0731-17500633', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_jan_aushadhi_bhopal-1', 'Jan Aushadhi Kendra (PMBJK), Gandhi Medical College, Bhopal', 'जन औषधि केंद्र (पीएमबीजेके), गांधी चिकित्सा महाविद्यालय, भोपाल', 'jan_aushadhi', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Bhopal', 'Bhopal', 'Jan Aushadhi Kendra (PMBJK), Gandhi Medical College, Bhopal, Bhopal, Madhya Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), गांधी चिकित्सा महाविद्यालय, भोपाल, भोपाल, मध्य प्रदेश', '0731-73625970', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_blood_bank_gajraaj-raja-medical-college-gwalior', 'Government Blood Bank — Gajraaj Raja Medical College, Gwalior', 'सरकारी रक्त केंद्र — गजराज राजा चिकित्सा महाविद्यालय, ग्वालियर', 'blood_bank', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Gwalior', 'Gwalior', 'Government Blood Bank — Gajraaj Raja Medical College, Gwalior, Gwalior, Madhya Pradesh', 'सरकारी रक्त केंद्र — गजराज राजा चिकित्सा महाविद्यालय, ग्वालियर, ग्वालियर, मध्य प्रदेश', '0731-20557408', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_blood_bank_s-n-medical-college-jabalpur', 'Government Blood Bank — S. N. Medical College, Jabalpur', 'सरकारी रक्त केंद्र — एस. एन. चिकित्सा महाविद्यालय, जबलपुर', 'blood_bank', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   'Jabalpur', 'Jabalpur', 'Government Blood Bank — S. N. Medical College, Jabalpur, Jabalpur, Madhya Pradesh', 'सरकारी रक्त केंद्र — एस. एन. चिकित्सा महाविद्यालय, जबलपुर, जबलपुर, मध्य प्रदेश', '0731-39857634', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_helpline_108', 'Emergency Ambulance Service (108) — Madhya Pradesh', 'आपातकालीन एम्बुलेंस सेवा (108) — मध्य प्रदेश', 'helpline', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   NULL, 'Indore', 'State-wide service, Madhya Pradesh', 'राज्यव्यापी सेवा, मध्य प्रदेश', NULL, '108', 22.97, 78.05,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_mp_helpline_104', 'Health Helpline (104) — Madhya Pradesh', 'स्वास्थ्य हेल्पलाइन (104) — मध्य प्रदेश', 'helpline', 'MP', 'Madhya Pradesh', 'मध्य प्रदेश',
   NULL, 'Indore', 'State-wide service, Madhya Pradesh', 'राज्यव्यापी सेवा, मध्य प्रदेश', NULL, '104', 22.97, 78.05,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_hospital_scb-medical-college-and-hospital-cuttack', 'SCB Medical College & Hospital, Cuttack', 'एस. सी. बी. चिकित्सा महाविद्यालय एवं अस्पताल, कटक', 'hospital', 'OD', 'Odisha', 'ओडिशा',
   'Cuttack', 'Cuttack', 'SCB Medical College & Hospital, Cuttack, Cuttack, Odisha', 'एस. सी. बी. चिकित्सा महाविद्यालय एवं अस्पताल, कटक, कटक, ओडिशा', '0674-96833653', '108', NULL, NULL,
   '["PMJAY","BSKY_OD"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bsky_smart_card","en":"BSKY smart card","hi":"बीएसकेवाई स्मार्ट कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_hospital_mkcg-medical-college-and-hospital-berhampur', 'MKCG Medical College & Hospital, Berhampur', 'एम. के. सी. जी. चिकित्सा महाविद्यालय एवं अस्पताल, ब्रह्मपुर', 'hospital', 'OD', 'Odisha', 'ओडिशा',
   'Ganjam', 'Berhampur', 'MKCG Medical College & Hospital, Berhampur, Berhampur, Odisha', 'एम. के. सी. जी. चिकित्सा महाविद्यालय एवं अस्पताल, ब्रह्मपुर, ब्रह्मपुर, ओडिशा', '0674-79405809', '108', NULL, NULL,
   '["PMJAY","BSKY_OD"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bsky_smart_card","en":"BSKY smart card","hi":"बीएसकेवाई स्मार्ट कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_hospital_vimsar-burla', 'VIMSAR, Burla', 'वी. आई. एम. एस. ए. आर., बुर्ला', 'hospital', 'OD', 'Odisha', 'ओडिशा',
   'Sambalpur', 'Burla', 'VIMSAR, Burla, Burla, Odisha', 'वी. आई. एम. एस. ए. आर., बुर्ला, बुर्ला, ओडिशा', '0674-23722708', '108', NULL, NULL,
   '["PMJAY","BSKY_OD"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bsky_smart_card","en":"BSKY smart card","hi":"बीएसकेवाई स्मार्ट कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_hospital_capital-hospital-bhubaneswar', 'Capital Hospital, Bhubaneswar', 'कैपिटल अस्पताल, भुवनेश्वर', 'hospital', 'OD', 'Odisha', 'ओडिशा',
   'Khordha', 'Bhubaneswar', 'Capital Hospital, Bhubaneswar, Bhubaneswar, Odisha', 'कैपिटल अस्पताल, भुवनेश्वर, भुवनेश्वर, ओडिशा', '0674-47850707', '108', NULL, NULL,
   '["PMJAY","BSKY_OD"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"bsky_smart_card","en":"BSKY smart card","hi":"बीएसकेवाई स्मार्ट कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_jan_aushadhi_cuttack-0', 'Jan Aushadhi Kendra (PMBJK), SCB Medical College & Hospital, Cuttack', 'जन औषधि केंद्र (पीएमबीजेके), एस. सी. बी. चिकित्सा महाविद्यालय एवं अस्पताल, कटक', 'jan_aushadhi', 'OD', 'Odisha', 'ओडिशा',
   'Cuttack', 'Cuttack', 'Jan Aushadhi Kendra (PMBJK), SCB Medical College & Hospital, Cuttack, Cuttack, Odisha', 'जन औषधि केंद्र (पीएमबीजेके), एस. सी. बी. चिकित्सा महाविद्यालय एवं अस्पताल, कटक, कटक, ओडिशा', '0674-66582779', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_jan_aushadhi_burla-1', 'Jan Aushadhi Kendra (PMBJK), VIMSAR, Burla', 'जन औषधि केंद्र (पीएमबीजेके), वी. आई. एम. एस. ए. आर., बुर्ला', 'jan_aushadhi', 'OD', 'Odisha', 'ओडिशा',
   'Sambalpur', 'Burla', 'Jan Aushadhi Kendra (PMBJK), VIMSAR, Burla, Burla, Odisha', 'जन औषधि केंद्र (पीएमबीजेके), वी. आई. एम. एस. ए. आर., बुर्ला, बुर्ला, ओडिशा', '0674-31444045', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_blood_bank_mkcg-medical-college-and-hospital-berhampur', 'Government Blood Bank — MKCG Medical College & Hospital, Berhampur', 'सरकारी रक्त केंद्र — एम. के. सी. जी. चिकित्सा महाविद्यालय एवं अस्पताल, ब्रह्मपुर', 'blood_bank', 'OD', 'Odisha', 'ओडिशा',
   'Ganjam', 'Berhampur', 'Government Blood Bank — MKCG Medical College & Hospital, Berhampur, Berhampur, Odisha', 'सरकारी रक्त केंद्र — एम. के. सी. जी. चिकित्सा महाविद्यालय एवं अस्पताल, ब्रह्मपुर, ब्रह्मपुर, ओडिशा', '0674-69420189', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_blood_bank_capital-hospital-bhubaneswar', 'Government Blood Bank — Capital Hospital, Bhubaneswar', 'सरकारी रक्त केंद्र — कैपिटल अस्पताल, भुवनेश्वर', 'blood_bank', 'OD', 'Odisha', 'ओडिशा',
   'Khordha', 'Bhubaneswar', 'Government Blood Bank — Capital Hospital, Bhubaneswar, Bhubaneswar, Odisha', 'सरकारी रक्त केंद्र — कैपिटल अस्पताल, भुवनेश्वर, भुवनेश्वर, ओडिशा', '0674-46881490', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_helpline_108', 'Emergency Ambulance Service (108) — Odisha', 'आपातकालीन एम्बुलेंस सेवा (108) — ओडिशा', 'helpline', 'OD', 'Odisha', 'ओडिशा',
   NULL, 'Cuttack', 'State-wide service, Odisha', 'राज्यव्यापी सेवा, ओडिशा', NULL, '108', 20.46, 84.67,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_od_helpline_104', 'Health Helpline (104) — Odisha', 'स्वास्थ्य हेल्पलाइन (104) — ओडिशा', 'helpline', 'OD', 'Odisha', 'ओडिशा',
   NULL, 'Cuttack', 'State-wide service, Odisha', 'राज्यव्यापी सेवा, ओडिशा', NULL, '104', 20.46, 84.67,
   '["BSKY_OD"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_hospital_postgraduate-institute-of-medical-education-and-research-cha', 'Postgraduate Institute of Medical Education & Research, Chandigarh', 'पोस्ट ग्रेजुएट इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, चंडीगढ़', 'hospital', 'PB', 'Punjab', 'पंजाब',
   'Chandigarh', 'Chandigarh', 'Postgraduate Institute of Medical Education & Research, Chandigarh, Chandigarh, Punjab', 'पोस्ट ग्रेजुएट इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, चंडीगढ़, चंडीगढ़, पंजाब', '0172-73982379', '108', NULL, NULL,
   '["PMJAY","SARBAT_PB","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_hospital_government-medical-college-amritsar', 'Government Medical College, Amritsar', 'सरकारी चिकित्सा महाविद्यालय, अमृतसर', 'hospital', 'PB', 'Punjab', 'पंजाब',
   'Amritsar', 'Amritsar', 'Government Medical College, Amritsar, Amritsar, Punjab', 'सरकारी चिकित्सा महाविद्यालय, अमृतसर, अमृतसर, पंजाब', '0172-65529737', '108', NULL, NULL,
   '["PMJAY","SARBAT_PB"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_hospital_civil-hospital-ludhiana', 'Civil Hospital, Ludhiana', 'सिविल अस्पताल, लुधियाना', 'hospital', 'PB', 'Punjab', 'पंजाब',
   'Ludhiana', 'Ludhiana', 'Civil Hospital, Ludhiana, Ludhiana, Punjab', 'सिविल अस्पताल, लुधियाना, लुधियाना, पंजाब', '0172-76320520', '108', NULL, NULL,
   '["PMJAY","SARBAT_PB"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_hospital_government-medical-college-patiala', 'Government Medical College, Patiala', 'सरकारी चिकित्सा महाविद्यालय, पटियाला', 'hospital', 'PB', 'Punjab', 'पंजाब',
   'Patiala', 'Patiala', 'Government Medical College, Patiala, Patiala, Punjab', 'सरकारी चिकित्सा महाविद्यालय, पटियाला, पटियाला, पंजाब', '0172-62116713', '108', NULL, NULL,
   '["PMJAY","SARBAT_PB","ECHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"self_declaration","en":"Self-declaration of eligibility","hi":"पात्रता की स्व-घोषणा","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_jan_aushadhi_chandigarh-0', 'Jan Aushadhi Kendra (PMBJK), Postgraduate Institute of Medical Education & Research, Chandigarh', 'जन औषधि केंद्र (पीएमबीजेके), पोस्ट ग्रेजुएट इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, चंडीगढ़', 'jan_aushadhi', 'PB', 'Punjab', 'पंजाब',
   'Chandigarh', 'Chandigarh', 'Jan Aushadhi Kendra (PMBJK), Postgraduate Institute of Medical Education & Research, Chandigarh, Chandigarh, Punjab', 'जन औषधि केंद्र (पीएमबीजेके), पोस्ट ग्रेजुएट इंस्टीट्यूट ऑफ मेडिकल एजुकेशन एंड रिसर्च, चंडीगढ़, चंडीगढ़, पंजाब', '0172-15880615', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_jan_aushadhi_ludhiana-1', 'Jan Aushadhi Kendra (PMBJK), Civil Hospital, Ludhiana', 'जन औषधि केंद्र (पीएमबीजेके), सिविल अस्पताल, लुधियाना', 'jan_aushadhi', 'PB', 'Punjab', 'पंजाब',
   'Ludhiana', 'Ludhiana', 'Jan Aushadhi Kendra (PMBJK), Civil Hospital, Ludhiana, Ludhiana, Punjab', 'जन औषधि केंद्र (पीएमबीजेके), सिविल अस्पताल, लुधियाना, लुधियाना, पंजाब', '0172-77143894', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_blood_bank_government-medical-college-amritsar', 'Government Blood Bank — Government Medical College, Amritsar', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, अमृतसर', 'blood_bank', 'PB', 'Punjab', 'पंजाब',
   'Amritsar', 'Amritsar', 'Government Blood Bank — Government Medical College, Amritsar, Amritsar, Punjab', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, अमृतसर, अमृतसर, पंजाब', '0172-32864920', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_blood_bank_government-medical-college-patiala', 'Government Blood Bank — Government Medical College, Patiala', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, पटियाला', 'blood_bank', 'PB', 'Punjab', 'पंजाब',
   'Patiala', 'Patiala', 'Government Blood Bank — Government Medical College, Patiala, Patiala, Punjab', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, पटियाला, पटियाला, पंजाब', '0172-77793623', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_helpline_108', 'Emergency Ambulance Service (108) — Punjab', 'आपातकालीन एम्बुलेंस सेवा (108) — पंजाब', 'helpline', 'PB', 'Punjab', 'पंजाब',
   NULL, 'Chandigarh', 'State-wide service, Punjab', 'राज्यव्यापी सेवा, पंजाब', NULL, '108', 31.15, 75.34,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_pb_helpline_104', 'Health Helpline (104) — Punjab', 'स्वास्थ्य हेल्पलाइन (104) — पंजाब', 'helpline', 'PB', 'Punjab', 'पंजाब',
   NULL, 'Chandigarh', 'State-wide service, Punjab', 'राज्यव्यापी सेवा, पंजाब', NULL, '104', 31.15, 75.34,
   '["SARBAT_PB"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_hospital_jipmer-puducherry', 'JIPMER, Puducherry', 'जवाहरलाल चिकित्सा विज्ञान संस्थान (जिपमर), पुडुचेरी', 'hospital', 'PY', 'Puducherry', 'पुडुचेरी',
   'Puducherry', 'Puducherry', 'JIPMER, Puducherry, Puducherry, Puducherry', 'जवाहरलाल चिकित्सा विज्ञान संस्थान (जिपमर), पुडुचेरी, पुडुचेरी, पुडुचेरी', '0413-58570127', '108', NULL, NULL,
   '["PMJAY","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"cghs_card","en":"CGHS card / CGHS beneficiary index number","hi":"सीजीएचएस कार्ड / लाभार्थी अनुक्रमांक","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_hospital_government-general-hospital-puducherry', 'Government General Hospital, Puducherry', 'सरकारी सामान्य अस्पताल, पुडुचेरी', 'hospital', 'PY', 'Puducherry', 'पुडुचेरी',
   'Puducherry', 'Puducherry', 'Government General Hospital, Puducherry, Puducherry, Puducherry', 'सरकारी सामान्य अस्पताल, पुडुचेरी, पुडुचेरी, पुडुचेरी', '0413-80817304', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_hospital_government-general-hospital-karaikal', 'Government General Hospital, Karaikal', 'सरकारी सामान्य अस्पताल, कराईकल', 'hospital', 'PY', 'Puducherry', 'पुडुचेरी',
   'Karaikal', 'Karaikal', 'Government General Hospital, Karaikal, Karaikal, Puducherry', 'सरकारी सामान्य अस्पताल, कराईकल, कराईकल, पुडुचेरी', '0413-98832259', '108', NULL, NULL,
   '["PMJAY"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_jan_aushadhi_puducherry-0', 'Jan Aushadhi Kendra (PMBJK), JIPMER, Puducherry', 'जन औषधि केंद्र (पीएमबीजेके), जवाहरलाल चिकित्सा विज्ञान संस्थान (जिपमर), पुडुचेरी', 'jan_aushadhi', 'PY', 'Puducherry', 'पुडुचेरी',
   'Puducherry', 'Puducherry', 'Jan Aushadhi Kendra (PMBJK), JIPMER, Puducherry, Puducherry, Puducherry', 'जन औषधि केंद्र (पीएमबीजेके), जवाहरलाल चिकित्सा विज्ञान संस्थान (जिपमर), पुडुचेरी, पुडुचेरी, पुडुचेरी', '0413-88677426', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_jan_aushadhi_karaikal-1', 'Jan Aushadhi Kendra (PMBJK), Government General Hospital, Karaikal', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी सामान्य अस्पताल, कराईकल', 'jan_aushadhi', 'PY', 'Puducherry', 'पुडुचेरी',
   'Karaikal', 'Karaikal', 'Jan Aushadhi Kendra (PMBJK), Government General Hospital, Karaikal, Karaikal, Puducherry', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी सामान्य अस्पताल, कराईकल, कराईकल, पुडुचेरी', '0413-74897761', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_blood_bank_government-general-hospital-puducherry', 'Government Blood Bank — Government General Hospital, Puducherry', 'सरकारी रक्त केंद्र — सरकारी सामान्य अस्पताल, पुडुचेरी', 'blood_bank', 'PY', 'Puducherry', 'पुडुचेरी',
   'Puducherry', 'Puducherry', 'Government Blood Bank — Government General Hospital, Puducherry, Puducherry, Puducherry', 'सरकारी रक्त केंद्र — सरकारी सामान्य अस्पताल, पुडुचेरी, पुडुचेरी, पुडुचेरी', '0413-57206458', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_helpline_108', 'Emergency Ambulance Service (108) — Puducherry', 'आपातकालीन एम्बुलेंस सेवा (108) — पुडुचेरी', 'helpline', 'PY', 'Puducherry', 'पुडुचेरी',
   NULL, 'Puducherry', 'State-wide service, Puducherry', 'राज्यव्यापी सेवा, पुडुचेरी', NULL, '108', 11.94, 79.83,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_py_helpline_104', 'Health Helpline (104) — Puducherry', 'स्वास्थ्य हेल्पलाइन (104) — पुडुचेरी', 'helpline', 'PY', 'Puducherry', 'पुडुचेरी',
   NULL, 'Puducherry', 'State-wide service, Puducherry', 'राज्यव्यापी सेवा, पुडुचेरी', NULL, '104', 11.94, 79.83,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_hospital_sms-government-hospital-jaipur', 'SMS Government Hospital, Jaipur', 'एस. एम. एस. सरकारी अस्पताल, जयपुर', 'hospital', 'RJ', 'Rajasthan', 'राजस्थान',
   'Jaipur', 'Jaipur', 'SMS Government Hospital, Jaipur, Jaipur, Rajasthan', 'एस. एम. एस. सरकारी अस्पताल, जयपुर, जयपुर, राजस्थान', '0141-67163900', '108', NULL, NULL,
   '["PMJAY","CHIRANJEEVI_RJ","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"jan_aadhaar","en":"Jan Aadhaar card","hi":"जन आधार कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_hospital_m-g-hospital-udaipur', 'M. G. Hospital, Udaipur', 'एम. जी. अस्पताल, उदयपुर', 'hospital', 'RJ', 'Rajasthan', 'राजस्थान',
   'Udaipur', 'Udaipur', 'M. G. Hospital, Udaipur, Udaipur, Rajasthan', 'एम. जी. अस्पताल, उदयपुर, उदयपुर, राजस्थान', '0141-76614763', '108', NULL, NULL,
   '["PMJAY","CHIRANJEEVI_RJ"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"jan_aadhaar","en":"Jan Aadhaar card","hi":"जन आधार कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_hospital_sardar-patel-medical-college-bikaner', 'Sardar Patel Medical College, Bikaner', 'सरदार पटेल चिकित्सा महाविद्यालय, बीकानेर', 'hospital', 'RJ', 'Rajasthan', 'राजस्थान',
   'Bikaner', 'Bikaner', 'Sardar Patel Medical College, Bikaner, Bikaner, Rajasthan', 'सरदार पटेल चिकित्सा महाविद्यालय, बीकानेर, बीकानेर, राजस्थान', '0141-40985084', '108', NULL, NULL,
   '["PMJAY","CHIRANJEEVI_RJ"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"jan_aadhaar","en":"Jan Aadhaar card","hi":"जन आधार कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_hospital_government-medical-college-jodhpur', 'Government Medical College, Jodhpur', 'सरकारी चिकित्सा महाविद्यालय, जोधपुर', 'hospital', 'RJ', 'Rajasthan', 'राजस्थान',
   'Jodhpur', 'Jodhpur', 'Government Medical College, Jodhpur, Jodhpur, Rajasthan', 'सरकारी चिकित्सा महाविद्यालय, जोधपुर, जोधपुर, राजस्थान', '0141-44416017', '108', NULL, NULL,
   '["PMJAY","CHIRANJEEVI_RJ"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"jan_aadhaar","en":"Jan Aadhaar card","hi":"जन आधार कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_jan_aushadhi_jaipur-0', 'Jan Aushadhi Kendra (PMBJK), SMS Government Hospital, Jaipur', 'जन औषधि केंद्र (पीएमबीजेके), एस. एम. एस. सरकारी अस्पताल, जयपुर', 'jan_aushadhi', 'RJ', 'Rajasthan', 'राजस्थान',
   'Jaipur', 'Jaipur', 'Jan Aushadhi Kendra (PMBJK), SMS Government Hospital, Jaipur, Jaipur, Rajasthan', 'जन औषधि केंद्र (पीएमबीजेके), एस. एम. एस. सरकारी अस्पताल, जयपुर, जयपुर, राजस्थान', '0141-94691041', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_jan_aushadhi_bikaner-1', 'Jan Aushadhi Kendra (PMBJK), Sardar Patel Medical College, Bikaner', 'जन औषधि केंद्र (पीएमबीजेके), सरदार पटेल चिकित्सा महाविद्यालय, बीकानेर', 'jan_aushadhi', 'RJ', 'Rajasthan', 'राजस्थान',
   'Bikaner', 'Bikaner', 'Jan Aushadhi Kendra (PMBJK), Sardar Patel Medical College, Bikaner, Bikaner, Rajasthan', 'जन औषधि केंद्र (पीएमबीजेके), सरदार पटेल चिकित्सा महाविद्यालय, बीकानेर, बीकानेर, राजस्थान', '0141-70588051', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_blood_bank_m-g-hospital-udaipur', 'Government Blood Bank — M. G. Hospital, Udaipur', 'सरकारी रक्त केंद्र — एम. जी. अस्पताल, उदयपुर', 'blood_bank', 'RJ', 'Rajasthan', 'राजस्थान',
   'Udaipur', 'Udaipur', 'Government Blood Bank — M. G. Hospital, Udaipur, Udaipur, Rajasthan', 'सरकारी रक्त केंद्र — एम. जी. अस्पताल, उदयपुर, उदयपुर, राजस्थान', '0141-88440688', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_blood_bank_government-medical-college-jodhpur', 'Government Blood Bank — Government Medical College, Jodhpur', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, जोधपुर', 'blood_bank', 'RJ', 'Rajasthan', 'राजस्थान',
   'Jodhpur', 'Jodhpur', 'Government Blood Bank — Government Medical College, Jodhpur, Jodhpur, Rajasthan', 'सरकारी रक्त केंद्र — सरकारी चिकित्सा महाविद्यालय, जोधपुर, जोधपुर, राजस्थान', '0141-76687196', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_helpline_108', 'Emergency Ambulance Service (108) — Rajasthan', 'आपातकालीन एम्बुलेंस सेवा (108) — राजस्थान', 'helpline', 'RJ', 'Rajasthan', 'राजस्थान',
   NULL, 'Jaipur', 'State-wide service, Rajasthan', 'राज्यव्यापी सेवा, राजस्थान', NULL, '108', 26.91, 73.88,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_rj_helpline_104', 'Health Helpline (104) — Rajasthan', 'स्वास्थ्य हेल्पलाइन (104) — राजस्थान', 'helpline', 'RJ', 'Rajasthan', 'राजस्थान',
   NULL, 'Jaipur', 'State-wide service, Rajasthan', 'राज्यव्यापी सेवा, राजस्थान', NULL, '104', 26.91, 73.88,
   '["CHIRANJEEVI_RJ"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_hospital_rajiv-gandhi-government-general-hospital-chennai', 'Rajiv Gandhi Government General Hospital, Chennai', 'राजीव गांधी सरकारी सामान्य अस्पताल, चेन्नई', 'hospital', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Chennai', 'Chennai', 'Rajiv Gandhi Government General Hospital, Chennai, Chennai, Tamil Nadu', 'राजीव गांधी सरकारी सामान्य अस्पताल, चेन्नई, चेन्नई, तमिलनाडु', '044-79696314', '108', NULL, NULL,
   '["PMJAY","CMCHIS_TN","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_hospital_coimbatore-medical-college-hospital', 'Coimbatore Medical College Hospital', 'कोयंबटूर चिकित्सा महाविद्यालय अस्पताल', 'hospital', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Coimbatore', 'Coimbatore', 'Coimbatore Medical College Hospital, Coimbatore, Tamil Nadu', 'कोयंबटूर चिकित्सा महाविद्यालय अस्पताल, कोयंबटूर, तमिलनाडु', '044-60394461', '108', NULL, NULL,
   '["PMJAY","CMCHIS_TN"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_hospital_government-medical-college-hospital-madurai', 'Government Medical College Hospital, Madurai', 'सरकारी चिकित्सा महाविद्यालय अस्पताल, मदुरै', 'hospital', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Madurai', 'Madurai', 'Government Medical College Hospital, Madurai, Madurai, Tamil Nadu', 'सरकारी चिकित्सा महाविद्यालय अस्पताल, मदुरै, मदुरै, तमिलनाडु', '044-96425438', '108', NULL, NULL,
   '["PMJAY","CMCHIS_TN"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_hospital_kilpauk-medical-college-hospital-chennai', 'Kilpauk Medical College Hospital, Chennai', 'किल्पौक चिकित्सा महाविद्यालय अस्पताल, चेन्नई', 'hospital', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Chennai', 'Chennai', 'Kilpauk Medical College Hospital, Chennai, Chennai, Tamil Nadu', 'किल्पौक चिकित्सा महाविद्यालय अस्पताल, चेन्नई, चेन्नई, तमिलनाडु', '044-88031575', '108', NULL, NULL,
   '["PMJAY","CMCHIS_TN"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"family_health_card","en":"State scheme smart card / e-card","hi":"राज्य योजना स्मार्ट कार्ड / ई-कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_hospital_esic-medical-college-and-hospital-chennai', 'ESIC Medical College & Hospital, Chennai', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, चेन्नई', 'hospital', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Chennai', 'Chennai', 'ESIC Medical College & Hospital, Chennai, Chennai, Tamil Nadu', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, चेन्नई, चेन्नई, तमिलनाडु', '044-38668389', '108', NULL, NULL,
   '["ESIC"]', '[{"id":"pehchan_ip_card","en":"Pehchan card / Insured Person (IP) number","hi":"पहचान कार्ड / बीमित व्यक्ति (आईपी) संख्या","required":true},{"id":"esic_referral","en":"Referral form from ESIC dispensary","hi":"ईएसआईसी औषधालय का रेफरल फॉर्म","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true}]', 1, 1, 'https://www.esic.nic.in', 'https://www.esic.nic.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_jan_aushadhi_chennai-0', 'Jan Aushadhi Kendra (PMBJK), Rajiv Gandhi Government General Hospital, Chennai', 'जन औषधि केंद्र (पीएमबीजेके), राजीव गांधी सरकारी सामान्य अस्पताल, चेन्नई', 'jan_aushadhi', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Chennai', 'Chennai', 'Jan Aushadhi Kendra (PMBJK), Rajiv Gandhi Government General Hospital, Chennai, Chennai, Tamil Nadu', 'जन औषधि केंद्र (पीएमबीजेके), राजीव गांधी सरकारी सामान्य अस्पताल, चेन्नई, चेन्नई, तमिलनाडु', '044-65272292', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_jan_aushadhi_madurai-1', 'Jan Aushadhi Kendra (PMBJK), Government Medical College Hospital, Madurai', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय अस्पताल, मदुरै', 'jan_aushadhi', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Madurai', 'Madurai', 'Jan Aushadhi Kendra (PMBJK), Government Medical College Hospital, Madurai, Madurai, Tamil Nadu', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय अस्पताल, मदुरै, मदुरै, तमिलनाडु', '044-96414078', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_blood_bank_coimbatore-medical-college-hospital', 'Government Blood Bank — Coimbatore Medical College Hospital', 'सरकारी रक्त केंद्र — कोयंबटूर चिकित्सा महाविद्यालय अस्पताल', 'blood_bank', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Coimbatore', 'Coimbatore', 'Government Blood Bank — Coimbatore Medical College Hospital, Coimbatore, Tamil Nadu', 'सरकारी रक्त केंद्र — कोयंबटूर चिकित्सा महाविद्यालय अस्पताल, कोयंबटूर, तमिलनाडु', '044-29654650', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_blood_bank_kilpauk-medical-college-hospital-chennai', 'Government Blood Bank — Kilpauk Medical College Hospital, Chennai', 'सरकारी रक्त केंद्र — किल्पौक चिकित्सा महाविद्यालय अस्पताल, चेन्नई', 'blood_bank', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   'Chennai', 'Chennai', 'Government Blood Bank — Kilpauk Medical College Hospital, Chennai, Chennai, Tamil Nadu', 'सरकारी रक्त केंद्र — किल्पौक चिकित्सा महाविद्यालय अस्पताल, चेन्नई, चेन्नई, तमिलनाडु', '044-79385745', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_helpline_108', 'Emergency Ambulance Service (108) — Tamil Nadu', 'आपातकालीन एम्बुलेंस सेवा (108) — तमिलनाडु', 'helpline', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   NULL, 'Chennai', 'State-wide service, Tamil Nadu', 'राज्यव्यापी सेवा, तमिलनाडु', NULL, '108', 11.13, 78.66,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_tn_helpline_104', 'Health Helpline (104) — Tamil Nadu', 'स्वास्थ्य हेल्पलाइन (104) — तमिलनाडु', 'helpline', 'TN', 'Tamil Nadu', 'तमिलनाडु',
   NULL, 'Chennai', 'State-wide service, Tamil Nadu', 'राज्यव्यापी सेवा, तमिलनाडु', NULL, '104', 11.13, 78.66,
   '["CMCHIS_TN"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_hospital_gandhi-hospital-secunderabad', 'Gandhi Hospital, Secunderabad', 'गांधी अस्पताल, सिकंदराबाद', 'hospital', 'TS', 'Telangana', 'तेलंगाना',
   'Hyderabad', 'Secunderabad', 'Gandhi Hospital, Secunderabad, Secunderabad, Telangana', 'गांधी अस्पताल, सिकंदराबाद, सिकंदराबाद, तेलंगाना', '040-98411741', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_TS","CGHS","ECHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_hospital_osmania-general-hospital-hyderabad', 'Osmania General Hospital, Hyderabad', 'ओसमानिया जनरल अस्पताल, हैदराबाद', 'hospital', 'TS', 'Telangana', 'तेलंगाना',
   'Hyderabad', 'Hyderabad', 'Osmania General Hospital, Hyderabad, Hyderabad, Telangana', 'ओसमानिया जनरल अस्पताल, हैदराबाद, हैदराबाद, तेलंगाना', '040-54540479', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_TS","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_hospital_nizam-s-institute-of-medical-sciences-hyderabad', 'Nizam’s Institute of Medical Sciences, Hyderabad', 'निज़ाम का चिकित्सा विज्ञान संस्थान, हैदराबाद', 'hospital', 'TS', 'Telangana', 'तेलंगाना',
   'Hyderabad', 'Hyderabad', 'Nizam’s Institute of Medical Sciences, Hyderabad, Hyderabad, Telangana', 'निज़ाम का चिकित्सा विज्ञान संस्थान, हैदराबाद, हैदराबाद, तेलंगाना', '040-84895109', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_TS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_hospital_kakatiya-medical-college-warangal', 'Kakatiya Medical College, Warangal', 'काकतीय चिकित्सा महाविद्यालय, वारंगल', 'hospital', 'TS', 'Telangana', 'तेलंगाना',
   'Warangal', 'Warangal', 'Kakatiya Medical College, Warangal, Warangal, Telangana', 'काकतीय चिकित्सा महाविद्यालय, वारंगल, वारंगल, तेलंगाना', '040-59214121', '108', NULL, NULL,
   '["PMJAY","AAROGYASRI_TS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"rice_white_card","en":"Rice card / white card (no-income household)","hi":"चावल / श्वेत कार्ड (आय-रहित परिवार)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_hospital_esic-medical-college-and-hospital-hyderabad', 'ESIC Medical College & Hospital, Hyderabad', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, हैदराबाद', 'hospital', 'TS', 'Telangana', 'तेलंगाना',
   'Hyderabad', 'Hyderabad', 'ESIC Medical College & Hospital, Hyderabad, Hyderabad, Telangana', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, हैदराबाद, हैदराबाद, तेलंगाना', '040-74448514', '108', NULL, NULL,
   '["ESIC"]', '[{"id":"pehchan_ip_card","en":"Pehchan card / Insured Person (IP) number","hi":"पहचान कार्ड / बीमित व्यक्ति (आईपी) संख्या","required":true},{"id":"esic_referral","en":"Referral form from ESIC dispensary","hi":"ईएसआईसी औषधालय का रेफरल फॉर्म","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true}]', 1, 1, 'https://www.esic.nic.in', 'https://www.esic.nic.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_jan_aushadhi_secunderabad-0', 'Jan Aushadhi Kendra (PMBJK), Gandhi Hospital, Secunderabad', 'जन औषधि केंद्र (पीएमबीजेके), गांधी अस्पताल, सिकंदराबाद', 'jan_aushadhi', 'TS', 'Telangana', 'तेलंगाना',
   'Hyderabad', 'Secunderabad', 'Jan Aushadhi Kendra (PMBJK), Gandhi Hospital, Secunderabad, Secunderabad, Telangana', 'जन औषधि केंद्र (पीएमबीजेके), गांधी अस्पताल, सिकंदराबाद, सिकंदराबाद, तेलंगाना', '040-42462233', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_jan_aushadhi_hyderabad-1', 'Jan Aushadhi Kendra (PMBJK), Nizam’s Institute of Medical Sciences, Hyderabad', 'जन औषधि केंद्र (पीएमबीजेके), निज़ाम का चिकित्सा विज्ञान संस्थान, हैदराबाद', 'jan_aushadhi', 'TS', 'Telangana', 'तेलंगाना',
   'Hyderabad', 'Hyderabad', 'Jan Aushadhi Kendra (PMBJK), Nizam’s Institute of Medical Sciences, Hyderabad, Hyderabad, Telangana', 'जन औषधि केंद्र (पीएमबीजेके), निज़ाम का चिकित्सा विज्ञान संस्थान, हैदराबाद, हैदराबाद, तेलंगाना', '040-26851460', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_blood_bank_osmania-general-hospital-hyderabad', 'Government Blood Bank — Osmania General Hospital, Hyderabad', 'सरकारी रक्त केंद्र — ओसमानिया जनरल अस्पताल, हैदराबाद', 'blood_bank', 'TS', 'Telangana', 'तेलंगाना',
   'Hyderabad', 'Hyderabad', 'Government Blood Bank — Osmania General Hospital, Hyderabad, Hyderabad, Telangana', 'सरकारी रक्त केंद्र — ओसमानिया जनरल अस्पताल, हैदराबाद, हैदराबाद, तेलंगाना', '040-76398855', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_blood_bank_kakatiya-medical-college-warangal', 'Government Blood Bank — Kakatiya Medical College, Warangal', 'सरकारी रक्त केंद्र — काकतीय चिकित्सा महाविद्यालय, वारंगल', 'blood_bank', 'TS', 'Telangana', 'तेलंगाना',
   'Warangal', 'Warangal', 'Government Blood Bank — Kakatiya Medical College, Warangal, Warangal, Telangana', 'सरकारी रक्त केंद्र — काकतीय चिकित्सा महाविद्यालय, वारंगल, वारंगल, तेलंगाना', '040-26366457', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_helpline_108', 'Emergency Ambulance Service (108) — Telangana', 'आपातकालीन एम्बुलेंस सेवा (108) — तेलंगाना', 'helpline', 'TS', 'Telangana', 'तेलंगाना',
   NULL, 'Secunderabad', 'State-wide service, Telangana', 'राज्यव्यापी सेवा, तेलंगाना', NULL, '108', 18.11, 79.07,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_ts_helpline_104', 'Health Helpline (104) — Telangana', 'स्वास्थ्य हेल्पलाइन (104) — तेलंगाना', 'helpline', 'TS', 'Telangana', 'तेलंगाना',
   NULL, 'Secunderabad', 'State-wide service, Telangana', 'राज्यव्यापी सेवा, तेलंगाना', NULL, '104', 18.11, 79.07,
   '["AAROGYASRI_TS"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_hospital_king-george-s-medical-university-lucknow', 'King George’s Medical University, Lucknow', 'किंग जॉर्ज चिकित्सा विश्वविद्यालय, लखनऊ', 'hospital', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Lucknow', 'Lucknow', 'King George’s Medical University, Lucknow, Lucknow, Uttar Pradesh', 'किंग जॉर्ज चिकित्सा विश्वविद्यालय, लखनऊ, लखनऊ, उत्तर प्रदेश', '0522-49374295', '108', NULL, NULL,
   '["PMJAY","UJJWALA_UP","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"ujjwala_destitution_proof","en":"Proof of destitution / widowhood (as applicable)","hi":"निर्धनता / विधवावस्था का प्रमाण (लागू होने पर)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_hospital_institute-of-medical-sciences-bhu-varanasi', 'Institute of Medical Sciences, BHU, Varanasi', 'चिकित्सा विज्ञान संस्थान, बीएचयू, वाराणसी', 'hospital', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Varanasi', 'Varanasi', 'Institute of Medical Sciences, BHU, Varanasi, Varanasi, Uttar Pradesh', 'चिकित्सा विज्ञान संस्थान, बीएचयू, वाराणसी, वाराणसी, उत्तर प्रदेश', '0522-11936382', '108', NULL, NULL,
   '["PMJAY","UJJWALA_UP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"ujjwala_destitution_proof","en":"Proof of destitution / widowhood (as applicable)","hi":"निर्धनता / विधवावस्था का प्रमाण (लागू होने पर)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_hospital_government-medical-college-agra', 'Government Medical College, Agra', 'सरकारी चिकित्सा महाविद्यालय, आगरा', 'hospital', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Agra', 'Agra', 'Government Medical College, Agra, Agra, Uttar Pradesh', 'सरकारी चिकित्सा महाविद्यालय, आगरा, आगरा, उत्तर प्रदेश', '0522-44348371', '108', NULL, NULL,
   '["PMJAY","UJJWALA_UP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"ujjwala_destitution_proof","en":"Proof of destitution / widowhood (as applicable)","hi":"निर्धनता / विधवावस्था का प्रमाण (लागू होने पर)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_hospital_moti-lal-nehru-medical-college-prayagraj', 'Moti Lal Nehru Medical College, Prayagraj', 'मोतीलाल नेहरू चिकित्सा महाविद्यालय, प्रयागराज', 'hospital', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Prayagraj', 'Prayagraj', 'Moti Lal Nehru Medical College, Prayagraj, Prayagraj, Uttar Pradesh', 'मोतीलाल नेहरू चिकित्सा महाविद्यालय, प्रयागराज, प्रयागराज, उत्तर प्रदेश', '0522-16887142', '108', NULL, NULL,
   '["PMJAY","UJJWALA_UP"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"ujjwala_destitution_proof","en":"Proof of destitution / widowhood (as applicable)","hi":"निर्धनता / विधवावस्था का प्रमाण (लागू होने पर)","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_jan_aushadhi_lucknow-0', 'Jan Aushadhi Kendra (PMBJK), King George’s Medical University, Lucknow', 'जन औषधि केंद्र (पीएमबीजेके), किंग जॉर्ज चिकित्सा विश्वविद्यालय, लखनऊ', 'jan_aushadhi', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Lucknow', 'Lucknow', 'Jan Aushadhi Kendra (PMBJK), King George’s Medical University, Lucknow, Lucknow, Uttar Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), किंग जॉर्ज चिकित्सा विश्वविद्यालय, लखनऊ, लखनऊ, उत्तर प्रदेश', '0522-20165298', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_jan_aushadhi_agra-1', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Agra', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, आगरा', 'jan_aushadhi', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Agra', 'Agra', 'Jan Aushadhi Kendra (PMBJK), Government Medical College, Agra, Agra, Uttar Pradesh', 'जन औषधि केंद्र (पीएमबीजेके), सरकारी चिकित्सा महाविद्यालय, आगरा, आगरा, उत्तर प्रदेश', '0522-53596577', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_blood_bank_institute-of-medical-sciences-bhu-varanasi', 'Government Blood Bank — Institute of Medical Sciences, BHU, Varanasi', 'सरकारी रक्त केंद्र — चिकित्सा विज्ञान संस्थान, बीएचयू, वाराणसी', 'blood_bank', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Varanasi', 'Varanasi', 'Government Blood Bank — Institute of Medical Sciences, BHU, Varanasi, Varanasi, Uttar Pradesh', 'सरकारी रक्त केंद्र — चिकित्सा विज्ञान संस्थान, बीएचयू, वाराणसी, वाराणसी, उत्तर प्रदेश', '0522-77929737', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_blood_bank_moti-lal-nehru-medical-college-prayagraj', 'Government Blood Bank — Moti Lal Nehru Medical College, Prayagraj', 'सरकारी रक्त केंद्र — मोतीलाल नेहरू चिकित्सा महाविद्यालय, प्रयागराज', 'blood_bank', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   'Prayagraj', 'Prayagraj', 'Government Blood Bank — Moti Lal Nehru Medical College, Prayagraj, Prayagraj, Uttar Pradesh', 'सरकारी रक्त केंद्र — मोतीलाल नेहरू चिकित्सा महाविद्यालय, प्रयागराज, प्रयागराज, उत्तर प्रदेश', '0522-32371047', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_helpline_108', 'Emergency Ambulance Service (108) — Uttar Pradesh', 'आपातकालीन एम्बुलेंस सेवा (108) — उत्तर प्रदेश', 'helpline', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   NULL, 'Lucknow', 'State-wide service, Uttar Pradesh', 'राज्यव्यापी सेवा, उत्तर प्रदेश', NULL, '108', 26.85, 80.95,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_up_helpline_104', 'Health Helpline (104) — Uttar Pradesh', 'स्वास्थ्य हेल्पलाइन (104) — उत्तर प्रदेश', 'helpline', 'UP', 'Uttar Pradesh', 'उत्तर प्रदेश',
   NULL, 'Lucknow', 'State-wide service, Uttar Pradesh', 'राज्यव्यापी सेवा, उत्तर प्रदेश', NULL, '104', 26.85, 80.95,
   '["UJJWALA_UP"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_hospital_sskm-hospital-kolkata', 'SSKM Hospital, Kolkata', 'एस. एस. के. एम. अस्पताल, कोलकाता', 'hospital', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Kolkata', 'Kolkata', 'SSKM Hospital, Kolkata, Kolkata, West Bengal', 'एस. एस. के. एम. अस्पताल, कोलकाता, कोलकाता, पश्चिम बंगाल', '033-77098950', '108', NULL, NULL,
   '["PMJAY","SWASTHYA_SATHI_WB","CGHS"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"swasthya_sathi_card","en":"Swasthya Sathi card","hi":"स्वास्थ्य साथी कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_hospital_medical-college-and-hospital-kolkata', 'Medical College & Hospital, Kolkata', 'चिकित्सा महाविद्यालय एवं अस्पताल, कोलकाता', 'hospital', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Kolkata', 'Kolkata', 'Medical College & Hospital, Kolkata, Kolkata, West Bengal', 'चिकित्सा महाविद्यालय एवं अस्पताल, कोलकाता, कोलकाता, पश्चिम बंगाल', '033-68419799', '108', NULL, NULL,
   '["PMJAY","SWASTHYA_SATHI_WB"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"swasthya_sathi_card","en":"Swasthya Sathi card","hi":"स्वास्थ्य साथी कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_hospital_nrs-medical-college-kolkata', 'NRS Medical College, Kolkata', 'एन. आर. एस. चिकित्सा महाविद्यालय, कोलकाता', 'hospital', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Kolkata', 'Kolkata', 'NRS Medical College, Kolkata, Kolkata, West Bengal', 'एन. आर. एस. चिकित्सा महाविद्यालय, कोलकाता, कोलकाता, पश्चिम बंगाल', '033-33115841', '108', NULL, NULL,
   '["PMJAY","SWASTHYA_SATHI_WB"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"swasthya_sathi_card","en":"Swasthya Sathi card","hi":"स्वास्थ्य साथी कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_hospital_burdwan-medical-college-and-hospital-burdwan', 'Burdwan Medical College & Hospital, Burdwan', 'बर्द्धमान चिकित्सा महाविद्यालय एवं अस्पताल, बर्द्धमान', 'hospital', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Purba Bardhaman', 'Burdwan', 'Burdwan Medical College & Hospital, Burdwan, Burdwan, West Bengal', 'बर्द्धमान चिकित्सा महाविद्यालय एवं अस्पताल, बर्द्धमान, बर्द्धमान, पश्चिम बंगाल', '033-88580491', '108', NULL, NULL,
   '["PMJAY","SWASTHYA_SATHI_WB"]', '[{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"ration_card","en":"Ration card / family identity card","hi":"राशन कार्ड / पारिवारिक पहचान पत्र","required":true},{"id":"pmjay_family_id","en":"PM-JAY family ID / SECC list reference","hi":"पीएम-जेएवाई पारिवारिक आईडी / सेच्छ-सूची संदर्भ","required":true},{"id":"income_certificate","en":"Income / BPL certificate (if requested)","hi":"आय / बीपीएल प्रमाणपत्र (यदि माँगा जाए)","required":false},{"id":"mobile_number","en":"Mobile number linked with Aadhaar","hi":"आधार से जुड़ा मोबाइल नंबर","required":false},{"id":"swasthya_sathi_card","en":"Swasthya Sathi card","hi":"स्वास्थ्य साथी कार्ड","required":true}]', 1, 1, 'https://pmjay.gov.in', 'https://pmjay.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_hospital_esic-medical-college-and-hospital-joka', 'ESIC Medical College & Hospital, Joka', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, जोका', 'hospital', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'South 24 Parganas', 'Kolkata', 'ESIC Medical College & Hospital, Joka, Kolkata, West Bengal', 'कर्मचारी राज्य बीमा चिकित्सा महाविद्यालय एवं अस्पताल, जोका, कोलकाता, पश्चिम बंगाल', '033-37407370', '108', NULL, NULL,
   '["ESIC"]', '[{"id":"pehchan_ip_card","en":"Pehchan card / Insured Person (IP) number","hi":"पहचान कार्ड / बीमित व्यक्ति (आईपी) संख्या","required":true},{"id":"esic_referral","en":"Referral form from ESIC dispensary","hi":"ईएसआईसी औषधालय का रेफरल फॉर्म","required":true},{"id":"aadhaar","en":"Aadhaar card of the beneficiary","hi":"लाभार्थी का आधार कार्ड","required":true},{"id":"prescription_reports","en":"Prescription and investigation reports","hi":"पर्चा एवं जाँच रिपोर्ट","required":true}]', 1, 1, 'https://www.esic.nic.in', 'https://www.esic.nic.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_jan_aushadhi_kolkata-0', 'Jan Aushadhi Kendra (PMBJK), SSKM Hospital, Kolkata', 'जन औषधि केंद्र (पीएमबीजेके), एस. एस. के. एम. अस्पताल, कोलकाता', 'jan_aushadhi', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Kolkata', 'Kolkata', 'Jan Aushadhi Kendra (PMBJK), SSKM Hospital, Kolkata, Kolkata, West Bengal', 'जन औषधि केंद्र (पीएमबीजेके), एस. एस. के. एम. अस्पताल, कोलकाता, कोलकाता, पश्चिम बंगाल', '033-82310931', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_jan_aushadhi_kolkata-1', 'Jan Aushadhi Kendra (PMBJK), NRS Medical College, Kolkata', 'जन औषधि केंद्र (पीएमबीजेके), एन. आर. एस. चिकित्सा महाविद्यालय, कोलकाता', 'jan_aushadhi', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Kolkata', 'Kolkata', 'Jan Aushadhi Kendra (PMBJK), NRS Medical College, Kolkata, Kolkata, West Bengal', 'जन औषधि केंद्र (पीएमबीजेके), एन. आर. एस. चिकित्सा महाविद्यालय, कोलकाता, कोलकाता, पश्चिम बंगाल', '033-62547699', NULL, NULL, NULL,
   '[]', '[{"id":"doctor_prescription","en":"Doctor''s prescription (required for scheduled medicines)","hi":"डॉक्टर का पर्चा (नियंत्रित औषधियों हेतु आवश्यक)","required":false}]', 0, 0, 'https://janaushadhi.gov.in', 'https://janaushadhi.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_blood_bank_medical-college-and-hospital-kolkata', 'Government Blood Bank — Medical College & Hospital, Kolkata', 'सरकारी रक्त केंद्र — चिकित्सा महाविद्यालय एवं अस्पताल, कोलकाता', 'blood_bank', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Kolkata', 'Kolkata', 'Government Blood Bank — Medical College & Hospital, Kolkata, Kolkata, West Bengal', 'सरकारी रक्त केंद्र — चिकित्सा महाविद्यालय एवं अस्पताल, कोलकाता, कोलकाता, पश्चिम बंगाल', '033-56517670', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_blood_bank_burdwan-medical-college-and-hospital-burdwan', 'Government Blood Bank — Burdwan Medical College & Hospital, Burdwan', 'सरकारी रक्त केंद्र — बर्द्धमान चिकित्सा महाविद्यालय एवं अस्पताल, बर्द्धमान', 'blood_bank', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   'Purba Bardhaman', 'Burdwan', 'Government Blood Bank — Burdwan Medical College & Hospital, Burdwan, Burdwan, West Bengal', 'सरकारी रक्त केंद्र — बर्द्धमान चिकित्सा महाविद्यालय एवं अस्पताल, बर्द्धमान, बर्द्धमान, पश्चिम बंगाल', '033-25168996', NULL, NULL, NULL,
   '[]', '[{"id":"donor_photo_id","en":"Donor''s photo ID proof","hi":"दाता का फोटो पहचान पत्र","required":true},{"id":"blood_requisition_slip","en":"Blood requisition slip from the hospital","hi":"अस्पताल से रक्त आवेदन पर्ची","required":true}]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_helpline_108', 'Emergency Ambulance Service (108) — West Bengal', 'आपातकालीन एम्बुलेंस सेवा (108) — पश्चिम बंगाल', 'helpline', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   NULL, 'Kolkata', 'State-wide service, West Bengal', 'राज्यव्यापी सेवा, पश्चिम बंगाल', NULL, '108', 23.51, 87.31,
   '[]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');
INSERT INTO facilities (
  id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude,
  scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
) VALUES ('fac_wb_helpline_104', 'Health Helpline (104) — West Bengal', 'स्वास्थ्य हेल्पलाइन (104) — पश्चिम बंगाल', 'helpline', 'WB', 'West Bengal', 'पश्चिम बंगाल',
   NULL, 'Kolkata', 'State-wide service, West Bengal', 'राज्यव्यापी सेवा, पश्चिम बंगाल', NULL, '104', 23.51, 87.31,
   '["SWASTHYA_SATHI_WB"]', '[]', 1, 0, 'https://main.mohfw.gov.in', 'https://main.mohfw.gov.in');

COMMIT;
