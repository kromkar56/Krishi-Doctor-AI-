/** Supported crops, how it works, about and 404 Hindi strings. */
const staticPages = {
  // ---------- Supported crops ----------
  'Supported Crops: Rice, Wheat, Maize, Tomato, Potato': 'समर्थित फसलें: धान, गेहूं, मक्का, टमाटर, आलू',
  'See the five crops covered by KrishiDoctor AI, the common leaf diseases included in the demonstration library, and what to look for in the field this season.':
    'कृषिडॉक्टर AI की पाँच फसलें, डेमो सूची में शामिल आम पत्ती रोग और इस मौसम खेत में क्या देखें — सब एक जगह।',
  'Crop library': 'फसल सूची',
  'Supported crops and diseases': 'समर्थित फसलें और रोग',
  'KrishiDoctor AI currently covers five crops that shape the Bihar cropping calendar. Each includes a short demonstration library of common leaf diseases and pest damage.':
    'कृषिडॉक्टर AI अभी उन पाँच फसलों को कवर करता है जो बिहार का फसल कैलेंडर तय करती हैं। हर फसल में आम पत्ती रोगों और कीट नुकसान की छोटी डेमो सूची है।',
  'Supported crops': 'समर्थित फसलें',
  'Tuned for Bihar conditions': 'बिहार के हालात के लिए',
  'Disease library': 'रोग सूची',
  'What the demonstration can recognise': 'डेमो क्या पहचान सकता है',
  'These are the sample conditions used to illustrate the workflow. They are general observations, not a validated diagnostic model.':
    'ये नमूना स्थितियाँ तरीका समझाने के लिए हैं। ये सामान्य जानकारी हैं, कोई प्रमाणित निदान मॉडल नहीं।',
  'What this demo does well': 'यह डेमो क्या अच्छा करता है',
  'Explains the workflow from photo to practical guidance.':
    'फोटो से काम की सलाह तक का पूरा तरीका समझाता है।',
  'Uses crop-specific symptom notes and Hindi disease names.':
    'फसल-विशेष लक्षण और हिंदी रोग नाम उपयोग करता है।',
  'Keeps photos and reports on the farmer’s own device.':
    'फोटो और रिपोर्ट किसान के अपने डिवाइस में रखता है।',
  'Gives prevention advice that is safe and low-cost.':
    'सुरक्षित और कम खर्चीली बचाव सलाह देता है।',
  'What it does not do': 'यह क्या नहीं करता',
  'It does not run a trained machine-learning model.':
    'यह कोई प्रशिक्षित मशीन-लर्निंग मॉडल नहीं चलाता।',
  'It does not confirm a disease or recommend pesticide doses.':
    'यह रोग की पुष्टि या कीटनाशक की मात्रा नहीं बताता।',
  'It does not store anything on a server or share data with anyone.':
    'यह किसी सर्वर पर कुछ नहीं रखता और किसी से डेटा साझा नहीं करता।',
  'It does not replace an agriculture officer or Krishi Vigyan Kendra visit.':
    'यह कृषि अधिकारी या कृषि विज्ञान केंद्र की जगह नहीं ले सकता।',
  'Have a leaf from one of these crops?': 'इनमें से किसी फसल की पत्ती है?',
  'Start the demonstration and see the complete farmer workflow.':
    'डेमो शुरू करें और पूरा किसान वर्कफ़्लो देखें।',

  // ---------- How it works ----------
  'How Crop Disease Detection Works': 'फसल रोग पहचान कैसे काम करती है',
  'See the four steps of KrishiDoctor AI: photograph a leaf, select the crop, run the demonstration screening, and read a simple assessment with prevention guidance.':
    'कृषिडॉक्टर AI के चार कदम देखें: पत्ती की फोटो लें, फसल चुनें, डेमो जाँच चलाएँ और बचाव सलाह के साथ आसान आकलन पढ़ें।',
  'From a leaf photo to a plan you can act on': 'पत्ती की फोटो से ऐसी योजना तक, जिस पर अमल कर सकें',
  'Four steps, one photo and a few seconds. Here is exactly what happens at each stage — and where the demonstration stops.':
    'चार कदम, एक फोटो और कुछ सेकंड। हर चरण में ठीक क्या होता है — और डेमो कहाँ रुकता है — यहाँ देखें।',
  'Try the workflow': 'प्रक्रिया आज़माएँ',
  'Demo results are simulated': 'डेमो परिणाम नकली हैं',
  'Step {number}': 'चरण {number}',
  'Step 3 is a simulation in this build. No image is uploaded and no trained model runs.':
    'इस बिल्ड में चरण 3 एक सिमुलेशन है। कोई फोटो अपलोड नहीं होती और कोई प्रशिक्षित मॉडल नहीं चलता।',
  'See which crops and diseases are covered': 'देखें कौन-सी फसलें और रोग शामिल हैं',
  'Photo quality': 'फोटो की गुणवत्ता',
  'A better photo gives a more useful starting point': 'बेहतर फोटो से बेहतर शुरुआत मिलती है',
  'The demonstration can only work with what is visible. These habits make leaf photos easier to read.':
    'डेमो उतना ही देख सकता है जितना दिखता है। ये आदतें पत्ती की फोटो पढ़ना आसान बनाती हैं।',
  'Reading the result': 'परिणाम पढ़ना',
  'What confidence and severity mean': 'भरोसा और गंभीरता का मतलब',
  'Two short indicators help you decide how quickly to act — and how much to rely on the result.':
    'दो छोटे संकेत तय करने में मदद करते हैं कि कितनी जल्दी कदम उठाएँ और परिणाम पर कितना भरोसा करें।',
  '{level} confidence': '{level} भरोसा',
  'What to do with the report': 'रिपोर्ट का क्या करें',
  'The report is a conversation starter, not a prescription.':
    'रिपोर्ट बातचीत की शुरुआत है, पर्चा नहीं।',
  'Save or print the report so you do not rely on memory.':
    'रिपोर्ट सहेजें या प्रिंट करें ताकि याददाश्त पर निर्भर न रहें।',
  'Compare the same plants after a few days with a new photo.':
    'कुछ दिन बाद उन्हीं पौधों की नई फोटो से तुलना करें।',
  'Start with the prevention steps that cost nothing.':
    'सबसे पहले वे बचाव कदम उठाएँ जिनमें खर्च नहीं है।',
  'Show the photo and report to your agriculture officer or KVK.':
    'फोटो और रिपोर्ट अपने कृषि अधिकारी या कृषि विज्ञान केंद्र को दिखाएँ।',
  'Severity at a glance': 'एक नज़र में गंभीरता',
  'Ready to walk through it once?': 'एक बार पूरा तरीका आज़माने के लिए तैयार?',
  'Use your own leaf photo, or any image from your gallery.':
    'अपनी पत्ती की फोटो या गैलरी की कोई भी तस्वीर उपयोग करें।',

  // ---------- About ----------
  'About Our Agricultural Technology Project': 'हमारी कृषि तकनीक परियोजना के बारे में',
  'KrishiDoctor AI is an AgriTech Bihar project helping farmers understand possible crop diseases from leaf photos, with simple guidance and honest limits.':
    'कृषिडॉक्टर AI एक एग्रीटेक बिहार परियोजना है, जो पत्ती की फोटो से संभावित फसल रोग समझने में मदद करती है — आसान सलाह और साफ़ सीमाओं के साथ।',
  'About us': 'हमारे बारे में',
  'Technology that respects the farmer in the field': 'खेत में किसान का सम्मान करने वाली तकनीक',
  'KrishiDoctor AI began with a simple observation: farmers usually notice a problem before anyone else — but the language used to explain that problem is written for laboratories.':
    'कृषिडॉक्टर AI की शुरुआत एक सीधी बात से हुई: समस्या किसान सबसे पहले देखता है — पर उसे समझाने वाली भाषा प्रयोगशालाओं के लिए लिखी जाती है।',
  'Built with farmers, not just for them': 'किसानों के साथ बना, सिर्फ़ उनके लिए नहीं',
  'The problem': 'समस्या',
  'A leaf can tell you a lot. Reading it takes experience.':
    'पत्ती बहुत कुछ बता सकती है। उसे पढ़ने के लिए अनुभव चाहिए।',
  'Bihar’s farms are small, diverse and spread across very different conditions, from the flood-prone plains of the north to the drier districts of the south.':
    'बिहार के खेत छोटे, विविध और बहुत अलग हालात में फैले हैं — उत्तर के बाढ़-प्रभावित मैदानों से लेकर दक्षिण के सूखे ज़िलों तक।',
  'A rice farmer in Rohtas, a tomato grower near Patna and a potato farmer in Nalanda all face the same first question when something looks wrong:':
    'रोहतास का धान किसान, पटना के पास का टमाटर उत्पादक और नालंदा का आलू किसान — जब कुछ गड़बड़ दिखे तो सबका पहला सवाल एक ही होता है:',
  'A yellow patch may be a nutrient deficiency, a fungal disease, a bacterial infection, or simply age. The right response differs completely in each case.':
    'पीला धब्बा पोषक तत्व की कमी, फफूंद रोग, जीवाणु संक्रमण या सिर्फ़ उम्र हो सकता है। हर हाल में सही जवाब बिल्कुल अलग होता है।',
  'Extension services are stretched thin, and a single officer may cover dozens of villages. By the time advice arrives, the field may already have changed. Meanwhile, guesswork is expensive: wrong sprays cost money, and the real cause keeps spreading.':
    'कृषि विस्तार सेवाएँ सीमित हैं और एक अधिकारी को दर्जनों गाँव देखने पड़ते हैं। सलाह आने तक खेत बदल चुका होता है। वहीं अंदाज़ा लगाना महँगा पड़ता है: ग़लत छिड़काव पैसा बर्बाद करता है और असली कारण फैलता रहता है।',
  'KrishiDoctor AI does not claim to replace that expertise. It tries to shorten the distance between noticing a problem and asking the right question about it.':
    'कृषिडॉक्टर AI उस विशेषज्ञता की जगह लेने का दावा नहीं करता। यह समस्या दिखने और उसके बारे में सही सवाल पूछने के बीच की दूरी कम करना चाहता है।',
  'Farmers standing in a wheat field reviewing crop information together on a smartphone':
    'गेहूं के खेत में खड़े किसान स्मार्टफ़ोन पर फसल जानकारी साथ देखते हुए',
  'A shared phone is often the whole village’s connection to the internet. The interface is designed for that reality: one clear task per screen.':
    'साझा फ़ोन अक्सर पूरे गाँव का इंटरनेट से जुड़ाव होता है। इंटरफ़ेस इसी असलियत के लिए बना है: एक स्क्रीन पर एक साफ़ काम।',
  'Our purpose': 'हमारा उद्देश्य',
  'To help farmers in Bihar identify possible crop diseases early, understand plant health in plain language, and take sensible, low-risk steps — while always pointing them toward expert help when it matters.':
    'बिहार के किसानों को संभावित फसल रोग जल्दी पहचानने, पौधे की सेहत आसान भाषा में समझने और समझदारी भरे, कम जोखिम वाले कदम उठाने में मदद करना — और जहाँ ज़रूरी हो, हमेशा विशेषज्ञ की ओर इशारा करना।',
  'Detect earlier, with a photo instead of a guess.':
    'अंदाज़े की बजाय फोटो से जल्दी पहचानें।',
  'Understand the problem, not just its name.':
    'सिर्फ़ नाम नहीं, समस्या समझें।',
  'Protect the crop, the soil and the farmer’s money.':
    'फसल, मिट्टी और किसान का पैसा बचाएँ।',
  'How technology can help': 'तकनीक कैसे मदद कर सकती है',
  'Computer vision has made remarkable progress on plant disease images in research settings. But a farmer cannot use a research benchmark. What they can use is a clear workflow: a good photo, a possible explanation, a short list of next steps, and a printed record to carry to an expert.':
    'शोध में कंप्यूटर विज़न ने पौधों के रोग की तस्वीरों पर बड़ी प्रगति की है। पर किसान शोध के मानक से काम नहीं चला सकता। उसके काम की चीज़ है साफ़ तरीका: अच्छी फोटो, संभावित कारण, अगले कदमों की छोटी सूची और विशेषज्ञ को दिखाने के लिए प्रिंट रिकॉर्ड।',
  'This project focuses on that workflow first. The interface, the reading level, the language of the symptoms and the offline-friendly storage are the product — a future trained model would simply plug into the middle.':
    'यह परियोजना पहले उसी तरीके पर केंद्रित है। इंटरफ़ेस, पढ़ने का स्तर, लक्षणों की भाषा और बिना इंटरनेट के काम करने वाला स्टोरेज ही उत्पाद हैं — भविष्य का प्रशिक्षित मॉडल बीच में जुड़ जाएगा।',
  'Being honest about limits is part of the technology. Every report says it is a demonstration, and every result ends with a warning to consult an agricultural expert.':
    'सीमाओं के बारे में साफ़ रहना भी तकनीक का हिस्सा है। हर रिपोर्ट बताती है कि यह डेमो है, और हर परिणाम कृषि विशेषज्ञ से सलाह लेने की चेतावनी पर खत्म होता है।',
  'For Bihar': 'बिहार के लिए',
  'What KrishiDoctor AI offers farmers here': 'कृषिडॉक्टर AI यहाँ किसानों को क्या देता है',
  'Designed around the crops, devices and constraints of the Bihar plains.':
    'बिहार के मैदानों की फसलों, डिवाइस और सीमाओं को ध्यान में रखकर बनाया गया।',
  'A first check close to home': 'घर के पास पहली जाँच',
  'Many farmers travel far for advice about a leaf. A photo-led first check helps them decide whether a trip is needed at all.':
    'कई किसान एक पत्ती की सलाह के लिए दूर जाते हैं। फोटो से पहली जाँच यह तय करने में मदद करती है कि सफ़र ज़रूरी है या नहीं।',
  'Built for the phones farmers use': 'किसानों के फ़ोन के लिए बना',
  'Shared devices, small screens and slow connections shaped the interface: fewer screens, bigger buttons, no sign-up.':
    'साझा डिवाइस, छोटी स्क्रीन और धीमे नेटवर्क ने इंटरफ़ेस तय किया: कम स्क्रीन, बड़े बटन, बिना साइन-अप।',
  'Useful for field workers too': 'क्षेत्र कर्मियों के लिए भी उपयोगी',
  'Krishi Sakhi, Krishi Mitra and extension workers can capture a photo and a report while visiting several farms in a day.':
    'कृषि सखी, कृषि मित्र और विस्तार कर्मी एक दिन में कई खेतों पर जाकर फोटो और रिपोर्ट बना सकते हैं।',
  'No data leaving the village': 'गाँव से डेटा बाहर नहीं जाता',
  'Photos are processed locally on the device. Nothing is uploaded, stored remotely, or shared with anyone.':
    'फोटो डिवाइस पर ही प्रोसेस होती हैं। कुछ अपलोड, दूर सेव नहीं होता और किसी से साझा नहीं होता।',
  'This build is a demonstration': 'यह बिल्ड एक डेमो है',
  'KrishiDoctor AI is currently a frontend showcase. The diagnosis results are realistic sample data drawn from a small disease library, not the output of a trained model. There is no backend, no account system and no data collection. See the':
    'कृषिडॉक्टर AI अभी एक फ्रंटएंड शोकेस है। जाँच परिणाम छोटी रोग सूची से लिए गए वास्तविक जैसे नमूना डेटा हैं, किसी प्रशिक्षित मॉडल का नतीजा नहीं। कोई बैकएंड, खाता प्रणाली या डेटा संग्रह नहीं है। देखें',
  'workflow explanation': 'वर्कफ़्लो की जानकारी',
  'for exactly what happens at each step.': 'कि हर चरण में ठीक क्या होता है।',
  'Try the demo': 'डेमो आज़माएँ',
  Contact: 'संपर्क',
  'Get in touch about the project': 'परियोजना के बारे में संपर्क करें',
  'These are placeholder contact details for this demonstration build. For real crop advice, please contact your block agriculture office or the nearest Krishi Vigyan Kendra.':
    'ये इस डेमो बिल्ड के लिए प्लेसहोल्डर संपर्क विवरण हैं। असली फसल सलाह के लिए कृपया अपने ब्लॉक कृषि कार्यालय या नज़दीकी कृषि विज्ञान केंद्र से संपर्क करें।',
  Email: 'ईमेल',
  Phone: 'फ़ोन',
  'Project base': 'परियोजना का स्थान',
  'No contact form is included in this frontend-only build. Replace these placeholders with real details before publishing.':
    'इस केवल-फ्रंटएंड बिल्ड में कोई संपर्क फ़ॉर्म नहीं है। प्रकाशित करने से पहले इन प्लेसहोल्डर की जगह असली जानकारी डालें।',

  // ---------- 404 ----------
  'Page Not Found': 'पृष्ठ नहीं मिला',
  'This page could not be found. Return to KrishiDoctor AI to detect a crop disease or read the farming guidance.':
    'यह पृष्ठ नहीं मिला। फसल रोग पहचानने या खेती की सलाह पढ़ने के लिए कृषिडॉक्टर AI पर लौटें।',
  'This field has no crop here': 'इस खेत में यहाँ कोई फसल नहीं',
  'The page you were looking for may have moved or the link may be incorrect. Head back to the home page, or start a crop disease check straight away.':
    'आप जो पृष्ठ खोज रहे थे वह हट गया हो सकता है या लिंक ग़लत है। होम पेज पर लौटें, या तुरंत फसल रोग जाँच शुरू करें।',
  'Back to home': 'होम पर वापस',
}

export default staticPages
