// Application Data
const appData = {
  languages: [
    {code: "en", name: "English", nativeName: "English", flag: "🇬🇧"},
    {code: "hi", name: "Hindi", nativeName: "हिंदी", flag: "🇮🇳"},
    {code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳"},
    {code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳"},
    {code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇮🇳"},
    {code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳"},
    {code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳"},
    {code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", flag: "🇮🇳"},
    {code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", flag: "🇮🇳"},
    {code: "ml", name: "Malayalam", nativeName: "മലയാളം", flag: "🇮🇳"}
  ],
  
  translations: {
    en: {
      appTitle: "HealthBot AI",
      welcomeMessage: "Hello! I'm your AI Health Assistant. How can I help you today?",
      symptomChecker: "Symptom Checker",
      vaccinationSchedule: "Vaccination Schedule", 
      preventiveCare: "Preventive Care Tips",
      emergencyContacts: "Emergency Contacts",
      healthAlerts: "Health Alerts",
      typePlaceholder: "Type your health question...",
      online: "Online",
      connected: "Connected to Government Database",
      send: "Send"
    },
    hi: {
      appTitle: "हेल्थबॉट AI",
      welcomeMessage: "नमस्ते! मैं आपका AI स्वास्थ्य सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
      symptomChecker: "लक्षण जांच",
      vaccinationSchedule: "टीकाकरण कार्यक्रम",
      preventiveCare: "निवारक देखभाल सुझाव",
      emergencyContacts: "आपातकालीन संपर्क",
      healthAlerts: "स्वास्थ्य अलर्ट",
      typePlaceholder: "अपना स्वास्थ्य प्रश्न लिखें...",
      online: "ऑनलाइन",
      connected: "सरकारी डेटाबेस से जुड़ा",
      send: "भेजें"
    },
    ta: {
      appTitle: "ஹெல்த்பாட் AI",
      welcomeMessage: "வணக்கம்! நான் உங்கள் AI சுகாதார உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
      symptomChecker: "அறிகுறி பரிசோதனை",
      vaccinationSchedule: "தடுப்பூசி அட்டவணை",
      preventiveCare: "தடுப்பு பராமரிப்பு குறிப்புகள்",
      emergencyContacts: "அவசர தொடர்புகள்",
      healthAlerts: "சுகாதார எச்சரிக்கைகள்",
      typePlaceholder: "உங்கள் சுகாதார கேள்வியை எழுதுங்கள்...",
      online: "ஆன்லைனில்",
      connected: "அரசு தரவுத்தளத்துடன் இணைக்கப்பட்டுள்ளது",
      send: "அனுப்பு"
    },
    te: {
      appTitle: "హెల్త్‌బాట్ AI",
      welcomeMessage: "నమస్కారం! నేను మీ AI ఆరోగ్య సహాయకుడిని. ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?",
      symptomChecker: "లక్షణాల పరీక్ష",
      vaccinationSchedule: "వ్యాక్సినేషన్ షెడ్యూల్",
      preventiveCare: "నివారణ సంరక్షణ చిట్కాలు",
      emergencyContacts: "అత్యవసర పరిచయాలు",
      healthAlerts: "ఆరోగ్య హెచ్చరికలు",
      typePlaceholder: "మీ ఆరోగ్య ప్రశ్నను టైప్ చేయండి...",
      online: "ఆన్‌లైన్",
      connected: "ప్రభుత్వ డేటాబేస్‌కు అనుసంధానించబడింది",
      send: "పంపు"
    },
    bn: {
      appTitle: "হেলথবট AI",
      welcomeMessage: "নমস্কার! আমি আপনার AI স্বাস্থ্য সহায়ক। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
      symptomChecker: "উপসর্গ পরীক্ষক",
      vaccinationSchedule: "টিকাদান সূচি",
      preventiveCare: "প্রতিরোধমূলক যত্নের টিপস",
      emergencyContacts: "জরুরি যোগাযোগ",
      healthAlerts: "স্বাস্থ্য সতর্কতা",
      typePlaceholder: "আপনার স্বাস্থ্য প্রশ্ন লিখুন...",
      online: "অনলাইন",
      connected: "সরকারি ডাটাবেসের সাথে সংযুক্ত",
      send: "পাঠান"
    },
    mr: {
      appTitle: "हेल्थबॉट AI",
      welcomeMessage: "नमस्कार! मी तुमचा AI आरोग्य सहाय्यक आहे. आज मी तुम्हाला कशी मदत करू शकतो?",
      symptomChecker: "लक्षण तपासणी",
      vaccinationSchedule: "लसीकरण वेळापत्रक",
      preventiveCare: "प्रतिबंधात्मक काळजी टिप्स",
      emergencyContacts: "आपत्कालीन संपर्क",
      healthAlerts: "आरोग्य सूचना",
      typePlaceholder: "तुमचा आरोग्य प्रश्न टाइप करा...",
      online: "ऑनलाइन",
      connected: "सरकारी डेटाबेसशी जोडलेले",
      send: "पाठवा"
    },
    gu: {
      appTitle: "હેલ્થબોટ AI",
      welcomeMessage: "નમસ્તે! હું તમારો AI આરોગ્ય સહાયક છું. આજે હું તમારી કેવી રીતે મદદ કરી શકું?",
      symptomChecker: "લક્ષણ તપાસક",
      vaccinationSchedule: "રસીકરણ અનુસૂચી",
      preventiveCare: "નિવારક સંભાળ ટિપ્સ",
      emergencyContacts: "કટોકટી સંપર્કો",
      healthAlerts: "આરોગ્ય ચેતવણીઓ",
      typePlaceholder: "તમારો આરોગ્ય પ્રશ્ન લખો...",
      online: "ઓનલાઇન",
      connected: "સરકારી ડેટાબેસ સાથે જોડાયેલ",
      send: "મોકલો"
    },
    pa: {
      appTitle: "ਹੈਲਥਬੋਟ AI",
      welcomeMessage: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ AI ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
      symptomChecker: "ਲੱਛਣ ਜਾਂਚਕਰਤਾ",
      vaccinationSchedule: "ਟੀਕਾਕਰਣ ਸਮਾਂ-ਸਾਰਣੀ",
      preventiveCare: "ਰੋਕਥਾਮ ਦੇਖਭਾਲ ਸੁਝਾਅ",
      emergencyContacts: "ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ",
      healthAlerts: "ਸਿਹਤ ਚੇਤਾਵਨੀਆਂ",
      typePlaceholder: "ਆਪਣਾ ਸਿਹਤ ਸਵਾਲ ਲਿਖੋ...",
      online: "ਔਨਲਾਈਨ",
      connected: "ਸਰਕਾਰੀ ਡੇਟਾਬੇਸ ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ",
      send: "ਭੇਜੋ"
    },
    kn: {
      appTitle: "ಹೆಲ್ತ್‌ಬಾಟ್ AI",
      welcomeMessage: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಆರೋಗ್ಯ ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      symptomChecker: "ರೋಗಲಕ್ಷಣ ಪರೀಕ್ಷಕ",
      vaccinationSchedule: "ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿ",
      preventiveCare: "ತಡೆಗಟ್ಟುವ ಆರೈಕೆ ಸಲಹೆಗಳು",
      emergencyContacts: "ತುರ್ತು ಸಂಪರ್ಕಗಳು",
      healthAlerts: "ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆಗಳು",
      typePlaceholder: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ...",
      online: "ಆನ್‌ಲೈನ್",
      connected: "ಸರ್ಕಾರಿ ಡೇಟಾಬೇಸ್‌ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ",
      send: "ಕಳುಹಿಸಿ"
    },
    ml: {
      appTitle: "ഹെൽത്ത്ബോട്ട് AI",
      welcomeMessage: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ AI ആരോഗ്യ സഹായകനാണ്. ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കാം?",
      symptomChecker: "ലക്ഷണ പരിശോധന",
      vaccinationSchedule: "വാക്സിനേഷൻ ഷെഡ്യൂൾ",
      preventiveCare: "പ്രതിരോധ പരിചരണ നുറുങ്ങുകൾ",
      emergencyContacts: "അടിയന്തര കോൺടാക്റ്റുകൾ",
      healthAlerts: "ആരോഗ്യ മുന്നറിയിപ്പുകൾ",
      typePlaceholder: "നിങ്ങളുടെ ആരോഗ്യ ചോദ്യം ടൈപ്പ് ചെയ്യുക...",
      online: "ഓൺലൈൻ",
      connected: "സർക്കാർ ഡാറ്റാബേസുമായി ബന്ധിപ്പിച്ചിരിക്കുന്നു",
      send: "അയയ്ക്കുക"
    }
  },

  healthResponses: {
    en: {
      symptom: [
        "I can help you understand your symptoms. Please describe what you're experiencing.",
        "Based on your symptoms, I recommend consulting a doctor. Would you like me to help you find nearby healthcare facilities?",
        "For fever and cough, please rest, drink plenty of fluids, and monitor your temperature. If symptoms persist for more than 3 days, consult a doctor.",
        "These symptoms could indicate various conditions. Please consult a healthcare professional for proper diagnosis."
      ],
      vaccination: [
        "Let me help you with vaccination information. What's your age group?",
        "Based on current government guidelines, here are the recommended vaccinations for adults: COVID-19 booster, Annual flu vaccine, Tetanus every 10 years.",
        "For children, ensure they receive: BCG, DPT, Polio, MMR, and Hepatitis B vaccines as per schedule.",
        "Your next vaccination reminder will be sent when due. Visit your nearest health center for free government vaccines."
      ],
      preventive: [
        "Here are some important preventive care tips for staying healthy:",
        "• Wash hands frequently with soap\n• Eat balanced diet with fruits and vegetables\n• Exercise regularly for 30 minutes\n• Get adequate sleep (7-8 hours)\n• Avoid tobacco and limit alcohol",
        "Regular health check-ups are important even when feeling well. Get annual screenings for blood pressure, diabetes, and cholesterol.",
        "Maintain good hygiene, stay hydrated, and avoid close contact with sick people to prevent infections."
      ],
      emergency: [
        "Emergency Contacts:\n🚨 National Emergency: 112\n🏥 Medical Emergency: 102\n👮 Police: 100\n🚒 Fire: 101",
        "For immediate medical emergency, call 102 or visit the nearest hospital. Do not delay in case of chest pain, difficulty breathing, or severe injuries.",
        "Your nearest government hospital: District Hospital - 5 km away. Primary Health Center - 2 km away.",
        "Keep these numbers saved: Ambulance: 108, Women Helpline: 1091, Child Helpline: 1098"
      ],
      alerts: [
        "⚠️ Health Alert: Seasonal flu cases increasing in your area. Please take necessary precautions.",
        "📢 Vaccination drive starting tomorrow at the local health center. Get your free vaccines!",
        "🦠 Dengue cases reported in nearby areas. Remove stagnant water sources and use mosquito nets.",
        "💧 Water quality alert: Boil water before drinking due to contamination reports in the area."
      ]
    },
    hi: {
      symptom: [
        "मैं आपके लक्षणों को समझने में आपकी मदद कर सकता हूं। कृपया बताएं कि आप क्या अनुभव कर रहे हैं।",
        "आपके लक्षणों के आधार पर, मैं डॉक्टर से सलाह लेने की सिफारिश करता हूं। क्या आप चाहते हैं कि मैं पास की स्वास्थ्य सुविधाएं खोजने में आपकी मदद करूं?",
        "बुखार और खांसी के लिए, कृपया आराम करें, भरपूर तरल पदार्थ पिएं, और अपने तापमान की निगरानी करें।",
        "यदि लक्षण 3 दिन से अधिक समय तक बने रहें तो डॉक्टर से सलाह लें।"
      ],
      vaccination: [
        "टीकाकरण जानकारी के लिए मैं आपकी मदद करता हूं। आपकी उम्र क्या है?",
        "वर्तमान सरकारी दिशानिर्देशों के अनुसार, वयस्कों के लिए अनुशंसित टीके: COVID-19 बूस्टर, वार्षिक फ्लू वैक्सीन।",
        "बच्चों के लिए सुनिश्चित करें: BCG, DPT, पोलियो, MMR, और हेपेटाइटिस B टीके।",
        "निःशुल्क सरकारी टीकों के लिए निकटतम स्वास्थ्य केंद्र जाएं।"
      ],
      preventive: [
        "स्वस्थ रहने के लिए कुछ महत्वपूर्ण निवारक देखभाल सुझाव:",
        "• साबुन से बार-बार हाथ धोएं\n• फल और सब्जियों के साथ संतुलित आहार लें\n• नियमित व्यायाम करें\n• पर्याप्त नींद लें",
        "स्वस्थ महसूस करते समय भी नियमित स्वास्थ्य जांच महत्वपूर्ण है।",
        "अच्छी स्वच्छता बनाए रखें, हाइड्रेटेड रहें।"
      ],
      emergency: [
        "आपातकालीन संपर्क:\n🚨 राष्ट्रीय आपातकाल: 112\n🏥 चिकित्सा आपातकाल: 102\n👮 पुलिस: 100\n🚒 अग्निशमन: 101",
        "तत्काल चिकित्सा आपातकाल के लिए, 102 पर कॉल करें या निकटतम अस्पताल जाएं।",
        "आपका निकटतम सरकारी अस्पताल: जिला अस्पताल - 5 किमी दूर।",
        "ये नंबर सेव रखें: एम्बुलेंस: 108, महिला हेल्पलाइन: 1091"
      ],
      alerts: [
        "⚠️ स्वास्थ्य अलर्ट: आपके क्षेत्र में मौसमी फ्लू के मामले बढ़ रहे हैं।",
        "📢 कल स्थानीय स्वास्थ्य केंद्र में टीकाकरण अभियान शुरू हो रहा है।",
        "🦠 आसपास के क्षेत्रों में डेंगू के मामले रिपोर्ट किए गए हैं।",
        "💧 पानी की गुणवत्ता अलर्ट: दूषण की रिपोर्ट के कारण पानी उबालकर पिएं।"
      ]
    }
  }
};

// Global state
let currentLanguage = 'en';
let messageCounter = 0;

// DOM Elements
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const typingIndicator = document.getElementById('typingIndicator');
const languageModal = document.getElementById('languageModal');
const healthAlert = document.getElementById('healthAlert');
const alertText = document.getElementById('alertText');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Set initial language
  updateLanguage(currentLanguage);
  
  // Add welcome message
  addBotMessage(getCurrentTranslation('welcomeMessage'));
  
  // Schedule periodic health alerts
  scheduleHealthAlerts();
  
  // Focus on input
  messageInput.focus();
}

function getCurrentTranslation(key) {
  const fallback = appData.translations.en[key] || key;
  return appData.translations[currentLanguage]?.[key] || fallback;
}

function updateLanguage(langCode) {
  currentLanguage = langCode;
  
  // Update all translatable elements
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    const translation = getCurrentTranslation(key);
    if (element.tagName === 'BUTTON' && element.querySelector('.action-text')) {
      element.querySelector('.action-text').textContent = translation;
    } else {
      element.textContent = translation;
    }
  });
  
  // Update placeholder
  const placeholderElement = document.querySelector('[data-translate-placeholder]');
  if (placeholderElement) {
    const key = placeholderElement.getAttribute('data-translate-placeholder');
    placeholderElement.placeholder = getCurrentTranslation(key);
  }
  
  // Update language flag in header
  const currentFlag = appData.languages.find(lang => lang.code === langCode)?.flag || '🇬🇧';
  document.querySelector('.current-language-flag').textContent = currentFlag;
}

function changeLanguage(langCode) {
  updateLanguage(langCode);
  closeLanguageModal();
  
  // Add language change confirmation
  const langName = appData.languages.find(lang => lang.code === langCode)?.name || 'English';
  addBotMessage(`Language changed to ${langName}. How can I help you today?`);
}

function openLanguageModal() {
  languageModal.classList.remove('hidden');
}

function closeLanguageModal() {
  languageModal.classList.add('hidden');
}

function addMessage(content, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
  
  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.innerHTML = isUser ? '👤' : '🤖';
  
  const messageContent = document.createElement('div');
  messageContent.className = 'message-content';
  
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = content;
  // Ensure dark text for dynamically created messages
  bubble.style.color = '#000000';
  bubble.style.fontWeight = '500';
  
  const time = document.createElement('div');
  time.className = 'message-time';
  time.textContent = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
  // Ensure dark text for time stamps
  time.style.color = '#000000';
  time.style.fontWeight = '600';
  
  messageContent.appendChild(bubble);
  messageContent.appendChild(time);
  messageDiv.appendChild(avatar);
  messageDiv.appendChild(messageContent);
  
  messagesContainer.appendChild(messageDiv);
  scrollToBottom();
}

function addBotMessage(content) {
  addMessage(content, false);
}

function addUserMessage(content) {
  addMessage(content, true);
}

function scrollToBottom() {
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
  typingIndicator.classList.remove('hidden');
  scrollToBottom();
}

function hideTypingIndicator() {
  typingIndicator.classList.add('hidden');
}

function sendMessage() {
  const message = messageInput.value.trim();
  if (!message) return;
  
  addUserMessage(message);
  messageInput.value = '';
  
  // Simulate bot response
  showTypingIndicator();
  setTimeout(() => {
    hideTypingIndicator();
    generateBotResponse(message);
  }, 1500 + Math.random() * 1000);
}

function sendQuickAction(action) {
  const actionText = getCurrentTranslation(action === 'symptom' ? 'symptomChecker' : 
                                        action === 'vaccination' ? 'vaccinationSchedule' :
                                        action === 'preventive' ? 'preventiveCare' :
                                        action === 'emergency' ? 'emergencyContacts' : 'healthAlerts');
  
  addUserMessage(actionText);
  
  showTypingIndicator();
  setTimeout(() => {
    hideTypingIndicator();
    generateQuickActionResponse(action);
  }, 1000);
}

function generateBotResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase();
  let response = "I understand your concern. Let me help you with that.";
  
  // Simple keyword-based responses
  if (lowerMessage.includes('fever') || lowerMessage.includes('temperature') || lowerMessage.includes('बुखार')) {
    response = getHealthResponse('symptom', 2);
  } else if (lowerMessage.includes('cough') || lowerMessage.includes('cold') || lowerMessage.includes('खांसी')) {
    response = getHealthResponse('symptom', 2);
  } else if (lowerMessage.includes('vaccine') || lowerMessage.includes('vaccination') || lowerMessage.includes('टीका')) {
    response = getHealthResponse('vaccination', 1);
  } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent') || lowerMessage.includes('आपातकाल')) {
    response = getHealthResponse('emergency', 0);
  } else if (lowerMessage.includes('prevent') || lowerMessage.includes('tips') || lowerMessage.includes('सुझाव')) {
    response = getHealthResponse('preventive', 1);
  } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('नमस्ते')) {
    response = getCurrentTranslation('welcomeMessage');
  } else {
    // General health advice
    response = "Thank you for your question. For specific health concerns, I recommend consulting with a qualified healthcare professional. Is there anything specific I can help you with regarding preventive care, vaccinations, or general health information?";
  }
  
  addBotMessage(response);
}

function generateQuickActionResponse(action) {
  const response = getHealthResponse(action, Math.floor(Math.random() * 3));
  addBotMessage(response);
}

function getHealthResponse(category, index) {
  const responses = appData.healthResponses[currentLanguage]?.[category] || 
                   appData.healthResponses.en[category];
  return responses[index] || responses[0];
}

function handleKeyPress(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    sendMessage();
  }
}

function scheduleHealthAlerts() {
  // Show random health alerts every 30-60 seconds (for demo purposes)
  const showAlert = () => {
    const alerts = appData.healthResponses[currentLanguage]?.alerts || 
                  appData.healthResponses.en.alerts;
    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    
    alertText.textContent = randomAlert;
    // Ensure alert text is dark and visible
    alertText.style.color = '#000000';
    alertText.style.fontWeight = '600';
    healthAlert.classList.remove('hidden');
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
      if (!healthAlert.classList.contains('hidden')) {
        closeAlert();
      }
    }, 10000);
    
    // Schedule next alert
    setTimeout(showAlert, (30 + Math.random() * 30) * 1000);
  };
  
  // Start alerts after 15 seconds
  setTimeout(showAlert, 15000);
}

function closeAlert() {
  healthAlert.classList.add('hidden');
}

// Global functions for HTML onclick handlers
window.openLanguageModal = openLanguageModal;
window.closeLanguageModal = closeLanguageModal;
window.changeLanguage = changeLanguage;
window.sendMessage = sendMessage;
window.sendQuickAction = sendQuickAction;
window.handleKeyPress = handleKeyPress;
window.closeAlert = closeAlert;

// Add some sample conversation starters after initial load
setTimeout(() => {
  if (messagesContainer.children.length === 1) {
    addBotMessage("You can ask me about symptoms, vaccination schedules, preventive care tips, or emergency contacts. I'm here to help 24/7!");
  }
}, 5000);