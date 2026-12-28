
// ══════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════
let currentUser = 'citizen';
let currentDept = 'waste';
let geoTagged = false;
let attachedImages = [];
let geoCoords = null;
let assignTargetId = null;
let currentLang = 'en';

const catMap = {
  garbage:{label:'Garbage Dump',icon:'🗑️',dept:'waste'},
  water:{label:'Water Leakage',icon:'💧',dept:'water'},
  sewage:{label:'Sewage Overflow',icon:'🚽',dept:'water'},
  pollution:{label:'Air / Noise Pollution',icon:'🏭',dept:'pollution'},
  roads:{label:'Road Damage / Pothole',icon:'🛣️',dept:'roads'},
  electricity:{label:'Power Outage / Wiring',icon:'⚡',dept:'electricity'},
  streetlight:{label:'Broken Street Light',icon:'💡',dept:'electricity'},
  drainage:{label:'Drainage / Flooding',icon:'🌊',dept:'drainage'},
  trees:{label:'Fallen Tree / Encroachment',icon:'🌳',dept:'parks'},
  animals:{label:'Stray Animal / Pest',icon:'🐾',dept:'animals'},
  graffiti:{label:'Graffiti / Vandalism',icon:'🖌️',dept:'safety'},
  construction:{label:'Illegal Construction',icon:'🏗️',dept:'roads'},
  parks:{label:'Park / Public Space Damage',icon:'🛝',dept:'parks'},
  health:{label:'Public Health Hazard',icon:'🏥',dept:'health'},
  noise:{label:'Noise Nuisance',icon:'🔊',dept:'safety'},
  other:{label:'Other Issue',icon:'❓',dept:'waste'},
};
const deptLabels = {
  waste:'Waste Management',water:'Water & Sewage',roads:'Roads & Infrastructure',
  pollution:'Pollution Control',electricity:'Electricity & Power',parks:'Parks & Green Spaces',
  health:'Public Health',safety:'Public Safety',drainage:'Drainage & Flooding',animals:'Animal Control'
};
const SEED_COMPLAINTS = [
  {id:1,cat:'garbage',title:'Large garbage dump near market',desc:'Overflowing bins, health hazard, flies present.',loc:'Anna Nagar, Chennai',priority:'urgent',status:'pending',date:'2026-04-05',dept:'waste',images:0,name:'Ravi Kumar',ward:'Ward 5'},
  {id:2,cat:'water',title:'Water pipe burst on main road',desc:'Significant water loss, road flooding.',loc:'T.Nagar, Chennai',priority:'medium',status:'in-progress',date:'2026-04-06',dept:'water',images:0,name:'Priya S',ward:'Ward 12'},
  {id:3,cat:'sewage',title:'Sewage overflow in residential area',desc:'Sewage on streets, strong odour.',loc:'Adyar, Chennai',priority:'urgent',status:'resolved',date:'2026-04-04',dept:'water',images:0,name:'Mohan R',ward:'Ward 8'},
  {id:4,cat:'electricity',title:'Street light not working for 2 weeks',desc:'Entire stretch of Main St is dark.',loc:'RS Puram, Coimbatore',priority:'medium',status:'pending',date:'2026-04-06',dept:'electricity',images:0,name:'Lakshmi V',ward:'Ward 3'},
  {id:5,cat:'roads',title:'Deep pothole near school',desc:'Large pothole causing accidents.',loc:'Gandhipuram, Coimbatore',priority:'urgent',status:'in-progress',date:'2026-04-07',dept:'roads',images:0,name:'Anand M',ward:'Ward 7'},
  {id:6,cat:'drainage',title:'Drainage blocked, water logging',desc:'Heavy water logging after rain.',loc:'Peelamedu, Coimbatore',priority:'medium',status:'pending',date:'2026-04-07',dept:'drainage',images:0,name:'Kavitha N',ward:'Ward 14'},
];

// ══════════════════════════════════════════════
// PERSISTENCE — complaints, accounts and session survive a refresh.
// Wrapped in try/catch: if storage is unavailable (private browsing, etc.)
// the app still runs, it just resets to the seed data each load.
// ══════════════════════════════════════════════
function loadJSON(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
  catch (e) { return fallback; }
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
}

let complaints = loadJSON('enviryx_complaints', SEED_COMPLAINTS);
let nextId = complaints.length ? Math.max(...complaints.map(c => c.id)) + 1 : 1;
function saveComplaints() { saveJSON('enviryx_complaints', complaints); }

let accounts = loadJSON('enviryx_accounts', {});   // email -> {password, name, role, dept, empId}
function saveAccounts() { saveJSON('enviryx_accounts', accounts); }
let session = loadJSON('enviryx_session', null);   // {email, name, role, dept}

// ══════════════════════════════════════════════
// MULTILINGUAL CONTENT
// ══════════════════════════════════════════════
const langContent = {
  en:{
    voiceLang:'en-IN', flag:'🇮🇳', name:'English',
    steps:[
      {label:'YOUR NAME',question:'Hello! I am Enviryx Voice AI. What is your full name?',field:'name'},
      {label:'WARD NUMBER',question:'Thank you! What is your Ward Number?',field:'ward'},
      {label:'ISSUE TYPE',question:'What type of civic issue are you reporting? You can say it or tap a category below.',field:'cat'},
      {label:'DESCRIPTION',question:'Please describe the problem in detail. What do you see and how serious is it?',field:'desc'},
      {label:'YOUR ADDRESS',question:'Please tell me the address or location of the issue. I will pin it on the map.',field:'addr'},
      {label:'PHOTOS/VIDEOS',question:'Do you have any photos or videos of the issue? Tap to upload them now.',field:'photos'},
    ],
    summary:'Here is a summary of your complaint. Is everything correct? You can tap Edit to change any field.',
    confirmQ:'Shall I submit your complaint to the authority? Say Yes to confirm.',
    changeQ:'Which field would you like to change? Name, Ward, Issue, Description, or Address?',
    submitting:'Submitting your complaint to the authority. Please wait…',
    submitted:'Your complaint has been submitted successfully! The authority will respond within 24 hours.',
    statusSpeaking:'Speaking…',
    statusListening:'Listening… please speak clearly',
    statusReady:'Tap the microphone to speak',
    statusProcessing:'Processing your answer…',
    btnSpeak:'🎙️ Speak',
    btnStop:'⏹️ Stop',
    btnSkip:'Skip →',
    btnConfirm:'✅ Confirm & Submit',
    btnChange:'✏️ Make Changes',
    retry:'Didn\'t catch that. Please speak clearly or type below.',
    langDetected:'English detected',
    categories:{
      garbage:'Garbage Dump',water:'Water Leakage',sewage:'Sewage Overflow',
      pollution:'Air or Noise Pollution',roads:'Road Damage',electricity:'Power Outage',
      streetlight:'Street Light Problem',drainage:'Drainage or Flooding',trees:'Fallen Tree',
      animals:'Stray Animal',health:'Health Hazard',other:'Other Issue',
      noise:'Noise Nuisance',graffiti:'Vandalism',construction:'Illegal Construction',parks:'Park Damage'
    }
  },
  ta:{
    voiceLang:'ta-IN', flag:'🇮🇳', name:'தமிழ்',
    steps:[
      {label:'உங்கள் பெயர்',question:'வணக்கம்! நான் Enviryx குரல் AI. உங்கள் முழு பெயரை சொல்லுங்கள்.',field:'name'},
      {label:'வார்டு எண்',question:'நன்றி! உங்கள் வார்டு எண்ணை சொல்லுங்கள்.',field:'ward'},
      {label:'பிரச்சனை வகை',question:'நீங்கள் எந்த வகை பிரச்சனையை புகாரளிக்கிறீர்கள்? கீழே உள்ள வகையை தேர்வு செய்யுங்கள் அல்லது சொல்லுங்கள்.',field:'cat'},
      {label:'விவரம்',question:'பிரச்சனையை விரிவாக விவரியுங்கள். என்ன பார்க்கிறீர்கள்? எவ்வளவு தீவிரமானது?',field:'desc'},
      {label:'முகவரி',question:'பிரச்சனை உள்ள இடத்தின் முகவரியை தெளிவாக சொல்லுங்கள்.',field:'addr'},
      {label:'புகைப்படங்கள்',question:'பிரச்சனையின் புகைப்படங்கள் அல்லது வீடியோக்கள் உள்ளதா? இப்போது பதிவேற்றுங்கள்.',field:'photos'},
    ],
    summary:'உங்கள் புகாரின் சுருக்கம் இதோ. அனைத்தும் சரியாக உள்ளதா? தவறு இருந்தால் திருத்தலாம்.',
    confirmQ:'உங்கள் புகாரை அதிகாரிகளுக்கு அனுப்பட்டுமா? ஆம் என்று சொல்லுங்கள்.',
    changeQ:'எந்த தகவலை மாற்ற விரும்புகிறீர்கள்? பெயர், வார்டு, பிரச்சனை, விவரம் அல்லது முகவரி?',
    submitting:'உங்கள் புகாரை அதிகாரிகளுக்கு அனுப்புகிறோம்…',
    submitted:'புகார் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது! 24 மணி நேரத்தில் அதிகாரி பதிலளிப்பார்.',
    statusSpeaking:'பேசுகிறேன்…',
    statusListening:'கேட்கிறேன்… தெளிவாக பேசுங்கள்',
    statusReady:'பேச மைக்ரோஃபோனை தொடுங்கள்',
    statusProcessing:'பதில் செயலாக்கப்படுகிறது…',
    btnSpeak:'🎙️ பேசுங்கள்',
    btnStop:'⏹️ நிறுத்து',
    btnSkip:'தவிர் →',
    btnConfirm:'✅ உறுதிப்படுத்து',
    btnChange:'✏️ மாற்றங்கள் செய்',
    retry:'புரியவில்லை. தெளிவாக பேசுங்கள் அல்லது கீழே தட்டச்சு செய்யுங்கள்.',
    langDetected:'தமிழ் கண்டறியப்பட்டது',
    categories:{
      garbage:'குப்பை',water:'தண்ணீர் கசிவு',sewage:'சாக்கடை',
      pollution:'மாசுபாடு',roads:'சாலை சேதம்',electricity:'மின்சார பிரச்சனை',
      streetlight:'தெரு விளக்கு',drainage:'வடிகால் அடைப்பு',trees:'மரம் விழுந்தது',
      animals:'தெரு நாய்',health:'உடல்நல ஆபத்து',other:'வேறு பிரச்சனை',
      noise:'சத்தம்',graffiti:'சேதம்',construction:'கட்டிடம்',parks:'பூங்கா'
    }
  },
  hi:{
    voiceLang:'hi-IN', flag:'🇮🇳', name:'हिन्दी',
    steps:[
      {label:'आपका नाम',question:'नमस्ते! मैं Enviryx वॉइस AI हूँ। आपका पूरा नाम क्या है?',field:'name'},
      {label:'वार्ड नंबर',question:'धन्यवाद! कृपया अपना वार्ड नंबर बताएं।',field:'ward'},
      {label:'समस्या का प्रकार',question:'आप किस प्रकार की समस्या की शिकायत कर रहे हैं? नीचे से चुनें या बोलें।',field:'cat'},
      {label:'विवरण',question:'समस्या का विस्तृत विवरण दें। आप क्या देख रहे हैं? यह कितना गंभीर है?',field:'desc'},
      {label:'पता',question:'समस्या का स्थान या पता स्पष्ट रूप से बताएं।',field:'addr'},
      {label:'फ़ोटो/वीडियो',question:'क्या आपके पास समस्या की कोई फ़ोटो या वीडियो है? कृपया अभी अपलोड करें।',field:'photos'},
    ],
    summary:'आपकी शिकायत का सारांश यहाँ है। क्या सब कुछ सही है? गलत जानकारी को संपादित करें।',
    confirmQ:'क्या मैं आपकी शिकायत अधिकारी को भेजूँ? जमा करने के लिए हाँ कहें।',
    changeQ:'आप कौन सी जानकारी बदलना चाहते हैं? नाम, वार्ड, समस्या, विवरण या पता?',
    submitting:'आपकी शिकायत अधिकारी को भेजी जा रही है…',
    submitted:'शिकायत सफलतापूर्वक दर्ज हो गई! अधिकारी 24 घंटे में जवाब देंगे।',
    statusSpeaking:'बोल रहा हूँ…',
    statusListening:'सुन रहा हूँ… स्पष्ट बोलें',
    statusReady:'बोलने के लिए माइक दबाएं',
    statusProcessing:'आपका उत्तर प्रोसेस हो रहा है…',
    btnSpeak:'🎙️ बोलें',
    btnStop:'⏹️ रोकें',
    btnSkip:'छोड़ें →',
    btnConfirm:'✅ जमा करें',
    btnChange:'✏️ बदलाव करें',
    retry:'समझ नहीं आया। फिर से बोलें या नीचे टाइप करें।',
    langDetected:'हिंदी पहचानी गई',
    categories:{
      garbage:'कूड़ा',water:'पानी रिसाव',sewage:'सीवरेज',
      pollution:'प्रदूषण',roads:'सड़क क्षति',electricity:'बिजली समस्या',
      streetlight:'स्ट्रीट लाइट',drainage:'जल भराव',trees:'पेड़ गिरना',
      animals:'आवारा जानवर',health:'स्वास्थ्य खतरा',other:'अन्य समस्या',
      noise:'शोर',graffiti:'बर्बरता',construction:'अवैध निर्माण',parks:'पार्क'
    }
  },
  ml:{
    voiceLang:'ml-IN', flag:'🇮🇳', name:'മലയാളം',
    steps:[
      {label:'നിങ്ങളുടെ പേര്',question:'നമസ്കാരം! ഞാൻ Enviryx വോയ്‌സ് AI ആണ്. നിങ്ങളുടെ പൂർണ്ണ നാമം എന്താണ്?',field:'name'},
      {label:'വാർഡ് നമ്പർ',question:'നന്ദി! ദയവായി നിങ്ങളുടെ വാർഡ് നമ്പർ പറയൂ.',field:'ward'},
      {label:'പ്രശ്നത്തിന്റെ തരം',question:'നിങ്ങൾ ഏത് തരത്തിലുള്ള പ്രശ്നം റിപ്പോർട്ട് ചെയ്യുന്നു? ചുവടെ തിരഞ്ഞെടുക്കൂ അല്ലെങ്കിൽ പറയൂ.',field:'cat'},
      {label:'വിവരണം',question:'പ്രശ്നം വിശദമായി വിവരിക്കൂ. നിങ്ങൾ എന്ത് കാണുന്നു? ഇത് എത്ര ഗുരുതരമാണ്?',field:'desc'},
      {label:'വിലാസം',question:'പ്രശ്നം ഉള്ള സ്ഥലത്തിന്റെ വിലാസം വ്യക്തമായി പറയൂ.',field:'addr'},
      {label:'ഫോട്ടോ/വീഡിയോ',question:'പ്രശ്നത്തിന്റെ ഫോട്ടോകൾ അല്ലെങ്കിൽ വീഡിയോകൾ ഉണ്ടോ? ഇപ്പോൾ അപ്‌ലോഡ് ചെയ്യൂ.',field:'photos'},
    ],
    summary:'നിങ്ങളുടെ പരാതിയുടെ സംഗ്രഹം ഇതാ. എല്ലാം ശരിയാണോ? തിരുത്തങ്ങൾ വരുത്തൂ.',
    confirmQ:'ഞാൻ നിങ്ങളുടെ പരാതി അധികാരിക്ക് അയക്കട്ടേ? അതെ എന്ന് പറയൂ.',
    changeQ:'ഏത് വിവരം മാറ്റണം? പേര്, വാർഡ്, പ്രശ്നം, വിവരണം, അല്ലെങ്കിൽ വിലാസം?',
    submitting:'പരാതി അധികാരിക്ക് അയക്കുന്നു…',
    submitted:'പരാതി വിജയകരമായി സമർപ്പിച്ചു! 24 മണിക്കൂറിനുള്ളിൽ അധികാരി മറുപടി നൽകും.',
    statusSpeaking:'സംസാരിക്കുന്നു…',
    statusListening:'കേൾക്കുന്നു… വ്യക്തമായി സംസാരിക്കൂ',
    statusReady:'സംസാരിക്കാൻ മൈക്ക് അമർത്തൂ',
    statusProcessing:'ഉത്തരം പ്രോസസ്സ് ചെയ്യുന്നു…',
    btnSpeak:'🎙️ സംസാരിക്കൂ',
    btnStop:'⏹️ നിർത്തൂ',
    btnSkip:'ഒഴിവാക്കൂ →',
    btnConfirm:'✅ ഉറപ്പിക്കൂ',
    btnChange:'✏️ മാറ്റം വരുത്തൂ',
    retry:'മനസ്സിലായില്ല. വ്യക്തമായി സംസാരിക്കൂ അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യൂ.',
    langDetected:'മലയാളം കണ്ടെത്തി',
    categories:{
      garbage:'മാലിന്യം',water:'ജലചോർച്ച',sewage:'ഗട്ടർ ഒഴുകൽ',
      pollution:'മലിനീകരണം',roads:'റോഡ് കേട്',electricity:'വൈദ്യുതി',
      streetlight:'തെരുവ് വിളക്ക്',drainage:'ഡ്രെയിനേജ്',trees:'മരം വീഴൽ',
      animals:'തെരുവ് നായ',health:'ആരോഗ്യ അപകടം',other:'മറ്റ് പ്രശ്നം',
      noise:'ശബ്ദ മലിനീകരണം',graffiti:'അഴിമതി',construction:'നിർമ്മാണം',parks:'പൂങ്കാവനം'
    }
  },
  te:{
    voiceLang:'te-IN', flag:'🇮🇳', name:'తెలుగు',
    steps:[
      {label:'మీ పేరు',question:'నమస్కారం! నేను Enviryx వాయిస్ AI ని. మీ పూర్తి పేరు చెప్పండి.',field:'name'},
      {label:'వార్డు నంబర్',question:'ధన్యవాదాలు! మీ వార్డు నంబర్ చెప్పండి.',field:'ward'},
      {label:'సమస్య రకం',question:'మీరు ఏ రకమైన సమస్యను నివేదిస్తున్నారు? దిగువ నుండి ఎంచుకోండి లేదా చెప్పండి.',field:'cat'},
      {label:'వివరణ',question:'సమస్యను వివరంగా వివరించండి. మీరు ఏమి చూస్తున్నారు? ఇది ఎంత తీవ్రంగా ఉంది?',field:'desc'},
      {label:'చిరునామా',question:'సమస్య ఉన్న ప్రదేశం యొక్క చిరునామాను స్పష్టంగా చెప్పండి.',field:'addr'},
      {label:'ఫోటోలు/వీడియోలు',question:'సమస్య యొక్క ఫోటోలు లేదా వీడియోలు ఉన్నాయా? ఇప్పుడు అప్‌లోడ్ చేయండి.',field:'photos'},
    ],
    summary:'మీ ఫిర్యాదు సారాంశం ఇక్కడ ఉంది. అన్నీ సరిగ్గా ఉన్నాయా? తప్పు సమాచారాన్ని సవరించండి.',
    confirmQ:'నేను మీ ఫిర్యాదును అధికారికి పంపాలా? అవును అని చెప్పండి.',
    changeQ:'ఏ సమాచారాన్ని మార్చాలనుకుంటున్నారు? పేరు, వార్డు, సమస్య, వివరణ, లేదా చిరునామా?',
    submitting:'మీ ఫిర్యాదు అధికారికి పంపబడుతోంది…',
    submitted:'ఫిర్యాదు విజయవంతంగా నమోదైంది! అధికారి 24 గంటల్లో స్పందిస్తారు.',
    statusSpeaking:'మాట్లాడుతున్నారు…',
    statusListening:'వింటున్నారు… స్పష్టంగా మాట్లాడండి',
    statusReady:'మాట్లాడటానికి మైక్ నొక్కండి',
    statusProcessing:'మీ సమాధానం ప్రాసెస్ చేస్తోంది…',
    btnSpeak:'🎙️ మాట్లాడండి',
    btnStop:'⏹️ ఆపండి',
    btnSkip:'దాటవేయి →',
    btnConfirm:'✅ నిర్ధారించండి',
    btnChange:'✏️ మార్పులు చేయండి',
    retry:'వినబడలేదు. స్పష్టంగా మాట్లాడండి లేదా టైప్ చేయండి.',
    langDetected:'తెలుగు గుర్తించబడింది',
    categories:{
      garbage:'చెత్త',water:'నీటి లీకేజ్',sewage:'మురుగు',
      pollution:'కాలుష్యం',roads:'రోడ్డు నష్టం',electricity:'విద్యుత్ సమస్య',
      streetlight:'వీధి దీపం',drainage:'వరద',trees:'చెట్టు పడిపోయింది',
      animals:'వీధి జంతువులు',health:'ఆరోగ్య ప్రమాదం',other:'ఇతర సమస్య',
      noise:'శబ్ద కాలుష్యం',graffiti:'నాశనం',construction:'నిర్మాణం',parks:'పార్కు'
    }
  }
};

// ══════════════════════════════════════════════
// VOICE ASSISTANT STATE
// ══════════════════════════════════════════════
let va = {
  open: false,
  step: 0,
  data: {name:'',ward:'',cat:'',desc:'',addr:'',photos:0,coords:null},
  listening: false,
  speaking: false,
  recognition: null,
  get synth() { return window.speechSynthesis; },
  currentUtterance: null,
  editingField: null,
  editingByVoice: false,
  editingFieldByVoice: null,
  vaImages: [],
  convoLog: [],
  retryCount: 0,
  typeMode: false,
  finalTranscript: '',
  interimTranscript: ''
};

function setLang(code, btn) {
  currentLang = code;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showToast('🌐 Language set to ' + btn.textContent);
}

function getLangData(code) { return langContent[code || currentLang] || langContent.en; }

// ══════════════════════════════════════════════
// AUTO LANGUAGE DETECTION FROM SPEECH
// ══════════════════════════════════════════════
function detectLangFromText(text) {
  // Tamil characters range
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
  // Hindi/Devanagari
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  // Malayalam
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
  // Telugu
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
  return null;
}

function autoDetectAndSwitchLang(text) {
  const detected = detectLangFromText(text);
  if (detected && detected !== currentLang) {
    currentLang = detected;
    // Update button UI
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.remove('active');
      if ((detected === 'ta' && b.textContent === 'தமிழ்') ||
          (detected === 'hi' && b.textContent === 'हिन्दी') ||
          (detected === 'ml' && b.textContent === 'മലയാളം') ||
          (detected === 'te' && b.textContent === 'తెలుగు')) {
        b.classList.add('active');
      }
    });
    const ld = getLangData();
    updateLangBadge(ld.flag + ' ' + ld.langDetected);
    showToast('🌐 Auto-detected: ' + ld.name);
    return true;
  }
  return false;
}

function updateLangBadge(text) {
  const badge = document.getElementById('va-lang-badge');
  if (badge) badge.textContent = text;
}

// ══════════════════════════════════════════════
// SPEECH SYNTHESIS — ROBUST WITH VOICE MATCHING
// ══════════════════════════════════════════════

// Preload voices as early as possible
if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = function() { window.speechSynthesis.getVoices(); };
}

function getBestVoice(targetLang) {
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;
  const langCode = targetLang.split('-')[0].toLowerCase();
  const regionTag = targetLang.toLowerCase();

  // 1. Exact match
  let v = voices.find(x => x.lang.toLowerCase() === regionTag);
  if (v) return v;
  // 2. Same language, prefer IN region
  v = voices.find(x => x.lang.toLowerCase().startsWith(langCode + '-in'));
  if (v) return v;
  // 3. Same language code, any region
  v = voices.find(x => x.lang.toLowerCase().startsWith(langCode));
  if (v) return v;
  // 4. For Hindi: accept any Devanagari/South Asian voice
  if (langCode === 'hi') {
    v = voices.find(x => x.lang.toLowerCase().startsWith('en-in'))
      || voices.find(x => x.lang.toLowerCase().startsWith('en'));
    if (v) return v;
  }
  // 5. For other Indian languages: fall back to hi-IN, then en-IN, then any English
  if (['ta','ml','te'].includes(langCode)) {
    v = voices.find(x => x.lang.toLowerCase() === 'hi-in')
      || voices.find(x => x.lang.toLowerCase().startsWith('hi'))
      || voices.find(x => x.lang.toLowerCase() === 'en-in')
      || voices.find(x => x.lang.toLowerCase().startsWith('en-in'))
      || voices.find(x => x.lang.toLowerCase().startsWith('en'));
    if (v) return v;
  }
  // 6. Last resort: first available voice
  return voices[0] || null;
}

function speak(text, onEnd) {
  if (!window.speechSynthesis) { if (onEnd) onEnd(); return; }

  // Cancel any ongoing speech cleanly
  window.speechSynthesis.cancel();
  va.speaking = false;

  if (!text || !text.trim()) { if (onEnd) onEnd(); return; }

  const ld = getLangData();

  // Small delay after cancel to let the engine settle (important in Chrome)
  setTimeout(function() {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = ld.voiceLang;
    utter.rate = 0.88;
    utter.pitch = 1.0;
    utter.volume = 1.0;

    let endFired = false;
    function handleEnd() {
      if (endFired) return;
      endFired = true;
      va.speaking = false;
      setVAState('ready');
      if (onEnd) onEnd();
    }

    const doSpeak = function() {
      const voice = getBestVoice(ld.voiceLang);
      if (voice) utter.voice = voice;

      utter.onstart = function() {
        va.speaking = true;
        setVAState('speaking');
      };
      utter.onend = handleEnd;
      utter.onerror = function(e) {
        // Ignore 'interrupted' errors (caused by cancel()), treat others as end
        if (e.error !== 'interrupted') handleEnd();
        else { va.speaking = false; setVAState('ready'); }
      };

      va.speaking = true;
      va.currentUtterance = utter;
      setVAState('speaking');
      window.speechSynthesis.speak(utter);

      // Chrome stall fix: resume if paused within 200ms
      setTimeout(function() {
        if (va.speaking && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      }, 200);

      // Safety timeout: if speech hasn't ended in 30s, force-end
      var safetyTimer = setTimeout(function() {
        if (!endFired) {
          window.speechSynthesis.cancel();
          handleEnd();
        }
      }, 30000);

      // Clear safety timer when done normally
      var origHandleEnd = handleEnd;
      utter.onend = function() { clearTimeout(safetyTimer); origHandleEnd(); };
      utter.onerror = function(e) {
        clearTimeout(safetyTimer);
        if (e.error !== 'interrupted') origHandleEnd();
        else { va.speaking = false; setVAState('ready'); }
      };
    };

    // Ensure voices are loaded before speaking
    var voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      doSpeak();
    } else {
      var voiceTimeout = setTimeout(function() {
        window.speechSynthesis.onvoiceschanged = null;
        doSpeak();
      }, 1000);
      window.speechSynthesis.onvoiceschanged = function() {
        clearTimeout(voiceTimeout);
        window.speechSynthesis.onvoiceschanged = null;
        doSpeak();
      };
    }
  }, 80);
}

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  va.speaking = false;
  setVAState('ready');
}

// ══════════════════════════════════════════════
// SPEECH RECOGNITION — FULLY REBUILT
// ══════════════════════════════════════════════
function startListening() {
  const ld = getLangData();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showToast('⚠️ Voice recognition not supported. Use the keyboard icon to type.');
    showTypeMode();
    return;
  }
  if (va.recognition) {
    try { va.recognition.abort(); } catch(e){}
    va.recognition = null;
  }

  // Names can be spoken in any language — use the selected language for recognition
  // For English mode, keep en-IN; for other languages keep their lang so names in that script work too
  const _curStep = ld.steps[va.step];
  const _isNameField = _curStep && _curStep.field === 'name';
  // Only force en-IN for name if the language is Tamil, Malayalam, or Telugu (not Hindi)
  const _recLang = (_isNameField && ['ta','ml','te'].includes(currentLang)) ? 'en-IN' : ld.voiceLang;

  va.recognition = new SR();
  va.recognition.lang = _recLang;
  va.recognition.interimResults = true;
  va.recognition.maxAlternatives = 3;
  va.recognition.continuous = false;

  va.finalTranscript = '';
  va.interimTranscript = '';
  va.listening = true;
  setVAState('listening');
  clearTranscript();
  showTranscript(true);
  document.getElementById('va-retry-hint').style.display = 'none';

  let silenceTimer = null;

  va.recognition.onresult = (e) => {
    clearTimeout(silenceTimer);
    let interim = '', final = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const transcript = e.results[i][0].transcript;
      if (e.results[i].isFinal) {
        final += transcript;
      } else {
        interim += transcript;
      }
    }
    if (final) va.finalTranscript = final;
    if (interim) va.interimTranscript = interim;

    updateTranscriptDisplay(va.finalTranscript, va.interimTranscript);

    // Auto-stop after silence (user stopped speaking for 1.5s after getting result)
    if (final) {
      silenceTimer = setTimeout(() => {
        if (va.listening && va.recognition) {
          va.recognition.stop();
        }
      }, 1500);
    }
  };

  va.recognition.onend = () => {
    clearTimeout(silenceTimer);
    va.listening = false;
    setVAState('ready');
    const heard = (va.finalTranscript || va.interimTranscript || '').trim();
    if (heard && heard.length > 1) {
      // Auto detect language from what was spoken
      autoDetectAndSwitchLang(heard);
      updateTranscriptDisplay(heard, '');
      setVAState('processing');
      setTimeout(() => processVoiceInput(heard), 600);
    } else {
      va.retryCount++;
      if (va.retryCount <= 2) {
        document.getElementById('va-retry-hint').style.display = 'block';
        const ld2 = getLangData();
        showToast('⚠️ ' + ld2.retry.split('.')[0]);
      } else {
        showTypeMode();
      }
      setVAState('ready');
    }
  };

  va.recognition.onerror = (e) => {
    va.listening = false;
    const ld2 = getLangData();
    if (e.error === 'not-allowed' || e.error === 'permission-denied') {
      showToast('🚫 Microphone access denied. Use keyboard icon to type.');
      showTypeMode();
    } else if (e.error === 'no-speech') {
      va.retryCount++;
      document.getElementById('va-retry-hint').style.display = 'block';
    } else if (e.error !== 'aborted') {
      showToast('⚠️ ' + ld2.retry);
    }
    setVAState('ready');
  };

  try {
    va.recognition.start();
  } catch(e) {
    va.listening = false;
    setVAState('ready');
    showToast('⚠️ Could not start microphone. Try the keyboard icon.');
    showTypeMode();
  }
}

function stopListening() {
  if (va.recognition) {
    try { va.recognition.stop(); } catch(e){}
    va.recognition = null;
  }
  va.listening = false;
  setVAState('ready');
}

function toggleVoiceListening() {
  if (va.listening) { stopListening(); return; }
  if (va.speaking) stopSpeaking();
  hideTypeMode();
  startListening();
}

function showTypeMode() {
  va.typeMode = true;
  const wrap = document.getElementById('va-type-wrap');
  wrap.classList.add('show');
  const inp = document.getElementById('va-type-input');
  inp.value = '';
  inp.placeholder = getLangData().statusListening.replace('…','') + '…';
  inp.focus();
}

function hideTypeMode() {
  va.typeMode = false;
  document.getElementById('va-type-wrap').classList.remove('show');
}

function toggleTypeMode() {
  if (va.typeMode) hideTypeMode();
  else showTypeMode();
}

function submitTyped() {
  const val = document.getElementById('va-type-input').value.trim();
  if (!val) return;
  hideTypeMode();
  updateTranscriptDisplay(val, '');
  showTranscript(true);
  setVAState('processing');
  setTimeout(() => processVoiceInput(val), 400);
}

// ══════════════════════════════════════════════
// VA UI STATE
// ══════════════════════════════════════════════
function setVAState(state) {
  const orb = document.getElementById('va-orb');
  const wave = document.getElementById('va-wave');
  const status = document.getElementById('va-status');
  const micBtn = document.getElementById('va-mic-btn');
  const fab = document.getElementById('voice-fab');
  const ld = getLangData();

  orb.className = 'voice-orb';
  wave.className = 'waveform';

  if (state === 'listening') {
    orb.classList.add('listening');
    wave.classList.add('listening');
    status.innerHTML = `<span class="dot red"></span>${ld.statusListening}`;
    micBtn.textContent = ld.btnStop;
    micBtn.classList.add('active');
    if (fab) fab.className = 'voice-fab listening';
  } else if (state === 'speaking') {
    orb.classList.add('speaking');
    wave.classList.add('speaking');
    status.innerHTML = `<span class="dot"></span>${ld.statusSpeaking}`;
    micBtn.textContent = ld.btnSpeak;
    micBtn.classList.remove('active');
    if (fab) fab.className = 'voice-fab speaking';
  } else if (state === 'processing') {
    orb.classList.add('processing');
    status.innerHTML = `<span class="dot" style="background:#ffc107"></span>${ld.statusProcessing}`;
    micBtn.textContent = ld.btnSpeak;
    micBtn.classList.remove('active');
  } else {
    status.textContent = ld.statusReady;
    micBtn.textContent = ld.btnSpeak;
    micBtn.classList.remove('active');
    if (fab) fab.className = 'voice-fab';
  }
}

function clearTranscript() {
  document.getElementById('va-transcript-final').textContent = '';
  document.getElementById('va-transcript-interim').textContent = '';
}

function showTranscript(show) {
  document.getElementById('va-transcript').style.display = show ? 'block' : 'none';
  document.getElementById('va-transcript').className = show ? 'voice-transcript active' : 'voice-transcript';
}

function updateTranscriptDisplay(final, interim) {
  document.getElementById('va-transcript-final').textContent = final || '';
  document.getElementById('va-transcript-interim').textContent = interim ? '… ' + interim : '';
  showTranscript(true);
}

// ══════════════════════════════════════════════
// CONVERSATION LOG
// ══════════════════════════════════════════════
function addConvoMessage(role, text) {
  va.convoLog.push({ role, text });
  const log = document.getElementById('va-convo-messages');
  const div = document.createElement('div');
  div.className = 'convo-msg ' + role;
  div.innerHTML = `<span class="convo-speaker">${role === 'ai' ? 'AI' : 'You'}:</span><span class="convo-text">${text}</span>`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  document.getElementById('va-convo-log').style.display = 'block';
}

// ══════════════════════════════════════════════
// VOICE ASSISTANT FLOW
// ══════════════════════════════════════════════
function openVoiceAssistant() {
  const modal = document.getElementById('voice-modal');
  modal.classList.add('open');
  va.open = true;
  va.step = 0;
  va.data = {name:'',ward:'',cat:'',desc:'',addr:'',photos:0,coords:null};
  va.vaImages = [];
  va.convoLog = [];
  va.retryCount = 0;
  va.typeMode = false;
  va.editingField = null;
  va.editingByVoice = false;
  va.editingFieldByVoice = null;

  // Reset UI
  document.getElementById('va-convo-messages').innerHTML = '';
  document.getElementById('va-convo-log').style.display = 'none';
  document.getElementById('va-summary').style.display = 'none';
  document.getElementById('va-cat-grid').style.display = 'none';
  document.getElementById('va-map-wrap').style.display = 'none';
  document.getElementById('va-field-edit').style.display = 'none';
  document.getElementById('va-retry-hint').style.display = 'none';
  document.getElementById('va-type-wrap').classList.remove('show');
  showTranscript(false);
  clearTranscript();

  const ld = getLangData();
  updateLangBadge(ld.flag + ' ' + ld.name + ' — active');

  renderVAStep(0);
}

function closeVoiceAssistant() {
  document.getElementById('voice-modal').classList.remove('open');
  va.open = false;
  stopListening();
  stopSpeaking();
}

function renderVAStep(step) {
  const ld = getLangData();
  const totalSteps = ld.steps.length;
  va.step = step;
  va.retryCount = 0;

  const progress = Math.round((step / totalSteps) * 100);
  document.getElementById('va-progress').style.width = progress + '%';
  document.getElementById('va-step-count').textContent = step < totalSteps
    ? `Step ${step + 1} / ${totalSteps}` : 'Summary';

  // Hide non-persistent elements
  document.getElementById('va-cat-grid').style.display = 'none';
  document.getElementById('va-summary').style.display = 'none';
  document.getElementById('va-map-wrap').style.display = 'none';
  document.getElementById('va-field-edit').style.display = 'none';
  document.getElementById('va-retry-hint').style.display = 'none';
  showTranscript(false);
  clearTranscript();
  hideTypeMode();

  const actionsEl = document.getElementById('va-actions');

  if (step < totalSteps) {
    const s = ld.steps[step];
    document.getElementById('va-step-label').textContent = s.label;
    document.getElementById('va-question').textContent = s.question;

    if (s.field === 'cat') {
      document.getElementById('va-cat-grid').style.display = 'grid';
    }

    if (s.field === 'photos') {
      actionsEl.innerHTML = `
        <button class="vbtn vbtn-skip" onclick="vaSkipPhotos()">Skip Photos →</button>
        <button class="vbtn vbtn-type" onclick="openVoiceUploadPopup()">📷 Add Photos</button>
      `;
    } else {
      actionsEl.innerHTML = `
        <button class="vbtn vbtn-mic" id="va-mic-btn" onclick="toggleVoiceListening()">${ld.btnSpeak}</button>
        <button class="vbtn vbtn-skip" onclick="skipVoiceStep()">${ld.btnSkip}</button>
        <button class="vbtn vbtn-type" onclick="toggleTypeMode()" title="Type answer">⌨️</button>
      `;
    }

    // Stop any ongoing speech/recognition before starting new step
    stopSpeaking();
    stopListening();
    addConvoMessage('ai', s.question);
    // Speak the full question first, THEN auto-start listening
    setTimeout(() => {
      speak(s.question, () => {
        if (va.open && va.step === step && s.field !== 'photos') {
          setTimeout(() => {
            if (va.open && !va.listening && !va.speaking) {
              startListening();
            }
          }, 600);
        }
      });
    }, 250);

    if (s.field === 'photos') {
      setTimeout(() => openVoiceUploadPopup(), 1200);
    }

  } else {
    // SUMMARY STEP
    document.getElementById('va-progress').style.width = '100%';
    document.getElementById('va-step-count').textContent = 'Summary';
    document.getElementById('va-step-label').textContent = 'SUMMARY';
    document.getElementById('va-question').textContent = ld.summary;
    document.getElementById('va-summary').style.display = 'block';

    // Fill summary
    document.getElementById('sum-name').textContent = va.data.name || '—';
    document.getElementById('sum-ward').textContent = va.data.ward || '—';
    const catLabel = va.data.cat ? (catMap[va.data.cat]?.icon + ' ' + (ld.categories[va.data.cat] || catMap[va.data.cat]?.label)) : '—';
    document.getElementById('sum-cat').textContent = catLabel;
    document.getElementById('sum-desc').textContent = va.data.desc || '—';
    document.getElementById('sum-addr').textContent = va.data.addr || '—';
    document.getElementById('sum-photos').textContent = va.vaImages.length > 0 ? `${va.vaImages.length} file(s) attached` : 'None added';

    if (va.data.coords) {
      const {lat, lon} = va.data.coords;
      document.getElementById('va-map-iframe').src =
        `https://www.openstreetmap.org/export/embed.html?bbox=${parseFloat(lon)-0.005},${parseFloat(lat)-0.005},${parseFloat(lon)+0.005},${parseFloat(lat)+0.005}&layer=mapnik&marker=${lat},${lon}`;
      document.getElementById('va-map-wrap').style.display = 'block';
    }

    actionsEl.innerHTML = `
      <button class="vbtn vbtn-mic" id="va-mic-btn" onclick="toggleVoiceListening()">${ld.btnSpeak}</button>
      <button class="vbtn vbtn-confirm" onclick="confirmVoiceSubmit()">${ld.btnConfirm}</button>
      <button class="vbtn vbtn-change" onclick="askVoiceForChange()">${ld.btnChange}</button>
    `;

    const summaryText = buildSummaryText();
    addConvoMessage('ai', ld.summary);
    addConvoMessage('ai', summaryText);
    setTimeout(() => speak(summaryText + ' ... ' + ld.confirmQ, () => {
      // Auto-listen for yes/no after reading summary
      if (va.open && va.step === totalSteps) {
        document.getElementById('va-question').textContent = ld.confirmQ;
        setTimeout(() => startListening(), 400);
      }
    }), 300);
  }
}

function buildSummaryText() {
  const ld = getLangData();
  const catLabel = va.data.cat ? (ld.categories[va.data.cat] || catMap[va.data.cat]?.label || va.data.cat) : 'not specified';
  if (currentLang === 'ta')
    return `பெயர்: ${va.data.name || 'தெரியவில்லை'}. வார்டு: ${va.data.ward || 'தெரியவில்லை'}. பிரச்சனை: ${catLabel}. விவரம்: ${va.data.desc || 'தெரியவில்லை'}. முகவரி: ${va.data.addr || 'தெரியவில்லை'}.`;
  if (currentLang === 'hi')
    return `नाम: ${va.data.name || 'अज्ञात'}। वार्ड: ${va.data.ward || 'अज्ञात'}। समस्या: ${catLabel}। विवरण: ${va.data.desc || 'अज्ञात'}। पता: ${va.data.addr || 'अज्ञात'}।`;
  if (currentLang === 'ml')
    return `പേര്: ${va.data.name || 'അജ്ഞാതം'}. വാർഡ്: ${va.data.ward || 'അജ്ഞാതം'}. പ്രശ്നം: ${catLabel}. വിവരണം: ${va.data.desc || 'അജ്ഞാതം'}. വിലാസം: ${va.data.addr || 'അജ്ഞാതം'}.`;
  if (currentLang === 'te')
    return `పేరు: ${va.data.name || 'తెలియదు'}. వార్డు: ${va.data.ward || 'తెలియదు'}. సమస్య: ${catLabel}. వివరణ: ${va.data.desc || 'తెలియదు'}. చిరునామా: ${va.data.addr || 'తెలియదు'}.`;
  return `Name: ${va.data.name || 'not provided'}. Ward: ${va.data.ward || 'not provided'}. Issue: ${catLabel}. Description: ${va.data.desc || 'not provided'}. Address: ${va.data.addr || 'not provided'}.`;
}

function startVoiceConfirmListen() {
  const ld = getLangData();
  document.getElementById('va-question').textContent = ld.confirmQ;
  addConvoMessage('ai', ld.confirmQ);
  // Rebuild mic button if needed
  const actionsEl = document.getElementById('va-actions');
  if (!document.getElementById('va-mic-btn')) {
    actionsEl.innerHTML = `
      <button class="vbtn vbtn-mic" id="va-mic-btn" onclick="toggleVoiceListening()">${ld.btnSpeak}</button>
      <button class="vbtn vbtn-confirm" onclick="confirmVoiceSubmit()">${ld.btnConfirm}</button>
      <button class="vbtn vbtn-change" onclick="askVoiceForChange()">${ld.btnChange}</button>
    `;
  }
  speak(ld.confirmQ, () => startListening());
}

function processVoiceInput(text) {
  if (!text || text.length < 1) { setVAState('ready'); return; }
  const ld = getLangData();
  const lower = text.toLowerCase();

  addConvoMessage('user', text);

  const totalSteps = ld.steps.length;

  // ── FIELD-CHANGE SELECTION STEP ──
  if (va.editingByVoice) {
    // User just said which field to change
    const fieldMap = {
      name: ['name','பெயர்','नाम','പേര്','పేరు'],
      ward: ['ward','வார்டு','वार्ड','வார்டு எண்','वार्ड नंबर','வார்டு','வார்','वार्','வார்டு','வார்டு','วาrd','ward number','ward no'],
      cat:  ['issue','problem','category','பிரச்சனை','வகை','समस्या','प्रकार','पिक्चर','पिस्तौल','प्रश्न','issue type','problem type','பிரச்சனை வகை','समस्या का प्रकार','പ്രശ്നം','పరిస్థితి','సమస్య'],
      desc: ['description','details','describe','விவரம்','विवरण','വിവരണം','వివరణ','detail'],
      addr: ['address','location','place','முகவரி','पता','वायद्य','विलयम्','वि','விலாசம்','வி','วi','address','addr','loc','வி','முக','وا','a','ad','முகவரி','वि','विव','वि','vilaasam','vilasam','முக','pata','पता','addr','address','location','muhavari','vilaasam'],
    };
    let detected = null;
    for (const [field, keywords] of Object.entries(fieldMap)) {
      if (keywords.some(k => lower.includes(k.toLowerCase()))) { detected = field; break; }
    }
    if (!detected) {
      // try by position mention
      if (lower.includes('1') || lower.includes('first') || lower.includes('ஒன்று') || lower.includes('முதல்')) detected = 'name';
      else if (lower.includes('2') || lower.includes('second') || lower.includes('இரண்டு') || lower.includes('இரண்')) detected = 'ward';
      else if (lower.includes('3') || lower.includes('third') || lower.includes('மூன்று')) detected = 'cat';
      else if (lower.includes('4') || lower.includes('four') || lower.includes('நான்கு')) detected = 'desc';
      else if (lower.includes('5') || lower.includes('five') || lower.includes('ஐந்து')) detected = 'addr';
    }
    if (detected) {
      va.editingByVoice = false;
      listenForFieldValue(detected);
    } else {
      // Didn't understand which field
      speak(ld.changeQ, () => startListening());
    }
    return;
  }

  // ── FIELD VALUE INPUT STEP (after user said which field) ──
  if (va.editingFieldByVoice) {
    const field = va.editingFieldByVoice;
    va.editingFieldByVoice = null;
    // Apply the new value
    applyVoiceFieldEdit(field, text);
    // Update summary display
    updateSummaryDisplay();
    // Ask "is everything ok now?"
    const okQ = getOkQuestion();
    document.getElementById('va-question').textContent = okQ;
    addConvoMessage('ai', okQ);
    // Rebuild action buttons for confirmation
    document.getElementById('va-actions').innerHTML = `
      <button class="vbtn vbtn-mic" id="va-mic-btn" onclick="toggleVoiceListening()">${ld.btnSpeak}</button>
      <button class="vbtn vbtn-confirm" onclick="confirmVoiceSubmit()">${ld.btnConfirm}</button>
      <button class="vbtn vbtn-change" onclick="askVoiceForChange()">${ld.btnChange}</button>
    `;
    va.step = totalSteps; // stay at summary
    speak(okQ, () => startListening());
    return;
  }

  // At summary/confirmation step
  if (va.step >= totalSteps) {
    const yesWords = ['yes','ஆம்','ஆமாம்','சரி','சரிதான்','ஆம் ஆம்','हाँ','हां','ठीक है','हाँ जी','अच्छा','जी हाँ','जमा','അതെ','ആണ്','ശരി','ഹൌ','అవును','సరే','అవుననే','submit','confirm','okay','ok','correct','right','send','done','ஓகே','okay','ok','ஆமா','ஆமாம்','சரிதான்','correct','fine','proceed','go'];
    const noWords = ['no','change','edit','wrong','incorrect','modify','alter','not','நோ','இல்ல','மாற்று','नहीं','बदलो','गलत','ഇല്ല','മാറ്റ','కాదు','మార్చు','wrong','mistake','incorrect','fix','correct it'];
    if (yesWords.some(w => lower.includes(w))) {
      confirmVoiceSubmit();
    } else if (noWords.some(w => lower.includes(w))) {
      askVoiceForChange();
    } else {
      // Unsure — ask again
      speak(ld.confirmQ, () => startListening());
    }
    return;
  }

  // Normal step
  const stepField = ld.steps[va.step]?.field;
  if (!stepField) return;

  if (stepField === 'name') {
    // Strip common speech prefixes before name
    let rawName = text.trim()
      .replace(/^(my name is|i am|i'm|i am called|name is|என் பெயர்|பெயர்|मेरा नाम|मेरा नाम है|नाम है|എന്റെ പേര്|পের|నా పేరు|నా పేరు)\s+/i,'')
      .replace(/^(is|,)\s+/i,'').trim();
    // Capitalise each word
    va.data.name = rawName.split(' ').filter(Boolean).map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');
  } else if (stepField === 'ward') {
    // Strip ward prefix words in all languages, then prefix "Ward"
    let wardVal = text.trim()
      .replace(/^(ward number|ward no|ward|வார்டு எண்|வார்டு|वार्ड नंबर|वार्ड|വാർഡ് നമ്പർ|വാർഡ്|వార్డు నంబర్|వార్డు)\s*/i,'')
      .replace(/^(number|no|num|எண்|नंबर|नम्बर|नo|നമ്പർ|నంబర్)\s*/i,'').trim();
    if (!wardVal) wardVal = text.trim();
    va.data.ward = /ward/i.test(wardVal) ? wardVal : 'Ward ' + wardVal;
  } else if (stepField === 'cat') {
    const detected = detectCategory(lower);
    if (detected) {
      va.data.cat = detected;
      highlightCatChip(detected);
    } else {
      va.data.cat = text.trim();
    }
  } else if (stepField === 'desc') {
    va.data.desc = text.trim();
  } else if (stepField === 'addr') {
    va.data.addr = text.trim();
    geocodeAddress(text.trim());
  }

  // Confirm what was heard
  const confirmMsg = getConfirmationMsg(stepField, text);
  if (confirmMsg) {
    speak(confirmMsg, () => {
      setTimeout(() => renderVAStep(va.step + 1), 200);
    });
  } else {
    setTimeout(() => renderVAStep(va.step + 1), 800);
  }
}

function getConfirmationMsg(field, val) {
  if (currentLang === 'ta') {
    if (field === 'name') return `சரி, ${val}. நன்றி.`;
    if (field === 'ward') return `வார்டு பதிவு செய்யப்பட்டது.`;
    if (field === 'cat') return `பிரச்சனை வகை பதிவு செய்யப்பட்டது.`;
    if (field === 'desc') return `விவரம் பதிவு செய்யப்பட்டது.`;
    if (field === 'addr') return `முகவரி பதிவு செய்யப்பட்டது. வரைபடத்தில் காட்டுகிறோம்.`;
  } else if (currentLang === 'hi') {
    if (field === 'name') return `ठीक है, ${val}. धन्यवाद.`;
    if (field === 'ward') return `वार्ड नोट किया गया.`;
    if (field === 'cat') return `समस्या का प्रकार दर्ज हो गया.`;
    if (field === 'desc') return `विवरण दर्ज हो गया.`;
    if (field === 'addr') return `पता नोट किया गया. नक्शे पर ढूंढ रहे हैं.`;
  } else if (currentLang === 'ml') {
    if (field === 'name') return `ശരി, ${val}. നന്ദി.`;
    if (field === 'ward') return `വാർഡ് രേഖപ്പെടുത്തി.`;
    if (field === 'cat') return `പ്രശ്നത്തിന്റെ തരം രേഖപ്പെടുത്തി.`;
    if (field === 'desc') return `വിവരണം രേഖപ്പെടുത്തി.`;
    if (field === 'addr') return `വിലാസം രേഖപ്പെടുത്തി. ഭൂപടത്തിൽ കാണിക്കുന്നു.`;
  } else if (currentLang === 'te') {
    if (field === 'name') return `సరే, ${val}. ధన్యవాదాలు.`;
    if (field === 'ward') return `వార్డు నమోదు చేయబడింది.`;
    if (field === 'cat') return `సమస్య రకం నమోదు చేయబడింది.`;
    if (field === 'desc') return `వివరణ నమోదు చేయబడింది.`;
    if (field === 'addr') return `చిరునామా నమోదు చేయబడింది. మ్యాప్‌లో చూపిస్తున్నాం.`;
  } else {
    if (field === 'name') return `Got it, ${val}. `;
    if (field === 'ward') return `Ward noted. `;
    if (field === 'cat') return `Issue type recorded. `;
    if (field === 'desc') return `Description noted. `;
    if (field === 'addr') return `Address noted. Locating on map. `;
  }
  return null;
}

function detectCategory(text) {
  const mappings = {
    garbage:['garbage','trash','waste','dump','குப்பை','கழிவு','कूड़ा','मलबा','மாலிన்யம்','maliniyam','குப்பைகள்'],
    water:['water','leak','pipe','burst','தண்ணீர்','கசிவு','पानी','ജലം','నీళ్ళు','water leak','water leakage'],
    sewage:['sewage','sewer','drain overflow','சாக்கடை','சூவர்','सीवर','മലിനജലം','మురుగు','overflow'],
    pollution:['pollution','smoke','fumes','dust','pollution','மாசு','புகை','प्रदूषण','धुआं','మలिनீకరణం','కాలుష్యం'],
    roads:['road','pothole','crack','broken road','சாலை','குழி','सड़क','गड्ढा','റോഡ്','రోడ్డు'],
    electricity:['electricity','power','electric','wiring','மின்','மின்சாரம்','बिजली','करंट','വൈദ്യുതി','విద్యుత్','power cut','power outage'],
    streetlight:['streetlight','street light','lamp','light','தெரு விளக்கு','வீதி','स्ट्रीट','ലൈറ്റ്','దీపం'],
    drainage:['flooding','flood','waterlog','waterlogging','water logging','வடிகால்','தண்ணீர் தேக்கம்','जल','बाढ़','ഡ്രെయിൻ','వరద','drainage','blocked drain'],
    trees:['tree','branch','fall','fallen tree','மரம்','கிளை','पेड़','शाखा','മരം','చెట్టు'],
    animals:['animal','dog','cat','stray','pest','rats','நாய்','பூச்சி','जानवर','कुत्ता','ജന్തു','జంతువు','street dog'],
    health:['health','disease','infection','hygiene','hazard','உடல்','நோய்','स्वास्थ्य','बीमारी','ആരോഗ്യം','ఆరోగ్యం'],
    noise:['noise','sound','loud','nuisance','சத्तம்','ஒலி','शोर','ध्वनि','ശബ്ദം','శబ్దం'],
    graffiti:['graffiti','vandalism','wall','painting','கிறுக்கல்','落书','बर्बरता'],
    construction:['construction','building','illegal build','கட்டிட','अवैध','నిర్మాణం'],
    parks:['park','playground','garden','பூங்கா','उद्यान','പൂങ്കാവനം','పార్కు'],
    other:['other','misc','something','else','வேறு','अन्य','മറ്റ്','ఇతర']
  };
  for (const [key, words] of Object.entries(mappings)) {
    if (words.some(w => text.includes(w))) return key;
  }
  return null;
}

function selectVoiceCat(cat) {
  va.data.cat = cat;
  highlightCatChip(cat);
  const ld = getLangData();
  const label = ld.categories[cat] || catMap[cat]?.label || cat;
  addConvoMessage('user', catMap[cat]?.icon + ' ' + label);
  updateTranscriptDisplay(catMap[cat]?.icon + ' ' + label, '');
  showTranscript(true);
  setTimeout(() => renderVAStep(va.step + 1), 400);
}

function highlightCatChip(cat) {
  document.querySelectorAll('.voice-cat-chip').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.voice-cat-chip').forEach(c => {
    if (c.getAttribute('onclick')?.includes(`'${cat}'`)) c.classList.add('selected');
  });
}

function skipVoiceStep() {
  const ld = getLangData();
  if (va.step < ld.steps.length) renderVAStep(va.step + 1);
  else renderVAStep(ld.steps.length);
}

// ══════════════════════════════════════════════
// FIELD EDIT (from summary)
// ══════════════════════════════════════════════
function editField(fieldName) {
  va.editingField = fieldName;
  const ld = getLangData();
  const labels = { name: '👤 Name', ward: '🏘️ Ward Number', cat: '⚠️ Issue Type', desc: '📝 Description', addr: '📍 Address' };
  const wrap = document.getElementById('va-field-edit-input-wrap');
  document.getElementById('va-field-edit-label').textContent = 'EDIT: ' + (labels[fieldName] || fieldName.toUpperCase());

  if (fieldName === 'cat') {
    wrap.innerHTML = `<select class="va-type-input" id="va-fedit-val" style="margin-bottom:0">
      ${Object.entries(catMap).map(([k,v]) => `<option value="${k}" ${k === va.data.cat ? 'selected' : ''}>${v.icon} ${v.label}</option>`).join('')}
    </select>`;
  } else if (fieldName === 'desc') {
    wrap.innerHTML = `<textarea class="va-type-input" id="va-fedit-val" rows="3">${va.data[fieldName] || ''}</textarea>`;
  } else {
    wrap.innerHTML = `<input class="va-type-input" id="va-fedit-val" type="text" value="${va.data[fieldName] || ''}" placeholder="Enter ${labels[fieldName] || fieldName}">`;
  }

  document.getElementById('va-field-edit').style.display = 'block';

  // Ask via voice too
  speak(ld.changeQ);
}

function saveFieldEdit() {
  const val = document.getElementById('va-fedit-val')?.value?.trim();
  if (val && va.editingField) {
    if (va.editingField === 'ward' && !/ward/i.test(val)) {
      va.data.ward = 'Ward ' + val;
    } else {
      va.data[va.editingField] = val;
    }
    if (va.editingField === 'addr') geocodeAddress(val);
  }
  va.editingField = null;
  document.getElementById('va-field-edit').style.display = 'none';
  // Re-render summary with "is everything ok?" prompt
  const ld = getLangData();
  const totalSteps = ld.steps.length;
  renderVAStep(totalSteps); // go back to summary
  // After a brief delay, ask if everything is ok
  setTimeout(() => {
    const okQ = getOkQuestion();
    document.getElementById('va-question').textContent = okQ;
    addConvoMessage('ai', okQ);
    document.getElementById('va-actions').innerHTML = `
      <button class="vbtn vbtn-mic" id="va-mic-btn" onclick="toggleVoiceListening()">${ld.btnSpeak}</button>
      <button class="vbtn vbtn-confirm" onclick="confirmVoiceSubmit()">${ld.btnConfirm}</button>
      <button class="vbtn vbtn-change" onclick="askVoiceForChange()">${ld.btnChange}</button>
    `;
    speak(okQ, () => { if (va.open) startListening(); });
  }, 400);
}

function cancelFieldEdit() {
  va.editingField = null;
  document.getElementById('va-field-edit').style.display = 'none';
}

function applyVoiceFieldEdit(field, text) {
  if (field === 'name') {
    let rawName = text.trim().replace(/^(my name is|i am|i'm|name is|என் பெயர்|பெயர்|मेरा नाम|मेरा नाम है|नाम है|என்றெ பெயர்|నా పేరు|എന്റെ പേര്)\s+/i,'').trim();
    va.data.name = rawName.split(' ').filter(Boolean).map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');
  } else if (field === 'ward') {
    let wardVal = text.trim().replace(/^(ward number|ward no|ward|வார்டு எண்|வார்டு|वार्ड नंबर|वार्ड|വാർഡ്|వార్డు)\s*/i,'').trim();
    if (!wardVal) wardVal = text.trim();
    va.data.ward = /ward/i.test(wardVal) ? wardVal : 'Ward ' + wardVal;
  } else if (field === 'cat') {
    const detected = detectCategory(text.toLowerCase());
    if (detected) va.data.cat = detected;
    else va.data.cat = text.trim();
  } else if (field === 'desc') {
    va.data.desc = text.trim();
  } else if (field === 'addr') {
    va.data.addr = text.trim();
    geocodeAddress(text.trim());
  }
}

function updateSummaryDisplay() {
  const ld = getLangData();
  document.getElementById('sum-name').textContent = va.data.name || '—';
  document.getElementById('sum-ward').textContent = va.data.ward || '—';
  const catLabel = va.data.cat ? (catMap[va.data.cat]?.icon + ' ' + (ld.categories[va.data.cat] || catMap[va.data.cat]?.label)) : '—';
  document.getElementById('sum-cat').textContent = catLabel;
  document.getElementById('sum-desc').textContent = va.data.desc || '—';
  document.getElementById('sum-addr').textContent = va.data.addr || '—';
}

function getOkQuestion() {
  if (currentLang === 'ta') return 'திருத்தம் செய்யப்பட்டது. இப்போது எல்லாம் சரியாக உள்ளதா? ஆம் என்றால் புகாரை சமர்ப்பிக்கிறோம்.';
  if (currentLang === 'hi') return 'बदलाव हो गया। अब क्या सब कुछ ठीक है? हाँ कहें तो शिकायत भेजते हैं।';
  if (currentLang === 'ml') return 'മാറ്റം വരുത്തി. ഇപ്പോൾ എല്ലാം ശരിയാണോ? ഉണ്ട് / അതെ പറഞ്ഞാൽ പരാതി അയക്കും.';
  if (currentLang === 'te') return 'మార్పు చేయబడింది. ఇప్పుడు అన్నీ సరిగ్గా ఉన్నాయా? అవును అంటే ఫిర్యాదు పంపిస్తాం.';
  return 'Changes saved. Is everything correct now? Say Yes to submit or No to change something else.';
}

function listenForFieldValue(field) {
  const ld = getLangData();
  va.editingFieldByVoice = field;
  const fieldPrompts = {
    name: {
      ta: 'உங்கள் சரியான பெயரை சொல்லுங்கள்.',
      hi: 'आपका सही नाम बोलें।', ml: 'ശരിയായ പേര് പറയൂ.', te: 'మీ సరైన పేరు చెప్పండి.', en: 'Please say your correct name.'
    },
    ward: {
      ta: 'சரியான வார்டு எண்ணை சொல்லுங்கள்.', hi: 'सही वार्ड नंबर बोलें।', ml: 'ശരിയായ വാർഡ് നമ്പർ പറയൂ.', te: 'సరైన వార్డు నంబర్ చెప్పండి.', en: 'Please say your correct ward number.'
    },
    cat: {
      ta: 'பிரச்சனை வகையை சொல்லுங்கள் அல்லது தேர்வு செய்யுங்கள்.', hi: 'समस्या का प्रकार बोलें।', ml: 'പ്രശ്നത്തിന്റെ തരം പറയൂ.', te: 'సమస్య రకం చెప్పండి.', en: 'Please say or tap the correct issue type.'
    },
    desc: {
      ta: 'பிரச்சனையை விரிவாக விவரியுங்கள்.', hi: 'समस्या का विवरण दें।', ml: 'പ്രശ്നം വിശദമായി വിവരിക്കൂ.', te: 'సమస్యను వివరంగా వివరించండి.', en: 'Please describe the problem in detail.'
    },
    addr: {
      ta: 'சரியான முகவரியை சொல்லுங்கள்.', hi: 'सही पता बोलें।', ml: 'ശരിയായ വിലാസം പറയൂ.', te: 'సరైన చిరునామా చెప్పండి.', en: 'Please say the correct address.'
    }
  };
  const prompt = fieldPrompts[field]?.[currentLang] || fieldPrompts[field]?.en || ld.changeQ;
  document.getElementById('va-question').textContent = prompt;
  document.getElementById('va-summary').style.display = 'block';
  document.getElementById('va-actions').innerHTML = `
    <button class="vbtn vbtn-mic" id="va-mic-btn" onclick="toggleVoiceListening()">${ld.btnSpeak}</button>
    <button class="vbtn vbtn-type" onclick="toggleTypeMode()">⌨️</button>
  `;
  if (field === 'cat') document.getElementById('va-cat-grid').style.display = 'grid';
  else document.getElementById('va-cat-grid').style.display = 'none';
  addConvoMessage('ai', prompt);
  speak(prompt, () => { if (va.open) startListening(); });
}

function askVoiceForChange() {
  const ld = getLangData();
  va.editingByVoice = true;
  va.editingFieldByVoice = null;
  document.getElementById('va-step-label').textContent = 'EDIT';
  document.getElementById('va-question').textContent = ld.changeQ;
  document.getElementById('va-summary').style.display = 'block';
  document.getElementById('va-actions').innerHTML = `
    <button class="vbtn vbtn-mic" id="va-mic-btn" onclick="toggleVoiceListening()">${ld.btnSpeak}</button>
    <button class="vbtn vbtn-confirm" onclick="confirmVoiceSubmit()">${ld.btnConfirm}</button>
    <button class="vbtn vbtn-type" onclick="toggleTypeMode()">⌨️</button>
  `;
  addConvoMessage('ai', ld.changeQ);
  speak(ld.changeQ, () => startListening());
  va.step = getLangData().steps.length; // stay on summary step
}

// ══════════════════════════════════════════════
// CONFIRM & SUBMIT VOICE COMPLAINT
// ══════════════════════════════════════════════
function confirmVoiceSubmit() {
  const ld = getLangData();
  stopSpeaking();
  stopListening();

  // Autofill the report form
  if (va.data.name) document.getElementById('r-name').value = va.data.name;
  if (va.data.ward) document.getElementById('r-ward').value = va.data.ward;
  if (va.data.cat) {
    const sel = document.getElementById('r-category');
    for (let o of sel.options) { if (o.value === va.data.cat) { sel.value = va.data.cat; break; } }
  }
  if (va.data.desc) document.getElementById('r-desc').value = va.data.desc;
  if (va.data.addr) document.getElementById('r-location').value = va.data.addr;
  if (va.data.coords) {
    geoCoords = va.data.coords;
    geoTagged = true;
    document.getElementById('geo-result').className = 'geo-result ok';
    document.getElementById('geo-result').textContent = `✅ GPS Tagged: ${va.data.coords.lat}° N, ${va.data.coords.lon}° E`;
    document.getElementById('geo-map-link').href = `https://www.google.com/maps?q=${va.data.coords.lat},${va.data.coords.lon}`;
    document.getElementById('geo-map-link').style.display = 'inline-block';
    const iframe = document.getElementById('map-iframe');
    const {lat, lon} = va.data.coords;
    iframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${parseFloat(lon)-0.005},${parseFloat(lat)-0.005},${parseFloat(lon)+0.005},${parseFloat(lat)+0.005}&layer=mapnik&marker=${lat},${lon}`;
    document.getElementById('geo-map-embed').style.display = 'block';
  }
  if (va.vaImages.length > 0) {
    attachedImages = [...attachedImages, ...va.vaImages];
    renderPreviews();
  }

  document.getElementById('va-step-label').textContent = 'SUBMITTING';
  document.getElementById('va-question').textContent = ld.submitting;
  document.getElementById('va-actions').innerHTML = '';

  speak(ld.submitting);

  setTimeout(() => {
    // Build the complaint with full voice conversation log
    const convoText = va.convoLog.map(m => `${m.role === 'ai' ? 'AI' : 'Citizen'}: ${m.text}`).join(' | ');
    const cat = va.data.cat || 'other';
    const c = {
      id: nextId++,
      cat,
      title: (catMap[cat]?.label || 'Issue') + ' reported via Voice Assistant',
      desc: va.data.desc || 'Reported via voice',
      loc: va.data.addr || 'Location not specified',
      priority: guessPriority(va.data.desc),
      status: 'pending',
      date: new Date().toISOString().slice(0, 10),
      dept: catMap[cat]?.dept || 'waste',
      images: va.vaImages.length,
      name: va.data.name || 'Anonymous',
      ward: va.data.ward || '—',
      voiceComplaint: true,
      voiceLog: convoText,
      lang: currentLang
    };
    Object.assign(c, fxSummarize(va.vaImages, va.data.desc));
    c.by = session && session.email; logAct('Filed voice complaint #' + c.id);
    complaints.unshift(c);
    saveComplaints();
    renderUserComplaints();
    updateUserStats();
    // Always refresh authority dashboard so voice complaint shows immediately
    renderAuthDash();

    document.getElementById('va-step-label').textContent = '✅ DONE';
    document.getElementById('va-question').textContent = ld.submitted;
    document.getElementById('va-progress').style.width = '100%';
    document.getElementById('va-step-count').textContent = '✅ Submitted';
    document.getElementById('va-summary').style.display = 'none';

    speak(ld.submitted);

    // Show submitted card with conversation log
    const convoDiv = document.getElementById('va-convo-log');
    convoDiv.style.display = 'block';

    showToast('✅ Complaint sent to ' + (deptLabels[c.dept] || 'Authority') + '!');

    // Auto-close after 3.5 seconds and go to authority view
    setTimeout(() => {
      closeVoiceAssistant();
      // Optionally highlight the new complaint in the list
      document.querySelector('#user-complaints .complaint-item')?.scrollIntoView({behavior:'smooth'});
    }, 3500);

    document.getElementById('va-actions').innerHTML = `
      <button class="vbtn vbtn-confirm" onclick="closeVoiceAssistant()">✅ Close</button>
      <button class="vbtn vbtn-skip" onclick="viewAuthorityComplaint()">🏛️ View Report</button>
    `;
  }, 1800);
}

function viewAuthorityComplaint() {
  closeVoiceAssistant();
  currentDept = catMap[va.data.cat]?.dept || 'waste';
  renderAuthDash();
  goTo('auth-dash');
  showToast('📋 Complaint submitted & visible in Authority Dashboard');
}

function guessPriority(desc) {
  if (!desc) return 'medium';
  const urgent = ['danger','hazard','fire','flood','electric','sparks','accident','injury','sewage','overflow','burst','emergency','खतरा','ஆபத்து','അപകടം','ప్రమాదం'];
  const low = ['minor','small','little','slight','சிறிய','छोटी','ചെറിയ','చిన్న'];
  const lower = desc.toLowerCase();
  if (urgent.some(w => lower.includes(w))) return 'urgent';
  if (low.some(w => lower.includes(w))) return 'low';
  return 'medium';
}

// ══════════════════════════════════════════════
// GEOCODING
// ══════════════════════════════════════════════
async function geocodeAddress(addr) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1&countrycodes=in`, {
      headers: {'Accept-Language': 'en', 'User-Agent': 'EnviryxApp/1.0'}
    });
    const d = await r.json();
    if (d && d.length > 0) {
      const lat = parseFloat(d[0].lat).toFixed(6);
      const lon = parseFloat(d[0].lon).toFixed(6);
      va.data.coords = {lat, lon};
      // Show mini map in voice card
      document.getElementById('va-map-iframe').src =
        `https://www.openstreetmap.org/export/embed.html?bbox=${parseFloat(lon)-0.005},${parseFloat(lat)-0.005},${parseFloat(lon)+0.005},${parseFloat(lat)+0.005}&layer=mapnik&marker=${lat},${lon}`;
      document.getElementById('va-map-wrap').style.display = 'block';
    }
  } catch(e) { /* ignore geocode errors */ }
}

// ══════════════════════════════════════════════
// VOICE UPLOAD
// ══════════════════════════════════════════════
function openVoiceUploadPopup() {
  document.getElementById('va-upload-popup').classList.add('open');
  document.getElementById('va-upload-overlay').classList.add('open');
}
function closeVoiceUploadPopup() {
  document.getElementById('va-upload-popup').classList.remove('open');
  document.getElementById('va-upload-overlay').classList.remove('open');
}
function vaUploadCamera() { closeVoiceUploadPopup(); setTimeout(() => document.getElementById('va-file-camera').click(), 100); }
function vaUploadGallery() { closeVoiceUploadPopup(); setTimeout(() => document.getElementById('va-file-gallery').click(), 100); }
function vaUploadFiles() { closeVoiceUploadPopup(); setTimeout(() => document.getElementById('va-file-files').click(), 100); }

function vaHandleFiles(input) {
  const files = Array.from(input.files);
  if (!files.length) return;
  const src = input.id.replace('va-file-', '');
  showToast(`🔍 Checking ${files.length} file${files.length > 1 ? 's' : ''} for AI / fake content…`);
  Promise.all(files.map(f => fxAnalyze(f, src))).then(rs => {
    let ok = 0, bad = 0;
    rs.forEach((r, i) => {
      if (r.verdict === 'reject') bad++;
      else { va.vaImages.push({name: files[i].name, url: r.url, src, fx: r}); va.data.photos++; ok++; }
    });
    showToast((ok ? `✅ ${ok} file${ok > 1 ? 's' : ''} added` : '') + (ok && bad ? ' · ' : '') + (bad ? `🚫 ${bad} rejected as suspected AI/fake` : ''));
    renderVAStep(getLangData().steps.length);
  });
  input.value = '';
}

function vaSkipPhotos() {
  closeVoiceUploadPopup();
  renderVAStep(getLangData().steps.length);
}

// ══════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════
function goTo(page, type) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.scrollTop = 0;
  });

  if (type) currentUser = type;

  // Show target page — it's position:fixed so it always appears at top of screen
  const el = document.getElementById(page);
  el.scrollTop = 0;
  el.classList.add('active');

  const fab = document.getElementById('voice-fab');
  if (page === 'user-dash') {
    renderUserComplaints();
    checkGpsAvailability();
    if (fab) fab.style.display = 'flex';
  } else {
    if (fab) fab.style.display = 'none';
  }
  if (page === 'auth-dash') renderAuthDash();
  if (page === 'admin-dash') renderAdmin();
}

function switchCitTab(t) {
  document.getElementById('cit-form-login').style.display = t === 'login' ? 'block' : 'none';
  document.getElementById('cit-form-signup').style.display = t === 'signup' ? 'block' : 'none';
  document.getElementById('cit-tab-login').className = 'tab-btn' + (t === 'login' ? ' cit-active' : '');
  document.getElementById('cit-tab-signup').className = 'tab-btn' + (t === 'signup' ? ' cit-active' : '');
}

function switchAuthTab(t) {
  document.getElementById('auth-form-login').style.display = t === 'login' ? 'block' : 'none';
  document.getElementById('auth-form-signup').style.display = t === 'signup' ? 'block' : 'none';
  document.getElementById('auth-tab-login').className = 'tab-btn' + (t === 'login' ? ' auth-active' : '');
  document.getElementById('auth-tab-signup').className = 'tab-btn' + (t === 'signup' ? ' auth-active' : '');
}

function initials(name) {
  return (name || '').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'U';
}

function doLogin() {
  const role = currentUser;
  const email = (document.getElementById(role === 'citizen' ? 'cit-login-email' : 'auth-login-email').value || '').trim().toLowerCase();
  const pass = document.getElementById(role === 'citizen' ? 'cit-login-pass' : 'auth-login-pass').value || '';
  if (!email || !pass) { showToast('⚠️ Enter your email and password.'); return; }
  const acct = accounts[email];
  if (!acct || acct.password !== pass || acct.role !== role) {
    showToast('❌ No matching account — try Create Account below.');
    return;
  }
  if (role === 'authority') currentDept = document.getElementById('dept-select').value || acct.dept;
  startSession(email, acct, role);
}

function doSignup(role) {
  const name = (document.getElementById(role === 'citizen' ? 'cit-su-name' : 'auth-su-name').value || '').trim();
  const email = (document.getElementById(role === 'citizen' ? 'cit-su-email' : 'auth-su-email').value || '').trim().toLowerCase();
  const pass = document.getElementById(role === 'citizen' ? 'cit-su-pass' : 'auth-su-pass').value || '';
  if (!name || !email || !pass) { showToast('⚠️ Fill in every field to create an account.'); return; }
  const dept = role === 'authority' ? document.getElementById('su-dept').value : undefined;
  const empId = role === 'authority' ? (document.getElementById('auth-su-empid').value || '') : undefined;
  accounts[email] = { password: pass, name, role, dept, empId };
  saveAccounts();
  showToast('🎉 Account created! Welcome to Enviryx.');
  if (role === 'authority') currentDept = dept;
  setTimeout(() => startSession(email, accounts[email], role), 800);
}

function startSession(email, acct, role) {
  currentUser = role;
  session = { email, name: acct.name, role, dept: acct.dept || currentDept };
  saveJSON('enviryx_session', session);
  applySessionToUI();
  goTo(role === 'citizen' ? 'user-dash' : 'auth-dash');
}

function applySessionToUI() {
  if (!session) return;
  if (session.role === 'citizen') {
    const nameSpan = document.getElementById('u-name');
    const avatar = document.getElementById('u-avatar');
    if (nameSpan) nameSpan.textContent = session.name || 'Citizen';
    if (avatar) avatar.textContent = initials(session.name);
  } else {
    currentDept = session.dept || currentDept;
  }
}

function doLogout() {
  session = null;
  saveJSON('enviryx_session', null);
  showToast('👋 Logged out safely.');
  setTimeout(() => goTo('landing'), 700);
}

// ══════════════════════════════════════════════
// GPS
// ══════════════════════════════════════════════
function checkGpsAvailability() {
  const banner = document.getElementById('gps-banner');
  const msg = document.getElementById('gps-banner-msg');
  if (!navigator.geolocation) {
    banner.style.display = 'flex';
    msg.textContent = '❌ GPS not supported on your device/browser.';
  } else if (navigator.permissions) {
    navigator.permissions.query({name: 'geolocation'}).then(r => {
      banner.style.display = r.state === 'denied' ? 'flex' : 'none';
      if (r.state === 'denied') msg.textContent = '⚠️ GPS is blocked. Enable Location in browser settings.';
      r.onchange = () => checkGpsAvailability();
    }).catch(() => { banner.style.display = 'none'; });
  } else { banner.style.display = 'none'; }
}

function geoTag() {
  const btn = document.getElementById('geo-btn'),
    btnText = document.getElementById('geo-btn-text'),
    btnIcon = document.getElementById('geo-btn-icon'),
    result = document.getElementById('geo-result'),
    banner = document.getElementById('gps-banner'),
    bannerMsg = document.getElementById('gps-banner-msg'),
    mapLink = document.getElementById('geo-map-link');
  if (!navigator.geolocation) { banner.style.display = 'flex'; bannerMsg.textContent = '❌ GPS not available.'; return; }
  btn.disabled = true; btnIcon.textContent = '⏳'; btnText.textContent = 'Fetching GPS…';
  result.className = 'geo-result loading'; result.textContent = '⏳ Requesting location…';
  mapLink.style.display = 'none';
  navigator.geolocation.getCurrentPosition(
    async pos => {
      const lat = pos.coords.latitude.toFixed(6), lon = pos.coords.longitude.toFixed(6);
      geoCoords = {lat, lon}; banner.style.display = 'none';
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`, {headers: {'Accept-Language': 'en', 'User-Agent': 'EnviryxApp/1.0'}});
        const d = await r.json();
        document.getElementById('r-location').value = d.display_name || `${lat}° N, ${lon}° E`;
      } catch(e) { document.getElementById('r-location').value = `${lat}° N, ${lon}° E`; }
      result.className = 'geo-result ok'; result.textContent = `✅ GPS Tagged: ${lat}° N, ${lon}° E`;
      mapLink.href = `https://www.google.com/maps?q=${lat},${lon}`; mapLink.style.display = 'inline-block';
      const iframe = document.getElementById('map-iframe');
      iframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${parseFloat(lon)-0.005},${parseFloat(lat)-0.005},${parseFloat(lon)+0.005},${parseFloat(lat)+0.005}&layer=mapnik&marker=${lat},${lon}`;
      document.getElementById('geo-map-embed').style.display = 'block';
      geoTagged = true; btn.disabled = false; btnIcon.textContent = '✅'; btnText.textContent = 'Location Captured';
    },
    err => {
      btn.disabled = false; btnIcon.textContent = '📡'; btnText.textContent = 'Use My GPS Location';
      result.className = 'geo-result err'; banner.style.display = 'flex';
      const msgs = {1: ['❌ Location access denied.', '🔒 Enable Location in browser settings.'], 2: ['❌ GPS signal not found.', '📶 Move to an open area.'], 3: ['⏱️ GPS timed out. Try again.', '⏱️ GPS timed out.']};
      const m = msgs[err.code] || ['❌ Location error.', 'Unknown GPS error.'];
      result.textContent = m[0]; document.getElementById('gps-banner-msg').textContent = m[1];
    },
    {enableHighAccuracy: true, timeout: 12000, maximumAge: 0}
  );
}

// ══════════════════════════════════════════════
// UPLOAD POPUP
// ══════════════════════════════════════════════
function openUploadPopup() { document.getElementById('upload-popup').classList.add('open'); document.getElementById('popup-overlay').classList.add('open'); }
function closeUploadPopup() { document.getElementById('upload-popup').classList.remove('open'); document.getElementById('popup-overlay').classList.remove('open'); }
function triggerCamera() { closeUploadPopup(); setTimeout(() => document.getElementById('file-camera').click(), 100); }
function triggerGallery() { closeUploadPopup(); setTimeout(() => document.getElementById('file-gallery').click(), 100); }
function triggerFiles() { closeUploadPopup(); setTimeout(() => document.getElementById('file-files').click(), 100); }

function handleFiles(input) {
  const files = Array.from(input.files);
  if (!files.length) return;
  const src = input.id.replace('file-', '');
  files.forEach(file => {
    const it = {name: file.name, url: null, src, fx: null, pending: true};
    attachedImages.push(it);
    fxAnalyze(file, src).then(r => {
      it.fx = r; it.url = r.url; it.pending = false; renderPreviews();
      if (r.verdict === 'reject') showToast('🚫 ' + file.name + ' looks AI-generated or fake — tap it for the report');
    });
  });
  renderPreviews();
  input.value = ''; showToast(`🔍 Checking ${files.length} file${files.length > 1 ? 's' : ''} for AI / fake content…`);
}

function renderPreviews() {
  const container = document.getElementById('img-previews'),
    status = document.getElementById('upload-status'),
    zone = document.getElementById('upload-zone');
  if (!attachedImages.length) {
    container.innerHTML = ''; status.textContent = '';
    zone.innerHTML = '<div class="upload-icon">📷</div><div>Tap to add photos</div><div style="font-size:0.72rem;color:rgba(255,255,255,0.3)">Camera · Gallery · Files</div>';
    return;
  }
  zone.innerHTML = `<div style="font-size:1.5rem">📎</div><div style="font-size:0.82rem;color:var(--g1)">${attachedImages.length} file${attachedImages.length > 1 ? 's' : ''} attached — tap to add more</div>`;
  container.innerHTML = attachedImages.map((img, i) => {
    const v = img.pending ? 'wait' : (img.fx ? img.fx.verdict : '');
    const b = {wait: '⏳', authentic: '✓', review: '!', reject: '✕'}[v] || '';
    return `
    <div class="img-thumb-wrap fx-${v}" title="${img.pending ? 'Checking…' : 'Tap for authenticity report'}" onclick="${img.fx ? `openFx(fxReportHTML([attachedImages[${i}].fx]))` : ''}">
      ${img.url ? `<img class="img-thumb" src="${img.url}" alt="${img.name}">` : `<div class="img-thumb" style="display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);font-size:1.2rem">📄</div>`}
      <span class="fx-badge">${b}</span>
      <button class="img-remove" onclick="event.stopPropagation();removeImage(${i})">✕</button>
    </div>`;
  }).join('');
  const bad = attachedImages.filter(i => i.fx && i.fx.verdict === 'reject').length;
  status.textContent = attachedImages.some(i => i.pending) ? '🔍 Running authenticity checks…'
    : bad ? `🚫 ${bad} photo${bad > 1 ? 's' : ''} flagged as AI/fake — remove ${bad > 1 ? 'them' : 'it'} to submit.`
    : `${attachedImages.length} photo${attachedImages.length > 1 ? 's' : ''} checked and ready to send.`;
}

function removeImage(i) { attachedImages.splice(i, 1); renderPreviews(); }

// ══════════════════════════════════════════════
// SUBMIT REPORT (manual form)
// ══════════════════════════════════════════════
function submitReport() {
  const cat = document.getElementById('r-category').value,
    pri = document.getElementById('r-priority').value,
    desc = document.getElementById('r-desc').value,
    loc = document.getElementById('r-location').value || 'Location not specified',
    name = document.getElementById('r-name').value || 'Anonymous',
    ward = document.getElementById('r-ward').value || '—';
  if (!desc.trim()) { showToast('⚠️ Please add a description.'); return; }
  if (attachedImages.some(i => i.pending)) { showToast('⏳ Evidence check still running…'); return; }
  if (attachedImages.some(i => i.fx && i.fx.verdict === 'reject')) { showToast('🚫 Remove the photos flagged as AI/fake before submitting.'); return; }
  if (!document.getElementById('r-declare').checked) { showToast('☑️ Please tick the genuineness declaration.'); return; }
  if (isBlocked()) { showToast('⛔ Your account is blocked from filing complaints. Contact the admin.'); return; }
  const c = {
    id: nextId++, cat,
    title: catMap[cat]?.label + ' reported',
    desc, loc, priority: pri, status: 'pending',
    date: new Date().toISOString().slice(0, 10), dept: catMap[cat]?.dept || 'waste', images: attachedImages.length,
    name, ward
  };
  Object.assign(c, fxSummarize(attachedImages, desc));
  c.by = session && session.email; logAct('Filed complaint #' + c.id + ' (' + (catMap[cat]?.label || cat) + ')');
  complaints.unshift(c);
  saveComplaints();
  renderUserComplaints(); updateUserStats();
  document.getElementById('r-desc').value = '';
  document.getElementById('r-location').value = '';
  document.getElementById('r-name').value = '';
  document.getElementById('r-ward').value = '';
  document.getElementById('geo-result').className = 'geo-result';
  document.getElementById('geo-result').textContent = '';
  document.getElementById('geo-map-link').style.display = 'none';
  document.getElementById('geo-map-embed').style.display = 'none';
  document.getElementById('geo-btn-icon').textContent = '📡';
  document.getElementById('geo-btn-text').textContent = 'Use My GPS Location';
  document.getElementById('r-declare').checked = false;
  attachedImages = []; geoTagged = false; geoCoords = null;
  renderPreviews();
  showToast('✅ Complaint sent to ' + (deptLabels[catMap[cat]?.dept] || 'Authority') + '!' + (c.verify === 'flagged' ? ' Flagged for officer verification.' : ''));
}

// ══════════════════════════════════════════════
// CITIZEN COMPLAINTS LIST
// ══════════════════════════════════════════════
function renderUserComplaints() {
  renderNotice();
  const el = document.getElementById('user-complaints');
  const filter = document.getElementById('cit-filter')?.value || 'all';
  let data = complaints;
  if (filter !== 'all') data = data.filter(c => c.status === filter);
  if (!data.length) {
    el.innerHTML = '<div class="empty-state"><div class="empty-icon">📭</div><p>No complaints found in this filter.</p></div>';
    updateUserStats(); return;
  }
  el.innerHTML = data.map(c => `
    <div class="complaint-item">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="font-size:2rem">${catMap[c.cat]?.icon || '❓'}</div>
        <div class="complaint-info">
          <h4>${c.title}${c.voiceComplaint ? ' 🎙️' : ''}</h4>
          <p>${c.loc} · ${c.date}</p>
          ${c.ward ? `<p>🏘️ ${c.ward}</p>` : ''}
          <p style="margin-top:4px">${c.desc.length > 70 ? c.desc.slice(0,70) + '…' : c.desc}</p>
          ${c.images ? `<p style="margin-top:4px;color:var(--g2)">📎 ${c.images} file${c.images > 1 ? 's' : ''} attached</p>` : ''}
          ${fxPill(c)}
          ${c.voiceLog ? `<div class="voice-transcript-card"><b>Voice Conversation:</b> ${c.voiceLog.length > 120 ? c.voiceLog.slice(0,120)+'…' : c.voiceLog}</div>` : ''}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        <span class="badge ${statusBadgeClass(c.status)}">${statusLabel(c.status)}</span>
        <span class="badge badge-blue">${catMap[c.cat]?.label || c.cat}</span>
        <span class="badge" style="background:rgba(255,255,255,0.05);color:rgba(255,255,255,0.3);font-size:0.65rem">ID #${c.id}</span>
      </div>
    </div>`).join('');
  updateUserStats();
}

function updateUserStats() {
  document.getElementById('stat-total').textContent = complaints.length;
  document.getElementById('stat-urgent').textContent = complaints.filter(c => c.priority === 'urgent' && !isClosed(c)).length;
  document.getElementById('stat-pending').textContent = complaints.filter(c => c.status === 'in-progress').length;
  document.getElementById('stat-resolved').textContent = complaints.filter(c => c.status === 'resolved').length;
}

function statusBadgeClass(s) { return s === 'rejected' ? 'badge-red' : s === 'resolved' ? 'badge-green' : s === 'in-progress' ? 'badge-yellow' : 'badge-yellow'; }
function statusLabel(s) { return s === 'rejected' ? '🚫 Rejected' : s === 'resolved' ? '✅ Resolved' : s === 'in-progress' ? '🔄 In Progress' : '⏳ Pending'; }

// ══════════════════════════════════════════════
// AUTHORITY DASHBOARD
// ══════════════════════════════════════════════
let authFilter = 'all';

function renderAuthDash() {
  const dept = currentDept;
  document.getElementById('auth-dept-badge').textContent = deptLabels[dept] || dept;
  document.getElementById('auth-dept-name').textContent = deptLabels[dept] || dept;
  const mine = complaints.filter(c => c.dept === dept);
  document.getElementById('auth-urgent-cnt').textContent = mine.filter(c => c.priority === 'urgent' && !isClosed(c)).length;
  document.getElementById('auth-pending-cnt').textContent = mine.filter(c => !isClosed(c)).length;
  document.getElementById('auth-resolved-cnt').textContent = mine.filter(c => c.status === 'resolved').length;
  document.getElementById('auth-total-cnt').textContent = mine.length;
  renderAuthComplaints();
}

function filterAuth(f, btn) {
  authFilter = f;
  document.querySelectorAll('.pri-tab').forEach(b => b.classList.remove('active-tab'));
  btn.classList.add('active-tab');
  renderAuthComplaints();
}

function renderAuthComplaints() {
  const dept = currentDept;
  const search = (document.getElementById('auth-search')?.value || '').toLowerCase();
  let mine = complaints.filter(c => c.dept === dept);
  if (authFilter === 'urgent') mine = mine.filter(c => c.priority === 'urgent' && !isClosed(c));
  else if (authFilter === 'pending') mine = mine.filter(c => !isClosed(c));
  else if (authFilter === 'resolved') mine = mine.filter(c => c.status === 'resolved');
  else if (authFilter === 'flagged') mine = mine.filter(c => c.verify === 'flagged' && !isClosed(c));
  if (search) mine = mine.filter(c =>
    c.title.toLowerCase().includes(search) ||
    c.desc.toLowerCase().includes(search) ||
    c.loc.toLowerCase().includes(search) ||
    String(c.id).includes(search)
  );
  const container = document.getElementById('auth-complaints-container');
  if (!mine.length) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📂</div><p>No complaints match this filter.</p></div>';
    return;
  }
  const cats = [...new Set(mine.map(c => c.cat))];
  container.innerHTML = cats.map(cat => {
    const group = mine.filter(c => c.cat === cat);
    return `<div class="category-section">
      <div class="cat-header">
        <span style="font-size:1.4rem">${catMap[cat]?.icon || '❓'}</span>
        <h3>${catMap[cat]?.label || cat}</h3>
        <span class="cat-count">${group.length} complaint${group.length > 1 ? 's' : ''}</span>
      </div>
      <div class="auth-grid">${group.map(c => authCard(c)).join('')}</div>
    </div>`;
  }).join('<div class="section-divider"></div>');
}

function authCard(c) {
  const cl = isClosed(c) ? 'card-resolved' : c.priority === 'urgent' ? 'card-urgent' : 'card-pending';
  const pr = c.status === 'rejected' ? '🚫 Rejected' : c.status === 'resolved' ? '🟢 Resolved' : c.priority === 'urgent' ? '🔴 Urgent' : '🟡 Must Solve';
  return `<div class="auth-complaint-card ${cl}">
    <div class="card-header">
      <div>
        <div class="card-cat">${catMap[c.cat]?.icon || '❓'} ${catMap[c.cat]?.label || c.cat}${c.voiceComplaint ? ' 🎙️ Voice' : ''}</div>
        <div class="card-title">${c.title}</div>
      </div>
      <span class="badge ${c.status === 'rejected' ? 'badge-red' : c.status === 'resolved' ? 'badge-green' : c.priority === 'urgent' ? 'badge-red' : 'badge-yellow'}">${pr}</span>
    </div>
    <p style="font-size:0.8rem;color:rgba(255,255,255,0.58);line-height:1.55">${c.desc}</p>
    <div class="card-meta">
      <span class="meta-pill">📅 ${c.date}</span>
      <span class="meta-pill">ID #${c.id}</span>
      ${c.images ? `<span class="meta-pill">📎 ${c.images} file${c.images > 1 ? 's' : ''}</span>` : ''}
      ${c.name ? `<span class="meta-pill">👤 ${c.name}</span>` : ''}
      ${c.ward ? `<span class="meta-pill">🏘️ ${c.ward}</span>` : ''}
      ${c.lang ? `<span class="meta-pill">🌐 ${langContent[c.lang]?.name || c.lang}</span>` : ''}
      ${c.assignedTo ? `<span class="meta-pill">🔧 ${c.assignedTo}</span>` : ''}
    </div>
    <div class="card-location">📍 ${c.loc}</div>
    ${fxPill(c)}
    ${(c.flags && c.flags.length && !isClosed(c)) ? `<div class="fx-flags">${c.flags.slice(0, 3).map(f => '<div>• ' + esc(f) + '</div>').join('')}</div>` : ''}
    ${c.note ? `<div style="font-size:0.74rem;color:var(--g2);margin-top:6px;background:rgba(47,217,196,0.06);padding:6px 10px;border-radius:8px">📝 ${c.note}</div>` : ''}
    ${c.voiceLog ? `<div class="voice-transcript-card" style="margin-top:8px"><b>Voice Record:</b> ${c.voiceLog.length > 150 ? c.voiceLog.slice(0,150) + '…' : c.voiceLog}</div>` : ''}
    ${!isClosed(c) ? `
      <div class="card-actions">
        <button class="act-btn" onclick="updateStatus(${c.id},'in-progress')">🔄 Progress</button>
        <button class="act-btn assign" onclick="openAssignModal(${c.id})">👤 Assign</button>
        <button class="act-btn resolve" onclick="updateStatus(${c.id},'resolved')">✅ Resolve</button>
        ${c.verify === 'flagged' ? `<button class="act-btn" onclick="setVerify(${c.id},'confirmed')">✔ Evidence OK</button><button class="act-btn" style="border-color:rgba(255,107,107,.35);color:#ff6b6b" onclick="setVerify(${c.id},'rejected')">🚫 Reject as fake</button>` : ''}
      </div>` : `<div style="font-size:0.73rem;color:var(--g1);margin-top:8px">${c.status === 'rejected' ? '🚫 Rejected — evidence judged fake' : '✓ Complaint resolved'}</div>`}
  </div>`;
}

function updateStatus(id, st) {
  const c = complaints.find(x => x.id === id);
  if (c) { c.status = st; if (st === 'resolved') { c.resolvedBy = (session && session.name) || deptLabels[c.dept]; c.resolvedAt = today(); } logAct((st === 'resolved' ? 'Resolved' : 'Marked in progress') + ' complaint #' + id); }
  saveComplaints();
  renderAuthDash();
  showToast(st === 'resolved' ? '✅ Marked as Resolved!' : '🔄 Status updated to In Progress');
}

// ══════════════════════════════════════════════
// ASSIGN MODAL
// ══════════════════════════════════════════════
function openAssignModal(id) {
  assignTargetId = id;
  document.getElementById('assign-officer').value = '';
  document.getElementById('assign-note').value = '';
  document.getElementById('assign-modal').classList.add('open');
}
function closeAssignModal() { document.getElementById('assign-modal').classList.remove('open'); assignTargetId = null; }
function confirmAssign() {
  const officer = document.getElementById('assign-officer').value;
  const note = document.getElementById('assign-note').value;
  const c = complaints.find(x => x.id === assignTargetId);
  if (c) { if (officer) c.assignedTo = officer; if (note) c.note = note; c.status = 'in-progress'; logAct('Assigned #' + c.id + (officer ? ' to ' + officer : ' (note added)')); }
  saveComplaints();
  closeAssignModal(); renderAuthDash();
  showToast(officer ? `👤 Assigned to ${officer}!` : '📝 Note added.');
}

// ══════════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════════
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.style.display = 'block';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.style.display = 'none', 2800);
}

// ══════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════
function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

// ══════════════════════════════════════════════
// EVIDENCE AUTHENTICITY — GAN / AI-image forensics (runs fully on-device)
// Signals: AI metadata, camera EXIF, GAN spectral peaks (FFT), sensor noise,
// edit/splice scan (ELA), photo age, photo-vs-reported GPS, reused photos, text spam.
// Heuristic screening: suspicious items go to an officer, nothing is "proven".
// ══════════════════════════════════════════════
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const isClosed = c => c.status === 'resolved' || c.status === 'rejected';
const fxKm = (a, b) => { const r = Math.PI/180, dl = (b.lat-a.lat)*r, dn = (b.lon-a.lon)*r,
  x = Math.sin(dl/2)**2 + Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2; return 12742*Math.asin(Math.sqrt(x)); };
const fxLoad = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

function fxExif(buf) {
  const v = new DataView(buf); if (v.byteLength < 12 || v.getUint16(0) !== 0xFFD8) return null;
  let o = 2;
  while (o < v.byteLength - 10) {
    const m = v.getUint16(o), l = v.getUint16(o+2);
    if (m === 0xFFE1 && v.getUint32(o+4) === 0x45786966) return fxTiff(v, o+10);
    if ((m & 0xFF00) !== 0xFF00) break;
    o += 2 + l;
  }
  return null;
}
function fxTiff(v, t) {
  const le = v.getUint16(t) === 0x4949, g16 = p => v.getUint16(p, le), g32 = p => v.getUint32(p, le);
  const str = (p, n) => { let s = ''; for (let i = 0; i < n-1; i++) { const c = v.getUint8(p+i); if (!c) break; s += String.fromCharCode(c); } return s; };
  const ifd = (p, out) => { const n = g16(p);
    for (let i = 0; i < n; i++) { const e = p+2+i*12, tag = g16(e), type = g16(e+2), cnt = g32(e+4);
      const vo = ((type === 2 && cnt > 4) || type === 5) ? t + g32(e+8) : e+8; let val;
      if (type === 2) val = str(vo, cnt);
      else if (type === 5) { val = []; for (let k = 0; k < cnt && k < 3; k++) val.push(g32(vo+k*8) / (g32(vo+k*8+4) || 1)); }
      else if (type === 3) val = g16(e+8); else val = g32(e+8);
      out[tag] = val; } };
  const a = {}, b = {}, c = {};
  ifd(t + g32(t+4), a);
  if (a[0x8769]) ifd(t + a[0x8769], b);
  if (a[0x8825]) ifd(t + a[0x8825], c);
  return {make: a[0x010F], model: a[0x0110], software: a[0x0131], date: b[0x9003] || a[0x0132], gps: c};
}

function fxFFT(re, im, n) {
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) { const a = -2*Math.PI/len, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < n; i += len) { let cr = 1, ci = 0;
      for (let k = 0; k < len/2; k++) { const u = i+k, w = u+len/2, tr = re[w]*cr - im[w]*ci, ti = re[w]*ci + im[w]*cr;
        re[w] = re[u]-tr; im[w] = im[u]-ti; re[u] += tr; im[u] += ti; const t = cr*wr - ci*wi; ci = cr*wi + ci*wr; cr = t; } } }
}
// Counts isolated high-frequency spikes in the 2-D spectrum — the periodic fingerprint left by GAN / upsampling layers.
function fxSpikes(g, S) {
  const re = new Float32Array(S*S), im = new Float32Array(S*S), half = S/2;
  for (let y = 0; y < S; y++) { const wy = .5 - .5*Math.cos(2*Math.PI*y/(S-1));
    for (let x = 0; x < S; x++) re[y*S+x] = g[y*S+x] * wy * (.5 - .5*Math.cos(2*Math.PI*x/(S-1))); }
  for (let y = 0; y < S; y++) fxFFT(re.subarray(y*S, (y+1)*S), im.subarray(y*S, (y+1)*S), S);
  const cr = new Float32Array(S), ci = new Float32Array(S);
  for (let x = 0; x < S; x++) { for (let y = 0; y < S; y++) { cr[y] = re[y*S+x]; ci[y] = im[y*S+x]; }
    fxFFT(cr, ci, S); for (let y = 0; y < S; y++) { re[y*S+x] = cr[y]; im[y*S+x] = ci[y]; } }
  const sum = new Float64Array(half), cnt = new Float64Array(half), grid = v => { const m = Math.abs(v) % 32; return m <= 1 || m >= 31; };
  const pos = (y, x) => { const fy = y < half ? y : y-S, fx = x < half ? x : x-S; return [fx, fy, Math.round(Math.hypot(fx, fy))]; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const r = pos(y, x)[2]; if (r > 0 && r < half) { sum[r] += re[y*S+x]**2 + im[y*S+x]**2; cnt[r]++; } }
  let n = 0;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const [fx, fy, r] = pos(y, x);
    if (r < 48 || r >= half || Math.min(Math.abs(fx), Math.abs(fy)) < 4 || grid(fx) || grid(fy)) continue;
    if (re[y*S+x]**2 + im[y*S+x]**2 > 12 * sum[r] / cnt[r]) n++; }
  return n;
}

function fxFinish(r, score) {
  r.score = Math.max(0, Math.min(100, Math.round(score)));
  r.verdict = r.score >= 70 ? 'authentic' : r.score >= 40 ? 'review' : 'reject';
  r.flags = r.checks.filter(c => c.s !== 'ok').map(c => c.d);
  return r;
}
function fxDup(h) {
  if (!h) return null; const pool = [];
  complaints.forEach(c => (c.forensics || []).forEach(f => f.hash && pool.push({h: f.hash, id: c.id})));
  attachedImages.forEach(i => i.fx && i.fx.hash && pool.push({h: i.fx.hash, id: null}));
  for (const p of pool) { let d = 0; for (let k = 0; k < 64; k++) if (p.h[k] !== h[k]) d++; if (d <= 6) return p; }
  return null;
}

async function fxAnalyze(file, src) {
  const checks = []; let score = 100;
  const add = (l, s, d, p) => { checks.push({l, s, d}); score -= p || 0; };
  const r = {name: file.name, src, url: null, hash: null, gps: null, checks};
  if (!file.type.startsWith('image/')) {
    add('Media type', 'warn', (file.type.startsWith('video/') ? 'Video' : 'File') + ' can’t be pixel-checked in the browser — sent for manual verification', 35);
    return fxFinish(r, score);
  }
  r.url = URL.createObjectURL(file);
  let head; try { head = await file.slice(0, 262144).arrayBuffer(); } catch (e) { head = new ArrayBuffer(0); }
  const txt = new TextDecoder('latin1').decode(head).toLowerCase();
  const gen = ['midjourney','dall-e','stable diffusion','firefly','trainedalgorithmicmedia','openai','dreamstudio','leonardo.ai','comfyui','novelai','sampler:','cfg scale'].find(k => txt.includes(k));
  if (gen) add('AI metadata', 'bad', 'File metadata carries an AI-generator signature (“' + gen + '”)', 90);
  else add('AI metadata', 'ok', 'No AI-generator signature in file metadata');
  let ex = null; try { ex = fxExif(head); } catch (e) {}
  if (ex && (ex.make || ex.model)) add('Camera data', 'ok', 'Shot on ' + [ex.make, ex.model].filter(Boolean).join(' '));
  else add('Camera data', 'warn', 'No camera make/model — typical of AI images, screenshots and web downloads', 14);
  if (ex && /photoshop|gimp|canva|pixlr/i.test(ex.software || '')) add('Editing software', 'warn', 'Edited with ' + ex.software, 22);
  const dm = ex && ex.date && String(ex.date).match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/);
  if (dm) { const days = (Date.now() - new Date(+dm[1], dm[2]-1, +dm[3], +dm[4], +dm[5])) / 864e5;
    if (days > 3) add('Photo age', 'warn', 'Photo was taken ' + Math.round(days) + ' days ago, not when reporting', 14);
    else add('Photo age', 'ok', 'Taken recently'); }
  if (ex && ex.gps && ex.gps[2] && ex.gps[4]) {
    const cv = (a, ref) => (a[0] + a[1]/60 + a[2]/3600) * (/[SW]/.test(ref) ? -1 : 1);
    r.gps = {lat: cv(ex.gps[2], ex.gps[1]), lon: cv(ex.gps[4], ex.gps[3])};
    add('Photo location', 'ok', 'GPS found in photo — compared with the reported location on submit');
  }
  let img; try { img = await fxLoad(r.url); } catch (e) { add('Decode', 'bad', 'File is not a readable image', 60); return fxFinish(r, score); }
  const W = img.naturalWidth, H = img.naturalHeight;
  if (W % 64 === 0 && H % 64 === 0 && !(ex && ex.make)) add('Dimensions', 'warn', W + '×' + H + ' matches common AI output sizes', 18);
  // perceptual hash (dHash) for reuse detection
  const hc = document.createElement('canvas'); hc.width = 9; hc.height = 8;
  const hx = hc.getContext('2d'); hx.drawImage(img, 0, 0, 9, 8); const hd = hx.getImageData(0, 0, 9, 8).data;
  const lum = (y, x) => hd[(y*9+x)*4] + hd[(y*9+x)*4+1] + hd[(y*9+x)*4+2];
  let bits = ''; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += lum(y, x) > lum(y, x+1) ? 1 : 0;
  r.hash = bits;
  const dup = fxDup(bits);
  if (dup) add('Photo reuse', 'bad', dup.id ? 'Same photo already used in complaint #' + dup.id : 'Same photo attached twice', 40);
  const S = 256;
  if (W < S || H < S) add('Pixel analysis', 'warn', 'Image under 256 px — too small for reliable forensics', 12);
  else {
    const cv = document.createElement('canvas'); cv.width = S; cv.height = S;
    const cx = cv.getContext('2d', {willReadFrequently: true});
    cx.drawImage(img, ((W-S) >> 1) & ~7, ((H-S) >> 1) & ~7, S, S, 0, 0, S, S);
    const d1 = cx.getImageData(0, 0, S, S).data, g = new Float32Array(S*S);
    for (let i = 0; i < S*S; i++) g[i] = .299*d1[i*4] + .587*d1[i*4+1] + .114*d1[i*4+2];
    const pk = fxSpikes(g, S);
    add('GAN spectral artifacts', pk >= 8 ? 'warn' : 'ok', pk >= 8 ? 'Periodic frequency peaks typical of GAN / upsampled images' : 'No periodic upsampling peaks', pk >= 8 ? 25 : 0);
    const B = 32, bs = [];
    for (let by = 0; by < S; by += B) for (let bx = 0; bx < S; bx += B) { let s = 0, s2 = 0, n = 0;
      for (let y = by+1; y < by+B-1; y++) for (let x = bx+1; x < bx+B-1; x++) { const p = y*S+x,
        m = (g[p-1]+g[p+1]+g[p-S]+g[p+S]+g[p-S-1]+g[p-S+1]+g[p+S-1]+g[p+S+1]+g[p]) / 9, e = g[p]-m; s += e; s2 += e*e; n++; }
      bs.push(Math.sqrt(Math.max(0, s2/n - (s/n)**2))); }
    const nm = bs.reduce((a, b) => a+b) / bs.length;
    add('Sensor noise', nm < .7 ? 'warn' : 'ok', nm < .7 ? 'Unnaturally smooth — real camera sensors leave grain' : 'Natural sensor-like grain', nm < .7 ? 14 : 0);
    try {
      const im2 = await fxLoad(cv.toDataURL('image/jpeg', .9));
      cx.clearRect(0, 0, S, S); cx.drawImage(im2, 0, 0);
      const d2 = cx.getImageData(0, 0, S, S).data, el = [];
      for (let by = 0; by < S; by += 16) for (let bx = 0; bx < S; bx += 16) { let s = 0;
        for (let y = by; y < by+16; y++) for (let x = bx; x < bx+16; x++) { const p = (y*S+x)*4; s += Math.abs(d1[p]-d2[p]) + Math.abs(d1[p+1]-d2[p+1]) + Math.abs(d1[p+2]-d2[p+2]); }
        el.push(s/768); }
      const med = [...el].sort((a, b) => a-b)[el.length >> 1], hot = el.filter(v => v > Math.max(3, med*3)).length / el.length;
      add('Edit / splice scan', hot > .15 ? 'warn' : 'ok', hot > .15 ? 'Uneven compression — regions may be pasted or retouched' : 'Compression looks uniform', hot > .15 ? 14 : 0);
    } catch (e) {}
  }
  return fxFinish(r, score);
}

function fxTextChecks(desc) {
  const f = [], t = (desc || '').trim().toLowerCase(), w = t.split(/\s+/).filter(Boolean), set = new Set(w);
  if (t.length < 12 || set.size < 3 || /(.)\1{5,}/.test(t)) f.push('Description is too short or looks like spam');
  const dup = complaints.find(c => { const o = new Set((c.desc || '').toLowerCase().split(/\s+/)), i = [...set].filter(x => o.has(x)).length;
    return set.size > 3 && i / (set.size + o.size - i) >= .8; });
  if (dup) f.push('Near-identical to complaint #' + dup.id);
  return f;
}

function fxSummarize(items, desc) {
  const flags = []; let trust = 100;
  items.forEach(i => { const f = i.fx; if (!f) return; trust = Math.min(trust, f.score); f.flags.forEach(x => flags.push(x));
    if (f.gps && geoCoords) { const km = fxKm(f.gps, {lat: +geoCoords.lat, lon: +geoCoords.lon});
      if (km > 1) { flags.push('Photo GPS is ' + km.toFixed(1) + ' km from the reported location'); trust = Math.min(trust, 45); } } });
  fxTextChecks(desc).forEach(x => { flags.push(x); trust = Math.min(trust, 60); });
  return {trust, flags: [...new Set(flags)],
    verify: trust < 70 ? 'flagged' : !items.length ? 'no-evidence' : 'clean',
    forensics: items.filter(i => i.fx).map(i => ({name: i.name, score: i.fx.score, verdict: i.fx.verdict, hash: i.fx.hash, checks: i.fx.checks}))};
}

const FX_COL = {authentic: 'var(--g1)', review: '#ffc107', reject: '#ff6b6b'};
const FX_LAB = {authentic: 'Likely genuine', review: 'Needs review', reject: 'Suspected AI / fake'};
function fxReportHTML(list) {
  const ic = {ok: '✅', warn: '⚠️', bad: '🚫'};
  return list.map(f => `<div class="fx-item"><div class="fx-head"><div class="fx-score" style="color:${FX_COL[f.verdict]}">${f.score}</div>
    <div><b>${FX_LAB[f.verdict]}</b><div class="fx-name">${esc(f.name)}</div></div></div>
    ${f.checks.map(c => `<div class="fx-row"><span>${ic[c.s]}</span><div><b>${c.l}</b><br>${esc(c.d)}</div></div>`).join('')}</div>`).join('');
}
function openFx(html) { document.getElementById('fx-body').innerHTML = html; document.getElementById('fx-modal').classList.add('open'); }
function openFxFor(id) {
  const c = complaints.find(x => x.id === id); if (!c) return;
  const fs = c.forensics || [], extra = (c.flags || []).filter(f => !fs.some(x => x.checks.some(k => k.d === f)));
  openFx(fxReportHTML(fs) + (extra.length ? `<div class="fx-item"><b>Other flags</b>${extra.map(e => `<div class="fx-row"><span>⚠️</span><div>${esc(e)}</div></div>`).join('')}</div>` : ''));
}
function fxPill(c) {
  if (c.verify === 'rejected') return '<span class="fx-pill bad">🚫 Rejected as fake</span>';
  if (c.verify === 'confirmed') return '<span class="fx-pill ok">✅ Verified by officer</span>';
  if (c.verify === 'no-evidence') return '<span class="fx-pill mute">📷 No photo evidence</span>';
  if (!c.verify) return '';
  const m = c.verify === 'clean' ? ['ok', '🛡️ Evidence genuine'] : ['warn', '⚠️ Needs verification'];
  return `<button class="fx-pill ${m[0]}" onclick="openFxFor(${c.id})">${m[1]} · ${c.trust}</button>`;
}
function setVerify(id, v) {
  const c = complaints.find(x => x.id === id); if (!c) return;
  c.verify = v; if (v === 'rejected') { c.status = 'rejected'; c.resolvedBy = (session && session.name) || 'Authority'; c.resolvedAt = today(); }
  logAct((v === 'rejected' ? 'Rejected as fake: #' : 'Verified evidence: #') + id);
  saveComplaints(); renderAuthDash(); renderUserComplaints();
  showToast(v === 'rejected' ? '🚫 Complaint rejected as fake' : '✔ Evidence verified');
}
function exportCsv() {
  const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const rows = complaints.filter(c => c.dept === currentDept);
  const csv = ['ID,Date,Category,Priority,Status,Location,Ward,Name,Evidence check,Trust score,Flags',
    ...rows.map(c => [c.id, c.date, catMap[c.cat]?.label, c.priority, c.status, c.loc, c.ward, c.name, c.verify || '', c.trust ?? '', (c.flags || []).join('; ')].map(q).join(','))].join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv'}));
  a.download = 'enviryx_' + currentDept + '_complaints.csv'; a.click();
}

// ══════════════════════════════════════════════
// ADMIN — oversight of every complaint, citizen and authority
// Demo login: admin@enviryx.gov / admin123 (frontend-only; real auth needs a backend)
// ══════════════════════════════════════════════
const ADMIN = {email: 'admin@enviryx.gov', pass: 'admin123'};
const OFFICERS = ['Officer Kumar', 'Officer Priya', 'Officer Rajan', 'Officer Meena', 'Officer Selvam'];
const SLA_DAYS = {urgent: 1, medium: 3, low: 5};
const today = () => new Date().toISOString().slice(0, 10);
let actLog = loadJSON('enviryx_log', []), blocked = loadJSON('enviryx_blocked', []), siteNotice = loadJSON('enviryx_notice', null);
let adTab = 'overview', adEditId = null;

function logAct(msg) {
  actLog.unshift({t: Date.now(), who: (session && session.name) || 'Citizen', role: (session && session.role) || 'citizen', msg});
  actLog = actLog.slice(0, 200); saveJSON('enviryx_log', actLog);
}
const isBlocked = () => !!(session && blocked.includes(session.email));
const ageDays = c => (Date.now() - new Date(c.date)) / 864e5;
const overdue = c => !isClosed(c) && ageDays(c) > (SLA_DAYS[c.priority] || 3);
const resolver = c => c.status === 'resolved' ? (c.resolvedBy || c.assignedTo || deptLabels[c.dept] + ' (dept.)')
  : c.status === 'rejected' ? 'Rejected by ' + (c.resolvedBy || 'authority')
  : c.assignedTo || (c.status === 'in-progress' ? deptLabels[c.dept] + ' (dept.)' : 'Awaiting assignment');
const officerNames = () => [...new Set([...OFFICERS, ...Object.values(accounts).filter(a => a.role === 'authority').map(a => a.name)])];

function adminLogin() {
  const e = (document.getElementById('adm-email').value || '').trim().toLowerCase(), p = document.getElementById('adm-pass').value || '';
  if (e !== ADMIN.email || p !== ADMIN.pass) { showToast('❌ Wrong admin email or password.'); return; }
  session = {email: e, name: 'Administrator', role: 'admin'}; saveJSON('enviryx_session', session);
  currentUser = 'admin'; logAct('Admin signed in'); goTo('admin-dash');
}
function renderNotice() {
  const el = document.getElementById('notice-bar'); if (!el) return;
  el.style.display = siteNotice ? 'block' : 'none';
  if (siteNotice) el.innerHTML = '📢 <b>Notice from admin:</b> ' + esc(siteNotice.text) + ' <span style="color:var(--muted)">(' + esc(siteNotice.date) + ')</span>';
}

const AD_TABS = [['overview', '📊 Overview'], ['complaints', '📋 All Complaints'], ['officers', '🏛️ Authorities'], ['citizens', '👥 Citizens'], ['log', '🕑 Activity Log'], ['notice', '📢 Announcement']];
function renderAdmin() {
  document.getElementById('ad-tabs').innerHTML = AD_TABS.map(t => `<button class="ad-tab${t[0] === adTab ? ' on' : ''}" onclick="adTab='${t[0]}';renderAdmin()">${t[1]}</button>`).join('');
  const el = document.getElementById('ad-content');
  el.innerHTML = ({overview: adOverview, complaints: adComplaints, officers: adOfficers, citizens: adCitizens, log: adLog, notice: adNotice})[adTab]();
  if (adTab === 'complaints') adRows();
}
const adStat = (n, l, col) => `<div class="stat-card"><div class="stat-num" style="color:${col}">${n}</div><div class="stat-lbl">${l}</div></div>`;
const adBar = (p, col) => `<div class="ad-bar"><i style="width:${p}%;background:${col || 'var(--g1)'}"></i></div>`;

function adOverview() {
  const A = complaints, open = A.filter(c => !isClosed(c)), res = A.filter(c => c.status === 'resolved');
  const dep = Object.keys(deptLabels).map(d => { const m = A.filter(c => c.dept === d), r = m.filter(c => c.status === 'resolved').length;
    return `<tr><td>${deptLabels[d]}</td><td>${m.length}</td><td>${m.filter(c => !isClosed(c)).length}</td><td>${r}</td><td style="color:#ff6b6b">${m.filter(overdue).length}</td><td style="min-width:110px">${adBar(m.length ? r / m.length * 100 : 0)}</td></tr>`; }).join('');
  const cats = Object.keys(catMap).map(k => [k, A.filter(c => c.cat === k).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6), mx = cats[0] ? cats[0][1] : 1;
  const wards = {}; open.forEach(c => { const k = (c.ward || '—') + ' · ' + String(c.loc).split(',').slice(-2)[0].trim(); wards[k] = (wards[k] || 0) + 1; });
  const hot = Object.entries(wards).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return `<div class="stats-row">
    ${adStat(A.length, '📋 Total', 'var(--g2)')}${adStat(open.length, '⏳ Open', '#ffc107')}${adStat(res.length, '✅ Resolved', 'var(--g1)')}
    ${adStat(open.filter(overdue).length, '⏰ Past SLA', '#ff6b6b')}${adStat(A.filter(c => c.verify === 'flagged' && !isClosed(c)).length, '⚠️ Flagged evidence', '#ffc107')}${adStat(A.filter(c => c.status === 'rejected').length, '🚫 Rejected fake', '#ff6b6b')}</div>
  <div class="section-title">Department performance</div>
  <div class="ad-wrap"><table class="ad-tbl"><tr><th>Department</th><th>Total</th><th>Open</th><th>Resolved</th><th>Past SLA</th><th>Resolution rate</th></tr>${dep}</table></div>
  <p class="fx-note">SLA targets: urgent 1 day, medium 3 days, low 5 days from the filing date.</p>
  <div class="ad-two"><div><div class="section-title">Top issue types</div>${cats.map(c => `<div class="ad-line"><span>${catMap[c[0]].icon} ${catMap[c[0]].label}</span><b>${c[1]}</b></div>${adBar(c[1] / mx * 100, 'var(--g2)')}`).join('') || '<p class="fx-note">No data yet.</p>'}</div>
  <div><div class="section-title">Open-complaint hotspots</div>${hot.map(h => `<div class="ad-line"><span>📍 ${esc(h[0])}</span><b>${h[1]}</b></div>`).join('') || '<p class="fx-note">Nothing open.</p>'}</div></div>`;
}

function adComplaints() {
  return `<div class="ad-filters"><input class="search-inp" id="ad-q" placeholder="🔎 Search ID, citizen, ward, location, officer…" oninput="adRows()" style="flex:2;min-width:220px">
    <select class="inp" id="ad-fs" onchange="adRows()"><option value="all">All statuses</option><option value="pending">Pending</option><option value="in-progress">In progress</option><option value="resolved">Resolved</option><option value="rejected">Rejected</option><option value="late">Past SLA</option><option value="flagged">Flagged evidence</option></select>
    <select class="inp" id="ad-fd" onchange="adRows()"><option value="all">All departments</option>${Object.keys(deptLabels).map(d => `<option value="${d}">${deptLabels[d]}</option>`).join('')}</select>
    <button class="act-btn" onclick="exportAllCsv()">⬇ Export CSV</button></div><div id="ad-rows"></div>`;
}
function adRows() {
  const q = (document.getElementById('ad-q').value || '').toLowerCase(), fs = document.getElementById('ad-fs').value, fd = document.getElementById('ad-fd').value;
  const rows = complaints.filter(c => (fd === 'all' || c.dept === fd) &&
    (fs === 'all' || (fs === 'late' ? overdue(c) : fs === 'flagged' ? c.verify === 'flagged' && !isClosed(c) : c.status === fs)) &&
    (!q || [c.id, c.name, c.ward, c.loc, c.title, c.assignedTo, c.resolvedBy].join(' ').toLowerCase().includes(q)));
  const sb = {resolved: 'badge-green', rejected: 'badge-red', 'in-progress': 'badge-yellow', pending: 'badge-yellow'}, pc = {urgent: 'badge-red', medium: 'badge-yellow', low: 'badge-green'};
  document.getElementById('ad-rows').innerHTML = rows.length ? `<div class="ad-wrap"><table class="ad-tbl"><tr><th>ID</th><th>Citizen</th><th>Issue</th><th>Department</th><th>Priority</th><th>Status</th><th>Resolving authority</th><th>Evidence</th><th></th></tr>
    ${rows.map(c => `<tr><td>#${c.id}<br><span class="ad-sub">${esc(c.date)}</span></td><td>${esc(c.name || 'Anonymous')}<br><span class="ad-sub">${esc(c.ward || '')}</span></td>
    <td>${catMap[c.cat]?.icon || '❓'} ${esc(catMap[c.cat]?.label || c.cat)}<br><span class="ad-sub">📍 ${esc(String(c.loc).slice(0, 38))}</span></td><td>${deptLabels[c.dept] || c.dept}</td>
    <td><span class="badge ${pc[c.priority] || 'badge-yellow'}">${c.priority}</span></td><td><span class="badge ${sb[c.status] || 'badge-yellow'}">${c.status}</span>${overdue(c) ? '<br><span class="ad-late">past SLA</span>' : ''}</td>
    <td>${esc(resolver(c))}${c.resolvedAt ? `<br><span class="ad-sub">on ${esc(c.resolvedAt)}</span>` : ''}</td><td>${fxPill(c) || '<span class="ad-sub">—</span>'}</td>
    <td style="white-space:nowrap"><button class="act-btn assign" onclick="openAdEdit(${c.id})">Manage</button> <button class="act-btn" style="color:#ff6b6b" onclick="adDelete(${c.id})">Delete</button></td></tr>`).join('')}</table></div>`
    : '<div class="empty-state"><div class="empty-icon">📂</div><p>No complaints match.</p></div>';
}
function openAdEdit(id) {
  const c = complaints.find(x => x.id === id); if (!c) return; adEditId = id;
  const opt = (arr, cur, blank) => (blank ? `<option value="">${blank}</option>` : '') + arr.map(a => `<option value="${a[0]}"${a[0] === cur ? ' selected' : ''}>${a[1]}</option>`).join('');
  document.getElementById('ad-mtitle').textContent = 'Manage complaint #' + id;
  document.getElementById('ad-dept').innerHTML = opt(Object.entries(deptLabels), c.dept);
  document.getElementById('ad-off').innerHTML = opt(officerNames().map(n => [n, n]), c.assignedTo || '', '— No officer —');
  document.getElementById('ad-pri').innerHTML = opt([['urgent', '🔴 Urgent'], ['medium', '🟡 Medium'], ['low', '🟢 Low']], c.priority);
  document.getElementById('ad-st').innerHTML = opt([['pending', 'Pending'], ['in-progress', 'In progress'], ['resolved', 'Resolved'], ['rejected', 'Rejected']], c.status);
  document.getElementById('ad-modal').classList.add('open');
}
function saveAdEdit() {
  const c = complaints.find(x => x.id === adEditId); if (!c) return;
  const v = id => document.getElementById(id).value, was = c.status;
  c.dept = v('ad-dept'); c.assignedTo = v('ad-off') || undefined; c.priority = v('ad-pri'); c.status = v('ad-st');
  if ((c.status === 'resolved' || c.status === 'rejected') && was !== c.status) { c.resolvedBy = c.assignedTo || 'Administrator'; c.resolvedAt = today(); }
  logAct('Admin updated #' + c.id + ' → ' + deptLabels[c.dept] + ', ' + c.priority + ', ' + c.status + (c.assignedTo ? ', ' + c.assignedTo : ''));
  saveComplaints(); document.getElementById('ad-modal').classList.remove('open'); renderAdmin(); showToast('✔ Complaint #' + c.id + ' updated');
}
function adDelete(id) {
  if (!confirm('Delete complaint #' + id + ' permanently? Use this only for spam or duplicates.')) return;
  complaints = complaints.filter(c => c.id !== id); saveComplaints(); logAct('Admin deleted complaint #' + id); renderAdmin(); showToast('🗑️ Complaint deleted');
}

function adOfficers() {
  const days = c => c.resolvedAt ? Math.max(0, (new Date(c.resolvedAt) - new Date(c.date)) / 864e5) : null;
  const rows = officerNames().map(n => {
    const acct = Object.values(accounts).find(a => a.role === 'authority' && a.name === n), mine = complaints.filter(c => c.assignedTo === n || c.resolvedBy === n);
    const done = mine.filter(c => c.status === 'resolved'), d = done.map(days).filter(x => x !== null);
    return `<tr><td>${esc(n)}${acct ? '' : ' <span class="ad-sub">(roster)</span>'}</td><td>${acct ? deptLabels[acct.dept] || '—' : '—'}</td><td>${mine.filter(c => !isClosed(c)).length}</td><td>${done.length}</td><td>${d.length ? (d.reduce((a, b) => a + b) / d.length).toFixed(1) + ' d' : '—'}</td><td style="color:#ff6b6b">${mine.filter(overdue).length}</td></tr>`; }).join('');
  const unas = complaints.filter(c => !isClosed(c) && !c.assignedTo).length;
  return `<div class="section-title">Authorities &amp; officers</div><div class="ad-wrap"><table class="ad-tbl"><tr><th>Officer</th><th>Department</th><th>Open cases</th><th>Resolved</th><th>Avg. time to resolve</th><th>Past SLA</th></tr>${rows}</table></div>
  <p class="fx-note">${unas} open complaint${unas === 1 ? ' has' : 's have'} no officer assigned — assign them from All Complaints → Manage. Officers who register on the Authority portal appear here automatically.</p>`;
}

function adCitizens() {
  const g = {};
  complaints.forEach(c => { const k = c.by || 'n:' + (c.name || 'Anonymous'); (g[k] = g[k] || {key: k, name: c.name || 'Anonymous', list: []}).list.push(c); });
  Object.entries(accounts).filter(a => a[1].role === 'citizen').forEach(([e, a]) => { g[e] = g[e] || {key: e, name: a.name, list: []}; g[e].email = e; });
  const rows = Object.values(g).sort((a, b) => b.list.length - a.list.length).map(u => {
    const bad = u.list.filter(c => c.status === 'rejected' || c.verify === 'flagged').length, em = u.email || (u.key[1] !== ':' ? u.key : '');
    return `<tr><td>${esc(u.name)}<br><span class="ad-sub">${esc(em || 'no account')}</span></td><td>${u.list.length}</td><td>${u.list.filter(c => !isClosed(c)).length}</td><td>${u.list.filter(c => c.status === 'resolved').length}</td>
    <td style="color:${bad ? '#ff6b6b' : 'inherit'}">${bad}</td><td>${em ? `<button class="act-btn" onclick="toggleBlock('${esc(em)}')">${blocked.includes(em) ? '✅ Unblock' : '⛔ Block'}</button>` : ''}</td></tr>`; }).join('');
  return `<div class="section-title">Citizens</div><div class="ad-wrap"><table class="ad-tbl"><tr><th>Citizen</th><th>Complaints</th><th>Open</th><th>Resolved</th><th>Fake / flagged</th><th>Access</th></tr>${rows}</table></div>
  <p class="fx-note">Blocked citizens can still sign in but cannot file new complaints. Use it for repeat fake or AI-generated submissions.</p>`;
}
function toggleBlock(e) {
  blocked = blocked.includes(e) ? blocked.filter(x => x !== e) : [...blocked, e]; saveJSON('enviryx_blocked', blocked);
  logAct((blocked.includes(e) ? 'Blocked ' : 'Unblocked ') + e); renderAdmin();
}

function adLog() {
  return `<div class="section-title">Activity log</div>` + (actLog.length ? `<div class="ad-wrap"><table class="ad-tbl" style="min-width:560px"><tr><th>When</th><th>Who</th><th>Action</th></tr>${actLog.slice(0, 60).map(l =>
    `<tr><td style="white-space:nowrap">${new Date(l.t).toLocaleString()}</td><td>${esc(l.who)} <span class="ad-sub">${esc(l.role)}</span></td><td>${esc(l.msg)}</td></tr>`).join('')}</table></div>`
    : '<div class="empty-state"><div class="empty-icon">🕑</div><p>Actions on complaints will be recorded here.</p></div>');
}
function adNotice() {
  return `<div class="section-title">Announcement to citizens</div><p class="fx-note">Shown as a banner on every citizen dashboard.</p>
  <textarea class="inp" id="ad-note" rows="3" placeholder="e.g. Heavy rain expected on Monday — report waterlogging with a photo.">${esc(siteNotice ? siteNotice.text : '')}</textarea>
  <div class="card-actions"><button class="act-btn resolve" onclick="publishNotice()">Publish</button><button class="act-btn" onclick="clearNotice()">Remove banner</button></div>`;
}
function publishNotice() {
  const t = document.getElementById('ad-note').value.trim(); if (!t) { showToast('⚠️ Write the announcement first.'); return; }
  siteNotice = {text: t, date: today()}; saveJSON('enviryx_notice', siteNotice); logAct('Published announcement'); showToast('📢 Announcement published');
}
function clearNotice() { siteNotice = null; saveJSON('enviryx_notice', null); logAct('Removed announcement'); renderAdmin(); showToast('Banner removed'); }
function exportAllCsv() {
  const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const csv = ['ID,Date,Citizen,Ward,Category,Department,Priority,Status,Resolving authority,Resolved on,Past SLA,Location,Evidence,Trust score',
    ...complaints.map(c => [c.id, c.date, c.name, c.ward, catMap[c.cat]?.label, deptLabels[c.dept], c.priority, c.status, resolver(c), c.resolvedAt, overdue(c) ? 'yes' : 'no', c.loc, c.verify, c.trust].map(q).join(','))].join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv'})); a.download = 'enviryx_all_complaints.csv'; a.click();
}

// Init
renderUserComplaints();
if (session && session.role) {
  currentUser = session.role;
  if (session.role === 'authority') currentDept = session.dept || currentDept;
  applySessionToUI();
  goTo({citizen: 'user-dash', authority: 'auth-dash', admin: 'admin-dash'}[session.role] || 'landing');
}
