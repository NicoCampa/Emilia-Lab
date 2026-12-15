import type { Translate } from "./locales";
export type Language = "it" | "en";

export const contactEmail = "nicolo@emilia-lab.com";
export const firstLessonUrl = "/learn/il-potere-del-contesto";

export function earlyAccessUrl(t: Translate) {
  const subject = t(
    "Emilia Lab Academy — accesso anticipato",
    "Emilia Lab Academy — early access",
  );
  const body = [
    t("Ciao Emilia Lab,", "Hi Emilia Lab,"),
    t(
      "Vorrei sapere quando sarà disponibile Emilia Lab Academy.",
      "I’d like to know when Emilia Lab Academy becomes available.",
    ),
    "",
    t("Il mio obiettivo con l’AI", "My goal with AI") + ": ",
  ].join("\n");
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const siteContent = {
  it: {
    meta: {
      title: "Emilia Lab — Siti web, contenuti e automazioni AI per le imprese",
      description:
        "Studio AI indipendente per le imprese italiane. Siti web, SEO e GEO, campagne creative, chatbot, automazioni, modelli decisionali e formazione.",
    },
    nav: {
      services: "Servizi",
      projects: "Progetti",
      lab: "Laboratorio",
      contact: "Contattami",
      open: "Apri menu",
      close: "Chiudi menu",
    },
    paths: {
      title: "Dalla curiosità\nalla competenza.",
      body: "Un passo alla volta. Parti dalle basi, poi scegli cosa vuoi creare.",
      start: "Inizia il percorso",
      program: "Scopri il programma",
      available: "3 lezioni · Gratuito",
      soon: "In preparazione",
      items: [
        {
          title: "Capire l’AI",
          description:
            "Modelli, prompt e risposte da verificare. Le basi per iniziare con consapevolezza.",
          topics: [
            "Il potere del contesto",
            "Scegliere un modello",
            "Verificare le risposte",
          ],
        },
        {
          title: "Usare l’AI",
          description:
            "Dai documenti alla ricerca: porta l’AI nelle cose che fai ogni giorno.",
          topics: [
            "Lavorare con i documenti",
            "Ricerca e fonti",
            "Un workflow da riutilizzare",
          ],
        },
        {
          title: "Costruire con l’AI",
          description:
            "API, automazioni e agenti. Trasforma un’idea nel tuo primo progetto.",
          topics: [
            "Le API, in pratica",
            "Dai documenti a un assistente",
            "La tua prima automazione",
          ],
        },
      ],
    },
    playground: {
      title: "Stessa domanda.\nNuove prospettive.",
      body: "Confronta due risposte, osserva le differenze e impara cosa cambia quando aggiungi contesto.",
      open: "Apri il playground",
      label: "Esperimento guidato",
      generic: "Prompt generico",
      context: "Con contesto",
      response: "Risposta",
      disclosure: "Esempio didattico · Risposte preparate per l’esercizio",
      question: "Quale risposta è più chiara per questo pubblico?",
      choice: "Scegli la risposta",
      feedback:
        "Un buon confronto parte dai criteri: chiarezza, accuratezza e rispetto della richiesta. La tua preferenza è un punto di partenza, non una verifica dei fatti.",
      scenarios: "Scegli un esperimento",
      intro:
        "Qui impari a osservare le risposte. Gli esempi sono preparati, così puoi concentrarti su cosa cambia: nessuna chiamata a modelli dal vivo.",
      next: "Vuoi capire perché cambia?",
      lesson: "Segui la lezione sul contesto",
      takeaway: "Da osservare",
      reset: "Ricomincia il confronto",
    },
    learn: {
      title: "Academy.",
      body: "Inizia con tre lezioni gratuite. Ogni concetto diventa un esperimento, ogni esperimento una competenza in più.",
      intro: "Il tuo primo percorso",
      course: "Capire l’AI",
      description:
        "Le basi per usare i modelli con più criterio. Tre lezioni brevi, un esperimento alla volta.",
      progress: "Il tuo percorso",
      completed: "completate",
      start: "Inizia",
      resume: "Riprendi",
      review: "Ripassa",
      minutes: "min",
      free: "Gratuito",
      reset: "Azzera i progressi",
      saved:
        "I progressi restano in questo browser. Nessun account necessario.",
      upcoming: "E poi, scegli dove andare.",
      program: "Il programma in preparazione",
      availability:
        "Questo percorso è in preparazione. Il programma potrà evolvere con i primi studenti.",
      notify: "Chiedi aggiornamenti via email",
      close: "Chiudi il programma",
      complete: "Primo percorso completato.",
      completeBody:
        "Hai imparato a dare contesto, scegliere con criterio e verificare. Continua a sperimentare nel playground.",
    },
    lesson: {
      back: "Tutti i percorsi",
      course: "Capire l’AI",
      lesson: "Lezione",
      of: "di",
      steps: ["Capisci", "Sperimenta", "Verifica"],
      next: "Continua",
      previous: "Indietro",
      try: "Prova l’esperimento",
      quiz: "Metti alla prova quello che hai capito.",
      choose: "Scegli una risposta per vedere il feedback.",
      correct: "Esatto. Hai colto il punto.",
      retry: "Quasi. Prova a pensarci ancora.",
      finish: "Completa la lezione",
      done: "Lezione completata!",
      doneBody:
        "Un passo in più. Il tuo progresso è stato aggiornato in questo browser.",
      nextLesson: "Prossima lezione",
      allDone: "Vedi il tuo percorso",
      read: "Il concetto, in breve",
      experiment: "Ora prova tu.",
      prepared: "Esempio didattico preparato: nessuna generazione dal vivo.",
      takeaway: "Da portare con te",
      position: "Passo",
      progress: "Avanzamento della lezione",
    },
    footer: {
      tagline: "L’intelligenza artificiale, un esperimento alla volta.",
      contact: "Contatti",
      privacy: "Privacy",
      copyright: "Fatto in Italia, per chi vuole imparare.",
      skip: "Vai al contenuto",
    },
    privacy: {
      title: "I tuoi dati,\ncon semplicità.",
      intro:
        "Puoi visitare il sito e provare gli strumenti senza creare un account.",
      sections: [
        {
          title: "Progressi e lingua",
          body: "Le lezioni completate e la lingua scelta vengono salvate nella memoria locale del tuo browser. Non vengono sincronizzate con un account. Puoi azzerare i progressi dalla pagina Academy o eliminare i dati del sito dal browser.",
        },
        {
          title: "Esperimenti guidati",
          body: "Il playground mostra esempi didattici già preparati. Le tue scelte restano nella pagina e non vengono inviate a fornitori di modelli AI.",
        },
        {
          title: "Laboratorio",
          body: "Il controllo di visibilità invia al server il dominio pubblico indicato per leggerne la pagina iniziale. Il classificatore usa regole locali. Se disponibile, puoi scegliere di inviare il testo di esempio a TypeSafe AI per una valutazione con Jev. Usa solo esempi inventati, senza dati personali. La chat dimostrativa, il confronto fotografico e il calcolo dei tempi funzionano nel browser.",
        },
        {
          title: "Contatti",
          body: "Il modulo di contatto prepara una bozza nella tua app email. Nessun messaggio viene inviato automaticamente. Se ci scrivi, riceviamo l’indirizzo e il contenuto che scegli di inviare per rispondere alla tua richiesta.",
        },
        {
          title: "Hosting",
          body: "Il sito è ospitato su Vercel. L’erogazione del servizio può comportare il trattamento di dati tecnici di connessione da parte dell’hosting. In questa versione non abbiamo aggiunto strumenti di analisi pubblicitaria o di tracciamento marketing.",
        },
      ],
      contact: "Per domande sui dati, scrivici a",
    },
  },
  en: {
    meta: {
      title: "Emilia Lab — Websites, content and AI automation for business",
      description:
        "Independent AI studio for websites, SEO and GEO, creative campaigns, chatbots, automation, decision models and training.",
    },
    nav: {
      services: "Services",
      projects: "Projects",
      lab: "Lab",
      contact: "Contact me",
      open: "Open menu",
      close: "Close menu",
    },
    paths: {
      title: "From curiosity\nto capability.",
      body: "One step at a time. Start with the basics, then choose what you want to create.",
      start: "Start learning",
      program: "Explore the syllabus",
      available: "3 lessons · Free",
      soon: "In development",
      items: [
        {
          title: "Understand AI",
          description:
            "Models, prompts and answers worth checking. The foundations for a thoughtful start.",
          topics: [
            "The power of context",
            "Choosing a model",
            "Checking the answers",
          ],
        },
        {
          title: "Use AI",
          description:
            "From documents to research: bring AI into the things you do every day.",
          topics: [
            "Working with documents",
            "Research and sources",
            "A reusable workflow",
          ],
        },
        {
          title: "Build with AI",
          description:
            "APIs, automation and agents. Turn an idea into your first project.",
          topics: [
            "APIs in practice",
            "An assistant for your documents",
            "Your first automation",
          ],
        },
      ],
    },
    playground: {
      title: "Same question.\nNew perspectives.",
      body: "Compare two answers, notice the differences and learn what changes when you add context.",
      open: "Open the playground",
      label: "Guided experiment",
      generic: "Generic prompt",
      context: "With context",
      response: "Answer",
      disclosure: "Educational example · Answers prepared for this exercise",
      question: "Which answer is clearer for this audience?",
      choice: "Choose answer",
      feedback:
        "A useful comparison starts with criteria: clarity, accuracy and following the request. Your preference is a starting point, not a fact-check.",
      scenarios: "Choose an experiment",
      intro:
        "Learn to look closely at answers. These examples are prepared so you can focus on what changes: no live model calls are made.",
      next: "Want to understand why it changes?",
      lesson: "Take the context lesson",
      takeaway: "What to notice",
      reset: "Restart the comparison",
    },
    learn: {
      title: "Academy.",
      body: "Start with three free lessons. Turn each concept into an experiment, and each experiment into a new skill.",
      intro: "Your first learning path",
      course: "Understand AI",
      description:
        "The foundations for using models thoughtfully. Three short lessons, one experiment at a time.",
      progress: "Your learning path",
      completed: "completed",
      start: "Start",
      resume: "Continue",
      review: "Review",
      minutes: "min",
      free: "Free",
      reset: "Reset progress",
      saved: "Progress stays in this browser. No account needed.",
      upcoming: "Then choose where to go.",
      program: "The syllabus in development",
      availability:
        "This path is in development. The syllabus may evolve with our first learners.",
      notify: "Ask for updates by email",
      close: "Close syllabus",
      complete: "First learning path complete.",
      completeBody:
        "You have learned to add context, choose thoughtfully and check answers. Keep experimenting in the playground.",
    },
    lesson: {
      back: "All learning paths",
      course: "Understand AI",
      lesson: "Lesson",
      of: "of",
      steps: ["Understand", "Experiment", "Check"],
      next: "Continue",
      previous: "Back",
      try: "Try the experiment",
      quiz: "Put what you have learned to the test.",
      choose: "Choose an answer to see feedback.",
      correct: "Exactly. You’ve got it.",
      retry: "Almost. Give it another thought.",
      finish: "Complete lesson",
      done: "Lesson complete!",
      doneBody:
        "One more step. Your progress has been updated in this browser.",
      nextLesson: "Next lesson",
      allDone: "View your learning path",
      read: "The idea, in brief",
      experiment: "Now try it yourself.",
      prepared: "Prepared educational example: no live generation.",
      takeaway: "Take this with you",
      position: "Step",
      progress: "Lesson progress",
    },
    footer: {
      tagline: "Artificial intelligence, one experiment at a time.",
      contact: "Contact",
      privacy: "Privacy",
      copyright: "Made in Italy, for curious minds.",
      skip: "Skip to content",
    },
    privacy: {
      title: "Your data,\nkept simple.",
      intro: "You can explore this site and try the tools without an account.",
      sections: [
        {
          title: "Progress and language",
          body: "Completed lessons and your language preference are stored in your browser’s local storage. They are not synced to an account. Reset progress on the Academy page or clear the site data in your browser.",
        },
        {
          title: "Guided experiments",
          body: "The playground displays prepared educational examples. Your choices stay on the page and are not sent to AI model providers.",
        },
        {
          title: "Lab",
          body: "The visibility checker sends the public domain to the server to read its homepage. The classifier uses local rules. When available, you can choose to send sample text to TypeSafe AI for a Jev classification. Only use fictional examples without personal information. The demo chat, photo comparison and time calculator run in your browser.",
        },
        {
          title: "Contact",
          body: "The contact form prepares a draft in your email app. No message is sent automatically. If you write to us, we receive your address and the content you choose to send so we can answer your request.",
        },
        {
          title: "Hosting",
          body: "The website is hosted on Vercel. Serving the site may involve the hosting provider processing technical connection data. We have not added advertising analytics or marketing tracking tools in this version.",
        },
      ],
      contact: "For questions about your data, write to",
    },
  },
};
