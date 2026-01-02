
import React from 'react';
import { BookOpen, Languages, Mic, Headset, FileText, PenTool, ClipboardCheck } from 'lucide-react';
import { LanguageLevel, GrammarLesson, VocabularyItem, ReadingPassage, WritingTask, TestQuestion, ListeningLesson, AlphabetCurriculum, NewsArticle, Story, DailySentence } from './types';
import { STORIES_DATA } from './data/stories';

export const LEVEL_COLORS = {
  Foundation: 'bg-slate-700',
  A1: 'bg-emerald-500',
  A2: 'bg-blue-500',
  B1: 'bg-indigo-600'
};

export const MODULE_ICONS: Record<string, React.ReactNode> = {
  grammar: <BookOpen className="w-5 h-5" />,
  vocabulary: <Languages className="w-5 h-5" />,
  speaking: <Mic className="w-5 h-5" />,
  listening: <Headset className="w-5 h-5" />,
  reading: <FileText className="w-5 h-5" />,
  writing: <PenTool className="w-5 h-5" />,
  tests: <ClipboardCheck className="w-5 h-5" />
};

export const ALPHABET_CURRICULUM: AlphabetCurriculum[] = [
  {
    letter: 'A', pronunciation: 'Ah', hindiUchar: 'आ', mouthPosition: 'अपना मुँह पूरा खोलें जैसे आप "आ" बोल रहे हों।', commonMistake: 'इसे इंग्लिश के "A" (ए) की तरह न बोलें।',
    words: [
      { german: 'Apfel', hindi: 'सेब', uchar: 'आप्फ़ेल', syllables: '2' },
      { german: 'Ameise', hindi: 'चींटी', uchar: 'आ-माइ-ज़े', syllables: '3' },
      { german: 'Abend', hindi: 'शाम', uchar: 'आ-बेंड', syllables: '2' }
    ],
    quiz: { question: 'जर्मन में "A" की ध्वनि कैसी होती है?', options: ['ए (Ay)', 'आ (Ah)', 'अ (Uh)'], correct: 1 }
  },
  {
    letter: 'B', pronunciation: 'Be', hindiUchar: 'बे', mouthPosition: 'होंठों को जोड़ें और फिर छोड़ें।', commonMistake: 'इंग्लिश "B" की तरह ही है।',
    words: [
      { german: 'Ball', hindi: 'गेंद', uchar: 'बाल', syllables: '1' },
      { german: 'Brot', hindi: 'ब्रेड', uchar: 'ब्रोट', syllables: '1' }
    ],
    quiz: { question: 'जर्मन में "B" को कैसे बोलते हैं?', options: ['बी', 'बे', 'बा'], correct: 1 }
  },
  {
    letter: 'C', pronunciation: 'Tse', hindiUchar: 'त्से', mouthPosition: 'दांतों को पास लाएं और "त्से" बोलें।', commonMistake: 'इसे "सी" न बोलें।',
    words: [
      { german: 'Computer', hindi: 'कंप्यूटर', uchar: 'कोम-प्यू-टर', syllables: '3' },
      { german: 'Café', hindi: 'कैफ़े', uchar: 'का-फ़े', syllables: '2' }
    ],
    quiz: { question: '"C" का उच्चारण क्या है?', options: ['सी', 'से', 'त्से'], correct: 2 }
  },
  {
    letter: 'D', pronunciation: 'De', hindiUchar: 'डे', mouthPosition: 'जीभ को ऊपर के दांतों के पीछे लगाएं।', commonMistake: 'इंग्लिश "D" जैसा ही है।',
    words: [
      { german: 'Danke', hindi: 'धन्यवाद', uchar: 'डान-के', syllables: '2' },
      { german: 'Dose', hindi: 'डिब्बा', uchar: 'डो-ज़े', syllables: '2' }
    ],
    quiz: { question: '"D" का सही साउंड क्या है?', options: ['डी', 'डे', 'डा'], correct: 1 }
  },
  {
    letter: 'E', pronunciation: 'Eh', hindiUchar: 'ए', mouthPosition: 'मुँह थोड़ा खोलें और जीभ को नीचे रखें।', commonMistake: 'इसे "ई" न बोलें।',
    words: [
      { german: 'Esel', hindi: 'गधा', uchar: 'ए-ज़ेल', syllables: '2' },
      { german: 'Ente', hindi: 'बत्तख', uchar: 'एन-टे', syllables: '2' }
    ],
    quiz: { question: 'जर्मन में "E" की ध्वनि क्या है?', options: ['ई', 'ए', 'ऐ'], correct: 1 }
  },
  {
    letter: 'F', pronunciation: 'Ef', hindiUchar: 'एफ़', mouthPosition: 'ऊपर के दांत नीचे के होंठ पर रखें।', commonMistake: 'इंग्लिश जैसा ही है।',
    words: [
      { german: 'Fisch', hindi: 'मछली', uchar: 'फ़िश', syllables: '1' },
      { german: 'Fahrrad', hindi: 'साइकिल', uchar: 'फ़ार-राड', syllables: '2' }
    ],
    quiz: { question: '"F" का साउंड क्या है?', options: ['एफ़', 'फी', 'फ़ा'], correct: 0 }
  },
  {
    letter: 'G', pronunciation: 'Ge', hindiUchar: 'गे', mouthPosition: 'गले के पीछे से "ग" बोलें।', commonMistake: 'इसे "जी" न बोलें।',
    words: [
      { german: 'Garten', hindi: 'बगीचा', uchar: 'गार-टन', syllables: '2' },
      { german: 'Geld', hindi: 'पैसा', uchar: 'गेल्ड', syllables: '1' }
    ],
    quiz: { question: 'जर्मन में "G" क्या है?', options: ['जी', 'जे', 'गे'], correct: 2 }
  },
  {
    letter: 'H', pronunciation: 'Ha', hindiUchar: 'हा', mouthPosition: 'हवा बाहर निकालें जैसे "हा" बोल रहे हों।', commonMistake: 'इंग्लिश "H" जैसा ही है।',
    words: [
      { german: 'Haus', hindi: 'घर', uchar: 'हाउज़', syllables: '1' },
      { german: 'Hund', hindi: 'कुत्ता', uchar: 'हुन्ट', syllables: '1' }
    ],
    quiz: { question: '"H" को कैसे बोलते हैं?', options: ['हे', 'हा', 'ही'], correct: 1 }
  },
  {
    letter: 'I', pronunciation: 'Ih', hindiUchar: 'ई', mouthPosition: 'होंठों को फैलाएं जैसे मुस्कुरा रहे हों।', commonMistake: 'इसे "आई" न बोलें।',
    words: [
      { german: 'Insel', hindi: 'द्वीप', uchar: 'इन-ज़ेल', syllables: '2' },
      { german: 'Igel', hindi: 'साही', uchar: 'ई-गल', syllables: '2' }
    ],
    quiz: { question: 'जर्मन "I" का साउंड क्या है?', options: ['आई', 'ई', 'इ'], correct: 1 }
  },
  {
    letter: 'J', pronunciation: 'Yot', hindiUchar: 'यॉट', mouthPosition: 'इसे हमेशा "य" (Y) की तरह बोलें।', commonMistake: 'इसे "जे" (J) की तरह न बोलें।',
    words: [
      { german: 'Ja', hindi: 'हाँ', uchar: 'या', syllables: '1' },
      { german: 'Junge', hindi: 'लड़का', uchar: 'युं-गे', syllables: '2' }
    ],
    quiz: { question: '"J" का उच्चारण क्या होता है?', options: ['जे', 'य', 'ज'], correct: 1 }
  },
  {
    letter: 'K', pronunciation: 'Ka', hindiUchar: 'का', mouthPosition: 'गले से "क" बोलें।', commonMistake: 'इंग्लिश "K" जैसा ही है।',
    words: [
      { german: 'Kind', hindi: 'बच्चा', uchar: 'किन्ट', syllables: '1' },
      { german: 'Katze', hindi: 'बिल्ली', uchar: 'काट-त्से', syllables: '2' }
    ],
    quiz: { question: '"K" का सही साउंड क्या है?', options: ['के', 'की', 'का'], correct: 2 }
  },
  {
    letter: 'L', pronunciation: 'El', hindiUchar: 'एल', mouthPosition: 'जीभ को ऊपर के दांतों के पीछे लगाएं।', commonMistake: 'इंग्लिश जैसा ही है।',
    words: [
      { german: 'Lampe', hindi: 'लैम्प', uchar: 'लाम-पे', syllables: '2' },
      { german: 'Lied', hindi: 'गाना', uchar: 'लीड', syllables: '1' }
    ],
    quiz: { question: '"L" को क्या कहते हैं?', options: ['एल', 'ली', 'ला'], correct: 0 }
  },
  {
    letter: 'M', pronunciation: 'Em', hindiUchar: 'एम', mouthPosition: 'होंठों को जोड़ें।', commonMistake: 'इंग्लिश जैसा ही है।',
    words: [
      { german: 'Mund', hindi: 'मुँह', uchar: 'मुन्ट', syllables: '1' },
      { german: 'Maus', hindi: 'चुहिया', uchar: 'माउज़', syllables: '1' }
    ],
    quiz: { question: '"M" का साउंड क्या है?', options: ['एम', 'मी', 'मा'], correct: 0 }
  },
  {
    letter: 'N', pronunciation: 'En', hindiUchar: 'एन', mouthPosition: 'जीभ ऊपर लगाएं।', commonMistake: 'इंग्लिश जैसा ही है।',
    words: [
      { german: 'Nase', hindi: 'नाक', uchar: 'ना-ज़े', syllables: '2' },
      { german: 'Nacht', hindi: 'रात', uchar: 'नाख़्ट', syllables: '1' }
    ],
    quiz: { question: '"N" का साउंड क्या है?', options: ['एन', 'नी', 'ना'], correct: 0 }
  },
  {
    letter: 'O', pronunciation: 'Oh', hindiUchar: 'ओ', mouthPosition: 'मुँह को गोल करें।', commonMistake: 'इंग्लिश जैसा ही है।',
    words: [
      { german: 'Opa', hindi: 'दादाजी', uchar: 'ओ-पा', syllables: '2' },
      { german: 'Obst', hindi: 'फल', uchar: 'ओब्स्ट', syllables: '1' }
    ],
    quiz: { question: '"O" का साउंड क्या है?', options: ['ओ', 'औ', 'ओह'], correct: 0 }
  },
  {
    letter: 'P', pronunciation: 'Pe', hindiUchar: 'पे', mouthPosition: 'होंठों से हवा बाहर निकालें।', commonMistake: 'इंग्लिश जैसा ही है।',
    words: [
      { german: 'Park', hindi: 'पार्क', uchar: 'पार्क', syllables: '1' },
      { german: 'Papier', hindi: 'कागज', uchar: 'पा-पीर', syllables: '2' }
    ],
    quiz: { question: '"P" को क्या कहते हैं?', options: ['पी', 'पे', 'पा'], correct: 1 }
  },
  {
    letter: 'Q', pronunciation: 'Ku', hindiUchar: 'कू', mouthPosition: 'होंठों को गोल करें और "कू" बोलें।', commonMistake: 'इसे हमेशा "QU" (क्वा) के साथ इस्तेमाल किया जाता है।',
    words: [
      { german: 'Qualle', hindi: 'जेलीफ़िश', uchar: 'क्वाल-ले', syllables: '2' },
      { german: 'Quiz', hindi: 'क्विज़', uchar: 'क्विज़', syllables: '1' }
    ],
    quiz: { question: '"Q" का साउंड क्या है?', options: ['क्यू', 'कू', 'क्व'], correct: 1 }
  },
  {
    letter: 'R', pronunciation: 'Er', hindiUchar: 'एर', mouthPosition: 'गले के पीछे से रगड़ जैसी आवाज़ निकालें।', commonMistake: 'इसे इंग्लिश के "R" की तरह रोल न करें।',
    words: [
      { german: 'Reis', hindi: 'चावल', uchar: 'राइस', syllables: '1' },
      { german: 'Rot', hindi: 'लाल', uchar: 'रोट', syllables: '1' }
    ],
    quiz: { question: '"R" का जर्मन नाम क्या है?', options: ['आर', 'एर', 'रे'], correct: 1 }
  },
  {
    letter: 'S', pronunciation: 'Es', hindiUchar: 'एस', mouthPosition: 'अगर शुरू में है तो "ज़", अंत में है तो "स"।', commonMistake: 'हमेशा "स" न बोलें।',
    words: [
      { german: 'Sonne', hindi: 'सूरज', uchar: 'ज़ोन-ने', syllables: '2' },
      { german: 'Salat', hindi: 'सलाद', uchar: 'ज़ा-लाट', syllables: '2' }
    ],
    quiz: { question: '"S" को क्या कहते हैं?', options: ['एस', 'सी', 'सा'], correct: 0 }
  },
  {
    letter: 'T', pronunciation: 'Te', hindiUchar: 'टे', mouthPosition: 'जीभ ऊपर लगाएं।', commonMistake: 'इंग्लिश जैसा ही है।',
    words: [
      { german: 'Tee', hindi: 'चाय', uchar: 'टे', syllables: '1' },
      { german: 'Tag', hindi: 'दिन', uchar: 'टाग', syllables: '1' }
    ],
    quiz: { question: '"T" का साउंड क्या है?', options: ['टी', 'टे', 'ता'], correct: 1 }
  },
  {
    letter: 'U', pronunciation: 'Uh', hindiUchar: 'ऊ', mouthPosition: 'होंठों को बाहर निकालें और "ऊ" बोलें।', commonMistake: 'इसे "यू" न बोलें।',
    words: [
      { german: 'Uhr', hindi: 'घड़ी', uchar: 'ऊर', syllables: '1' },
      { german: 'Unten', hindi: 'नीचे', uchar: 'उन-टन', syllables: '2' }
    ],
    quiz: { question: '"U" का साउंड क्या है?', options: ['यू', 'ऊ', 'अ'], correct: 1 }
  },
  {
    letter: 'V', pronunciation: 'Fau', hindiUchar: 'फ़ाउ', mouthPosition: 'इसे हमेशा "फ़" (F) की तरह बोलें।', commonMistake: 'इसे "व" (V) की तरह न बोलें।',
    words: [
      { german: 'Vater', hindi: 'पिता', uchar: 'फ़ा-टर', syllables: '2' },
      { german: 'Vogel', hindi: 'पक्षी', uchar: 'फ़ो-गल', syllables: '2' }
    ],
    quiz: { question: '"V" का सही साउंड क्या है?', options: ['व', 'फ़', 'वी'], correct: 1 }
  },
  {
    letter: 'W', pronunciation: 'We', hindiUchar: 'वे', mouthPosition: 'इसे हमेशा "व" (V) की तरह बोलें।', commonMistake: 'इसे "डब्ल्यू" (W) की तरह न बोलें।',
    words: [
      { german: 'Wasser', hindi: 'पानी', uchar: 'वा-सर', syllables: '2' },
      { german: 'Wagen', hindi: 'गाड़ी', uchar: 'वा-गन', syllables: '2' }
    ],
    quiz: { question: '"W" का सही साउंड क्या है?', options: ['डब्ल्यू', 'व', 'वे'], correct: 1 }
  },
  {
    letter: 'X', pronunciation: 'Iks', hindiUchar: 'इक्स', mouthPosition: '"क" और "स" मिलाकर बोलें।', commonMistake: 'बहुत कम इस्तेमाल होता है।',
    words: [
      { german: 'Xylofon', hindi: 'ज़ाइलोफ़ोन', uchar: 'क्सी-लो-फ़ोन', syllables: '3' },
      { german: 'Taxi', hindi: 'टैक्सी', uchar: 'टाक-सी', syllables: '2' }
    ],
    quiz: { question: '"X" को क्या कहते हैं?', options: ['एक्स', 'इक्स', 'सा'], correct: 1 }
  },
  {
    letter: 'Y', pronunciation: 'Ypsilon', hindiUchar: 'इप्सिलोन', mouthPosition: 'मुँह थोड़ा गोल करें।', commonMistake: 'इसे "वाई" न बोलें।',
    words: [
      { german: 'Yoga', hindi: 'योग', uchar: 'यो-गा', syllables: '2' },
      { german: 'Yacht', hindi: 'याट', uchar: 'याख़्ट', syllables: '1' }
    ],
    quiz: { question: '"Y" का जर्मन नाम क्या है?', options: ['वाई', 'इप्सिलोन', 'य'], correct: 1 }
  },
  {
    letter: 'Z', pronunciation: 'Tsett', hindiUchar: 'त्सेट', mouthPosition: 'इसे "त्" और "स" मिलाकर बोलें।', commonMistake: 'इसे "ज़" (Z) न बोलें।',
    words: [
      { german: 'Zug', hindi: 'ट्रेन', uchar: 'त्सूग', syllables: '1' },
      { german: 'Zebra', hindi: 'ज़ेबरा', uchar: 'त्से-ब्रा', syllables: '2' }
    ],
    quiz: { question: '"Z" का सही साउंड क्या है?', options: ['ज़', 'त्स', 'जी'], correct: 1 }
  },
  {
    letter: 'Ä', pronunciation: 'A-Umlaut', hindiUchar: 'ऐ', mouthPosition: 'मुँह खोलें जैसे "ए" बोल रहे हों।', commonMistake: 'इसे सादा "A" न बोलें।',
    words: [
      { german: 'Äpfel', hindi: 'सेब (बहुवचन)', uchar: 'ऐ-प्फ़ेल', syllables: '2' },
      { german: 'Mädchen', hindi: 'लड़की', uchar: 'मेड-शेन', syllables: '2' }
    ],
    quiz: { question: '"Ä" का साउंड क्या है?', options: ['आ', 'ऐ', 'ई'], correct: 1 }
  },
  {
    letter: 'Ö', pronunciation: 'O-Umlaut', hindiUchar: 'औ (कोमल)', mouthPosition: 'होंठों को गोल करें और "ए" बोलने की कोशिश करें।', commonMistake: 'इसे सादा "O" न बोलें।',
    words: [
      { german: 'Öl', hindi: 'तेल', uchar: 'ओल', syllables: '1' },
      { german: 'Österreich', hindi: 'ऑस्ट्रिया', uchar: 'ओस-टर-राइख़', syllables: '3' }
    ],
    quiz: { question: '"Ö" का साउंड क्या है?', options: ['ओ', 'औ', 'ऊ'], correct: 1 }
  },
  {
    letter: 'Ü', pronunciation: 'U-Umlaut', hindiUchar: 'यू (कोमल)', mouthPosition: 'होंठों को गोल करें और "ई" बोलने की कोशिश करें।', commonMistake: 'इसे सादा "U" न बोलें।',
    words: [
      { german: 'Über', hindi: 'ऊपर', uchar: 'यू-बर', syllables: '2' },
      { german: 'Übung', hindi: 'अभ्यास', uchar: 'यू-बुंग', syllables: '2' }
    ],
    quiz: { question: '"Ü" का साउंड क्या है?', options: ['ऊ', 'यू', 'इ'], correct: 1 }
  },
  {
    letter: 'ß', pronunciation: 'Eszett', hindiUchar: 'डबल एस', mouthPosition: 'दांतों के पीछे से तेज़ "स" बोलें।', commonMistake: 'इसे "B" न समझें।',
    words: [
      { german: 'Straße', hindi: 'सड़क', uchar: 'श्ट्रा-से', syllables: '2' },
      { german: 'Fußball', hindi: 'फुटबॉल', uchar: 'फ़ूस-बाल', syllables: '2' }
    ],
    quiz: { question: '"ß" का मतलब क्या है?', options: ['B', 'डबल S', 'डबल T'], correct: 1 }
  }
];

export const GRAMMAR_DATA: GrammarLesson[] = [
  // A1
  {
    id: 'g-a1-01', level: LanguageLevel.A1, title: 'Präsens (Present Tense)', hindiTitle: 'वर्तमान काल',
    hindiExplanation: 'जर्मन में वर्तमान काल में क्रिया सब्जेक्ट के साथ बदलती है।', structure: 'Subject + Verb + Object',
    examples: [
      { german: 'Ich lerne Deutsch.', hindi: 'मैं जर्मन सीखता हूँ।', pronunciation: 'इश लर्ने डॉयच।' },
      { german: 'Wir essen Brot.', hindi: 'हम ब्रेड खाते हैं।', pronunciation: 'वीर एस्सन ब्रोट।' }
    ]
  },
  {
    id: 'g-a1-02', level: LanguageLevel.A1, title: 'Modalverben (können)', hindiTitle: 'मोडल वर्ब्स (सकना)',
    hindiExplanation: 'क्षमता या संभावना बताने के लिए "können" का प्रयोग होता है।', structure: 'Subject + können + ... + Verb (Infinitiv)',
    examples: [
      { german: 'Ich kann Deutsch sprechen.', hindi: 'मैं जर्मन बोल सकता हूँ।', pronunciation: 'इश कान डॉयच श्प्रेखन।' },
      { german: 'Wir können schwimmen.', hindi: 'हम तैर सकते हैं।', pronunciation: 'वीर क्युन्नन श्विमन।' }
    ]
  },
  {
    id: 'g-a1-03', level: LanguageLevel.A1, title: 'Bestimmte Artikel (The)', hindiTitle: 'निश्चित आर्टिकल',
    hindiExplanation: 'जर्मन में तीन जेंडर होते हैं: Masculine (der), Feminine (die), Neuter (das)।', structure: 'der / die / das + Noun',
    examples: [
      { german: 'Der Apfel ist rot.', hindi: 'सेब लाल है।', pronunciation: 'डेर आप्फ़ेल इस्ट रोट।' },
      { german: 'Das Haus ist groß.', hindi: 'घर बड़ा है।', pronunciation: 'डास हाउज़ इस्ट ग्रोस।' }
    ]
  },
  {
    id: 'g-a1-04', level: LanguageLevel.A1, title: 'Negation (nicht / kein)', hindiTitle: 'नकार (नहीं)',
    hindiExplanation: '"kein" का प्रयोग संज्ञा (Noun) को नकारने के लिए और "nicht" का प्रयोग क्रिया या विशेषण के लिए होता है।', structure: 'kein + Noun / Verb + nicht',
    examples: [
      { german: 'Das ist kein Apfel.', hindi: 'यह सेब नहीं है।', pronunciation: 'डास इस्ट काइन आप्फ़ेल।' },
      { german: 'Ich lerne nicht.', hindi: 'मैं नहीं पढ़ रहा हूँ।', pronunciation: 'इश लर्ने निश्ट।' }
    ]
  },
  {
    id: 'g-a1-05', level: LanguageLevel.A1, title: 'Possessivartikel (mein, dein)', hindiTitle: 'स्वामित्व वाले आर्टिकल',
    hindiExplanation: 'अपनी या किसी और की चीज़ बताने के लिए इनका प्रयोग होता है।', structure: 'Possessiv + Noun',
    examples: [
      { german: 'Das ist mein बुक।', hindi: 'यह मेरी किताब है।', pronunciation: 'डास इस्ट माइन बुख़।' },
      { german: 'Wie heißt dein Vater?', hindi: 'तुम्हारे पिता का नाम क्या है?', pronunciation: 'वी हाइस्ट डाइन फ़ाटर?' }
    ]
  },
  {
    id: 'g-a1-06', level: LanguageLevel.A1, title: 'Imperativ', hindiTitle: 'आदेशात्मक वाक्य',
    hindiExplanation: 'आदेश या अनुरोध देने के लिए क्रिया का रूप बदल जाता है।', structure: 'Verb (stamm) + !',
    examples: [
      { german: 'Komm hierher!', hindi: 'यहाँ आओ!', pronunciation: 'कोम हियर-हेर!' },
      { german: 'Lernen Sie Deutsch!', hindi: 'जर्मन सीखिए!', pronunciation: 'लर्नेन ज़ी डॉयच!' }
    ]
  },
  {
    id: 'g-a1-07', level: LanguageLevel.A1, title: 'Trennbare Verben (Separable Verbs)', hindiTitle: 'अलग होने वाली क्रियाएं',
    hindiExplanation: 'कुछ क्रियाओं के उपसर्ग (Prefix) वाक्य के अंत में चले जाते हैं।', structure: 'Prefix + Verb -> Verb ... Prefix',
    examples: [
      { german: 'Ich kaufe im Supermarkt ein.', hindi: 'मैं सुपरमार्केट में खरीदारी करता हूँ।', pronunciation: 'इश काउफ़े इम सुपर-मार्केट आाइन।' },
      { german: 'Wann fängt der Kurs an?', hindi: 'कोर्स कब शुरू होता है?', pronunciation: 'वान फेंग्ट डेर कुर्स आन?' }
    ]
  },
  {
    id: 'g-a1-08', level: LanguageLevel.A1, title: 'W-Fragen (W-Questions)', hindiTitle: 'W-प्रश्न',
    hindiExplanation: 'जर्मन में प्रश्न पूछने के लिए W से शुरू होने वाले शब्दों का प्रयोग होता है।', structure: 'W-Wort + Verb + Subject + ...?',
    examples: [
      { german: 'Wer bist du?', hindi: 'तुम कौन हो?', pronunciation: 'वेर बिस्ट डू?' },
      { german: 'Was machst du?', hindi: 'तुम क्या कर रहे हो?', pronunciation: 'वास माख़्ट डू?' }
    ]
  },
  {
    id: 'g-a1-09', level: LanguageLevel.A1, title: 'Ja/Nein Fragen', hindiTitle: 'हाँ/नहीं वाले प्रश्न',
    hindiExplanation: 'इन सवालों का जवाब हाँ या नहीं में दिया जाता है, इसमें क्रिया पहले आती है।', structure: 'Verb + Subject + ...?',
    examples: [
      { german: 'Kommst du aus Indien?', hindi: 'क्या तुम भारत से हो?', pronunciation: 'कोम्म्ट डू आउस इन्डियन?' },
      { german: 'Lernst du Deutsch?', hindi: 'क्या तुम जर्मन सीख रहे हो?', pronunciation: 'लर्नस्ट डू डॉयच?' }
    ]
  },
  {
    id: 'g-a1-10', level: LanguageLevel.A1, title: 'Der Akkusativ (Direct Object)', hindiTitle: 'अक्कुसैटिव (कर्म कारक)',
    hindiExplanation: 'जब क्रिया का सीधा प्रभाव किसी वस्तु या व्यक्ति पर पड़ता है, तो Masculine "der" बदलकर "den" हो जाता है।', structure: 'Subject + Verb + Akkusativ-Objekt',
    examples: [
      { german: 'Ich habe einen Hund.', hindi: 'मेरे पास एक कुत्ता है।', pronunciation: 'इश हाबे आाइनन हुन्ट।' },
      { german: 'Er sieht den Film.', hindi: 'वह फिल्म देख रहा है।', pronunciation: 'एर ज़ीत डेन फ़िल्म।' }
    ]
  },
  {
    id: 'g-a1-11', level: LanguageLevel.A1, title: 'Personalpronomen im Akkusativ', hindiTitle: 'अक्कुसैटिव में सर्वनाम',
    hindiExplanation: 'जब सर्वनाम कर्म (Object) की जगह इस्तेमाल होता है।', structure: 'mich, dich, ihn, sie, es, uns, euch, sie, Sie',
    examples: [
      { german: 'Ich liebe dich.', hindi: 'मैं तुमसे प्यार करता हूँ।', pronunciation: 'इश लीबे डिश।' },
      { german: 'Kannst du mich hören?', hindi: 'क्या तुम मुझे सुन सकते हो?', pronunciation: 'कान्स्ट डू मिश हुरन?' }
    ]
  },
  {
    id: 'g-a1-12', level: LanguageLevel.A1, title: 'Die Zahlen 1-100', hindiTitle: 'गिनती 1-100',
    hindiExplanation: 'जर्मन में 21 के बाद संख्याएं "इकाई und दहाई" के रूप में बोली जाती हैं।', structure: 'Eins, zwei, drei ... einundzwanzig ...',
    examples: [
      { german: 'Ich bin zwanzig Jahre alt.', hindi: 'मैं बीस साल का हूँ।', pronunciation: 'इश बिन त्स्वॉन्त्सिग यारे आल्ट।' },
      { german: 'Das kostet fünfzig Euro.', hindi: 'इसकी कीमत पचास यूरो है।', pronunciation: 'डास कोस्टेट फ़्युन्फ़्त्सिग ऑयरो।' }
    ]
  },
  {
    id: 'g-a1-13', level: LanguageLevel.A1, title: 'Wochentage und Monate', hindiTitle: 'दिन और महीने',
    hindiExplanation: 'समय बताने के लिए इनका प्रयोग होता है। सभी दिन "der" (Masculine) होते हैं।', structure: 'Montag, Dienstag ... Januar, Februar ...',
    examples: [
      { german: 'Heute ist Montag.', hindi: 'आज सोमवार है।', pronunciation: 'हॉइ-टे इस्ट मोन-टाग।' },
      { german: 'Mein Geburtstag ist im Juli.', hindi: 'मेरा जन्मदिन जुलाई में है।', pronunciation: 'माइन गे-बुर्ट्स-टाग इस्ट इम यूली।' }
    ]
  },
  {
    id: 'g-a1-14', level: LanguageLevel.A1, title: 'Präpositionen: in, aus, nach', hindiTitle: 'प्रीपोजिशन: में, से, की ओर',
    hindiExplanation: 'जगह या दिशा बताने के लिए इनका प्रयोग होता है।', structure: 'aus + Herkunft / nach + Stadt/Land / in + Ort',
    examples: [
      { german: 'Ich komme aus Mumbai.', hindi: 'मैं मुंबई से हूँ।', pronunciation: 'इश कोम्मे आउस मुंबई।' },
      { german: 'Ich fliege nach Berlin.', hindi: 'मैं बर्लिन जा रहा हूँ।', pronunciation: 'इश फ़्लीगे नाख़ बर्लिन।' }
    ]
  },
  {
    id: 'g-a1-15', level: LanguageLevel.A1, title: 'Uhrzeit (Time)', hindiTitle: 'समय बताना',
    hindiExplanation: 'समय पूछने और बताने के दो तरीके हैं: फॉर्मल और इनफॉर्मल।', structure: 'Wie spät ist es? / Es ist ... Uhr',
    examples: [
      { german: 'Es ist acht Uhr.', hindi: 'आठ बजे हैं।', pronunciation: 'एस इस्ट आाख़्ट ऊर।' },
      { german: 'Es ist halb neun.', hindi: 'साढ़े आठ बजे हैं।', pronunciation: 'एस इस्ट हाल्ब नॉइन।' }
    ]
  },
  {
    id: 'g-a1-16', level: LanguageLevel.A1, title: 'Verbindung mit "und" und "aber"', hindiTitle: 'वाक्यों को जोड़ना',
    hindiExplanation: '"und" (और) और "aber" (लेकिन) का प्रयोग वाक्यों को जोड़ने के लिए होता है।', structure: 'Satz 1 + und/aber + Satz 2',
    examples: [
      { german: 'Ich lerne Deutsch und ich mag es.', hindi: 'मैं जर्मन सीखता हूँ और मुझे यह पसंद है।', pronunciation: 'इश लर्ने डॉयच उन्ड इश माग एस।' },
      { german: 'Ich bin müde, aber ich lerne.', hindi: 'मैं थका हुआ हूँ, लेकिन मैं पढ़ रहा हूँ।', pronunciation: 'इश बिन म्यू-डे, आबर इश लर्ने।' }
    ]
  },
  // A2
  {
    id: 'g-a2-01', level: LanguageLevel.A2, title: 'Das Perfekt (Past Tense)', hindiTitle: 'पूर्ण भूतकाल',
    hindiExplanation: 'बीते हुए समय की बात करने के लिए "haben/sein" के साथ क्रिया का तीसरा रूप (Partizip II) इस्तेमाल होता है।', structure: 'Haben/Sein + Partizip II',
    examples: [
      { german: 'Ich habe gestern gearbeitet.', hindi: 'मैंने कल काम किया था।', pronunciation: 'इश हाबे येस्टरन गे-आर्बाइटेट।' },
      { german: 'Wir sind nach Berlin gefahren.', hindi: 'हम बर्लिन गए थे।', pronunciation: 'वीर ज़िन्ड नाख़ बर्लिन गे-फ़ारन।' }
    ]
  },
  {
    id: 'g-a2-02', level: LanguageLevel.A2, title: 'Adjektivendungen (Adjective Endings)', hindiTitle: 'विशेषण के अंत',
    hindiExplanation: 'जर्मन में विशेषण का अंत आर्टिकल और जेंडर के अनुसार बदलता है।', structure: 'Article + Adjective + Ending + Noun',
    examples: [
      { german: 'Der gute Mann hilft mir.', hindi: 'अच्छा आदमी मेरी मदद करता है।', pronunciation: 'डेर गुटे मान हिल्फ़्ट मियर।' },
      { german: 'Ich kaufe einen roten Apfel.', hindi: 'मैं एक लाल सेब खरीदता हूँ।', pronunciation: 'इश काउफ़े आाइनन रोटन आप्फ़ेल।' }
    ]
  },
  {
    id: 'g-a2-03', level: LanguageLevel.A2, title: 'Wechselpräpositionen', hindiTitle: 'बदलने वाले प्रीपोजिशन',
    hindiExplanation: 'ये प्रीपोजिशन स्थिति (Dative) या दिशा (Accusative) के अनुसार केस बदलते हैं।', structure: 'Präposition + Dativ (Location) / Akkusativ (Motion)',
    examples: [
      { german: 'Das Buch liegt auf dem Tisch.', hindi: 'किताब मेज़ पर रखी है।', pronunciation: 'डास बुख़ लीग्त आउफ़ डेम टिश।' },
      { german: 'Ich lege das Buch auf den Tisch.', hindi: 'मैं किताब मेज़ पर रखता हूँ।', pronunciation: 'इश लेगे डास बुख़ आउफ़ डेन टिश।' }
    ]
  },
  {
    id: 'g-a2-04', level: LanguageLevel.A2, title: 'Komparativ und Superlativ', hindiTitle: 'तुलना (Comparison)',
    hindiExplanation: 'चीजों की तुलना करने के लिए -er (Komparativ) और am ...-sten (Superlativ) का प्रयोग होता है।', structure: 'Adjektiv + -er / am + Adjektiv + -sten',
    examples: [
      { german: 'Der Apfel ist süßer als die Zitrone.', hindi: 'सेब नींबू से मीठा है।', pronunciation: 'डेर आप्फ़ेल इस्ट ज़्यूस-र आल्स डी त्सिट्रो-ने।' },
      { german: 'Dieses Auto ist am schnellsten.', hindi: 'यह कार सबसे तेज़ है।', pronunciation: 'डी-ज़स आउतो इस्ट आम श्नेल-श्टन।' }
    ]
  },
  {
    id: 'g-a2-05', level: LanguageLevel.A2, title: 'Reflexive Verben', hindiTitle: 'निजवाचक क्रियाएं',
    hindiExplanation: 'जब क्रिया का प्रभाव कर्ता (Subject) पर ही पड़ता है।', structure: 'Subject + Verb + Reflexivpronomen',
    examples: [
      { german: 'Ich wasche mich.', hindi: 'मैं खुद को धोता हूँ।', pronunciation: 'इश वाशे मिश।' },
      { german: 'Wir freuen uns.', hindi: 'हम खुश हैं।', pronunciation: 'वीर फ्रॉइ-अन उन्स।' }
    ]
  },
  {
    id: 'g-a2-06', level: LanguageLevel.A2, title: 'Nebensätze mit "weil" und "dass"', hindiTitle: 'वाक्य जोड़ना',
    hindiExplanation: 'कारण बताने के लिए "weil" और बात पूरी करने के लिए "dass" का प्रयोग होता है।', structure: '... weil/dass + Subject + ... + Verb',
    examples: [
      { german: 'Ich lerne, weil es Spaß macht.', hindi: 'मैं पढ़ता हूँ क्योंकि इसमें मज़ा आता है।', pronunciation: 'इश लर्ने, वाइल एस श्पास माख़्ट।' },
      { german: 'Ich weiß, dass du kommst.', hindi: 'मुझे पता है कि तुम आ रहे हो।', pronunciation: 'इश वाइज़, डास डू कोम्म्ट।' }
    ]
  },
  {
    id: 'g-a2-07', level: LanguageLevel.A2, title: 'Präteritum (Simple Past)', hindiTitle: 'सामान्य भूतकाल',
    hindiExplanation: 'लिखने और फॉर्मल भाषा में "haben" और "sein" का भूतकाल रूप इस्तेमाल होता है।', structure: 'hatte / war',
    examples: [
      { german: 'Ich hatte ein Auto.', hindi: 'मेरे पास एक कार थी।', pronunciation: 'इश हाटे आाइन आउतो।' },
      { german: 'Wir waren in Berlin.', hindi: 'हम बर्लिन में थे।', pronunciation: 'वीर वारन इन बर्लिन।' }
    ]
  },
  {
    id: 'g-a2-08', level: LanguageLevel.A2, title: 'Nebensätze mit "wenn"', hindiTitle: 'अगर/जब वाले वाक्य',
    hindiExplanation: 'शर्त या समय बताने के लिए "wenn" का प्रयोग होता है, इसमें क्रिया अंत में आती है।', structure: 'Wenn + Subject + ... + Verb',
    examples: [
      { german: 'Wenn ich Zeit habe, komme ich.', hindi: 'अगर मेरे पास समय होगा, तो मैं आऊंगा।', pronunciation: 'वेन इश त्साइट हाबे, कोम्मे इश।' },
      { german: 'Ich bin froh, wenn du da bist.', hindi: 'मुझे खुशी होती है जब तुम यहाँ होते हो।', pronunciation: 'इश बिन फ्रो, वेन डू डा बिस्ट।' }
    ]
  },
  {
    id: 'g-a2-09', level: LanguageLevel.A2, title: 'Verben mit Präpositionen', hindiTitle: 'प्रीपोजिशन के साथ क्रियाएं',
    hindiExplanation: 'जर्मन में कई क्रियाओं के साथ निश्चित प्रीपोजिशन का प्रयोग होता है।', structure: 'Verb + Präposition + Case',
    examples: [
      { german: 'Ich warte auf den Bus.', hindi: 'मैं बस का इंतज़ार कर रहा हूँ।', pronunciation: 'इश वार-टे आउफ़ डेन बुस।' },
      { german: 'Wir sprechen über den Film.', hindi: 'हम फिल्म के बारे में बात कर रहे हैं।', pronunciation: 'वीर श्प्रेखन यूबर डेन फ़िल्म।' }
    ]
  },
  {
    id: 'g-a2-10', level: LanguageLevel.A2, title: 'Indirekte Fragesätze', hindiTitle: 'अप्रत्यक्ष प्रश्न',
    hindiExplanation: 'विनम्रता से सवाल पूछने के लिए वाक्य के बीच में प्रश्नवाचक शब्दों का प्रयोग।', structure: 'Wissen Sie, wo/wie ... + Verb (Ende)',
    examples: [
      { german: 'Weißt du, wo der Bahnhof ist?', hindi: 'क्या तुम्हें पता है कि रेलवे स्टेशन कहाँ है?', pronunciation: 'वाइस्ट डू, वो डेर बान-होफ़ इस्ट?' },
      { german: 'Ich frage mich, wie das geht.', hindi: 'मैं सोच रहा हूँ कि यह कैसे होता है।', pronunciation: 'इश फ़्रागे मिश, वी डास गेट।' }
    ]
  },
  {
    id: 'g-a2-11', level: LanguageLevel.A2, title: 'Relativsätze (Nominativ/Akkusativ)', hindiTitle: 'सम्बन्धवाचक वाक्य',
    hindiExplanation: 'किसी चीज़ के बारे में जानकारी देने के लिए जो वाक्यों को जोड़ता है।', structure: 'Noun + , + Relativpronomen + ...',
    examples: [
      { german: 'Das ist der Film, den ich mag.', hindi: 'यह वही फिल्म है जो मुझे पसंद है।', pronunciation: 'डास इस्ट डेर फ़िल्म, डेन इश माग।' },
      { german: 'Dort ist der Mann, der mir geholfen hat.', hindi: 'वहाँ वह आदमी है जिसने मेरी मदद की थी।', pronunciation: 'डोर्ट इस्ट डेर मान, डेर मियर गे-होलफ़न हाट।' }
    ]
  },
  {
    id: 'g-a2-12', level: LanguageLevel.A2, title: 'Genitiv (Possession)', hindiTitle: 'संबंध कारक',
    hindiExplanation: 'मालिकाना हक या संबंध बताने के लिए, "des" (Masculine/Neuter) और "der" (Feminine/Plural) का प्रयोग।', structure: 'Noun + Noun (Genitiv)',
    examples: [
      { german: 'Das Auto des Vaters.', hindi: 'पिता की कार।', pronunciation: 'डास आउतो डेस फ़ाटर्स।' },
      { german: 'Die Tasche der Frau.', hindi: 'महिला का बैग।', pronunciation: 'डी टाशे डेर फ़्राउ।' }
    ]
  },
  {
    id: 'g-a2-13', level: LanguageLevel.A2, title: 'Präteritum von Modalverben', hindiTitle: 'मोडल वर्ब्स का भूतकाल',
    hindiExplanation: 'इच्छा या क्षमता को बीते समय में बताने के लिए।', structure: 'konnte, wollte, musste, durfte, sollte',
    examples: [
      { german: 'Ich konnte nicht kommen.', hindi: 'मैं नहीं आ सका।', pronunciation: 'इश कोन्टे निश्ट कोमन।' },
      { german: 'Er wollte schlafen.', hindi: 'वह सोना चाहता था।', pronunciation: 'एर वोल्टे श्लाफ़न।' }
    ]
  },
  {
    id: 'g-a2-14', level: LanguageLevel.A2, title: 'Dativ-Präpositionen', hindiTitle: 'डाटिव प्रीपोजिशन',
    hindiExplanation: 'इन प्रीपोजिशन के बाद हमेशा डाटिव केस का प्रयोग होता है (aus, bei, mit, nach, seit, von, zu).', structure: 'aus, bei, mit, nach, seit, von, zu + Dativ',
    examples: [
      { german: 'Ich fahre mit dem Auto.', hindi: 'मैं कार से जा रहा हूँ।', pronunciation: 'इश फ़ारे मिट डेम आउतो।' },
      { german: 'Ich komme von der Arbeit.', hindi: 'मैं काम से आ रहा हूँ।', pronunciation: 'इश कोम्मे फ़ोन डेर आर्बाइट।' }
    ]
  },
  {
    id: 'g-a2-15', level: LanguageLevel.A2, title: 'Konjunktionen: deshalb, trotzdem', hindiTitle: 'संयोजक: इसलिए, फिर भी',
    hindiExplanation: 'कारण और परिणाम बताने के लिए, इसमें क्रिया दूसरे स्थान पर रहती है।', structure: 'Satz 1. Deshalb/Trotzdem + Verb + Subject',
    examples: [
      { german: 'Es regnet, deshalb bleibe ich zu Hause.', hindi: 'बारिश हो रही है, इसलिए मैं घर पर रहता हूँ।', pronunciation: 'एस रेग्नेट, देस-हाल्ब श्लाइबे इश त्सू हाउज़े।' },
      { german: 'Ich bin müde, trotzdem lerne ich.', hindi: 'मैं थका हुआ हूँ, फिर भी मैं पढ़ रहा हूँ।', pronunciation: 'इश बिन म्यू-डे, ट्रोट्ज़-डेम लर्ने इश।' }
    ]
  },
  {
    id: 'g-a2-16', level: LanguageLevel.A2, title: 'Infinitivsätze mit "um ... zu"', hindiTitle: 'उद्देश्य बताने वाले वाक्य',
    hindiExplanation: 'किसी काम का मकसद बताने के लिए "um ... zu" का प्रयोग।', structure: 'um ... zu + Verb (Infinitiv)',
    examples: [
      { german: 'Ich lerne Deutsch, um in Deutschland zu arbeiten.', hindi: 'मैं जर्मन सीख रहा हूँ ताकि जर्मनी में काम कर सकूँ।', pronunciation: 'इश लर्ने डॉयच, उम इन डॉयच-लैंड त्सू आर्बाइटन।' },
      { german: 'Er braucht Geld, um ein Auto zu kaufen.', hindi: 'उसे कार खरीदने के लिए पैसे चाहिए।', pronunciation: 'एर ब्राउख़्ट गेल्ड, उम आाइन आउतो त्सू काउफ़न।' }
    ]
  },
  // B1
  {
    id: 'g-b1-01', level: LanguageLevel.B1, title: 'Das Passiv (Passive Voice)', hindiTitle: 'कर्मवाच्य',
    hindiExplanation: 'जब काम करने वाले से ज़्यादा काम (Action) महत्वपूर्ण हो।', structure: 'Werden + Partizip II',
    examples: [
      { german: 'Das Auto wird repariert.', hindi: 'कार की मरम्मत की जा रही है।', pronunciation: 'डास आउतो विर्ड रे-पा-रीर्ट।' },
      { german: 'Das Haus wurde gebaut.', hindi: 'घर बनाया गया था।', pronunciation: 'डास हाउज़ वुर्डे गे-बाउट।' }
    ]
  },
  {
    id: 'g-b1-02', level: LanguageLevel.B1, title: 'Konjunktiv II (Would/Could)', hindiTitle: 'इच्छावाचक काल',
    hindiExplanation: 'सपनों, इच्छाओं या विनम्र अनुरोध के लिए प्रयोग किया जाता है।', structure: 'würden / könnten + Verb (Infinitiv)',
    examples: [
      { german: 'Ich würde gerne nach Deutschland reisen.', hindi: 'मैं जर्मनी यात्रा करना चाहूँगा।', pronunciation: 'इश वुर्डे गेर्ने नाख़ डॉयच-लैंड राइज़न।' },
      { german: 'Könnten Sie mir helfen?', hindi: 'क्या आप मेरी मदद कर सकते हैं?', pronunciation: 'क्युन्न-टन ज़ी मियर हेलफ़न?' }
    ]
  },
  {
    id: 'g-b1-03', level: LanguageLevel.B1, title: 'Relativsätze (Relative Clauses)', hindiTitle: 'सम्बन्धवाचक वाक्य',
    hindiExplanation: 'किसी संज्ञा (Noun) के बारे में अधिक जानकारी देने के लिए।', structure: 'Noun + , + Relativpronomen + ... + Verb',
    examples: [
      { german: 'Das ist der Mann, den ich kenne.', hindi: 'यह वही आदमी है जिसे मैं जानता हूँ।', pronunciation: 'डास इस्ट डेर मान, डेन इश केन्ने।' },
      { german: 'Die Frau, die dort wohnt, ist nett.', hindi: 'वो महिला, जो वहाँ रहती है, अच्छी है।', pronunciation: 'डी फ़्राउ, डी डोर्ट वोन्ट, इस्ट नेट।' }
    ]
  },
  {
    id: 'g-b1-04', level: LanguageLevel.B1, title: 'Infinitiv mit "zu"', hindiTitle: 'क्रिया के साथ "zu"',
    hindiExplanation: 'जब एक क्रिया दूसरी क्रिया पर निर्भर करती है।', structure: '... zu + Verb (Infinitiv)',
    examples: [
      { german: 'Es ist wichtig, Sport zu treiben.', hindi: 'खेलना महत्वपूर्ण है।', pronunciation: 'एस इस्ट विश्टिश, श्पोर्ट त्सू ट्राय-बन।' },
      { german: 'Ich habe vergessen, dich anzurufen.', hindi: 'मैं तुम्हें फोन करना भूल गया।', pronunciation: 'इश हाबे फ़ेर-गेसन, डिश आन-त्सू-रु-फ़न।' }
    ]
  },
  {
    id: 'g-b1-05', level: LanguageLevel.B1, title: 'Futur I', hindiTitle: 'भविष्य काल',
    hindiExplanation: 'भविष्य की योजनाओं या अनुमानों के लिए।', structure: 'werden + Verb (Infinitiv)',
    examples: [
      { german: 'Ich werde morgen kommen.', hindi: 'मैं कल आऊंगा।', pronunciation: 'इश वेर्डे मोर-गन को-मन।' },
      { german: 'Es wird regnen.', hindi: 'बारिश होगी।', pronunciation: 'एस विर्ड रेग्-नन।' }
    ]
  },
  {
    id: 'g-b1-06', level: LanguageLevel.B1, title: 'Indirekte Fragen', hindiTitle: 'अप्रत्यक्ष प्रश्न',
    hindiExplanation: 'विनम्रता से सवाल पूछने के लिए "ob" या "W-Fragen" का प्रयोग।', structure: 'Wissen Sie, ob/wie ... + Verb',
    examples: [
      { german: 'Können Sie mir sagen, wie spät es ist?', hindi: 'क्या आप मुझे बता सकते हैं कि कितने बजे हैं?', pronunciation: 'क्युन्नन ज़ी मियर ज़ागन, वी श्पेट एस इस्ट?' },
      { german: 'Ich weiß nicht, ob er kommt.', hindi: 'मुझे नहीं पता कि वह आएगा या नहीं।', pronunciation: 'इश वाइज़ निश्ट, ऑब एर कोम्म्ट।' }
    ]
  },
  {
    id: 'g-b1-07', level: LanguageLevel.B1, title: 'Plusquamperfekt (Past Perfect)', hindiTitle: 'पूर्ण भूतकाल से पहले का काल',
    hindiExplanation: 'अतीत में किसी एक घटना से पहले हुई दूसरी घटना बताने के लिए (had done)।', structure: 'hatte/war + Partizip II',
    examples: [
      { german: 'Ich hatte schon gegessen, als er kam.', hindi: 'उसके आने से पहले मैं खाना खा चुका था।', pronunciation: 'इश हाटे शोन गे-एस्सन, आल्स एर काम।' },
      { german: 'Wir waren schon weggegangen.', hindi: 'हम पहले ही जा चुके थे।', pronunciation: 'वीर वारन शोन वेक-गे-गांगन।' }
    ]
  },
  {
    id: 'g-b1-08', level: LanguageLevel.B1, title: 'Futur II', hindiTitle: 'पूर्ण भविष्य काल',
    hindiExplanation: 'भविष्य में किसी समय तक काम पूरा होने का अनुमान (will have done)।', structure: 'werden + Partizip II + haben/sein',
    examples: [
      { german: 'Ich werde es bis morgen gemacht haben.', hindi: 'मैं कल तक यह कर चुका हूँगा।', pronunciation: 'इश वेर्डे एस बिस मोर-गन गे-माख़्ट हाबन।' },
      { german: 'Er wird wohl angekommen sein.', hindi: 'वह शायद पहुँच गया होगा।', pronunciation: 'एर विर्ड वोह्ल आन-गे-कोमन ज़ाइन।' }
    ]
  },
  {
    id: 'g-b1-09', level: LanguageLevel.B1, title: 'Konjunktiv I (Indirect Speech)', hindiTitle: 'अप्रत्यक्ष कथन',
    hindiExplanation: 'समाचारों या फॉर्मल रिपोर्टिंग में किसी और की बात को बताने के लिए।', structure: 'Verb (Konjunktiv I)',
    examples: [
      { german: 'Er sagte, er sei krank.', hindi: 'उसने कहा कि वह बीमार है।', pronunciation: 'एर ज़ाग्टे, एर ज़ाई क्रान्क।' },
      { german: 'Sie fragten, ob wir kommen.', hindi: 'उन्होंने पूछा कि क्या हम आ रहे हैं।', pronunciation: 'ज़ी फ्राग्टन, ऑब वीर कोमन।' }
    ]
  },
  {
    id: 'g-b1-10', level: LanguageLevel.B1, title: 'Partizipialattribute', hindiTitle: 'कृदंत विशेषण',
    hindiExplanation: 'क्रिया के रूपों (Partizip I और II) का विशेषण की तरह प्रयोग।', structure: 'Partizip + Endung + Noun',
    examples: [
      { german: 'Das kochende Wasser.', hindi: 'खोलता हुआ पानी।', pronunciation: 'डास कोख़न-डे वासर।' },
      { german: 'Die gestohlene Tasche.', hindi: 'चोरी हुआ बैग।', pronunciation: 'डी गे-श्टो-लने टाशे।' }
    ]
  },
  {
    id: 'g-b1-11', level: LanguageLevel.B1, title: 'Präpositionen mit Genitiv', hindiTitle: 'जेनिटिव प्रीपोजिशन',
    hindiExplanation: 'इन प्रीपोजिशन के बाद हमेशा जेनिटिव केस का प्रयोग होता है (wegen, während, trotz, statt).', structure: 'wegen, während, trotz, statt + Genitiv',
    examples: [
      { german: 'Wegen des Regens bleibe ich hier.', hindi: 'बारिश की वजह से मैं यहाँ रुकता हूँ।', pronunciation: 'वेगन डेस रेगन्स श्लाइबे इश हियर।' },
      { german: 'Trotz der Kälte geht er spazieren.', hindi: 'ठंड के बावजूद वह टहलने जाता है।', pronunciation: 'ट्रोट्ज़ डेर केल्टे गेट एर श्पा-त्सी-रन।' }
    ]
  },
  {
    id: 'g-b1-12', level: LanguageLevel.B1, title: 'Zweiteilige Konnektoren', hindiTitle: 'दो हिस्सों वाले संयोजक',
    hindiExplanation: 'दो वाक्यों या शब्दों को जोड़ने के लिए जोड़ों में इस्तेमाल होते हैं (entweder ... oder, nicht nur ... sondern auch).', structure: 'entweder ... oder / nicht nur ... sondern auch',
    examples: [
      { german: 'Ich spreche nicht nur Deutsch, sondern auch Englisch.', hindi: 'मैं न केवल जर्मन बोलता हूँ, बल्कि अंग्रेजी भी।', pronunciation: 'इश श्प्रेख़े निश्ट नूर डॉयच, ज़ोन-डेर्न आउख़ एन्ग्लिश।' },
      { german: 'Entweder wir gehen ins Kino oder wir bleiben zu Hause.', hindi: 'या तो हम सिनेमा जाएंगे या घर पर रहेंगे।', pronunciation: 'एन्ट-वेडर वीर गेहन इन्स कीनो ओडर वीर ब्लाइबन त्सू हाउज़े।' }
    ]
  },
  {
    id: 'g-b1-13', level: LanguageLevel.B1, title: 'Passiv mit Modalverben', hindiTitle: 'मोडल वर्ब्स के साथ पैसिव',
    hindiExplanation: 'जब पैसिव वाक्यों में क्षमता या अनिवार्यता बतानी हो।', structure: 'Modalverb + Partizip II + werden',
    examples: [
      { german: 'Die Hausaufgaben müssen gemacht werden.', hindi: 'होमवर्क किया जाना चाहिए।', pronunciation: 'डी हाउस-आउफ़-गाबन म्यूसन गे-माख़्ट वेर्डन।' },
      { german: 'Das Auto kann repariert werden.', hindi: 'कार की मरम्मत की जा सकती है।', pronunciation: 'डास आउतो कान रे-पा-रीर्ट वेर्डन।' }
    ]
  },
  {
    id: 'g-b1-14', level: LanguageLevel.B1, title: 'Nominalisierung', hindiTitle: 'संज्ञा बनाना',
    hindiExplanation: 'क्रिया या विशेषण से संज्ञा बनाना।', structure: 'Verb/Adjektiv -> Noun',
    examples: [
      { german: 'Das Lesen macht Spaß.', hindi: 'पढ़ना मज़ेदार है।', pronunciation: 'डास लेज़न माख़्ट श्पास।' },
      { german: 'Die Freiheit ist wichtig.', hindi: 'आज़ादी ज़रूरी है।', pronunciation: 'डी फ़्राई-हाइट इस्ट विश्टिश।' }
    ]
  },
  {
    id: 'g-b1-15', level: LanguageLevel.B1, title: 'Adjektivdeklination (ohne Artikel)', hindiTitle: 'बिना आर्टिकल के विशेषण',
    hindiExplanation: 'जब संज्ञा से पहले कोई आर्टिकल नहीं होता, तब विशेषण आर्टिकल का काम करता है।', structure: 'Adjektiv + Case Ending + Noun',
    examples: [
      { german: 'Kalter Kaffee schmeckt nicht.', hindi: 'ठंडी कॉफी अच्छी नहीं लगती।', pronunciation: 'काल्टर काफ़े श्मेक्ट निश्ट।' },
      { german: 'Gutes Essen ist wichtig.', hindi: 'अच्छा खाना ज़रूरी है।', pronunciation: 'गु-टस एस्सन इस्ट विश्टिश।' }
    ]
  },
  {
    id: 'g-b1-16', level: LanguageLevel.B1, title: 'Zustandspassiv', hindiTitle: 'अवस्था पैसिव',
    hindiExplanation: 'किसी क्रिया के होने के बाद की स्थिति बताने के लिए।', structure: 'sein + Partizip II',
    examples: [
      { german: 'Das Fenster ist geöffnet.', hindi: 'खिड़की खुली हुई है।', pronunciation: 'डास फेन्स्टर इस्ट गे-ओफ़्नेट।' },
      { german: 'Die Arbeit ist getan.', hindi: 'काम हो गया है।', pronunciation: 'डी आर्बाइट इस्ट गे-तान।' }
    ]
  }
];

export const VOCAB_DATA: VocabularyItem[] = [
  // A1
  { id: 'v-a1-01', level: LanguageLevel.A1, topic: 'Daily Life', word: 'Der Tisch', meaning: 'मेज़', pronunciation: 'डेर टिश', example: { german: 'Der Tisch ist groß.', hindi: 'मेज़ बड़ी है।', pronunciation: 'डेर टिश इस्ट ग्रोस।' } },
  { id: 'v-a1-02', level: LanguageLevel.A1, topic: 'Family', word: 'Die Mutter', meaning: 'माँ', pronunciation: 'डी मुटर', example: { german: 'Meine Mutter ist lieb.', hindi: 'मेरी माँ प्यारी हैं।', pronunciation: 'माइने मुटर इस्ट लीब।' } },
  { id: 'v-a1-03', level: LanguageLevel.A1, topic: 'Family', word: 'Der Vater', meaning: 'पिता', pronunciation: 'डेर फ़ाटर', example: { german: 'Mein Vater arbeitet.', hindi: 'मेरे पिता काम करते हैं।', pronunciation: 'माइन फ़ाटर आर्बाइटेट।' } },
  { id: 'v-a1-04', level: LanguageLevel.A1, topic: 'Colors', word: 'Blau', meaning: 'नीला', pronunciation: 'ब्लाउ', example: { german: 'Der Himmel ist blau.', hindi: 'आसमान नीला है।', pronunciation: 'डेर हिम्मल इस्ट ब्लाउ।' } },
  { id: 'v-a1-05', level: LanguageLevel.A1, topic: 'Colors', word: 'Rot', meaning: 'लाल', pronunciation: 'रोट', example: { german: 'Die Rose ist rot.', hindi: 'गुलाब लाल है।', pronunciation: 'डी रोज़े इस्ट रोट।' } },
  { id: 'v-a1-06', level: LanguageLevel.A1, topic: 'Food', word: 'Das Brot', meaning: 'ब्रेड/रोटी', pronunciation: 'डास ब्रोट', example: { german: 'Ich esse Brot.', hindi: 'मैं ब्रेड खाता हूँ।', pronunciation: 'इश एस्से ब्रोट।' } },
  { id: 'v-a1-07', level: LanguageLevel.A1, topic: 'Food', word: 'Der Apfel', meaning: 'सेब', pronunciation: 'डेर आप्फ़ेल', example: { german: 'Der Apfel ist süß.', hindi: 'सेब मीठा है।', pronunciation: 'डेर आप्फ़ेल इस्ट ज़्यूस।' } },
  { id: 'v-a1-08', level: LanguageLevel.A1, topic: 'Numbers', word: 'Eins', meaning: 'एक', pronunciation: 'आाइन्स', example: { german: 'Ich habe eins.', hindi: 'मेरे पास एक है।', pronunciation: 'इश हाबे आाइन्स।' } },
  { id: 'v-a1-09', level: LanguageLevel.A1, topic: 'Time', word: 'Heute', meaning: 'आज', pronunciation: 'हॉइ-टे', example: { german: 'Heute ist Montag.', hindi: 'आज सोमवार है।', pronunciation: 'हॉइ-टे इस्ट मोन-टाग।' } },
  { id: 'v-a1-10', level: LanguageLevel.A1, topic: 'Greetings', word: 'Hallo', meaning: 'नमस्ते', pronunciation: 'हालो', example: { german: 'Hallo, wie geht es dir?', hindi: 'नमस्ते, तुम कैसे हो?', pronunciation: 'हालो, वी गेट एस डियर?' } },
  { id: 'v-a1-11', level: LanguageLevel.A1, topic: 'Greetings', word: 'Tschüss', meaning: 'अलविदा', pronunciation: 'च्यूज़', example: { german: 'Tschüss, bis morgen!', hindi: 'अलविदा, कल मिलते हैं!', pronunciation: 'च्यूज़, बिस मोर-गन!' } },
  { id: 'v-a1-12', level: LanguageLevel.A1, topic: 'Daily Life', word: 'Das Buch', meaning: 'किताब', pronunciation: 'डास बुख़', example: { german: 'Das Buch ist interessant.', hindi: 'किताब दिलचस्प है।', pronunciation: 'डास बुख़ इस्ट इन-टेरे-सान्ट।' } },
  { id: 'v-a1-13', level: LanguageLevel.A1, topic: 'Daily Life', word: 'Das Wasser', meaning: 'पानी', pronunciation: 'डास वासर', example: { german: 'Ich trinke Wasser.', hindi: 'मैं पानी पीता हूँ।', pronunciation: 'इश ट्रिन्के वासर।' } },
  { id: 'v-a1-14', level: LanguageLevel.A1, topic: 'Daily Life', word: 'Das Haus', meaning: 'घर', pronunciation: 'डास हाउज़', example: { german: 'Das Haus ist neu.', hindi: 'घर नया है।', pronunciation: 'डास हाउज़ इस्ट नॉइ।' } },
  { id: 'v-a1-15', level: LanguageLevel.A1, topic: 'Daily Life', word: 'Die Schule', meaning: 'स्कूल', pronunciation: 'डी शू-ले', example: { german: 'Ich gehe zur Schule.', hindi: 'मैं स्कूल जाता हूँ।', pronunciation: 'इश गे-हे त्सुर शू-ले।' } },
  { id: 'v-a1-16', level: LanguageLevel.A1, topic: 'Food', word: 'Das Gemüse', meaning: 'सब्जियां', pronunciation: 'डास गे-म्यू-ज़े', example: { german: 'Gemüse ist gesund.', hindi: 'सब्जियां सेहतमंद होती हैं।', pronunciation: 'गे-म्यू-ज़े इस्ट गे-ज़ुन्ड।' } },
  { id: 'v-a1-17', level: LanguageLevel.A1, topic: 'Body', word: 'Der Kopf', meaning: 'सिर', pronunciation: 'डेर कोप्फ़', example: { german: 'Mein Kopf tut weh.', hindi: 'मेरा सिर दर्द कर रहा है।', pronunciation: 'माइन कोप्फ़ टुट वे।' } },
  { id: 'v-a1-18', level: LanguageLevel.A1, topic: 'Clothes', word: 'Das Hemd', meaning: 'शर्ट', pronunciation: 'डास हेम्ड', example: { german: 'Das Hemd ist weiß.', hindi: 'शर्ट सफेद है।', pronunciation: 'डास हेम्ड इस्ट वाइस।' } },
  { id: 'v-a1-19', level: LanguageLevel.A1, topic: 'Home', word: 'Die Küche', meaning: 'रसोई', pronunciation: 'डी क्यू-शे', example: { german: 'Die Küche ist sauber.', hindi: 'रसोई साफ है।', pronunciation: 'डी क्यू-शे इस्ट ज़ाउ-बर।' } },
  { id: 'v-a1-20', level: LanguageLevel.A1, topic: 'Verbs', word: 'Lernen', meaning: 'सीखना', pronunciation: 'लेर-नन', example: { german: 'Ich lerne Deutsch.', hindi: 'मैं जर्मन सीख रहा हूँ।', pronunciation: 'इश लेर-ने डॉयच।' } },
  // A2
  { id: 'v-a2-01', level: LanguageLevel.A2, topic: 'Travel', word: 'Der Flughafen', meaning: 'हवाई अड्डा', pronunciation: 'डेर फ़्लूग-हाफ़न', example: { german: 'Ich fahre zum Flughafen.', hindi: 'मैं हवाई अड्डे जा रहा हूँ।', pronunciation: 'इश फ़ारे त्सुम फ़्लूग-हाफ़न।' } },
  { id: 'v-a2-02', level: LanguageLevel.A2, topic: 'Health', word: 'Das Medikament', meaning: 'दवाई', pronunciation: 'डास मे-डी-का-मेंट', example: { german: 'Nimm das Medikament.', hindi: 'दवाई लो।', pronunciation: 'निम डास मे-डी-का-मेंट।' } },
  { id: 'v-a2-03', level: LanguageLevel.A2, topic: 'City', word: 'Die Bäckerei', meaning: 'बेकरी', pronunciation: 'डी बे-के-राई', example: { german: 'Ich kaufe Brot in der Bäckerei.', hindi: 'मैं बेकरी में ब्रेड खरीदता हूँ।', pronunciation: 'इश काउफ़े ब्रोट इन डेर बे-के-राई।' } },
  { id: 'v-a2-04', level: LanguageLevel.A2, topic: 'Professions', word: 'Der Arzt', meaning: 'डॉक्टर (पुरुष)', pronunciation: 'डेर आर्ट्ज़्ट', example: { german: 'Der Arzt hilft kranken Menschen.', hindi: 'डॉक्टर बीमार लोगों की मदद करता है।', pronunciation: 'डेर आर्ट्ज़्ट हिल्फ़्ट क्रान्कन मेनशन।' } },
  { id: 'v-a2-05', level: LanguageLevel.A2, topic: 'Work', word: 'Die Besprechung', meaning: 'बैठक/मीटिंग', pronunciation: 'डी बे-श्प्रेश-ऊंग', example: { german: 'Wir haben eine Besprechung.', hindi: 'हमारी एक मीटिंग है।', pronunciation: 'वीर हाबन आइने बे-श्प्रेश-ऊंग।' } },
  { id: 'v-a2-06', level: LanguageLevel.A2, topic: 'Feelings', word: 'Glücklich', meaning: 'खुश', pronunciation: 'ग्लूक-लिश', example: { german: 'Ich bin glücklich.', hindi: 'मैं खुश हूँ।', pronunciation: 'इश बिन ग्लूक-लिश।' } },
  { id: 'v-a2-07', level: LanguageLevel.A2, topic: 'Shopping', word: 'Das Angebot', meaning: 'ऑफर/प्रस्ताव', pronunciation: 'डास आन-गे-बोट', example: { german: 'Das ist ein gutes Angebot.', hindi: 'यह एक अच्छा ऑफर है।', pronunciation: 'डास इस्ट आाइन गु-टस आन-गे-बोट।' } },
  { id: 'v-a2-08', level: LanguageLevel.A2, topic: 'Travel', word: 'Die Fahrkarte', meaning: 'टिकट', pronunciation: 'डी फ़ार-कार-टे', example: { german: 'Ich kaufe eine Fahrkarte.', hindi: 'मैं एक टिकट खरीदता हूँ।', pronunciation: 'इश काउफ़े आइने फ़ार-कार-टे।' } },
  { id: 'v-a2-09', level: LanguageLevel.A2, topic: 'Work', word: 'Die Ausbildung', meaning: 'प्रशिक्षण/ट्रेनिंग', pronunciation: 'डी आउस-बिल-डुंग', example: { german: 'Er macht eine Ausbildung.', hindi: 'वह ट्रेनिंग कर रहा है।', pronunciation: 'एर माख़्ट आइने आउस-बिल-डुंग।' } },
  { id: 'v-a2-10', level: LanguageLevel.A2, topic: 'Health', word: 'Die Untersuchung', meaning: 'जांच/परीक्षा', pronunciation: 'डी उन-टर-ज़ू-खुंग', example: { german: 'Die Untersuchung dauert eine Stunde.', hindi: 'जांच में एक घंटा लगता है।', pronunciation: 'डी उन-टर-ज़ू-खुंग डाउ-अर्ट आइने श्टुन-डे।' } },
  { id: 'v-a2-11', level: LanguageLevel.A2, topic: 'City', word: 'Das Rathaus', meaning: 'नगर निगम/टाउन हॉल', pronunciation: 'डास राट-हाउज़', example: { german: 'Das Rathaus ist im Zentrum.', hindi: 'नगर निगम केंद्र में है।', pronunciation: 'डास राट-हाउज़ इस्ट इम त्सेन-ट्रम।' } },
  { id: 'v-a2-12', level: LanguageLevel.A2, topic: 'Home', word: 'Der Kühlschrank', meaning: 'फ्रिज', pronunciation: 'डेर क्यूल-श्रांक', example: { german: 'Der Kühlschrank ist voll.', hindi: 'फ्रिज भरा हुआ है।', pronunciation: 'डेर क्यूल-श्रांक इस्ट फ़ोल।' } },
  { id: 'v-a2-13', level: LanguageLevel.A2, topic: 'Home', word: 'Die Heizung', meaning: 'हीटिंग', pronunciation: 'डी हाई-त्सुंग', example: { german: 'Die Heizung funktioniert nicht.', hindi: 'हीटिंग काम नहीं कर रही है।', pronunciation: 'डी हाई-त्सुंग फुन्क-त्स्यो-नीर्ट निश्ट।' } },
  { id: 'v-a2-14', level: LanguageLevel.A2, topic: 'Nature', word: 'Der Wald', meaning: 'जंगल', pronunciation: 'डेर वाल्ड', example: { german: 'Wir spazieren im Wald.', hindi: 'हम जंगल में टहल रहे हैं।', pronunciation: 'वीर श्पा-त्सी-रन इम वाल्ड।' } },
  { id: 'v-a2-15', level: LanguageLevel.A2, topic: 'Nature', word: 'Der Berg', meaning: 'पहाड़', pronunciation: 'डेर बर्ग', example: { german: 'Der Berg ist hoch.', hindi: 'पहाड़ ऊँचा है।', pronunciation: 'डेर बर्ग इस्ट होख़।' } },
  // B1
  { id: 'v-b1-01', level: LanguageLevel.B1, topic: 'Environment', word: 'Der Umweltschutz', meaning: 'पर्यावरण संरक्षण', pronunciation: 'डेर उम-वेल्ट-शुत्ज़', example: { german: 'Umweltschutz ist wichtig.', hindi: 'पर्यावरण संरक्षण ज़रूरी है।', pronunciation: 'उम-वेल्ट-शुत्ज़ इस्ट विश्टिश।' } },
  { id: 'v-b1-02', level: LanguageLevel.B1, topic: 'Career', word: 'Die Herausforderung', meaning: 'चुनौती', pronunciation: 'डी हे-राूस-फ़ोर-डेरुंग', example: { german: 'Das ist eine große Herausforderung.', hindi: 'यह एक बड़ी चुनौती है।', pronunciation: 'डास इस्ट आइने ग्रोज़े हे-राूस-फ़ोर-डेरुंग।' } },
  { id: 'v-b1-03', level: LanguageLevel.B1, topic: 'Media', word: 'Die Nachricht', meaning: 'खबर/संदेश', pronunciation: 'डी नाख़-रिश्ट', example: { german: 'Ich habe eine Nachricht erhalten.', hindi: 'मुझे एक संदेश मिला है।', pronunciation: 'इश हाबे आइने नाख़-रिश्ट एर-हाल्टन।' } },
  { id: 'v-b1-04', level: LanguageLevel.B1, topic: 'Technology', word: 'Die künstliche Intelligenz', meaning: 'आर्टिफिशियल इंटेलिजेंस', pronunciation: 'डी कुन्स्ट-ली-शे इन-टेली-गेन्ट्स', example: { german: 'KI ist die Zukunft.', hindi: 'KI भविष्य है।', pronunciation: 'का-ई इस्ट डी त्सू-कुन्फ़्ट।' } },
  { id: 'v-b1-05', level: LanguageLevel.B1, topic: 'Society', word: 'Die Gesellschaft', meaning: 'समाज', pronunciation: 'डी गे-ज़ेल-शाफ़्ट', example: { german: 'Wir leben in einer freien Gesellschaft.', hindi: 'हम एक स्वतंत्र समाज में रहते हैं।', pronunciation: 'वीर लेबन इन आइ-नर फ़्राई-अन गे-ज़ेल-शाफ़्ट।' } },
  { id: 'v-b1-06', level: LanguageLevel.B1, topic: 'Politics', word: 'Die Regierung', meaning: 'सरकार', pronunciation: 'डी रे-गी-रुंग', example: { german: 'Die Regierung plant neue Gesetze.', hindi: 'सरकार नए कानूनों की योजना बना रही है।', pronunciation: 'डी रे-गी-रुंग प्लान्ट नॉइ गे-ज़ेट-त्से।' } },
  { id: 'v-b1-07', level: LanguageLevel.B1, topic: 'Education', word: 'Das Stipendium', meaning: 'छात्रवृत्ति/स्कॉलरशिप', pronunciation: 'डास श्टि-पेन-ड्यम', example: { german: 'Sie hat ein Stipendium bekommen.', hindi: 'उसे स्कॉलरशिप मिली है।', pronunciation: 'ज़ी हाट आाइन श्टि-पेन-ड्यम बे-को-मन।' } },
  { id: 'v-b1-08', level: LanguageLevel.B1, topic: 'Culture', word: 'Die Tradition', meaning: 'परंपरा', pronunciation: 'डी ट्रा-डी-त्स्योन', example: { german: 'Das ist eine alte Tradition.', hindi: 'यह एक पुरानी परंपरा है।', pronunciation: 'डास इस्ट आइने आल-टे ट्रा-डी-त्स्योन।' } },
  { id: 'v-b1-09', level: LanguageLevel.B1, topic: 'Economy', word: 'Die Wirtschaft', meaning: 'अर्थव्यवस्था', pronunciation: 'डी विर्ट-शाफ़्ट', example: { german: 'Die Wirtschaft wächst.', hindi: 'अर्थव्यवस्था बढ़ रही है।', pronunciation: 'डी विर्ट-शाफ़्ट वेक्श्ट।' } },
  { id: 'v-b1-10', level: LanguageLevel.B1, topic: 'Health', word: 'Die Vorbeugung', meaning: 'रोकथाम', pronunciation: 'डी फ़ोर-बॉइ-गुंग', example: { german: 'Vorbeugung ist besser als Heilung.', hindi: 'इलाज से बेहतर रोकथाम है।', pronunciation: 'फ़ोर-बॉइ-गुंग इस्ट बे-सर आल्स हाई-लुंग।' } },
  { id: 'v-b1-11', level: LanguageLevel.B1, topic: 'Environment', word: 'Die Nachhaltigkeit', meaning: 'स्थिरता/सस्टेनेबिलिटी', pronunciation: 'डी नाख़-हाルト-इश-काइट', example: { german: 'Nachhaltigkeit ist ein wichtiges Thema.', hindi: 'सस्टेनेबिलिटी एक महत्वपूर्ण विषय है।', pronunciation: 'नाख़-हाल्ट-इश-काइट इस्ट आाइन विश्टि-गस टे-मा।' } },
  { id: 'v-b1-12', level: LanguageLevel.B1, topic: 'Society', word: 'Die Verantwortung', meaning: 'जिम्मेदारी', pronunciation: 'डी फ़ेर-आन्ट-वोर-टुंग', example: { german: 'Wir tragen Verantwortung.', hindi: 'हम जिम्मेदारी निभाते हैं।', pronunciation: 'वीर ट्रागन फ़ेर-आन्ट-वोर-टुंग।' } },
  { id: 'v-b1-13', level: LanguageLevel.B1, topic: 'Career', word: 'Die Bewerbung', meaning: 'आवेदन/एप्लीकेशन', pronunciation: 'डी बे-वेर-बुंग', example: { german: 'Ich schreibe eine Bewerbung.', hindi: 'मैं एक आवेदन लिख रहा हूँ।', pronunciation: 'इश शराई-बे आइने बे-वेर-बुंग।' } },
  { id: 'v-b1-14', level: LanguageLevel.B1, topic: 'Career', word: 'Das Vorstellungsgespräch', meaning: 'नौकरी का इंटरव्यू', pronunciation: 'डास फ़ोर-श्टे-लुंग्स-गे-श्प्रेश', example: { german: 'Morgen habe ich ein Vorstellungsgespräch.', hindi: 'कल मेरा इंटरव्यू है।', pronunciation: 'मोर-गन हाबे इश आाइन फ़ोर-श्टे-लुंग्स-गे-श्प्रेश।' } },
  { id: 'v-b1-15', level: LanguageLevel.B1, topic: 'Law', word: 'Das Gericht', meaning: 'अदालत', pronunciation: 'डास गे-रिश्ट', example: { german: 'Der Fall kommt vor Gericht.', hindi: 'मामला अदालत में जा रहा है।', pronunciation: 'डेर फ़ाल कोम्म्ट फ़ोर गे-रिश्ट।' } },
];

export const READING_DATA: ReadingPassage[] = [
  // A1
  { id: 'r-a1-01', level: LanguageLevel.A1, title: 'Mein Tag', keywords: [{ word: 'Tag', meaning: 'दिन' }], sentences: [{ german: 'Mein Tag ist gut.', hindi: 'मेरा दिन अच्छा है।', pronunciation: 'माइन टाग इस्ट गुट।' }] },
  { id: 'r-a1-02', level: LanguageLevel.A1, title: 'Meine Familie', keywords: [{ word: 'Familie', meaning: 'परिवार' }], sentences: [
    { german: 'Ich habe eine große Familie.', hindi: 'मेरा एक बड़ा परिवार है।', pronunciation: 'इश हाबे आइने ग्रोज़े फ़ामीलिए।' },
    { german: 'Meine Mutter heißt Maria.', hindi: 'मेरी माँ का नाम मारिया है।', pronunciation: 'माइने मुटर हाइस्ट मारिया।' }
  ] },
  { id: 'r-a1-03', level: LanguageLevel.A1, title: 'Mein Haus', keywords: [{ word: 'Haus', meaning: 'घर' }], sentences: [
    { german: 'Mein Haus ist klein, aber schön.', hindi: 'मेरा घर छोटा है लेकिन सुंदर है।', pronunciation: 'माइन हाउज़ इस्ट क्लाइन, आ-बर शॉन।' },
    { german: 'Es hat drei Zimmer.', hindi: 'इसमें तीन कमरे हैं।', pronunciation: 'एस हाट डराई त्सिम-मर।' }
  ] },
  // A2
  { id: 'r-a2-01', level: LanguageLevel.A2, title: 'Ein Brief an einen Freund', keywords: [{ word: 'Brief', meaning: 'पत्र' }], sentences: [
    { german: 'Lieber Max, wie geht es dir?', hindi: 'प्रिय मैक्स, तुम कैसे हो?', pronunciation: 'लीबर माक्स, वी गेट एस डियर?' },
    { german: 'Ich bin jetzt in München.', hindi: 'मैं अब म्यूनिख में हूँ।', pronunciation: 'इश बिन येत्ट्ज़ इन मुन्शन।' }
  ]},
  { id: 'r-a2-02', level: LanguageLevel.A2, title: 'Mein Alltag', keywords: [{ word: 'Alltag', meaning: 'दिनचर्या' }], sentences: [
    { german: 'Ich stehe jeden Morgen um 7 Uhr auf.', hindi: 'मैं हर सुबह 7 बजे उठता हूँ।', pronunciation: 'इश श्टे-हे येडन मोरगन उम ज़ीबन ऊर आउफ़।' },
    { german: 'Danach trinke ich einen Kaffee.', hindi: 'उसके बाद मैं कॉफी पीता हूँ।', pronunciation: 'डानाख़ ट्रिन्के इश आाइनन काफ़े।' }
  ]},
  { id: 'r-a2-03', level: LanguageLevel.A2, title: 'Ein Ausflug in die Berge', keywords: [{ word: 'Ausflug', meaning: 'ट्रिप/यात्रा' }], sentences: [
    { german: 'Am Wochenende machen wir einen Ausflug.', hindi: 'वीकेंड पर हम एक ट्रिप पर जा रहे हैं।', pronunciation: 'आम वो-ख़न-एन-डे मा-खन वीर आाइनन आउस-फ़्लूग।' },
    { german: 'Die Luft in den Bergen ist sehr frisch.', hindi: 'पहाड़ों की हवा बहुत ताजी है।', pronunciation: 'डी लुफ़्ट इन डेन बेर-गन इस्ट ज़ेयर फ़्रिश।' }
  ]},
  // B1
  { id: 'r-b1-01', level: LanguageLevel.B1, title: 'Die Zukunft der Technologie', keywords: [{ word: 'Zukunft', meaning: 'भविष्य' }], sentences: [
    { german: 'Künstliche Intelligenz verändert die Welt.', hindi: 'आर्टिफिशियल इंटेलिजेंस दुनिया बदल रही है।', pronunciation: 'कुन्स्ट-ली-शे इन-टेली-गेन्ट्स फ़र्-एंडर्ट डी वेल्ट।' },
    { german: 'Es gibt viele neue Jobs.', hindi: 'कई नई नौकरियाँ हैं।', pronunciation: 'एस गिब्ट फ़ीले नोये जॉब्स।' }
  ]},
  { id: 'r-b1-02', level: LanguageLevel.B1, title: 'Leben in Deutschland', keywords: [{ word: 'Leben', meaning: 'जीवन' }], sentences: [
    { german: 'Das Leben in Deutschland ist für viele Menschen interessant.', hindi: 'जर्मनी में जीवन कई लोगों के लिए दिलचस्प है।', pronunciation: 'डास लेबन इन डॉयच-लैंड इस्ट फ़्युर फ़ीले मेनशन इन-टेरे-सान्ट।' },
    { german: 'Pünktlichkeit ist hier sehr wichtig.', hindi: 'समय की पाबंदी यहाँ बहुत महत्वपूर्ण है।', pronunciation: 'पुन्क्ट-लिश-काइट इस्ट हियर ज़ेयर विश्टिश।' }
  ]},
  { id: 'r-b1-03', level: LanguageLevel.B1, title: 'Umweltschutz im Alltag', keywords: [{ word: 'Umwelt', meaning: 'पर्यावरण' }], sentences: [
    { german: 'Jeder kann etwas für die Umwelt tun.', hindi: 'हर कोई पर्यावरण के लिए कुछ कर सकता है।', pronunciation: 'ये-डर कान एत-वास फ़्युर डी उम-वेल्ट टून।' },
    { german: 'Wir sollten weniger Plastik benutzen.', hindi: 'हमें कम प्लास्टिक का उपयोग करना चाहिए।', pronunciation: 'वीर ज़ोल-टन वे-नि-गर प्लास-टिक बे-नुत-त्सन।' }
  ]},
];

export const NEWS_DATA: NewsArticle[] = [
  // A1
  { id: 'n-a1-01', level: LanguageLevel.A1, title: 'Sonne in Berlin', date: 'Dec 31, 2025', content: [{ german: 'Die Sonne scheint in Berlin.', hindi: 'बर्लिन में धूप खिली है।', pronunciation: 'डी ज़ोन्ने शाइन्ट इन बर्लिन।' }], summaryHindi: 'धूप की खबर।', keyVocabulary: [{ word: 'Sonne', meaning: 'धूप' }] },
  // A2
  { id: 'n-a2-01', level: LanguageLevel.A2, title: 'Neues Gesetz für E-Autos', date: 'Dec 31, 2025', content: [
    { german: 'Deutschland baut mehr Ladestationen.', hindi: 'जर्मनी अधिक चार्जिंग स्टेशन बना रहा है।', pronunciation: 'डॉयच-लैंड बाउट मेयर ला-डे-श्टा-त्स्यो-नन।' },
    { german: 'Elektroautos sind jetzt billiger.', hindi: 'इलेक्ट्रिक कारें अब सस्ती हैं।', pronunciation: 'ए-लेक-ट्रो-आउतोस ज़िन्ड येत्ट्ज़ बिलि-गर।' }
  ], summaryHindi: 'ई-कारों के लिए नया कानून।', keyVocabulary: [{ word: 'Gesetz', meaning: 'कानून' }] },
  // B1
  { id: 'n-b1-01', level: LanguageLevel.B1, title: 'Fachkräftemangel in der IT', date: 'Dec 31, 2025', content: [
    { german: 'Unternehmen suchen händringend IT-Spezialisten.', hindi: 'कंपनियाँ आईटी विशेषज्ञों की तलाश में हैं।', pronunciation: 'उन-टर-ने-मन ज़ूख़न हेन्ड-रिंग-अन्ड ई-टे-श्पे-त्स्या-लिस-टन।' },
    { german: 'Die Gehälter steigen deutlich an.', hindi: 'वेतन में काफी वृद्धि हो रही है।', pronunciation: 'डी गे-हेल-टर श्टाइगन डॉयट-लिश आन।' }
  ], summaryHindi: 'आईटी क्षेत्र में विशेषज्ञों की कमी।', keyVocabulary: [{ word: 'Gehalt', meaning: 'वेतन' }] }
];

export { STORIES_DATA };

export const WRITING_DATA: WritingTask[] = [
  { id: 'w-a1-01', level: LanguageLevel.A1, type: 'email', prompt: 'Schreiben Sie eine E-Mail.', promptHindi: 'एक ईमेल लिखें।', structureTips: ['Anrede', 'Text'], modelAnswer: [{ german: 'Hallo!', hindi: 'नमस्ते!', pronunciation: 'हालो!' }] },
  { id: 'w-a1-02', level: LanguageLevel.A1, type: 'form', prompt: 'Sich vorstellen', promptHindi: 'अपना परिचय दें।', structureTips: ['Name', 'Alter', 'Wohnort'], modelAnswer: [{ german: 'Ich heiße Rahul.', hindi: 'मेरा नाम राहुल है।', pronunciation: 'इश हाइसे राहुल।' }] },
  { id: 'w-a2-01', level: LanguageLevel.A2, type: 'email', prompt: 'Einladung zur Party', promptHindi: 'पार्टी का निमंत्रण।', structureTips: ['Datum', 'Uhrzeit', 'Ort'], modelAnswer: [{ german: 'Ich lade dich zu meiner Party ein.', hindi: 'मैं तुम्हें अपनी पार्टी में आमंत्रित करता हूँ।', pronunciation: 'इश लाडे डिश त्सू माइनर पार्टी आाइन।' }] },
  { id: 'w-a2-02', level: LanguageLevel.A2, type: 'essay', prompt: 'Mein Lieblingshobby', promptHindi: 'मेरा पसंदीदा शौक।', structureTips: ['Was', 'Warum', 'Wie oft'], modelAnswer: [{ german: 'Mein Hobby ist Lesen.', hindi: 'मेरा शौक पढ़ना है।', pronunciation: 'माइन हो-बी इस्ट ले-ज़न।' }] },
  { id: 'w-b1-01', level: LanguageLevel.B1, type: 'essay', prompt: 'Meinung zu Sozialen Medien', promptHindi: 'सोशल मीडिया पर राय।', structureTips: ['Einleitung', 'Pro/Contra', 'Fazit'], modelAnswer: [{ german: 'Soziale Medien haben Vorteile und Nachteile.', hindi: 'सोशल मीडिया के फायदे और नुकसान हैं।', pronunciation: 'ज़ोत्स्या-ले मे-ड्यन हाबन फ़ोर-टायले उंट नाख़-टायले।' }] },
  { id: 'w-b1-02', level: LanguageLevel.B1, type: 'email', prompt: 'Beschwerde über ein Produkt', promptHindi: 'उत्पाद के बारे में शिकायत।', structureTips: ['Problem', 'Lösung', 'Grußformel'], modelAnswer: [{ german: 'Das Gerät ist kaputt.', hindi: 'डिवाइस खराब है।', pronunciation: 'डास गे-रेट इस्ट का-पुट्ट।' }] },
];

export const TEST_DATA: TestQuestion[] = [
  { id: 't-a1-01', level: LanguageLevel.A1, question: 'Ich ____ Deutsch.', options: ['lerne', 'lernst'], correctIndex: 0 },
  { id: 't-a2-01', level: LanguageLevel.A2, question: 'Ich habe gestern ____.', options: ['gearbeitet', 'arbeiten'], correctIndex: 0 },
  { id: 't-b1-01', level: LanguageLevel.B1, question: 'Das Auto wird ____.', options: ['repariert', 'reparieren'], correctIndex: 0 },
];

export const LISTENING_DATA: ListeningLesson[] = [
  { id: 'l-a1-01', level: LanguageLevel.A1, title: 'Hören', transcript: [{ german: 'Guten Tag!', hindi: 'नमस्ते!', pronunciation: 'गुटन टाग!' }], questions: [{ question: 'What was said?', options: ['Hello', 'Bye'], correct: 0 }] }
];

export const DAILY_SENTENCES: DailySentence[] = [
  // A1: Basics & Greetings (1-20)
  { id: 'ds-a1-01', level: LanguageLevel.A1, topic: 'Greetings', german: 'Hallo!', hindi: 'नमस्ते!', pronunciation: 'हालो!' },
  { id: 'ds-a1-02', level: LanguageLevel.A1, topic: 'Greetings', german: 'Guten Morgen!', hindi: 'सुप्रभात!', pronunciation: 'गुटन मोरगन!' },
  { id: 'ds-a1-03', level: LanguageLevel.A1, topic: 'Greetings', german: 'Guten Tag!', hindi: 'नमस्ते / शुभ दिन!', pronunciation: 'गुटन टाग!' },
  { id: 'ds-a1-04', level: LanguageLevel.A1, topic: 'Greetings', german: 'Guten Abend!', hindi: 'शुभ संध्या!', pronunciation: 'गुटन आबेंड!' },
  { id: 'ds-a1-05', level: LanguageLevel.A1, topic: 'Greetings', german: 'Gute Nacht!', hindi: 'शुभ रात्रि!', pronunciation: 'गुटे नाख़्ट!' },
  { id: 'ds-a1-06', level: LanguageLevel.A1, topic: 'Greetings', german: 'Wie geht es Ihnen?', hindi: 'आप कैसे हैं? (फॉर्मल)', pronunciation: 'वी गेट एस ईनन?' },
  { id: 'ds-a1-07', level: LanguageLevel.A1, topic: 'Greetings', german: 'Wie geht es dir?', hindi: 'तुम कैसे हो? (इनफॉर्मल)', pronunciation: 'वी गेट एस डियर?' },
  { id: 'ds-a1-08', level: LanguageLevel.A1, topic: 'Greetings', german: 'Mir geht es gut, danke.', hindi: 'मैं ठीक हूँ, धन्यवाद।', pronunciation: 'मियर गेट एस गुट, डानके।' },
  { id: 'ds-a1-09', level: LanguageLevel.A1, topic: 'Greetings', german: 'Und Ihnen?', hindi: 'और आप?', pronunciation: 'उंट ईनन?' },
  { id: 'ds-a1-10', level: LanguageLevel.A1, topic: 'Greetings', german: 'Und dir?', hindi: 'और तुम?', pronunciation: 'उंट डियर?' },
  { id: 'ds-a1-11', level: LanguageLevel.A1, topic: 'Greetings', german: 'Freut mich, Sie kennenzulernen.', hindi: 'आपसे मिलकर खुशी हुई।', pronunciation: 'फ़्रॉइट मिश, ज़ी केनन-त्सू-लेर्नन।' },
  { id: 'ds-a1-12', level: LanguageLevel.A1, topic: 'Greetings', german: 'Tschüss!', hindi: 'बाय!', pronunciation: 'च्यूज़!' },
  { id: 'ds-a1-13', level: LanguageLevel.A1, topic: 'Greetings', german: 'Auf Wiedersehen!', hindi: 'फिर मिलेंगे!', pronunciation: 'आउफ़ वीडर-ज़ेहन!' },
  { id: 'ds-a1-14', level: LanguageLevel.A1, topic: 'Greetings', german: 'Bis bald!', hindi: 'जल्द ही मिलते हैं!', pronunciation: 'बिस बाल्ड!' },
  { id: 'ds-a1-15', level: LanguageLevel.A1, topic: 'Greetings', german: 'Bis morgen!', hindi: 'कल मिलते हैं!', pronunciation: 'बिस मोरगन!' },
  { id: 'ds-a1-16', level: LanguageLevel.A1, topic: 'Basics', german: 'Ja.', hindi: 'हाँ।', pronunciation: 'या।' },
  { id: 'ds-a1-17', level: LanguageLevel.A1, topic: 'Basics', german: 'Nein.', hindi: 'नहीं।', pronunciation: 'नाइन।' },
  { id: 'ds-a1-18', level: LanguageLevel.A1, topic: 'Basics', german: 'Vielleicht.', hindi: 'शायद।', pronunciation: 'फ़िलाइश्ट।' },
  { id: 'ds-a1-19', level: LanguageLevel.A1, topic: 'Basics', german: 'Bitte.', hindi: 'कृपया / आपका स्वागत है।', pronunciation: 'बिट्टे।' },
  { id: 'ds-a1-20', level: LanguageLevel.A1, topic: 'Basics', german: 'Danke schön.', hindi: 'बहुत-बहुत धन्यवाद।', pronunciation: 'डानके शॉन।' },

  // A1: Introduction (21-40)
  { id: 'ds-a1-21', level: LanguageLevel.A1, topic: 'Introduction', german: 'Ich heiße Rahul.', hindi: 'मेरा नाम राहुल है।', pronunciation: 'इश हाइसे राहुल।' },
  { id: 'ds-a1-22', level: LanguageLevel.A1, topic: 'Introduction', german: 'Wie heißen Sie?', hindi: 'आपका नाम क्या है?', pronunciation: 'वी हाइसन ज़ी?' },
  { id: 'ds-a1-23', level: LanguageLevel.A1, topic: 'Introduction', german: 'Wie heißt du?', hindi: 'तुम्हारा नाम क्या है?', pronunciation: 'वी हाइस्ट डू?' },
  { id: 'ds-a1-24', level: LanguageLevel.A1, topic: 'Introduction', german: 'Ich komme aus Indien.', hindi: 'मैं भारत से हूँ।', pronunciation: 'इश कोम्मे आउस इन्डियन।' },
  { id: 'ds-a1-25', level: LanguageLevel.A1, topic: 'Introduction', german: 'Woher kommen Sie?', hindi: 'आप कहाँ से आए हैं?', pronunciation: 'वो-हेर कोम्मेन ज़ी?' },
  { id: 'ds-a1-26', level: LanguageLevel.A1, topic: 'Introduction', german: 'Wo wohnst du?', hindi: 'तुम कहाँ रहते हो?', pronunciation: 'वो वोह्न्स्ट डू?' },
  { id: 'ds-a1-27', level: LanguageLevel.A1, topic: 'Introduction', german: 'Ich wohne in Delhi.', hindi: 'मैं दिल्ली में रहता हूँ।', pronunciation: 'इश वोह्ने इन दिल्ली।' },
  { id: 'ds-a1-28', level: LanguageLevel.A1, topic: 'Introduction', german: 'Ich bin Student.', hindi: 'मैं एक छात्र हूँ।', pronunciation: 'इश बिन श्टुडेन्ट।' },
  { id: 'ds-a1-29', level: LanguageLevel.A1, topic: 'Introduction', german: 'Was sind Sie von Beruf?', hindi: 'आपका पेशा क्या है?', pronunciation: 'वास ज़िन्ड ज़ी फ़ोन बेरूफ़?' },
  { id: 'ds-a1-30', level: LanguageLevel.A1, topic: 'Introduction', german: 'Ich spreche Hindi und Englisch.', hindi: 'मैं हिंदी और अंग्रेजी बोलता हूँ।', pronunciation: 'इश श्प्रेख़े हिंदी उंट इंग्लिश।' },
  { id: 'ds-a1-31', level: LanguageLevel.A1, topic: 'Introduction', german: 'Ich lerne Deutsch.', hindi: 'मैं जर्मन सीख रहा हूँ।', pronunciation: 'इश लर्ने डॉयच।' },
  { id: 'ds-a1-32', level: LanguageLevel.A1, topic: 'Introduction', german: 'Wie alt bist du?', hindi: 'तुम कितने साल के हो?', pronunciation: 'वी आल्ट बिस्ट डू?' },
  { id: 'ds-a1-33', level: LanguageLevel.A1, topic: 'Introduction', german: 'Ich bin zwanzig Jahre alt.', hindi: 'मैं बीस साल का हूँ।', pronunciation: 'इश बिन त्सवान-त्सिश यारे आल्ट।' },
  { id: 'ds-a1-34', level: LanguageLevel.A1, topic: 'Basics', german: 'Entschuldigung.', hindi: 'माफ कीजिए।', pronunciation: 'एन्ट-शुल-डि-गुंग।' },
  { id: 'ds-a1-35', level: LanguageLevel.A1, topic: 'Basics', german: 'Es tut mir leid.', hindi: 'मुझे खेद है।', pronunciation: 'एस टुट मियर लाइट।' },
  { id: 'ds-a1-36', level: LanguageLevel.A1, topic: 'Basics', german: 'Kein Problem.', hindi: 'कोई बात नहीं।', pronunciation: 'काइन प्रोब्लेम।' },
  { id: 'ds-a1-37', level: LanguageLevel.A1, topic: 'Basics', german: 'Ich verstehe nicht.', hindi: 'मुझे समझ नहीं आ रहा।', pronunciation: 'इश फ़ेर-श्टे-हे निश्ट।' },
  { id: 'ds-a1-38', level: LanguageLevel.A1, topic: 'Basics', german: 'Können Sie das bitte wiederholen?', hindi: 'क्या आप कृपया इसे दोहरा सकते हैं?', pronunciation: 'क्युन्नन ज़ी डास बिट्टे वीडर-होलन?' },
  { id: 'ds-a1-39', level: LanguageLevel.A1, topic: 'Basics', german: 'Sprechen Sie Englisch?', hindi: 'क्या आप अंग्रेजी बोलते हैं?', pronunciation: 'श्प्रेख़न ज़ी इंग्लिश?' },
  { id: 'ds-a1-40', level: LanguageLevel.A1, topic: 'Basics', german: 'Was bedeutet das?', hindi: 'इसका क्या मतलब है?', pronunciation: 'वास बे-डॉइ-टेट डास?' },

  // A1: Family (41-55)
  { id: 'ds-a1-41', level: LanguageLevel.A1, topic: 'Family', german: 'Das ist meine Mutter.', hindi: 'यह मेरी माँ है।', pronunciation: 'डास इस्ट माइने मुटर।' },
  { id: 'ds-a1-42', level: LanguageLevel.A1, topic: 'Family', german: 'Das ist mein Vater.', hindi: 'यह मेरे पिता हैं।', pronunciation: 'डास इस्ट माइन फ़ाटर।' },
  { id: 'ds-a1-43', level: LanguageLevel.A1, topic: 'Family', german: 'Hast du Geschwister?', hindi: 'क्या तुम्हारे भाई-बहन हैं?', pronunciation: 'हास्ट डू गे-श्विस्टर?' },
  { id: 'ds-a1-44', level: LanguageLevel.A1, topic: 'Family', german: 'Ich habe einen Bruder.', hindi: 'मेरा एक भाई है।', pronunciation: 'इश हाबे आाइनन ब्रूडर।' },
  { id: 'ds-a1-45', level: LanguageLevel.A1, topic: 'Family', german: 'Ich habe eine Schwester.', hindi: 'मेरी एक बहन है।', pronunciation: 'इश हाबे आइने श्वेस्टर।' },
  { id: 'ds-a1-46', level: LanguageLevel.A1, topic: 'Family', german: 'Meine Eltern wohnen in Indien.', hindi: 'मेरे माता-पिता भारत में रहते हैं।', pronunciation: 'माइने एल्टर्न वोह्नन इन इन्डियन।' },
  { id: 'ds-a1-47', level: LanguageLevel.A1, topic: 'Family', german: 'Sind Sie verheiratet?', hindi: 'क्या आप शादीशुदा हैं?', pronunciation: 'ज़िन्ड ज़ी फ़ेर-हाइ-रा-टेट?' },
  { id: 'ds-a1-48', level: LanguageLevel.A1, topic: 'Family', german: 'Ich bin ledig.', hindi: 'मैं अविवाहित हूँ।', pronunciation: 'इश बिन लेडिश।' },
  { id: 'ds-a1-49', level: LanguageLevel.A1, topic: 'Family', german: 'Hast du Kinder?', hindi: 'क्या तुम्हारे बच्चे हैं?', pronunciation: 'हास्ट डू किन्डर?' },
  { id: 'ds-a1-50', level: LanguageLevel.A1, topic: 'Family', german: 'Ich habe zwei Kinder.', hindi: 'मेरे दो बच्चे हैं।', pronunciation: 'इश हाबे त्वाई किन्डर।' },

  // A1: Food & Drink (51-70)
  { id: 'ds-a1-51', level: LanguageLevel.A1, topic: 'Food', german: 'Ich habe Hunger.', hindi: 'मुझे भूख लगी है।', pronunciation: 'इश हाबे हुंगर।' },
  { id: 'ds-a1-52', level: LanguageLevel.A1, topic: 'Food', german: 'Ich habe Durst.', hindi: 'मुझे प्यास लगी है।', pronunciation: 'इश हाबे डुर्स्ट।' },
  { id: 'ds-a1-53', level: LanguageLevel.A1, topic: 'Food', german: 'Möchten Sie etwas trinken?', hindi: 'क्या आप कुछ पीना चाहेंगे?', pronunciation: 'म्युश्टन ज़ी एत-वास ट्रिन्कन?' },
  { id: 'ds-a1-54', level: LanguageLevel.A1, topic: 'Food', german: 'Ein Wasser, bitte.', hindi: 'एक पानी, कृपया।', pronunciation: 'आाइन वासर, बिट्टे।' },
  { id: 'ds-a1-55', level: LanguageLevel.A1, topic: 'Food', german: 'Ich möchte einen Kaffee.', hindi: 'मुझे एक कॉफी चाहिए।', pronunciation: 'इश म्युश्टे आाइनन काफ़े।' },
  { id: 'ds-a1-56', level: LanguageLevel.A1, topic: 'Food', german: 'Was essen Sie gerne?', hindi: 'आप क्या खाना पसंद करते हैं?', pronunciation: 'वास एस्सन ज़ी गेर्ने?' },
  { id: 'ds-a1-57', level: LanguageLevel.A1, topic: 'Food', german: 'Ich esse gerne Pizza.', hindi: 'मुझे पिज्जा खाना पसंद है।', pronunciation: 'इश एस्से गेर्ने पिज्जा।' },
  { id: 'ds-a1-58', level: LanguageLevel.A1, topic: 'Food', german: 'Das schmeckt gut.', hindi: 'यह स्वादिष्ट है।', pronunciation: 'डास श्मेक्ट गुट।' },
  { id: 'ds-a1-59', level: LanguageLevel.A1, topic: 'Food', german: 'Die Rechnung, bitte.', hindi: 'बिल, कृपया।', pronunciation: 'डी रेश-नुंग, बिट्टे।' },
  { id: 'ds-a1-60', level: LanguageLevel.A1, topic: 'Food', german: 'Frühstück ist fertig.', hindi: 'नाश्ता तैयार है।', pronunciation: 'फ़्रू-श्टुक इस्ट फ़ेर-टिश।' },

  // A1: Time & Daily Routine (61-80)
  { id: 'ds-a1-61', level: LanguageLevel.A1, topic: 'Time', german: 'Wie spät ist es?', hindi: 'कितने बजे हैं?', pronunciation: 'वी श्पेट इस्ट एस?' },
  { id: 'ds-a1-62', level: LanguageLevel.A1, topic: 'Time', german: 'Es ist zwei Uhr.', hindi: 'दो बजे हैं।', pronunciation: 'एस इस्ट त्वाई ऊर।' },
  { id: 'ds-a1-63', level: LanguageLevel.A1, topic: 'Time', german: 'Wann kommst du?', hindi: 'तुम कब आओगे?', pronunciation: 'वान कोम्मस्ट डू?' },
  { id: 'ds-a1-64', level: LanguageLevel.A1, topic: 'Time', german: 'Ich komme um acht Uhr.', hindi: 'मैं आठ बजे आऊंगा।', pronunciation: 'इश कोम्मे उम आख्ट ऊर।' },
  { id: 'ds-a1-65', level: LanguageLevel.A1, topic: 'Time', german: 'Heute ist Montag.', hindi: 'आज सोमवार है।', pronunciation: 'हॉइ-टे इस्ट मोन-टाग।' },
  { id: 'ds-a1-66', level: LanguageLevel.A1, topic: 'Time', german: 'Morgen ist Dienstag.', hindi: 'कल मंगलवार है।', pronunciation: 'मोरगन इस्ट डीन्स-टाग।' },
  { id: 'ds-a1-67', level: LanguageLevel.A1, topic: 'Time', german: 'Gestern war Sonntag.', hindi: 'कल रविवार था।', pronunciation: 'गेस्टर्न वार ज़ोन-टाग।' },
  { id: 'ds-a1-68', level: LanguageLevel.A1, topic: 'Routine', german: 'Ich stehe um sieben Uhr auf.', hindi: 'मैं सात बजे उठता हूँ।', pronunciation: 'इश श्टे-हे उम ज़ीबन ऊर आउफ़।' },
  { id: 'ds-a1-69', level: LanguageLevel.A1, topic: 'Routine', german: 'Ich gehe zur Arbeit.', hindi: 'मैं काम पर जाता हूँ।', pronunciation: 'इश गे-हे त्सुर आर्बाइट।' },
  { id: 'ds-a1-70', level: LanguageLevel.A1, topic: 'Routine', german: 'Ich lerne am Abend.', hindi: 'मैं शाम को पढ़ता हूँ।', pronunciation: 'इश लर्ने आम आबेंड।' },

  // A1: Shopping & City (71-85)
  { id: 'ds-a1-71', level: LanguageLevel.A1, topic: 'Shopping', german: 'Was kostet das?', hindi: 'इसकी कीमत क्या है?', pronunciation: 'वास कोस्टेट डास?' },
  { id: 'ds-a1-72', level: LanguageLevel.A1, topic: 'Shopping', german: 'Das ist teuer.', hindi: 'यह महंगा है।', pronunciation: 'डास इस्ट टॉयर।' },
  { id: 'ds-a1-73', level: LanguageLevel.A1, topic: 'Shopping', german: 'Das ist billig.', hindi: 'यह सस्ता है।', pronunciation: 'डास इस्ट बिलिश।' },
  { id: 'ds-a1-74', level: LanguageLevel.A1, topic: 'Shopping', german: 'Ich möchte das kaufen.', hindi: 'मैं यह खरीदना चाहता हूँ।', pronunciation: 'इश म्युश्टे डास काउफ़न।' },
  { id: 'ds-a1-75', level: LanguageLevel.A1, topic: 'City', german: 'Wo ist die Toilette?', hindi: 'शौचालय कहाँ है?', pronunciation: 'वो इस्ट डी टो-आ-लेट-टे?' },
  { id: 'ds-a1-76', level: LanguageLevel.A1, topic: 'City', german: 'Wo ist der Bahnhof?', hindi: 'रेलवे स्टेशन कहाँ है?', pronunciation: 'वो इस्ट डेर बान-होफ़?' },
  { id: 'ds-a1-77', level: LanguageLevel.A1, topic: 'City', german: 'Gehen wir spazieren?', hindi: 'क्या हम टहलने चलें?', pronunciation: 'गेहन वीर श्पा-त्सी-रन?' },
  { id: 'ds-a1-78', level: LanguageLevel.A1, topic: 'Weather', german: 'Wie ist das Wetter heute?', hindi: 'आज मौसम कैसा है?', pronunciation: 'वी इस्ट डास वेट्टर हॉइ-टे?' },
  { id: 'ds-a1-79', level: LanguageLevel.A1, topic: 'Weather', german: 'Die Sonne scheint.', hindi: 'धूप खिली है।', pronunciation: 'डी ज़ोन्ने शाइन्ट।' },
  { id: 'ds-a1-80', level: LanguageLevel.A1, topic: 'Weather', german: 'Es regnet.', hindi: 'बारिश हो रही है।', pronunciation: 'एस रेग्नेट।' },

  // A1: Feelings & Health (81-100)
  { id: 'ds-a1-81', level: LanguageLevel.A1, topic: 'Feelings', german: 'Ich bin müde.', hindi: 'मैं थका हुआ हूँ।', pronunciation: 'इश बिन म्यूडे।' },
  { id: 'ds-a1-82', level: LanguageLevel.A1, topic: 'Feelings', german: 'Ich bin glücklich.', hindi: 'मैं खुश हूँ।', pronunciation: 'इश बिन ग्लुक-लिश।' },
  { id: 'ds-a1-83', level: LanguageLevel.A1, topic: 'Feelings', german: 'Ich bin traurig.', hindi: 'मैं उदास हूँ।', pronunciation: 'इश बिन ट्राउ-रिश।' },
  { id: 'ds-a1-84', level: LanguageLevel.A1, topic: 'Health', german: 'Ich bin krank.', hindi: 'मैं बीमार हूँ।', pronunciation: 'इश बिन क्रान्क।' },
  { id: 'ds-a1-85', level: LanguageLevel.A1, topic: 'Health', german: 'Mein Kopf tut weh.', hindi: 'मेरे सिर में दर्द है।', pronunciation: 'माइन कोप्फ़ टुट वे।' },
  { id: 'ds-a1-86', level: LanguageLevel.A1, topic: 'Basics', german: 'Viel Glück!', hindi: 'शुभकामनाएं!', pronunciation: 'फ़ील ग्लुक!' },
  { id: 'ds-a1-87', level: LanguageLevel.A1, topic: 'Basics', german: 'Herzlichen Glückwunsch!', hindi: 'बधाई हो!', pronunciation: 'हर्ट्ज़-लिश-एन ग्लुक-वुन्श!' },
  { id: 'ds-a1-88', level: LanguageLevel.A1, topic: 'Basics', german: 'Gute Besserung!', hindi: 'जल्द स्वस्थ हो जाओ!', pronunciation: 'गुटे बेस-सर-ऊंग!' },
  { id: 'ds-a1-89', level: LanguageLevel.A1, topic: 'Basics', german: 'Haben Sie Zeit?', hindi: 'क्या आपके पास समय है?', pronunciation: 'हाबन ज़ी त्साइत?' },
  { id: 'ds-a1-90', level: LanguageLevel.A1, topic: 'Basics', german: 'Ich habe keine Zeit.', hindi: 'मेरे पास समय नहीं है।', pronunciation: 'इश हाबे काइने त्साइत।' },
  { id: 'ds-a1-91', level: LanguageLevel.A1, topic: 'Basics', german: 'Komm bitte hierher.', hindi: 'कृपया यहाँ आओ।', pronunciation: 'कोम्म बिट्टे हियर-हेर।' },
  { id: 'ds-a1-92', level: LanguageLevel.A1, topic: 'Basics', german: 'Warten Sie bitte.', hindi: 'कृपया प्रतीक्षा करें।', pronunciation: 'वार्टन ज़ी बिट्टे।' },
  { id: 'ds-a1-93', level: LanguageLevel.A1, topic: 'Basics', german: 'Helfen Sie mir bitte!', hindi: 'कृपया मेरी मदद करें!', pronunciation: 'हेल्फ़न ज़ी मियर बिट्टे!' },
  { id: 'ds-a1-94', level: LanguageLevel.A1, topic: 'Basics', german: 'Ich weiß es nicht.', hindi: 'मुझे नहीं पता।', pronunciation: 'इश वाइज़ एस निश्ट।' },
  { id: 'ds-a1-95', level: LanguageLevel.A1, topic: 'Basics', german: 'Natürlich.', hindi: 'बिल्कुल।', pronunciation: 'ना-तूर-लिश।' },
  { id: 'ds-a1-96', level: LanguageLevel.A1, topic: 'Basics', german: 'Genau.', hindi: 'सटीक / बिल्कुल सही।', pronunciation: 'गे-नाउ।' },
  { id: 'ds-a1-97', level: LanguageLevel.A1, topic: 'Basics', german: 'Viel Spaß!', hindi: 'मज़े करो!', pronunciation: 'फ़ील श्पास!' },
  { id: 'ds-a1-98', level: LanguageLevel.A1, topic: 'Basics', german: 'Guten Appetit!', hindi: 'भोजन का आनंद लें!', pronunciation: 'गुटन आ-पे-टीट!' },
  { id: 'ds-a1-99', level: LanguageLevel.A1, topic: 'Basics', german: 'Prost!', hindi: 'चीयर्स!', pronunciation: 'प्रोस्ट!' },
  { id: 'ds-a1-100', level: LanguageLevel.A1, topic: 'Basics', german: 'Willkommen!', hindi: 'स्वागत है!', pronunciation: 'विल-कोम्मन!' },

  // A1: More Daily Use (101-150)
  { id: 'ds-a1-101', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich gehe schlafen.', hindi: 'मैं सोने जा रहा हूँ।', pronunciation: 'इश गे-हे श्ला-फ़न।' },
  { id: 'ds-a1-102', level: LanguageLevel.A1, topic: 'Daily', german: 'Kommst du mit?', hindi: 'क्या तुम साथ आओगे?', pronunciation: 'कोम्मस्ट डू मिट?' },
  { id: 'ds-a1-103', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich bin zu Hause.', hindi: 'मैं घर पर हूँ।', pronunciation: 'इश बिन त्सू हाउज़े।' },
  { id: 'ds-a1-104', level: LanguageLevel.A1, topic: 'Daily', german: 'Was machst du heute?', hindi: 'आज तुम क्या कर रहे हो?', pronunciation: 'वास माख़स्ट डू हॉइ-टे?' },
  { id: 'ds-a1-105', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich sehe fern.', hindi: 'मैं टीवी देख रहा हूँ।', pronunciation: 'इश ज़े-हे फ़ेर्न।' },
  { id: 'ds-a1-106', level: LanguageLevel.A1, topic: 'Daily', german: 'Das ist mein Freund.', hindi: 'यह मेरा दोस्त है।', pronunciation: 'डास इस्ट माइन फ़्रॉइन्ड।' },
  { id: 'ds-a1-107', level: LanguageLevel.A1, topic: 'Daily', german: 'Hör mal zu!', hindi: 'सुनो!', pronunciation: 'हुर माल त्सू!' },
  { id: 'ds-a1-108', level: LanguageLevel.A1, topic: 'Daily', german: 'Schau mal hier!', hindi: 'यहाँ देखो!', pronunciation: 'शाउ माल हियर!' },
  { id: 'ds-a1-109', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich brauche Hilfe.', hindi: 'मुझे मदद चाहिए।', pronunciation: 'इश ब्राउख़े हिल्फ़े।' },
  { id: 'ds-a1-110', level: LanguageLevel.A1, topic: 'Daily', german: 'Wo ist mein Handy?', hindi: 'मेरा मोबाइल कहाँ है?', pronunciation: 'वो इस्ट माइन हेन्डी?' },
  { id: 'ds-a1-111', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich muss gehen.', hindi: 'मुझे जाना होगा।', pronunciation: 'इश मुस गे-हेन।' },
  { id: 'ds-a1-112', level: LanguageLevel.A1, topic: 'Daily', german: 'Bist du fertig?', hindi: 'क्या तुम तैयार हो?', pronunciation: 'बिस्ट डू फ़ेर-टिश?' },
  { id: 'ds-a1-113', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich bin fertig.', hindi: 'मैं तैयार हूँ।', pronunciation: 'इश बिन फ़ेर-टिश।' },
  { id: 'ds-a1-114', level: LanguageLevel.A1, topic: 'Daily', german: 'Einen Moment, bitte.', hindi: 'एक पल, कृपया।', pronunciation: 'आाइनन मोमेंट, बिट्टे।' },
  { id: 'ds-a1-115', level: LanguageLevel.A1, topic: 'Daily', german: 'Lass uns gehen!', hindi: 'चलो चलें!', pronunciation: 'लास उन्स गे-हेन!' },
  { id: 'ds-a1-116', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich habe eine Frage.', hindi: 'मेरा एक सवाल है।', pronunciation: 'इश हाबे आइने फ़्रागे।' },
  { id: 'ds-a1-117', level: LanguageLevel.A1, topic: 'Daily', german: 'Das ist richtig.', hindi: 'यह सही है।', pronunciation: 'डास इस्ट रिश-टिश।' },
  { id: 'ds-a1-118', level: LanguageLevel.A1, topic: 'Daily', german: 'Das ist falsch.', hindi: 'यह गलत है।', pronunciation: 'डास इस्ट फ़ाल्श।' },
  { id: 'ds-a1-119', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich bin sicher.', hindi: 'मुझे यकीन है।', pronunciation: 'इश बिन ज़िशर।' },
  { id: 'ds-a1-120', level: LanguageLevel.A1, topic: 'Daily', german: 'Bist du sicher?', hindi: 'क्या तुम्हें यकीन है?', pronunciation: 'बिस्ट डू ज़िशर?' },
  { id: 'ds-a1-121', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich denke schon.', hindi: 'मुझे ऐसा ही लगता है।', pronunciation: 'इश डेन्के शोन।' },
  { id: 'ds-a1-122', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich glaube nicht.', hindi: 'मुझे नहीं लगता।', pronunciation: 'इश ग्लाउबे निश्ट।' },
  { id: 'ds-a1-123', level: LanguageLevel.A1, topic: 'Daily', german: 'Was ist passiert?', hindi: 'क्या हुआ?', pronunciation: 'वास इस्ट पा-सीर्ट?' },
  { id: 'ds-a1-124', level: LanguageLevel.A1, topic: 'Daily', german: 'Alles ist gut.', hindi: 'सब ठीक है।', pronunciation: 'आलेस इस्ट गुट।' },
  { id: 'ds-a1-125', level: LanguageLevel.A1, topic: 'Daily', german: 'Das macht nichts.', hindi: 'इससे कोई फर्क नहीं पड़ता।', pronunciation: 'डास माख़्ट निश्ट्स।' },
  { id: 'ds-a1-126', level: LanguageLevel.A1, topic: 'Daily', german: 'Wie bitte?', hindi: 'क्षमा करें? (फिर से कहें)', pronunciation: 'वी बिट्टे?' },
  { id: 'ds-a1-127', level: LanguageLevel.A1, topic: 'Daily', german: 'Sprich bitte langsam.', hindi: 'कृपया धीरे बोलो।', pronunciation: 'श्प्रिश बिट्टे लांग-ज़ाम।' },
  { id: 'ds-a1-128', level: LanguageLevel.A1, topic: 'Daily', german: 'Schreib das bitte auf.', hindi: 'कृपया इसे लिख लें।', pronunciation: 'शराइब डास बिट्टे आउफ़।' },
  { id: 'ds-a1-129', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich habe das vergessen.', hindi: 'मैं यह भूल गया।', pronunciation: 'इश हाबे डास फ़ेर-गेस्सन।' },
  { id: 'ds-a1-130', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich erinnere mich.', hindi: 'मुझे याद है।', pronunciation: 'इश एर-इन-ने-रे मिश।' },
  { id: 'ds-a1-131', level: LanguageLevel.A1, topic: 'Daily', german: 'Das ist mein Auto.', hindi: 'यह मेरी कार है।', pronunciation: 'डास इस्ट माइन आउ-तो।' },
  { id: 'ds-a1-132', level: LanguageLevel.A1, topic: 'Daily', german: 'Wo ist der Schlüssel?', hindi: 'चाबी कहाँ है?', pronunciation: 'वो इस्ट डेर श्ल्यूस-सेल?' },
  { id: 'ds-a1-133', level: LanguageLevel.A1, topic: 'Daily', german: 'Die Tür ist offen.', hindi: 'दरवाजा खुला है।', pronunciation: 'डी ट्यूर इस्ट ऑफ-फ़न।' },
  { id: 'ds-a1-134', level: LanguageLevel.A1, topic: 'Daily', german: 'Die Tür ist zu.', hindi: 'दरवाजा बंद है।', pronunciation: 'डी ट्यूर इस्ट त्सू।' },
  { id: 'ds-a1-135', level: LanguageLevel.A1, topic: 'Daily', german: 'Das Licht ist an.', hindi: 'लाइट चालू है।', pronunciation: 'डास लिश्ट इस्ट आन।' },
  { id: 'ds-a1-136', level: LanguageLevel.A1, topic: 'Daily', german: 'Das Licht ist aus.', hindi: 'लाइट बंद है।', pronunciation: 'डास लिश्ट इस्ट आउस।' },
  { id: 'ds-a1-137', level: LanguageLevel.A1, topic: 'Daily', german: 'Es ist warm.', hindi: 'गर्मी है।', pronunciation: 'एस इस्ट वारम।' },
  { id: 'ds-a1-138', level: LanguageLevel.A1, topic: 'Daily', german: 'Es ist kalt.', hindi: 'ठंड है।', pronunciation: 'एस इस्ट काल्ट।' },
  { id: 'ds-a1-139', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich mag dich.', hindi: 'मैं तुम्हें पसंद करता हूँ।', pronunciation: 'इश माग डिश।' },
  { id: 'ds-a1-140', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich liebe dich.', hindi: 'मैं तुमसे प्यार करता हूँ।', pronunciation: 'इश लीबे डिश।' },
  { id: 'ds-a1-141', level: LanguageLevel.A1, topic: 'Daily', german: 'Gute Reise!', hindi: 'आपकी यात्रा सुखद हो!', pronunciation: 'गुटे राइ-ज़े!' },
  { id: 'ds-a1-142', level: LanguageLevel.A1, topic: 'Daily', german: 'Bis später!', hindi: 'बाद में मिलते हैं!', pronunciation: 'बिस श्पेटर!' },
  { id: 'ds-a1-143', level: LanguageLevel.A1, topic: 'Daily', german: 'Schönes Wochenende!', hindi: 'वीकेंड अच्छा रहे!', pronunciation: 'शोनस वो-ख़न-एन-डे!' },
  { id: 'ds-a1-144', level: LanguageLevel.A1, topic: 'Daily', german: 'Viel Erfolg!', hindi: 'सफलता मिले!', pronunciation: 'फ़ील एर-फ़ोल्ग!' },
  { id: 'ds-a1-145', level: LanguageLevel.A1, topic: 'Daily', german: 'Ich bin hier.', hindi: 'मैं यहाँ हूँ।', pronunciation: 'इश बिन हियर।' },
  { id: 'ds-a1-146', level: LanguageLevel.A1, topic: 'Daily', german: 'Du bist da.', hindi: 'तुम वहाँ हो।', pronunciation: 'डू बिस्ट डा।' },
  { id: 'ds-a1-147', level: LanguageLevel.A1, topic: 'Daily', german: 'Wir sind zusammen.', hindi: 'हम साथ हैं।', pronunciation: 'वीर ज़िन्ड त्सु-ज़ाम्मन।' },
  { id: 'ds-a1-148', level: LanguageLevel.A1, topic: 'Daily', german: 'Was ist das?', hindi: 'यह क्या है?', pronunciation: 'वास इस्ट डास?' },
  { id: 'ds-a1-149', level: LanguageLevel.A1, topic: 'Daily', german: 'Wer ist das?', hindi: 'यह कौन है?', pronunciation: 'वेर इस्ट डास?' },
  { id: 'ds-a1-150', level: LanguageLevel.A1, topic: 'Daily', german: 'Wo bist du?', hindi: 'तुम कहाँ हो?', pronunciation: 'वो बिस्ट डू?' },

  // A2: Elementary Conversations (151-250)
  { id: 'ds-a2-01', level: LanguageLevel.A2, topic: 'Travel', german: 'Ich möchte ein Ticket nach Berlin kaufen.', hindi: 'मैं बर्लिन के लिए एक टिकट खरीदना चाहता हूँ।', pronunciation: 'इश म्युश्टे आाइन टिक-केट नाख़ बर्लिन काउफ़न।' },
  { id: 'ds-a2-02', level: LanguageLevel.A2, topic: 'Travel', german: 'Wann fährt der nächste Zug?', hindi: 'अगली ट्रेन कब जाएगी?', pronunciation: 'वान फ़ेर्ट डेर नेख़-श्टे त्सूग?' },
  { id: 'ds-a2-03', level: LanguageLevel.A2, topic: 'Travel', german: 'Hat der Zug Verspätung?', hindi: 'क्या ट्रेन लेट है?', pronunciation: 'हाट डेर त्सूग फ़ेर-श्पेटुंग?' },
  { id: 'ds-a2-04', level: LanguageLevel.A2, topic: 'Travel', german: 'Wo kann ich umsteigen?', hindi: 'मैं ट्रेन कहाँ बदल सकता हूँ?', pronunciation: 'वो कान इश उम-श्टाइगन?' },
  { id: 'ds-a2-05', level: LanguageLevel.A2, topic: 'Travel', german: 'Ist dieser Platz noch frei?', hindi: 'क्या यह सीट खाली है?', pronunciation: 'इस्ट डी-ज़र प्लात्ज़ नोख़ फ़्राई?' },
  { id: 'ds-a2-06', level: LanguageLevel.A2, topic: 'Health', german: 'Ich habe einen Termin beim Arzt.', hindi: 'मेरा डॉक्टर के पास अपॉइंटमेंट है।', pronunciation: 'इश हाबे आाइनन टेर-मीन बाम आर्ट्ज़्ट।' },
  { id: 'ds-a2-07', level: LanguageLevel.A2, topic: 'Health', german: 'Ich fühle mich nicht gut.', hindi: 'मुझे अच्छा महसूस नहीं हो रहा है।', pronunciation: 'इश फ़्यू-ले मिश निश्ट गुट।' },
  { id: 'ds-a2-08', level: LanguageLevel.A2, topic: 'Health', german: 'Ich habe Fieber und Husten.', hindi: 'मुझे बुखार और खांसी है।', pronunciation: 'इश हाबे फ़ी-बर उंट हुस्टन।' },
  { id: 'ds-a2-09', level: LanguageLevel.A2, topic: 'Health', german: 'Gute Besserung wünsche ich dir.', hindi: 'मैं तुम्हारे जल्द स्वस्थ होने की कामना करता हूँ।', pronunciation: 'गुटे बेस-से-रुंग वुन्शे इश डियर।' },
  { id: 'ds-a2-10', level: LanguageLevel.A2, topic: 'Health', german: 'Ich muss diese Medikamente nehmen.', hindi: 'मुझे ये दवाइयाँ लेनी होंगी।', pronunciation: 'इश मुस डी-ज़े मे-डी-का-में-टे ने-मन।' },
  { id: 'ds-a2-11', level: LanguageLevel.A2, topic: 'Shopping', german: 'Kann ich mit Karte zahlen?', hindi: 'क्या मैं कार्ड से भुगतान कर सकता हूँ?', pronunciation: 'कान इश मिट कार-टे त्सा-लन?' },
  { id: 'ds-a2-12', level: LanguageLevel.A2, topic: 'Shopping', german: 'Ich suche ein Geschenk für meine Schwester.', hindi: 'मैं अपनी बहन के लिए एक उपहार ढूंढ रहा हूँ।', pronunciation: 'इश ज़ूख़े आाइन गे-शेन्क फ़्युर माइने श्वेस्टर।' },
  { id: 'ds-a2-13', level: LanguageLevel.A2, topic: 'Shopping', german: 'Haben Sie das auch in einer anderen Größe?', hindi: 'क्या आपके पास यह किसी अन्य साइज में भी है?', pronunciation: 'हाबन ज़ी डास आउख़ इन आइ-नर आन-डे-रन ग्रोज़े?' },
  { id: 'ds-a2-14', level: LanguageLevel.A2, topic: 'Shopping', german: 'Wo ist die Umkleidekabine?', hindi: 'ट्रायल रूम कहाँ है?', pronunciation: 'वो इस्ट डी उम-क्लाइ-डे-का-बी-ने?' },
  { id: 'ds-a2-15', level: LanguageLevel.A2, topic: 'Shopping', german: 'Das steht dir sehr gut.', hindi: 'यह तुम पर बहुत अच्छा लग रहा है।', pronunciation: 'डास श्टेट डियर ज़ेयर गुट।' },
  { id: 'ds-a2-16', level: LanguageLevel.A2, topic: 'Work', german: 'Was machst du beruflich?', hindi: 'तुम पेशे से क्या करते हो?', pronunciation: 'वास माख़स्ट डू बे-रूफ़-लिश?' },
  { id: 'ds-a2-17', level: LanguageLevel.A2, topic: 'Work', german: 'Ich arbeite als Ingenieur.', hindi: 'मैं एक इंजीनियर के रूप में काम करता हूँ।', pronunciation: 'इश आर-बाई-टे आल्स इन-गे-न्युर।' },
  { id: 'ds-a2-18', level: LanguageLevel.A2, topic: 'Work', german: 'Mein Job ist stressig, aber interessant.', hindi: 'मेरा काम तनावपूर्ण है, लेकिन दिलचस्प है।', pronunciation: 'माइन जॉब इस्ट श्ट्रे-सिग, आ-बर इन-टे-रे-सान्ट।' },
  { id: 'ds-a2-19', level: LanguageLevel.A2, topic: 'Work', german: 'Ich habe heute viele Besprechungen.', hindi: 'आज मेरी कई मीटिंग्स हैं।', pronunciation: 'इश हाबे हॉइ-टे फ़ी-ले बे-श्प्रे-शुन्गन।' },
  { id: 'ds-a2-20', level: LanguageLevel.A2, topic: 'Work', german: 'Wann hast du Feierabend?', hindi: 'तुम्हारी छुट्टी कब होती है?', pronunciation: 'वान हास्ट डू फ़ाय-अर-आबेंड?' },
  { id: 'ds-a2-21', level: LanguageLevel.A2, topic: 'Home', german: 'Ich suche eine Wohnung in der Stadt.', hindi: 'मैं शहर में एक अपार्टमेंट ढूंढ रहा हूँ।', pronunciation: 'इश ज़ूख़े आइने वो-नुंग इन डेर श्टाट।' },
  { id: 'ds-a2-22', level: LanguageLevel.A2, topic: 'Home', german: 'Wie hoch ist die Miete?', hindi: 'किराया कितना है?', pronunciation: 'वी होख़ इस्ट डी मी-टे?' },
  { id: 'ds-a2-23', level: LanguageLevel.A2, topic: 'Home', german: 'Die Wohnung hat einen Balkon.', hindi: 'अपार्टमेंट में एक बालकनी है।', pronunciation: 'डी वो-नुंग हाट आाइनन बाल-कोन।' },
  { id: 'ds-a2-24', level: LanguageLevel.A2, topic: 'Home', german: 'Ich muss die Küche aufräumen.', hindi: 'मुझे किचन साफ करना होगा।', pronunciation: 'इश मुस डी क्यू-शे आउफ़-रॉय-मन।' },
  { id: 'ds-a2-25', level: LanguageLevel.A2, topic: 'Home', german: 'Komm doch mal vorbei!', hindi: 'कभी घर आओ!', pronunciation: 'कोम्म डोख़ माल फ़ोर-बाई!' },
  { id: 'ds-a2-26', level: LanguageLevel.A2, topic: 'Leisure', german: 'Was machst du in deiner Freizeit?', hindi: 'तुम अपने खाली समय में क्या करते हो?', pronunciation: 'वास माख़स्ट डू इन डाइ-नर फ़्राई-त्साइट?' },
  { id: 'ds-a2-27', level: LanguageLevel.A2, topic: 'Leisure', german: 'Ich höre gerne Musik und lese Bücher.', hindi: 'मुझे संगीत सुनना और किताबें पढ़ना पसंद है।', pronunciation: 'इश हुरे गेर्ने मु-ज़ीक उंट ले-ज़े ब्यू-शेर।' },
  { id: 'ds-a2-28', level: LanguageLevel.A2, topic: 'Leisure', german: 'Hast du Lust, ins Kino zu gehen?', hindi: 'क्या तुम्हारा सिनेमा जाने का मन है?', pronunciation: 'हास्ट डू लुस्ट, इन्स की-नो त्सू गे-हेन?' },
  { id: 'ds-a2-29', level: LanguageLevel.A2, topic: 'Leisure', german: 'Ich spiele am Wochenende Fußball.', hindi: 'मैं वीकेंड पर फुटबॉल खेलता हूँ।', pronunciation: 'इश श्पी-ले आम वो-खन-एन-डे फ़ूस-बाल।' },
  { id: 'ds-a2-30', level: LanguageLevel.A2, topic: 'Leisure', german: 'Das war ein toller Ausflug.', hindi: 'वह एक बेहतरीन ट्रिप थी।', pronunciation: 'डास वार आाइन टोल्-लर आउस-फ़्लूग।' },
  { id: 'ds-a2-31', level: LanguageLevel.A2, topic: 'Social', german: 'Entschuldigung, wie komme ich zum Museum?', hindi: 'माफ कीजिए, मैं म्यूजियम कैसे जाऊं?', pronunciation: 'एन्ट-शुल-डि-गुंग, वी कोम्मे इश त्सुम मु-ज़े-उम?' },
  { id: 'ds-a2-32', level: LanguageLevel.A2, topic: 'Social', german: 'Gehen Sie geradeaus und dann links.', hindi: 'सीधे जाएं और फिर बाएं मुड़ें।', pronunciation: 'गे-हन ज़ी गे-रा-डे-आउस उंट डान लिंक-स।' },
  { id: 'ds-a2-33', level: LanguageLevel.A2, topic: 'Social', german: 'Können Sie mir auf der Karte zeigen, wo wir sind?', hindi: 'क्या आप मुझे मैप पर दिखा सकते हैं कि हम कहाँ हैं?', pronunciation: 'क्युन्नन ज़ी मियर आउफ़ डेर कार-टे त्साइ-गन, वो वीर ज़िन्ड?' },
  { id: 'ds-a2-34', level: LanguageLevel.A2, topic: 'Social', german: 'Vielen Dank für Ihre Hilfe.', hindi: 'आपकी मदद के लिए बहुत धन्यवाद।', pronunciation: 'फ़ील-अन डांक फ़्युर ई-रे हिल्फ़े।' },
  { id: 'ds-a2-35', level: LanguageLevel.A2, topic: 'Social', german: 'Gern geschehen.', hindi: 'आपका स्वागत है। (मेंशन नॉट)', pronunciation: 'गेर्न गे-शे-हन।' },
  { id: 'ds-a2-36', level: LanguageLevel.A2, topic: 'Opinions', german: 'Wie findest du diesen Film?', hindi: 'तुम्हें यह फिल्म कैसी लगी?', pronunciation: 'वी फ़िन-डेस्ट डू डी-ज़न फ़िल्म?' },
  { id: 'ds-a2-37', level: LanguageLevel.A2, topic: 'Opinions', german: 'Ich finde ihn sehr spannend.', hindi: 'मुझे यह बहुत रोमांचक लगी।', pronunciation: 'इश फ़िन-डे ईन ज़ेयर श्पान-नन्ड।' },
  { id: 'ds-a2-38', level: LanguageLevel.A2, topic: 'Opinions', german: 'Ich bin der gleichen Meinung.', hindi: 'मेरी भी यही राय है।', pronunciation: 'इश बिन डेर ग्लाइ-खन माई-नुंग।' },
  { id: 'ds-a2-39', level: LanguageLevel.A2, topic: 'Opinions', german: 'Das sehe ich anders.', hindi: 'मैं इसे अलग तरह से देखता हूँ।', pronunciation: 'डास ज़े-हे इश आन-डर्स।' },
  { id: 'ds-a2-40', level: LanguageLevel.A2, topic: 'Opinions', german: 'Das ist eine gute Idee.', hindi: 'यह एक अच्छा विचार है।', pronunciation: 'डास इस्ट आइने गु-टे ई-डे।' },
  { id: 'ds-a2-41', level: LanguageLevel.A2, topic: 'Food', german: 'Könnten wir bitte bestellen?', hindi: 'क्या हम ऑर्डर दे सकते हैं?', pronunciation: 'क्युन्टन वीर बिट्टे बे-श्टेल्लन?' },
  { id: 'ds-a2-42', level: LanguageLevel.A2, topic: 'Food', german: 'Ich hätte gerne das Schnitzel.', hindi: 'मुझे श्नीत्ज़ेल चाहिए।', pronunciation: 'इश हेट्टे गेर्ने डास श्नी-त्सेल।' },
  { id: 'ds-a2-43', level: LanguageLevel.A2, topic: 'Food', german: 'Hat es Ihnen geschmeckt?', hindi: 'क्या आपको खाना पसंद आया?', pronunciation: 'हाट एस ईनन गे-श्मेक्ट?' },
  { id: 'ds-a2-44', level: LanguageLevel.A2, topic: 'Food', german: 'Zahlen wir getrennt oder zusammen?', hindi: 'क्या हम अलग-अलग भुगतान करें या साथ में?', pronunciation: 'त्सा-लन वीर गे-ट्रेन्ट ओ-डर त्सु-ज़ाम्मन?' },
  { id: 'ds-a2-45', level: LanguageLevel.A2, topic: 'Food', german: 'Stimmt so.', hindi: 'चेंज रख लीजिए। (टिप)', pronunciation: 'श्टिम्म्ट ज़ो।' },
  { id: 'ds-a2-46', level: LanguageLevel.A2, topic: 'Weather', german: 'Morgen soll es regnen.', hindi: 'कल बारिश होने की संभावना है।', pronunciation: 'मोर-गन ज़ोल एस रेग्-नन।' },
  { id: 'ds-a2-47', level: LanguageLevel.A2, topic: 'Weather', german: 'Gestern war es sehr heiß.', hindi: 'कल बहुत गर्मी थी।', pronunciation: 'गे-स्टर्न वार एस ज़ेयर हाईस।' },
  { id: 'ds-a2-48', level: LanguageLevel.A2, topic: 'Weather', german: 'Im Winter schneit es oft.', hindi: 'सर्दियों में अक्सर बर्फ गिरती है।', pronunciation: 'इम विन-टर श्नाइट एस ऑफ्ट।' },
  { id: 'ds-a2-49', level: LanguageLevel.A2, topic: 'Weather', german: 'Die Luft ist heute sehr trocken.', hindi: 'आज हवा बहुत शुष्क है।', pronunciation: 'डी लुफ़्ट इस्ट हॉइ-टे ज़ेयर ट्रो-कन।' },
  { id: 'ds-a2-50', level: LanguageLevel.A2, topic: 'Weather', german: 'Es wird kühler.', hindi: 'मौसम ठंडा हो रहा है।', pronunciation: 'एस विर्ड क्यू-लर।' },

  // A2: More Elementary (201-250)
  { id: 'ds-a2-51', level: LanguageLevel.A2, topic: 'Daily', german: 'Kannst du mir bitte helfen?', hindi: 'क्या आप कृपया मेरी मदद कर सकते हैं?', pronunciation: 'कान्स्ट डू मियर बिट्टे हेल्प़न?' },
  { id: 'ds-a2-52', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich habe mein Handy vergessen.', hindi: 'मैं अपना मोबाइल भूल गया हूँ।', pronunciation: 'इश हाबे माइन हेन्डी फ़ेर-गेस्सन।' },
  { id: 'ds-a2-53', level: LanguageLevel.A2, topic: 'Daily', german: 'Wir treffen uns vor dem Kino.', hindi: 'हम सिनेमा के सामने मिलते हैं।', pronunciation: 'वीर ट्रेफ़्फ़न उन्स फ़ोर डेम की-नो।' },
  { id: 'ds-a2-54', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich rufe dich später an.', hindi: 'मैं तुम्हें बाद में कॉल करता हूँ।', pronunciation: 'इश रूफ़े डिश श्पेटर आन। ' },
  { id: 'ds-a2-55', level: LanguageLevel.A2, topic: 'Daily', german: 'Das habe ich nicht gewusst.', hindi: 'मुझे यह नहीं पता था।', pronunciation: 'डास हाबे इश निश्ट गे-वुस्ट।' },
  { id: 'ds-a2-56', level: LanguageLevel.A2, topic: 'Daily', german: 'Kommst du zur Party?', hindi: 'क्या तुम पार्टी में आ रहे हो?', pronunciation: 'कोम्मस्ट डू त्सुर पार्टी?' },
  { id: 'ds-a2-57', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich muss heute länger arbeiten.', hindi: 'मुझे आज देर तक काम करना है।', pronunciation: 'इश मुस हॉइ-टे लेंगर आर-बाई-टन।' },
  { id: 'ds-a2-58', level: LanguageLevel.A2, topic: 'Daily', german: 'Kannst du das bitte wiederholen?', hindi: 'क्या आप कृपया इसे दोहरा सकते हैं?', pronunciation: 'कान्स्ट डू डास बिट्टे वीडर-होलन?' },
  { id: 'ds-a2-59', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich habe keine Ahnung.', hindi: 'मुझे कोई अंदाजा नहीं है।', pronunciation: 'इश हाबे काइने आ-नुंग।' },
  { id: 'ds-a2-60', level: LanguageLevel.A2, topic: 'Daily', german: 'Was meinst du damit?', hindi: 'तुम्हारा इससे क्या मतलब है?', pronunciation: 'वास माइन्स्ट डू डा-मिट?' },
  { id: 'ds-a2-61', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich bin spät dran.', hindi: 'मुझे देर हो रही है।', pronunciation: 'इश बिन श्पेट ड्रान।' },
  { id: 'ds-a2-62', level: LanguageLevel.A2, topic: 'Daily', german: 'Geben Sie mir bitte Bescheid.', hindi: 'कृपया मुझे सूचित करें।', pronunciation: 'गेबन ज़ी मियर बिट्टे बे-शाइड।' },
  { id: 'ds-a2-63', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich freue mich darauf.', hindi: 'मैं इसका इंतजार कर रहा हूँ।', pronunciation: 'इश फ़्रॉइ-ये मिश डा-राउफ़।' },
  { id: 'ds-a2-64', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist mir egal.', hindi: 'मुझे इससे कोई फर्क नहीं पड़ता।', pronunciation: 'डास इस्ट मियर ए-गाल।' },
  { id: 'ds-a2-65', level: LanguageLevel.A2, topic: 'Daily', german: 'Bist du mit dem Auto da?', hindi: 'क्या तुम कार से आए हो?', pronunciation: 'बिस्ट डू मिट डेम आउ-तो डा?' },
  { id: 'ds-a2-66', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich fahre mit dem Bus.', hindi: 'मैं बस से जा रहा हूँ।', pronunciation: 'इश फ़ारे मिट डेम बुस।' },
  { id: 'ds-a2-67', level: LanguageLevel.A2, topic: 'Daily', german: 'Wie lange dauert die Fahrt?', hindi: 'यात्रा में कितना समय लगता है?', pronunciation: 'वी लांगे डाउ-अर्ट डी फ़ार्ट?' },
  { id: 'ds-a2-68', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich bin in zehn Minuten da.', hindi: 'मैं दस मिनट में वहाँ पहुँच जाऊंगा।', pronunciation: 'इश बिन इन त्सेन मि-नू-टन डा।' },
  { id: 'ds-a2-69', level: LanguageLevel.A2, topic: 'Daily', german: 'Wo hast du das gekauft?', hindi: 'तुमने यह कहाँ से खरीदा?', pronunciation: 'वो हास्ट डू डास गे-काउफ़्ट?' },
  { id: 'ds-a2-70', level: LanguageLevel.A2, topic: 'Daily', german: 'Das war sehr günstig.', hindi: 'यह बहुत सस्ता था।', pronunciation: 'डास वार ज़ेयर ग्युन्स-टिश।' },
  { id: 'ds-a2-71', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich lerne jeden Tag Deutsch.', hindi: 'मैं हर दिन जर्मन सीखता हूँ।', pronunciation: 'इश लेर्ने ये-डन टाग डॉयच।' },
  { id: 'ds-a2-72', level: LanguageLevel.A2, topic: 'Daily', german: 'Mein Deutsch wird immer besser.', hindi: 'मेरी जर्मन बेहतर होती जा रही है।', pronunciation: 'माइन डॉयच विर्ड इम-मर बेस-सर।' },
  { id: 'ds-a2-73', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich verstehe fast alles.', hindi: 'मुझे लगभग सब समझ आता है।', pronunciation: 'इश फ़ेर-श्टे-हे फ़ास्ट आ-लेस।' },
  { id: 'ds-a2-74', level: LanguageLevel.A2, topic: 'Daily', german: 'Kannst du mir das Wort erklären?', hindi: 'क्या तुम मुझे इस शब्द का अर्थ समझा सकते हो?', pronunciation: 'कान्स्ट डू मियर डास वोर्ट एर-क्ले-रन?' },
  { id: 'ds-a2-75', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich habe den Text gelesen.', hindi: 'मैंने टेक्स्ट पढ़ लिया है।', pronunciation: 'इश हाबे डेन टेक्स्ट गे-ले-ज़न।' },
  { id: 'ds-a2-76', level: LanguageLevel.A2, topic: 'Daily', german: 'Wir sollten mehr üben.', hindi: 'हमें और अभ्यास करना चाहिए।', pronunciation: 'वीर ज़ोल-टन मेयर यू-बन।' },
  { id: 'ds-a2-77', level: LanguageLevel.A2, topic: 'Daily', german: 'Was hast du gestern gemacht?', hindi: 'तुमने कल क्या किया?', pronunciation: 'वास हास्ट डू गे-स्टर्न गे-माख़्ट?' },
  { id: 'ds-a2-78', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich war bei meinen Eltern.', hindi: 'मैं अपने माता-पिता के पास था।', pronunciation: 'इश वार बाई माइ-नन एल्टर्न।' },
  { id: 'ds-a2-79', level: LanguageLevel.A2, topic: 'Daily', german: 'Hast du schon gegessen?', hindi: 'क्या तुमने खाना खा लिया है?', pronunciation: 'हास्ट डू शोन गे-गेस्सन?' },
  { id: 'ds-a2-80', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich koche heute Abend für uns.', hindi: 'मैं आज शाम हमारे लिए खाना बना रहा हूँ।', pronunciation: 'इश कोख़े हॉइ-टे आबेंड फ़्युर उन्स।' },
  { id: 'ds-a2-81', level: LanguageLevel.A2, topic: 'Daily', german: 'Wie war dein Tag?', hindi: 'तुम्हारा दिन कैसा रहा?', pronunciation: 'वी वार डाइन टाग?' },
  { id: 'ds-a2-82', level: LanguageLevel.A2, topic: 'Daily', german: 'Es war ein anstrengender Tag.', hindi: 'यह एक थकान भरा दिन था।', pronunciation: 'एस वार आाइन आन-श्ट्रेन-गेन-डर टाग।' },
  { id: 'ds-a2-83', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich muss mich ausruhen.', hindi: 'मुझे आराम करना होगा।', pronunciation: 'इश मुस मिश आउस-रू-अन।' },
  { id: 'ds-a2-84', level: LanguageLevel.A2, topic: 'Daily', german: 'Schlaf gut!', hindi: 'अच्छी नींद लो!', pronunciation: 'श्लाफ़ गुट!' },
  { id: 'ds-a2-85', level: LanguageLevel.A2, topic: 'Daily', german: 'Wir sehen uns morgen.', hindi: 'हम कल मिलते हैं।', pronunciation: 'वीर ज़े-हन उन्स मोर-गन।' },
  { id: 'ds-a2-86', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist eine Überraschung.', hindi: 'यह एक सरप्राइज है।', pronunciation: 'डास इस्ट आइने यू-बर-रा-शुंग।' },
  { id: 'ds-a2-87', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich bin stolz auf dich.', hindi: 'मुझे तुम पर गर्व है।', pronunciation: 'इश बिन श्टोल्ट्ज़ आउफ़ डिश।' },
  { id: 'ds-a2-88', level: LanguageLevel.A2, topic: 'Daily', german: 'Mach dir keine Sorgen.', hindi: 'चिंता मत करो।', pronunciation: 'माख़ डियर काइने ज़ोर-गन।' },
  { id: 'ds-a2-89', level: LanguageLevel.A2, topic: 'Daily', german: 'Alles wird gut.', hindi: 'सब ठीक हो जाएगा।', pronunciation: 'आ-लेस विर्ड गुट।' },
  { id: 'ds-a2-90', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist unglaublich.', hindi: 'यह अविश्वसनीय है।', pronunciation: 'डास इस्ट उन-ग्लाउब-लिश।' },
  { id: 'ds-a2-91', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich danke dir vom Herzen.', hindi: 'मैं तुम्हें दिल से धन्यवाद देता हूँ।', pronunciation: 'इश डांके डियर फ़ोम हर्ट्ज़-अन।' },
  { id: 'ds-a2-92', level: LanguageLevel.A2, topic: 'Daily', german: 'Können wir uns duzen?', hindi: 'क्या हम एक-दूसरे को "तू" कह सकते हैं?', pronunciation: 'क्युन्नन वीर उन्स डू-त्सन?' },
  { id: 'ds-a2-93', level: LanguageLevel.A2, topic: 'Daily', german: 'Das habe ich schon mal gehört.', hindi: 'मैंने यह पहले सुना है।', pronunciation: 'डास हाबे इश शोन माल गे-होर्ट।' },
  { id: 'ds-a2-94', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich bin deiner Meinung.', hindi: 'मैं तुम्हारी बात से सहमत हूँ।', pronunciation: 'इश बिन डाइ-नर माई-नुंग।' },
  { id: 'ds-a2-95', level: LanguageLevel.A2, topic: 'Daily', german: 'Lass uns anfangen.', hindi: 'चलो शुरू करते हैं।', pronunciation: 'लास उन्स आन-फ़ांगन।' },
  { id: 'ds-a2-96', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich habe mich verspätet.', hindi: 'मुझे देर हो गई।', pronunciation: 'इश हाबे मिश फ़ेर-श्टे-पेट।' },
  { id: 'ds-a2-97', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist eine Ausnahme.', hindi: 'यह एक अपवाद है।', pronunciation: 'डास इस्ट आइने आउस-ना-मे।' },
  { id: 'ds-a2-98', level: LanguageLevel.A2, topic: 'Daily', german: 'Viel Vergnügen!', hindi: 'आनंद लें!', pronunciation: 'फ़ील फ़ेर-ग्न्यू-गन!' },
  { id: 'ds-a2-99', level: LanguageLevel.A2, topic: 'Daily', german: 'Wir haben viel Spaß zusammen.', hindi: 'हम साथ में बहुत मजे करते हैं।', pronunciation: 'वीर हाबन फ़ील श्पास त्सु-ज़ाम्मन।' },
  { id: 'ds-a2-100', level: LanguageLevel.A2, topic: 'Daily', german: 'Es war mir ein Vergnügen.', hindi: 'मुझे खुशी हुई।', pronunciation: 'एस वार मियर आाइन फ़ेर-ग्न्यू-गन।' },

  // B1: Intermediate Discussions (251-350)
  { id: 'ds-b1-01', level: LanguageLevel.B1, topic: 'Environment', german: 'Wir müssen mehr für den Umweltschutz tun.', hindi: 'हमें पर्यावरण संरक्षण के लिए और अधिक करना चाहिए।', pronunciation: 'वीर म्यूस-सन मेयर फ़्युर डेन उम-वेल्ट-शुत्ज़ टून।' },
  { id: 'ds-b1-02', level: LanguageLevel.B1, topic: 'Environment', german: 'Plastikmüll ist ein großes Problem für die Meere.', hindi: 'प्लास्टिक कचरा समुद्रों के लिए एक बड़ी समस्या है।', pronunciation: 'प्लास-टिक-म्यूल इस्ट आाइन ग्रोज़स प्रो-ब्लेम फ़्युर डी मे-रे।' },
  { id: 'ds-b1-03', level: LanguageLevel.B1, topic: 'Environment', german: 'Erneuerbare Energien sind die Zukunft.', hindi: 'नवीकरणीय ऊर्जा भविष्य है।', pronunciation: 'एर-नॉय-अर-बा-रे ए-नेर-गीन ज़िन्ड डी त्सू-कुन्फ़्ट।' },
  { id: 'ds-b1-04', level: LanguageLevel.B1, topic: 'Technology', german: 'Die künstliche Intelligenz wird unseren Alltag verändern.', hindi: 'आर्टिफिशियल इंटेलिजेंस हमारी दिनचर्या को बदल देगी।', pronunciation: 'डी कुन्स्ट-ली-शे इन-टेली-गेन्ट्स विर्ड उन्स-रन आल्ट-टाग फ़ेर-एन-डेर्न।' },
  { id: 'ds-b1-05', level: LanguageLevel.B1, topic: 'Technology', german: 'Ich nutze soziale Medien, um mit Freunden in Kontakt zu bleiben.', hindi: 'मैं दोस्तों के संपर्क में रहने के लिए सोशल मीडिया का उपयोग करता हूँ।', pronunciation: 'इश नुट्-त्से ज़ोत्-स्या-ले मे-ड्यन, उम मिट फ़्रॉइन-डन इन कोन्-टाक्ट त्सू ब्लाइ-बन।' },
  { id: 'ds-b1-06', level: LanguageLevel.B1, topic: 'Work', german: 'Ich möchte mich beruflich weiterentwickeln.', hindi: 'मैं पेशेवर रूप से आगे बढ़ना चाहता हूँ।', pronunciation: 'इश म्युश्टे मिश बे-रूफ़-लिश वाइ-टर-एन-ट्विक-कन।' },
  { id: 'ds-b1-07', level: LanguageLevel.B1, topic: 'Work', german: 'Flexible Arbeitszeiten sind mir sehr wichtig.', hindi: 'मेरे लिए लचीले काम के घंटे बहुत महत्वपूर्ण हैं।', pronunciation: 'फ़्लेक-सी-बले आर-बाइट्स-त्साइटन ज़िन्ड मियर ज़ेयर विश्टिश।' },
  { id: 'ds-b1-08', level: LanguageLevel.B1, topic: 'Work', german: 'Homeoffice bietet viele Vorteile, aber auch Nachteile.', hindi: 'वर्क फ्रॉम होम के कई फायदे हैं, लेकिन नुकसान भी हैं।', pronunciation: 'होम-ऑफिस बी-टैट फ़ी-ले फ़ोर-टायले, आ-बर आउख़ नाख़-टायले।' },
  { id: 'ds-b1-09', level: LanguageLevel.B1, topic: 'Society', german: 'Die Integration von Zuwanderern ist eine wichtige Aufgabe.', hindi: 'प्रवासियों का एकीकरण एक महत्वपूर्ण कार्य है।', pronunciation: 'डी इन-टे-ग्रा-त्स्योन फ़ोन त्सू-वान-डे-रर्न इस्ट आइने विश्टि-गे आउफ़-गा-बे।' },
  { id: 'ds-b1-10', level: LanguageLevel.B1, topic: 'Society', german: 'Bildung sollte für alle Menschen zugänglich sein.', hindi: 'शिक्षा सभी लोगों के लिए सुलभ होनी चाहिए।', pronunciation: 'बिल-डुंग ज़ोल-टे फ़्युर आ-ले मेन-शन त्सू-गेंग्-लिश ज़ाइन।' },
  { id: 'ds-b1-11', level: LanguageLevel.B1, topic: 'Health', german: 'Eine gesunde Ernährung ist die Basis für Wohlbefinden.', hindi: 'स्वस्थ आहार खुशहाली का आधार है।', pronunciation: 'आइने गे-ज़ुन-डे एर-ने-रुंग इस्ट डी बा-ज़िस फ़्युर वोहल-बे-फ़िन-डन।' },
  { id: 'ds-b1-12', level: LanguageLevel.B1, topic: 'Health', german: 'Regelmäßiger Sport hilft gegen Stress.', hindi: 'नियमित खेल तनाव के खिलाफ मदद करता है।', pronunciation: 'रे-गल-मे-सि-गर श्पोर्ट हिल्फ़्ट गे-गन श्ट्रेस।' },
  { id: 'ds-b1-13', level: LanguageLevel.B1, topic: 'Culture', german: 'Deutschland hat eine reiche kulturelle Tradition.', hindi: 'जर्मनी की एक समृद्ध सांस्कृतिक परंपरा है।', pronunciation: 'डॉयच-लैंड हाट आइने राइ-शे कुल-तु-रेल्-ले ट्रा-डी-त्स्योन।' },
  { id: 'ds-b1-14', level: LanguageLevel.B1, topic: 'Culture', german: 'Ich interessiere mich für die deutsche Geschichte.', hindi: 'मेरी जर्मन इतिहास में रुचि है।', pronunciation: 'इश इन-टे-रे-सी-रे मिश फ़्युर डी डॉय-शे गे-शिश-टे।' },
  { id: 'ds-b1-15', level: LanguageLevel.B1, topic: 'Travel', german: 'Reisen erweitert den Horizont.', hindi: 'यात्रा दृष्टिकोण का विस्तार करती है।', pronunciation: 'राइ-ज़न एर-वाइ-टर्ट डेन हो-री-त्सोन्ट।' },
  { id: 'ds-b1-16', level: LanguageLevel.B1, topic: 'Opinions', german: 'Meiner Meinung nach sollten wir mehr investieren.', hindi: 'मेरी राय में हमें और अधिक निवेश करना चाहिए।', pronunciation: 'माइ-नर माई-नुंग नाख़ ज़ोल-टन वीर मेयर इन-वेस-टी-रन।' },
  { id: 'ds-b1-17', level: LanguageLevel.B1, topic: 'Opinions', german: 'Ich bin fest davon überzeugt, dass das klappt.', hindi: 'मुझे पूरा विश्वास है कि यह काम करेगा।', pronunciation: 'इश बिन फ़ेस्ट डा-फ़ोन यू-बर-त्ज़ॉयग्ट, डास डास क्लाप्प्ट।' },
  { id: 'ds-b1-18', level: LanguageLevel.B1, topic: 'Opinions', german: 'Einerseits ist es gut, andererseits riskant.', hindi: 'एक तरफ यह अच्छा है, दूसरी तरफ जोखिम भरा है।', pronunciation: 'आइ-नर-ज़ाइट्स इस्ट एस गुट, आन-डे-रर-ज़ाइट्स रिस-कान्ट।' },
  { id: 'ds-b1-19', level: LanguageLevel.B1, topic: 'Opinions', german: 'Das kommt ganz auf die Situation an.', hindi: 'यह पूरी तरह से स्थिति पर निर्भर करता है।', pronunciation: 'डास कोम्म्ट गांत्ज़ आउफ़ डी सी-तु-आ-त्स्योन आन।' },
  { id: 'ds-b1-20', level: LanguageLevel.B1, topic: 'Opinions', german: 'Ich stimme dir voll und ganz zu.', hindi: 'मैं तुमसे पूरी तरह सहमत हूँ।', pronunciation: 'इश श्टिम्-मे डियर फ़ोल उंट गांत्ज़ त्सू।' },
  { id: 'ds-b1-21', level: LanguageLevel.B1, topic: 'Education', german: 'Lebenslanges Lernen ist heutzutage unerlässlich.', hindi: 'आजकल आजीवन सीखना अनिवार्य है।', pronunciation: 'ले-बन्स-लां-गस लेर-नन इस्ट हॉइ-त्सू-टा-गे उन-एर-लेस-लिश।' },
  { id: 'ds-b1-22', level: LanguageLevel.B1, topic: 'Education', german: 'Er hat ein Stipendium für sein Studium erhalten.', hindi: 'उसे अपनी पढ़ाई के लिए स्कॉलरशिप मिली है।', pronunciation: 'एर हाट आाइन श्टि-पेन-ड्यम फ़्युर ज़ाइन श्टु-ड्यम एर-हाल-टन।' },
  { id: 'ds-b1-23', level: LanguageLevel.B1, topic: 'Career', german: 'Sie hat sich auf die Stelle als Managerin beworben.', hindi: 'उसने मैनेजर के पद के लिए आवेदन किया है।', pronunciation: 'ज़ी हाट मिश आउफ़ डी श्टेल्-ले आल्स मा-ने-जे-रिन बे-वोर-बन।' },
  { id: 'ds-b1-24', level: LanguageLevel.B1, topic: 'Career', german: 'Das Vorstellungsgespräch verlief sehr positiv.', hindi: 'इंटरव्यू बहुत सकारात्मक रहा।', pronunciation: 'डास फ़ोर-श्टे-लुंग्स-गे-श्प्रेश फ़ेर-लीफ़ ज़ेयर पो-ज़ी-टीव।' },
  { id: 'ds-b1-25', level: LanguageLevel.B1, topic: 'Economy', german: 'Die wirtschaftliche Lage verbessert sich langsam.', hindi: 'आर्थिक स्थिति में धीरे-धीरे सुधार हो रहा है।', pronunciation: 'डी विर्ट-शाफ़्ट-लिशे ला-गे फ़ेर-बेस-सर्ट मिश लांग-ज़ाम।' },
  { id: 'ds-b1-26', level: LanguageLevel.B1, topic: 'Politics', german: 'Die Regierung plant eine Reform des Steuersystems.', hindi: 'सरकार टैक्स प्रणाली में सुधार की योजना बना रही है।', pronunciation: 'डी रे-गी-रुंग प्लान्ट आइने रे-फ़ोर्म डेस श्टॉयर-सिस-टेम्स।' },
  { id: 'ds-b1-27', level: LanguageLevel.B1, topic: 'Law', german: 'Jeder Bürger hat Rechte und Pflichten.', hindi: 'हर नागरिक के अधिकार और कर्तव्य होते हैं।', pronunciation: 'ये-डर बुर-गर हाट रेश-टे उंट फ़्लिश-टन।' },
  { id: 'ds-b1-28', level: LanguageLevel.B1, topic: 'Media', german: 'Die Pressefreiheit ist ein hohes Gut.', hindi: 'प्रेस की स्वतंत्रता एक बड़ी संपत्ति है।', pronunciation: 'डी प्रेस्से-फ़्राई-हाइट इस्ट आाइन हो-अस गुट।' },
  { id: 'ds-b1-29', level: LanguageLevel.B1, topic: 'Future', german: 'Ich mache mir Gedanken über meine berufliche Zukunft.', hindi: 'मैं अपने पेशेवर भविष्य के बारे में सोच रहा हूँ।', pronunciation: 'इश मा-खे मियर गे-डान-कन यू-बर माइने बे-रूफ़-लिशे त्सू-कुन्फ़्ट।' },
  { id: 'ds-b1-30', level: LanguageLevel.B1, topic: 'Future', german: 'Es gibt viele Möglichkeiten, sich zu spezialisieren.', hindi: 'विशेषज्ञता हासिल करने के कई अवसर हैं।', pronunciation: 'एस गिब्ट फ़ी-ले मुग-लिश-काइ-टन, मिश त्सू श्पे-त्स्या-ली-ज़ी-रन।' },
  { id: 'ds-b1-31', level: LanguageLevel.B1, topic: 'Relationship', german: 'Vertrauen ist die Grundlage jeder Beziehung.', hindi: 'भरोसा हर रिश्ते की बुनियाद है।', pronunciation: 'फ़ेर-ट्राउ-अन इस्ट डी ग्रुन्ड-ला-गे ये-डर बे-त्सी-ऊंग।' },
  { id: 'ds-b1-32', level: LanguageLevel.B1, topic: 'Relationship', german: 'Wir sollten offen über Probleme sprechen.', hindi: 'हमें समस्याओं के बारे में खुलकर बात करनी चाहिए।', pronunciation: 'वीर ज़ोल-टन ऑफ-फ़न यू-बर प्रो-ब्ले-मे श्प्रे-खन।' },
  { id: 'ds-b1-33', level: LanguageLevel.B1, topic: 'City', german: 'Das Leben in der Großstadt ist oft hektisch.', hindi: 'बड़े शहर का जीवन अक्सर भागदौड़ भरा होता है।', pronunciation: 'डास लेबन इन डेर ग्रोस-श्टाट इस्ट ऑफ्ट हेक-टिश।' },
  { id: 'ds-b1-34', level: LanguageLevel.B1, topic: 'City', german: 'Die Infrastruktur hier ist hervorragend.', hindi: 'यहाँ का बुनियादी ढांचा उत्कृष्ट है।', pronunciation: 'डी इन-फ़्रा-श्ट्रुक-तूर हियर इस्ट हेर-फ़ोर-रा-गन्ड।' },
  { id: 'ds-b1-35', level: LanguageLevel.B1, topic: 'Lifestyle', german: 'Immer mehr Menschen entscheiden sich für ein minimalistisches Leben.', hindi: 'अधिक से अधिक लोग न्यूनतमवादी जीवन का विकल्प चुन रहे हैं।', pronunciation: 'इम-मर मेयर मेन-शन एन्ट-शाइ-डन मिश फ़्युर आाइन मि-नी-मा-लिस-टि-शस लेबन।' },
  { id: 'ds-b1-36', level: LanguageLevel.B1, topic: 'Work-Life Balance', german: 'Eine gute Work-Life-Balance ist entscheidend für die Gesundheit.', hindi: 'एक अच्छा वर्क-लाइफ बैलेंस स्वास्थ्य के लिए महत्वपूर्ण है।', pronunciation: 'आइने गु-टे वर्क-लाइफ़-बै-लन्स इस्ट एन्ट-शाइ-डन्ड फ़्युर डी गे-ज़ुन्ड-हाइट।' },
  { id: 'ds-b1-37', level: LanguageLevel.B1, topic: 'History', german: 'Man kann viel aus der Geschichte lernen.', hindi: 'इतिहास से बहुत कुछ सीखा जा सकता है।', pronunciation: 'मान कान फ़ील आउस डेर गे-शिश-टे लेर-नन।' },
  { id: 'ds-b1-38', level: LanguageLevel.B1, topic: 'Environment', german: 'Nachhaltigkeit sollte in allen Bereichen gefördert werden.', hindi: 'सस्टेनेबिलिटी को सभी क्षेत्रों में बढ़ावा दिया जाना चाहिए।', pronunciation: 'नाख़-हाल्ट-इश-काइट ज़ोल-टे इन आ-लन बे-राई-खन गे-फ़ुर-डर्ट वेर्डन।' },
  { id: 'ds-b1-39', level: LanguageLevel.B1, topic: 'Globalization', german: 'Globalisierung hat die Welt vernetzt.', hindi: 'वैश्वीकरण ने दुनिया को जोड़ दिया है।', pronunciation: 'ग्लो-बा-ली-ज़ी-रुंग हाट डी वेल्ट फ़ेर-नेट्ज़्ट।' },
  { id: 'ds-b1-40', level: LanguageLevel.B1, topic: 'Globalization', german: 'Es ist wichtig, andere Kulturen zu respektieren.', hindi: 'अन्य संस्कृतियों का सम्मान करना महत्वपूर्ण है।', pronunciation: 'एस इस्ट विश्टिश, आन-डे-रे कुल-तू-रन त्सू रे-शपेक-टी-रन।' },
  { id: 'ds-b1-41', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich hätte nie gedacht, dass das so schwierig ist.', hindi: 'मैंने कभी नहीं सोचा था कि यह इतना कठिन होगा।', pronunciation: 'इश हेट्टे नी गे-डाख़्ट, डास डास ज़ो श्वी-रिश इस्ट।' },
  { id: 'ds-b1-42', level: LanguageLevel.B1, topic: 'Daily', german: 'Es kommt darauf an, wie man es betrachtet.', hindi: 'यह इस पर निर्भर करता है कि आप इसे कैसे देखते हैं।', pronunciation: 'एस कोम्म्ट डा-राउफ़ आन, वी मान एस बे-ट्राख़-टैट।' },
  { id: 'ds-b1-43', level: LanguageLevel.B1, topic: 'Daily', german: 'Wir sollten einen Kompromiss finden.', hindi: 'हमें एक समझौता करना चाहिए।', pronunciation: 'वीर ज़ोल-टन आाइनन कोम-प्रो-मिस फ़िन-डन।' },
  { id: 'ds-b1-44', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist eine vernünftige Lösung.', hindi: 'यह एक उचित समाधान है।', pronunciation: 'डास इस्ट आइने फ़ेर-नुनफ़-टी-गे लू-ज़ुंग।' },
  { id: 'ds-b1-45', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich kann das nur bestätigen.', hindi: 'मैं केवल इसकी पुष्टि कर सकता हूँ।', pronunciation: 'इश कान डास नूर बे-श्टे-टी-गन।' },
  { id: 'ds-b1-46', level: LanguageLevel.B1, topic: 'Daily', german: 'Das hat meine Erwartungen übertroffen.', hindi: 'इसने मेरी उम्मीदों को पार कर दिया।', pronunciation: 'डास हाट माइने एर-वार-तुन्गन यू-बर-ट्रोफ़-फ़न।' },
  { id: 'ds-b1-47', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich stehe vor einer schwierigen Entscheidung.', hindi: 'मैं एक कठिन निर्णय के सामने हूँ।', pronunciation: 'इश श्टे-हे फ़ोर आइ-नर श्वी-री-गन एन्ट-शाइ-डुंग।' },
  { id: 'ds-b1-48', level: LanguageLevel.B1, topic: 'Daily', german: 'Wir müssen die Konsequenzen bedenken.', hindi: 'हमें परिणामों पर विचार करना चाहिए।', pronunciation: 'वीर म्यूस-सन डी कोन-ज़े-क्वेन-त्सन बे-डेन-कन।' },
  { id: 'ds-b1-49', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist ein wesentlicher Punkt.', hindi: 'यह एक आवश्यक बिंदु है।', pronunciation: 'डास इस्ट आाइन वे-ज़ेंट-लिशर पुन्क्ट।' },
  { id: 'ds-b1-50', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich bin gespannt auf das Ergebnis.', hindi: 'मैं परिणाम के लिए उत्सुक हूँ।', pronunciation: 'इश बिन गे-श्पान्ट आुफ़ डास एर-गेब-निस।' },

  // A2: Further Elementary (251-300)
  { id: 'ds-a2-101', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich habe heute verschlafen.', hindi: 'आज मेरी आँख देर से खुली।', pronunciation: 'इश हाबे हॉइ-टे फ़ेर-श्ला-फ़न।' },
  { id: 'ds-a2-102', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist mir noch nie passiert.', hindi: 'मेरे साथ ऐसा पहले कभी नहीं हुआ।', pronunciation: 'डास इस्ट मियर नोख़ नी पा-सीर्ट।' },
  { id: 'ds-a2-103', level: LanguageLevel.A2, topic: 'Daily', german: 'Kannst du mir das Buch leihen?', hindi: 'क्या तुम मुझे किताब उधार दे सकते हो?', pronunciation: 'कान्स्ट डू मियर डास बुख़ लाइ-अन?' },
  { id: 'ds-a2-104', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich bringe es dir morgen zurück.', hindi: 'मैं इसे कल तुम्हें वापस कर दूँगा।', pronunciation: 'इश ब्रिङ्-गे एस डियर मोर-गन त्सु-रुक्क।' },
  { id: 'ds-a2-105', level: LanguageLevel.A2, topic: 'Daily', german: 'Das Wetter ist heute herrlich.', hindi: 'आज मौसम शानदार है।', pronunciation: 'डास वेट्टर इस्ट हॉइ-टे हेर-लिश।' },
  { id: 'ds-a2-106', level: LanguageLevel.A2, topic: 'Daily', german: 'Wollen wir ein Eis essen gehen?', hindi: 'क्या हम आइसक्रीम खाने चलें?', pronunciation: 'वोल्लन वीर आाइन आइस एस्सन गे-हेन?' },
  { id: 'ds-a2-107', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich habe meine Schlüssel im Auto gelassen.', hindi: 'मैंने अपनी चाबियाँ कार में छोड़ दीं।', pronunciation: 'इश हाबे माइने श्ल्यूस-सेल इम आउ-तो गे-लास्सन।' },
  { id: 'ds-a2-108', level: LanguageLevel.A2, topic: 'Daily', german: 'Was für ein Pech!', hindi: 'कितनी बुरी किस्मत है!', pronunciation: 'वास फ़्युर आाइन पेश!' },
  { id: 'ds-a2-109', level: LanguageLevel.A2, topic: 'Daily', german: 'Keine Sorge, ich helfe dir.', hindi: 'चिंता मत करो, मैं तुम्हारी मदद करता हूँ।', pronunciation: 'काइने ज़ोर-गे, इश हेल्प़े डियर।' },
  { id: 'ds-a2-110', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist wirklich nett von dir.', hindi: 'यह तुम्हारी बहुत दयालुता है।', pronunciation: 'डास इस्ट विर्क-लिश नेट फ़ोन डियर।' },
  { id: 'ds-a2-111', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich bin gleich wieder da.', hindi: 'मैं बस अभी वापस आता हूँ।', pronunciation: 'इश बिन ग्लाइख़ वीडर डा।' },
  { id: 'ds-a2-112', level: LanguageLevel.A2, topic: 'Daily', german: 'Warte hier auf mich.', hindi: 'यहाँ मेरा इंतज़ार करो।', pronunciation: 'वार्टे हियर आउफ़ मिश।' },
  { id: 'ds-a2-113', level: LanguageLevel.A2, topic: 'Daily', german: 'Hast du das gehört?', hindi: 'क्या तुमने वह सुना?', pronunciation: 'हास्ट डू डास गे-होर्ट?' },
  { id: 'ds-a2-114', level: LanguageLevel.A2, topic: 'Daily', german: 'Was war das für ein Geräusch?', hindi: 'वह कैसी आवाज़ थी?', pronunciation: 'वास वार डास फ़्युर आाइन गे-रॉयश?' },
  { id: 'ds-a2-115', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich schaue mal nach.', hindi: 'मैं जाकर देखता हूँ।', pronunciation: 'इश शाउ-ये माल नाख़।' },
  { id: 'ds-a2-116', level: LanguageLevel.A2, topic: 'Daily', german: 'Es ist nichts Besonderes.', hindi: 'यह कुछ खास नहीं है।', pronunciation: 'एस इस्ट निश्ट्स बे-ज़ोन-डे-रस।' },
  { id: 'ds-a2-117', level: LanguageLevel.A2, topic: 'Daily', german: 'Komm schnell rein!', hindi: 'जल्दी अंदर आओ!', pronunciation: 'कोम्म श्नेल राइन!' },
  { id: 'ds-a2-118', level: LanguageLevel.A2, topic: 'Daily', german: 'Es fängt an zu regnen.', hindi: 'बारिश शुरू हो रही है।', pronunciation: 'एस फ़ेन्ग्त आन त्सू रेग्-नन।' },
  { id: 'ds-a2-119', level: LanguageLevel.A2, topic: 'Daily', german: 'Hast du einen Regenschirm dabei?', hindi: 'क्या तुम्हारे पास छाता है?', pronunciation: 'हास्ट डू आाइनन रे-गन-शिर्म डा-बाई?' },
  { id: 'ds-a2-120', level: LanguageLevel.A2, topic: 'Daily', german: 'Ja, hier ist er.', hindi: 'हाँ, यह रहा।', pronunciation: 'या, हियर इस्ट एर।' },
  { id: 'ds-a2-121', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich mag diesen Song.', hindi: 'मुझे यह गाना पसंद है।', pronunciation: 'इश माग डी-ज़न सांग।' },
  { id: 'ds-a2-122', level: LanguageLevel.A2, topic: 'Daily', german: 'Dreh die Musik bitte lauter.', hindi: 'कृपया संगीत तेज़ करो।', pronunciation: 'ड्रे डी मु-ज़ीक बिट्टे लाउ-टर।' },
  { id: 'ds-a2-123', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist mein Lieblingslied.', hindi: 'यह मेरा पसंदीदा गाना है।', pronunciation: 'डास इस्ट माइन लीब-लिङ्ग्स-लीड।' },
  { id: 'ds-a2-124', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich kann diesen Text mitsingen.', hindi: 'मैं इस टेक्स्ट के साथ गा सकता हूँ।', pronunciation: 'इश कान डी-ज़न टेक्स्ट मिट-सिङ्ग-अन।' },
  { id: 'ds-a2-125', level: LanguageLevel.A2, topic: 'Daily', german: 'Du hast eine schöne Stimme.', hindi: 'तुम्हारी आवाज़ सुंदर है।', pronunciation: 'डू हास्ट आइने शो-ने श्टिम-मे।' },
  { id: 'ds-a2-126', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich bin ein bisschen nervös.', hindi: 'मैं थोड़ा घबराया हुआ हूँ।', pronunciation: 'इश बिन आाइन बिस-शेन नेर-वोस।' },
  { id: 'ds-a2-127', level: LanguageLevel.A2, topic: 'Daily', german: 'Entspann dich einfach.', hindi: 'बस रिलैक्स करो।', pronunciation: 'एन्ट-श्पान डिश आाइन-फ़ाख़।' },
  { id: 'ds-a2-128', level: LanguageLevel.A2, topic: 'Daily', german: 'Du schaffst das schon.', hindi: 'तुम यह कर लोगे।', pronunciation: 'डू शाफ़्फ़्स्ट डास शोन।' },
  { id: 'ds-a2-129', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich drücke dir die Daumen.', hindi: 'मैं तुम्हारे लिए दुआ करता हूँ। (फिंगर्स क्रॉस्ड)', pronunciation: 'इश ड्रुक्-के डियर डी डाउ-मन।' },
  { id: 'ds-a2-130', level: LanguageLevel.A2, topic: 'Daily', german: 'Vielen Dank für deine Unterstützung.', hindi: 'तुम्हारे समर्थन के लिए बहुत धन्यवाद।', pronunciation: 'फ़ील-अन डांक फ़्युर डाइ-ने उन-टर-श्टुट-त्सुंग।' },
  { id: 'ds-a2-131', level: LanguageLevel.A2, topic: 'Daily', german: 'Das ist eine tolle Nachricht.', hindi: 'यह एक बेहतरीन खबर है।', pronunciation: 'डास इस्ट आइने टोल्-ले नाख़-रिश्ट।' },
  { id: 'ds-a2-132', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich freue mich so für dich.', hindi: 'मैं तुम्हारे लिए बहुत खुश हूँ।', pronunciation: 'इश फ़्रॉइ-ये मिश ज़ो फ़्युर डिश।' },
  { id: 'ds-a2-133', level: LanguageLevel.A2, topic: 'Daily', german: 'Lass uns das feiern!', hindi: 'चलो इसका जश्न मनाते हैं!', pronunciation: 'लास उन्स डास फ़ाय-अर्न!' },
  { id: 'ds-a2-134', level: LanguageLevel.A2, topic: 'Daily', german: 'Gute Idee, wohin gehen wir?', hindi: 'अच्छा विचार है, हम कहाँ चलें?', pronunciation: 'गु-टे ई-डे, वो-हिन गे-हन वीर?' },
  { id: 'ds-a2-135', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich kenne ein gutes Restaurant.', hindi: 'मैं एक अच्छा रेस्टोरेंट जानता हूँ।', pronunciation: 'इश केन्ने आाइन गु-टस रेस-टो-राँ।' },
  { id: 'ds-a2-136', level: LanguageLevel.A2, topic: 'Daily', german: 'Ist es weit von hier?', hindi: 'क्या यह यहाँ से दूर है?', pronunciation: 'इस्ट एस वाइट फ़ोन हियर?' },
  { id: 'ds-a2-137', level: LanguageLevel.A2, topic: 'Daily', german: 'Nein, es ist gleich um die Ecke.', hindi: 'नहीं, यह बस कोने पर ही है।', pronunciation: 'नाइन, एस इस्ट ग्लाइख़ उम डी ए-के।' },
  { id: 'ds-a2-138', level: LanguageLevel.A2, topic: 'Daily', german: 'Das klingt perfekt.', hindi: 'यह सुनने में परफेक्ट लगता है।', pronunciation: 'डास क्लिङ्ग्त पेर-फ़ेक्त।' },
  { id: 'ds-a2-139', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich habe einen Riesenhunger.', hindi: 'मुझे बहुत तेज़ भूख लगी है।', pronunciation: 'इश हाबे आाइनन री-ज़न-हुन्गर।' },
  { id: 'ds-a2-140', level: LanguageLevel.A2, topic: 'Daily', german: 'Dann lass uns keine Zeit verlieren.', hindi: 'तो फिर समय बर्बाद नहीं करते।', pronunciation: 'डान लास उन्स काइने त्साइत फ़ेर-ली-रन।' },
  { id: 'ds-a2-141', level: LanguageLevel.A2, topic: 'Daily', german: 'Was nimmst du?', hindi: 'तुम क्या लोगे?', pronunciation: 'वास निम्नस्ट डू?' },
  { id: 'ds-a2-142', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich probiere mal die Tagessuppe.', hindi: 'मैं आज का सूप ट्राई करता हूँ।', pronunciation: 'इश प्रो-बी-रे माल डी टा-गस-ज़ुप-पे।' },
  { id: 'ds-a2-143', level: LanguageLevel.A2, topic: 'Daily', german: 'Gute Wahl, die ist hier immer lecker.', hindi: 'अच्छा चुनाव, यह यहाँ हमेशा स्वादिष्ट होता है।', pronunciation: 'गु-टे वाल, डी इस्ट हियर इम-मर लेक्-कर।' },
  { id: 'ds-a2-144', level: LanguageLevel.A2, topic: 'Daily', german: 'Und was möchtest du trinken?', hindi: 'और तुम क्या पीना चाहोगे?', pronunciation: 'उंट वास म्युश्टेस्ट डू ट्रिन्कन?' },
  { id: 'ds-a2-145', level: LanguageLevel.A2, topic: 'Daily', german: 'Ein kühles Bier, bitte.', hindi: 'एक ठंडी बीयर, कृपया।', pronunciation: 'आाइन क्यू-लस बीयर, बिट्टे।' },
  { id: 'ds-a2-146', level: LanguageLevel.A2, topic: 'Daily', german: 'Ich nehme eine Apfelschorle.', hindi: 'मैं एक एप्पल शर्ली लेता हूँ।', pronunciation: 'इश ने-मे आइने आप्फ़ेल-शोर-ले।' },
  { id: 'ds-a2-147', level: LanguageLevel.A2, topic: 'Daily', german: 'Herr Ober, wir möchten bestellen.', hindi: 'वेटर, हम ऑर्डर देना चाहते हैं।', pronunciation: 'हेर ओ-बर, वीर म्युश्टन बे-श्टेल्लन।' },
  { id: 'ds-a2-148', level: LanguageLevel.A2, topic: 'Daily', german: 'Guten Appetit allerseits!', hindi: 'सभी को भोजन का आनंद मिले!', pronunciation: 'गुटन आ-पे-टीट आल्-लर-ज़ाइट्स!' },
  { id: 'ds-a2-149', level: LanguageLevel.A2, topic: 'Daily', german: 'Danke, gleichfalls!', hindi: 'धन्यवाद, आपको भी!', pronunciation: 'डानके, ग्लाइख़-फ़ाल्स!' },
  { id: 'ds-a2-150', level: LanguageLevel.A2, topic: 'Daily', german: 'Das Essen war hervorragend.', hindi: 'खाना उत्कृष्ट था।', pronunciation: 'डास एस्सन वार हेर-फ़ोर-रा-गन्ड।' },

  // B1: Further Intermediate (351-400)
  { id: 'ds-b1-51', level: LanguageLevel.B1, topic: 'Society', german: 'In einer Demokratie ist jede Stimme wichtig.', hindi: 'लोकतंत्र में हर वोट महत्वपूर्ण है।', pronunciation: 'इन आइ-नर डे-मो-क्रा-टी इस्ट ये-डे श्टिम-मे विश्टिश।' },
  { id: 'ds-b1-52', level: LanguageLevel.B1, topic: 'Society', german: 'Wir sollten uns für soziale Gerechtigkeit einsetzen.', hindi: 'हमें सामाजिक न्याय के लिए काम करना चाहिए।', pronunciation: 'वीर ज़ोल-टन उन्स फ़्युर ज़ोत्-स्या-ले गे-रेश-टिश-काइट आाइन-ज़ेट-त्सन।' },
  { id: 'ds-b1-53', level: LanguageLevel.B1, topic: 'Society', german: 'Ehrenamtliche Arbeit bereichert die Gesellschaft.', hindi: 'स्वैच्छिक कार्य समाज को समृद्ध करता है।', pronunciation: 'ए-रन-आम्ट-लिशे आर-बाइट बे-राइ-शर्ट डी गे-ज़ेल-शाफ़्ट।' },
  { id: 'ds-b1-54', level: LanguageLevel.B1, topic: 'Technology', german: 'Der Datenschutz ist im digitalen Zeitalter essenziell.', hindi: 'डिजिटल युग में डेटा सुरक्षा अनिवार्य है।', pronunciation: 'डेर डा-टन-शुत्ज़ इस्ट इम डी-गी-टा-लन त्साइत-आल्-टर एस-सेन-त्स्येल।' },
  { id: 'ds-b1-55', level: LanguageLevel.B1, topic: 'Technology', german: 'Man sollte kritisch mit Informationen aus dem Internet umgehen.', hindi: 'इंटरनेट की जानकारी के प्रति आलोचनात्मक होना चाहिए।', pronunciation: 'मान ज़ोल-टे क्रि-टिश मिट इन-फ़ोर-मा-त्स्यो-नन आउस डेम इन-टर-नेट उम-गे-हन।' },
  { id: 'ds-b1-56', level: LanguageLevel.B1, topic: 'Culture', german: 'Kulturelle Vielfalt macht das Leben interessanter.', hindi: 'सांस्कृतिक विविधता जीवन को और दिलचस्प बनाती है।', pronunciation: 'कुल-तू-रेल्-ले फ़ील-फ़ाルト माख़्ट डास लेबन इन-टे-रे-सान-टर।' },
  { id: 'ds-b1-57', level: LanguageLevel.B1, topic: 'Culture', german: 'Musik ist eine universelle Sprache.', hindi: 'संगीत एक सार्वभौमिक भाषा है।', pronunciation: 'मु-ज़ीक इस्ट आइने उ-नी-वेर-सेल्-ले श्प्रा-खे।' },
  { id: 'ds-b1-58', level: LanguageLevel.B1, topic: 'Work', german: 'Lebenslanges Lernen ist der Schlüssel zum beruflichen Erfolg.', hindi: 'आजीवन सीखना व्यावसायिक सफलता की कुंजी है।', pronunciation: 'ले-बन्स-लां-गस लेर-नन इस्ट डेर श्ल्यूस-सेल त्सुम बे-रूफ़-लिश-एन एर-फ़ोल्ग।' },
  { id: 'ds-b1-59', level: LanguageLevel.B1, topic: 'Work', german: 'Teamfähigkeit wird in fast jedem Beruf vorausgesetzt.', hindi: 'लगभग हर पेशे में टीम वर्क की क्षमता आवश्यक है।', pronunciation: 'टीम-फ़े-इश-काइट विर्ड इन फ़ास्ट ये-डेम बे-रूफ़ फ़ोर-आउस-गे-ज़ेट्ज़्ट।' },
  { id: 'ds-b1-60', level: LanguageLevel.B1, topic: 'Work', german: 'Ich strebe eine Führungsposition an.', hindi: 'मैं नेतृत्व के पद की ओर बढ़ रहा हूँ।', pronunciation: 'इश श्ट्रे-बे आइने फ़्यू-रुंग्स-पो-ज़ी-त्स्योन आन।' },
  { id: 'ds-b1-61', level: LanguageLevel.B1, topic: 'Economy', german: 'Die Globalisierung hat Gewinner und Verlierer.', hindi: 'वैश्वीकरण के विजेता और हारे हुए दोनों हैं।', pronunciation: 'डी ग्लो-बा-ली-ज़ी-रुंग हाट गे-विन-नर उंट फ़ेर-ली-रर।' },
  { id: 'ds-b1-62', level: LanguageLevel.B1, topic: 'Economy', german: 'Nachhaltiges Wirtschaften schont die Ressourcen.', hindi: 'सतत आर्थिक गतिविधियाँ संसाधनों को बचाती हैं।', pronunciation: 'नाख़-हाल्ट-इ-गस विर्ट-शाफ़्-टन शोन्ट डी रेस-सूर-सन।' },
  { id: 'ds-b1-63', level: LanguageLevel.B1, topic: 'Environment', german: 'Der Klimawandel erfordert schnelles Handeln.', hindi: 'जलवायु परिवर्तन के लिए त्वरित कार्रवाई की आवश्यकता है।', pronunciation: 'डेर क्ली-मा-वान-डेल एर-फ़ोर-डर्ट श्नेल-लस हान-डेलन।' },
  { id: 'ds-b1-64', level: LanguageLevel.B1, topic: 'Environment', german: 'Wir sollten unseren ökologischen Fußabdruck reduzieren.', hindi: 'हमें अपने पारिस्थितिक पदचिह्न (Ecological Footprint) को कम करना चाहिए।', pronunciation: 'वीर ज़ोल-टन उन्स-रन उ-को-लो-गी-शेन फ़ूस-आब-ड्रुक रे-डू-त्सी-रन।' },
  { id: 'ds-b1-65', level: LanguageLevel.B1, topic: 'Future', german: 'Ich bin optimistisch, was die Zukunft betrifft.', hindi: 'मैं भविष्य को लेकर आशावादी हूँ।', pronunciation: 'इश बिन ओप्-टी-मिस-टिश, वास डी त्सू-कुन्फ़्ट बे-ट्रिफ़्ट।' },
  { id: 'ds-b1-66', level: LanguageLevel.B1, topic: 'Future', german: 'Innovationen treiben den Fortschritt voran.', hindi: 'नवाचार प्रगति को आगे बढ़ाते हैं।', pronunciation: 'इन-नो-वा-त्स्यो-नन ट्रा़इ-बन डेन फ़ोर्ट-श्रिट फ़ोर-आन।' },
  { id: 'ds-b1-67', level: LanguageLevel.B1, topic: 'Health', german: 'Prävention ist ein wichtiger Teil der Gesundheitsvorsorge.', hindi: 'निवारण स्वास्थ्य देखभाल का एक महत्वपूर्ण हिस्सा है।', pronunciation: 'प्रे-वेन-त्स्योन इस्ट आाइन विश्टि-गर टायल डेर गे-ज़ुन्ड-हाइट्स-फ़ोर-ज़ोर-गे।' },
  { id: 'ds-b1-68', level: LanguageLevel.B1, topic: 'Health', german: 'Mentale Gesundheit verdient mehr Aufmerksamkeit.', hindi: 'मानसिक स्वास्थ्य अधिक ध्यान का पात्र है।', pronunciation: 'मेन-टा-ले गे-ज़ुन्ड-हाइट फ़ेर-डीन्ट मेयर आुफ़-मेर्क-ज़ाम-काइट।' },
  { id: 'ds-b1-69', level: LanguageLevel.B1, topic: 'Opinions', german: 'Es fällt mir schwer, eine Entscheidung zu treffen.', hindi: 'मेरे लिए निर्णय लेना कठिन हो रहा है।', pronunciation: 'एस फ़ेल्ट मियर श्वेर, आइने एन्ट-शाइ-डुंग त्सू ट्रेफ़्फ़न।' },
  { id: 'ds-b1-70', level: LanguageLevel.B1, topic: 'Opinions', german: 'Das ist ein interessanter Ansatzpunkt.', hindi: 'यह एक दिलचस्प शुरुआती बिंदु है।', pronunciation: 'डास इस्ट आाइन इन-टे-रे-सान-टर आन-ज़ात्ज़-पुन्क्ट।' },
  { id: 'ds-b1-71', level: LanguageLevel.B1, topic: 'Education', german: 'Die Digitalisierung der Schulen muss voranschreiten.', hindi: 'स्कूलों का डिजिटलीकरण आगे बढ़ना चाहिए।', pronunciation: 'डी डी-गी-टा-ली-ज़ी-रुंग डेर शू-लन मुस फ़ोर-आन-श्ट्राइ-टन।' },
  { id: 'ds-b1-72', level: LanguageLevel.B1, topic: 'Education', german: 'Sprachkenntnisse öffnen Türen zu neuen Welten.', hindi: 'भाषा कौशल नई दुनिया के दरवाजे खोलते हैं।', pronunciation: 'श्प्राख़-केन्ट-निस-से ऑफ़-नन ट्यू-रन त्सू नो-यन वेल-टन।' },
  { id: 'ds-b1-73', level: LanguageLevel.B1, topic: 'Lifestyle', german: 'Ein ausgewogener Lebensstil ist der Schlüssel zum Glück.', hindi: 'एक संतुलित जीवनशैली खुशी की कुंजी है।', pronunciation: 'आाइन आउस-गे-वो-गे-नर ले-बन्स-श्टील इस्ट डेर श्ल्यूस-सेल त्सुम ग्लुक।' },
  { id: 'ds-b1-74', level: LanguageLevel.B1, topic: 'Society', german: 'Solidarität ist in Krisenzeiten besonders wichtig.', hindi: 'संकट के समय एकजुटता विशेष रूप से महत्वपूर्ण है।', pronunciation: 'ज़ो-ली-डा-री-टेट इस्ट इन क्री-ज़ेन-त्साइटन बे-ज़ोन-डर्स विश्टिश।' },
  { id: 'ds-b1-75', level: LanguageLevel.B1, topic: 'Society', german: 'Zivilcourage ist eine Tugend, die wir fördern sollten.', hindi: 'नागरिक साहस एक ऐसा गुण है जिसे हमें बढ़ावा देना चाहिए।', pronunciation: 'त्सी-वील-कु-रा-झे इस्ट आइने तू-गेन्ट, डी वीर फ़ुर-डेर्न ज़ोल-टन।' },
  { id: 'ds-b1-76', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich bin fest davon überzeugt, dass wir das schaffen.', hindi: 'मुझे पूरा विश्वास है कि हम यह कर लेंगे।', pronunciation: 'इश बिन फ़ेस्ट डा-फ़ोन यू-बर-त्ज़ॉयग्ट, डास वीर डास शाफ़्फ़न।' },
  { id: 'ds-b1-77', level: LanguageLevel.B1, topic: 'Daily', german: 'Das lässt sich nicht so einfach sagen.', hindi: 'यह इतनी आसानी से नहीं कहा जा सकता।', pronunciation: 'डास लेस्ट मिश निश्ट ज़ो आइन-फ़ाख़ ज़ा-गन।' },
  { id: 'ds-b1-78', level: LanguageLevel.B1, topic: 'Daily', german: 'Wir müssen die Vor- und Nachteile abwägen.', hindi: 'हमें फायदे और नुकसान तौलने होंगे।', pronunciation: 'वीर म्यूस-सन डी फ़ोर- उंट नाख़-टायले आब-वे-गन।' },
  { id: 'ds-b1-79', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist eine Frage der Perspektive.', hindi: 'यह दृष्टिकोण का सवाल है।', pronunciation: 'डास इस्ट आइने फ़्रा-गे डेर पेर-श्पेक-टी-वे।' },
  { id: 'ds-b1-80', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich nehme diese Herausforderung gerne an.', hindi: 'मैं खुशी-खुशी इस चुनौती को स्वीकार करता हूँ।', pronunciation: 'इश ने-मे डी-ज़े हे-राउस-फ़ोर-डे-रुंग गेर्ने आन।' },
  { id: 'ds-b1-81', level: LanguageLevel.B1, topic: 'Daily', german: 'Man sollte den Tatsachen ins Auge sehen.', hindi: 'तथ्यों का सामना करना चाहिए।', pronunciation: 'मान ज़ोल-टे डेन टाट-ज़ा-खन इन्स आु-गे ज़े-हन।' },
  { id: 'ds-b1-82', level: LanguageLevel.B1, topic: 'Daily', german: 'Das hat weitreichende Konsequenzen.', hindi: 'इसके दूरगामी परिणाम होंगे।', pronunciation: 'डास हाट वाइट-राइ-शेन-डे कोन-ज़े-क्वेन-त्सन।' },
  { id: 'ds-b1-83', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich schätze Ihre Meinung sehr.', hindi: 'मैं आपकी राय की बहुत कद्र करता हूँ।', pronunciation: 'इश शेट्-त्से ई-रे माई-नुंग ज़ेयर।' },
  { id: 'ds-b1-84', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist ein Schritt in die richtige Richtung.', hindi: 'यह सही दिशा में एक कदम है।', pronunciation: 'डास इस्ट आाइन श्रिट इन डी रिश-टी-गे रिश-तुंग।' },
  { id: 'ds-b1-85', level: LanguageLevel.B1, topic: 'Daily', german: 'Man muss Prioritäten setzen.', hindi: 'प्राथमिकताएं तय करनी होंगी।', pronunciation: 'मान मुस प्री-ओ-री-टे-टन ज़ेट्-त्सन।' },
  { id: 'ds-b1-86', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich bin dankbar für diese Erfahrung.', hindi: 'मैं इस अनुभव के लिए आभारी हूँ।', pronunciation: 'इश बिन डांक-बार फ़्युर डी-ज़े एर-फ़ा-रुंग।' },
  { id: 'ds-b1-87', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist absolut verständlich.', hindi: 'यह पूरी तरह से समझ में आने योग्य है।', pronunciation: 'डास इस्ट आब-ज़ो-लूट फ़ेर-श्टेन्ड-लिश।' },
  { id: 'ds-b1-88', level: LanguageLevel.B1, topic: 'Daily', german: 'Wir sollten das Thema vertiefen.', hindi: 'हमें इस विषय पर गहराई से चर्चा करनी चाहिए।', pronunciation: 'वीर ज़ोल-टन डास टे-मा फ़ेर-टी-फ़न।' },
  { id: 'ds-b1-89', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist eine lohnenswerte Investition.', hindi: 'यह एक सार्थक निवेश है।', pronunciation: 'डास इस्ट आइने लो-नन्स-वेर-टे इन-वेस-टी-त्स्योन।' },
  { id: 'ds-b1-90', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich habe volles Vertrauen in Sie.', hindi: 'मुझे आप पर पूरा भरोसा है।', pronunciation: 'इश हाबे फ़ोल-लस फ़ेर-ट्राउ-अन इन ज़ी।' },
  { id: 'ds-b1-91', level: LanguageLevel.B1, topic: 'Daily', german: 'Das war ein wichtiger Meilenstein.', hindi: 'वह एक महत्वपूर्ण मील का पत्थर था।', pronunciation: 'डास वार आाइन विश्टि-गर माइ-लन-श्टाइन।' },
  { id: 'ds-b1-92', level: LanguageLevel.B1, topic: 'Daily', german: 'Man sollte die Chancen nutzen, die sich bieten.', hindi: 'जो अवसर मिले उनका लाभ उठाना चाहिए।', pronunciation: 'मान ज़ोल-टे डी शान-सन नुट्-त्सन, डी मिश बी-टन।' },
  { id: 'ds-b1-93', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich freue mich auf die Zusammenarbeit.', hindi: 'मैं साथ काम करने के लिए उत्सुक हूँ।', pronunciation: 'इश फ़्रॉइ-ये मिश आुफ़ डी त्सु-ज़ाम्मन-आर-बाइट।' },
  { id: 'ds-b1-94', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist eine bemerkenswerte Leistung.', hindi: 'यह एक उल्लेखनीय उपलब्धि है।', pronunciation: 'इश विर्क-लिश टोल्-ले लाइस-तुंग।' },
  { id: 'ds-b1-95', level: LanguageLevel.B1, topic: 'Daily', german: 'Wir sollten das Ziel fest im Auge behalten.', hindi: 'हमें लक्ष्य को ध्यान में रखना चाहिए।', pronunciation: 'वीर ज़ोल-टन डास त्सील फ़ेस्ट इम आु-गे बे-हाल-टन।' },
  { id: 'ds-b1-96', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist meine persönliche Überzeugung.', hindi: 'यह मेरा व्यक्तिगत विश्वास है।', pronunciation: 'डास इस्ट माइने पेर-ज़ोन-लिशे यू-बर-त्ज़ॉय-गुंग।' },
  { id: 'ds-b1-97', level: LanguageLevel.B1, topic: 'Daily', german: 'Ich hoffe auf eine positive Antwort.', hindi: 'मुझे सकारात्मक उत्तर की आशा है।', pronunciation: 'इश हॉफ़-फ़े आुफ़ आइने पो-ज़ी-टी-वे आन्ट-वोर्ट।' },
  { id: 'ds-b1-98', level: LanguageLevel.B1, topic: 'Daily', german: 'Das ist eine große Erleichterung.', hindi: 'यह एक बड़ी राहत है।', pronunciation: 'डास इस्ट आइने ग्रोज़े एर-लाइख-टे-रुंग।' },
  { id: 'ds-b1-99', level: LanguageLevel.B1, topic: 'Daily', german: 'Wir müssen am Ball bleiben.', hindi: 'हमें प्रयास जारी रखने होंगे। (बॉल पर बने रहना)', pronunciation: 'वीर म्यूस-सन आम बाल ब्लाइ-बन।' },
  { id: 'ds-b1-100', level: LanguageLevel.B1, topic: 'Daily', german: 'Es war eine bereichernde Erfahrung.', hindi: 'यह एक समृद्ध अनुभव था।', pronunciation: 'एस वार आइने बे-राइ-शेर्न-डे एर-फ़ा-रुंग।' },
];
