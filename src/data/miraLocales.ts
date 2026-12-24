export type MiraLang = 'en' | 'hi' | 'mr' | 'pa' | 'ml'

export interface MiraLocaleConfig {
  code: MiraLang
  label: string
  nativeLabel: string
  speechLang: string
  title: string
  subtitle: string
  greeting: string
  placeholder: string
  disclaimer: string
  escalationBadge: string
  escalationNote: string
  noDiagnosis: string
  savedTab: string
  chatTab: string
  emptySaved: string
  chips: string[]
  replies: {
    cramps: string
    iron: string
    cycle: string
    products: string
    urgent: string
    fallback: string
  }
}

export const MIRA_LOCALES: Record<MiraLang, MiraLocaleConfig> = {
  en: {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    speechLang: 'en-IN',
    title: 'Talk to Mira',
    subtitle: 'Your AI guide to women’s health',
    greeting:
      "Hi, I'm Mira 💜 Your AI guide to women's health. Ask me about periods, cramps, nutrition, cycle tracking, or menstrual products in simple language.",
    placeholder: 'Ask Mira about your cycle, symptoms, or products...',
    disclaimer: 'AI health information, not a diagnosis.',
    escalationBadge: 'Care Escalation',
    escalationNote:
      'These symptoms deserve prompt attention from a qualified doctor. Please do not ignore severe pain, heavy bleeding, fever, or dizziness.',
    noDiagnosis: 'No diagnosis is made.',
    savedTab: 'Saved',
    chatTab: 'Chat',
    emptySaved: 'Tap the bookmark icon on any Mira reply to save it here for quick reading.',
    chips: [
      'Why do I get period cramps?',
      'Iron-rich foods for periods',
      'What is a normal cycle length?',
      'Compare menstrual products',
      'Severe pain & heavy bleeding',
    ],
    replies: {
      cramps:
        'Period cramps happen when your uterus gently contracts to shed its lining. A warm heating pad, gentle stretching, warm fluids, and iron-rich meals often bring relief. If cramps disrupt school or work, or feel unusually severe, talk with a gynecologist.',
      iron:
        'Spinach (palak), lentils (dal), chickpeas (chana), dates, jaggery, and pomegranate are wonderful sources of iron. Pairing them with vitamin C—like lemon juice, amla, or oranges—helps your body absorb more iron.',
      cycle:
        'A typical menstrual cycle lasts 21 to 35 days, with bleeding usually lasting 3 to 7 days. Every body has its own rhythm—logging start and end dates in Track helps you spot patterns easily.',
      products:
        'Reusable cups and period underwear save money and reduce waste over time, while organic cotton pads and tampons offer convenient disposable options.',
      urgent:
        'Please consult a doctor right away if you soak through a pad or tampon every hour, bleed longer than 7 days, feel faint or feverish, or have sudden sharp pelvic pain.',
      fallback:
        "I'm Mira, your Sakhi Chakra wellness guide. Try keeping note of your symptoms and cycle dates in Track, stay hydrated, and rest when needed. I can also help compare menstrual products or connect you with a doctor.",
    },
  },
  hi: {
    code: 'hi',
    label: 'हिन्दी (Hindi)',
    nativeLabel: 'हिन्दी',
    speechLang: 'hi-IN',
    title: 'मीरा से बात करें',
    subtitle: 'महिला स्वास्थ्य के लिए आपकी AI साथी',
    greeting:
      'नमस्ते, मैं मीरा हूँ 💜 महिला स्वास्थ्य के लिए आपकी AI साथी। पीरियड्स, ऐंठन, पोषण या प्रोडक्ट्स के बारे में आसान भाषा में पूछें।',
    placeholder: 'मीरा से अपने साइकिल, लक्षण या सेहत के बारे में पूछें...',
    disclaimer: 'AI health information, not a diagnosis.',
    escalationBadge: 'डॉक्टर से तुरंत सलाह',
    escalationNote:
      'इन लक्षणों के लिए योग्य डॉक्टर से जल्द परामर्श लेना ज़रूरी है। तेज़ दर्द, ज़्यादा ब्लीडिंग, बुखार या चक्कर को नज़रअंदाज़ न करें।',
    noDiagnosis: 'No diagnosis is made.',
    savedTab: 'सहेजे गए',
    chatTab: 'चैट',
    emptySaved: 'किसी भी मीरा उत्तर को यहाँ सहेजने के लिए बुकमार्क आइकन दबाएँ।',
    chips: [
      'पीरियड क्रैम्प्स क्यों होते हैं?',
      'आयरन से भरपूर भोजन',
      'सामान्य पीरियड साइकिल कितने दिन का होता है?',
      'मेंस्ट्रुअल प्रोडक्ट्स की तुलना करें',
      'तेज़ दर्द और ज़्यादा ब्लीडिंग',
    ],
    replies: {
      cramps:
        'पीरियड के दौरान गर्भाशय हल्के संकुचन करता है जिससे ऐंठन महसूस होती है। गर्म पानी की थैली, हल्की स्ट्रेचिंग, गुनगुना पानी और आराम से राहत मिल सकती है। तेज़ या असहनीय दर्द हो तो डॉक्टर से मिलें।',
      iron:
        'पालक, दाल, चना, खजूर, गुड़ और अनार आयरन के बेहतरीन स्रोत हैं। इनके साथ नींबू, आँवला या संतरा (विटामिन C) लेने से आयरन शरीर में बेहतर अवशोषित होता है।',
      cycle:
        'सामान्य मासिक चक्र 21 से 35 दिनों का होता है और पीरियड्स आमतौर पर 3 से 7 दिन चलते हैं। Track में तारीखें लिखने से आपको अपना पैटर्न समझने में मदद मिलती है।',
      products:
        'मेंस्ट्रुअल कप और पीरियड अंडरवियर लंबे समय में किफायती और दोबारा इस्तेमाल योग्य हैं, जबकि ऑर्गेनिक कॉटन पैड और टैम्पोन तुरंत सुविधाजनक विकल्प हैं।',
      urgent:
        'अगर हर घंटे पैड बदलना पड़े, 7 दिन से ज़्यादा ब्लीडिंग हो, चक्कर आए, बुखार हो या तेज़ दर्द हो, तो तुरंत डॉक्टर से संपर्क करें।',
      fallback:
        'मैं मीरा हूँ। आप अपने लक्षण और तारीखें Track में नोट कर सकती हैं। पर्याप्त पानी पिएँ, आराम करें, और ज़रूरत होने पर Connect टैब से डॉक्टर चुनें।',
    },
  },
  mr: {
    code: 'mr',
    label: 'मराठी (Marathi)',
    nativeLabel: 'मराठी',
    speechLang: 'mr-IN',
    title: 'मीराशी बोला',
    subtitle: 'स्त्री आरोग्यासाठी तुमची AI मार्गदर्शक',
    greeting:
      'नमस्कार, मी मीरा आहे 💜 मासिक पाळी, पोटदुखी, आहार किंवा उत्पादनांबद्दल सोप्या भाषेत काहीही विचारा.',
    placeholder: 'मीराशी तुमच्या सायकल किंवा लक्षणांबद्दल विचारा...',
    disclaimer: 'AI health information, not a diagnosis.',
    escalationBadge: 'तातडीचा वैद्यकीय सल्ला',
    escalationNote:
      'या लक्षणांसाठी त्वरित डॉक्टरांचा सल्ला घ्यावा. तीव्र वेदना, जास्त रक्तस्त्राव, ताप किंवा चक्कर दुर्लक्षित करू नका.',
    noDiagnosis: 'No diagnosis is made.',
    savedTab: 'जतन केलेले',
    chatTab: 'चॅट',
    emptySaved: 'कोणत्याही मीरा उत्तरावर बुकमार्क चिन्ह दाबून ते येथे जतन करा.',
    chips: [
      'मासिक पाळीत पोट का दुखते?',
      'लोहयुक्त (आयरन) आहार कोणता?',
      'सामान्य मासिक पाळीचे चक्र किती दिवसांचे असते?',
      'मासिक पाळी उत्पादनांची तुलना',
      'तीव्र वेदना व जास्त रक्तस्त्राव',
    ],
    replies: {
      cramps:
        'पाळीदरम्यान गर्भाशयाच्या आकुंचनामुळे पोटदुखी होते. गरम पाण्याची पिशवी, हलका व्यायाम आणि कोमट पाण्याने आराम मिळतो. वेदना खूप तीव्र असल्यास डॉक्टरांचा सल्ला घ्या.',
      iron:
        'पालक, डाळी, हरभरे, खजूर, गूळ आणि डाळिंब हे लोहाचे उत्तम स्रोत आहेत. लिंबू किंवा आवळ्यासारख्या व्हिटॅमिन C सोबत घेतल्यास ते अधिक फायदेशीर ठरते.',
      cycle:
        'सामान्य मासिक चक्र 21 ते 35 दिवसांचे असते आणि रक्तस्त्राव साधारण 3 ते 7 दिवस असतो. Track मध्ये नोंदी ठेवल्यास तुमची पद्धत सहज समजते.',
      products:
        'मेन्स्ट्रुअल कप आणि पीरियड अंडरवेअर पुन्हा वापरता येणारे व किफायतशीर पर्याय आहेत, तर ऑर्गेनिक कॉटन पॅड वापरण्यास सोपे आहेत.',
      urgent:
        'दर तासाला पॅड बदलावे लागत असल्यास, 7 दिवसांपेक्षा जास्त रक्तस्त्राव, चक्कर, ताप किंवा तीव्र पोटदुखी असल्यास त्वरित डॉक्टरांना भेटा.',
      fallback:
        'मी मीरा आहे. तुमच्या नोंदी Track मध्ये ठेवा, पुरेसे पाणी प्या आणि आराम करा. गरज भासल्यास Connect टॅबमधून डॉक्टर शोधा.',
    },
  },
  pa: {
    code: 'pa',
    label: 'ਪੰਜਾਬੀ (Punjabi)',
    nativeLabel: 'ਪੰਜਾਬੀ',
    speechLang: 'pa-IN',
    title: 'ਮੀਰਾ ਨਾਲ ਗੱਲ ਕਰੋ',
    subtitle: 'ਔਰਤਾਂ ਦੀ ਸਿਹਤ ਲਈ ਤੁਹਾਡੀ AI ਸਾਥੀ',
    greeting:
      'ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਮੀਰਾ ਹਾਂ 💜 ਪੀਰੀਅਡਜ਼, ਦਰਦ, ਖੁਰਾਕ ਜਾਂ ਪ੍ਰੋਡਕਟਸ ਬਾਰੇ ਆਸਾਨ ਭਾਸ਼ਾ ਵਿੱਚ ਪੁੱਛੋ।',
    placeholder: 'ਮੀਰਾ ਨੂੰ ਆਪਣੇ ਸਾਈਕਲ ਜਾਂ ਲੱਛਣਾਂ ਬਾਰੇ ਪੁੱਛੋ...',
    disclaimer: 'AI health information, not a diagnosis.',
    escalationBadge: 'ਡਾਕਟਰੀ ਸਲਾਹ ਜ਼ਰੂਰੀ',
    escalationNote:
      'ਇਹਨਾਂ ਲੱਛਣਾਂ ਲਈ ਤੁਰੰਤ ਯੋਗ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ। ਤੇਜ਼ ਦਰਦ, ਜ਼ਿਆਦਾ ਬਲੀਡਿੰਗ, ਬੁਖਾਰ ਜਾਂ ਚੱਕਰ ਨੂੰ ਨਜ਼ਰਅੰਦਾਜ਼ ਨਾ ਕਰੋ।',
    noDiagnosis: 'No diagnosis is made.',
    savedTab: 'ਸੁਰੱਖਿਅਤ',
    chatTab: 'ਚੈਟ',
    emptySaved: 'ਕਿਸੇ ਵੀ ਮੀਰਾ ਜਵਾਬ ਨੂੰ ਇੱਥੇ ਸੁਰੱਖਿਅਤ ਕਰਨ ਲਈ ਬੁੱਕਮਾਰਕ ਆਈਕਨ ਦਬਾਓ।',
    chips: [
      'ਪੀਰੀਅਡ ਦਰਦ ਕਿਉਂ ਹੁੰਦਾ ਹੈ?',
      'ਆਇਰਨ ਭਰਪੂਰ ਖੁਰਾਕ',
      'ਆਮ ਸਾਈਕਲ ਕਿੰਨੇ ਦਿਨਾਂ ਦਾ ਹੁੰਦਾ ਹੈ?',
      'ਮੈਂਸਟਰੁਅਲ ਪ੍ਰੋਡਕਟਸ ਦੀ ਤੁਲਨਾ',
      'ਤੇਜ਼ ਦਰਦ ਅਤੇ ਜ਼ਿਆਦਾ ਬਲੀਡਿੰਗ',
    ],
    replies: {
      cramps:
        'ਪੀਰੀਅਡ ਦੌਰਾਨ ਬੱਚੇਦਾਨੀ ਦੇ ਹਲਕੇ ਸੁੰਗੜਨ ਕਾਰਨ ਦਰਦ ਹੁੰਦਾ ਹੈ। ਗਰਮ ਪਾਣੀ ਦੀ ਬੋਤਲ, ਹਲਕੀ ਸਟ੍ਰੈਚਿੰਗ ਅਤੇ ਗਰਮ ਤਰਲ ਪਦਾਰਥਾਂ ਨਾਲ ਆਰਾਮ ਮਿਲਦਾ ਹੈ। ਜੇ ਦਰਦ ਬਹੁਤ ਜ਼ਿਆਦਾ ਹੋਵੇ ਤਾਂ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।',
      iron:
        'ਪਾਲਕ, ਦਾਲਾਂ, ਛੋਲੇ, ਖਜੂਰ, ਗੁੜ ਅਤੇ ਅਨਾਰ ਆਇਰਨ ਦੇ ਵਧੀਆ ਸਰੋਤ ਹਨ। ਵਿਟਾਮਿਨ C (ਨਿੰਬੂ ਜਾਂ ਸੰਤਰੇ) ਨਾਲ ਲੈਣ ਨਾਲ ਆਇਰਨ ਵਧੀਆ ਤਰੀਕੇ ਨਾਲ ਜਜ਼ਬ ਹੁੰਦਾ ਹੈ।',
      cycle:
        'ਆਮ ਮਹੀਨਾਵਾਰ ਚੱਕਰ 21 ਤੋਂ 35 ਦਿਨਾਂ ਦਾ ਹੁੰਦਾ ਹੈ ਅਤੇ ਬਲੀਡਿੰਗ ਆਮ ਤੌਰ ਤੇ 3 ਤੋਂ 7 ਦਿਨ ਰਹਿੰਦੀ ਹੈ। Track ਵਿੱਚ ਤਾਰੀਖਾਂ ਲਿਖਣ ਨਾਲ ਪੈਟਰਨ ਸਮਝਣਾ ਆਸਾਨ ਹੁੰਦਾ ਹੈ।',
      products:
        'ਮੈਂਸਟਰੁਅਲ ਕੱਪ ਅਤੇ ਪੀਰੀਅਡ ਅੰਡਰਵੀਅਰ ਮੁੜ ਵਰਤੋਂ ਯੋਗ ਅਤੇ ਕਿਫਾਇਤੀ ਹਨ, ਜਦਕਿ ਆਰਗੈਨਿਕ ਕਾਟਨ ਪੈਡ ਆਸਾਨ ਡਿਸਪੋਜ਼ੇਬਲ ਵਿਕਲਪ ਹਨ।',
      urgent:
        'ਜੇ ਹਰ ਘੰਟੇ ਪੈਡ ਬਦਲਣਾ ਪਵੇ, 7 ਦਿਨਾਂ ਤੋਂ ਵੱਧ ਬਲੀਡਿੰਗ ਹੋਵੇ, ਚੱਕਰ ਆਉਣ, ਬੁਖਾਰ ਹੋਵੇ ਜਾਂ ਤੇਜ਼ ਦਰਦ ਹੋਵੇ, ਤਾਂ ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।',
      fallback:
        'ਮੈਂ ਮੀਰਾ ਹਾਂ। ਆਪਣੇ ਲੱਛਣ Track ਵਿੱਚ ਦਰਜ ਕਰੋ, ਪਾਣੀ ਪੀਂਦੇ ਰਹੋ ਅਤੇ ਲੋੜ ਪੈਣ ਤੇ Connect ਵਿੱਚ ਡਾਕਟਰ ਨਾਲ ਜੁੜੋ।',
    },
  },
  ml: {
    code: 'ml',
    label: 'മലയാളം (Malayalam)',
    nativeLabel: 'മലയാളം',
    speechLang: 'ml-IN',
    title: 'മീരയോട് സംസാരിക്കൂ',
    subtitle: 'സ്ത്രീകളുടെ ആരോഗ്യത്തിനുള്ള AI വഴികാട്ടി',
    greeting:
      'നമസ്കാരം, ഞാൻ മീരയാണ് 💜 ആർത്തവം, വേദന, ഭക്ഷണം, ഉൽപ്പന്നങ്ങൾ എന്നിവയെക്കുറിച്ച് ലളിതമായ ഭാഷയിൽ ചോദിക്കൂ.',
    placeholder: 'ആർത്തവചക്രത്തെയോ ലക്ഷണങ്ങളെയോ കുറിച്ച് ചോദിക്കൂ...',
    disclaimer: 'AI health information, not a diagnosis.',
    escalationBadge: 'വൈദ്യസഹായം തേടുക',
    escalationNote:
      'ഈ ലക്ഷണങ്ങൾക്ക് ഉടൻ യോഗ്യനായ ഡോക്ടറെ കാണേണ്ടതാണ്. കടുത്ത വേദന, അമിത രക്തസ്രാവം, പനി, തലകറക്കം എന്നിവ അവഗണിക്കരുത്.',
    noDiagnosis: 'No diagnosis is made.',
    savedTab: 'സേവ് ചെയ്തവ',
    chatTab: 'ചാറ്റ്',
    emptySaved: 'മീരയുടെ ഏതെങ്കിലും മറുപടി സേവ് ചെയ്യാൻ ബുക്ക്മാർക്ക് ഐക്കൺ അമർത്തുക.',
    chips: [
      'ആർത്തവവേദന എന്തുകൊണ്ട് വരുന്നു?',
      'ഇരുമ്പ് അടങ്ങിയ ഭക്ഷണങ്ങൾ',
      'സാധാരണ ആർത്തവചക്രം എത്ര ദിവസമാണ്?',
      'ഉൽപ്പന്നങ്ങൾ താരതമ്യം ചെയ്യുക',
      'കടുത്ത വേദനയും അമിത രക്തസ്രാവവും',
    ],
    replies: {
      cramps:
        'ആർത്തവസമയത്ത് ഗർഭാശയം ചുരുങ്ങുന്നതുകൊണ്ടാണ് വേദന അനുഭവപ്പെടുന്നത്. ചൂടുവെള്ള ബാഗ്, ലഘുവായ സ്ട്രെച്ചിംഗ്, വിശ്രമം എന്നിവ ആശ്വാസം നൽകും. വേദന അസഹനീയമാണെങ്കിൽ ഡോക്ടറെ കാണുക.',
      iron:
        'ചീര, പരിപ്പ്, കടല, ഈന്തപ്പഴം, ശർക്കര, മാതളനാരങ്ങ എന്നിവ ഇരുമ്പിന്റെ മികച്ച സ്രോതസ്സുകളാണ്. നാരങ്ങാനീര് അല്ലെങ്കിൽ ഓറഞ്ച് (വിറ്റാമിൻ C) ചേർക്കുന്നത് ആഗിരണം കൂട്ടും.',
      cycle:
        'സാധാരണ ആർത്തവചക്രം 21 മുതൽ 35 ദിവസം വരെയാണ്; രക്തസ്രാവം 3 മുതൽ 7 ദിവസം വരെ നീളാം. Track-ൽ തീയതികൾ കുറിക്കുന്നത് നിങ്ങളുടെ പാറ്റേൺ അറിയാൻ സഹായിക്കും.',
      products:
        'മെൻസ്ട്രൽ കപ്പുകളും പീരിയഡ് അണ്ടർവെയറുകളും വീണ്ടും ഉപയോഗിക്കാവുന്ന ലാഭകരമായ തിരഞ്ഞെടുപ്പുകളാണ്; ഓർഗാനിക് കോട്ടൺ പാഡുകൾ എളുപ്പത്തിൽ ഉപയോഗിക്കാവുന്നവയാണ്.',
      urgent:
        'മണിക്കൂറിലൊരിക്കൽ പാഡ് മാറ്റേണ്ടിവരിക, 7 ദിവസത്തിൽ കൂടുതൽ രക്തസ്രാവം, പനി, തലകറക്കം, അല്ലെങ്കിൽ കടുത്ത വയറുവേദന ഉണ്ടെങ്കിൽ ഉടൻ ഡോക്ടറെ കാണുക.',
      fallback:
        'ഞാൻ മീരയാണ്. നിങ്ങളുടെ ലക്ഷണങ്ങൾ Track-ൽ രേഖപ്പെടുത്തുക, നന്നായി വെള്ളം കുടിക്കുക, ആവശ്യമുണ്ടെങ്കിൽ Connect ടാബിലൂടെ ഡോക്ടറെ കണ്ടെത്തുക.',
    },
  },
}

export const MIRA_LANG_LIST: MiraLocaleConfig[] = [
  MIRA_LOCALES.en,
  MIRA_LOCALES.hi,
  MIRA_LOCALES.mr,
  MIRA_LOCALES.pa,
  MIRA_LOCALES.ml,
]
