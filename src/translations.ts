export type Language = 'en' | 'te' | 'hi';

export interface Translation {
  home: string;
  symptomChecker: string;
  hospitals: string;
  emergency: string;
  profile: string;
  medicine: string;
  telemedicine: string;
  chat: string;
  sos: string;
  healthTips: string;
  voiceAssistant: string;
  symptoms: string;
  severity: string;
  advice: string;
  nearbyHospitals: string;
  waitTime: string;
  directions: string;
  contact: string;
  ambulanceSimulation: string;
  locationSharing: string;
  quickDial: string;
  healthProfile: string;
  medicalHistory: string;
  languageSelection: string;
  save: string;
  addMedicine: string;
  setTime: string;
  notifications: string;
  doctorList: string;
  appointment: string;
  videoCall: string;
  queuePrediction: string;
  qrId: string;
  dashboard: string;
  trends: string;
  alerts: string;
  severityGreen: string;
  severityYellow: string;
  severityRed: string;
  homeCare: string;
  doctorVisit: string;
  emergencyCare: string;
  analyze: string;
  placeholderSymptoms: string;
  analyzing: string;
  nextSteps: string;
  quickAccess: string;
  communityTrends: string;
  holdSos: string;
  callAmbulance: string;
  shareLocation: string;
  healthId: string;
  scanQr: string;
  age: string;
  gender: string;
  bp: string;
  diabetes: string;
  medicineName: string;
  typeQuery: string;
  aiThinking: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    home: "Home",
    symptomChecker: "Symptom Checker",
    hospitals: "Hospitals",
    emergency: "Emergency",
    profile: "Profile",
    medicine: "Medicine",
    telemedicine: "Telemedicine",
    chat: "AI Chat",
    sos: "SOS",
    healthTips: "Daily Health Tips",
    voiceAssistant: "Voice Assistant",
    symptoms: "Symptoms",
    severity: "Severity",
    advice: "Advice",
    nearbyHospitals: "Nearby Hospitals",
    waitTime: "Wait Time",
    directions: "Directions",
    contact: "Contact",
    ambulanceSimulation: "Ambulance Simulation",
    locationSharing: "Live Location",
    quickDial: "Quick Dial",
    healthProfile: "Health Profile",
    medicalHistory: "Medical History",
    languageSelection: "Language",
    save: "Save",
    addMedicine: "Add Medicine",
    setTime: "Set Time",
    notifications: "Notifications",
    doctorList: "Doctors",
    appointment: "Appointment",
    videoCall: "Video Call",
    queuePrediction: "Queue Prediction",
    qrId: "QR Health ID",
    dashboard: "Dashboard",
    trends: "Disease Trends",
    alerts: "Health Alerts",
    severityGreen: "Low Severity",
    severityYellow: "Moderate Severity",
    severityRed: "High Severity",
    homeCare: "Home Care Recommended",
    doctorVisit: "Doctor Visit Recommended",
    emergencyCare: "Immediate Emergency Care Required",
    analyze: "Analyze Symptoms",
    placeholderSymptoms: "Describe how you feel...",
    analyzing: "AI is analyzing...",
    nextSteps: "Next Steps",
    quickAccess: "Quick Access",
    communityTrends: "Community Health Trends",
    holdSos: "Hold for 3 seconds to trigger emergency response",
    callAmbulance: "Call 108 immediately",
    shareLocation: "Share with emergency contacts",
    healthId: "Health ID",
    scanQr: "Scan this code at hospitals for instant profile access",
    age: "Age",
    gender: "Gender",
    bp: "Blood Pressure",
    diabetes: "Diabetes",
    medicineName: "Medicine Name",
    typeQuery: "Type your health query...",
    aiThinking: "AI is thinking...",
  },
  te: {
    home: "హోమ్",
    symptomChecker: "లక్షణాల తనిఖీ",
    hospitals: "ఆసుపత్రులు",
    emergency: "అత్యవసర",
    profile: "ప్రొఫైల్",
    medicine: "మందులు",
    telemedicine: "టెలిమెడిసిన్",
    chat: "AI చాట్",
    sos: "SOS",
    healthTips: "రోజువారీ ఆరోగ్య చిట్కాలు",
    voiceAssistant: "వాయిస్ అసిస్టెంట్",
    symptoms: "లక్షణాలు",
    severity: "తీవ్రత",
    advice: "సలహా",
    nearbyHospitals: "సమీప ఆసుపత్రులు",
    waitTime: "వేచి ఉండే సమయం",
    directions: "దిశలు",
    contact: "సంప్రదించండి",
    ambulanceSimulation: "అంబులెన్స్ సిమ్యులేషన్",
    locationSharing: "లైవ్ లొకేషన్",
    quickDial: "క్విక్ డయల్",
    healthProfile: "ఆరోగ్య ప్రొఫైల్",
    medicalHistory: "వైద్య చరిత్ర",
    languageSelection: "భాష",
    save: "సేవ్",
    addMedicine: "మందును జోడించండి",
    setTime: "సమయాన్ని సెట్ చేయండి",
    notifications: "నోటిఫికేషన్లు",
    doctorList: "వైద్యులు",
    appointment: "అపాయింట్‌మెంట్",
    videoCall: "వీడియో కాల్",
    queuePrediction: "క్యూ అంచనా",
    qrId: "QR హెల్త్ ID",
    dashboard: "డ్యాష్‌బోర్డ్",
    trends: "వ్యాధి పోకడలు",
    alerts: "ఆరోగ్య హెచ్చరికలు",
    severityGreen: "తక్కువ తీవ్రత",
    severityYellow: "మధ్యస్థ తీవ్రత",
    severityRed: "అధిక తీవ్రత",
    homeCare: "హోమ్ కేర్ సిఫార్సు చేయబడింది",
    doctorVisit: "డాక్టర్ సందర్శన సిఫార్సు చేయబడింది",
    emergencyCare: "తక్షణ అత్యవసర సంరక్షణ అవసరం",
    analyze: "లక్షణాలను విశ్లేషించండి",
    placeholderSymptoms: "మీకు ఎలా అనిపిస్తుందో వివరించండి...",
    analyzing: "AI విశ్లేషిస్తోంది...",
    nextSteps: "తదుపరి దశలు",
    quickAccess: "త్వరిత యాక్సెస్",
    communityTrends: "కమ్యూనిటీ ఆరోగ్య పోకడలు",
    holdSos: "అత్యవసర ప్రతిస్పందనను ప్రారంభించడానికి 3 సెకన్ల పాటు పట్టుకోండి",
    callAmbulance: "వెంటనే 108కి కాల్ చేయండి",
    shareLocation: "అత్యవసర పరిచయాలతో భాగస్వామ్యం చేయండి",
    healthId: "హెల్త్ ID",
    scanQr: "తక్షణ ప్రొఫైల్ యాక్సెస్ కోసం ఆసుపత్రులలో ఈ కోడ్‌ను స్కాన్ చేయండి",
    age: "వయస్సు",
    gender: "లింగం",
    bp: "రక్తపోటు",
    diabetes: "మధుమేహం",
    medicineName: "మందు పేరు",
    typeQuery: "మీ ఆరోగ్య ప్రశ్నను టైప్ చేయండి...",
    aiThinking: "AI ఆలోచిస్తోంది...",
  },
  hi: {
    home: "होम",
    symptomChecker: "लक्षण जांच",
    hospitals: "अस्पताल",
    emergency: "आपातकालीन",
    profile: "प्रोफ़ाइल",
    medicine: "दवाएं",
    telemedicine: "टेलीमेडिसिन",
    chat: "AI चैट",
    sos: "SOS",
    healthTips: "दैनिक स्वास्थ्य सुझाव",
    voiceAssistant: "वॉयस असिस्टेंट",
    symptoms: "लक्षण",
    severity: "तीव्रता",
    advice: "सलाह",
    nearbyHospitals: "नजदीकी अस्पताल",
    waitTime: "प्रतीक्षा समय",
    directions: "दिशा-निर्देश",
    contact: "संपर्क",
    ambulanceSimulation: "एम्बुलेंस सिमुलेशन",
    locationSharing: "लाइव लोकेशन",
    quickDial: "क्विक डायल",
    healthProfile: "स्वास्थ्य प्रोफ़ाइल",
    medicalHistory: "चिकित्सा इतिहास",
    languageSelection: "भाषा",
    save: "सहेजें",
    addMedicine: "दवा जोड़ें",
    setTime: "समय निर्धारित करें",
    notifications: "सूचनाएं",
    doctorList: "डॉक्टर",
    appointment: "अपॉइंटमेंट",
    videoCall: "वीडियो कॉल",
    queuePrediction: "कतार भविष्यवाणी",
    qrId: "QR हेल्थ ID",
    dashboard: "डैशबोर्ड",
    trends: "रोग रुझान",
    alerts: "स्वास्थ्य अलर्ट",
    severityGreen: "कम तीव्रता",
    severityYellow: "मध्यम तीव्रता",
    severityRed: "उच्च तीव्रता",
    homeCare: "होम केयर की सिफारिश की जाती है",
    doctorVisit: "डॉक्टर के पास जाने की सलाह दी जाती है",
    emergencyCare: "तत्काल आपातकालीन देखभाल की आवश्यकता है",
    analyze: "लक्षणों का विश्लेषण करें",
    placeholderSymptoms: "बताएं कि आप कैसा महसूस कर रहे हैं...",
    analyzing: "AI विश्लेषण कर रहा है...",
    nextSteps: "अगले कदम",
    quickAccess: "त्वरित पहुँच",
    communityTrends: "सामुदायिक स्वास्थ्य रुझान",
    holdSos: "आपातकालीन प्रतिक्रिया शुरू करने के लिए 3 सेकंड तक दबाए रखें",
    callAmbulance: "तुरंत 108 पर कॉल करें",
    shareLocation: "आपातकालीन संपर्कों के साथ साझा करें",
    healthId: "हेल्थ ID",
    scanQr: "त्वरित प्रोफ़ाइल पहुँच के लिए अस्पतालों में इस कोड को स्कैन करें",
    age: "आयु",
    gender: "लिंग",
    bp: "रक्तचाप",
    diabetes: "मधुमेह",
    medicineName: "दवा का नाम",
    typeQuery: "अपनी स्वास्थ्य क्वेरी टाइप करें...",
    aiThinking: "AI सोच रहा है...",
  }
};
