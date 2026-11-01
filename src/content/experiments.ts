export const experiments = {
  it: [
    {
      title: "Spiegare l’AI",
      prompts: [
        "Spiega l’intelligenza artificiale.",
        "Spiega l’intelligenza artificiale a una persona che non ha mai programmato. Usa un esempio quotidiano e massimo 80 parole.",
      ],
      responses: [
        [
          "L’intelligenza artificiale è un insieme di tecnologie che consentono ai sistemi di svolgere compiti come riconoscere schemi, generare contenuti e fare previsioni.",
          "L’AI utilizza metodi computazionali, tra cui il machine learning, per elaborare dati e produrre risultati in diversi ambiti applicativi.",
        ],
        [
          "L’intelligenza artificiale permette ai computer di riconoscere schemi nei dati e usarli per svolgere compiti. Per esempio, un filtro antispam impara a riconoscere caratteristiche delle email indesiderate. Il risultato può essere utile, ma può anche sbagliare.",
          "Pensa al suggerimento della prossima parola sul telefono: osserva quello che hai scritto e propone come continuare, basandosi su schemi appresi. È un esempio di AI. Un assistente conversazionale genera testi più complessi, ma la sua risposta può comunque contenere errori.",
        ],
      ],
      takeaway:
        "Il prompt specifico chiarisce pubblico, tipo di esempio e lunghezza. La chiarezza migliora il compito; non garantisce la correttezza.",
    },
    {
      title: "Scrivere una mail",
      prompts: [
        "Scrivi una mail per una riunione.",
        "Scrivi una mail breve e cordiale per proporre una riunione a un collega. Chiedi le sue disponibilità e non inventare date o orari.",
      ],
      responses: [
        [
          "Gentile collega, propongo una riunione per discutere le attività. Resto a disposizione per concordare i dettagli. Cordiali saluti.",
          "Ciao, incontriamoci martedì alle 10 per fare il punto. Fammi sapere se puoi esserci.",
        ],
        [
          "Ciao, ti andrebbe di fissare una breve riunione per fare il punto sulle attività? Mi mandi le tue disponibilità? Grazie!",
          "Ciao! Vorrei organizzare un momento per confrontarci sul lavoro in corso. Quando saresti disponibile? Così troviamo un orario comodo per entrambi. A presto!",
        ],
      ],
      takeaway:
        "Guarda come il vincolo “non inventare date o orari” evita di aggiungere dettagli che non hai fornito.",
    },
    {
      title: "Riassumere un testo",
      prompts: [
        "Riassumi: “Il progetto prevede una prima fase di ricerca e una seconda fase di test. I tempi non sono ancora definiti.”",
        "Riassumi questo testo in due punti, senza aggiungere informazioni. Segnala le incertezze: “Il progetto prevede una prima fase di ricerca e una seconda fase di test. I tempi non sono ancora definiti.”",
      ],
      responses: [
        [
          "Il progetto comprende ricerca e test, con tempistiche ancora da definire.",
          "Il progetto inizia con la ricerca e prosegue con una fase di test. Non è stato ancora stabilito un calendario.",
        ],
        [
          "1. Il progetto ha due fasi: ricerca, poi test.\n2. I tempi sono ancora da definire.",
          "• Prima fase: ricerca; seconda fase: test.\n• Incertezza: il testo non indica una durata o un calendario.",
        ],
      ],
      takeaway:
        "Confronta sempre il riassunto con il testo originale. Un formato ordinato aiuta a leggerlo, ma non basta per verificarlo.",
    },
  ],
  en: [
    {
      title: "Explain AI",
      prompts: [
        "Explain artificial intelligence.",
        "Explain artificial intelligence to someone who has never coded. Use an everyday example and no more than 80 words.",
      ],
      responses: [
        [
          "Artificial intelligence is a set of technologies that enable systems to perform tasks such as recognising patterns, generating content and making predictions.",
          "AI uses computational methods, including machine learning, to process data and produce results in different application domains.",
        ],
        [
          "Artificial intelligence lets computers recognise patterns in data and use them for tasks. A spam filter, for example, learns to recognise features of unwanted emails. Its results can be useful, but it can also make mistakes.",
          "Think of the next-word suggestion on your phone: it looks at what you have written and proposes a continuation based on learned patterns. That is an example of AI. A conversational assistant generates more complex text, but its answers can still contain errors.",
        ],
      ],
      takeaway:
        "The specific prompt clarifies the audience, kind of example and length. Clarity improves the task; it does not guarantee correctness.",
    },
    {
      title: "Write an email",
      prompts: [
        "Write an email about a meeting.",
        "Write a short, friendly email proposing a meeting to a colleague. Ask about their availability and do not invent dates or times.",
      ],
      responses: [
        [
          "Dear colleague, I propose a meeting to discuss our activities. I remain available to agree on details. Kind regards.",
          "Hi, let’s meet on Tuesday at 10 to catch up. Let me know if you can make it.",
        ],
        [
          "Hi, would you like to arrange a short meeting to catch up on our work? Could you send me your availability? Thanks!",
          "Hi! I’d like to find a moment to discuss our current work. When would you be available? We can pick a time that suits us both. Speak soon!",
        ],
      ],
      takeaway:
        "Notice how “do not invent dates or times” prevents adding details you did not provide.",
    },
    {
      title: "Summarise text",
      prompts: [
        "Summarise: “The project has a research phase followed by testing. The timeline has not been defined.”",
        "Summarise this text in two points without adding information. Flag uncertainty: “The project has a research phase followed by testing. The timeline has not been defined.”",
      ],
      responses: [
        [
          "The project includes research and testing, with timing yet to be defined.",
          "The project starts with research and proceeds to testing. A schedule has not yet been set.",
        ],
        [
          "1. The project has two phases: research, then testing.\n2. Timing has not yet been defined.",
          "• First phase: research; second phase: testing.\n• Uncertainty: the text does not specify a duration or schedule.",
        ],
      ],
      takeaway:
        "Always compare a summary with its original text. A tidy format helps readability, but does not verify the facts.",
    },
  ],
};
