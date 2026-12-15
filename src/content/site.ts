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
        "Puoi salvare i progressi su questo dispositivo quando completi una lezione.",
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
        "Hai completato la lezione. Puoi proseguire con il percorso.",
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
      title: "Privacy e dati del browser",
      intro:
        "Puoi visitare il sito e provare gli strumenti senza creare un account.",
      sections: [
        {
          title: "Titolare del trattamento",
          body: "Il titolare del trattamento è Nicolo Campagnoli, che opera come Emilia Lab. Trovi i suoi recapiti nelle informazioni legali.",
        },
        {
          title: "Cookie e memoria locale",
          body: "Il sito non usa cookie pubblicitari, strumenti di analisi del traffico o pixel di marketing. Solo se lo scegli, salviamo in localStorage il codice della lingua e gli identificativi delle lezioni completate. Il sito non sincronizza questi dati con un account o un server. Puoi cancellarli e revocare la scelta qui sotto in qualsiasi momento (§ 25, comma 1, TDDDG e, ove applicabile, art. 6, par. 1, lett. a, GDPR). Altrimenti la memoria locale resta fino a quando la cancelli dal browser o il browser la rimuove.",
        },
        {
          title: "Esperimenti guidati",
          body: "Il playground mostra esempi didattici già preparati. Le tue scelte restano nella pagina e non vengono inviate a fornitori di modelli AI.",
        },
        {
          title: "Laboratorio",
          body: "Il controllo di visibilità invia al server il dominio pubblico indicato per leggere la sua pagina iniziale e restituire un report. Il dominio viene usato per eseguire il controllo e il sito non conserva una cronologia delle analisi. Il classificatore delle richieste, la chat dimostrativa, il confronto fotografico e il calcolo dei tempi funzionano nel browser. Usa esempi inventati senza dati personali.",
        },
        {
          title: "Contatti",
          body: "Il modulo prepara una bozza nella tua app di posta. Emilia Lab riceve il tuo indirizzo, il nome e il contenuto solo quando invii l’email. Uso questi dati per rispondere alle richieste di preventivo o di servizi (art. 6, par. 1, lett. b, GDPR, quando si tratta di misure precontrattuali richieste dall’interessato) e per gestire la corrispondenza generale (legittimo interesse a rispondere e gestire le richieste, lett. f). Conservo i messaggi per il tempo necessario a gestire la richiesta e gli eventuali seguiti. Se nasce un incarico, i documenti necessari sono conservati per gli obblighi di legge applicabili (lett. c) o per la tutela di diritti (lett. f). Il servizio di posta in ingresso è Apple iCloud Mail.",
        },
        {
          title: "Hosting",
          body: "Il sito è ospitato da Vercel Inc. Per fornire, proteggere e diagnosticare il sito e gli strumenti richiesti, il servizio può trattare dati tecnici come l’indirizzo IP, l’ora, il browser e la risorsa richiesta (legittimo interesse a erogare e proteggere il sito, art. 6, par. 1, lett. f, GDPR). I dati tecnici sono conservati secondo le finestre di conservazione del servizio di hosting e il tempo necessario per la sicurezza e la diagnosi.",
        },
        {
          title: "Destinatari e trasferimenti",
          body: "I fornitori di hosting e posta ricevono i dati necessari a erogare i rispettivi servizi. Possono trattarli fuori dallo Spazio economico europeo, anche negli Stati Uniti. Le informative dei fornitori descrivono le garanzie di trasferimento utilizzate, incluse le clausole contrattuali standard e, ove applicabile, le decisioni di adeguatezza. Puoi scrivermi per informazioni sulle garanzie e su come ottenerne una copia.",
        },
        {
          title: "I tuoi diritti",
          body: "Puoi chiedere accesso, rettifica, cancellazione e limitazione del trattamento, esercitare la portabilità quando applicabile, opporti al trattamento basato sul legittimo interesse e revocare il consenso senza pregiudicare il trattamento precedente. Puoi presentare un reclamo all’autorità di controllo del luogo di residenza, di lavoro o della presunta violazione.",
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
      saved: "You can save your progress on this device when you complete a lesson.",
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
        "You’ve finished this lesson. You can continue with the course.",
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
      title: "Privacy and browser data",
      intro: "You can explore this site and try the tools without an account.",
      sections: [
        {
          title: "Data controller",
          body: "The data controller is Nicolo Campagnoli, trading as Emilia Lab. The legal notice lists the contact details.",
        },
        {
          title: "Cookies and local storage",
          body: "The site does not use advertising cookies, traffic analytics or marketing pixels. If you choose to save them, your language code and completed lesson IDs are written to local storage. The site does not sync these saved values with an account or server. You can erase them and withdraw your choice below at any time (§ 25(1) TDDDG and, where applicable, Article 6(1)(a) GDPR). Otherwise, the browser keeps the saved data until you clear it or the browser removes it.",
        },
        {
          title: "Guided experiments",
          body: "The playground displays prepared educational examples. Your choices stay on the page and are not sent to AI model providers.",
        },
        {
          title: "Lab",
          body: "The visibility checker sends the public domain you enter to the server to read its homepage and return a report. It uses the domain to perform the check and the site keeps no history of checks. The enquiry classifier, demo chat, photo comparison and time calculator run in your browser. Use fictional examples without personal information.",
        },
        {
          title: "Contact",
          body: "The form prepares a draft in your email app. Emilia Lab receives your address, name and message only when you send it. I use these details to respond to quote and service requests (Article 6(1)(b) GDPR for pre-contractual steps you request) and to manage general correspondence (legitimate interest in handling and answering enquiries, Article 6(1)(f)). I retain messages for as long as needed to resolve the enquiry and any follow-up. If we enter an agreement, I retain relevant records to meet legal obligations (Article 6(1)(c)) or protect legal claims (Article 6(1)(f)). Apple iCloud Mail handles incoming mail.",
        },
        {
          title: "Hosting",
          body: "Vercel Inc. hosts the site. To deliver, secure and troubleshoot the site and the tools you request, the service may process technical data such as your IP address, request time, browser and requested resource (legitimate interest in operating and securing the service, Article 6(1)(f) GDPR). Technical data is retained according to the host’s retention settings and as needed for security and diagnostics.",
        },
        {
          title: "Recipients and transfers",
          body: "The hosting and mail providers receive the data they need to deliver their services. They may process it outside the European Economic Area, including in the United States. The provider notices describe their transfer safeguards, including standard contractual clauses and adequacy decisions where applicable. You can email me for information about the safeguards and how to obtain a copy.",
        },
        {
          title: "Your rights",
          body: "You can request access, correction, erasure and restriction, exercise data portability where applicable, object to processing based on legitimate interest, and withdraw consent without affecting prior processing. You can lodge a complaint with the supervisory authority where you live, work, or where the alleged infringement took place.",
        },
      ],
      contact: "For questions about your data, write to",
    },
  },
};
