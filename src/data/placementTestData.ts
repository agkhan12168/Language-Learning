import { PlacementTestQuestion } from "../types";

export const PLACEMENT_TEST_QUESTIONS: PlacementTestQuestion[] = [
  {
    id: 1,
    level: "A1",
    type: "multiple_choice",
    questionGerman: "Hallo! Ich _____ Ali und komme aus Lahore.",
    questionUrdu: "خالی جگہ پر کریں: 'ہیلو! میرا نام علی ہے...'",
    questionEnglish: "Fill in the blank: 'Hello! I am named Ali...'",
    options: ["heiße", "heißt", "heißen", "bin heißen"],
    correctIndex: 0,
    explanation: "For 1st person singular 'ich', the regular verb ending is -e ('ich heiße')."
  },
  {
    id: 2,
    level: "A1",
    type: "multiple_choice",
    questionGerman: "Möchten Sie _____ Kaffee mit Milch?",
    questionUrdu: "کیفے کا درست آرٹیکل منتخب کریں:",
    questionEnglish: "Choose the correct accusative article for masculine 'Kaffee':",
    options: ["einen", "ein", "eine", "eines"],
    correctIndex: 0,
    explanation: "Kaffee is masculine ('der Kaffee'). In accusative case (direct object), 'ein' becomes 'einen'."
  },
  {
    id: 3,
    level: "A1",
    type: "multiple_choice",
    questionGerman: "Woher _____ du?",
    questionUrdu: "فعل 'kommen' کی درست شکل بتائیں:",
    questionEnglish: "Select the correct conjugation of 'kommen' for 'du':",
    options: ["kommst", "kommt", "kommen", "komme"],
    correctIndex: 0,
    explanation: "For 2nd person singular informal 'du', the verb ending is -st ('du kommst')."
  },
  {
    id: 4,
    level: "A2",
    type: "multiple_choice",
    questionGerman: "Ich kann heute leider nicht kommen, _____ ich krank bin.",
    questionUrdu: "درست سبب بتانے والا لفظ (Conjunction) چنیں:",
    questionEnglish: "Choose the conjunction that introduces a reason and moves verb to the end:",
    options: ["weil", "denn", "aber", "und"],
    correctIndex: 0,
    explanation: "'weil' sends the conjugated verb 'bin' to the end of the clause."
  },
  {
    id: 5,
    level: "A2",
    type: "multiple_choice",
    questionGerman: "Gestern _____ ich nach München gefahren.",
    questionUrdu: "ماضی (Perfekt) کا امدادی فعل منتخب کریں:",
    questionEnglish: "Select the correct auxiliary verb for movement verb 'fahren' in past perfect:",
    options: ["bin", "habe", "hatte", "wurde"],
    correctIndex: 0,
    explanation: "Verbs of movement (fahren, gehen, fliegen) form the Perfekt with 'sein' ('ich bin gefahren')."
  },
  {
    id: 6,
    level: "A2",
    type: "multiple_choice",
    questionGerman: "Können Sie mir bitte sagen, _____ der nächste Zug abfährt?",
    questionUrdu: "وقت سے متعلق سوالیہ لفظ چنیں:",
    questionEnglish: "Choose the correct question word for 'when':",
    options: ["wann", "wenn", "wo", "wer"],
    correctIndex: 0,
    explanation: "'wann' is used for direct and indirect questions regarding time."
  },
  {
    id: 7,
    level: "B1",
    type: "multiple_choice",
    questionGerman: "Wenn ich mehr Zeit hätte, _____ ich mehr Sport treiben.",
    questionUrdu: "فرضی خواہش (Konjunktiv II) کا درست صیغہ منتخب کریں:",
    questionEnglish: "Choose the correct hypothetical subjunctive (Konjunktiv II) form:",
    options: ["würde", "werde", "habe", "kann"],
    correctIndex: 0,
    explanation: "Hypothetical condition in Konjunktiv II uses 'würde + infinitive' ('würde treiben')."
  },
  {
    id: 8,
    level: "B1",
    type: "multiple_choice",
    questionGerman: "Das Buch, _____ ich gestern gekauft habe, ist sehr spannend.",
    questionUrdu: "موصولہ ضمیر (Relative Pronoun) چنیں:",
    questionEnglish: "Select the relative pronoun for neuter noun 'das Buch' in accusative:",
    options: ["das", "die", "der", "dem"],
    correctIndex: 0,
    explanation: "'das Buch' is neuter; in the relative clause it is the direct object of 'gekauft habe' -> 'das'."
  },
  {
    id: 9,
    level: "B2",
    type: "multiple_choice",
    questionGerman: "In Anbetracht der aktuellen Lage _____ die Maßnahmen verschärft werden.",
    questionUrdu: "رسمی اور اعلیٰ جرمن جملے کے لیے درست فعل چنیں:",
    questionEnglish: "Formal passive construction:",
    options: ["müssen", "haben", "sei", "wären"],
    correctIndex: 0,
    explanation: "Modal passive with plural subject 'die Maßnahmen' -> 'müssen verschärft werden'."
  },
  {
    id: 10,
    level: "B2",
    type: "multiple_choice",
    questionGerman: "Je mehr man die Sprache spricht, _____ fließender wird man.",
    questionUrdu: "'Je ... desto' کی مناسب جوڑی منتخب کریں:",
    questionEnglish: "Complete the proportional comparative structure 'Je ... desto':",
    options: ["desto", "als", "wie", "umso mehr"],
    correctIndex: 0,
    explanation: "The standard correlative comparative pair is 'je [comparative] ... desto/umso [comparative]'."
  }
];
