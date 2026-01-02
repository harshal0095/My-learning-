import { LanguageLevel, Story } from '../types';

export const STORIES_DATA: Story[] = [
  {
    id: 's-a1-01', level: LanguageLevel.A1, title: 'Der kleine Hund',
    paragraphs: [{ german: 'Ich habe einen kleinen Hund.', hindi: 'मेरे पास एक छोटा कुत्ता है।', pronunciation: 'इश हाबे आाइनन क्लाइनन हुन्ट।' }],
    vocabList: [{ word: 'Hund', meaning: 'कुत्ता' }], moralHindi: 'प्यार ज़रूरी है।'
  },
  {
    id: 's-a2-01', level: LanguageLevel.A2, title: 'Die Bremer Stadtmusikanten',
    paragraphs: [
      { german: 'Ein Esel, ein Hund, eine Katze und ein Hahn gehen nach Bremen.', hindi: 'एक गधा, एक कुत्ता, एक बिल्ली और एक मुर्गा ब्रेमेन जा रहे हैं।', pronunciation: 'आाइन एज़ेल, आाइन हुन्ट, आइने काट्त्से उंट आाइन हान गेहन नाख़ ब्रेमन।' },
      { german: 'Sie wollen Musik machen.', hindi: 'वे संगीत बनाना चाहते हैं।', pronunciation: 'ज़ी वोल्लन मुज़ीक माखन।' }
    ],
    vocabList: [{ word: 'Esel', meaning: 'गधा' }], moralHindi: 'एकता में बल है।'
  },
  {
    id: 's-a1-02', level: LanguageLevel.A1, title: 'Meine Familie',
    paragraphs: [
      { german: 'Das ist meine Familie.', hindi: 'यह मेरा परिवार है।', pronunciation: 'डास इस्ट माइने फ़ामील्ये।' },
      { german: 'Mein Vater heißt Peter.', hindi: 'मेरे पिता का नाम पीटर है।', pronunciation: 'माइन फ़ाटर हाइस्ट पीटर।' },
      { german: 'Meine Mutter heißt Maria.', hindi: 'मेरी माँ का नाम मारिया है।', pronunciation: 'माइने मुटर हाइस्ट मारिया।' }
    ],
    vocabList: [{ word: 'Familie', meaning: 'परिवार' }, { word: 'Vater', meaning: 'पिता' }, { word: 'Mutter', meaning: 'माता' }],
    moralHindi: 'परिवार सबसे ऊपर है।'
  },
  {
    id: 's-a1-03', level: LanguageLevel.A1, title: 'Der rote Apfel',
    paragraphs: [
      { german: 'Hier ist ein Apfel.', hindi: 'यहाँ एक सेब है।', pronunciation: 'हीर इस्ट आाइन आप्फ़ेल।' },
      { german: 'Der Apfel ist rot und süß.', hindi: 'सेब लाल और मीठा है।', pronunciation: 'डेर आप्फ़ेल इस्ट रोट उंट ज़्यूस।' },
      { german: 'Ich esse den Apfel gerne.', hindi: 'मुझे सेब खाना पसंद है।', pronunciation: 'इश एस्से डेन आप्फ़ेल गेर्ने।' }
    ],
    vocabList: [{ word: 'Apfel', meaning: 'सेब' }, { word: 'rot', meaning: 'लाल' }, { word: 'süß', meaning: 'मीठा' }],
    moralHindi: 'सेहत ही धन है।'
  },
  {
    id: 's-a1-04', level: LanguageLevel.A1, title: 'Die Schule',
    paragraphs: [
      { german: 'Ich gehe in die Schule.', hindi: 'मैं स्कूल जाता हूँ।', pronunciation: 'इश गे-हे इन डी शू-ले।' },
      { german: 'In der Schule lerne ich Deutsch.', hindi: 'स्कूल में मैं जर्मन सीखता हूँ।', pronunciation: 'इन डेर शू-ले लर्ने इश डॉइच।' },
      { german: 'Mein Lehrer ist sehr nett.', hindi: 'मेरे शिक्षक बहुत अच्छे हैं।', pronunciation: 'माइन ले-रर इस्ट ज़ेयर नेट।' }
    ],
    vocabList: [{ word: 'Schule', meaning: 'स्कूल' }, { word: 'lernen', meaning: 'सीखना' }, { word: 'Lehrer', meaning: 'शिक्षक' }],
    moralHindi: 'शिक्षा प्रकाश है।'
  },
  {
    id: 's-a2-02', level: LanguageLevel.A2, title: 'Ein Tag im Park',
    paragraphs: [
      { german: 'Gestern bin ich in den Park gegangen.', hindi: 'कल मैं पार्क गया था।', pronunciation: 'गेस्टर्न बिन इश इन डेन पार्क गे-गांगन।' },
      { german: 'Die Sonne hat hell geschienen.', hindi: 'सूरज तेज़ चमक रहा था।', pronunciation: 'डी ज़ोन-ने हाट हेल गे-शीनन।' },
      { german: 'Ich habe ein Buch auf der Bank gelesen.', hindi: 'मैंने बेंच पर एक किताब पढ़ी।', pronunciation: 'इश हाबे आाइन बूख़ आउफ़ डेर बांक गे-लेज़न।' }
    ],
    vocabList: [{ word: 'Sonne', meaning: 'सूरज' }, { word: 'Bank', meaning: 'बेंच' }, { word: 'gelesen', meaning: 'पढ़ा' }],
    moralHindi: 'प्रकृति के साथ समय बिताएं।'
  },
  {
    id: 's-a2-03', level: LanguageLevel.A2, title: 'Der schlaue Fuchs',
    paragraphs: [
      { german: 'Ein Fuchs sieht einen Raben mit Käse.', hindi: 'एक लोमड़ी एक कौवे को पनीर के साथ देखती है।', pronunciation: 'आाइन फ़ुक्स ज़ीट आाइनन रा-बन मिट कै-ज़े।' },
      { german: 'Der Fuchs sagt: "Du singst so schön!"', hindi: 'लोमड़ी कहती है: "तुम कितना सुंदर गाते हो!"', pronunciation: 'डेर फ़ुक्स ज़ाग्ट: डू ज़िंग्स्ट ज़ो शॉन!' },
      { german: 'Der Rabe öffnet den Mund und der Käse fällt.', hindi: 'कौआ अपना मुँह खोलता है और पनीर गिर जाता है।', pronunciation: 'डेर रा-बे उफ़-नेट डेन मुन्ट उंट डेर कै-ज़े फ़ैल्ट।' }
    ],
    vocabList: [{ word: 'Fuchs', meaning: 'लोमड़ी' }, { word: 'Rabe', meaning: 'कौआ' }, { word: 'Käse', meaning: 'पनीर' }],
    moralHindi: 'झूठी तारीफ से बचें।'
  },
  {
    id: 's-b1-01', level: LanguageLevel.B1, title: 'Die Zukunft der Technologie',
    paragraphs: [
      { german: 'Technologie verändert unser Leben jeden Tag.', hindi: 'तकनीक हर दिन हमारे जीवन को बदल रही है।', pronunciation: 'तेश-नो-लो-गी फेर-एन-डर्ट उन-ज़र ले-बन ये-डन टाग।' },
      { german: 'Künstliche Intelligenz wird immer wichtiger.', hindi: 'आर्टिफिशियल इंटेलिजेंस तेजी से महत्वपूर्ण होती जा रही है।', pronunciation: 'कुन्स्ट-लिशे इन-टे-ली-गेन्स विर्ड इम-मर विश-टिशर।' },
      { german: 'Wir müssen lernen, verantwortungsvoll damit umzugehen.', hindi: 'हमें इसके साथ जिम्मेदारी से व्यवहार करना सीखना चाहिए।', pronunciation: 'वीर मुस-सन लेर-नन, फेर-आन्त-वोर-टुंग्स-फोल डा-मिट उम-त्सू-गे-हन।' }
    ],
    vocabList: [{ word: 'Zukunft', meaning: 'भविष्य' }, { word: 'verändert', meaning: 'बदलता है' }, { word: 'wichtiger', meaning: 'ज़्यादा महत्वपूर्ण' }],
    moralHindi: 'बदलाव के लिए तैयार रहें।'
  },
  {
    id: 's-a1-05', level: LanguageLevel.A1, title: 'Das Wetter',
    paragraphs: [
      { german: 'Heute regnet es viel.', hindi: 'आज बहुत बारिश हो रही है।', pronunciation: 'हॉइ-टे रेग्-नेट एस फ़ील।' },
      { german: 'Ich brauche einen Regenschirm.', hindi: 'मुझे एक छाते की ज़रूरत है।', pronunciation: 'इश ब्राउ-ख़े आाइनन रे-गन-शिर्म।' },
      { german: 'Aber bald kommt wieder die Sonne.', hindi: 'लेकिन जल्द ही फिर से सूरज निकलेगा।', pronunciation: 'आ-बर बाल्ड कोम्ट वीडर डी ज़ोन-ने।' }
    ],
    vocabList: [{ word: 'Regen', meaning: 'बारिश' }, { word: 'Regenschirm', meaning: 'छाता' }, { word: 'brauchen', meaning: 'ज़रूरत' }],
    moralHindi: 'मुश्किल समय भी बीत जाता है।'
  },
  {
    id: 's-a1-06', level: LanguageLevel.A1, title: 'Mein Haustier',
    paragraphs: [
      { german: 'Ich habe eine kleine Katze.', hindi: 'मेरे पास एक छोटी बिल्ली है।', pronunciation: 'इश हाबे आइने क्लाइने काट्त्से।' },
      { german: 'Sie heißt Luna und ist weiß.', hindi: 'उसका नाम लूना है और वह सफेद है।', pronunciation: 'ज़ी हाइस्ट लूना उंट इस्ट वाइस।' },
      { german: 'Luna spielt gerne mit Bällen.', hindi: 'लूना को गेंदों से खेलना पसंद है।', pronunciation: 'लूना श्पील्ट गेर्ने मिट बैल्लन।' }
    ],
    vocabList: [{ word: 'Katze', meaning: 'बिल्ली' }, { word: 'weiß', meaning: 'सफेद' }, { word: 'spielen', meaning: 'खेलना' }],
    moralHindi: 'जानवरों से प्यार करें।'
  },
  {
    id: 's-a2-04', level: LanguageLevel.A2, title: 'Ein Besuch bei den Großeltern',
    paragraphs: [
      { german: 'Am Wochenende besuche ich meine Großeltern auf dem Land.', hindi: 'सप्ताहांत में मैं गाँव में अपने दादा-दादी के घर जाता हूँ।', pronunciation: 'आम वो-खन-एन-डे बे-ज़ू-खे इश माइने ग्रो-स-एल-टर्न आउफ़ डेम लान्ट।' },
      { german: 'Wir essen zusammen Kuchen im Garten.', hindi: 'हम बगीचे में साथ मिलकर केक खाते हैं।', pronunciation: 'वीर एस-सन त्सू-ज़ाम-मन कू-खन इम गार-टन।' },
      { german: 'Mein Großvater erzählt mir alte Geschichten.', hindi: 'मेरे दादाजी मुझे पुरानी कहानियाँ सुनाते हैं।', pronunciation: 'माइन ग्रो-स-फ़ा-टर एर-त्सेल-ट मियर आल्-टे गे-शिश-टन।' }
    ],
    vocabList: [{ word: 'Großeltern', meaning: 'दादा-दादी / नाना-नानी' }, { word: 'Kuchen', meaning: 'केक' }, { word: 'Geschichten', meaning: 'कहानियाँ' }],
    moralHindi: 'बुजुर्गों का सम्मान करें।'
  },
  {
    id: 's-b1-02', level: LanguageLevel.B1, title: 'Umweltschutz im Alltag',
    paragraphs: [
      { german: 'Jeder kann etwas für die Umwelt tun.', hindi: 'हर कोई पर्यावरण के लिए कुछ कर सकता है।', pronunciation: 'ये-डर कान एत-वास फ़्यूर डी उम-वेल्ट टून।' },
      { german: 'Man sollte Plastikmüll vermeiden und Energie sparen.', hindi: 'प्लास्टिक कचरे से बचना चाहिए और ऊर्जा बचानी चाहिए।', pronunciation: 'मान ज़ोल-टे प्लास-टिक-म्युल फेर-माइ-डन उंट ए-नर-गी श्पा-रन।' },
      { german: 'Gemeinsam können wir unseren Planeten schützen.', hindi: 'साथ मिलकर हम अपने ग्रह की रक्षा कर सकते हैं।', pronunciation: 'गे-माइन-ज़ाम कुन-नन वीर उन-ज़े-रन प्ला-ने-टन शुत-त्सन।' }
    ],
    vocabList: [{ word: 'Umweltschutz', meaning: 'पर्यावरण संरक्षण' }, { word: 'vermeiden', meaning: 'बचना / टालना' }, { word: 'schützen', meaning: 'रक्षा करना' }],
    moralHindi: 'धरती को बचाएं।'
  },
  {
    id: 's-a1-07', level: LanguageLevel.A1, title: 'Das Frühstück',
    paragraphs: [
      { german: 'Zum Frühstück esse ich Brot mit Marmelade.', hindi: 'नाश्ते में मैं जैम के साथ ब्रेड खाता हूँ।', pronunciation: 'त्सुम फ़्रू-श्टुक एस्से इश ब्रोट मिट मार-मे-ला-डे।' },
      { german: 'Dazu trinke ich eine Tasse Tee.', hindi: 'उसके साथ मैं एक कप चाय पीता हूँ।', pronunciation: 'डा-त्सू ट्रिन्के इश आइने टास-से टे।' },
      { german: 'Das Frühstück ist die wichtigste Mahlzeit.', hindi: 'नाश्ता सबसे महत्वपूर्ण भोजन है।', pronunciation: 'डास फ़्रू-श्टुक इस्ट डी विश-टिश-टे माल-त्साइट।' }
    ],
    vocabList: [{ word: 'Brot', meaning: 'ब्रेड' }, { word: 'Marmelade', meaning: 'जैम' }, { word: 'Mahlzeit', meaning: 'भोजन' }],
    moralHindi: 'सुबह का नाश्ता कभी न छोड़ें।'
  },
  {
    id: 's-a1-08', level: LanguageLevel.A1, title: 'Der Markt',
    paragraphs: [
      { german: 'Heute gehen wir auf den Markt.', hindi: 'आज हम बाज़ार जा रहे हैं।', pronunciation: 'हॉइ-टे गे-हन वीर आउफ़ डेन मार्केट।' },
      { german: 'Es gibt dort frisches Obst und Gemüse.', hindi: 'वहाँ ताज़े फल और सब्ज़ियाँ मिलती हैं।', pronunciation: 'एस गिब्ट डोर्ट फ़्रिशेस ओब्स्ट उंट गे-म्यू-ज़े।' },
      { german: 'Meine Mutter kauft Bananen und Äpfel.', hindi: 'मेरी माँ केले और सेब खरीदती हैं।', pronunciation: 'माइने मुटर काउफ़्ट बा-ना-नन उंट एप-फ़ेल।' }
    ],
    vocabList: [{ word: 'Markt', meaning: 'बाज़ार' }, { word: 'frisch', meaning: 'ताज़ा' }, { word: 'Gemüse', meaning: 'सब्ज़ियाँ' }],
    moralHindi: 'ताज़ा और स्वास्थ्यवर्धक खाएं।'
  },
  {
    id: 's-a2-05', level: LanguageLevel.A2, title: 'Die Reise nach Berlin',
    paragraphs: [
      { german: 'Nächsten Monat fliege ich nach Berlin.', hindi: 'अगले महीने मैं बर्लिन जा रहा हूँ।', pronunciation: 'नेश-टन मो-नाट फ़्ली-गे इश नाख़ बेर-लीन।' },
      { german: 'Ich möchte das Brandenburger Tor sehen.', hindi: 'मैं ब्रैंडनबर्ग गेट देखना चाहता हूँ।', pronunciation: 'इश म्युश्टे डास ब्रान-डन-बुर-गर टोर ज़े-हन।' },
      { german: 'Berlin ist eine sehr interessante Stadt.', hindi: 'बर्लिन एक बहुत ही दिलचस्प शहर है।', pronunciation: 'बेर-लीन इस्ट आइने ज़ेयर इन-टे-रे-सान-टे श्टाट।' }
    ],
    vocabList: [{ word: 'fliegen', meaning: 'उड़ना / हवाई जहाज़ से जाना' }, { word: 'sehen', meaning: 'देखना' }, { word: 'Stadt', meaning: 'शहर' }],
    moralHindi: 'नई जगहों की यात्रा करें।'
  },
  {
    id: 's-a1-09', level: LanguageLevel.A1, title: 'Mein Zimmer',
    paragraphs: [
      { german: 'Mein Zimmer ist klein aber gemütlich.', hindi: 'मेरा कमरा छोटा है लेकिन आरामदायक है।', pronunciation: 'माइन त्सिम-मर इस्ट क्लाइन आ-बर गे-म्यूट-लिश।' },
      { german: 'Es gibt ein Bett, einen Tisch und einen Stuhl.', hindi: 'वहाँ एक बिस्तर, एक मेज और एक कुर्सी है।', pronunciation: 'एस गिब्ट आाइन बेट, आाइनन टिश उंट आाइनन श्टूल।' },
      { german: 'An der Wand hängt ein Bild.', hindi: 'दीवार पर एक तस्वीर टंगी है।', pronunciation: 'आन डेर वान्त हेंग्ट आाइन बिल्ट।' }
    ],
    vocabList: [{ word: 'Zimmer', meaning: 'कमरा' }, { word: 'Bett', meaning: 'बिस्तर' }, { word: 'gemütlich', meaning: 'आरामदायक' }],
    moralHindi: 'अपने घर से प्यार करें।'
  },
  {
    id: 's-a1-10', level: LanguageLevel.A1, title: 'Sport ist gesund',
    paragraphs: [
      { german: 'Ich mache jeden Morgen Sport.', hindi: 'मैं हर सुबह खेल/व्यायाम करता हूँ।', pronunciation: 'इश मा-खे ये-डन मोर-गन श्पोर्ट।' },
      { german: 'Ich spiele gerne Fußball mit meinen Freunden.', hindi: 'मुझे अपने दोस्तों के साथ फुटबॉल खेलना पसंद है।', pronunciation: 'इश श्पी-ले गेर्-ने फ़ुस-बाल मिट माइ-नन फ़्रॉइन-डन।' },
      { german: 'Sport hält uns fit und aktiv.', hindi: 'खेल हमें फिट और सक्रिय रखता है।', pronunciation: 'श्पोर्ट हेल-ट उन्स फ़िट उंट आक-टीफ़।' }
    ],
    vocabList: [{ word: 'Sport', meaning: 'खेल / व्यायाम' }, { word: 'Fußball', meaning: 'फुटबॉल' }, { word: 'Freunde', meaning: 'दोस्त' }],
    moralHindi: 'स्वस्थ रहने के लिए व्यायाम करें।'
  },
  {
    id: 's-a2-06', level: LanguageLevel.A2, title: 'Der verlorene Schlüssel',
    paragraphs: [
      { german: 'Heute Morgen konnte ich meinen Schlüssel nicht finden.', hindi: 'आज सुबह मुझे अपनी चाबी नहीं मिल रही थी।', pronunciation: 'हॉइ-टे मोर-गन कोन-टे इश माइ-नन श्ल्युस-सेल निश्ट फ़िन-डन।' },
      { german: 'Ich habe überall gesucht: in der Tasche und unter dem Tisch.', hindi: 'मैंने हर जगह ढूँढा: बैग में और मेज के नीचे।', pronunciation: 'इश हा-बे यू-बर-आल गे-ज़ूख़्ट: इन डेर टा-शे उंट उन-टर डेम टिश।' },
      { german: 'Endlich habe ich ihn im Kühlschrank gefunden!', hindi: 'अंत में वह मुझे फ्रिज में मिली!', pronunciation: 'एन्ट-लिश हा-बे इश ईन इम क्युल-श्रांक गे-फ़ुन-डन!' }
    ],
    vocabList: [{ word: 'Schlüssel', meaning: 'चाबी' }, { word: 'überall', meaning: 'हर जगह' }, { word: 'gefunden', meaning: 'मिल गया' }],
    moralHindi: 'चीजों को सही जगह पर रखें।'
  },
  {
    id: 's-b1-03', level: LanguageLevel.B1, title: 'Die Bedeutung von Sprachen',
    paragraphs: [
      { german: 'Das Lernen einer neuen Sprache öffnet viele Türen.', hindi: 'एक नई भाषा सीखना कई दरवाजे खोलता है।', pronunciation: 'डास लेर-नन आइ-नर नॉइ-एन श्प्रा-खे उफ़-नेट फ़ी-ले ट्यू-रन।' },
      { german: 'Man versteht andere Kulturen besser und findet neue Freunde.', hindi: 'इंसान दूसरी संस्कृतियों को बेहतर समझता है और नए दोस्त बनाता है।', pronunciation: 'मान फ़ेर-श्टेट आन-डे-रे कुल-टू-रन बेस-सर उंट फ़िन-डेट नॉइ-ए फ़्रॉइन-डे।' },
      { german: 'Es erfordert Geduld, aber es lohnt sich am Ende.', hindi: 'इसके लिए धैर्य की आवश्यकता होती है, लेकिन अंत में यह फायदेमंद होता है।', pronunciation: 'एस एर-फ़ोर-डर्ट गे-डुल्ट, आ-बर एस लोन्ट ज़िश आम एन-डे।' }
    ],
    vocabList: [{ word: 'Sprache', meaning: 'भाषा' }, { word: 'Kulturen', meaning: 'संस्कृतियाँ' }, { word: 'Geduld', meaning: 'धैर्य' }],
    moralHindi: 'सीखना कभी बंद न करें।'
  },
  {
    id: 's-a1-11', level: LanguageLevel.A1, title: 'Mein Lieblingstier',
    paragraphs: [
      { german: 'Mein Lieblingstier ist der Elefant.', hindi: 'मेरा पसंदीदा जानवर हाथी है।', pronunciation: 'माइन लीब-लिंग्स-टीयर इस्ट डेर ए-ले-फ़ान्त।' },
      { german: 'Elefanten sind sehr groß und stark.', hindi: 'हाथी बहुत बड़े और शक्तिशाली होते हैं।', pronunciation: 'ए-ले-फ़ान-टन ज़िन्ड ज़ेयर ग्रो-स उंट श्टार्क।' },
      { german: 'Sie leben in Afrika und Asien.', hindi: 'वे अफ्रीका और एशिया में रहते हैं।', pronunciation: 'ज़ी ले-बन इन आ-फ़्री-का उंट आ-ज़्यन।' }
    ],
    vocabList: [{ word: 'Elefant', meaning: 'हाथी' }, { word: 'groß', meaning: 'बड़ा' }, { word: 'stark', meaning: 'शक्तिशाली' }],
    moralHindi: 'प्रकृति की सुंदरता का आनंद लें।'
  },
  {
    id: 's-a1-12', level: LanguageLevel.A1, title: 'Farben lernen',
    paragraphs: [
      { german: 'Die Welt ist bunt.', hindi: 'दुनिया रंगीन है।', pronunciation: 'डी वेल्ट इस्ट बुन्ट।' },
      { german: 'Der Himmel ist blau und das Gras ist grün.', hindi: 'आसमान नीला है और घास हरी है।', pronunciation: 'डेर हिम-मेल इस्ट ब्लाउ उंट डास ग्रास इस्ट ग्र्युन।' },
      { german: 'Meine Lieblingsfarbe ist Gelb wie die Sonne.', hindi: 'मेरा पसंदीदा रंग पीला है जैसे सूरज।', pronunciation: 'माइने लीब-लिंग्स-फ़ार-बे इस्ट गेल्ब वी डी ज़ोन-ने।' }
    ],
    vocabList: [{ word: 'bunt', meaning: 'रंगीन' }, { word: 'Himmel', meaning: 'आसमान' }, { word: 'Farbe', meaning: 'रंग' }],
    moralHindi: 'रंगों से जीवन खुशहाल बनता है।'
  },
  {
    id: 's-a2-07', level: LanguageLevel.A2, title: 'Ein Wochenende in den Bergen',
    paragraphs: [
      { german: 'Letztes Wochenende sind wir in die Alpen gefahren.', hindi: 'पिछले सप्ताहांत हम आल्प्स (पहाड़ों) गए थे।', pronunciation: 'लेट्स-टेस वो-खन-एन-डे ज़िन्ड वीर इन डी आल-पन गे-फ़ा-रन।' },
      { german: 'Wir haben eine lange Wanderung gemacht.', hindi: 'हमने एक लंबी पदयात्रा (ट्रैकिंग) की।', pronunciation: 'वीर हा-बन आइने लां-गे वान-डे-रुंग गे-माख़्ट।' },
      { german: 'Die Aussicht von oben war einfach fantastisch.', hindi: 'ऊपर से नज़ारा बस शानदार था।', pronunciation: 'डी आउस-ज़िश्ट फ़ोन ओ-बन वार आइन-फ़ाख़ फ़ान-टास-टिश।' }
    ],
    vocabList: [{ word: 'Berge', meaning: 'पहाड़' }, { word: 'Wanderung', meaning: 'पदयात्रा / ट्रेकिंग' }, { word: 'Aussicht', meaning: 'नज़ारा' }],
    moralHindi: 'कड़ी मेहनत का फल मीठा होता है।'
  },
  {
    id: 's-b1-04', level: LanguageLevel.B1, title: 'Gesunde Ernährung',
    paragraphs: [
      { german: 'Gesunde Ernährung ist die Basis für ein langes Leben.', hindi: 'स्वस्थ आहार लंबे जीवन का आधार है।', pronunciation: 'गे-ज़ुन-डे एर-ने-रुंग इस्ट डी बा-ज़िस फ़्यूर आाइन लां-गेस ले-बन।' },
      { german: 'Man sollte weniger Zucker essen und mehr Wasser trinken.', hindi: 'इंसान को कम चीनी खानी चाहिए और अधिक पानी पीना चाहिए।', pronunciation: 'मान ज़ोल-टे वे-नी-गर त्सु-कर एस-सन उंट मेयर वा-सर ट्रिन्-कन।' },
      { german: 'Frisches Obst liefert wichtige Vitamine für den Körper.', hindi: 'ताज़ा फल शरीर के लिए महत्वपूर्ण विटामिन प्रदान करते हैं।', pronunciation: 'फ़्रि-शेस ओब्स्ट ली-फ़र्ट विश-टी-गे वी-टा-मी-ने फ़्यूर डेन क्योर-पर।' }
    ],
    vocabList: [{ word: 'Ernährung', meaning: 'आहार / पोषण' }, { word: 'Zucker', meaning: 'चीनी' }, { word: 'Körper', meaning: 'शरीर' }],
    moralHindi: 'जैसा अन्न, वैसा मन।'
  },
  {
    id: 's-a1-13', level: LanguageLevel.A1, title: 'Mein Geburtstag',
    paragraphs: [
      { german: 'Heute habe ich Geburtstag.', hindi: 'आज मेरा जन्मदिन है।', pronunciation: 'हॉइ-टे हा-बे इश गे-बुर्ट्स-टाग।' },
      { german: 'Ich bin jetzt acht Jahre alt.', hindi: 'मैं अब आठ साल का हूँ।', pronunciation: 'इश बिन येट्स्ट आख्ट या-रे आल्ट।' },
      { german: 'Es gibt eine große Torte und viele Geschenke.', hindi: 'एक बड़ा केक और कई उपहार हैं।', pronunciation: 'एस गिब्ट आइने ग्रो-से टोर-टे उंट फ़ी-ले गे-शें-के।' }
    ],
    vocabList: [{ word: 'Geburtstag', meaning: 'जन्मदिन' }, { word: 'Torte', meaning: 'केक' }, { word: 'Geschenke', meaning: 'उपहार' }],
    moralHindi: 'खुशियाँ बांटने से बढ़ती हैं।'
  },
  {
    id: 's-a1-14', level: LanguageLevel.A1, title: 'Die Uhrzeit',
    paragraphs: [
      { german: 'Wie spät ist es?', hindi: 'कितने बजे हैं?', pronunciation: 'वी श्पेट इस्ट एस?' },
      { german: 'Es ist genau acht Uhr morgens.', hindi: 'सुबह के ठीक आठ बजे हैं।', pronunciation: 'एस इस्ट गे-नाउ आख्ट ऊर मोर-गन्स।' },
      { german: 'Zeit für die Schule!', hindi: 'स्कूल का समय हो गया!', pronunciation: 'त्साइट फ़्यूर डी शू-ले!' }
    ],
    vocabList: [{ word: 'Uhrzeit', meaning: 'समय' }, { word: 'genau', meaning: 'सटीक / बिल्कुल' }, { word: 'Zeit', meaning: 'समय' }],
    moralHindi: 'समय का पाबंद बनें।'
  },
  {
    id: 's-a2-08', level: LanguageLevel.A2, title: 'Ein neuer Nachbar',
    paragraphs: [
      { german: 'Letzte Woche ist ein neuer Nachbar eingezogen.', hindi: 'पिछले हफ्ते एक नया पड़ोसी रहने आया।', pronunciation: 'लेट्स-टे वो-खे इस्ट आाइन नॉइ-एर नाख़-बार आाइन-गे-त्सो-गन।' },
      { german: 'Er kommt aus Italien und spricht ein wenig Deutsch.', hindi: 'वह इटली से है और थोड़ी जर्मन बोलता है।', pronunciation: 'एर कोम्ट आउस ई-टा-ल्यन उंट श्प्रेश्ट आाइन वे-निश डॉइच।' },
      { german: 'Wir haben ihn zum Kaffee eingeladen.', hindi: 'हमने उसे कॉफी पर आमंत्रित किया है।', pronunciation: 'वीर हा-बन ईन त्सुम का-फ़े आाइन-गे-ला-डन।' }
    ],
    vocabList: [{ word: 'Nachbar', meaning: 'पड़ोसी' }, { word: 'eingezogen', meaning: 'रहने आया' }, { word: 'wenig', meaning: 'थोड़ा' }],
    moralHindi: 'मिलनसार बनें।'
  },
  {
    id: 's-b1-05', level: LanguageLevel.B1, title: 'Berufswahl',
    paragraphs: [
      { german: 'Die Wahl des richtigen Berufes ist eine schwierige Entscheidung.', hindi: 'सही पेशे का चुनाव एक कठिन निर्णय है।', pronunciation: 'डी वाल डेस रिश-टी-गन बे-रू-फ़ेस इस्ट आइने श्वि-री-गे एन्ट-शाई-डुंग।' },
      { german: 'Man sollte seine Talente und Interessen berücksichtigen.', hindi: 'इंसान को अपनी प्रतिभा और रुचियों पर विचार करना चाहिए।', pronunciation: 'मान ज़ोल-टे ज़ाई-ने टा-लेन-टे उंट इन-टे-रेस्-सन बे-रुयक्-ज़िश-टी-गन।' },
      { german: 'Ein Job sollte nicht nur Geld bringen, sondern auch Spaß machen.', hindi: 'एक नौकरी को न केवल पैसा देना चाहिए, बल्कि उसमें मज़ा भी आना चाहिए।', pronunciation: 'आाइन जोब ज़ोल-टे निश्ट नूर गेल्ट ब्रिंग-नन, ज़ोन-डेर्न आउख़ श्पास मा-खन।' }
    ],
    vocabList: [{ word: 'Berufswahl', meaning: 'पेशे का चुनाव' }, { word: 'Entscheidung', meaning: 'निर्णय' }, { word: 'Interessen', meaning: 'रुचियाँ' }],
    moralHindi: 'अपने जुनून का पालन करें।'
  },
  {
    id: 's-a1-15', level: LanguageLevel.A1, title: 'Im Restaurant',
    paragraphs: [
      { german: 'Ich möchte einen Tisch für zwei Personen reservieren.', hindi: 'मैं दो लोगों के लिए एक टेबल बुक करना चाहता हूँ।', pronunciation: 'इश म्युश्टे आाइनन टिश फ़्यूर त्वाई पेर-ज़ो-नन रे-ज़ेर-वी-रन।' },
      { german: 'Die Speisekarte, bitte.', hindi: 'मेन्यू कार्ड, कृपया।', pronunciation: 'डी श्पाइ-ज़े-कार-टे बिट्टे।' },
      { german: 'Ich nehme ein Schnitzel und ein Mineralwasser.', hindi: 'मैं एक श्नाइटल और एक मिनरल वाटर लूँगा।', pronunciation: 'इश ने-मे आाइन श्नाइट-त्सेल उंट आाइन मी-ने-राल-वा-सर।' }
    ],
    vocabList: [{ word: 'Restaurant', meaning: 'रेस्तरां' }, { word: 'Speisekarte', meaning: 'मेन्यू कार्ड' }, { word: 'reservieren', meaning: 'आरक्षित करना' }],
    moralHindi: 'शिष्टाचार और अच्छे व्यवहार की हमेशा सराहना की जाती है।'
  },
  {
    id: 's-a1-16', level: LanguageLevel.A1, title: 'Mein Schultag',
    paragraphs: [
      { german: 'Die Schule beginnt um acht Uhr.', hindi: 'स्कूल सुबह आठ बजे शुरू होता है।', pronunciation: 'डी शू-ले बे-गिन्ट उम आख्ट ऊर।' },
      { german: 'Wir haben viele Fächer: Mathe, Deutsch und Musik.', hindi: 'हमारे पास कई विषय हैं: गणित, जर्मन और संगीत।', pronunciation: 'वीर हा-बन फ़ी-ले फ़ेश-अर: मा-टे, डॉइच उंट मु-ज़ीक।' },
      { german: 'In der Pause spielen wir auf dem Schulhof.', hindi: 'लंच ब्रेक में हम स्कूल के मैदान में खेलते हैं।', pronunciation: 'इन डेर पाउ-ज़े श्पी-लन वीर आउफ़ डेम शूल-होफ़।' }
    ],
    vocabList: [{ word: 'Schule', meaning: 'स्कूल' }, { word: 'Fächer', meaning: 'विषय' }, { word: 'Pause', meaning: 'ब्रेक / अंतराल' }],
    moralHindi: 'नियमित रूप से पढ़ाई करें।'
  },
  {
    id: 's-a2-09', level: LanguageLevel.A2, title: 'Ein Tag am Strand',
    paragraphs: [
      { german: 'Im Sommer fahren wir oft an die Ostsee.', hindi: 'गर्मियों में हम अक्सर बाल्टिक सागर (बीच) जाते हैं।', pronunciation: 'इम ज़ोम-मर फ़ा-रन वीर ओफ़्ट आन डी ओस्ट-ज़े।' },
      { german: 'Wir schwimmen im Meer und bauen Sandburgen.', hindi: 'हम समुद्र में तैरते हैं और रेत के महल बनाते हैं।', pronunciation: 'वीर श्विम-मन इम मेयर उंट बाउ-एन ज़ान्ट-बुर-गन।' },
      { german: 'Abends essen wir frischen Fisch im Restaurant.', hindi: 'शाम को हम रेस्तरां में ताज़ी मछली खाते हैं।', pronunciation: 'आ-बेंड्स एस्-सन वीर फ़्रि-शेन फ़िश इम रेस-टो-रां।' }
    ],
    vocabList: [{ word: 'Strand', meaning: 'बीच / समुद्र तट' }, { word: 'Meer', meaning: 'समुद्र' }, { word: 'Sandburgen', meaning: 'रेत के महल' }],
    moralHindi: 'यादें बनाना सबसे कीमती है।'
  },
  {
    id: 's-b1-06', level: LanguageLevel.B1, title: 'Die Energiewende',
    paragraphs: [
      { german: 'Deutschland setzt immer mehr auf erneuerbare Energien.', hindi: 'जर्मनी तेजी से अक्षय ऊर्जा (रिन्यूएबल एनर्जी) की ओर बढ़ रहा है।', pronunciation: 'डॉइच-लान्ट ज़ेट्स्ट इम-मर मेयर आउफ़ एर-नॉइ-एर-बा-रे ए-नेर-गीन।' },
      { german: 'Windkraft und Solarenergie spielen dabei eine zentrale Rolle.', hindi: 'पवन ऊर्जा और सौर ऊर्जा इसमें केंद्रीय भूमिका निभाते हैं।', pronunciation: 'विन्ट-क्राफ़्ट उंट ज़ो-लार-ए-नेर-गी श्पी-लन डा-बाई आइने त्सन-ट्रा-ले रोल्-ले।' },
      { german: 'Ziel ist es, den CO2-Ausstoß drastisch zu reduzieren.', hindi: 'लक्ष्य CO2 उत्सर्जन को भारी रूप से कम करना है।', pronunciation: 'त्सील इस्ट एस, डेन त्से-ओ-त्वाई-आउस-श्टोस ड्रास-टिश त्सू रे-डू-त्सी-रन।' }
    ],
    vocabList: [{ word: 'Energiewende', meaning: 'ऊर्जा परिवर्तन' }, { word: 'erneuerbar', meaning: 'अक्षय / रिन्यूएबल' }, { word: 'reduzieren', meaning: 'कम करना' }],
    moralHindi: 'भविष्य के लिए पर्यावरण बचाएं।'
  },
  {
    id: 's-a1-17', level: LanguageLevel.A1, title: 'Der Bauernhof',
    paragraphs: [
      { german: 'Auf dem Bauernhof gibt es viele Tiere.', hindi: 'खेत (फार्म) पर कई जानवर हैं।', pronunciation: 'आउफ़ डेम बाउ-अर्न-होफ़ गिब्ट एस फ़ी-ले टी-रे।' },
      { german: 'Die Kühe geben Milch und die Hühner legen Eier.', hindi: 'गायें दूध देती हैं और मुर्गियाँ अंडे देती हैं।', pronunciation: 'डी क्यू-हे गे-बन मिल्श उंट डी ह्यु-नर ले-गन आइ-यर।' },
      { german: 'Der Bauer arbeitet jeden Tag sehr hart.', hindi: 'किसान हर दिन बहुत मेहनत करता है।', pronunciation: 'डेर बाउ-अर आर-बाई-टेट ये-डन टाग ज़ेयर हार्ट।' }
    ],
    vocabList: [{ word: 'Bauernhof', meaning: 'खेत / फार्म' }, { word: 'Tiere', meaning: 'जानवर' }, { word: 'Milch', meaning: 'दूध' }],
    moralHindi: 'मेहनत का सम्मान करें।'
  },
  {
    id: 's-a1-18', level: LanguageLevel.A1, title: 'Meine Hobbys',
    paragraphs: [
      { german: 'In meiner Freizeit lese ich gerne Bücher.', hindi: 'मैं अपने खाली समय में किताबें पढ़ना पसंद करता हूँ।', pronunciation: 'इन माइ-नर फ़्राइ-त्साइट ले-ज़े इश गेर्-ने ब्यु-शर।' },
      { german: 'Ich höre auch oft Musik oder gehe schwimmen.', hindi: 'मैं अक्सर संगीत भी सुनता हूँ या तैरने जाता हूँ।', pronunciation: 'इश ह्यु-रे आउख़ ओफ़्ट मु-ज़ीक ओ-डर गे-हे श्विम-मन।' },
      { german: 'Hobbys machen das Leben interessant.', hindi: 'शौक जीवन को दिलचस्प बनाते हैं।', pronunciation: 'हो-बीस मा-खन डास ले-बन इन-टे-रे-सान्ट।' }
    ],
    vocabList: [{ word: 'Freizeit', meaning: 'खाली समय' }, { word: 'Bücher', meaning: 'किताबें' }, { word: 'Musik', meaning: 'संगीत' }],
    moralHindi: 'अपने शौक के लिए समय निकालें।'
  },
  {
    id: 's-a2-10', level: LanguageLevel.A2, title: 'Ein kaputtes Auto',
    paragraphs: [
      { german: 'Gestern ist mein Auto auf der Autobahn stehen geblieben.', hindi: 'कल मेरी कार हाईवे पर खराब हो गई (रुक गई)।', pronunciation: 'गेस्टर्न इस्ट माइन आउ-टो आउफ़ डेर आउ-टो-बान श्टे-हन गे-ब्ली-बन।' },
      { german: 'Ich musste den Abschleppdienst anrufen.', hindi: 'मुझे टोइंग सर्विस (खींचने वाली गाड़ी) को फोन करना पड़ा।', pronunciation: 'इश मुस-टे डेन आप-श्लेप-डीन्स्ट आन-रू-फ़न।' },
      { german: 'Jetzt ist es in der Werkstatt zur Reparatur.', hindi: 'अब यह मरम्मत के लिए वर्कशॉप में है।', pronunciation: 'येट्स्ट इस्ट एस इन डेर वेर्क-श्टाट त्सुर रे-पा-रा-टूर।' }
    ],
    vocabList: [{ word: 'kaputt', meaning: 'खराब / टूटा हुआ' }, { word: 'Autobahn', meaning: 'हाईवे' }, { word: 'Werkstatt', meaning: 'कार्यशाला / वर्कशॉप' }],
    moralHindi: 'मुसीबत में धैर्य रखें।'
  },
  {
    id: 's-b1-07', level: LanguageLevel.B1, title: 'Heimat und Identität',
    paragraphs: [
      { german: 'Heimat ist für jeden Menschen etwas anderes.', hindi: 'वतन (होमलैंड) हर इंसान के लिए कुछ अलग होता है।', pronunciation: 'हाई-माट इस्ट फ़्यूर ये-डन मेन-शेन एत-वास आन-डे-रेस।' },
      { german: 'Es kann ein Ort sein, aber auch ein Gefühl oder eine Sprache.', hindi: 'यह एक जगह हो सकती है, लेकिन एक एहसास या भाषा भी हो सकती है।', pronunciation: 'एस कान आाइन ओर्ट ज़ाइन, आ-बर आउख़ आाइन गे-फ़्युल ओ-डर आइने श्प्रा-खे।' },
      { german: 'Wichtig ist, dass man sich dort wohl und sicher fühlt.', hindi: 'महत्वपूर्ण यह है कि इंसान वहां सहज और सुरक्षित महसूस करे।', pronunciation: 'विश-टिश इस्ट, डास मान ज़िश डोर्ट वोहल उंट ज़िश-अर फ़्युल-ट।' }
    ],
    vocabList: [{ word: 'Heimat', meaning: 'वतन / मातृभूमि' }, { word: 'Gefühl', meaning: 'एहसास / भावना' }, { word: 'sicher', meaning: 'सुरक्षित' }],
    moralHindi: 'अपनी जड़ों को कभी न भूलें।'
  },
  {
    id: 's-a1-19', level: LanguageLevel.A1, title: 'Der Winter',
    paragraphs: [
      { german: 'Im Winter ist es sehr kalt und es schneit oft.', hindi: 'सर्दियों में बहुत ठंड होती है और अक्सर बर्फ गिरती है।', pronunciation: 'इम विन-टर इस्ट एस ज़ेयर काल्ट उंट एस श्नाइट ओफ़्ट।' },
      { german: 'Ich trage eine warme Jacke, eine Mütze und Handschuhe.', hindi: 'मैं एक गर्म जैकेट, एक टोपी और दस्ताने पहनता हूँ।', pronunciation: 'इश ट्रा-गे आइने वार-मे या-के, आइने म्युक-त्से उंट हान्ट-शू-हे।' },
      { german: 'Wir bauen einen großen Schneemann im Garten.', hindi: 'हम बगीचे में एक बड़ा स्नोमैन बनाते हैं।', pronunciation: 'वीर बाउ-एन आाइनन ग्रो-सन श्ने-मान इम गार-टन।' }
    ],
    vocabList: [{ word: 'Winter', meaning: 'सर्दी' }, { word: 'schneien', meaning: 'बर्फ गिरना' }, { word: 'Jacke', meaning: 'जैकेट' }],
    moralHindi: 'प्रकृति के हर मौसम का आनंद लें।'
  },
  {
    id: 's-a1-20', level: LanguageLevel.A1, title: 'Einkaufen im Supermarkt',
    paragraphs: [
      { german: 'Ich brauche Brot, Milch und Eier.', hindi: 'मुझे ब्रेड, दूध और अंडों की ज़रूरत है।', pronunciation: 'इश ब्राउ-खे ब्रोट, मिल्श उंट आई-यर।' },
      { german: 'Ich gehe in den Supermarkt an der Ecke.', hindi: 'मैं कोने वाले सुपरमार्केट में जाता हूँ।', pronunciation: 'इश गे-हे इन डेन ज़ू-पर-मार्केट आन डेर ए-के।' },
      { german: 'Dort finde ich alles, was ich brauche.', hindi: 'वहाँ मुझे वह सब मिल जाता है जिसकी मुझे ज़रूरत है।', pronunciation: 'डोर्ट फ़िन-डे इश आल्-लेस, वास इश ब्राउ-खे।' }
    ],
    vocabList: [{ word: 'Supermarkt', meaning: 'सुपरमार्केट' }, { word: 'Ecke', meaning: 'कोना' }, { word: 'alles', meaning: 'सब कुछ' }],
    moralHindi: 'योजना बनाकर काम करना आसान होता है।'
  },
  {
    id: 's-a2-11', level: LanguageLevel.A2, title: 'Ein Überraschungsfest',
    paragraphs: [
      { german: 'Wir planen eine Überraschungsparty für meinen Freund.', hindi: 'हम अपने दोस्त के लिए एक सरप्राइज पार्टी प्लान कर रहे हैं।', pronunciation: 'वीर प्ला-नन आइने यू-बर-रा-शुंग्स-पार-टी फ़्यूर माइ-नन फ़्रॉइन्ट।' },
      { german: 'Er wird dreißig Jahre alt.', hindi: 'वह तीस साल का हो रहा है।', pronunciation: 'एर विर्ट ड्राई-सिस या-रे आल्ट।' },
      { german: 'Alle Freunde kommen und bringen Essen mit.', hindi: 'सभी दोस्त आ रहे हैं और साथ में खाना ला रहे हैं।', pronunciation: 'आल्-ले फ़्रॉइन-डे कोम-मन उंट ब्रिंग-नन एस-सन मिट।' }
    ],
    vocabList: [{ word: 'Überraschung', meaning: 'आश्चर्य / सरप्राइज' }, { word: 'dreißig', meaning: 'तीस' }, { word: 'planen', meaning: 'योजना बनाना' }],
    moralHindi: 'दोस्ती जीवन का सबसे बड़ा उपहार है।'
  },
  {
    id: 's-b1-08', level: LanguageLevel.B1, title: 'Die Arbeitswelt im Wandel',
    paragraphs: [
      { german: 'Homeoffice und flexible Arbeitszeiten werden immer beliebter.', hindi: 'वर्क फ्रॉम होम और लचीले काम के घंटे तेजी से लोकप्रिय हो रहे हैं।', pronunciation: 'होम-ऑफ़िस उंट फ़्लेक-सी-ब-ले आर-बाइट्स-त्साइटन वेर-डन इम-मर बे-लीब-टर।' },
      { german: 'Die Digitalisierung ermöglicht es, von überall aus zu arbeiten.', hindi: 'डिजिटलाइजेशन कहीं से भी काम करना संभव बनाता है।', pronunciation: 'डी डी-गी-टा-ली-ज़ी-रुंग एर-म्युक-लिश्ट एस, फ़ोन यू-बर-आल आउस त्सू आर-बाई-टन।' },
      { german: 'Dies bietet eine bessere Work-Life-Balance.', hindi: 'यह बेहतर वर्क-लाइफ बैलेंस प्रदान करता है।', pronunciation: 'डीज़ बी-टेट आइने बेस-से-रे वर्क-लाइफ-बा-लांस।' }
    ],
    vocabList: [{ word: 'Arbeitswelt', meaning: 'काम की दुनिया' }, { word: 'flexibel', meaning: 'लचीला' }, { word: 'ermöglichen', meaning: 'संभव बनाना' }],
    moralHindi: 'समय के साथ तालमेल बिठाना सफलता की कुंजी है।'
  },
  {
    id: 's-a1-21', level: LanguageLevel.A1, title: 'Der Frühling',
    paragraphs: [
      { german: 'Im Frühling werden die Bäume wieder grün.', hindi: 'वसंत में पेड़ फिर से हरे हो जाते हैं।', pronunciation: 'इम फ़्र्यू-लिंग वेर-डन डी बॉय-मे वीडर ग्र्युन।' },
      { german: 'Überall blühen bunte Blumen.', hindi: 'हर जगह रंग-बिरंगे फूल खिलते हैं।', pronunciation: 'यू-बर-आल ब्ल्यू-हन बुन-टे ब्लू-मन।' },
      { german: 'Die Vögel singen und es wird wärmer.', hindi: 'पक्षी गाते हैं और मौसम गर्म होने लगता है।', pronunciation: 'डी फ़्यो-गल ज़िंग-गन उंट एस विर्ट वेर-मर।' }
    ],
    vocabList: [{ word: 'Frühling', meaning: 'वसंत' }, { word: 'Blumen', meaning: 'फूल' }, { word: 'wärmer', meaning: 'अधिक गर्म' }],
    moralHindi: 'नई शुरुआत हमेशा सुंदर होती है।'
  },
  {
    id: 's-a1-22', level: LanguageLevel.A1, title: 'Mein Fahrrad',
    paragraphs: [
      { german: 'Ich habe ein neues Fahrrad.', hindi: 'मेरे पास एक नई साइकिल है।', pronunciation: 'इश हा-बे आाइन नॉइ-एस फ़ार-राड।' },
      { german: 'Es ist blau und sehr schnell.', hindi: 'यह नीली है और बहुत तेज़ है।', pronunciation: 'एस इस्ट ब्लाउ उंट ज़ेयर श्नेल।' },
      { german: 'Ich fahre damit jeden Tag zur Arbeit.', hindi: 'मैं इससे हर दिन काम पर जाता हूँ।', pronunciation: 'इश फ़ा-रे डा-मिट ये-डन टाग त्सुर आर-बाइट।' }
    ],
    vocabList: [{ word: 'Fahrrad', meaning: 'साइकिल' }, { word: 'schnell', meaning: 'तेज़' }, { word: 'fahren', meaning: 'चलाना / जाना' }],
    moralHindi: 'पर्यावरण के अनुकूल परिवहन का उपयोग करें।'
  },
  {
    id: 's-a2-12', level: LanguageLevel.A2, title: 'Ein Besuch im Zoo',
    paragraphs: [
      { german: 'Gestern waren wir im Zoo.', hindi: 'कल हम चिड़ियाघर गए थे।', pronunciation: 'गेस्टर्न वा-रन वीर इम त्सू।' },
      { german: 'Wir haben Löwen, Tiger und Giraffen gesehen.', hindi: 'हमने शेर, बाघ और जिराफ देखे।', pronunciation: 'वीर हा-बन लो-वन, टी-गर उंट गी-राफ़-फ़न गे-ज़े-हन।' },
      { german: 'Am lustigsten waren die Affen.', hindi: 'सबसे मजेदार बंदर थे।', pronunciation: 'आम लुस-टिश-टन वा-रन डी आफ़-फ़न।' }
    ],
    vocabList: [{ word: 'Zoo', meaning: 'चिड़ियाघर' }, { word: 'Löwen', meaning: 'शेर' }, { word: 'Affen', meaning: 'बंदर' }],
    moralHindi: 'सभी जीवों के प्रति दयालु रहें।'
  },
  {
    id: 's-b1-09', level: LanguageLevel.B1, title: 'Klimawandel und Waldsterben',
    paragraphs: [
      { german: 'Der Klimawandel bedroht unsere Wälder.', hindi: 'जलवायु परिवर्तन हमारे जंगलों के लिए खतरा है।', pronunciation: 'डेर क्ली-मा-वान-डेल बे-ड्रोट उन-ज़े-रे वेल-डर।' },
      { german: 'Lange Trockenperioden machen die Bäume anfällig für Schädlinge.', hindi: 'लंबे सूखे के दौर पेड़ों को कीटों (पेस्ट्स) के प्रति संवेदनशील बना देते हैं।', pronunciation: 'लां-गे ट्रोक-कन-पे-रयोडन मा-खन डी बॉय-मे आन-फ़ेल-लिश फ़्यूर शेड-लिंगे।' },
      { german: 'Wir müssen den Wald schützen, um das ökologische Gleichgewicht zu bewahren.', hindi: 'पारिस्थितिक संतुलन बनाए रखने के लिए हमें जंगल की रक्षा करनी चाहिए।', pronunciation: 'वीर मुस-सन डेन वाल्ट शुत-त्सन, उम डास उ-को-लो-गी-शे ग्लाइश-गे-विश्ट त्सू बे-वा-रन।' }
    ],
    vocabList: [{ word: 'Klimawandel', meaning: 'जलवायु परिवर्तन' }, { word: 'bedrohen', meaning: 'खतरा होना' }, { word: 'Gleichgewicht', meaning: 'संतुलन' }],
    moralHindi: 'जंगल हैं तो हम हैं।'
  },
  {
    id: 's-a1-23', level: LanguageLevel.A1, title: 'Kochen macht Spaß',
    paragraphs: [
      { german: 'Ich koche gerne für meine Freunde.', hindi: 'मुझे अपने दोस्तों के लिए खाना बनाना पसंद है।', pronunciation: 'इश को-खे गेर्-ने फ़्यूर माइ-ने फ़्रॉिन-डे।' },
      { german: 'Heute mache ich Nudeln mit Tomatensoße.', hindi: 'आज मैं पास्ता/नूडल्स टमाटर सॉस के साथ बना रहा हूँ।', pronunciation: 'हॉइ-टे मा-खे इश नू-डलन मिट टो-मा-टन-ज़ो-से।' },
      { german: 'Es riecht sehr gut in der Küche.', hindi: 'रसोई में बहुत अच्छी खुशबू आ रही है।', pronunciation: 'एस रिश्ट ज़ेयर गुट इन डेर क्यु-शे।' }
    ],
    vocabList: [{ word: 'kochen', meaning: 'खाना बनाना' }, { word: 'Nudeln', meaning: 'पास्ता / नूडल्स' }, { word: 'Küche', meaning: 'रसोई' }],
    moralHindi: 'प्यार से बनाया गया खाना सबसे स्वादिष्ट होता है।'
  },
  {
    id: 's-a1-24', level: LanguageLevel.A1, title: 'Der Herbst',
    paragraphs: [
      { german: 'Im Herbst fallen die Blätter von den Bäumen.', hindi: 'पतझड़ में पेड़ों से पत्ते गिरते हैं।', pronunciation: 'इम हेर्ब्सट फ़ा-लन डी ब्ले-टर फ़ोन डेन बॉय-मन।' },
      { german: 'Die Farben sind Rot, Gelb und Braun.', hindi: 'रंग लाल, पीले और भूरे होते हैं।', pronunciation: 'डी फ़ार-बन ज़िन्ड रोट, गेल्ब उंट ब्राउन।' },
      { german: 'Der Wind weht oft sehr stark.', hindi: 'अक्सर हवा बहुत तेज़ चलती है।', pronunciation: 'डेर विन्ट वेट ओफ़्ट ज़ेयर श्टार्क।' }
    ],
    vocabList: [{ word: 'Herbst', meaning: 'पतझड़' }, { word: 'Blätter', meaning: 'पत्ते' }, { word: 'Wind', meaning: 'हवा' }],
    moralHindi: 'परिवर्तन प्रकृति का नियम है।'
  },
  {
    id: 's-a2-13', level: LanguageLevel.A2, title: 'Ein Tag im Museum',
    paragraphs: [
      { german: 'Am Samstag haben wir ein Kunstmuseum besucht.', hindi: 'शनिवार को हमने एक कला संग्रहालय (आर्ट म्यूजियम) का दौरा किया।', pronunciation: 'आम ज़ाम-स-टाग हा-बन वीर आाइन कुन्स्ट-मु-ज़े-अम बे-ज़ूख़्ट।' },
      { german: 'Es gab viele beeindruckende Gemälde und Skulpturen.', hindi: 'वहाँ कई प्रभावशाली पेंटिंग्स और मूर्तियाँ थीं।', pronunciation: 'एस गाब फ़ी-ले बे-आाइन-ड्रुक-कन-डे गे-मेल-डे उंट स्कुल-प्टू-रन।' },
      { german: 'Ich habe viel über die Geschichte der Kunst gelernt.', hindi: 'मैंने कला के इतिहास के बारे में बहुत कुछ सीखा।', pronunciation: 'इश हा-बे फ़ील यू-बर डी गे-शिश-टे डेर कुन्स्ट गे-लेर्न्ट।' }
    ],
    vocabList: [{ word: 'Museum', meaning: 'संग्रहालय' }, { word: 'Gemälde', meaning: 'पेंटिंग' }, { word: 'Geschichte', meaning: 'इतिहास' }],
    moralHindi: 'कला हमें दुनिया को अलग नज़रिए से देखना सिखाती है।'
  },
  {
    id: 's-a1-25', level: LanguageLevel.A1, title: 'Mein Tag',
    paragraphs: [
      { german: 'Ich stehe um sechs Uhr auf.', hindi: 'मैं छह बजे उठता हूँ।', pronunciation: 'इश श्टे-हे उम ज़ेक्स ऊर आउफ़।' },
      { german: 'Dann trinke ich einen Kaffee und lese die Zeitung.', hindi: 'फिर मैं एक कॉफी पीता हूँ और अखबार पढ़ता हूँ।', pronunciation: 'डान ट्रिन-के इश आाइनन का-फ़े उंट ले-ज़े डी त्सी-टुंग।' },
      { german: 'Um acht Uhr fange ich an zu arbeiten.', hindi: 'आठ बजे मैं काम करना शुरू करता हूँ।', pronunciation: 'उम आख्ट ऊर फ़ां-गे इश आन त्सू आर-बाई-टन।' }
    ],
    vocabList: [{ word: 'aufstehen', meaning: 'उठना' }, { word: 'Zeitung', meaning: 'अखबार' }, { word: 'arbeiten', meaning: 'काम करना' }],
    moralHindi: 'समय का सदुपयोग करें।'
  },
  {
    id: 's-a1-26', level: LanguageLevel.A1, title: 'Der Apfelkuchen',
    paragraphs: [
      { german: 'Meine Oma backt den besten Apfelkuchen.', hindi: 'मेरी दादी सबसे अच्छा सेब का केक (एप्पल पाई) बनाती हैं।', pronunciation: 'माइने ओ-मा बाक्ट डेन बेस-टन आप्फ़ेल-कू-खन।' },
      { german: 'Das ganze Haus riecht nach Zimt und Äpfeln.', hindi: 'पूरा घर दालचीनी और सेबों की खुशबू से महक उठता है।', pronunciation: 'डास गान-त्से हाउस रिश्ट नाख़ त्सिम्ट उंट एप-फ़लन।' },
      { german: 'Wir essen den Kuchen noch warm mit Sahne.', hindi: 'हम केक को क्रीम के साथ गरमागरम खाते हैं।', pronunciation: 'वीर एस-सन डेन कू-खन नोख़ वारम मिट ज़ा-ने।' }
    ],
    vocabList: [{ word: 'backen', meaning: 'पकाना / सेंकना' }, { word: 'Zimt', meaning: 'दालचीनी' }, { word: 'Sahne', meaning: 'क्रीम' }],
    moralHindi: 'प्यार से बनाई गई चीज़ें सबसे मीठी होती हैं।'
  },
  {
    id: 's-a2-14', level: LanguageLevel.A2, title: 'Ein Umzug in eine neue Stadt',
    paragraphs: [
      { german: 'Nächste Woche ziehe ich nach München um.', hindi: 'अगले हफ्ते मैं म्यूनिख शिफ्ट हो रहा हूँ।', pronunciation: 'नेश-टे वो-खे त्सी-हे इश नाख़ म्युन-शेन उम।' },
      { german: 'Ich habe eine schöne Wohnung im Zentrum gefunden.', hindi: 'मुझे केंद्र (सेंटर) में एक सुंदर अपार्टमेंट मिला है।', pronunciation: 'इश हा-बे आइने श्यो-ने वो-नुंग इम त्सें-ट्रुम गे-फ़ुन-डन।' },
      { german: 'Meine Freunde helfen mir beim Packen der Kisten.', hindi: 'मेरे दोस्त बक्से पैक करने में मेरी मदद कर रहे हैं।', pronunciation: 'माइने फ़्रॉिन-डे हेल-फ़न मियर बाईम पाक-कन डेर किस-टन।' }
    ],
    vocabList: [{ word: 'Umzug', meaning: 'शिफ्ट होना / घर बदलना' }, { word: 'Wohnung', meaning: 'अपार्टमेंट / घर' }, { word: 'Kisten', meaning: 'बक्से' }],
    moralHindi: 'बदलाव विकास का अवसर है।'
  },
  {
    id: 's-b1-10', level: LanguageLevel.B1, title: 'Ehrenamtliches Engagement',
    paragraphs: [
      { german: 'Viele Menschen in Deutschland engagieren sich ehrenamtlich.', hindi: 'जर्मनी में कई लोग स्वेच्छा से (वॉलंटरी) काम करते हैं।', pronunciation: 'फ़ी-ले मेन-शेन इन डॉइच-लान्ट एन-गा-ज़ी-रन ज़िश ए-रन-आम्ट-लिश।' },
      { german: 'Sie helfen in Sportvereinen, bei der Feuerwehr oder in Tierheimen.', hindi: 'वे स्पोर्ट्स क्लबों, फायर ब्रिगेड या जानवरों के आश्रयों में मदद करते हैं।', pronunciation: 'ज़ी हेल-फ़न इन श्पोर्ट-फ़र-आई-नन, बाई डेर फ़ॉइ-यर-वेर ओ-डर इन टीयर-हाई-मन।' },
      { german: 'Dieses Engagement stärkt den Zusammenhalt der Gesellschaft.', hindi: 'यह जुड़ाव समाज की एकजुटता को मजबूत करता है।', pronunciation: 'डी-ज़ेस एन-गा-ज़े-मोंट श्टेर्क-ट डेन त्सू-ज़ाम-मन-हाल्ट डेर गे-ज़ेल-शाफ़्ट।' }
    ],
    vocabList: [{ word: 'ehrenamtlich', meaning: 'स्वैच्छिक / वॉलंटरी' }, { word: 'Zusammenhalt', meaning: 'एकजुटता' }, { word: 'Gesellschaft', meaning: 'समाज' }],
    moralHindi: 'दूसरों की मदद करने से आत्म-संतुष्टि मिलती है।'
  },
  {
    id: 's-a1-27', level: LanguageLevel.A1, title: 'Auf dem Spielplatz',
    paragraphs: [
      { german: 'Die Kinder spielen auf dem Spielplatz.', hindi: 'बच्चे खेल के मैदान में खेल रहे हैं।', pronunciation: 'डी किन-डर श्पी-लन आुफ़ डेम श्पील-प्लाट्स।' },
      { german: 'Sie rutschen, schaukeln und spielen im Sand.', hindi: 'वे फिसलते हैं, झूलते हैं और रेत में खेलते हैं।', pronunciation: 'ज़ी रुत-शेन, शाउ-कलन उंट श्पी-लन इम ज़ान्ट।' },
      { german: 'Alle sind sehr fröhlich und lachen laut.', hindi: 'सभी बहुत खुश हैं और जोर से हंस रहे हैं।', pronunciation: 'आल्-ले ज़िन्ड ज़ेयर फ़्र्यो-लिश उंट ला-खन लाउट।' }
    ],
    vocabList: [{ word: 'Spielplatz', meaning: 'खेल का मैदान' }, { word: 'schaukeln', meaning: 'झूलना' }, { word: 'lachen', meaning: 'हँसना' }],
    moralHindi: 'बचपन के दिनों का आनंद लें।'
  },
  {
    id: 's-a1-28', level: LanguageLevel.A1, title: 'Die Post ist da',
    paragraphs: [
      { german: 'Der Postbote bringt heute ein großes Paket.', hindi: 'डाकिया आज एक बड़ा पार्सल लाया है।', pronunciation: 'डेर पोस्ट-बो-टे ब्रिंग्ट हॉइ-टे आाइन ग्रो-सेस पा-केट।' },
      { german: 'Es ist ein Geschenk von meiner Tante aus Berlin.', hindi: 'यह बर्लिन से मेरी मौसी/चाची की ओर से एक उपहार है।', pronunciation: 'एस इस्ट आाइन गे-शेंक फ़ोन माइ-नर टान-टे आउस बेर-लीन।' },
      { german: 'Ich freue mich sehr und öffne es sofort.', hindi: 'मैं बहुत खुश हूँ और इसे तुरंत खोलता हूँ।', pronunciation: 'इश फ़्रॉय-ये मिश ज़ेयर उंट उफ़-ने एस ज़ो-फ़ोर्ट।' }
    ],
    vocabList: [{ word: 'Postbote', meaning: 'डाकिया' }, { word: 'Paket', meaning: 'पार्सल' }, { word: 'Geschenk', meaning: 'उपहार' }],
    moralHindi: 'आभार व्यक्त करना न भूलें।'
  },
  {
    id: 's-a2-15', level: LanguageLevel.A2, title: 'Ein Ausflug zum See',
    paragraphs: [
      { german: 'Im Sommer machen wir oft Picknicks am See.', hindi: 'गर्मियों में हम अक्सर झील के किनारे पिकनिक मनाते हैं।', pronunciation: 'इम ज़ोम-मर मा-खन वीर ओफ़्ट पिक-निक्स आम ज़े।' },
      { german: 'Wir mieten ein Ruderboot und fahren auf das Wasser.', hindi: 'हम एक नाव (रोइंग बोट) किराए पर लेते हैं और पानी में जाते हैं।', pronunciation: 'वीर मी-टन आाइन रू-डर-बोट उंट फ़ा-रन आुफ़ डास वा-सर।' },
      { german: 'Danach grillen wir Würstchen und Gemüse.', hindi: 'उसके बाद हम सॉसेज और सब्जियां ग्रिल करते हैं।', pronunciation: 'डा-नाख़ ग्रिल-लन वीर वुर्स्ट-शेन उंट गे-म्यू-ज़े।' }
    ],
    vocabList: [{ word: 'See', meaning: 'झील' }, { word: 'mieten', meaning: 'किराये पर लेना' }, { word: 'grillen', meaning: 'ग्रिल करना' }],
    moralHindi: 'प्रकृति के साथ समय बिताना सुकून देता है।'
  },
  {
    id: 's-b1-11', level: LanguageLevel.B1, title: 'Die Geschichte der Berliner Mauer',
    paragraphs: [
      { german: 'Die Berliner Mauer teilte die Stadt für viele Jahre.', hindi: 'बर्लिन की दीवार ने कई सालों तक शहर को विभाजित किया।', pronunciation: 'डी बेर-ली-नर माउ-अर टायल्ट-टे डी श्टाट फ़्यूर फ़ी-ले या-रे।' },
      { german: 'Sie war ein Symbol des Kalten Krieges.', hindi: 'यह शीत युद्ध (कोल्ड वॉर) का प्रतीक थी।', pronunciation: 'ज़ी वार आाइन ज़ुम-बोल डेस काल-टन क्रीट-गेस।' },
      { german: 'Im Jahr 1989 fiel die Mauer und Deutschland wurde wiedervereinigt.', hindi: 'वर्ष 1989 में दीवार गिर गई और जर्मनी का पुनर्मिलन हुआ।', pronunciation: 'इम यार नॉइन-त्सेन-हुन-डर्ट-नोइन-उंट-आख़-त्सिश फ़ील डी माउ-अर उंट डॉइच-लान्ट वुर-डे वीडर-फ़ेर-आई-निश्ट।' }
    ],
    vocabList: [{ word: 'Mauer', meaning: 'दीवार' }, { word: 'Symbol', meaning: 'प्रतीक' }, { word: 'wiedervereinigt', meaning: 'पुनर्मिलन' }],
    moralHindi: 'स्वतंत्रता और एकता अनमोल हैं।'
  },
  {
    id: 's-a1-29', level: LanguageLevel.A1, title: 'Mein Haustier: Der Hamster',
    paragraphs: [
      { german: 'Ich habe einen kleinen Hamster namens Krümel.', hindi: 'मेरे पास क्रुमेल नाम का एक छोटा हैम्स्टर है।', pronunciation: 'इश हा-बे आाइनन क्लाइनन हाम-श्टर ना-मन्स क्यु-मेल।' },
      { german: 'Er schläft den ganzen Tag und wird nachts aktiv.', hindi: 'वह पूरे दिन सोता है और रात में सक्रिय हो जाता है।', pronunciation: 'एर श्लेफ़्ट डेन गान-त्सेन टाग उंट विर्ट नाख़्ट्स आक-टीफ़।' },
      { german: 'Krümel läuft gerne in seinem Hamsterrad.', hindi: 'क्रुमेल को अपने हैम्स्टर व्हील में दौड़ना पसंद है।', pronunciation: 'क्यु-मेल लॉइफ़्ट गेर्-ने इन ज़ाई-नम हाम-श्टर-राड।' }
    ],
    vocabList: [{ word: 'Hamster', meaning: 'हैम्स्टर' }, { word: 'schlafen', meaning: 'सोना' }, { word: 'nachts', meaning: 'रात में' }],
    moralHindi: 'छोटे जीवों की भी देखभाल करें।'
  },
  {
    id: 's-a1-30', level: LanguageLevel.A1, title: 'Der Regenbogen',
    paragraphs: [
      { german: 'Nach dem Regen kommt die Sonne raus.', hindi: 'बारिश के बाद सूरज बाहर आता है।', pronunciation: 'नाख़ डेम रे-गन कोम्ट डी ज़ोन-ने राउस।' },
      { german: 'Dann sieht man oft einen bunten Regenbogen am Himmel.', hindi: 'तब अक्सर आसमान में एक रंगीन इंद्रधनुष दिखाई देता है।', pronunciation: 'डान ज़ीट मान ओफ़्ट आाइनन बुन-टन रे-गन-बो-गन आम हिम-मेल।' },
      { german: 'Er hat sieben Farben: Rot, Orange, Gelb, Grün, Blau, Indigo und Violett.', hindi: 'इसमें सात रंग होते हैं: लाल, नारंगी, पीला, हरा, नीला, इंडिगो और बैंगनी।', pronunciation: 'एर हाट ज़ी-बन फ़ार-बन: रोट, ओ-रां-ज़े, गेल्ब, ग्र्युन, ब्लाउ, इन-डी-गो उंट वी-ओ-लेट।' }
    ],
    vocabList: [{ word: 'Regenbogen', meaning: 'इंद्रधनुष' }, { word: 'Himmel', meaning: 'आसमान' }, { word: 'Farben', meaning: 'रंग' }],
    moralHindi: 'बारिश के बाद ही इंद्रधनुष दिखता है।'
  },
  {
    id: 's-a2-16', level: LanguageLevel.A2, title: 'Ein Tag auf dem Weihnachtsmarkt',
    paragraphs: [
      { german: 'Im Dezember besuchen wir den Weihnachtsmarkt.', hindi: 'दिसंबर में हम क्रिसमस मार्केट जाते हैं।', pronunciation: 'इम डे-त्सेम-बर बे-ज़ूख़न वीर डेन वाई-नाख़्ट्स-मार्केट।' },
      { german: 'Es gibt überall Lichter, Musik und leckeres Essen.', hindi: 'हर जगह रोशनी, संगीत और स्वादिष्ट भोजन होता है।', pronunciation: 'एस गिब्ट यू-बर-आल लिश-टर, मु-ज़ीक उंट लेक-के-रेस एस-सन।' },
      { german: 'Wir trinken heißen Kakao und kaufen kleine Geschenke.', hindi: 'हम गर्म कोको पीते हैं और छोटे उपहार खरीदते हैं।', pronunciation: 'वीर ट्रिन-कन हाई-सन का-काओ उंट काउ-फ़न क्लाइ-ने गे-शें-के।' }
    ],
    vocabList: [{ word: 'Weihnachtsmarkt', meaning: 'क्रिसमस मार्केट' }, { word: 'Lichter', meaning: 'रोशनी' }, { word: 'Geschenke', meaning: 'उपहार' }],
    moralHindi: 'त्योहार अपनों के साथ खुशियाँ मनाने के लिए होते हैं.'
  },
  {
    id: 's-b1-12', level: LanguageLevel.B1, title: 'Die Bedeutung von Bildung',
    paragraphs: [
      { german: 'Bildung ist der Schlüssel zu einer besseren Zukunft.', hindi: 'शिक्षा एक बेहतर भविष्य की कुंजी है।', pronunciation: 'बिल-डुंग इस्ट डेर श्ल्युस-सेल त्सू आइ-नर बेस-से-रन त्सू-कुन्फ़्ट।' },
      { german: 'Sie ermöglicht es uns, unsere Träume zu verwirklichen.', hindi: 'यह हमें अपने सपनों को पूरा करने में सक्षम बनाती है।', pronunciation: 'ज़ी एर-म्युक-लिश्ट एस उन्स, उन-ज़े-रे ट्रॉइ-मे त्सू फ़ेर-विर्क्-लिश-न।' },
      { german: 'Lebenslanges Lernen ist in der heutigen Welt unerlässlich.', hindi: 'आज की दुनिया में जीवन भर सीखना अनिवार्य है।', pronunciation: 'ले-बन्स-लां-गेस लेर-नन इस्ट इन डेर हॉइ-टी-गन वेल्ट उन-एर-लेस-लिश।' }
    ],
    vocabList: [{ word: 'Bildung', meaning: 'शिक्षा' }, { word: 'Träume', meaning: 'सपने' }, { word: 'unerlässlich', meaning: 'अनिवार्य / आवश्यक' }],
    moralHindi: 'शिक्षा कभी व्यर्थ नहीं जाती।'
  },
  {
    id: 's-a1-31', level: LanguageLevel.A1, title: 'Im Kino',
    paragraphs: [
      { german: 'Ich gehe gerne ins Kino.', hindi: 'मुझे सिनेमा जाना पसंद है।', pronunciation: 'इश गे-हे गेर्-ने इन्स की-नो।' },
      { german: 'Ich kaufe Popcorn und eine Cola.', hindi: 'मैं पॉपकॉर्न और एक कोला खरीदता हूँ।', pronunciation: 'इश काउ-फ़े पोप-कोर्न उंट आइने को-ला।' },
      { german: 'Der Film ist sehr spannend und lustig.', hindi: 'फिल्म बहुत रोमांचक और मजेदार है।', pronunciation: 'डेर फ़िल्म इस्ट ज़ेयर श्पान-नन्ट उंट लुस-टिश।' }
    ],
    vocabList: [{ word: 'Kino', meaning: 'सिनेमा' }, { word: 'Popcorn', meaning: 'पॉपकॉर्न' }, { word: 'spannend', meaning: 'रोमांचक' }],
    moralHindi: 'अच्छी कहानियाँ हमें प्रेरित करती हैं।'
  },
  {
    id: 's-a1-32', level: LanguageLevel.A1, title: 'Der kleine Garten',
    paragraphs: [
      { german: 'Hinter unserem Haus ist ein kleiner Garten.', hindi: 'हमारे घर के पीछे एक छोटा बगीचा है।', pronunciation: 'हिन-टर उन-ज़े-रम हाउस इस्ट आाइन क्लाइनन गार-टन।' },
      { german: 'Dort wachsen Tomaten, Gurken und Kräuter.', hindi: 'वहाँ टमाटर, खीरे और जड़ी-बूटियाँ उगती हैं।', pronunciation: 'डोर्ट वाख़-सन टो-मा-टन, गुर-कन उंट क्रॉय-टर।' },
      { german: 'Ich gieße die Pflanzen jeden Abend.', hindi: 'मैं हर शाम पौधों को पानी देता हूँ।', pronunciation: 'इश गी-से डी पफ़्लान-त्सन ये-डन आ-बेंड।' }
    ],
    vocabList: [{ word: 'Garten', meaning: 'बगीचा' }, { word: 'Pflanzen', meaning: 'पौधे' }, { word: 'gießen', meaning: 'पानी देना' }],
    moralHindi: 'धैर्य रखने से ही फल मिलता है।'
  },
  {
    id: 's-a2-17', level: LanguageLevel.A2, title: 'Ein Zahnarztbesuch',
    paragraphs: [
      { german: 'Heute habe ich einen Termin beim Zahnarzt.', hindi: 'आज डेंटिस्ट के पास मेरा अपॉइंटमेंट है।', pronunciation: 'हॉइ-टे हा-बे इश आाइनन टेर-मीन बाईम त्सान-आर्ट्स्ट।' },
      { german: 'Ich habe ein wenig Angst, aber es ist wichtig.', hindi: 'मुझे थोड़ा डर लग रहा है, लेकिन यह जरूरी है।', pronunciation: 'इश हा-बे आाइन वे-निश आंक्स्ट, आ-बर एस इस्ट विश-टिश।' },
      { german: 'Der Arzt kontrolliert meine Zähne und alles ist gut.', hindi: 'डॉक्टर मेरे दांतों की जाँच करते हैं और सब कुछ ठीक है।', pronunciation: 'डेर आर्ट्स्ट कोन-ट्रो-लीर-ट माइ-ने त्सै-ने उंट आल्-लेस इस्ट गुट।' }
    ],
    vocabList: [{ word: 'Zahnarzt', meaning: 'डेंटिस्ट' }, { word: 'Angst', meaning: 'डर' }, { word: 'kontrollieren', meaning: 'जाँच करना' }],
    moralHindi: 'स्वास्थ्य की देखभाल ही सबसे बड़ी बचत है।'
  },
  {
    id: 's-b1-13', level: LanguageLevel.B1, title: 'Die Rolle der Medien',
    paragraphs: [
      { german: 'Medien beeinflussen unsere Meinung und unser Weltbild.', hindi: 'मीडिया हमारी राय और दुनिया के प्रति हमारे नजरिए को प्रभावित करता है।', pronunciation: 'मे-ड्यन बे-आाइन-फ़्लुस-सन उन-ज़े-रे माइ-नुंग उंट उन-ज़ेर वेल्ट-बिल्ट।' },
      { german: 'Es ist wichtig, Informationen kritisch zu hinterfragen.', hindi: 'जानकारी पर सवाल उठाना और उसकी आलोचनात्मक जांच करना महत्वपूर्ण है।', pronunciation: 'एस इस्ट विश-टिश, इन-फ़ोर-मा-त्स्यो-नन क्री-टिश त्सू हिन-टर-फ़्रा-गन।' },
      { german: 'Unabhängiger Journalismus ist die Basis einer Demokratie.', hindi: 'स्वतंत्र पत्रकारिता लोकतंत्र का आधार है।', pronunciation: 'उन-आब-हेंगी-गर जुर-ना-लिस-मुस इस्ट डी बा-ज़िस आइ-नर डे-मो-क्रा-टी।' }
    ],
    vocabList: [{ word: 'Medien', meaning: 'मीडिया' }, { word: 'beeinflussen', meaning: 'प्रभावित करना' }, { word: 'kritisch', meaning: 'आलोचनात्मक' }],
    moralHindi: 'हमेशा सच की तलाश करें।'
  },
  {
    id: 's-a1-33', level: LanguageLevel.A1, title: 'Das neue Auto',
    paragraphs: [
      { german: 'Mein Vater hat ein neues Auto gekauft.', hindi: 'मेरे पिता ने एक नई कार खरीदी है।', pronunciation: 'माइन फ़ा-टर हाट आाइन नॉइ-एस आु-टो गे-काउफ़्ट।' },
      { german: 'Es ist silber und hat vier Türen.', hindi: 'यह सिल्वर रंग की है और इसमें चार दरवाजे हैं।', pronunciation: 'एस इस्ट ज़िल-बर उंट हाट फ़ीर ट्यू-रन।' },
      { german: 'Am Wochenende machen wir eine kleine Reise.', hindi: 'सप्ताहांत में हम एक छोटी यात्रा करेंगे।', pronunciation: 'आम वो-खन-एन-डे मा-खन वीर आइने क्लाइ-ने राइ-ज़े।' }
    ],
    vocabList: [{ word: 'Auto', meaning: 'कार' }, { word: 'silber', meaning: 'सिल्वर' }, { word: 'Türen', meaning: 'दरवाजे' }],
    moralHindi: 'नई चीज़ें नई यादें लाती हैं।'
  },
  {
    id: 's-a1-34', level: LanguageLevel.A1, title: 'Der Bäcker',
    paragraphs: [
      { german: 'Jeden Morgen gehe ich zum Bäcker.', hindi: 'मैं हर सुबह बेकरी (बेकर के पास) जाता हूँ।', pronunciation: 'ये-डन मोर-गन गे-हे इश त्सुम बैक-कर।' },
      { german: 'Ich kaufe drei Brötchen und ein Croissant.', hindi: 'मैं तीन ब्रेड रोल और एक क्रोइसैन्ट खरीदता हूँ।', pronunciation: 'इश काउ-फ़े ड्राई ब्रयूट-शेन उंट आाइन क्रुआ-सां।' },
      { german: 'Die Brötchen sind noch ganz warm und knusprig.', hindi: 'ब्रेड रोल अभी भी काफी गर्म और कुरकुरे हैं।', pronunciation: 'डी ब्रयूट-शेन ज़िन्ड नोख़ गान्ट्स वारम उंट कनुस-प्रिश।' }
    ],
    vocabList: [{ word: 'Bäcker', meaning: 'बेकर / बेकरी' }, { word: 'Brötchen', meaning: 'ब्रेड रोल' }, { word: 'knusprig', meaning: 'कुरकुरा' }],
    moralHindi: 'छोटी खुशियाँ ही जीवन को सुंदर बनाती हैं।'
  },
  {
    id: 's-a2-18', level: LanguageLevel.A2, title: 'Ein Tag im Fitnessstudio',
    paragraphs: [
      { german: 'Ich gehe dreimal pro Woche ins Fitnessstudio.', hindi: 'मैं हफ्ते में तीन बार जिम जाता हूँ।', pronunciation: 'इश गे-हे ड्राई-माल प्रो वो-खे इन्स फ़िट-नेस-श्टू-ड्यो।' },
      { german: 'Zuerst mache ich Aufwärmübungen auf dem Laufband.', hindi: 'सबसे पहले मैं ट्रेडमिल पर वार्म-अप एक्सरसाइज करता हूँ।', pronunciation: 'त्सू-एरस्ट मा-खे इश आुफ़-वेर्म-ऊ-बुंग-न आुफ़ डेम लाउफ़-बान्ट।' },
      { german: 'Danach trainiere ich mit Gewichten für meine Muskeln.', hindi: 'उसके बाद मैं अपनी मांसपेशियों के लिए वेट ट्रेनिंग करता हूँ।', pronunciation: 'डा-नाख़ ट्रे-नी-रे इश मिट गे-विश-टन फ़्यूर माइ-ने मुस-कलन।' }
    ],
    vocabList: [{ word: 'Fitnessstudio', meaning: 'जिम' }, { word: 'Laufband', meaning: 'ट्रेडमिल' }, { word: 'Muskeln', meaning: 'मांसपेशियाँ' }],
    moralHindi: 'स्वस्थ शरीर में ही स्वस्थ मन का वास होता है।'
  },
  {
    id: 's-b1-14', level: LanguageLevel.B1, title: 'Die Bedeutung von Traditionen',
    paragraphs: [
      { german: 'Traditionen geben uns ein Gefühl von Zugehörigkeit.', hindi: 'परंपराएं हमें अपनेपन का एहसास कराती हैं।', pronunciation: 'ट्रा-डी-त्स्यो-नन गे-बन उन्स आाइन गे-फ़्युल फ़ोन त्सू-गे-ह्यो-रिश-काइट।' },
      { german: 'Sie verbinden Generationen und bewahren die Kultur.', hindi: 'वे पीढ़ियों को जोड़ती हैं और संस्कृति को बचाए रखती हैं।', pronunciation: 'ज़ी फ़ेर-बिन-डन गे-ने-रा-त्स्यो-नन उंट बे-वा-रन डी कुल-टूर।' },
      { german: 'Doch man sollte auch offen für neue Einflüsse sein.', hindi: 'लेकिन इंसान को नए प्रभावों के लिए भी खुला रहना चाहिए।', pronunciation: 'डोख़ मान ज़ोल-टे आुख़ ओफ़-फ़न फ़्यूर नॉइ-ए आाइन-फ़्ल्युस-से ज़ाइन।' }
    ],
    vocabList: [{ word: 'Traditionen', meaning: 'परंपराएं' }, { word: 'Zugehörigkeit', meaning: 'अपनापन / जुड़ाव' }, { word: 'Kultur', meaning: 'संस्कृति' }],
    moralHindi: 'अतीत का सम्मान करें, भविष्य का स्वागत करें।'
  }
];
