import { CurriculumLesson } from "../types";

export const CURRICULUM_LESSONS: CurriculumLesson[] = [
  // --- A1 Level Lessons ---
  {
    id: "a1-u1",
    unitNumber: 1,
    level: "A1",
    title: "Greetings & Self-Introduction",
    titleUrdu: "سلام دعا اور اپنا تعارف",
    durationMinutes: 15,
    xpReward: 50,
    category: "Basics",
    summary: "Master fundamental German greetings, introducing your name, origin, and asking polite questions.",
    summaryUrdu: "بنیادی جرمن آداب، اپنا نام، ملک بتانا اور سوال پوچھنا سیکھیں۔",
    steps: [
      {
        type: "vocabulary",
        title: "Key Core Words",
        titleUrdu: "اہم بنیادی الفاظ",
        description: "Memorize foundational greetings with phonetics and Urdu translation.",
        content: [
          { german: "Hallo", urdu: "ہیلو / سلام", english: "Hello", phonetics: "HAH-loh", ipa: "/ˈhaloː/" },
          { german: "Guten Tag", urdu: "دن بخیر / آداب", english: "Good day", phonetics: "GOO-ten tahk", ipa: "/ˌɡuːtn̩ ˈtaːk/" },
          { german: "Ich heiße...", urdu: "میرا نام ... ہے", english: "My name is...", phonetics: "Ikh HY-suh", ipa: "/ɪç ˈhaɪ̯sə/" },
          { german: "Wie heißen Sie?", urdu: "آپ کا نام کیا ہے؟ (رسمی)", english: "What is your name? (Formal)", phonetics: "Vee HY-sen zee?", ipa: "/viː ˈhaɪ̯sn̩ ziː/" },
          { german: "Ich komme aus...", urdu: "میں ... سے ہوں / میرا تعلق ... سے ہے", english: "I come from...", phonetics: "Ikh KOH-muh ows", ipa: "/ɪç ˈkɔmə aʊ̯s/" },
          { german: "Auf Wiedersehen", urdu: "خدا حافظ / پھر ملیں گے", english: "Goodbye (Formal)", phonetics: "Owf VEE-der-zayn", ipa: "/aʊ̯f ˈviːdɐˌzeːən/" }
        ]
      },
      {
        type: "pronunciation",
        title: "The Soft 'ch' Sound (Ich-Laut)",
        titleUrdu: "نرم 'ch' کی ادائیگی (خ یا ش کے درمیان)",
        description: "Learn how to pronounce the 'ch' in 'Ich' and 'heiße' accurately.",
        content: {
          sound: "ç",
          guideUrdu: "اپنی زبان کو نچلے دانتوں کے پیچھے رکھیں اور ہلکی ہوا نکالیں، جیسے بلی غصے میں پھنکارتی ہے۔",
          guideEnglish: "Place tongue tip behind lower teeth and exhale softly through palate.",
          practiceWords: ["Ich", "heiße", "nicht", "sprechen"]
        }
      },
      {
        type: "listening",
        title: "Dialogue: Meeting at Berlin Airport",
        titleUrdu: "سننے کی مشق: برلن ایئرپورٹ پر تعارف",
        description: "Listen to Max and Sarah meeting for the first time.",
        content: {
          dialogueLines: [
            { speaker: "Max", german: "Guten Tag! Ich heiße Max Schmidt.", urdu: "دن بخیر! میرا نام میکس شمٹ ہے۔", english: "Good day! My name is Max Schmidt." },
            { speaker: "Sarah", german: "Hallo Herr Schmidt! Freut mich. Ich bin Sarah aus Pakistan.", urdu: "ہیلو مسٹر شمٹ! آپ سے مل کر خوشی ہوئی۔ میں پاکستان سے سارہ ہوں۔", english: "Hello Mr. Schmidt! Nice to meet you. I am Sarah from Pakistan." },
            { speaker: "Max", german: "Sprechen Sie auch Deutsch?", urdu: "کیا آپ جرمن بھی بولتی ہیں؟", english: "Do you also speak German?" },
            { speaker: "Sarah", german: "Ja, ein bisschen! Ich lerne Deutsch.", urdu: "جی ہاں، تھوڑی سی! میں جرمن سیکھ رہی ہوں۔", english: "Yes, a little bit! I am learning German." }
          ]
        }
      },
      {
        type: "grammar",
        title: "Verb Conjugation: heißen, kommen, sein",
        titleUrdu: "افعال کی گردان (Conjugation)",
        description: "Understand subject-verb agreement in present tense (Präsens).",
        content: {
          table: [
            ["Pronoun", "sein (to be)", "kommen (to come)", "heißen (to be called)"],
            ["ich (I)", "bin", "komme", "heiße"],
            ["du (you - informal)", "bist", "kommst", "heißt"],
            ["er/sie/es (he/she/it)", "ist", "kommt", "heißt"],
            ["wir (we)", "sind", "kommen", "heißen"],
            ["Sie (you - formal)", "sind", "kommen", "heißen"]
          ],
          goldenRule: "In standard German statements, the conjugated verb ALWAYS sits in Position 2!"
        }
      },
      {
        type: "speaking",
        title: "Introduce Yourself Out Loud",
        titleUrdu: "بولنے کی مشق: بلند آواز میں تعارف",
        description: "Speak the prompt sentence into your microphone to get instant scoring.",
        content: {
          promptGerman: "Hallo, ich heiße Ali und ich komme aus Pakistan.",
          promptUrdu: "ہیلو، میرا نام علی ہے اور میرا تعلق پاکستان سے ہے۔",
          phonetics: "HAH-loh, ikh HY-suh AH-lee oont ikh KOH-muh ows PAH-kee-stahn."
        }
      },
      {
        type: "conversation",
        title: "Live Role-Play with AI Tutor",
        titleUrdu: "اے آئی ٹیوٹر کے ساتھ زندہ مکالمہ",
        description: "Exchange 3 turns introducing yourself with your AI teacher.",
        content: {
          initialGreeting: "Hallo! Wie heißen Sie und woher kommen Sie?",
          suggestedResponse: "Ich heiße [Dein Name] und ich komme aus [Dein Land]."
        }
      },
      {
        type: "quiz",
        title: "Lesson Mastery Quiz",
        titleUrdu: "سبق کا امتحانی کوئز",
        description: "Answer 3 quick questions to lock in your XP and unlock Unit 2.",
        content: [
          {
            question: "How do you say 'I come from Germany' in German?",
            questionUrdu: "'میں جرمنی سے ہوں' کا درست ترجمہ کیا ہے؟",
            options: ["Ich komme aus Deutschland", "Ich bin auskommen Deutschland", "Ich heiße Deutschland", "Ich komme in Deutschland"],
            correctIndex: 0,
            explanation: "'kommen aus' is the correct prepositional verb for country of origin."
          },
          {
            question: "What is the formal way to ask 'What is your name?'",
            questionUrdu: "رسمی انداز میں نام پوچھنے کا جملہ کون سا ہے؟",
            options: ["Wie heißt du?", "Wie heißen Sie?", "Wer bist du?", "Woher kommen Sie?"],
            correctIndex: 1,
            explanation: "'Sie' is the formal capital pronoun requiring 'heißen'."
          }
        ]
      }
    ]
  },
  {
    id: "a1-u2",
    unitNumber: 2,
    level: "A1",
    title: "Ordering Coffee & Café Culture",
    titleUrdu: "کیفے میں کافی اور کھانا آرڈر کرنا",
    durationMinutes: 18,
    xpReward: 60,
    category: "Daily Life",
    summary: "Learn how to order drinks, specify milk and sugar, ask for the bill (Zahlen bitte), and use polite phrases.",
    summaryUrdu: "جرمن کیفے میں آرڈر دینا، بل مانگنا اور شائستہ جملے بولنا۔",
    steps: [
      {
        type: "vocabulary",
        title: "Café Essentials",
        titleUrdu: "کیفے کے اہم الفاظ",
        description: "Essential food and beverage vocabulary with gender articles.",
        content: [
          { german: "der Kaffee", urdu: "کافی (مذکر)", english: "the coffee", phonetics: "dayr KAH-fay", ipa: "/deːɐ̯ ˈkafe/" },
          { german: "der Tee", urdu: "چائے (مذکر)", english: "the tea", phonetics: "dayr TAY", ipa: "/deːɐ̯ teː/" },
          { german: "das Wasser", urdu: "پانی (نیوٹرل)", english: "the water", phonetics: "dahs VAH-ser", ipa: "/das ˈvasɐ/" },
          { german: "die Milch", urdu: "دودھ (مونث)", english: "the milk", phonetics: "dee MILKH", ipa: "/diː mɪlç/" },
          { german: "Ich möchte...", urdu: "میں ... پسند کروں گا / چاہوں گا", english: "I would like...", phonetics: "Ikh MUERKH-tuh", ipa: "/ɪç ˈmœçtə/" },
          { german: "Zahlen, bitte!", urdu: "بل دے دیجیے، پلیز!", english: "Check please!", phonetics: "TSAH-len, BIT-tuh!", ipa: "/ˈtsaːlən ˈbɪtə/" }
        ]
      },
      {
        type: "pronunciation",
        title: "The Umlaut 'ö' (Möchte) & 'Z' (Zahlen)",
        titleUrdu: "املاؤٹ 'ö' اور جرمن 'Z' کی آواز",
        description: "Pronounce 'ö' by shaping lips for 'O' while saying 'E', and 'Z' like 'ts'.",
        content: {
          sound: "œ / ts",
          guideUrdu: "جرمن زبان میں Z انگریزی کے TS کی طرح ادا ہوتا ہے جیسے 'Tsunami' میں۔",
          guideEnglish: "German 'Z' sounds like 'ts' in 'cats' or 'tsunami'.",
          practiceWords: ["zahlen", "Zucker", "möchte", "Brötchen"]
        }
      },
      {
        type: "listening",
        title: "At Café Kranzler, Berlin",
        titleUrdu: "برلن کے کیفے میں آرڈر",
        description: "Listen to the waiter taking an order.",
        content: {
          dialogueLines: [
            { speaker: "Kellner", german: "Guten Tag! Was darf es sein?", urdu: "دن بخیر! آپ کیا لینا پسند کریں گے؟", english: "Good day! What can I get you?" },
            { speaker: "Kunde", german: "Ich möchte einen Kaffee mit Milch und ohne Zucker, bitte.", urdu: "مجھے دودھ والی کافی بغیر چینی کے چاہیے، پلیز۔", english: "I would like a coffee with milk and without sugar, please." },
            { speaker: "Kellner", german: "Gerne! Möchten Sie auch ein Stück Kuchen?", urdu: "خوشی سے! کیا آپ کیک کا ٹکڑا بھی لیں گے؟", english: "With pleasure! Would you also like a slice of cake?" },
            { speaker: "Kunde", german: "Nein danke, nur den Kaffee.", urdu: "نہیں شکریہ، صرف کافی۔", english: "No thank you, just the coffee." }
          ]
        }
      },
      {
        type: "grammar",
        title: "Accusative Case with Masculine Nouns (einen Kaffee)",
        titleUrdu: "مفعولی حالت (Accusative Case)",
        description: "When masculine nouns (der) become direct objects, 'der' becomes 'den' and 'ein' becomes 'einen'.",
        content: {
          table: [
            ["Gender", "Nominative (Subject)", "Accusative (Object)"],
            ["Masculine (der)", "ein Kaffee", "einen Kaffee"],
            ["Feminine (die)", "eine Milch", "eine Milch"],
            ["Neuter (das)", "ein Wasser", "ein Wasser"]
          ],
          goldenRule: "Only masculine articles change in the Accusative case! Feminine, neuter, and plural stay identical."
        }
      },
      {
        type: "speaking",
        title: "Order Your Drink Out Loud",
        titleUrdu: "بلند آواز میں اپنا آرڈر بولیں",
        description: "Speak clearly into the microphone.",
        content: {
          promptGerman: "Ich möchte bitte einen Kaffee mit Milch.",
          promptUrdu: "مجھے برائے مہربانی دودھ والی کافی چاہیے۔",
          phonetics: "Ikh MUERKH-tuh BIT-tuh EYE-nen KAH-fay mit MILKH."
        }
      },
      {
        type: "conversation",
        title: "Café Order Simulation",
        titleUrdu: "کیفے ویٹر کے ساتھ مکالمہ",
        description: "Order your favorite drink and ask for the total price.",
        content: {
          initialGreeting: "Hallo! Was möchten Sie bestellen?",
          suggestedResponse: "Ich möchte bitte einen Cappuccino. Was kostet das?"
        }
      },
      {
        type: "quiz",
        title: "Unit 2 Quiz",
        titleUrdu: "یونٹ 2 کا ٹیسٹ",
        description: "Check your understanding of café dialogues and the accusative case.",
        content: [
          {
            question: "Which form is grammatically correct for 'I would like a coffee'?",
            questionUrdu: "درست جملہ منتخب کریں:",
            options: ["Ich möchte einen Kaffee", "Ich möchte ein Kaffee", "Ich möchte eine Kaffee", "Ich möchte der Kaffee"],
            correctIndex: 0,
            explanation: "Kaffee is masculine (der Kaffee), so in accusative it takes 'einen'."
          }
        ]
      }
    ]
  },
  // --- A2 Level Lessons ---
  {
    id: "a2-u1",
    unitNumber: 3,
    level: "A2",
    title: "Navigating Public Transport & DB Train",
    titleUrdu: "ٹرانسپورٹ اور ڈوئچے بان ٹرین کا سفر",
    durationMinutes: 20,
    xpReward: 70,
    category: "Travel & Transit",
    summary: "Learn to read train timetables, ask for platform numbers (Gleis), buy tickets, and handle delays.",
    summaryUrdu: "ٹرین ٹکٹ خریدنا، پلیٹ فارم معلوم کرنا اور تاخیر سے متعلق بات چیت۔",
    steps: [
      {
        type: "vocabulary",
        title: "Transit Terms",
        titleUrdu: "ٹرانسپورٹ کے ضروری الفاظ",
        description: "Vocabulary for Hauptbahnhof (Central Station) and DB travel.",
        content: [
          { german: "der Bahnhof", urdu: "ریلوے اسٹیشن", english: "the train station", phonetics: "dayr BAHN-hohf", ipa: "/deːɐ̯ ˈbaːnhoːf/" },
          { german: "das Gleis", urdu: "پلیٹ فارم / ٹریک نمبر", english: "the track/platform", phonetics: "dahs GLYSE", ipa: "/das ɡlaɪ̯s/" },
          { german: "die Fahrkarte", urdu: "سفر کا ٹکٹ", english: "the travel ticket", phonetics: "dee FAHR-kar-tuh", ipa: "/diː ˈfaːɐ̯ˌkaʁtə/" },
          { german: "die Verspätung", urdu: "تاخیر / لیٹ ہونا", english: "the delay", phonetics: "dee fer-SHPAY-toong", ipa: "/diː fɛɐ̯ˈʃpɛːtʊŋ/" },
          { german: "umsteigen", urdu: "گاڑی / ٹرین بدلنا", english: "to transfer/change trains", phonetics: "OOM-shty-gen", ipa: "/ˈʊmˌʃtaɪ̯ɡn̩/" }
        ]
      },
      {
        type: "pronunciation",
        title: "The 'st' and 'sp' sound at word beginnings",
        titleUrdu: "شروع کے 'st' اور 'sp' کو 'شت' اور 'شپ' بولنا",
        description: "In standard German, 'st' sounds like 'sht' and 'sp' sounds like 'shp'.",
        content: {
          sound: "ʃt / ʃp",
          guideUrdu: "جرمن میں شروع میں آنے والے st کو 'شت' اور sp کو 'شپ' بولا جاتا ہے، جیسے Station کو 'شتاسیون'۔",
          guideEnglish: "Initial 'st' sounds like 'sht' (e.g. Stunde) and 'sp' sounds like 'shp' (e.g. spät).",
          practiceWords: ["Station", "spät", "umsteigen", "Stunde"]
        }
      },
      {
        type: "listening",
        title: "Station Announcement at Frankfurt Hbf",
        titleUrdu: "فرینکفرٹ اسٹیشن پر اعلانات سننا",
        description: "Listen to the official railway announcement.",
        content: {
          dialogueLines: [
            { speaker: "Ansage", german: "Achtung an Gleis 4: Der ICE 578 nach Hamburg fährt heute mit 15 Minuten Verspätung ab.", urdu: "توجہ فرمائیں پلیٹ فارم 4 پر: ہیمبرگ جانے والی ICE ٹرین 15 منٹ تاخیر سے روانہ ہوگی۔", english: "Attention on Platform 4: ICE 578 to Hamburg departs today with a 15-minute delay." },
            { speaker: "Reisender", german: "Entschuldigung, muss ich in Hannover umsteigen?", urdu: "معاف کیجیے گا، کیا مجھے ہینوور میں ٹرین بدلنی ہوگی؟", english: "Excuse me, do I have to change trains in Hanover?" },
            { speaker: "Schaffner", german: "Nein, dieser Zug fährt direkt durch.", urdu: "نہیں، یہ ٹرین براہ راست جاتی ہے۔", english: "No, this train runs direct." }
          ]
        }
      },
      {
        type: "grammar",
        title: "Modal Verbs: müssen, können, wollen",
        titleUrdu: "امدادی افعال (Modal Verbs)",
        description: "Modal verb conjugated in Position 2, main infinitive verb kicks to the very END of the sentence.",
        content: {
          table: [
            ["Modal Verb", "Meaning", "Example Sentence"],
            ["müssen", "must / have to", "Ich muss ein Ticket kaufen."],
            ["können", "can / to be able to", "Können Sie mir helfen?"],
            ["wollen", "want to", "Wir wollen nach München fahren."]
          ],
          goldenRule: "Modal Verb Bracket Rule: Modal verb in Pos 2 -> Base Infinitive at the absolute END of the clause!"
        }
      },
      {
        type: "speaking",
        title: "Ask for Directions to the Train",
        titleUrdu: "پلیٹ فارم کے بارے میں پوچھیں",
        description: "Speak into the microphone.",
        content: {
          promptGerman: "Entschuldigung, auf welchem Gleis fährt der Zug nach Berlin ab?",
          promptUrdu: "معاف کیجیے گا، برلن جانے والی ٹرین کس پلیٹ فارم سے روانہ ہوتی ہے؟",
          phonetics: "Ent-SHOOL-dee-goong, owf VEL-khem Glyse fayrt dayr Tsook nahkh Bayr-LEEN ahp?"
        }
      },
      {
        type: "conversation",
        title: "Ticket Counter Dialogue",
        titleUrdu: "ٹکٹ کاؤنٹر پر مکالمہ",
        description: "Buy a round-trip ticket to Munich.",
        content: {
          initialGreeting: "Guten Tag! Wohin möchten Sie reisen?",
          suggestedResponse: "Ich möchte eine Fahrkarte nach München, bitte. Einfach oder hin und zurück?"
        }
      },
      {
        type: "quiz",
        title: "Transit Quiz",
        titleUrdu: "ٹرانسپورٹ کوئز",
        description: "Test modal verb structure.",
        content: [
          {
            question: "Which sentence has correct German word order with modal verbs?",
            questionUrdu: "درست جملہ کون سا ہے؟",
            options: ["Ich muss eine Fahrkarte kaufen.", "Ich muss kaufen eine Fahrkarte.", "Ich eine Fahrkarte muss kaufen.", "Kaufen ich muss eine Fahrkarte."],
            correctIndex: 0,
            explanation: "Modal verb in position 2 ('muss'), infinitive verb at the end ('kaufen')."
          }
        ]
      }
    ]
  },
  // --- B1 Level Lessons ---
  {
    id: "b1-u1",
    unitNumber: 4,
    level: "B1",
    title: "Job Interview & Professional Etiquette",
    titleUrdu: "ملازمت کا انٹرویو اور پیشہ ورانہ گفتگو",
    durationMinutes: 25,
    xpReward: 90,
    category: "Career & Business",
    summary: "Describe your professional background, strengths, weaknesses, and motivations in formal German (Sie).",
    summaryUrdu: "انٹرویو میں اپنے تجربے، مہارت اور خوبیوں کو شائستہ جرمن میں بیان کرنا۔",
    steps: [
      {
        type: "vocabulary",
        title: "Career & Workplace",
        titleUrdu: "کیریئر کے اعلیٰ الفاظ",
        description: "B1 business vocabulary for resumes and interviews.",
        content: [
          { german: "die Berufserfahrung", urdu: "پیشہ ورانہ تجربہ", english: "work experience", phonetics: "dee buh-ROOFS-er-fah-roong", ipa: "/diː bəˈʁuːfsʔɛɐ̯ˌfaːʁʊŋ/" },
          { german: "die Stärken und Schwächen", urdu: "خوبیاں اور کمزوریاں", english: "strengths and weaknesses", phonetics: "dee SHTAIR-ken oont SHVEKH-en", ipa: "/diː ˈʃtɛʁkn̩ ʊnt ˈʃvɛçn̩/" },
          { german: "teamfähig", urdu: "ٹیم میں کام کرنے کی صلاحیت رکھنے والا", english: "team-player / cooperative", phonetics: "TEEM-fay-ikh", ipa: "/ˈtiːmˌfɛːɪç/" },
          { german: "die Herausforderung", urdu: "چیلنج / آزمائش", english: "challenge", phonetics: "dee her-OWS-for-duh-roong", ipa: "/diː hɛɐ̯ˈʔaʊ̯sfɔʁdəʁʊŋ/" },
          { german: "sich bewerben um", urdu: "ملازمت کے لیے درخواست دینا", english: "to apply for", phonetics: "zikh buh-VAIR-ben oom", ipa: "/zɪç bəˈvɛʁbn̩ ʊm/" }
        ]
      },
      {
        type: "pronunciation",
        title: "Compound Words Rhythm (Berufserfahrung)",
        titleUrdu: "مرکب الفاظ (Compound Words) کا صحیح اتار چڑھاؤ",
        description: "Place primary stress on the first root element in German compound nouns.",
        content: {
          sound: "Stress rules",
          guideUrdu: "جرمن میں لمبے مرکب الفاظ کا زور ہمیشہ پہلے جزو پر ہوتا ہے: BE-rufs-er-fah-rung.",
          guideEnglish: "Compound words stress the first root noun.",
          practiceWords: ["Berufserfahrung", "Vorstellungsgespräch", "Arbeitsvertrag", "Aufgabengebiet"]
        }
      },
      {
        type: "listening",
        title: "Interview with HR Director in Frankfurt",
        titleUrdu: "انٹرویو گفتگو کی سماعت",
        description: "Listen to the candidate discussing their motivation.",
        content: {
          dialogueLines: [
            { speaker: "Interviewer", german: "Warum möchten Sie gerade bei unserem Unternehmen arbeiten?", urdu: "آپ خاص طور پر ہماری کمپنی میں کام کیوں کرنا چاہتے ہیں؟", english: "Why would you like to work specifically at our company?" },
            { speaker: "Bewerber", german: "Weil Ihr Unternehmen innovative Projekte leitet und ich meine Kenntnisse optimal einbringen kann.", urdu: "کیونکہ آپ کی کمپنی جدید منصوبوں کی رہنمائی کرتی ہے اور میں اپنی مہارت کو بہترین انداز میں استعمال کر سکتا ہوں۔", english: "Because your company leads innovative projects and I can contribute my skills optimally." }
          ]
        }
      },
      {
        type: "grammar",
        title: "Subordinate Clauses with 'weil' & 'dass' (Nebensätze)",
        titleUrdu: "ماتحت جملے (Subordinate Clauses: weil/dass)",
        description: "Subordinating conjunctions (weil, dass, obwohl, wenn) send the conjugated verb to the very END of the clause.",
        content: {
          table: [
            ["Conjunction", "Function", "Example"],
            ["weil (because)", "Causal reason", "Ich lerne Deutsch, weil ich in Berlin arbeiten will."],
            ["dass (that)", "Reporting fact", "Ich glaube, dass dieses Projekt sehr wichtig ist."],
            ["obwohl (although)", "Contrast", "Obwohl Deutsch schwer ist, macht es mir Spaß."]
          ],
          goldenRule: "In Nebensätze introduced by 'weil' or 'dass', the verb moves to the absolute last position!"
        }
      },
      {
        type: "speaking",
        title: "Explain Your Career Motivation",
        titleUrdu: "اپنے کیریئر کا مقصد بیان کریں",
        description: "Speak your sentence clearly into the microphone.",
        content: {
          promptGerman: "Ich bewerbe mich um diese Stelle, weil ich über mehrjährige Berufserfahrung verfüge.",
          promptUrdu: "میں اس ملازمت کے لیے درخواست دے رہا ہوں کیونکہ میرے پاس کئی سال کا تجربہ ہے۔",
          phonetics: "Ikh buh-VAIR-buh mikh oom DEE-zuh SHTEL-luh, vyle ikh UE-ber mayr-YAY-ree-guh buh-ROOFS-er-fah-roong fer-FUE-guh."
        }
      },
      {
        type: "conversation",
        title: "Simulated Job Interview",
        titleUrdu: "فرضی نوکری کا انٹرویو",
        description: "Answer the HR manager's opening question.",
        content: {
          initialGreeting: "Guten Tag! Erzählen Sie mir bitte etwas über Ihre bisherige Berufserfahrung.",
          suggestedResponse: "Sehr gerne. In den letzten drei Jahren habe ich als Softwareentwickler gearbeitet..."
        }
      },
      {
        type: "quiz",
        title: "B1 Career Quiz",
        titleUrdu: "B1 کیریئر کوئز",
        description: "Test subordinate clause syntax.",
        content: [
          {
            question: "Which sentence correctly places the verb with 'weil'?",
            questionUrdu: "درست ماتحت جملہ کون سا ہے؟",
            options: [
              "Ich lerne Deutsch, weil ich in Deutschland leben möchte.",
              "Ich lerne Deutsch, weil ich möchte in Deutschland leben.",
              "Ich lerne Deutsch, weil möchte ich in Deutschland leben.",
              "Ich lerne Deutsch, weil in Deutschland ich leben möchte."
            ],
            correctIndex: 0,
            explanation: "'weil' sends the conjugated modal verb 'möchte' to the very end."
          }
        ]
      }
    ]
  }
];
