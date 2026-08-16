import { GrammarTopic } from "../types";

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "g1",
    title: "Articles & Gender (Der, Die, Das)",
    level: "A1",
    category: "Basics",
    summary: "Every German noun has a grammatical gender: Masculine (der), Feminine (die), or Neuter (das).",
    urduSummary: "جرمن زبان میں ہر اسم کی تین جنسیں ہوتی ہیں: مذکر (Der)، مؤنث (Die)، اور نیوٹرل (Das)۔",
    explanationEnglish:
      "Unlike English 'the', German assigns biological or grammatical genders to every noun. Knowing the article is critical because case endings change based on this gender.",
    explanationUrdu:
      "جرمن میں انگریزی کی طرح صرف ایک 'the' نہیں ہوتا، بلکہ تین قسم کے آرٹیکلز ہوتے ہیں: مذکر کے لیے der (نیلا)، مؤنث کے لیے die (سرخ)، اور بے جان/نیوٹرل کے لیے das (سبز)۔ جمع (plural) کے لیے ہمیشہ die استعمال ہوتا ہے۔",
    goldenRules: [
      "Words ending in -ung, -heit, -keit, -schaft, -tion, -tät are ALWAYS Feminine (die).",
      "Words ending in -chen, -lein, -ment, -um are ALWAYS Neuter (das).",
      "Days of the week, months, seasons, and directions are ALWAYS Masculine (der).",
      "Always memorize the article WITH the noun as a single unit (e.g. 'der Tisch', not just 'Tisch')!",
    ],
    tableData: {
      title: "Definite vs Indefinite Articles (Nominativ)",
      headers: ["Gender", "Definite (The)", "Indefinite (A/An)", "Negative (No/Not a)", "Plural"],
      rows: [
        ["Masculine (مذکر)", "der Mann (آدمی)", "ein Mann", "kein Mann", "die Männer"],
        ["Feminine (مؤنث)", "die Frau (عورت)", "eine Frau", "keine Frau", "die Frauen"],
        ["Neuter (نیوٹرل)", "das Kind (بچہ)", "ein Kind", "kein Kind", "die Kinder"],
        ["Plural (جمع)", "die Bücher (کتابیں)", "—", "keine Bücher", "die Bücher"],
      ],
    },
    examples: [
      {
        german: "Der Mann trinkt das Wasser.",
        urdu: "آدمی پانی پیتا ہے۔",
        english: "The man drinks the water.",
        highlight: "Der (Masculine) / Das (Neuter)",
      },
      {
        german: "Die Frau liest ein Buch.",
        urdu: "عورت ایک کتاب پڑھتی ہے۔",
        english: "The woman reads a book.",
        highlight: "Die (Feminine) / Ein (Neuter Indefinite)",
      },
    ],
    practiceQuiz: [
      {
        question: "What is the correct article for 'Zeitung' (newspaper)?",
        questionUrdu: "لفظ 'Zeitung' (اخبار) کا درست آرٹیکل کیا ہے؟ (-ung قاعدہ یاد رکھیں)",
        options: ["der", "die", "das", "dem"],
        correctAnswerIndex: 1,
        explanation: "Words ending in '-ung' are always feminine (die Zeitung).",
      },
      {
        question: "Which of the following is Neuter (das)?",
        questionUrdu: "درج ذیل میں سے کون سا اسم نیوٹرل (das) ہے؟",
        options: ["das Mädchen", "der Junge", "die Schule", "der Tisch"],
        correctAnswerIndex: 0,
        explanation: "All nouns with the diminutive ending '-chen' are neuter (das Mädchen).",
      },
    ],
  },
  {
    id: "g2",
    title: "The 4 German Cases (Fälle: Nom, Akk, Dat, Gen)",
    level: "A2",
    category: "Core Grammar",
    summary: "How nouns change form depending on their grammatical role: Subject (Nom), Direct Object (Akk), Indirect Object (Dat), Possession (Gen).",
    urduSummary: "جرمن کے چار کیسز: فاعل (Nominativ)، مفعولِ براہِ راست (Akkusativ)، مفعولِ بالواسطہ (Dativ)، اور ملکیت (Genitiv)۔",
    explanationEnglish:
      "German uses cases to indicate who is doing what to whom. Akkusativ changes ONLY masculine 'der' to 'den'. Dativ changes 'der' and 'das' to 'dem', and 'die' to 'der'.",
    explanationUrdu:
      "کیس کا مطلب ہے کہ جملے میں لفظ کیا کردار ادا کر رہا ہے۔\n1. Nominativ = کام کرنے والا (فاعل/Subject)\n2. Akkusativ = جس پر براہِ راست کام ہو رہا ہو (مفعول/Direct Object) - صرف der تبدیل ہو کر den بنتا ہے!\n3. Dativ = جسے کچھ دیا یا پہنچایا جائے (کو/کے لیے) - der اور das تبدیل ہو کر dem بنتے ہیں، اور die تبدیل ہو کر der بنتی ہے۔\n4. Genitiv = ملکیت (کا/کی/کے)۔",
    goldenRules: [
      "Nominativ answers 'Wer?' (Who is doing the action?).",
      "Akkusativ answers 'Wen / Was?' (Whom or what is affected?). Only MASCULINE changes: der -> den, ein -> einen.",
      "Dativ answers 'Wem?' (To whom?). Always used after verbs like helfen, danken, gefallen, and prepositions: aus, bei, mit, nach, seit, von, zu.",
    ],
    tableData: {
      title: "German Definite Articles in All 4 Cases",
      headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural"],
      rows: [
        ["Nominativ (Subject)", "der", "die", "das", "die"],
        ["Akkusativ (Direct Object)", "den (تبدیل)", "die", "das", "die"],
        ["Dativ (Indirect Object)", "dem (تبدیل)", "der (تبدیل)", "dem (تبدیل)", "den + n"],
        ["Genitiv (Possession)", "des + s", "der", "des + s", "der"],
      ],
    },
    examples: [
      {
        german: "Ich sehe den Mann. (Akkusativ)",
        urdu: "میں آدمی کو دیکھتا ہوں۔ (der تبدیل ہو کر den بنا کیونکہ وہ مفعول ہے)",
        english: "I see the man.",
        highlight: "den Mann",
      },
      {
        german: "Ich gebe der Frau das Buch. (Dativ + Akkusativ)",
        urdu: "میں عورت کو کتاب دیتا ہوں۔ (عورت Dativ ہے اس لیے die سے der بنی، کتاب Akkusativ ہے)",
        english: "I give the book to the woman.",
        highlight: "der Frau (Dativ) / das Buch (Akkusativ)",
      },
    ],
    practiceQuiz: [
      {
        question: "Ich kaufe _____ Apfel (der Apfel).",
        questionUrdu: "میں سیب خریدتا ہوں۔ خالی جگہ پُر کریں: (سیب مذکر اور مفعول Akkusativ ہے)",
        options: ["der", "den", "dem", "des"],
        correctAnswerIndex: 1,
        explanation: "Because 'Apfel' is masculine and is the direct object (Akkusativ), 'der' changes to 'den'.",
      },
      {
        question: "Ich helfe _____ Kind (das Kind).",
        questionUrdu: "میں بچے کی مدد کرتا ہوں۔ (Helfen ہمیشہ Dativ لیتا ہے!)",
        options: ["das", "den", "dem", "die"],
        correctAnswerIndex: 2,
        explanation: "'Helfen' is a Dativ verb. Neuter 'das' becomes 'dem' in Dativ.",
      },
    ],
  },
  {
    id: "g3",
    title: "German Sentence Structure (Satzbau & TeKaMoLo)",
    level: "A2",
    category: "Word Order",
    summary: "Verb in position 2 in main clauses, verb at the very end in subordinate clauses (weil, dass, wenn).",
    urduSummary: "جرمن جملے کی ترتیب: عام جملے میں فعل ہمیشہ دوسری پوزیشن پر ہوتا ہے، اور ذیلی جملوں (weil, dass) میں فعل سب سے آخر میں چلا جاتا ہے۔",
    explanationEnglish:
      "The Golden Rule of German main clauses: The conjugated verb is ALWAYS in Position 2. In subordinate clauses introduced by conjunctions like 'weil' (because), 'dass' (that), 'obwohl' (although), the conjugated verb gets kicked to the absolute end.",
    explanationUrdu:
      "جرمن جملے کا سنہری قانون:\n1. عام جملے میں فعل (Verb) ہمیشہ دوسری پوزیشن پر رہے گا!\n2. اگر جملے میں وقت، وجہ، طریقہ، یا جگہ آئے تو ترتیب 'TeKaMoLo' ہوگی: Temporal (وقت) -> Kausal (وجہ) -> Modal (طریقہ) -> Lokal (جگہ)۔\n3. 'Weil' (کیونکہ) یا 'Dass' (کہ) والے جملوں میں فعل جملے کے آخری سرے پر چلا جاتا ہے۔",
    goldenRules: [
      "Position 2 Rule: No matter what comes first (Subject, Time, Place), the verb MUST be in slot 2.",
      "TeKaMoLo Rule: Time (Wann?) -> Cause (Warum?) -> Manner (Wie?) -> Location (Wo?).",
      "Subordinate Clause Rule: 'weil ich Deutsch lerne' (Verb 'lerne' is at the very end).",
    ],
    tableData: {
      title: "Word Order Comparison",
      headers: ["Type", "Position 1", "Position 2 (Verb)", "Middle (TeKaMoLo)", "End (Verb / Subordinate)"],
      rows: [
        ["Standard Main Clause", "Ich (Subject)", "lerne (Verb)", "heute fleißig in Berlin", "Deutsch."],
        ["Time-First Main Clause", "Heute (Time)", "lerne (Verb)", "ich fleißig in Berlin", "Deutsch."],
        ["Subordinate (Weil)", "..., weil", "ich", "heute fleißig in Berlin", "Deutsch lerne. (فعل آخر میں)"],
      ],
    },
    examples: [
      {
        german: "Morgen fahre ich nach München.",
        urdu: "کل میں میونخ جاؤں گا۔ (کل پہلے آیا تو فعل 'fahre' دوسری پوزیشن پر آیا اور 'ich' تیسری پر)",
        english: "Tomorrow I travel to Munich.",
        highlight: "Morgen (1) fahre (2) ich (3)",
      },
      {
        german: "Ich bleibe zu Hause, weil ich krank bin.",
        urdu: "میں گھر پر رہتا ہوں کیونکہ میں بیمار ہوں۔ (Weil کے بعد فعل 'bin' بالکل آخر میں ہے)",
        english: "I stay at home because I am sick.",
        highlight: "weil ... krank bin",
      },
    ],
    practiceQuiz: [
      {
        question: "Which sentence has the correct German word order with 'weil'?",
        questionUrdu: "درج ذیل میں سے 'weil' والا کون سا جملہ درست ترتیب میں ہے؟",
        options: [
          "Ich lerne Deutsch, weil ich will in Deutschland arbeiten.",
          "Ich lerne Deutsch, weil ich in Deutschland arbeiten will.",
          "Ich lerne Deutsch, weil will ich in Deutschland arbeiten.",
          "Ich lerne Deutsch, weil arbeiten will ich in Deutschland.",
        ],
        correctAnswerIndex: 1,
        explanation: "With 'weil', modal verbs go to the absolute end of the clause ('arbeiten will').",
      },
    ],
  },
  {
    id: "g4",
    title: "Modal Verbs (Können, Müssen, Wollen, Dürfen, Sollen, Möchten)",
    level: "A1",
    category: "Verbs",
    summary: "Expressing ability, necessity, permission, obligation, and polite desires.",
    urduSummary: "معاون افعال (Modalverben): صلاحیت، مجبوری، اجازت، اخلاقی فرض، اور خواہش کا اظہار۔",
    explanationEnglish:
      "Modal verbs are placed in Position 2 conjugated, while the main action verb is pushed to the very end in the infinitive (base) form.",
    explanationUrdu:
      "چھ اہم ماڈل وربز:\n1. können = کر سکنا (Can/Ability)\n2. müssen = لازمی کرنا (Must/Obligation)\n3. wollen = ارادہ رکھنا / چاہنا (Want)\n4. dürfen = اجازت ہونا (Allowed to/May)\n5. sollen = نصیحت / کرنا چاہیے (Should)\n6. möchten = شائستہ خواہش (Would like to)\nماڈل ورب دوسری پوزیشن پر اور دوسرا اصلی فعل جملے کے آخری سرے پر آتا ہے۔",
    goldenRules: [
      "Ich and Er/Sie/Es forms of modal verbs are ALWAYS identical (e.g., ich kann = er kann).",
      "The second verb stays in Infinitive at the very end of the sentence.",
      "Möchten is the polite subjunctive form of wollen (Ich möchte Kaffee = I would like coffee).",
    ],
    tableData: {
      title: "Conjugation of 'können' and 'müssen'",
      headers: ["Pronoun", "können (can)", "müssen (must)", "möchten (would like)"],
      rows: [
        ["ich", "kann", "muss", "möchte"],
        ["du", "kannst", "musst", "möchtest"],
        ["er / sie / es", "kann (No -t!)", "muss (No -t!)", "möchte (No -t!)"],
        ["wir", "können", "müssen", "möchten"],
        ["ihr", "könnt", "müsst", "möchtet"],
        ["sie / Sie", "können", "müssen", "möchten"],
      ],
    },
    examples: [
      {
        german: "Ich kann sehr gut Deutsch sprechen.",
        urdu: "میں بہت اچھی جرمن بول سکتا ہوں۔ (kann نمبر 2 پر، sprechen بالکل آخر میں)",
        english: "I can speak German very well.",
        highlight: "kann ... sprechen",
      },
      {
        german: "Wir müssen heute pünktlich ankommen.",
        urdu: "ہمیں آج وقت پر پہنچنا ہوگا۔",
        english: "We must arrive on time today.",
        highlight: "müssen ... ankommen",
      },
    ],
    practiceQuiz: [
      {
        question: "Er _____ heute einen Brief schreiben.",
        questionUrdu: "وہ آج ایک خط لکھنا چاہتا ہے۔ (Er کے ساتھ wollen کی کون سی فارم آئے گی؟)",
        options: ["wollt", "willt", "will", "wollen"],
        correctAnswerIndex: 2,
        explanation: "For 'er/sie/es', the modal verb form has no ending: 'er will'.",
      },
    ],
  },
];
