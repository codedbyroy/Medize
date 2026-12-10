/**
 * EN / हिन्दी UI strings. The Hindi dictionary is typed against the English one,
 * so a missing key is a compile error instead of a silent English fallback.
 */
import type { FacilityType } from '../../shared/types';
import type { Lang } from '../lib/filters';

const en = {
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
  ask: 'Ask AI about eligibility',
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
  assistTitle: 'AI Eligibility & Document Helper',
  assistPlaceholder: 'Ask about eligibility or documents',
  assistLabel: 'Ask AI',
  askButton: 'Ask',
  askEmpty: 'Type a question first.',
  asking: 'Checking the catalogue…',
  askError: 'The AI service is unavailable right now. Please check the official portal.',
  answeredBy: (provider: string) => `Answered by ${provider}`,
  offlineGuidance: 'Catalogue-grounded guidance (no live AI provider)',
  languageLabel: 'Language',
  languageName: 'English',
  matched: (schemes: number, facilities: number) => `${schemes} schemes · ${facilities} facilities matched`,
  aiDisclaimer: 'AI output is advisory, not an official decision. Verify with the official scheme or provider.',
  disclaimer: 'Advice is informational; verify details with the official scheme/provider.',
  closeDetails: 'Close details',
  filtersLabel: 'Filters',
};

export type Dictionary = typeof en;

const hi: Dictionary = {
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
  ask: 'पात्रता के बारे में AI से पूछें',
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
  assistTitle: 'AI पात्रता एवं दस्तावेज़ सहायक',
  assistPlaceholder: 'पात्रता या दस्तावेज़ों के बारे में पूछें',
  assistLabel: 'AI से पूछें',
  askButton: 'पूछें',
  askEmpty: 'पहले कोई प्रश्न लिखें।',
  asking: 'कैटलॉग जाँचा जा रहा है…',
  askError: 'AI सेवा अभी उपलब्ध नहीं है। कृपया आधिकारिक पोर्टल देखें।',
  answeredBy: (provider: string) => `उत्तर: ${provider}`,
  offlineGuidance: 'कैटलॉग-आधारित मार्गदर्शन (लाइव AI उपलब्ध नहीं)',
  languageLabel: 'भाषा',
  languageName: 'हिन्दी',
  matched: (schemes: number, facilities: number) => `${schemes} योजनाएँ · ${facilities} केंद्र मेल खाए`,
  aiDisclaimer: 'AI उत्तर केवल सलाह है, आधिकारिक निर्णय नहीं। आधिकारिक योजना या प्रदाता से पुष्टि करें।',
  disclaimer: 'यह जानकारी केवल सूचना हेतु है; विवरण आधिकारिक योजना/प्रदाता से जाँचें।',
  closeDetails: 'विवरण बंद करें',
  filtersLabel: 'फ़िल्टर',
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
  hospital: { en: 'Empanelled hospitals', hi: 'सूचीबद्ध अस्पताल' },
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
