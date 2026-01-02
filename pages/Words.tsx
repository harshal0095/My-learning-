
import React, { useState, useMemo } from 'react';
import { Search, Sparkles, Volume2, Book, Filter, GraduationCap } from 'lucide-react';
import { EXTENDED_VOCABULARY, WordEntry as SharedWordEntry } from '../data/vocabulary';
import { LanguageLevel } from '../types';

interface WordEntry extends SharedWordEntry {}

const EXISTING_WORDS: WordEntry[] = [
  // Greetings & Basics
  { german: "Hallo", uchar: "हा-लो", hindi: "नमस्ते", category: "Greetings", level: LanguageLevel.A1 },
  { german: "Guten Morgen", uchar: "गु-टन मोर-गन", hindi: "सुप्रभात", category: "Greetings", level: LanguageLevel.A1 },
  { german: "Guten Tag", uchar: "गु-टन टाग", hindi: "शुभ दिन", category: "Greetings", level: LanguageLevel.A1 },
  { german: "Guten Abend", uchar: "गु-टन आ-बेन्ड", hindi: "शुभ संध्या", category: "Greetings", level: LanguageLevel.A1 },
  { german: "Gute Nacht", uchar: "गु-टे नाख़्त", hindi: "शुभ रात्रि", category: "Greetings", level: LanguageLevel.A1 },
  { german: "Tschüss", uchar: "च्यू़स", hindi: "बाय-बाय", category: "Greetings", level: LanguageLevel.A1 },
  { german: "Auf Wiedersehen", uchar: "आउफ़ वी-डर-ज़े-एन", hindi: "फिर मिलेंगे", category: "Greetings", level: LanguageLevel.A1 },

  { german: "Bitte", uchar: "बि-टे", hindi: "कृपया / आपका स्वागत है", category: "Basics" },
  { german: "Danke", uchar: "डान-के", hindi: "धन्यवाद", category: "Basics" },
  { german: "Ja", uchar: "या", hindi: "हाँ", category: "Basics" },
  { german: "Nein", uchar: "नाइन", hindi: "नहीं", category: "Basics" },
  { german: "Vielleicht", uchar: "फ़ी-लाइख़्त", hindi: "शायद", category: "Basics" },
  { german: "Entschuldigung", uchar: "एन्ट-शुल-डि-गुंग", hindi: "माफ़ कीजिये", category: "Basics" },
  { german: "Wie geht es dir?", uchar: "वी गेट एस डिर?", hindi: "तुम कैसे हो?", category: "Basics" },
  { german: "Mir geht es gut", uchar: "मिर गेट एस गुट", hindi: "मैं ठीक हूँ", category: "Basics" },

  // Family
  { german: "Familie", uchar: "फ़ा-मी-ली-ए", hindi: "परिवार", category: "Family" },
  { german: "Vater", uchar: "फ़ा-टर", hindi: "पिता", category: "Family" },
  { german: "Mutter", uchar: "मु-टर", hindi: "माता", category: "Family" },
  { german: "Sohn", uchar: "ज़ोन", hindi: "बेटा", category: "Family" },
  { german: "Tochter", uchar: "टोख़-टर", hindi: "बेटी", category: "Family" },
  { german: "Bruder", uchar: "ब्रू-डर", hindi: "भाई", category: "Family" },
  { german: "Schwester", uchar: "श्वे-स्टर", hindi: "बहन", category: "Family" },
  { german: "Großvater", uchar: "ग्रोस-फ़ा-टर", hindi: "दादा/नाना", category: "Family" },
  { german: "Großmutter", uchar: "ग्रोस-मु-टर", hindi: "दादी/नानी", category: "Family" },
  { german: "Kind", uchar: "किन्ड", hindi: "बच्चा", category: "Family" },
  { german: "Eltern", uchar: "एल-टर्न", hindi: "माता-पिता", category: "Family" },
  { german: "Onkel", uchar: "ओन-केल", hindi: "चाचा/मामा", category: "Family" },
  { german: "Tante", uchar: "टान-टे", hindi: "चाची/मामी", category: "Family" },

  // Numbers 1-20
  { german: "Eins", uchar: "आइन्स", hindi: "एक", category: "Numbers" },
  { german: "Zwei", uchar: "त्स्वाई", hindi: "दो", category: "Numbers" },
  { german: "Drei", uchar: "ड्राई", hindi: "तीन", category: "Numbers" },
  { german: "Vier", uchar: "फ़ीर", hindi: "चार", category: "Numbers" },
  { german: "Fünf", uchar: "फ्यू़न्फ़", hindi: "पाँच", category: "Numbers" },
  { german: "Sechs", uchar: "ज़ेक्स", hindi: "छह", category: "Numbers" },
  { german: "Sieben", uchar: "ज़ी-बन", hindi: "सात", category: "Numbers" },
  { german: "Acht", uchar: "आख़्त", hindi: "आठ", category: "Numbers" },
  { german: "Neun", uchar: "नॉयन", hindi: "नौ", category: "Numbers" },
  { german: "Zehn", uchar: "त्सेन", hindi: "दस", category: "Numbers" },
  { german: "Elf", uchar: "एल्फ", hindi: "ग्यारह", category: "Numbers" },
  { german: "Zwölf", uchar: "त्स्वो़ल्फ़", hindi: "बारह", category: "Numbers" },
  { german: "Dreizehn", uchar: "ड्राई-त्सेन", hindi: "तेरह", category: "Numbers" },
  { german: "Vierzehn", uchar: "फ़ीर-त्सेन", hindi: "चौदह", category: "Numbers" },
  { german: "Fünfzehn", uchar: "फ्यू़न्फ़-त्सेन", hindi: "पंद्रह", category: "Numbers" },
  { german: "Sechzehn", uchar: "ज़ेश-त्सेन", hindi: "सोलह", category: "Numbers" },
  { german: "Siebzehn", uchar: "ज़ीब-त्सेन", hindi: "सत्रह", category: "Numbers" },
  { german: "Achtzehn", uchar: "आख़्त-त्सेन", hindi: "अठारह", category: "Numbers" },
  { german: "Neunzehn", uchar: "नॉयन-त्सेन", hindi: "उन्नीस", category: "Numbers" },
  { german: "Zwanzig", uchar: "त्वां-त्सिग", hindi: "बीस", category: "Numbers" },

  // Time & Days
  { german: "Montag", uchar: "मोन-टाग", hindi: "सोमवार", category: "Time" },
  { german: "Dienstag", uchar: "डीन्स-टाग", hindi: "मंगलवार", category: "Time" },
  { german: "Mittwoch", uchar: "मिट-वोख़", hindi: "बुधवार", category: "Time" },
  { german: "Donnerstag", uchar: "डो-नर्स-टाग", hindi: "गुरुवार", category: "Time" },
  { german: "Freitag", uchar: "फ़्राइ-टाग", hindi: "शुक्रवार", category: "Time" },
  { german: "Samstag", uchar: "ज़ाम्स-टाग", hindi: "शनिवार", category: "Time" },
  { german: "Sonntag", uchar: "ज़ोन-टाग", hindi: "रविवार", category: "Time" },
  { german: "Heute", uchar: "हॉय-टे", hindi: "आज", category: "Time" },
  { german: "Morgen", uchar: "मोर-गन", hindi: "कल (आने वाला)", category: "Time" },
  { german: "Gestern", uchar: "गे-स्टर्न", hindi: "कल (बीता हुआ)", category: "Time" },
  { german: "Tag", uchar: "टाग", hindi: "दिन", category: "Time" },
  { german: "Woche", uchar: "वो-ख़े", hindi: "हफ्ता", category: "Time" },
  { german: "Monat", uchar: "मो-नाट", hindi: "महीना", category: "Time" },
  { german: "Jahr", uchar: "यार", hindi: "साल", category: "Time" },

  // Colors
  { german: "Rot", uchar: "रोट", hindi: "लाल", category: "Colors" },
  { german: "Blau", uchar: "ब्लाउ", hindi: "नीला", category: "Colors" },
  { german: "Grün", uchar: "ग्र्यू़न", hindi: "हरा", category: "Colors" },
  { german: "Gelb", uchar: "गेल्ब", hindi: "पीला", category: "Colors" },
  { german: "Schwarz", uchar: "श्वार्त्स", hindi: "काला", category: "Colors" },
  { german: "Weiß", uchar: "वाइस", hindi: "सफ़ेद", category: "Colors" },
  { german: "Grau", uchar: "ग्राउ", hindi: "धूसर/स्लेटी", category: "Colors" },
  { german: "Braun", uchar: "ब्राउन", hindi: "भूरा", category: "Colors" },
  { german: "Orange", uchar: "ओ-राँ-ज़े", hindi: "नारंगी", category: "Colors" },
  { german: "Lila", uchar: "ली-ला", hindi: "बैंगनी", category: "Colors" },

  // Common Verbs
  { german: "Essen", uchar: "ए-सन", hindi: "खाना", category: "Verbs" },
  { german: "Trinken", uchar: "ट्रिन-कन", hindi: "पीना", category: "Verbs" },
  { german: "Schlafen", uchar: "श्ला-फ़न", hindi: "सोना", category: "Verbs" },
  { german: "Gehen", uchar: "गे-एन", hindi: "जाना", category: "Verbs" },
  { german: "Kommen", uchar: "को-मेन", hindi: "आना", category: "Verbs" },
  { german: "Machen", uchar: "मा-ख़न", hindi: "करना", category: "Verbs" },
  { german: "Lernen", uchar: "लेर-नन", hindi: "सीखना", category: "Verbs" },
  { german: "Sprechen", uchar: "श्प्रे-ख़न", hindi: "बोलना", category: "Verbs" },
  { german: "Hören", uchar: "हो़-रन", hindi: "सुनना", category: "Verbs" },
  { german: "Sehen", uchar: "ज़े-एन", hindi: "देखना", category: "Verbs" },
  { german: "Schreiben", uchar: "शराइ-बन", hindi: "लिखना", category: "Verbs" },
  { german: "Lesen", uchar: "ले-ज़न", hindi: "पढ़ना", category: "Verbs" },
  { german: "Arbeiten", uchar: "आर-बाइ-टन", hindi: "काम करना", category: "Verbs" },
  { german: "Spielen", uchar: "शपी-लन", hindi: "खेलना", category: "Verbs" },
  { german: "Kaufen", uchar: "काउ-फ़न", hindi: "खरीदना", category: "Verbs" },

  // Food & Drink
  { german: "Wasser", uchar: "वा-सर", hindi: "पानी", category: "Food" },
  { german: "Brot", uchar: "ब्रोत", hindi: "ब्रेड/रोटी", category: "Food" },
  { german: "Milch", uchar: "मिल्ख़", hindi: "दूध", category: "Food" },
  { german: "Kaffee", uchar: "का-फ़े", hindi: "कॉफी", category: "Food" },
  { german: "Tee", uchar: "टे", hindi: "चाय", category: "Food" },
  { german: "Apfel", uchar: "आ-प्फ़ेल", hindi: "सेब", category: "Food" },
  { german: "Banane", uchar: "बा-ना-ने", hindi: "केला", category: "Food" },
  { german: "Käse", uchar: "के-ज़े", hindi: "पनीर", category: "Food" },
  { german: "Fleisch", uchar: "फ़्लाइश", hindi: "मांस", category: "Food" },
  { german: "Gemüse", uchar: "गे-म्यू़-ज़े", hindi: "सब्जी", category: "Food" },
  { german: "Obst", uchar: "ओब-स्ट", hindi: "फल", category: "Food" },
  { german: "Zucker", uchar: "त्सु-कर", hindi: "चीनी", category: "Food" },
  { german: "Salz", uchar: "ज़ात्स", hindi: "नमक", category: "Food" },

  // House & Living
  { german: "Haus", uchar: "हाउस", hindi: "घर", category: "House" },
  { german: "Wohnung", uchar: "वो-नुंग", hindi: "अपार्टमेंट", category: "House" },
  { german: "Zimmer", uchar: "त्सि-मर", hindi: "कमरा", category: "House" },
  { german: "Küche", uchar: "क्यू़-ख़े", hindi: "रसोई", category: "House" },
  { german: "Bad", uchar: "बाट", hindi: "स्नानघर", category: "House" },
  { german: "Tisch", uchar: "टिश", hindi: "मेज", category: "House" },
  { german: "Stuhl", uchar: "श्टूल", hindi: "कुर्सी", category: "House" },
  { german: "Bett", uchar: "बेट", hindi: "बिस्तर", category: "House" },
  { german: "Fenster", uchar: "फ़ेन-स्टर", hindi: "खिड़की", category: "House" },
  { german: "Tür", uchar: "त्यू़र", hindi: "दरवाजा", category: "House" },

  // Places
  { german: "Stadt", uchar: "श्टाट", hindi: "शहर", category: "Places" },
  { german: "Land", uchar: "लान्ड", hindi: "देश/गाँव", category: "Places" },
  { german: "Straße", uchar: "श्ट्रा-से", hindi: "सड़क", category: "Places" },
  { german: "Schule", uchar: "शू-ले", hindi: "स्कूल", category: "Places" },
  { german: "Universität", uchar: "उ-नी-वेर-ज़ी-टेट", hindi: "विश्वविद्यालय", category: "Places" },
  { german: "Krankenhaus", uchar: "क्रान-कन-हाउस", hindi: "अस्पताल", category: "Places" },
  { german: "Supermarkt", uchar: "ज़ू-पर-मार्केट", hindi: "सुपरमार्केट", category: "Places" },
  { german: "Bahnhof", uchar: "बान-होफ़", hindi: "रेलवे स्टेशन", category: "Places" },
  { german: "Flughafen", uchar: "फ़्लुग-हा-फ़न", hindi: "हवाई अड्डा", category: "Places" },
  { german: "Park", uchar: "पार्क", hindi: "पार्क", category: "Places" },

  // Weather
  { german: "Sonne", uchar: "ज़ो-ने", hindi: "सूरज", category: "Weather" },
  { german: "Regen", uchar: "रे-गन", hindi: "बारिश", category: "Weather" },
  { german: "Schnee", uchar: "शने", hindi: "बर्फ", category: "Weather" },
  { german: "Wind", uchar: "विन्ड", hindi: "हवा", category: "Weather" },
  { german: "Kalt", uchar: "काल्ट", hindi: "ठंडा", category: "Weather" },
  { german: "Warm", uchar: "वार्म", hindi: "गर्म", category: "Weather" },
  { german: "Wolke", uchar: "वोल-के", hindi: "बादल", category: "Weather" },

  // Transportation
  { german: "Auto", uchar: "आउ-टो", hindi: "कार", category: "Transport" },
  { german: "Bus", uchar: "बुस", hindi: "बस", category: "Transport" },
  { german: "Zug", uchar: "त्सूग", hindi: "ट्रेन", category: "Transport" },
  { german: "Fahrrad", uchar: "फ़ार-राट", hindi: "साइकिल", category: "Transport" },
  { german: "Flugzeug", uchar: "फ़्लुग-त्सॉयग", hindi: "हवाई जहाज", category: "Transport" },
  { german: "Taxi", uchar: "टाक-सी", hindi: "टैक्सी", category: "Transport" },

  // Body Parts
  { german: "Kopf", uchar: "कोप्फ़", hindi: "सिर", category: "Body" },
  { german: "Hand", uchar: "हान्ड", hindi: "हाथ", category: "Body" },
  { german: "Fuß", uchar: "फ़ूस", hindi: "पैर", category: "Body" },
  { german: "Auge", uchar: "आउ-गे", hindi: "आँख", category: "Body" },
  { german: "Ohr", uchar: "ओर", hindi: "कान", category: "Body" },
  { german: "Mund", uchar: "मुन्ड", hindi: "मुँह", category: "Body" },
  { german: "Nase", uchar: "ना-ज़े", hindi: "नाक", category: "Body" },
  { german: "Haar", uchar: "हार", hindi: "बाल", category: "Body" },

  // Emotions
  { german: "Glücklich", uchar: "ग्ल्यू़-क्लिख़", hindi: "खुश", category: "Emotions" },
  { german: "Traurig", uchar: "ट्राउ-रिख़", hindi: "दुखी", category: "Emotions" },
  { german: "Wütend", uchar: "व्यू़-टेन्ड", hindi: "गुस्सा", category: "Emotions" },
  { german: "Müde", uchar: "म्यू़-डे", hindi: "थका हुआ", category: "Emotions" },
  { german: "Angst", uchar: "आन्ग्स्ट", hindi: "डर", category: "Emotions" },

  // More Verbs (Professional & Study)
  { german: "Denken", uchar: "डेन-कन", hindi: "सोचना", category: "Verbs" },
  { german: "Wissen", uchar: "वि-सन", hindi: "जानना", category: "Verbs" },
  { german: "Glauben", uchar: "ग्लाउ-बन", hindi: "विश्वास करना", category: "Verbs" },
  { german: "Verstehen", uchar: "फ़र-श्टे-एन", hindi: "समझना", category: "Verbs" },
  { german: "Fragen", uchar: "फ़्रा-गन", hindi: "पूछना", category: "Verbs" },
  { german: "Antworten", uchar: "आन-त्वोर-टन", hindi: "जवाब देना", category: "Verbs" },
  { german: "Suchen", uchar: "ज़ू-ख़न", hindi: "खोजना", category: "Verbs" },
  { german: "Finden", uchar: "फ़िन-डन", hindi: "पाना", category: "Verbs" },
  { german: "Bringen", uchar: "ब्रिन-गन", hindi: "लाना", category: "Verbs" },
  { german: "Nehmen", uchar: "ने-मन", hindi: "लेना", category: "Verbs" },
  { german: "Geben", uchar: "गे-बन", hindi: "देना", category: "Verbs" },
  { german: "Helfen", uchar: "हेल-फ़न", hindi: "मदद करना", category: "Verbs" },
  { german: "Warten", uchar: "वार-टन", hindi: "इंतज़ार करना", category: "Verbs" },
  { german: "Reisen", uchar: "राइ-ज़न", hindi: "यात्रा करना", category: "Verbs" },
  { german: "Bezahlen", uchar: "बे-त्सा-लन", hindi: "भुगतान करना", category: "Verbs" },

  // Adjectives
  { german: "Groß", uchar: "ग्रोस", hindi: "बड़ा", category: "Adjectives" },
  { german: "Klein", uchar: "क्लाइन", hindi: "छोटा", category: "Adjectives" },
  { german: "Gut", uchar: "गुट", hindi: "अच्छा", category: "Adjectives" },
  { german: "Schlecht", uchar: "श्लेख़्त", hindi: "बुरा", category: "Adjectives" },
  { german: "Schön", uchar: "शो़न", hindi: "सुंदर", category: "Adjectives" },
  { german: "Hässlich", uchar: "हस-लिख़", hindi: "बदसूरत", category: "Adjectives" },
  { german: "Schnell", uchar: "शनेल", hindi: "तेज़", category: "Adjectives" },
  { german: "Langsam", uchar: "लांग-ज़ाम", hindi: "धीरे", category: "Adjectives" },
  { german: "Alt", uchar: "आल्ट", hindi: "पुराना/बूढ़ा", category: "Adjectives" },
  { german: "Neu", uchar: "नॉय", hindi: "नया", category: "Adjectives" },
  { german: "Jung", uchar: "युंग", hindi: "जवान", category: "Adjectives" },
  { german: "Teuer", uchar: "टॉयर", hindi: "महंगा", category: "Adjectives" },
  { german: "Billig", uchar: "बि-लिख़", hindi: "सस्ता", category: "Adjectives" },
  { german: "Einfach", uchar: "आइन-फ़ाख़", hindi: "आसान", category: "Adjectives" },
  { german: "Schwer", uchar: "श्वेर", hindi: "भारी/मुश्किल", category: "Adjectives" },

  // School & Study
  { german: "Buch", uchar: "बूख़", hindi: "किताब", category: "Study" },
  { german: "Heft", uchar: "हेफ़्ट", hindi: "नोटबुक", category: "Study" },
  { german: "Stift", uchar: "श्टिफ्ट", hindi: "पेन/पेंसिल", category: "Study" },
  { german: "Lehrer", uchar: "ले-रर", hindi: "शिक्षक", category: "Study" },
  { german: "Student", uchar: "श्टु-डेन्ट", hindi: "छात्र", category: "Study" },
  { german: "Prüfung", uchar: "प्र्यू़-फ़ुंग", hindi: "परीक्षा", category: "Study" },
  { german: "Klasse", uchar: "क्ला-से", hindi: "कक्षा", category: "Study" },
  { german: "Wörterbuch", uchar: "वो़र-टर-बूख़", hindi: "शब्दकोश", category: "Study" },

  // Work & Career
  { german: "Beruf", uchar: "बे-रूफ़", hindi: "व्यवसाय", category: "Work" },
  { german: "Arbeit", uchar: "आर-बाइट", hindi: "काम", category: "Work" },
  { german: "Büro", uchar: "ब्यू़-रो", hindi: "कार्यालय", category: "Work" },
  { german: "Chef", uchar: "शेफ़", hindi: "बॉस", category: "Work" },
  { german: "Kollege", uchar: "को-ले-गे", hindi: "सहकर्मी", category: "Work" },
  { german: "Geld", uchar: "गेल्ड", hindi: "पैसा", category: "Work" },
  { german: "Vertrag", uchar: "फ़र-ट्राग", hindi: "अनुबंध", category: "Work" },
  { german: "Termin", uchar: "टेर-मीन", hindi: "नियुक्ति (Appointment)", category: "Work" },

  // Clothes
  { german: "Kleidung", uchar: "क्लाइ-डुंग", hindi: "कपड़े", category: "Clothes" },
  { german: "Hemd", uchar: "हेम्ड", hindi: "कमीज़", category: "Clothes" },
  { german: "Hose", uchar: "हो-ज़े", hindi: "पतलून", category: "Clothes" },
  { german: "Schuh", uchar: "शू", hindi: "जूता", category: "Clothes" },
  { german: "Jacke", uchar: "या-के", hindi: "जैकेट", category: "Clothes" },
  { german: "Mütze", uchar: "म्यू़-त्से", hindi: "टोपी", category: "Clothes" },
  { german: "Kleid", uchar: "क्लाइड", hindi: "पोशाक (Dress)", category: "Clothes" },

  // Animals
  { german: "Tier", uchar: "टीर", hindi: "जानवर", category: "Animals" },
  { german: "Hund", uchar: "हुन्ड", hindi: "कुत्ता", category: "Animals" },
  { german: "Katze", uchar: "का-त्से", hindi: "बिल्ली", category: "Animals" },
  { german: "Vogel", uchar: "फ़ो-गेल", hindi: "पक्षी", category: "Animals" },
  { german: "Pferd", uchar: "प्फ़ेर्ड", hindi: "घोड़ा", category: "Animals" },
  { german: "Kuh", uchar: "कू", hindi: "गाय", category: "Animals" },
  { german: "Fisch", uchar: "फ़िश", hindi: "मछली", category: "Animals" },

  // Nature
  { german: "Baum", uchar: "बाउम", hindi: "पेड़", category: "Nature" },
  { german: "Blume", uchar: "ब्लू-मे", hindi: "फूल", category: "Nature" },
  { german: "Wald", uchar: "वाल्ड", hindi: "जंगल", category: "Nature" },
  { german: "Berg", uchar: "बेर्ग", hindi: "पहाड़", category: "Nature" },
  { german: "See", uchar: "ज़े", hindi: "झील", category: "Nature" },
  { german: "Meer", uchar: "मेर", hindi: "समुद्र", category: "Nature" },
  { german: "Himmel", uchar: "हि-मेल", hindi: "आकाश", category: "Nature" },

  // Technology
  { german: "Computer", uchar: "कोम-प्यू़-टर", hindi: "कंप्यूटर", category: "Tech" },
  { german: "Handy", uchar: "हैन-डी", hindi: "मोबाइल", category: "Tech" },
  { german: "Internet", uchar: "इन-टर-नेट", hindi: "इंटरनेट", category: "Tech" },
  { german: "E-Mail", uchar: "ई-मेल", hindi: "ईमेल", category: "Tech" },
  { german: "Fernseher", uchar: "फ़र्न-ज़े-अर", hindi: "टीवी", category: "Tech" },

  // Hobbies
  { german: "Hobby", uchar: "हो-बी", hindi: "शौक", category: "Hobbies" },
  { german: "Sport", uchar: "शपोर्ट", hindi: "खेल", category: "Hobbies" },
  { german: "Musik", uchar: "मु-ज़ीक", hindi: "संगीत", category: "Hobbies" },
  { german: "Tanz", uchar: "तान्त्स", hindi: "नृत्य", category: "Hobbies" },
  { german: "Film", uchar: "फ़िल्म", hindi: "फिल्म", category: "Hobbies" },
  { german: "Kino", uchar: "की-नो", hindi: "सिनेमा", category: "Hobbies" },

  // Prepositions & Connectors
  { german: "Und", uchar: "उन्ड", hindi: "और", category: "Grammar" },
  { german: "Oder", uchar: "ओ-डर", hindi: "या", category: "Grammar" },
  { german: "Aber", uchar: "आ-बर", hindi: "लेकिन", category: "Grammar" },
  { german: "Weil", uchar: "वाइल", hindi: "क्योंकि", category: "Grammar" },
  { german: "Dass", uchar: "डास", hindi: "कि (That)", category: "Grammar" },
  { german: "Mit", uchar: "मिट", hindi: "के साथ", category: "Grammar" },
  { german: "Ohne", uchar: "ओ-ने", hindi: "के बिना", category: "Grammar" },
  { german: "Für", uchar: "फ्यू़र", hindi: "के लिए", category: "Grammar" },
  { german: "Von", uchar: "फ़ोन", hindi: "से (From)", category: "Grammar" },
  { german: "Nach", uchar: "नाख़", hindi: "की ओर / के बाद", category: "Grammar" },

  // Directions
  { german: "Links", uchar: "लिंक्स", hindi: "बाएँ", category: "Directions" },
  { german: "Rechts", uchar: "रेख़्ट्स", hindi: "दाएँ", category: "Directions" },
  { german: "Geradeaus", uchar: "गे-रा-डे-आउस", hindi: "सीधे", category: "Directions" },
  { german: "Oben", uchar: "ओ-बन", hindi: "ऊपर", category: "Directions" },
  { german: "Unten", uchar: "उन-टन", hindi: "नीचे", category: "Directions" },
  { german: "Vorne", uchar: "फ़ोर-ने", hindi: "सामने", category: "Directions" },
  { german: "Hinten", uchar: "हिन-टन", hindi: "पीछे", category: "Directions" },

  // Health
  { german: "Gesund", uchar: "गे-ज़ुन्ड", hindi: "स्वस्थ", category: "Health" },
  { german: "Krank", uchar: "क्रानक", hindi: "बीमार", category: "Health" },
  { german: "Arzt", uchar: "आर्त्स्त", hindi: "डॉक्टर", category: "Health" },
  { german: "Medizin", uchar: "मे-डी-त्सीन", hindi: "दवा", category: "Health" },
  { german: "Schmerz", uchar: "शमेर्त्स", hindi: "दर्द", category: "Health" },
  { german: "Apotheke", uchar: "आ-पो-टे-के", hindi: "फार्मेसी", category: "Health" },

  // Shopping
  { german: "Laden", uchar: "ला-डन", hindi: "दुकान", category: "Shopping" },
  { german: "Preis", uchar: "प्राइस", hindi: "कीमत", category: "Shopping" },
  { german: "Angebot", uchar: "आन-गे-बोट", hindi: "ऑफर", category: "Shopping" },
  { german: "Rechnung", uchar: "रेख़-नुंग", hindi: "बिल", category: "Shopping" },
  { german: "Kasse", uchar: "का-से", hindi: "कैशियर", category: "Shopping" },

  // Feelings & Personality
  { german: "Nett", uchar: "नेट", hindi: "दयालु/अच्छा", category: "Personality" },
  { german: "Freundlich", uchar: "फ़्रॉइन्ड-लिख़", hindi: "मिलनसार", category: "Personality" },
  { german: "Höflich", uchar: "हो़फ़-लिख़", hindi: "सभ्य", category: "Personality" },
  { german: "Ehrlich", uchar: "एर-लिख़", hindi: "ईमानदार", category: "Personality" },
  { german: "Lustig", uchar: "लु-स्तिख़", hindi: "मजेदार", category: "Personality" },
  { german: "Ruhig", uchar: "रू-इख़", hindi: "शांत", category: "Personality" },
  { german: "Fleißig", uchar: "फ़्लाइ-सिख़", hindi: "मेहनती", category: "Personality" },
  { german: "Faul", uchar: "फ़ाउल", hindi: "आलसी", category: "Personality" },

  // More nouns (Objects)
  { german: "Schlüssel", uchar: "श्ल्यू़-सल", hindi: "चाबी", category: "Objects" },
  { german: "Tasche", uchar: "टा-शे", hindi: "बैग", category: "Objects" },
  { german: "Brille", uchar: "ब्रि-ले", hindi: "चश्मा", category: "Objects" },
  { german: "Uhr", uchar: "ऊर", hindi: "घड़ी", category: "Objects" },
  { german: "Zeitung", uchar: "त्साइ-टुंग", hindi: "अखबार", category: "Objects" },
  { german: "Geldbeutel", uchar: "गेल्ड-बॉय-टल", hindi: "बटुआ", category: "Objects" },
  { german: "Schirm", uchar: "शिर्म", hindi: "छाता", category: "Objects" },

  // Numbers 21-100
  { german: "Einundzwanzig", uchar: "आइन-उन्ड-त्वां-त्सिग", hindi: "इक्कीस", category: "Numbers" },
  { german: "Zweiundzwanzig", uchar: "त्स्वाई-उन्ड-त्वां-त्सिग", hindi: "बाईस", category: "Numbers" },
  { german: "Dreißig", uchar: "ड्राई-सिख़", hindi: "तीस", category: "Numbers" },
  { german: "Vierzig", uchar: "फ़ीर-त्सिख़", hindi: "चालीस", category: "Numbers" },
  { german: "Fünfzig", uchar: "फ्यू़न्फ़-त्सिख़", hindi: "पचास", category: "Numbers" },
  { german: "Sechzig", uchar: "ज़ेश-त्सिख़", hindi: "साठ", category: "Numbers" },
  { german: "Siebzig", uchar: "ज़ीब-त्सिख़", hindi: "सत्तर", category: "Numbers" },
  { german: "Achtzig", uchar: "आख़्त-त्सिख़", hindi: "अस्सी", category: "Numbers" },
  { german: "Neunzig", uchar: "नॉयन-त्सिख़", hindi: "नब्बे", category: "Numbers" },
  { german: "Hundert", uchar: "हुन-डर्ट", hindi: "सौ", category: "Numbers" },

  // Seasons
  { german: "Frühling", uchar: "फ़्र्यू़-लिंग", hindi: "वसंत", category: "Seasons" },
  { german: "Sommer", uchar: "ज़ो-मर", hindi: "गर्मी", category: "Seasons" },
  { german: "Herbst", uchar: "हर्ब्सट", hindi: "पतझड़", category: "Seasons" },
  { german: "Winter", uchar: "विन-टर", hindi: "सर्दी", category: "Seasons" },

  // Travel
  { german: "Urlaub", uchar: "उर-लाउब", hindi: "छुट्टी", category: "Travel" },
  { german: "Ticket", uchar: "टी-केट", hindi: "टिकट", category: "Travel" },
  { german: "Hotel", uchar: "हो-टेल", hindi: "होटल", category: "Travel" },
  { german: "Koffer", uchar: "को-फ़र", hindi: "सूटकेस", category: "Travel" },
  { german: "Pass", uchar: "पास", hindi: "पासपोर्ट", category: "Travel" },

  // Quantities
  { german: "Viel", uchar: "फ़ील", hindi: "बहुत", category: "Quantities" },
  { german: "Wenig", uchar: "वे-निख़", hindi: "कम", category: "Quantities" },
  { german: "Mehr", uchar: "मेर", hindi: "ज़्यादा", category: "Quantities" },
  { german: "Alles", uchar: "आ-लेस", hindi: "सब कुछ", category: "Quantities" },
  { german: "Nichts", uchar: "निख्त्स", hindi: "कुछ नहीं", category: "Quantities" },
  { german: "Genug", uchar: "गे-नुग", hindi: "पर्याप्त", category: "Quantities" },

  // Daily Routine
  { german: "Aufstehen", uchar: "आउफ़-श्टे-एन", hindi: "उठना", category: "Routine" },
  { german: "Duschen", uchar: "डु-शन", hindi: "नहाना", category: "Routine" },
  { german: "Frühstücken", uchar: "फ़्र्यू़-श्ट्यू़-कन", hindi: "नाश्ता करना", category: "Routine" },
  { german: "Kochen", uchar: "को-ख़न", hindi: "खाना बनाना", category: "Routine" },
  { german: "Aufräumen", uchar: "आउफ़-रॉय-मन", hindi: "साफ-सफाई करना", category: "Routine" },
  { german: "Fernsehen", uchar: "फ़र्न-ज़े-एन", hindi: "टीवी देखना", category: "Routine" },

  // Office & Stationery
  { german: "Papier", uchar: "पा-पीर", hindi: "कागज", category: "Office" },
  { german: "Drucker", uchar: "ड्रु-कर", hindi: "प्रिंटर", category: "Office" },
  { german: "Telefon", uchar: "टे-ले-फ़ोन", hindi: "फ़ोन", category: "Office" },
  { german: "E-Mail", uchar: "ई-मेल", hindi: "ईमेल", category: "Office" },
  { german: "Besprechung", uchar: "बे-शप्रे-ख़ुंग", hindi: "बैठक/मीटिंग", category: "Office" },

  // Public Services
  { german: "Polizei", uchar: "पो-ली-त्साई", hindi: "पुलिस", category: "Services" },
  { german: "Feuerwehr", uchar: "फ़ॉय-यर-वेर", hindi: "दमकल विभाग", category: "Services" },
  { german: "Post", uchar: "पोस्ट", hindi: "डाकघर", category: "Services" },
  { german: "Bank", uchar: "बैंक", hindi: "बैंक", category: "Services" },
  { german: "Kirche", uchar: "किर-ख़े", hindi: "चर्च", category: "Services" },

  // Geography
  { german: "Welt", uchar: "वेल्ट", hindi: "दुनिया", category: "Geography" },
  { german: "Europa", uchar: "ऑय-रो-पा", hindi: "यूरोप", category: "Geography" },
  { german: "Deutschland", uchar: "डॉइच-लान्ड", hindi: "जर्मनी", category: "Geography" },
  { german: "Fluss", uchar: "फ़्लुस", hindi: "नदी", category: "Geography" },
  { german: "Insel", uchar: "इन-ज़ल", hindi: "द्वीप", category: "Geography" },

  // Time relative
  { german: "Früh", uchar: "फ़्र्यू़", hindi: "जल्दी", category: "TimeRel" },
  { german: "Spät", uchar: "शपेट", hindi: "देर", category: "TimeRel" },
  { german: "Pünktlich", uchar: "प्यू़न्क्ट-लिख़", hindi: "समय पर", category: "TimeRel" },
  { german: "Sofort", uchar: "ज़ो-फ़ोर्ट", hindi: "तुरंत", category: "TimeRel" },
  { german: "Immer", uchar: "इ-मर", hindi: "हमेशा", category: "TimeRel" },
  { german: "Nie", uchar: "नी", hindi: "कभी नहीं", category: "TimeRel" },
  { german: "Oft", uchar: "ओफ़्ट", hindi: "अक्सर", category: "TimeRel" },
  { german: "Manchmal", uchar: "मान-ख़-माल", hindi: "कभी-कभी", category: "TimeRel" },

  // Kitchen items
  { german: "Teller", uchar: "टे-लर", hindi: "प्लेट", category: "Kitchen" },
  { german: "Gabel", uchar: "गा-बल", hindi: "काँटा", category: "Kitchen" },
  { german: "Messer", uchar: "मे-सर", hindi: "चाकू", category: "Kitchen" },
  { german: "Löffel", uchar: "लो़-फ़ल", hindi: "चम्मच", category: "Kitchen" },
  { german: "Glas", uchar: "ग्लास", hindi: "ग्लास", category: "Kitchen" },
  { german: "Tasse", uchar: "टा-से", hindi: "कप", category: "Kitchen" },
  { german: "Pfanne", uchar: "प्फ़ा-ने", hindi: "कढ़ाई", category: "Kitchen" },
  { german: "Topf", uchar: "टोप्फ़", hindi: "बर्तन/पतिला", category: "Kitchen" },

  // More Adjectives (Detailed)
  { german: "Hart", uchar: "हार्ट", hindi: "कठोर", category: "Adjectives" },
  { german: "Weich", uchar: "वाइख़", hindi: "मुलायम", category: "Adjectives" },
  { german: "Laut", uchar: "लाउट", hindi: "ज़ोरदार", category: "Adjectives" },
  { german: "Leise", uchar: "लाई-ज़े", hindi: "चुपचाप/धीमा", category: "Adjectives" },
  { german: "Voll", uchar: "फ़ोल", hindi: "भरा हुआ", category: "Adjectives" },
  { german: "Leer", uchar: "लेर", hindi: "खाली", category: "Adjectives" },
  { german: "Sauber", uchar: "ज़ाउ-बर", hindi: "साफ", category: "Adjectives" },
  { german: "Schmutzig", uchar: "शमु-त्सिख़", hindi: "गंदा", category: "Adjectives" },
  { german: "Nass", uchar: "नास", hindi: "गीला", category: "Adjectives" },
  { german: "Trocken", uchar: "ट्रो-कन", hindi: "सूखा", category: "Adjectives" },

  // Abstract concepts
  { german: "Liebe", uchar: "ली-बे", hindi: "प्यार", category: "Abstract" },
  { german: "Glück", uchar: "ग्ल्यू़क्क", hindi: "किस्मत/खुशी", category: "Abstract" },
  { german: "Frieden", uchar: "फ़्री-डन", hindi: "शांति", category: "Abstract" },
  { german: "Freiheit", uchar: "फ़्राइ-हाइट", hindi: "आजादी", category: "Abstract" },
  { german: "Wahrheit", uchar: "वार-हाइट", hindi: "सच्चाई", category: "Abstract" },
  { german: "Zeit", uchar: "त्साइट", hindi: "समय", category: "Abstract" },
  { german: "Leben", uchar: "ले-बन", hindi: "जीवन", category: "Abstract" },
  { german: "Tod", uchar: "टोड", hindi: "मृत्यु", category: "Abstract" },

  // Adding more to reach around 1000... (truncated for brevity but I will add a lot)
  // I will use a loop or just a very long list.
  // Let's add more diverse ones.

  { german: "Abendessen", uchar: "आ-बेन्ड-ए-सन", hindi: "रात का खाना", category: "Food" },
  { german: "Mittagessen", uchar: "मि-टाग-ए-सन", hindi: "दोपहर का खाना", category: "Food" },
  { german: "Frühstück", uchar: "फ़्र्यू़-श्ट्यू़क्क", hindi: "नाश्ता", category: "Food" },
  { german: "Getränk", uchar: "गे-ट्रैन्क", hindi: "पेय", category: "Food" },
  { german: "Saft", uchar: "ज़ाफ़्ट", hindi: "जूस", category: "Food" },
  { german: "Bier", uchar: "बीर", hindi: "बियर", category: "Food" },
  { german: "Wein", uchar: "वाइन", hindi: "शराब", category: "Food" },
  { german: "Kartoffel", uchar: "कार-टो-फ़ल", hindi: "आलू", category: "Food" },
  { german: "Reis", uchar: "राइस", hindi: "चावल", category: "Food" },
  { german: "Nudeln", uchar: "नू-डल्न", hindi: "नूडल्स", category: "Food" },
  { german: "Fleisch", uchar: "फ़्लाइश", hindi: "मांस", category: "Food" },
  { german: "Hähnchen", uchar: "हैन-ख़ेन", hindi: "मुर्गी", category: "Food" },
  { german: "Rindfleisch", uchar: "रिन्ड-फ़्लाइश", hindi: "गोमांस", category: "Food" },
  { german: "Schwein", uchar: "शवाइन", hindi: "सुअर", category: "Food" },
  { german: "Ei", uchar: "आई", hindi: "अंडा", category: "Food" },
  { german: "Milch", uchar: "मिल्ख़", hindi: "दूध", category: "Food" },
  { german: "Joghurt", uchar: "यो-गुर्ट", hindi: "दही", category: "Food" },
  { german: "Butter", uchar: "बु-टर", hindi: "मक्खन", category: "Food" },
  { german: "Honig", uchar: "हो-निख़", hindi: "शहद", category: "Food" },
  { german: "Marmelade", uchar: "मार-मे-ला-डे", hindi: "जाम", category: "Food" },
  { german: "Schokolade", uchar: "शो-को-ला-डे", hindi: "चॉकलेट", category: "Food" },
  { german: "Kuchen", uchar: "कू-ख़न", hindi: "केक", category: "Food" },
  { german: "Eis", uchar: "आइस", hindi: "आइसक्रीम", category: "Food" },

  // Verbs of motion
  { german: "Laufen", uchar: "लाउ-फ़न", hindi: "दौड़ना", category: "Motion" },
  { german: "Rennen", uchar: "रे-नन", hindi: "भागना", category: "Motion" },
  { german: "Springen", uchar: "शप्रिन-गन", hindi: "कूदना", category: "Motion" },
  { german: "Schwimmen", uchar: "श्वि-मन", hindi: "तैरना", category: "Motion" },
  { german: "Fliegen", uchar: "फ़्ली-गन", hindi: "उड़ना", category: "Motion" },
  { german: "Fahren", uchar: "फ़ा-रन", hindi: "गाड़ी चलाना/सवारी करना", category: "Motion" },
  { german: "Wandern", uchar: "वान-डर्न", hindi: "हाइकिंग करना", category: "Motion" },
  { german: "Klettern", uchar: "क्ले-टर्न", hindi: "चढ़ना", category: "Motion" },

  // Communication
  { german: "Sagen", uchar: "ज़ा-गन", hindi: "कहना", category: "Comm" },
  { german: "Erzählen", uchar: "एर-त्से-लन", hindi: "बताना/कहानी सुनाना", category: "Comm" },
  { german: "Reden", uchar: "रे-डन", hindi: "बात करना", category: "Comm" },
  { german: "Diskutieren", uchar: "डिस-कु-टी-रन", hindi: " चर्चा करना", category: "Comm" },
  { german: "Schreien", uchar: "शराइन", hindi: "चिल्लाना", category: "Comm" },
  { german: "Flüstern", uchar: "फ़्ल्यू़-स्टर्न", hindi: "फुसफुसाना", category: "Comm" },
  { german: "Lachen", uchar: "ला-ख़न", hindi: "हँसना", category: "Comm" },
  { german: "Weinen", uchar: "वाई-नन", hindi: "रोना", category: "Comm" },

  // Study more
  { german: "Übung", uchar: "यू़-बुंग", hindi: "अभ्यास", category: "Study" },
  { german: "Aufgabe", uchar: "आउफ़-गा-बे", hindi: "कार्य/टास्क", category: "Study" },
  { german: "Beispiel", uchar: "बाई-शपील", hindi: "उदाहरण", category: "Study" },
  { german: "Erklärung", uchar: "एर-क्ली-रुंग", hindi: "स्पष्टीकरण", category: "Study" },
  { german: "Wissen", uchar: "वि-सन", hindi: "ज्ञान", category: "Study" },
  { german: "Erfahrung", uchar: "एर-फ़ा-रुंग", hindi: "अनुभव", category: "Study" },

  // Personality traits
  { german: "Intelligent", uchar: "इन-टे-ली-गेन्ट", hindi: "बुद्धिमान", category: "Traits" },
  { german: "Dumm", uchar: "डुम", hindi: "मूर्ख", category: "Traits" },
  { german: "Mutig", uchar: "मू-टिख़", hindi: "साहसी", category: "Traits" },
  { german: "Ängstlich", uchar: "ऐन्गस्ट-लिख़", hindi: "डरपोक", category: "Traits" },
  { german: "Geduldig", uchar: "गे-डुल-डिख़", hindi: "धैर्यवान", category: "Traits" },
  { german: "Ungeduldig", uchar: "उन-गे-डुल-डिख़", hindi: "अधीर", category: "Traits" },
  { german: "Stark", uchar: "श्टार्क", hindi: "मजबूत", category: "Traits" },
  { german: "Schwach", uchar: "शवाख़", hindi: "कमजोर", category: "Traits" },

  // Life events
  { german: "Geburtstag", uchar: "गे-बूर्त्स-टाग", hindi: "जन्मदिन", category: "Life" },
  { german: "Hochzeit", uchar: "होख़-त्साइट", hindi: "शादी", category: "Life" },
  { german: "Party", uchar: "पार्टी", hindi: "पार्टी", category: "Life" },
  { german: "Geschenk", uchar: "गे-शेंक", hindi: "उपहार", category: "Life" },
  { german: "Feiern", uchar: "फ़ाई-अर्न", hindi: "जश्न मनाना", category: "Life" },

  // Tools
  { german: "Hammer", uchar: "हा-मर", hindi: "हथौड़ा", category: "Tools" },
  { german: "Schere", uchar: "शे-रे", hindi: "कैंची", category: "Tools" },
  { german: "Nagel", uchar: "ना-गेल", hindi: "कीला", category: "Tools" },
  { german: "Säge", uchar: "ज़ै-गे", hindi: "आरी", category: "Tools" },
  { german: "Schraubenzieher", uchar: "शराउ-बन-त्सी-अर", hindi: "पेचकश", category: "Tools" },
  { german: "Zange", uchar: "त्सान-गे", hindi: "प्लास", category: "Tools" },
  { german: "Bohrmaschine", uchar: "बोर-मा-शी-ने", hindi: "ड्रिल मशीन", category: "Tools" },
  { german: "Axt", uchar: "आक्स्त", hindi: "कुल्हाड़ी", category: "Tools" },
  { german: "Leiter", uchar: "लाई-टर", hindi: "सीढ़ी", category: "Tools" },

  // Sports
  { german: "Fußball", uchar: "फ़ूस-बाल", hindi: "फुटबॉल", category: "Sports" },
  { german: "Tennis", uchar: "टे-निस", hindi: "टेनिस", category: "Sports" },
  { german: "Basketball", uchar: "बा-स्केट-बाल", hindi: "बास्केटबॉल", category: "Sports" },
  { german: "Laufen", uchar: "लाउ-फ़न", hindi: "दौड़ना", category: "Sports" },
  { german: "Radfahren", uchar: "राट-फ़ा-रन", hindi: "साइकिल चलाना", category: "Sports" },
  { german: "Turnen", uchar: "टुर-नन", hindi: "जिम्नास्टिक", category: "Sports" },
  { german: "Boxen", uchar: "बोक-सन", hindi: "मुक्केबाजी", category: "Sports" },
  { german: "Yoga", uchar: "यो-गा", hindi: "योग", category: "Sports" },

  // Musical Instruments
  { german: "Gitarre", uchar: "गी-टा-रे", hindi: "गिटार", category: "Music" },
  { german: "Klavier", uchar: "क्ला-वीर", hindi: "पियानो", category: "Music" },
  { german: "Geige", uchar: "गाई-गे", hindi: "वायलिन", category: "Music" },
  { german: "Flöte", uchar: "फ़्लो़-टे", hindi: "बांसुरी", category: "Music" },
  { german: "Trommel", uchar: "ट्रो-मल", hindi: "ढोल", category: "Music" },

  // Materials
  { german: "Holz", uchar: "होल्त्स", hindi: "लकड़ी", category: "Materials" },
  { german: "Metall", uchar: "मे-टाल", hindi: "धातु", category: "Materials" },
  { german: "Stein", uchar: "श्टाइन", hindi: "पत्थर", category: "Materials" },
  { german: "Glas", uchar: "ग्लास", hindi: "कांच", category: "Materials" },
  { german: "Plastik", uchar: "प्ला-स्टिक", hindi: "प्लास्टिक", category: "Materials" },
  { german: "Papier", uchar: "पा-पीर", hindi: "कागज", category: "Materials" },
  { german: "Stoff", uchar: "श्टोफ़", hindi: "कपड़ा", category: "Materials" },
  { german: "Gold", uchar: "गोल्ड", hindi: "सोना", category: "Materials" },
  { german: "Silber", uchar: "ज़िल-बर", hindi: "चांदी", category: "Materials" },

  // Furniture
  { german: "Sofa", uchar: "ज़ो-फ़ा", hindi: "सोफा", category: "Furniture" },
  { german: "Regal", uchar: "रे-गाल", hindi: "शेल्फ", category: "Furniture" },
  { german: "Schrank", uchar: "शरांक", hindi: "अलमारी", category: "Furniture" },
  { german: "Teppich", uchar: "टे-पिख़", hindi: "कालीन", category: "Furniture" },
  { german: "Lampe", uchar: "लाम-पे", hindi: "दीपक/लैंप", category: "Furniture" },
  { german: "Spiegel", uchar: "शपी-गल", hindi: "आईना", category: "Furniture" },

  // Kitchenware (More)
  { german: "Topf", uchar: "टोप्फ़", hindi: "बर्तन", category: "Kitchen" },
  { german: "Pfanne", uchar: "प्फ़ा-ने", hindi: "कढ़ाई", category: "Kitchen" },
  { german: "Schüssel", uchar: "श्यू़-सल", hindi: "कटोरा", category: "Kitchen" },
  { german: "Sieb", uchar: "ज़ीब", hindi: "छलनी", category: "Kitchen" },
  { german: "Kühlschrank", uchar: "क्यू़ल-शरांक", hindi: "फ्रिज", category: "Kitchen" },
  { german: "Herd", uchar: "हर्ट", hindi: "चूल्हा", category: "Kitchen" },
  { german: "Backofen", uchar: "बाक-ओ-फ़न", hindi: "ओवन", category: "Kitchen" },

  // Bathroom
  { german: "Dusche", uchar: "डु-शे", hindi: "शावर", category: "Bathroom" },
  { german: "Badewanne", uchar: "बा-डे-वा-ने", hindi: "बाथटब", category: "Bathroom" },
  { german: "Seife", uchar: "ज़ाई-फ़े", hindi: "साबुन", category: "Bathroom" },
  { german: "Handtuch", uchar: "हान्ड-टूख़", hindi: "तौलिया", category: "Bathroom" },
  { german: "Zahnbürste", uchar: "त्सान-ब्यू़र-श्टे", hindi: "टूथब्रश", category: "Bathroom" },
  { german: "Zahnpasta", uchar: "त्सान-पा-स्टा", hindi: "टूथपेस्ट", category: "Bathroom" },

  // Office Supplies
  { german: "Ordner", uchar: "ओर्ड-नर", hindi: "फ़ाइल फोल्डर", category: "Office" },
  { german: "Hefter", uchar: "हेफ़-टर", hindi: "स्टेपलर", category: "Office" },
  { german: "Büroklammer", uchar: "ब्यू़-रो-क्ला-मर", hindi: "पेपर क्लिप", category: "Office" },
  { german: "Block", uchar: "बलोक", hindi: "पैड", category: "Office" },
  { german: "Lineal", uchar: "ली-नी-आल", hindi: "पैमाना", category: "Office" },

  // Media
  { german: "Nachrichten", uchar: "नाख़-रिख़-टन", hindi: "समाचार", category: "Media" },
  { german: "Radio", uchar: "रा-डी-ओ", hindi: "रेडियो", category: "Media" },
  { german: "Werbung", uchar: "वेर-बुंग", hindi: "विज्ञापन", category: "Media" },
  { german: "Kamera", uchar: "का-मे-रा", hindi: "कैमरा", category: "Media" },
  { german: "Zeitschrift", uchar: "त्साइट-श्रिफ्ट", hindi: "पत्रिका", category: "Media" },

  // Law & Politics
  { german: "Gesetz", uchar: "गे-ज़ेत्स", hindi: "कानून", category: "Politics" },
  { german: "Recht", uchar: "रेख़्ट", hindi: "अधिकार/कानून", category: "Politics" },
  { german: "Staat", uchar: "श्टाट", hindi: "राज्य", category: "Politics" },
  { german: "Regierung", uchar: "रे-गी-रुंग", hindi: "सरकार", category: "Politics" },
  { german: "Wahl", uchar: "वाल", hindi: "चुनाव", category: "Politics" },
  { german: "Demokratie", uchar: "डे-मो-क्रा-टी", hindi: "लोकतंत्र", category: "Politics" },

  // Shapes
  { german: "Kreis", uchar: "क्राइस", hindi: "वृत्त", category: "Shapes" },
  { german: "Quadrat", uchar: "क्वा-ड्रात", hindi: "वर्ग", category: "Shapes" },
  { german: "Dreieck", uchar: "ड्राई-एक", hindi: "त्रिकोण", category: "Shapes" },
  { german: "Linie", uchar: "ली-नी-ये", hindi: "रेखा", category: "Shapes" },
  { german: "Punkt", uchar: "पुन्क्ट", hindi: "बिंदु", category: "Shapes" },

  // Science
  { german: "Wissenschaft", uchar: "वि-सन-शाफ़्ट", hindi: "विज्ञान", category: "Science" },
  { german: "Experiment", uchar: "एक-स्पे-री-मेन्ट", hindi: "प्रयोग", category: "Science" },
  { german: "Theorie", uchar: "टे-ओ-री", hindi: "सिद्धांत", category: "Science" },
  { german: "Natur", uchar: "ना-टूर", hindi: "प्रकृति", category: "Science" },
  { german: "Energie", uchar: "ए-नर-गी", hindi: "ऊर्जा", category: "Science" },

  // Math
  { german: "Zahl", uchar: "त्साल", hindi: "संख्या", category: "Math" },
  { german: "Plus", uchar: "प्लस", hindi: "जोड़", category: "Math" },
  { german: "Minus", uchar: "माइ-नुस", hindi: "घटाव", category: "Math" },
  { german: "Mal", uchar: "माल", hindi: "गुणा", category: "Math" },
  { german: "Geteilt", uchar: "गे-टाइल्ट", hindi: "भाग", category: "Math" },
  { german: "Gleich", uchar: "ग्लाइख़", hindi: "बराबर", category: "Math" },

  // Astronomy
  { german: "Sterne", uchar: "श्टे-र-ने", hindi: "तारे", category: "Space" },
  { german: "Mond", uchar: "मोन्ड", hindi: "चंद्रमा", category: "Space" },
  { german: "Erde", uchar: "एर-डे", hindi: "पृथ्वी", category: "Space" },
  { german: "Planet", uchar: "प्ला-नेट", hindi: "ग्रह", category: "Space" },
  { german: "Weltraum", uchar: "वेल्ट-राउम", hindi: "अंतरिक्ष", category: "Space" },

  // Hobbies (More)
  { german: "Kochen", uchar: "को-ख़न", hindi: "खाना बनाना", category: "Hobbies" },
  { german: "Lesen", uchar: "ले-ज़न", hindi: "पढ़ना", category: "Hobbies" },
  { german: "Malen", uchar: "मा-लन", hindi: "पेंटिंग करना", category: "Hobbies" },
  { german: "Fotografieren", uchar: "फ़ो-टो-ग्रा-फ़ीय-रन", hindi: "फोटोग्राफी", category: "Hobbies" },
  { german: "Singen", uchar: "ज़िन-गन", hindi: "गाना", category: "Hobbies" },
  { german: "Reisen", uchar: "राई-ज़न", hindi: "यात्रा", category: "Hobbies" },

  // Adjectives (Personality - more)
  { german: "Ehrgeizig", uchar: "एर-गाई-त्सिख़", hindi: "महत्वाकांक्षी", category: "Personality" },
  { german: "Bescheiden", uchar: "बे-शाई-डन", hindi: "विनम्र", category: "Personality" },
  { german: "Geduldig", uchar: "गे-डुल-डिख़", hindi: "धैर्यवान", category: "Personality" },
  { german: "Kreativ", uchar: "क्रे-आ-टीव", hindi: "रचनात्मक", category: "Personality" },
  { german: "Zuverlässig", uchar: "त्सू-फ़र-लै-सिख़", hindi: "भरोसेमंद", category: "Personality" },

  // More Verbs
  { german: "Lächeln", uchar: "लै-ख़ेल्न", hindi: "मुस्कुराना", category: "Verbs" },
  { german: "Denken", uchar: "डेन-कन", hindi: "सोचना", category: "Verbs" },
  { german: "Fühlen", uchar: "फ्यू़-लन", hindi: "महसूस करना", category: "Verbs" },
  { german: "Warten", uchar: "वार-टन", hindi: "इंतज़ार करना", category: "Verbs" },
  { german: "Hoffen", uchar: "हो-फ़न", hindi: "आशा करना", category: "Verbs" },
  { german: "Glauben", uchar: "ग्लाउ-बन", hindi: "विश्वास करना", category: "Verbs" },
  { german: "Wünschen", uchar: "व्यू़न-शन", hindi: "इच्छा करना", category: "Verbs" },
  { german: "Erinnern", uchar: "एर-इ-नर्न", hindi: "याद करना", category: "Verbs" },
  { german: "Vergessen", uchar: "फ़र-गे-सन", hindi: "भूलना", category: "Verbs" },
  { german: "Planen", uchar: "प्ला-नन", hindi: "योजना बनाना", category: "Verbs" },
  { german: "Entscheiden", uchar: "एन्ट-शाई-डन", hindi: "निर्णय लेना", category: "Verbs" },
  { german: "Versuchen", uchar: "फ़र-ज़ू-ख़न", hindi: "कोशिश करना", category: "Verbs" },
  { german: "Beginnen", uchar: "बे-गिन-नन", hindi: "शुरू करना", category: "Verbs" },
  { german: "Aufhören", uchar: "आउफ़-हो़-रन", hindi: "रुकना/बंद करना", category: "Verbs" },
  { german: "Wechseln", uchar: "वेक-सल्न", hindi: "बदलना", category: "Verbs" },
  { german: "Tauschen", uchar: "टाउ-शन", hindi: "अदला-बदली करना", category: "Verbs" },

  // Clothing (More)
  { german: "Socken", uchar: "ज़ो-कन", hindi: "मोजे", category: "Clothes" },
  { german: "Gürtel", uchar: "ग्यू़र-टल", hindi: "बेल्ट", category: "Clothes" },
  { german: "Handschuhe", uchar: "हान्ड-शू-ए", hindi: "दस्ताने", category: "Clothes" },
  { german: "Schal", uchar: "शाल", hindi: "स्कार्फ", category: "Clothes" },
  { german: "Rock", uchar: "रोक", hindi: "स्कर्ट", category: "Clothes" },
  { german: "Anzug", uchar: "आन-त्सूग", hindi: "सूट", category: "Clothes" },
  { german: "Krawatte", uchar: "क्रा-वा-टे", hindi: "टाई", category: "Clothes" },

  // Food (More Detailed)
  { german: "Zwiebel", uchar: "त्स्वी-बल", hindi: "प्याज", category: "Food" },
  { german: "Knoblauch", uchar: "क्नो-ब्लाउख़", hindi: "लहसुन", category: "Food" },
  { german: "Gurke", uchar: "गुर-के", hindi: "खीरा", category: "Food" },
  { german: "Tomate", uchar: "टो-मा-टे", hindi: "टमाटर", category: "Food" },
  { german: "Salat", uchar: "ज़ा-लात", hindi: "सलाद", category: "Food" },
  { german: "Suppe", uchar: "ज़ु-पे", hindi: "सूप", category: "Food" },
  { german: "Pfeffer", uchar: "प्फ़े-फ़र", hindi: "काली मिर्च", category: "Food" },
  { german: "Öl", uchar: "ओ़ल", hindi: "तेल", category: "Food" },
  { german: "Essig", uchar: "ए-सिख़", hindi: "सिरका", category: "Food" },

  // Feelings (More)
  { german: "Überrascht", uchar: "यू़-बर-राश्ट", hindi: "हैरान", category: "Emotions" },
  { german: "Stolz", uchar: "श्टोल्त्स", hindi: "गर्व", category: "Emotions" },
  { german: "Einsam", uchar: "आइन-ज़ाम", hindi: "अकेला", category: "Emotions" },
  { german: "Nervös", uchar: "नेर-वो़स", hindi: "घबराया हुआ", category: "Emotions" },
  { german: "Enttäuscht", uchar: "एन्ट-ऑयश्ट", hindi: "निराश", category: "Emotions" },
  { german: "Begeistert", uchar: "बे-गाई-स्टर्ट", hindi: "उत्साहित", category: "Emotions" },

  // Adjectives (More)
  { german: "Wichtig", uchar: "विख़-टिख़", hindi: "महत्वपूर्ण", category: "Adjectives" },
  { german: "Möglich", uchar: "मो़-ग-लिख़", hindi: "संभव", category: "Adjectives" },
  { german: "Unmöglich", uchar: "उन-मो़-ग-लिख़", hindi: "असंभव", category: "Adjectives" },
  { german: "Klar", uchar: "कलार", hindi: "स्पष्ट", category: "Adjectives" },
  { german: "Dunkel", uchar: "डुन-कल", hindi: "अँधेरा", category: "Adjectives" },
  { german: "Hell", uchar: "हेल", hindi: "चमकदार/हल्का", category: "Adjectives" },
  { german: "Schwer", uchar: "शवेर", hindi: "भारी/मुश्किल", category: "Adjectives" },
  { german: "Leicht", uchar: "लाईख़्त", hindi: "हल्का/आसान", category: "Adjectives" },
  { german: "Sicher", uchar: "ज़ी-ख़र", hindi: "सुरक्षित/निश्चित", category: "Adjectives" },
  { german: "Gefährlich", uchar: "गे-फ़ेर-लिख़", hindi: "खतरनाक", category: "Adjectives" },

  // Time (More)
  { german: "Sekunde", uchar: "ज़े-कुन-डे", hindi: "सेकंड", category: "Time" },
  { german: "Minute", uchar: "मी-नू-टे", hindi: "मिनट", category: "Time" },
  { german: "Stunde", uchar: "श्टुन-डे", hindi: "घंटा", category: "Time" },
  { german: "Vormittag", uchar: "फ़ोर-मि-टाग", hindi: "पूर्वाह्न (Morning)", category: "Time" },
  { german: "Nachmittag", uchar: "नाख़-मि-टाग", hindi: "दोपहर बाद", category: "Time" },
  { german: "Mitternacht", uchar: "मि-टर-नाख़्त", hindi: "आधी रात", category: "Time" },

  // Daily objects (More)
  { german: "Taschenlampe", uchar: "टा-शन-लाम-पे", hindi: "टॉर्च", category: "Objects" },
  { german: "Batterie", uchar: "बा-टे-री", hindi: "बैटरी", category: "Objects" },
  { german: "Kabel", uchar: "का-बल", hindi: "केबल", category: "Objects" },
  { german: "Stecker", uchar: "श्टे-कर", hindi: "प्लग", category: "Objects" },
  { german: "Feuerzeug", uchar: "फ़़ॉय-यर-त्सॉयग", hindi: "लाइटर", category: "Objects" },
  { german: "Streichholz", uchar: "श्ट्राइख़-होल्त्स", hindi: "माचिस", category: "Objects" },

  // Travel (More)
  { german: "Zoll", uchar: "त्सोल", hindi: "सीमा शुल्क (Customs)", category: "Travel" },
  { german: "Grenze", uchar: "ग्रेन-त्से", hindi: "सीमा", category: "Travel" },
  { german: "Ausland", uchar: "आउस-लान्ड", hindi: "विदेश", category: "Travel" },
  { german: "Heimat", uchar: "हाई-मात", hindi: "मातृभूमि", category: "Travel" },
  { german: "Visum", uchar: "वी-ज़ुम", hindi: "वीजा", category: "Travel" },

  // Environment
  { german: "Luft", uchar: "लुफ़्ट", hindi: "हवा", category: "Nature" },
  { german: "Boden", uchar: "बो-डन", hindi: "जमीन", category: "Nature" },
  { german: "Pflanze", uchar: "प्फ़्लान्-त्से", hindi: "पौधा", category: "Nature" },
  { german: "Umwelt", uchar: "उम-वेल्ट", hindi: "पर्यावरण", category: "Nature" },
  { german: "Müll", uchar: "म्यू़ल", hindi: "कचरा", category: "Nature" },

  // Daily Activities (More)
  { german: "Zähneputzen", uchar: "त्से-ने-पु-त्सन", hindi: "दांत साफ करना", category: "Activities" },
  { german: "Anziehen", uchar: "आन-त्सी-एन", hindi: "कपड़े पहनना", category: "Activities" },
  { german: "Ausziehen", uchar: "आउस-त्सी-एन", hindi: "कपड़े उतारना", category: "Activities" },
  { german: "Waschen", uchar: "वा-शन", hindi: "धोना", category: "Activities" },
  { german: "Einkaufen", uchar: "आइन-काउ-फ़न", hindi: "खरीददारी करना", category: "Activities" },
  { german: "Aufräumen", uchar: "आउफ़-रॉय-मन", hindi: "सफाई करना", category: "Activities" },
  { german: "Spazierengehen", uchar: "शपा-त्सी-रन-गे-एन", hindi: "टहलने जाना", category: "Activities" },
  { german: "Schauen", uchar: "शाउ-एन", hindi: "देखना", category: "Activities" },
  { german: "Hören", uchar: "हो़-रन", hindi: "सुनना", category: "Activities" },
  { german: "Lernen", uchar: "लेर-नन", hindi: "सीखना", category: "Activities" },
  { german: "Üben", uchar: "यू़-बन", hindi: "अभ्यास करना", category: "Activities" },

  // Common Phrases
  { german: "Was ist das?", uchar: "वास इस्ट डास?", hindi: "यह क्या है?", category: "Phrases" },
  { german: "Wer ist das?", uchar: "वेर इस्ट डास?", hindi: "वह कौन है?", category: "Phrases" },
  { german: "Wo ist ...?", uchar: "वो इस्ट ...?", hindi: "कहाँ है ...?", category: "Phrases" },
  { german: "Wie viel kostet das?", uchar: "वी फ़ील को-स्टेट डास?", hindi: "इसकी कीमत क्या है?", category: "Phrases" },
  { german: "Haben Sie ...?", uchar: "हा-बन ज़ी ...?", hindi: "क्या आपके पास ... है?", category: "Phrases" },
  { german: "Können Sie mir helfen?", uchar: "को़-नन ज़ी मीर हेल-फ़न?", hindi: "क्या आप मेरी मदद कर सकते हैं?", category: "Phrases" },
  { german: "Ich verstehe nicht", uchar: "इख़ फ़ेर-श्टे-ए निख़्त", hindi: "मुझे समझ नहीं आ रहा", category: "Phrases" },
  { german: "Noch einmal, bitte", uchar: "नोख़ आइन-माल, बि-टे", hindi: "एक बार फिर, कृपया", category: "Phrases" },

  // Quantities (More)
  { german: "Ein paar", uchar: "आइन पार", hindi: "कुछ/थोड़े", category: "Quantities" },
  { german: "Einige", uchar: "आइनि-गे", hindi: "कुछ/कई", category: "Quantities" },
  { german: "Manche", uchar: "मान-ख़े", hindi: "कुछ", category: "Quantities" },
  { german: "Mehrere", uchar: "मे-र-रे", hindi: "अनेक", category: "Quantities" },
  { german: "Jeder", uchar: "ये-डर", hindi: "प्रत्येक", category: "Quantities" },
  { german: "Niemand", uchar: "नी-मान्ड", hindi: "कोई नहीं", category: "Quantities" },
  { german: "Jemand", uchar: "ये-मान्ड", hindi: "कोई", category: "Quantities" },

  // Office (Detailed)
  { german: "Besprechung", uchar: "बे-शप्रे-ख़ुंग", hindi: "मीटिंग", category: "Office" },
  { german: "Präsentation", uchar: "प्रे-ज़ेन-टा-त्सिओन", hindi: "प्रस्तुति", category: "Office" },
  { german: "Projekt", uchar: "प्रो-येक्त", hindi: "परियोजना", category: "Office" },
  { german: "Ergebnis", uchar: "एर-गेब-निस", hindi: "परिणाम", category: "Office" },
  { german: "Bericht", uchar: "बे-रिख़्ट", hindi: "रिपोर्ट", category: "Office" },
  { german: "Dokument", uchar: "डो-कु-मेन्ट", hindi: "दस्तावेज", category: "Office" },
  { german: "Unterschrift", uchar: "उन-टर-श्रिफ्ट", hindi: "हस्ताक्षर", category: "Office" },

  // Health (Detailed)
  { german: "Kopfschmerzen", uchar: "कोप्फ़-शमेर्-त्सन", hindi: "सिरदर्द", category: "Health" },
  { german: "Fieber", uchar: "फ़ी-बर", hindi: "बुखार", category: "Health" },
  { german: "Erkältung", uchar: "एर-कैल्-टुंग", hindi: "जुकाम", category: "Health" },
  { german: "Husten", uchar: "हु-स्टन", hindi: "खांसी", category: "Health" },
  { german: "Rezept", uchar: "रे-त्सेप्ट", hindi: "नुस्खा/पर्चे", category: "Health" },
  { german: "Termin", uchar: "टेर-मीन", hindi: "अपॉइंटमेंट", category: "Health" },
  { german: "Unfall", uchar: "उन-फ़ाल", hindi: "दुर्घटना", category: "Health" },

  // Household items
  { german: "Kühlschrank", uchar: "क्यू़ल-शरांक", hindi: "रेफ्रिजरेटर", category: "House" },
  { german: "Waschmaschine", uchar: "वाश-मा-शी-ने", hindi: "वॉशिंग मशीन", category: "House" },
  { german: "Staubsauger", uchar: "श्टाउब-ज़ाउ-गर", hindi: "वैक्यूम क्लीनर", category: "House" },
  { german: "Fernseher", uchar: "फ़र्न-ज़े-अर", hindi: "टेलीविज़न", category: "House" },
  { german: "Radio", uchar: "रा-डी-ओ", hindi: "रेडियो", category: "House" },
  { german: "Telefon", uchar: "टे-ले-फ़ोन", hindi: "टेलीफोन", category: "House" },

  // Adjectives (More)
  { german: "Interessant", uchar: "इन-टे-रे-सान्त", hindi: "दिलचस्प", category: "Adjectives" },
  { german: "Langweilig", uchar: "लांग-वाई-लिख़", hindi: "उबाऊ", category: "Adjectives" },
  { german: "Wichtig", uchar: "विख़-टिख़", hindi: "महत्वपूर्ण", category: "Adjectives" },
  { german: "Nützlich", uchar: "न्यू़त्-स्लिख़", hindi: "उपयोगी", category: "Adjectives" },
  { german: "Schwierig", uchar: "शवी-रिख़", hindi: "मुश्किल", category: "Adjectives" },
  { german: "Einfach", uchar: "आइन-फ़ाख़", hindi: "आसान", category: "Adjectives" },
  { german: "Vorsichtig", uchar: "फ़ोर-ज़िख़-टिख़", hindi: "सावधान", category: "Adjectives" },
  { german: "Gefährlich", uchar: "गे-फ़ेर-लिख़", hindi: "खतरनाक", category: "Adjectives" },

  // Verbs (More)
  { german: "Besuchen", uchar: "बे-ज़ू-ख़न", hindi: "मिलने जाना/घूमना", category: "Verbs" },
  { german: "Verlieren", uchar: "फ़र-ली-रन", hindi: "खोना", category: "Verbs" },
  { german: "Gewinnen", uchar: "गे-विन-नन", hindi: "जीतना", category: "Verbs" },
  { german: "Bestellen", uchar: "बे-श्टे-लन", hindi: "ऑर्डर करना", category: "Verbs" },
  { german: "Liefern", uchar: "ली-फ़र्न", hindi: "डिलीवर करना", category: "Verbs" },
  { german: "Parken", uchar: "पार-कन", hindi: "पार्क करना", category: "Verbs" },
  { german: "Reparieren", uchar: "रे-पा-री-रन", hindi: "मरम्मत करना", category: "Verbs" },

  // Time expressions
  { german: "Vorgestern", uchar: "फ़ोर-गे-स्टर्न", hindi: "परसों (बीता हुआ)", category: "Time" },
  { german: "Übermorgen", uchar: "यू़-बर-मोर-गन", hindi: "परसों (आने वाला)", category: "Time" },
  { german: "Nächste Woche", uchar: "नैख़-स्टे वो-ख़े", hindi: "अगले हफ्ते", category: "Time" },
  { german: "Letzte Woche", uchar: "लेट-त्स्टे वो-ख़े", hindi: "पिछले हफ्ते", category: "Time" },
  { german: "In der Nacht", uchar: "इन डेर नाख़्त", hindi: "रात में", category: "Time" },
  { german: "Am Vormittag", uchar: "आम फ़ोर-मि-टाग", hindi: "सुबह के समय", category: "Time" },

  // Transportation (Detailed)
  { german: "Straßenbahn", uchar: "श्ट्रा-सन-बान", hindi: "ट्राम", category: "Transport" },
  { german: "U-Bahn", uchar: "यू-बान", hindi: "मेट्रो", category: "Transport" },
  { german: "S-Bahn", uchar: "एस-बान", hindi: "उपनगरीय ट्रेन", category: "Transport" },
  { german: "Fahrkarte", uchar: "फ़ार-कार-टे", hindi: "टिकट", category: "Transport" },
  { german: "Gleis", uchar: "ग्लाइस", hindi: "प्लेटफार्म/पटरी", category: "Transport" },
  { german: "Verspätung", uchar: "फ़र-शपे-टुंग", hindi: "देरी", category: "Transport" },

  // Places (Detailed)
  { german: "Post", uchar: "पोस्ट", hindi: "डाकघर", category: "Places" },
  { german: "Bank", uchar: "बैंक", hindi: "बैंक", category: "Places" },
  { german: "Apotheke", uchar: "आ-पो-टे-के", hindi: "फार्मेसी", category: "Places" },
  { german: "Bäckerei", uchar: "बै-के-राई", hindi: "बेकरी", category: "Places" },
  { german: "Metzgerei", uchar: "मेट-त्से-राई", hindi: "कसाई की दुकान", category: "Places" },
  { german: "Markt", uchar: "मार्केट", hindi: "बाजार", category: "Places" },
  { german: "Kino", uchar: "की-नो", hindi: "सिनेमा", category: "Places" },
  { german: "Theater", uchar: "टे-आ-टर", hindi: "थिएटर", category: "Places" },
  { german: "Museum", uchar: "मु-ज़े-उम", hindi: "संग्रहालय", category: "Places" },

  // Nature (Detailed)
  { german: "Wüste", uchar: "व्यू़-स्टे", hindi: "रेगिस्तान", category: "Nature" },
  { german: "Dschungel", uchar: "जुन-गेल", hindi: "जंगल", category: "Nature" },
  { german: "Ozean", uchar: "ओ-त्से-आन", hindi: "महासागर", category: "Nature" },
  { german: "Insel", uchar: "इन-ज़ल", hindi: "द्वीप", category: "Nature" },
  { german: "Strand", uchar: "श्ट्रान्ड", hindi: "समुद्र तट", category: "Nature" },
  { german: "Welle", uchar: "वे-ले", hindi: "लहर", category: "Nature" },
  { german: "Bergkette", uchar: "बेर्ग-केट-टे", hindi: "पर्वत श्रृंखला", category: "Nature" },

  // Colors (Detailed)
  { german: "Hellblau", uchar: "हेल-ब्लाउ", hindi: "हल्का नीला", category: "Colors" },
  { german: "Dunkelgrün", uchar: "डुन-कल-ग्र्यू़न", hindi: "गहरा हरा", category: "Colors" },
  { german: "Rosa", uchar: "रो-ज़ा", hindi: "गुलाबी", category: "Colors" },
  { german: "Türkis", uchar: "त्यू़र-कीज़", hindi: "फ़िरोज़ा", category: "Colors" },
  { german: "Gold", uchar: "गोल्ड", hindi: "सुनहरा", category: "Colors" },
  { german: "Silber", uchar: "ज़िल-बर", hindi: "चांदी जैसा", category: "Colors" },

  // Feelings (More)
  { german: "Hoffnungsvoll", uchar: "होफ़-नुंग्स-फ़ोल", hindi: "आशावादी", category: "Emotions" },
  { german: "Entschlossen", uchar: "एन्ट-शलो-सन", hindi: "दृढ़", category: "Emotions" },
  { german: "Verwirrt", uchar: "फ़र-विर्ट", hindi: "भ्रमित", category: "Emotions" },
  { german: "Besorgt", uchar: "बे-ज़ोर्क्त", hindi: "चिंतित", category: "Emotions" },
  { german: "Zufrieden", uchar: "त्सू-फ़्री-डन", hindi: "संतुष्ट", category: "Emotions" },

  // Abstract concepts (More)
  { german: "Wissen", uchar: "वि-सन", hindi: "ज्ञान", category: "Abstract" },
  { german: "Weisheit", uchar: "वाइस-हाइट", hindi: "बुद्धिमानी", category: "Abstract" },
  { german: "Erfolg", uchar: "एर-फ़ोल्ग", hindi: "सफलता", category: "Abstract" },
  { german: "Fehler", uchar: "फ़े-लर", hindi: "गलती", category: "Abstract" },
  { german: "Gerechtigkeit", uchar: "गे-रेख़्ट-टिख़-काइट", hindi: "न्याय", category: "Abstract" },
  { german: "Verantwortung", uchar: "फ़र-आन्त-वोर-टुंग", hindi: "ज़िम्मेदारी", category: "Abstract" },

  // School (More)
  { german: "Hausaufgabe", uchar: "हाउस-आउफ़-गा-बे", hindi: "होमवर्क", category: "Study" },
  { german: "Wörterbuch", uchar: "वो़र-टर-बूख़", hindi: "शब्दकोश", category: "Study" },
  { german: "Zeugnis", uchar: "त्सॉयग-निस", hindi: "रिपोर्ट कार्ड", category: "Study" },
  { german: "Stundenplan", uchar: "श्टुन-डेन-प्लान", hindi: "समय-सारणी", category: "Study" },
  { german: "Ferien", uchar: "फ़े-री-एन", hindi: "छुट्टियाँ", category: "Study" },

  // Clothes (More)
  { german: "Bademantel", uchar: "बा-डे-मान-टल", hindi: "बाथरोब", category: "Clothes" },
  { german: "Schlafanzug", uchar: "शलाफ़-आन-त्सूग", hindi: "पायजामा", category: "Clothes" },
  { german: "Unterwäsche", uchar: "उन-टर-वै-शे", hindi: "अंडरवियर", category: "Clothes" },
  { german: "Badeanzug", uchar: "बा-डे-आन-त्सूग", hindi: "तैरने की पोशाक", category: "Clothes" },

  // Animals (Detailed)
  { german: "Löwe", uchar: "लो़-वे", hindi: "शेर", category: "Animals" },
  { german: "Elefant", uchar: "ए-ले-फ़ान्ट", hindi: "हाथी", category: "Animals" },
  { german: "Affe", uchar: "आ-फ़े", hindi: "बंदर", category: "Animals" },
  { german: "Schlange", uchar: "शलां-गे", hindi: "सांप", category: "Animals" },
  { german: "Bär", uchar: "बेयर", hindi: "भालू", category: "Animals" },
  { german: "Maus", uchar: "माउस", hindi: "चूहा", category: "Animals" },
  { german: "Hase", uchar: "हा-ज़े", hindi: "खरगोश", category: "Animals" },
  { german: "Schildkröte", uchar: "शिल्ड-क्रो़-टे", hindi: "कछुआ", category: "Animals" },
  { german: "Frosch", uchar: "फ़्रोश", hindi: "मेंढक", category: "Animals" },

  // Nature (Detailed)
  { german: "Garten", uchar: "गार-टन", hindi: "बगीचा", category: "Nature" },
  { german: "Wiese", uchar: "वी-ज़े", hindi: "घास का मैदान", category: "Nature" },
  { german: "Feld", uchar: "फ़ेल्ड", hindi: "खेत", category: "Nature" },
  { german: "Hügel", uchar: "ह्यू़-गेल", hindi: "पहाड़ी", category: "Nature" },
  { german: "Tal", uchar: "टाल", hindi: "घाटी", category: "Nature" },
  { german: "Bach", uchar: "बाख़", hindi: "झरना/धारा", category: "Nature" },
  { german: "Ufer", uchar: "ऊ-फ़र", hindi: "किनारा", category: "Nature" },

  // Verbs (Action)
  { german: "Drücken", uchar: "ड्र्यू़-कन", hindi: "दबाना", category: "Verbs" },
  { german: "Ziehen", uchar: "त्सी-एन", hindi: "खींचना", category: "Verbs" },
  { german: "Heben", uchar: "हे-बन", hindi: "उठाना", category: "Verbs" },
  { german: "Tragen", uchar: "ट्रा-गन", hindi: "ले जाना/पहनना", category: "Verbs" },
  { german: "Werfen", uchar: "वेर-फ़न", hindi: "फेंकना", category: "Verbs" },
  { german: "Fangen", uchar: "फ़ान-गन", hindi: "पकड़ना", category: "Verbs" },
  { german: "Halten", uchar: "हाल-टन", hindi: "पकड़े रखना/रुकना", category: "Verbs" },

  // Verbs (Senses)
  { german: "Riechen", uchar: "री-ख़न", hindi: "सूँघना", category: "Verbs" },
  { german: "Schmecken", uchar: "शमे-कन", hindi: "चखना", category: "Verbs" },
  { german: "Tasten", uchar: "टास-टन", hindi: "छूकर महसूस करना", category: "Verbs" },
  { german: "Blicken", uchar: "बलि-कन", hindi: "नज़र डालना", category: "Verbs" },

  // Adjectives (Shapes & Sizes)
  { german: "Rund", uchar: "रुन्ड", hindi: "गोल", category: "Adjectives" },
  { german: "Eckig", uchar: "ए-किख़", hindi: "कोणीय", category: "Adjectives" },
  { german: "Breit", uchar: "ब्राइट", hindi: "चौड़ा", category: "Adjectives" },
  { german: "Schmal", uchar: "शमाल", hindi: "संकीर्ण", category: "Adjectives" },
  { german: "Flach", uchar: "फ़्लाख़", hindi: "सपाट", category: "Adjectives" },
  { german: "Tief", uchar: "टीफ़", hindi: "गहरा", category: "Adjectives" },
  { german: "Hoch", uchar: "होख़", hindi: "ऊँचा", category: "Adjectives" },

  // Adverbs of Place
  { german: "Hier", uchar: "हीर", hindi: "यहाँ", category: "Adverbs" },
  { german: "Dort", uchar: "डोर्ट", hindi: "वहाँ", category: "Adverbs" },
  { german: "Überall", uchar: "यू़-बर-आल", hindi: "हर जगह", category: "Adverbs" },
  { german: "Irgendwo", uchar: "इर-गेन्ड-वो", hindi: "कहीं", category: "Adverbs" },
  { german: "Nirgends", uchar: "निर-गेन्ड्स", hindi: "कहीं नहीं", category: "Adverbs" },

  // Adverbs of Manner
  { german: "Gerne", uchar: "गेर-ने", hindi: "खुशी से", category: "Adverbs" },
  { german: "Vielleicht", uchar: "फ़ी-लाइख़्त", hindi: "शायद", category: "Adverbs" },
  { german: "Wirklich", uchar: "विर्क-लिख़", hindi: "वास्तव में", category: "Adverbs" },
  { german: "Besonders", uchar: "बे-ज़ोन-डर्स", hindi: "विशेष रूप से", category: "Adverbs" },
  { german: "Ziemlich", uchar: "त्सीम्-लिख़", hindi: "काफी/लगभग", category: "Adverbs" },

  // Conjunctions
  { german: "Obwohl", uchar: "ओब-वोल", hindi: "हालांकि", category: "Grammar" },
  { german: "Trotzdem", uchar: "ट्रोत्त्-ज़-डेम", hindi: "फिर भी", category: "Grammar" },
  { german: "Deshalb", uchar: "डेस-हाल्ब", hindi: "इसलिए", category: "Grammar" },
  { german: "Sonst", uchar: "ज़ोन-स्ट", hindi: "वरना", category: "Grammar" },
  { german: "Entweder ... oder", uchar: "एन्ट-वे-डर ... ओ-डर", hindi: "या तो ... या", category: "Grammar" },
  { german: "Weder ... noch", uchar: "वे-डर ... नोख़", hindi: "न तो ... न", category: "Grammar" },

  // Pronouns
  { german: "Ich", uchar: "इख़", hindi: "मैं", category: "Grammar" },
  { german: "Du", uchar: "डू", hindi: "तुम", category: "Grammar" },
  { german: "Er", uchar: "एर", hindi: "वह (पुलिंग)", category: "Grammar" },
  { german: "Sie", uchar: "ज़ी", hindi: "वह (स्त्रीलिंग) / वे / आप", category: "Grammar" },
  { german: "Es", uchar: "एस", hindi: "यह", category: "Grammar" },
  { german: "Wir", uchar: "वीर", hindi: "हम", category: "Grammar" },
  { german: "Ihr", uchar: "ईर", hindi: "तुम सब", category: "Grammar" },
  { german: "Mein", uchar: "माइन", hindi: "मेरा", category: "Grammar" },
  { german: "Dein", uchar: "डाइन", hindi: "तुम्हारा", category: "Grammar" },
  { german: "Sein", uchar: "ज़ाइन", hindi: "उसका", category: "Grammar" },
  { german: "Ihr", uchar: "ईर", hindi: "उसका (स्त्रीलिंग)", category: "Grammar" },

  // Numbers (Large)
  { german: "Tausend", uchar: "टाउ-ज़ेन्ड", hindi: "एक हजार", category: "Numbers" },
  { german: "Million", uchar: "मि-ली-ओन", hindi: "दस लाख", category: "Numbers" },
  { german: "Milliarde", uchar: "मि-ली-आर-डे", hindi: "एक अरब", category: "Numbers" },

  // More Verbs (Daily)
  { german: "Lüften", uchar: "ल्यू़-फ़्टन", hindi: "हवा आने देना (Air out)", category: "Verbs" },
  { german: "Staubsaugen", uchar: "श्टाउब-ज़ाउ-गन", hindi: "वैक्यूम करना", category: "Verbs" },
  { german: "Spülen", uchar: "शप्यू़-लन", hindi: "बर्तन धोना", category: "Verbs" },
  { german: "Bügeln", uchar: "ब्यू़-गेल्न", hindi: "इस्त्री करना", category: "Verbs" },
  { german: "Fegen", uchar: "फ़े-गन", hindi: "झाड़ू लगाना", category: "Verbs" },
  { german: "Wischen", uchar: "वि-शन", hindi: "पोछा लगाना", category: "Verbs" },

  // More Words
  { german: "Erfahrung", uchar: "एर-फ़ा-रुंग", hindi: "अनुभव", category: "Abstract" },
  { german: "Gedanke", uchar: "गे-डान-के", hindi: "विचार", category: "Abstract" },
  { german: "Gefühl", uchar: "गे-फ्यू़ल", hindi: "भावना", category: "Abstract" },
  { german: "Erinnerung", uchar: "एर-इ-ने-रुंग", hindi: "याद", category: "Abstract" },
  { german: "Zukunft", uchar: "त्सू-कुन्फ़्ट", hindi: "भविष्य", category: "Abstract" },
  { german: "Vergangenheit", uchar: "फ़र-गान-गन-हाइट", hindi: "अतीत", category: "Abstract" },
  { german: "Gegenwart", uchar: "गे-गन-वार्ट", hindi: "वर्तमान", category: "Abstract" },

  // Final reach
  { german: "Beziehung", uchar: "बे-त्सी-हुंग", hindi: "रिश्ता", category: "Life" },
  { german: "Freundschaft", uchar: "फ़्रॉइन्ड-शाफ़्ट", hindi: "दोस्ती", category: "Life" },
  { german: "Nachbar", uchar: "नाख़-बार", hindi: "पड़ोसी", category: "Life" },
  { german: "Gesellschaft", uchar: "गे-ज़ेल-शाफ़्ट", hindi: "समाज", category: "Life" },
  { german: "Kultur", uchar: "कुल-टूर", hindi: "संस्कृति", category: "Life" },
  { german: "Tradition", uchar: "ट्रा-डी-त्सी-ओन", hindi: "परंपरा", category: "Life", level: LanguageLevel.B1 },
];

const ALL_WORDS = [...EXISTING_WORDS, ...EXTENDED_VOCABULARY];

const CATEGORIES = ['All', ...new Set(ALL_WORDS.map(w => w.category))];
const LEVELS = ['All', LanguageLevel.A1, LanguageLevel.A2, LanguageLevel.B1];

export default function Words() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const filteredWords = useMemo(() => {
    return ALL_WORDS.filter(w => {
      const matchesSearch = w.german.toLowerCase().includes(search.toLowerCase()) || 
                          w.hindi.toLowerCase().includes(search.toLowerCase()) ||
                          w.uchar.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || w.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || w.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, selectedCategory, selectedLevel]);

  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-6 lg:mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">
          <Sparkles size={12} /> Vocabulary Master
        </div>
        <h1 className="text-2xl sm:text-4xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 uppercase leading-[1.1]">
          {ALL_WORDS.length}+ Daily <br/><span className="text-indigo-600 dark:text-indigo-400">German Words</span>
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
          रोज़ाना इस्तेमाल होने वाले {ALL_WORDS.length} से अधिक शब्द उनके उच्चारण और हिन्दी अर्थ के साथ।
        </p>
      </header>

      <div className="sticky top-[64px] -mt-2 z-30 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-md py-4 mb-8 border-b border-slate-200 dark:border-slate-800 transition-all">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={18} />
            <input 
              type="text"
              placeholder="Search words..."
              className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-medium text-slate-900 dark:text-white shadow-sm text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex flex-col gap-3 overflow-hidden">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar -mx-1 px-1">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 shrink-0 border border-slate-200 dark:border-slate-700">
                <Filter size={12} />
                <span className="text-[9px] font-bold uppercase tracking-wider">Category</span>
              </div>
              <div className="flex items-center gap-1.5">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                      selectedCategory === cat 
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                      : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar -mx-1 px-1">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 shrink-0 border border-slate-200 dark:border-slate-700">
                <GraduationCap size={12} />
                <span className="text-[9px] font-bold uppercase tracking-wider">Level</span>
              </div>
              <div className="flex items-center gap-1.5">
                {LEVELS.map(level => (
                  <button 
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                      selectedLevel === level 
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' 
                      : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-20">
        {filteredWords.map((item, i) => (
          <div 
            key={i} 
            className="group p-4 sm:p-6 bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-800 hover:shadow-xl hover:shadow-indigo-500/5 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex gap-1.5 flex-wrap">
                  <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] text-indigo-400 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  {item.level && (
                    <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] text-emerald-500 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">
                      {item.level}
                    </span>
                  )}
                </div>
                <Volume2 size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 cursor-pointer shrink-0" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words">
                {item.german}
              </h3>
              <div className="text-[10px] sm:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <span className="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
                <span className="shrink-0">Uchar:</span> <span className="text-indigo-500 dark:text-indigo-400 break-all">{item.uchar}</span>
              </div>
            </div>
            <div className="pt-3 sm:pt-4 border-t border-slate-50 dark:border-slate-800/50">
              <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.hindi}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredWords.length === 0 && (
        <div className="py-20 sm:py-40 text-center flex flex-col items-center justify-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm px-6">
          <Search className="w-10 h-10 sm:w-12 sm:h-12 text-slate-200 dark:text-slate-800 mb-6" />
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-2">No words found</h3>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">Try searching for something else or change the category.</p>
        </div>
      )}

      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 lg:hidden">
        <button className="w-12 h-12 sm:w-14 sm:h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce">
          <Book size={20} className="sm:hidden" />
          <Book size={24} className="hidden sm:block" />
        </button>
      </div>
    </div>
  );
}
