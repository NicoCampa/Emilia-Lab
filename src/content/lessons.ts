import type { Language } from "./site";

type LessonCopy = {
  title: string;
  description: string;
  paragraphs: string[];
  takeaway: string;
  practiceTitle: string;
  variants: { label: string; prompt: string; response: string; note: string }[];
  question: string;
  answers: string[];
  feedback: string[];
};

type Lesson = {
  slug: string;
  duration: number;
  correctAnswer: number;
  it: LessonCopy;
  en: LessonCopy;
};

export const lessons: Lesson[] = [
  {
    slug: "il-potere-del-contesto",
    duration: 5,
    correctAnswer: 1,
    it: {
      title: "Il potere del contesto",
      description:
        "Scopri come una richiesta più chiara cambia la risposta che ottieni.",
      paragraphs: [
        "Un modello di linguaggio genera testo a partire dalla richiesta e dal contesto che riceve. Non conosce automaticamente il tuo obiettivo, il pubblico o il formato che ti serve.",
        "Una richiesta utile chiarisce tre cose: cosa vuoi ottenere, per chi e con quali vincoli. Non serve una formula magica: serve dare al modello le informazioni che rendono il compito comprensibile.",
      ],
      takeaway:
        "Prima di inviare un prompt, chiediti: ho spiegato l’obiettivo, il pubblico e il formato?",
      practiceTitle: "La stessa richiesta, con più informazioni.",
      variants: [
        {
          label: "Poco contesto",
          prompt: "Spiega l’AI.",
          response:
            "L’intelligenza artificiale comprende sistemi che svolgono compiti come riconoscere schemi, generare contenuti e fare previsioni a partire da dati.",
          note: "La risposta è generale: il modello non sa chi la leggerà o quanto approfondire.",
        },
        {
          label: "Contesto chiaro",
          prompt:
            "Spiega un modello di linguaggio a una persona che non programma. Usa un esempio quotidiano e massimo 60 parole.",
          response:
            "Immagina un assistente che ha imparato molti schemi leggendo testi. Quando scrivi una domanda, usa quegli schemi e le parole della conversazione per comporre una risposta. Può aiutarti a scrivere una mail, ma può anche inventare dettagli: controlla quelli importanti.",
          note: "Pubblico, esempio e lunghezza rendono più chiaro il compito. La precisione dei fatti va comunque verificata.",
        },
      ],
      question:
        "Vuoi una spiegazione utile per un collega che non programma. Quale richiesta dà il contesto migliore?",
      answers: [
        "Spiegami tutto sull’AI.",
        "Spiega i modelli di linguaggio a un collega non tecnico, con un esempio e in 100 parole.",
        "Sei l’AI più intelligente: dammi una risposta perfetta.",
      ],
      feedback: [
        "“Tutto” non chiarisce pubblico, profondità o formato. Aggiungi questi elementi.",
        "Hai indicato argomento, pubblico, esempio e lunghezza. Il modello ha un compito più chiaro.",
        "Un complimento al modello non aggiunge informazioni sul compito. Specifica a chi serve la risposta e in quale formato.",
      ],
    },
    en: {
      title: "The power of context",
      description: "Discover how a clearer request changes the answer you get.",
      paragraphs: [
        "A language model generates text from the request and context it receives. It does not automatically know your goal, audience or preferred format.",
        "A useful request clarifies three things: what you want to achieve, who it is for and what constraints matter. There is no magic formula: provide the information that makes the task clear.",
      ],
      takeaway:
        "Before sending a prompt, ask: have I explained the goal, audience and format?",
      practiceTitle: "The same request, with more information.",
      variants: [
        {
          label: "Little context",
          prompt: "Explain AI.",
          response:
            "Artificial intelligence includes systems that perform tasks such as recognising patterns, generating content and making predictions from data.",
          note: "The answer is general: the model does not know who will read it or how much detail they need.",
        },
        {
          label: "Clear context",
          prompt:
            "Explain a language model to someone who does not code. Use an everyday example and no more than 60 words.",
          response:
            "Imagine an assistant that learned many patterns by reading text. When you ask a question, it uses those patterns and the words in the conversation to compose an answer. It can help write an email, but it can also invent details: check the important ones.",
          note: "Audience, example and length make the task clearer. Factual accuracy still needs checking.",
        },
      ],
      question:
        "You want an explanation for a colleague who does not code. Which request provides the most useful context?",
      answers: [
        "Tell me everything about AI.",
        "Explain language models to a non-technical colleague, with an example, in 100 words.",
        "You are the smartest AI: give me a perfect answer.",
      ],
      feedback: [
        "“Everything” does not specify an audience, depth or format. Add those details.",
        "You specified the subject, audience, example and length. The model has a clearer task.",
        "Praising the model adds no useful task information. Explain who needs the answer and in what format.",
      ],
    },
  },
  {
    slug: "scegliere-un-modello",
    duration: 6,
    correctAnswer: 2,
    it: {
      title: "Scegliere un modello",
      description:
        "Impara a confrontare le capacità in base al compito, non al nome.",
      paragraphs: [
        "I modelli possono avere capacità, velocità e costi diversi. Alcuni accettano solo testo; altri possono elaborare anche immagini o audio. Le capacità effettive dipendono dal modello e da come viene offerto.",
        "Per scegliere, parti dal lavoro da fare. Prepara alcuni esempi rappresentativi e confronta le risposte con gli stessi criteri: correttezza, rispetto delle istruzioni, tempo e costo. Una singola risposta riuscita non dimostra che un modello sia sempre migliore.",
      ],
      takeaway:
        "Scegli il modello sul tuo compito e verifica le sue capacità. Non esiste un vincitore universale.",
      practiceTitle: "Cambia il compito. Cambiano i criteri.",
      variants: [
        {
          label: "Riassumere un testo",
          prompt: "Devo riassumere una mail breve, molte volte al giorno.",
          response:
            "Confronta la fedeltà al testo, il rispetto della lunghezza richiesta, la velocità e il costo. Un modello più costoso non è automaticamente necessario per questo compito.",
          note: "Questi sono criteri di confronto, non una classifica di modelli reali.",
        },
        {
          label: "Leggere un’immagine",
          prompt: "Devo estrarre le informazioni da una foto di una tabella.",
          response:
            "Verifica prima che il modello accetti immagini. Poi controlla l’accuratezza su foto rappresentative: una tabella nitida e una sfocata possono dare risultati molto diversi.",
          note: "La capacità di ricevere immagini è necessaria per il compito, ma non garantisce un’estrazione corretta.",
        },
      ],
      question:
        "Qual è il modo più utile per scegliere tra due modelli per il tuo lavoro?",
      answers: [
        "Scegliere quello con il nome più conosciuto.",
        "Scegliere quello che ha dato una risposta più lunga una volta.",
        "Testarli sugli stessi compiti rappresentativi e confrontare qualità, velocità e costo.",
      ],
      feedback: [
        "La notorietà non misura quanto un modello sia adatto al tuo caso. Provalo su esempi del tuo lavoro.",
        "Lunghezza e qualità non sono la stessa cosa. Servono criteri e più esempi comparabili.",
        "Un piccolo test rappresentativo ti aiuta a scegliere in base a ciò che ti serve davvero.",
      ],
    },
    en: {
      title: "Choosing a model",
      description:
        "Compare capabilities for the task, instead of choosing by name.",
      paragraphs: [
        "Models can differ in capabilities, speed and cost. Some accept text only; others can also process images or audio. Actual capabilities depend on the model and how it is offered.",
        "Start with the work you need to do. Prepare representative examples and compare answers using the same criteria: correctness, following instructions, time and cost. One good answer does not prove that a model is always better.",
      ],
      takeaway:
        "Choose for your task and check actual capabilities. There is no universal winner.",
      practiceTitle: "Change the task. Change the criteria.",
      variants: [
        {
          label: "Summarise text",
          prompt: "I need to summarise short emails many times a day.",
          response:
            "Compare faithfulness to the text, following the requested length, speed and cost. A more expensive model is not automatically necessary for this task.",
          note: "These are comparison criteria, not a ranking of real models.",
        },
        {
          label: "Read an image",
          prompt: "I need to extract information from a photo of a table.",
          response:
            "First check that the model accepts images. Then test accuracy on representative photos: a sharp and a blurry table can produce very different results.",
          note: "Accepting images is necessary for this task, but does not guarantee correct extraction.",
        },
      ],
      question:
        "What is the most useful way to choose between two models for your work?",
      answers: [
        "Choose the one with the most famous name.",
        "Choose the one that gave a longer answer once.",
        "Test both on the same representative tasks and compare quality, speed and cost.",
      ],
      feedback: [
        "Name recognition does not measure suitability. Try examples from your actual work.",
        "Length and quality are different. Use clear criteria and several comparable examples.",
        "A small representative test helps you choose based on what you actually need.",
      ],
    },
  },
  {
    slug: "verificare-le-risposte",
    duration: 5,
    correctAnswer: 0,
    it: {
      title: "Verificare le risposte",
      description:
        "Distingui una risposta convincente da una risposta verificata.",
      paragraphs: [
        "Una risposta scorrevole può contenere errori, dettagli inventati o fonti inesistenti. La sicurezza del tono non è una prova di accuratezza. Anche due modelli possono ripetere lo stesso errore.",
        "Per dati e affermazioni importanti, controlla la fonte originale. Se chiedi un riassunto, confrontalo con il documento. Se mancano informazioni, una buona risposta dovrebbe segnalarlo, senza riempire i vuoti con dettagli plausibili.",
      ],
      takeaway:
        "Il modello può aiutarti a trovare cosa controllare. La verifica parte da una fonte attendibile e pertinente.",
      practiceTitle: "Un esempio inventato. Un controllo concreto.",
      variants: [
        {
          label: "La risposta",
          prompt:
            "Documento di esempio: “La biblioteca apre dal lunedì al venerdì alle 8:30. Il sabato alle 9:00.” Domanda: a che ora apre venerdì?",
          response: "La biblioteca apre venerdì alle 9:00.",
          note: "La risposta sembra chiara, ma contraddice il documento. Un tono sicuro non la rende corretta.",
        },
        {
          label: "La verifica",
          prompt:
            "Confronta la risposta con questa riga: “Dal lunedì al venerdì alle 8:30.”",
          response:
            "Venerdì è incluso nell’intervallo lunedì–venerdì: l’orario corretto nel documento è 8:30, non 9:00.",
          note: "Hai verificato il dato nella fonte disponibile. L’esempio è fittizio: non riguarda una biblioteca reale.",
        },
      ],
      question:
        "Un modello cita un dato importante con grande sicurezza. Qual è il passo successivo?",
      answers: [
        "Controllare il dato nella fonte originale e verificare che la fonte lo supporti.",
        "Fidarsi, perché la risposta è scritta bene.",
        "Chiedere a un secondo modello e considerare l’accordo una prova definitiva.",
      ],
      feedback: [
        "Esatto: la fonte deve esistere ed essere pertinente all’affermazione. Il confronto con un altro modello può aiutare, ma non sostituisce questa verifica.",
        "La forma non garantisce l’accuratezza. Cerca una fonte che supporti il dato.",
        "Due modelli possono condividere lo stesso errore. L’accordo non sostituisce la verifica nella fonte.",
      ],
    },
    en: {
      title: "Checking the answers",
      description: "Tell a convincing answer apart from a verified one.",
      paragraphs: [
        "A fluent answer can contain mistakes, invented details or sources that do not exist. A confident tone is not proof of accuracy. Two models can also repeat the same error.",
        "Check important facts and claims against the original source. Compare a summary with its document. When information is missing, a useful answer should acknowledge that instead of filling gaps with plausible details.",
      ],
      takeaway:
        "A model can help you identify what to check. Verification starts with a trustworthy, relevant source.",
      practiceTitle: "A fictional example. A concrete check.",
      variants: [
        {
          label: "The answer",
          prompt:
            "Sample document: “The library opens Monday to Friday at 8:30. On Saturday it opens at 9:00.” Question: when does it open on Friday?",
          response: "The library opens on Friday at 9:00.",
          note: "The answer looks clear, but contradicts the document. Confidence does not make it correct.",
        },
        {
          label: "The check",
          prompt:
            "Compare the answer with this line: “Monday to Friday at 8:30.”",
          response:
            "Friday is included in Monday–Friday: the correct time in the document is 8:30, not 9:00.",
          note: "You checked the fact against the available source. This example is fictional and does not describe a real library.",
        },
      ],
      question:
        "A model confidently cites an important fact. What should you do next?",
      answers: [
        "Check the original source and confirm it supports the claim.",
        "Trust it because the answer is well written.",
        "Ask a second model and treat agreement as definitive proof.",
      ],
      feedback: [
        "Exactly: the source must exist and support the specific claim. Another model can help, but cannot replace this check.",
        "Good writing does not guarantee accuracy. Find a source supporting the fact.",
        "Two models can share the same mistake. Agreement does not replace checking the source.",
      ],
    },
  },
];

export function getLesson(slug: string, language: Language) {
  const lesson = lessons.find((item) => item.slug === slug);
  return lesson ? { ...lesson, copy: lesson[language] } : undefined;
}
