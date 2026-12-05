/** Detect, results and history Hindi strings. */
const pages = {
  // ---------- Detect ----------
  'Detect Crop Disease from a Leaf Photo': 'पत्ती की फोटो से फसल रोग पहचानें',
  'Upload a JPG or PNG leaf photo, choose your crop and get a demonstration assessment with possible disease, confidence, severity and simple next steps.':
    'JPG या PNG पत्ती की फोटो अपलोड करें, अपनी फसल चुनें और संभावित रोग, भरोसे, गंभीरता और आसान अगले कदमों वाला डेमो आकलन पाएँ।',
  'Disease detection': 'रोग पहचान',
  'Detect a possible crop disease': 'फसल का संभावित रोग पहचानें',
  'Add a clear photo of the affected leaf, tell us which crop it is, and the demonstration will suggest a possible problem with simple next steps.':
    'प्रभावित पत्ती की साफ़ फोटो जोड़ें, बताएँ कौन-सी फसल है, और डेमो संभावित समस्या के साथ आसान अगले कदम सुझाएगा।',
  'Detect disease': 'रोग पहचानें',
  'Demonstration — results are simulated': 'प्रदर्शन — परिणाम नकली हैं',
  'Photos stay on your device': 'फोटो आपके फ़ोन में ही रहती है',
  'Add your crop photo': 'अपनी फसल की फोटो जोड़ें',
  'A single affected leaf, photographed in daylight, gives the clearest starting point.':
    'दिन की रोशनी में खींची गई एक प्रभावित पत्ती की फोटो सबसे साफ़ शुरुआत देती है।',
  'Tips for a photo that works': 'अच्छी फोटो के सुझाव',
  'Take the photo in daylight, not in shade': 'फोटो दिन की रोशनी में लें, छाया में नहीं',
  'Fill most of the frame with one leaf': 'फ्रेम का ज़्यादातर हिस्सा एक पत्ती से भरें',
  'Photograph 2–3 affected leaves separately': '2–3 प्रभावित पत्तियों की अलग-अलग फोटो लें',
  'Avoid blur, glare and very wide field shots': 'धुँधली, चमकदार या बहुत दूर से ली गई फोटो से बचें',
  'Tell us about the crop': 'फसल के बारे में बताएँ',
  'Select your crop': 'अपनी फसल चुनें',
  'Choose the plant the leaf came from — it decides which disease library is used.':
    'पत्ती किस पौधे की है, वह चुनें — इसी से रोग सूची तय होती है।',
  'Village or district': 'गाँव या ज़िला',
  '(optional)': '(वैकल्पिक)',
  'For example: Bakhtiyarpur, Patna': 'जैसे: बख्तियारपुर, पटना',
  'Only added to the report on this device. Nothing is sent anywhere.':
    'यह केवल इस डिवाइस की रिपोर्ट में जुड़ता है। कहीं नहीं भेजा जाता।',
  'Demo options': 'डेमो विकल्प',
  'Simulate an unclear photo': 'अस्पष्ट फोटो का प्रदर्शन करें',
  'Shows the “cannot classify confidently” state for presentations.':
    'प्रस्तुति के लिए “भरोसे से पहचान नहीं हो सकी” वाली स्थिति दिखाता है।',
  'Analyze Crop': 'फसल जाँचें',
  'Analysing…': 'जाँच हो रही है…',
  'Your photo is processed in your browser and never uploaded to a server.':
    'आपकी फोटो आपके ब्राउज़र में प्रोसेस होती है, किसी सर्वर पर अपलोड नहीं होती।',
  'What you will receive': 'आपको क्या मिलेगा',
  'A possible disease name with its common Hindi name': 'संभावित रोग का नाम और उसका आम हिंदी नाम',
  'Confidence and severity indicators': 'भरोसे और गंभीरता के संकेत',
  'Observed symptoms and a plain-language explanation': 'दिखे लक्षण और आसान भाषा में समझ',
  'Recommended next steps and prevention tips': 'सुझाए गए अगले कदम और बचाव के सुझाव',
  'Something went wrong while preparing the demonstration result. Please try again.':
    'डेमो परिणाम तैयार करते समय कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।',
  'That photo could not be read. Please try a different JPG or PNG image.':
    'यह फोटो पढ़ी नहीं जा सकी। कृपया दूसरी JPG या PNG फोटो आज़माएँ।',
  'That photo could not be read. Please try another one.':
    'यह फोटो पढ़ी नहीं जा सकी। कृपया दूसरी फोटो आज़माएँ।',
  'Please add a photo of the affected leaf before analysing.':
    'जाँच से पहले प्रभावित पत्ती की फोटो जोड़ें।',
  'Please select your crop so the demo uses the right disease library.':
    'कृपया अपनी फसल चुनें ताकि डेमो सही रोग सूची का उपयोग करे।',

  // Image uploader and image validation
  'Upload a crop leaf photo': 'फसल की पत्ती की फोटो अपलोड करें',
  'Uploaded crop leaf photo: {file}': 'अपलोड की गई पत्ती की फोटो: {file}',
  'Your photo': 'आपकी फोटो',
  Replace: 'बदलें',
  Remove: 'हटाएँ',
  'Drop the new photo to replace': 'बदलने के लिए नई फोटो यहाँ छोड़ें',
  'Drag and drop your leaf photo here': 'अपनी पत्ती की फोटो यहाँ खींचकर छोड़ें',
  or: 'या',
  'Browse image': 'फोटो चुनें',
  'JPG, JPEG or PNG · up to 8 MB': 'JPG, JPEG या PNG · 8 MB तक',
  'Please choose a photo of your crop leaf.': 'कृपया अपनी फसल की पत्ती की फोटो चुनें।',
  'That file type is not supported. Please upload a JPG, JPEG or PNG photo.':
    'यह फ़ाइल प्रकार सपोर्ट नहीं है। कृपया JPG, JPEG या PNG फोटो अपलोड करें।',
  'This file appears to be empty. Please choose another photo.':
    'यह फ़ाइल खाली लगती है। कृपया दूसरी फोटो चुनें।',
  'That photo is larger than 8 MB. Please choose a smaller photo or take a new one.':
    'यह फोटो 8 MB से बड़ी है। कृपया छोटी फोटो चुनें या नई फोटो लें।',

  // Analysis panel
  'Analysing your crop photo': 'आपकी फसल की फोटो जाँची जा रही है',
  'Analysing your crop photo…': 'आपकी फसल की फोटो जाँची जा रही है…',
  'Checking a {crop} leaf. This demonstration takes a few seconds.':
    '{crop} की पत्ती जाँची जा रही है। इस डेमो में कुछ सेकंड लगते हैं।',
  'Checking photo quality': 'फोटो की गुणवत्ता जाँची जा रही है',
  'Reading leaf colour and spot patterns': 'पत्ती का रंग और धब्बों का पैटर्न पढ़ा जा रहा है',
  'Comparing with the crop disease library': 'फसल रोग सूची से तुलना की जा रही है',
  'Preparing simple guidance': 'आसान सलाह तैयार की जा रही है',
  'Preparing report': 'रिपोर्ट तैयार हो रही है',
  'Demonstration only — no photo leaves your device.':
    'केवल प्रदर्शन — फोटो आपके डिवाइस से बाहर नहीं जाती।',

  // ---------- Results ----------
  'Demonstration report': 'डेमो रिपोर्ट',
  'Your crop photo needs a clearer look': 'आपकी फसल की फोटो को और साफ़ देखने की ज़रूरत है',
  'Your crop diagnosis result': 'आपकी फसल जाँच का परिणाम',
  'This photo could not be matched confidently against the demonstration library. That is useful information — here is what to do next.':
    'यह फोटो डेमो सूची से भरोसे के साथ नहीं मिलाई जा सकी। यह भी काम की जानकारी है — आगे क्या करें, वह यहाँ है।',
  'A simulation of the assessment a farmer would receive, including symptoms, severity and practical next steps.':
    'किसान को मिलने वाले आकलन का एक नमूना, जिसमें लक्षण, गंभीरता और काम के अगले कदम शामिल हैं।',
  'Diagnosis result': 'जाँच परिणाम',
  'Simulated demonstration result': 'नकली प्रदर्शन परिणाम',
  'Saved on this device': 'इस डिवाइस पर सहेजी गई',
  'Not saved yet': 'अभी सहेजी नहीं गई',
  '{brand} — Crop diagnosis report': '{brand} — फसल जाँच रिपोर्ट',
  'Demonstration result · Report ID {id}': 'डेमो परिणाम · रिपोर्ट आईडी {id}',
  'Crop leaf photo submitted for this {crop} report': 'इस {crop} रिपोर्ट के लिए भेजी गई पत्ती की फोटो',
  'Representative photo of {crop} plants': '{crop} पौधों की प्रतिनिधि फोटो',
  'The photo used for this demonstration assessment.': 'इस डेमो आकलन में उपयोग की गई फोटो।',
  'The original photo was removed to save space on this device.':
    'जगह बचाने के लिए मूल फोटो इस डिवाइस से हटा दी गई थी।',
  'Possible disease': 'संभावित रोग',
  Assessment: 'आकलन',
  'Observed symptoms': 'दिखे लक्षण',
  'What could be observed': 'क्या देखा जा सकता था',
  'In simple words': 'आसान शब्दों में',
  'When to speak to an expert': 'विशेषज्ञ से कब बात करें',
  'Retake the photo for a clearer starting point': 'साफ़ शुरुआत के लिए फोटो दोबारा लें',
  'Move closer, use daylight and keep the phone steady. If the spots are still unclear, show the plant to your block agriculture officer or Krishi Vigyan Kendra.':
    'पास आएँ, दिन की रोशनी लें और फ़ोन स्थिर रखें। अगर धब्बे फिर भी साफ़ न दिखें, तो पौधा अपने ब्लॉक कृषि अधिकारी या कृषि विज्ञान केंद्र को दिखाएँ।',
  'Try a new photo': 'नई फोटो आज़माएँ',
  'Recommended next steps': 'सुझाए गए अगले कदम',
  'Prevention tips': 'बचाव के सुझाव',
  'Analyze Another Image': 'दूसरी फोटो जाँचें',
  'Save Report': 'रिपोर्ट सहेजें',
  'Saved to history': 'इतिहास में सहेजी गई',
  'Print Report': 'रिपोर्ट प्रिंट करें',
  'All reports': 'सभी रिपोर्ट',
  'Report saved. Older reports were removed to make space on this device.':
    'रिपोर्ट सहेजी गई। जगह बनाने के लिए पुरानी रिपोर्ट हटाई गईं।',
  'Report saved to your diagnosis history.': 'रिपोर्ट आपके जाँच इतिहास में सहेजी गई।',
  'The report could not be saved on this device.': 'यह रिपोर्ट इस डिवाइस पर सहेजी नहीं जा सकी।',
  'That report is not available': 'यह रिपोर्ट उपलब्ध नहीं है',
  'The link may be old, or the report was deleted from this browser. Reports are stored only on the device where they were saved.':
    'लिंक पुराना हो सकता है, या रिपोर्ट इस ब्राउज़र से हटा दी गई है। रिपोर्ट केवल उसी डिवाइस पर रहती हैं जहाँ वे सहेजी गई थीं।',
  'Report could not be saved.': 'रिपोर्ट सहेजी नहीं जा सकी।',
  'Storage is full. Delete an older report and try again.':
    'स्टोरेज भर गया है। कोई पुरानी रिपोर्ट हटाकर फिर कोशिश करें।',

  // Severity and confidence labels
  'High severity': 'ज़्यादा गंभीरता',
  'Moderate severity': 'मध्यम गंभीरता',
  'Low severity': 'कम गंभीरता',
  'Severity unclear': 'गंभीरता स्पष्ट नहीं',
  'Act quickly and seek expert confirmation.': 'तुरंत कदम उठाएँ और विशेषज्ञ से पुष्टि कराएँ।',
  'Monitor closely over the next few days.': 'अगले कुछ दिनों तक खेत पर कड़ी नज़र रखें।',
  'Early stage. Watch and follow prevention steps.': 'शुरुआती अवस्था। नज़र रखें और बचाव के कदम अपनाएँ।',
  'A clearer photo or expert view is needed.': 'साफ़ फोटो या विशेषज्ञ की राय ज़रूरी है।',
  'High confidence': 'ज़्यादा भरोसा',
  'Medium confidence': 'मध्यम भरोसा',
  'Low confidence': 'कम भरोसा',
  'The visible pattern closely matches one entry in the demo library.':
    'दिखने वाला पैटर्न डेमो सूची की एक प्रविष्टि से काफ़ी मिलता है।',
  'A reasonable match, but similar diseases can look alike.':
    'ठीक-ठाक मिलान है, पर मिलते-जुलते रोग एक जैसे दिख सकते हैं।',
  'The photo could not be matched clearly. Retake it or ask an expert.':
    'फोटो साफ़ तौर पर नहीं मिलाई जा सकी। दोबारा फोटो लें या विशेषज्ञ से पूछें।',
  'Confidence level: {level}': 'भरोसे का स्तर: {level}',

  // ---------- History ----------
  'My Diagnosis History': 'मेरा जाँच इतिहास',
  'Review the demonstration crop diagnosis reports you saved on this device, open any report again, or delete reports you no longer need.':
    'इस डिवाइस पर सहेजी गई डेमो फसल जाँच रिपोर्ट देखें, कोई रिपोर्ट फिर खोलें, या जिनकी ज़रूरत नहीं उन्हें हटाएँ।',
  'Saved reports': 'सहेजी गई रिपोर्ट',
  'My diagnosis history': 'मेरा जाँच इतिहास',
  'Every demonstration report you save is kept in this browser only. Print a copy if you need it for an expert visit.':
    'आपकी सहेजी गई हर डेमो रिपोर्ट केवल इस ब्राउज़र में रहती है। विशेषज्ञ के पास ले जाना हो तो कॉपी प्रिंट कर लें।',
  'New detection': 'नई जाँच',
  '{count} saved': '{count} सहेजी गई',
  'Reports are stored with your browser’s local storage on this device. Clearing your browser data or using a different phone will not show them. This demonstration keeps the latest {count} reports.':
    'रिपोर्ट इस डिवाइस के ब्राउज़र स्टोरेज में रहती हैं। ब्राउज़र डेटा साफ़ करने या दूसरा फ़ोन उपयोग करने पर वे नहीं दिखेंगी। यह डेमो कुल {count} नई रिपोर्ट रखता है।',
  'No saved reports yet': 'अभी कोई रिपोर्ट सहेजी नहीं गई',
  'When you analyse a leaf photo, tap “Save Report” on the result page. It will appear here so you can compare changes or show it to an agriculture officer.':
    'पत्ती की फोटो जाँचने के बाद परिणाम पृष्ठ पर “रिपोर्ट सहेजें” दबाएँ। वह यहाँ दिखेगी, जिससे आप बदलाव तुलना कर सकें या कृषि अधिकारी को दिखा सकें।',
  'See how detection works': 'जाँच कैसे होती है, देखें',
  'Unclear photo': 'अस्पष्ट फोटो',
  '{crop} leaf photo from this saved report': 'इस सहेजी गई रिपोर्ट की {crop} पत्ती फोटो',
  'View report for {crop}: {disease}': '{crop} की रिपोर्ट देखें: {disease}',
  'Delete report for {crop}': '{crop} की रिपोर्ट हटाएँ',
  'Report deleted from this device.': 'रिपोर्ट इस डिवाइस से हटा दी गई।',
  'The report could not be deleted.': 'रिपोर्ट हटाई नहीं जा सकी।',
}

export default pages
