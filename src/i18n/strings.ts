/**
 * EN / हिन्दी UI strings. The Hindi dictionary is typed against the English one,
 * so a missing key is a compile error instead of a silent English fallback.
 */
import type { FacilityType } from '../../shared/types';
import type { Lang } from '../lib/filters';

const en = {
  popularStates: 'Popular states',
  providersNote: 'Optional online help: Your question is sent to an external service. Do not include personal details.',
  retryOffline: 'Retry using the catalogue',
  retry: 'Retry',
  copyWhatsApp: 'Copy for WhatsApp',
  printChecklist: 'Print checklist',
  checklistCleared: 'Cleared',
  undo: 'Undo',
  catalogueHeading: 'Find schemes & care',
  districtLink: 'Browse health facilities by district',
  ambulanceLabel: 'Ambulance',
  emergencyLabel: 'Emergency',
  adviceLabel: 'Health advice',
  pmjayLabel: 'PM-JAY',
  localOnlyHint: 'Checks the local verified catalogue without external AI.',
  tagline: 'Government health services, schemes and trusted care — in one place.',
  state: 'State / UT',
  all: 'All India',
  facility: 'Facility type',
  scheme: 'Scheme',
  stateSchemes: 'State Schemes',
  search: 'Search by name, city or service',
  clear: 'Clear filters',
  emergency: 'Emergency access',
  check: 'Checklist & Details',
  docs: 'Documents & eligibility checklist',
  ready: 'ready',
  noChecklist: 'No checklist is listed for this service. Confirm with the provider.',
  reset: 'Reset',
  close: 'Close',
  ask: 'Get catalogue guidance',
  portal: 'Official portal',
  address: 'Address',
  eligibility: 'Eligibility',
  coverage: 'Coverage',
  description: 'About',
  linkedSchemes: 'Linked schemes',
  noSchemeLink: 'No scheme link',
  cashless: 'Cashless admission',
  open24: 'Open 24×7',
  required: 'Required',
  optional: 'Optional',
  online: 'Live API',
  offline: 'Offline catalogue',
  checking: 'Connecting…',
  schemesHeading: 'Health schemes',
  facilitiesHeading: 'Facilities & services',
  levelState: 'State scheme',
  levelCentral: 'Health scheme',
  india: 'India',
  schemeRules: 'Healthcare services as per scheme rules.',
  confirmProvider: 'Confirm eligibility with the provider.',
  loading: 'Loading…',
  loadError: 'Could not load facilities. Please try again.',
  noResults: 'No matching facilities. Try clearing a filter.',
  showMore: 'Show more',
  showing: (shown: number, total: number) => `Showing ${shown} of ${total}`,
  assistTitle: 'Eligibility & Document Helper',
  assistPrivacy: 'Ask about schemes and documents. Leave out names, ID numbers and medical details.',
  assistOptIn: 'Allow optional external AI to answer this question (never send names, IDs or medical details).',
  checklistPrivacy: 'Checklist progress is saved in this browser. Reset it after use on a shared device.',
  assistPlaceholder: 'Ask about eligibility or documents',
  assistLabel: 'Question about eligibility or documents',
  askButton: 'Ask',
  askEmpty: 'Type a question first.',
  asking: 'Checking the catalogue…',
  askError: 'The helper is unavailable right now. Try again or check the official scheme portal.',
  answeredBy: (provider: string) => `Answered by ${provider}`,
  offlineGuidance: 'Catalogue guidance',
  languageLabel: 'Language',
  languageName: 'English',
  matched: (schemes: number, facilities: number) => `${schemes} schemes · ${facilities} facilities matched`,
  aiDisclaimer: 'Confirm eligibility and coverage with the official scheme or provider. For medical advice, consult a clinician.',
  disclaimer: 'Advice is informational; verify details with the official scheme/provider.',
  closeDetails: 'Close details',
  filtersLabel: 'Filters',
  languageGroup: 'Language',
  confirmTimings: 'Confirm timings via the helpline / official portal',
  callNow: 'Call now',
  directions: 'Directions',
  unverifiedPhone: 'No verified phone number is listed for this facility.',
  helplineCall: (number: string) => `Call ${number}`,
  moreFilters: 'More filters',
  fewerFilters: 'Fewer filters',
  askMore: 'More AI help',
};

export type Dictionary = typeof en;

const hi: Dictionary = {
  popularStates: 'लोकप्रिय राज्य',
  providersNote: 'वैकल्पिक ऑनलाइन सहायता: आपका सवाल बाहरी सेवा को भेजा जाएगा। निजी जानकारी न लिखें।',
  retryOffline: 'सूची से फिर प्रयास करें',
  retry: 'फिर प्रयास करें',
  copyWhatsApp: 'व्हाट्सऐप के लिए कॉपी करें',
  printChecklist: 'सूची प्रिंट करें',
  checklistCleared: 'सूची साफ़ हुई',
  undo: 'पूर्ववत करें',
  catalogueHeading: 'योजनाएँ और केंद्र खोजें',
  districtLink: 'ज़िलावार स्वास्थ्य केंद्र देखें',
  ambulanceLabel: 'एम्बुलेंस',
  emergencyLabel: 'आपातकाल',
  adviceLabel: 'स्वास्थ्य सलाह',
  pmjayLabel: 'पीएम-जेएवाई',
  localOnlyHint: 'बाहरी एआई के बिना स्थानीय सत्यापित सूची जाँचता है।',
  tagline: 'सरकारी स्वास्थ्य सेवाएँ, योजनाएँ और विश्वसनीय देखभाल — एक ही जगह।',
  state: 'राज्य / केंद्रशासित प्रदेश',
  all: 'पूरा भारत',
  facility: 'सेवा का प्रकार',
  scheme: 'योजना',
  stateSchemes: 'राज्य योजनाएँ',
  search: 'नाम, शहर या सेवा खोजें',
  clear: 'फ़िल्टर हटाएँ',
  emergency: 'आपातकालीन सहायता',
  check: 'दस्तावेज़ और विवरण',
  docs: 'दस्तावेज़ और पात्रता सूची',
  ready: 'तैयार',
  noChecklist: 'इस सेवा के लिए कोई सूची नहीं है। प्रदाता से पुष्टि करें।',
  reset: 'रीसेट',
  close: 'बंद करें',
  ask: 'कैटलॉग से मार्गदर्शन लें',
  portal: 'आधिकारिक पोर्टल',
  address: 'पता',
  eligibility: 'पात्रता',
  coverage: 'कवरेज',
  description: 'विवरण',
  linkedSchemes: 'जुड़ी योजनाएँ',
  noSchemeLink: 'कोई योजना लिंक नहीं',
  cashless: 'नकदी-रहित भर्ती',
  open24: '24×7 खुला',
  required: 'अनिवार्य',
  optional: 'वैकल्पिक',
  online: 'लाइव API',
  offline: 'ऑफ़लाइन सूची',
  checking: 'जुड़ रहा है…',
  schemesHeading: 'स्वास्थ्य योजनाएँ',
  facilitiesHeading: 'सेवाएँ एवं केंद्र',
  levelState: 'राज्य योजना',
  levelCentral: 'स्वास्थ्य योजना',
  india: 'भारत',
  schemeRules: 'स्वास्थ्य सेवाएँ योजना नियमों के अनुसार।',
  confirmProvider: 'पात्रता की पुष्टि प्रदाता से करें।',
  loading: 'लोड हो रहा है…',
  loadError: 'केंद्र लोड नहीं हो सके। कृपया फिर से प्रयास करें।',
  noResults: 'कोई मेल खाता केंद्र नहीं मिला। कोई फ़िल्टर हटाकर देखें।',
  showMore: 'और दिखाएँ',
  showing: (shown: number, total: number) => `${total} में से ${shown} दिखाए जा रहे हैं`,
  assistTitle: 'पात्रता एवं दस्तावेज़ सहायक',
  assistPrivacy: 'योजनाओं और दस्तावेज़ों के बारे में पूछें। नाम, पहचान संख्या और चिकित्सा संबंधी जानकारी न लिखें।',
  assistOptIn: 'वैकल्पिक बाहरी एआई को उत्तर देने दें (नाम, पहचान संख्या या चिकित्सा जानकारी कभी न भेजें)।',
  checklistPrivacy: 'चेकलिस्ट की प्रगति इस ब्राउज़र में सहेजी जाती है। साझा डिवाइस पर उपयोग के बाद इसे रीसेट करें।',
  assistPlaceholder: 'पात्रता या दस्तावेज़ों के बारे में पूछें',
  assistLabel: 'पात्रता या दस्तावेज़ों से जुड़ा प्रश्न',
  askButton: 'पूछें',
  askEmpty: 'पहले कोई प्रश्न लिखें।',
  asking: 'कैटलॉग जाँचा जा रहा है…',
  askError: 'सहायक अभी उपलब्ध नहीं है। फिर से कोशिश करें या योजना का आधिकारिक पोर्टल देखें।',
  answeredBy: (provider: string) => `उत्तर: ${provider}`,
  offlineGuidance: 'कैटलॉग से मार्गदर्शन',
  languageLabel: 'भाषा',
  languageName: 'हिन्दी',
  matched: (schemes: number, facilities: number) => `${schemes} योजनाएँ · ${facilities} केंद्र मेल खाए`,
  aiDisclaimer: 'पात्रता और कवरेज की पुष्टि आधिकारिक योजना या प्रदाता से करें। चिकित्सा सलाह के लिए डॉक्टर से संपर्क करें।',
  disclaimer: 'यह जानकारी केवल सूचना हेतु है; विवरण आधिकारिक योजना/प्रदाता से जाँचें।',
  closeDetails: 'विवरण बंद करें',
  filtersLabel: 'फ़िल्टर',
  languageGroup: 'भाषा',
  confirmTimings: 'समय की पुष्टि हेल्पलाइन / आधिकारिक पोर्टल से करें',
  callNow: 'अभी कॉल करें',
  directions: 'दिशा-निर्देश',
  unverifiedPhone: 'इस केंद्र का सत्यापित फ़ोन नंबर सूचीबद्ध नहीं है।',
  helplineCall: (number: string) => `${number} पर कॉल करें`,
  moreFilters: 'और फ़िल्टर',
  fewerFilters: 'कम फ़िल्टर',
  askMore: 'और AI सहायता',
};

export const ui: Record<Lang, Dictionary> = { en, hi };

/** Short pill labels (cards). */
const TYPE_SHORT: Record<FacilityType, Record<Lang, string>> = {
  hospital: { en: 'Hospital', hi: 'अस्पताल' },
  jan_aushadhi: { en: 'Jan Aushadhi', hi: 'जन औषधि' },
  blood_bank: { en: 'Blood bank', hi: 'रक्त बैंक' },
  helpline: { en: 'Helpline', hi: 'हेल्पलाइन' },
};

/** Full labels (filter chips). */
const TYPE_LONG: Record<FacilityType, Record<Lang, string>> = {
  hospital: { en: 'Empanelled hospital', hi: 'सूचीबद्ध अस्पताल' },
  jan_aushadhi: { en: 'Jan Aushadhi Kendras', hi: 'जन औषधि केंद्र' },
  blood_bank: { en: 'Blood banks', hi: 'रक्त बैंक' },
  helpline: { en: 'Emergency helplines', hi: 'आपातकालीन हेल्पलाइन' },
};

export function facilityTypeLabel(type: FacilityType, lang: Lang, style: 'short' | 'long' = 'short'): string {
  return (style === 'short' ? TYPE_SHORT : TYPE_LONG)[type][lang];
}

/** Human name for a provider id returned by /api/assist. */
export const PROVIDER_NAMES: Record<'groq' | 'gemini' | 'openrouter', string> = {
  groq: 'Groq',
  gemini: 'Gemini',
  openrouter: 'OpenRouter',
};

/**
 * Hindi display names for the seeded cities. Any city not in this table keeps
 * its official English spelling — the UI never transliterates on the fly, so a
 * name is either a real published Hindi name or untouched.
 */
const CITY_HI: Record<string, string> = {
  Agra: 'आगरा', Ahmedabad: 'अहमदाबाद', Ambala: 'अंबाला', Amritsar: 'अमृतसर', Anantnag: 'अनंतनाग',
  Bambolim: 'बम्बोलिम', Bengaluru: 'बेंगलुरु', Berhampur: 'ब्रह्मपुर', Bhubaneswar: 'भुवनेश्वर',
  Bikaner: 'बीकानेर', Bilaspur: 'बिलासपुर', Bhopal: 'भोपाल', Burdwan: 'बर्द्धमान', Burla: 'बुर्ला',
  Chandigarh: 'चंडीगढ़', Chennai: 'चेन्नई', Coimbatore: 'कोयंबटूर', Cuttack: 'कटक',
  Darbhanga: 'दरभंगा', Delhi: 'दिल्ली', Dharamshala: 'धर्मशाला', Dibrugarh: 'डिब्रूगढ़', Dumka: 'दुमका',
  Ernakulam: 'एर्नाकुलम', Guntur: 'गुंटूर', Guwahati: 'गुवाहाटी', Gwalior: 'ग्वालियर',
  Hazaribagh: 'हजारीबाग', Hubballi: 'हुब्बल्ली', Hyderabad: 'हैदराबाद', Indore: 'इंदौर',
  Itanagar: 'ईटानगर', Jabalpur: 'जबलपुर', Jagdalpur: 'जगदलपुर', Jaipur: 'जयपुर',
  Jamshedpur: 'जमशेदपुर', Jammu: 'जम्मू', Jodhpur: 'जोधपुर', Jorhat: 'जोरहाट', Kadapa: 'कडपा',
  Kalaburagi: 'कलबुर्गी', Karaikal: 'कराईकल', Kargil: 'कारगिल', Khanpur: 'खानपुर', Kochi: 'कोच्चि',
  Kolkata: 'कोलकाता', Kozhikode: 'कोझिकोड', Leh: 'लेह', Lucknow: 'लखनऊ', Ludhiana: 'लुधियाना',
  Madurai: 'मदुरै', Mandi: 'मंडी', Mapusa: 'मापुसा', Margao: 'मार्गांव', Mumbai: 'मुंबई',
  Mysuru: 'मैसूरु', Nagpur: 'नागपुर', Naharlagun: 'नहरलागुन', 'New Delhi': 'नई दिल्ली', Nuh: 'नूह',
  Pasighat: 'पासीघाट', Patiala: 'पटियाला', Patna: 'पटना', Prayagraj: 'प्रयागराज',
  Puducherry: 'पुडुचेरी', Pune: 'पुणे', Raipur: 'रायपुर', Rajkot: 'राजकोट',
  Rajnandgaon: 'राजनांदगांव', Ranchi: 'रांची', Rohtak: 'रोहतक', Secunderabad: 'सिकंदराबाद',
  Shimla: 'शिमला', Silchar: 'सिलचर', Srinagar: 'श्रीनगर', Surat: 'सूरत', Tanda: 'टांडा',
  Thiruvananthapuram: 'तिरुवनंतपुरम', Thrissur: 'त्रिशूर', Tirupati: 'तिरुपति', Udaipur: 'उदयपुर',
  Vadodara: 'वडोदरा', Varanasi: 'वाराणसी', Visakhapatnam: 'विशाखापट्टनम', Warangal: 'वारंगल',
  Ziro: 'ज़िरो',
};

/** Display name for a city in the visitor's language (English otherwise). */
export function cityLabel(city: string | null | undefined, lang: Lang): string {
  if (!city) return '';
  return lang === 'hi' ? CITY_HI[city] ?? city : city;
}

/**
 * True when a Hindi label still contains Latin letters — used by the QA leak
 * check (P2) and by tests so an untranslated city cannot slip through unnoticed.
 */
export function hasLatinScript(value: string): boolean {
  return /[A-Za-z]/.test(value);
}

export function schemeDisplayCode(code: string): string {
  const labels: Record<string, string> = { PMJAY: 'PM-JAY', AAROGYASRI_AP: 'Aarogyasri AP', SWASTHYA_SATHI_WB: 'Swasthya Sathi', ARK_KA: 'Arogya KA', MJPJAY_MH: 'MJPJAY MH', CMCHIS_TN: 'CMCHIS TN', KASP_KL: 'KASP KL', ATAL_AMRIT_AS: 'Atal Amrit AS', BHAMASHAH_RJ: 'RGHS / Chiranjeevi RJ' };
  return labels[code] ?? code.replace(/_/g, ' ');
}
