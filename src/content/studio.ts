import type { Language } from "./site";

export const origin = "https://emilia-lab.vercel.app";
export const tools = [
  {
    slug: "visibilita",
    it: "Visibilità AI",
    en: "AI visibility",
    service: "web",
  },
  {
    slug: "fotografia",
    it: "Fotografia di prodotto",
    en: "Product photography",
    service: "creative",
  },
  {
    slug: "assistente",
    it: "Assistente virtuale",
    en: "Virtual assistant",
    service: "automazioni",
  },
  {
    slug: "contatti",
    it: "Qualificazione contatti",
    en: "Lead classification",
    service: "decisioni",
  },
  {
    slug: "modelli",
    it: "Confronto tra modelli",
    en: "Model comparison",
    service: "decisioni",
  },
  {
    slug: "risparmio",
    it: "Calcolo del tempo risparmiato",
    en: "Time savings calculator",
    service: "automazioni",
  },
] as const;

export type ToolSlug = (typeof tools)[number]["slug"];
export const toolUrl = (slug: ToolSlug) => `/laboratorio/${slug}`;
export const serviceUrl = (slug: string) => `/servizi/${slug}`;
export const contactUrl = (slug: string, offer?: number) =>
  `/contatti?servizio=${slug}${offer == null ? "" : "&opzione=" + offer}`;

type Copy = {
  summary: string;
  pitch: string;
  scope: [string, string][];
  packages: [string, string][];
  action: string;
};
export type Service = {
  slug: string;
  name: string;
} & Record<Language, Copy>;

export const services: Service[] = [
  {
    slug: "web",
    name: "Web & Visibility",
    it: {
      summary: "Siti web, SEO, GEO e ottimizzazione per agenti AI.",
      pitch:
        "Quando qualcuno cerca la tua attività, cosa trova? Progetto siti che spiegano cosa offri e rendono facile chiedere un preventivo, acquistare o prenotare.",
      scope: [
        [
          "Siti su misura",
          "Siti multilingue, e-commerce e pagine per le campagne Meta. Progetto testi, navigazione da mobile e misurazione delle richieste di contatto.",
        ],
        [
          "SEO locale e GEO",
          "Verifico come la tua impresa compare nelle ricerche locali e nelle risposte AI. Confronto le fonti con quelle dei concorrenti e miglioro contenuti, dati strutturati e accesso dei motori di ricerca. Le citazioni dipendono dai singoli motori.",
        ],
        [
          "Accesso per gli agenti AI",
          "Provo percorsi concreti come trovare una camera e compilare una richiesta. Correggo etichette, moduli e passaggi che bloccano gli assistenti digitali.",
        ],
        [
          "Ricerca e conversione",
          "Integro ricerca nel catalogo, consigli di prodotto e un chatbot che raccoglie le richieste da passare al tuo team.",
        ],
      ],
      packages: [
        ["Audit di visibilità con report e priorità", "€249"],
        ["Intervento SEO e GEO", "€750"],
        ["Sito su misura", "€1.990"],
        ["Sito con assistente AI", "€2.990"],
        ["Monitoraggio e manutenzione", "€149 / mese"],
      ],
      action: "Richiedi un’analisi gratuita",
    },
    en: {
      summary: "Websites, SEO, GEO and optimization for AI agents.",
      pitch:
        "What do people find when they look for your business? I design websites that explain your offer and make it easy to request a quote, buy or book.",
      scope: [
        [
          "Custom websites",
          "Multilingual websites, shops and landing pages for Meta campaigns, including copy, mobile navigation and enquiry tracking.",
        ],
        [
          "Local SEO and GEO",
          "I review how you appear in local results and AI answers, compare sources with competitors and improve content, structured data and crawler access. Search engines decide which sources to cite.",
        ],
        [
          "Access for AI agents",
          "I test tasks like finding a room or filling out an enquiry and fix form labels and navigation that get in the way.",
        ],
        [
          "Search and conversion",
          "I add catalogue search, product recommendations and a chatbot that hands enquiries to your team.",
        ],
      ],
      packages: [
        ["Visibility audit with a prioritized report", "€249"],
        ["SEO and GEO improvements", "€750"],
        ["Custom website", "€1,990"],
        ["Website with AI assistant", "€2,990"],
        ["Monitoring and maintenance", "€149 / month"],
      ],
      action: "Request a free initial review",
    },
  },
  {
    slug: "creative",
    name: "Creative Studio",
    it: {
      summary: "Foto di prodotto, video UGC e campagne pubblicitarie con avatar AI.",
      pitch:
        "Da una foto del tuo prodotto a una campagna per Instagram, Facebook e TikTok. Sviluppo concept, testi e varianti che puoi mettere alla prova con il tuo pubblico.",
      scope: [
        [
          "Fotografia e animazione",
          "Creo ambientazioni per prodotti, immagini moda con modelli virtuali e brevi animazioni. Confrontiamo le immagini con l’originale prima di pubblicarle.",
        ],
        [
          "Video in stile UGC",
          "Scrivo sceneggiature e monto dimostrazioni con creator o presentatori virtuali dichiarati. Le testimonianze vengono solo da clienti reali.",
        ],
        [
          "Campagne pubblicitarie e avatar AI",
          "Creo avatar AI dichiarati per presentare prodotti e servizi in Reel e video pubblicitari. Preparo anche caroselli e varianti di apertura, formato e invito all’azione per i tuoi test su Meta Ads.",
        ],
        [
          "Voci e mercati",
          "Puoi richiedere testi, sottotitoli, doppiaggio e voci narranti in qualsiasi lingua europea. Prima della produzione verifichiamo insieme un campione per ogni lingua. Posso creare un personaggio digitale ricorrente per il brand.",
        ],
      ],
      packages: [
        ["Progetto singolo su brief", "€400"],
        [
          "Essential · 2 video, 8 immagini, 2 concept, 1 revisione",
          "€490 / mese",
        ],
        [
          "Growth · 5 video, 15 immagini, 5 concept, 2 revisioni",
          "€990 / mese",
        ],
        [
          "Premium · 10 video, 25 immagini, 8 concept, 2 revisioni",
          "€1.690 / mese",
        ],
      ],
      action: "Parliamo della campagna",
    },
    en: {
      summary: "Product photography, UGC-style video and ad campaigns with AI avatars.",
      pitch:
        "From one product photo to a campaign for Instagram, Facebook and TikTok. I develop concepts, copy and variations for you to test with your audience.",
      scope: [
        [
          "Photography and animation",
          "Product scenes, fashion imagery with virtual models and short animations. We check the result against your product before publishing.",
        ],
        [
          "UGC-style videos",
          "I script and edit demos with creators or clearly identified virtual presenters. Testimonials come only from real customers.",
        ],
        [
          "Ad campaigns and AI avatars",
          "I create clearly labelled AI avatars to present products and services in Reels and video ads. I also produce carousels and variations of hooks, formats and calls to action for Meta ad tests.",
        ],
        [
          "Voice and localization",
          "You can request copy, subtitles, dubbing and voiceovers in any European language. We review a sample for each language before production. I can also create a recurring digital brand character.",
        ],
      ],
      packages: [
        ["One-off production", "€400"],
        [
          "Essential · 2 videos, 8 images, 2 concepts, 1 revision",
          "€490 / month",
        ],
        [
          "Growth · 5 videos, 15 images, 5 concepts, 2 revisions",
          "€990 / month",
        ],
        [
          "Premium · 10 videos, 25 images, 8 concepts, 2 revisions",
          "€1,690 / month",
        ],
      ],
      action: "Discuss a campaign",
    },
  },
  {
    slug: "automazioni",
    name: "Agents & Automation",
    it: {
      summary: "Assistenti e flussi di lavoro per le attività ripetitive.",
      pitch:
        "Partiamo da un’attività che il tuo team ripete ogni giorno. Misuriamo il tempo che richiede e costruiamo un primo flusso da provare con i tuoi strumenti.",
      scope: [
        [
          "Chatbot e prenotazioni",
          "Assistenti per siti e WhatsApp che rispondono in più lingue, suggeriscono prodotti, raccolgono richieste e passano i casi complessi a una persona.",
        ],
        [
          "Email e preventivi",
          "Dalla richiesta alla bozza di offerta. Il sistema estrae quantità e codici, verifica il catalogo e segnala i dati mancanti. Il commerciale approva prima dell’invio.",
        ],
        [
          "Documenti e dati",
          "Rendo ricercabili manuali e PDF, estraggo dati da ordini e fatture, pulisco cataloghi e preparo report periodici dai fogli di lavoro.",
        ],
        [
          "Integrazioni aziendali",
          "Collego email, calendario, gestionale e CRM per aggiornare i contatti, riassumere riunioni e guidare i nuovi clienti nei primi passaggi.",
        ],
      ],
      packages: [
        ["Assistente per il sito", "€800"],
        ["Automazione di un processo", "€1.000"],
        ["Flusso preventivi integrato con CRM", "€3.000"],
        ["Manutenzione e controlli", "€150 / mese"],
      ],
      action: "Valuta un’automazione",
    },
    en: {
      summary: "Assistants and workflows for repetitive tasks.",
      pitch:
        "Start with a task your team repeats every day. We measure how long it takes and build a first workflow to test with your tools.",
      scope: [
        [
          "Chatbots and bookings",
          "Multilingual website and WhatsApp assistants recommend products, gather enquiries and pass complex cases to a person.",
        ],
        [
          "Email and quotations",
          "From enquiry to a draft quote. Extract quantities and product codes, check the catalogue and flag missing information. Sales staff approve before sending.",
        ],
        [
          "Documents and data",
          "I make manuals and PDFs searchable, extract order and invoice data, clean up catalogues and prepare regular spreadsheet reports.",
        ],
        [
          "Business integrations",
          "I connect email, calendars, back office software and CRM to update contacts, summarize meetings and onboard clients.",
        ],
      ],
      packages: [
        ["Website assistant", "€800"],
        ["Single workflow automation", "€1,000"],
        ["CRM-integrated quotation workflow", "€3,000"],
        ["Maintenance and checks", "€150 / month"],
      ],
      action: "Explore automation",
    },
  },
  {
    slug: "decisioni",
    name: "Decision Intelligence",
    it: {
      summary: "Software su misura per prendere decisioni con i dati.",
      pitch:
        "Hai centinaia di richieste da smistare? Combino regole e modelli decisionali come Jev per riconoscere l’intento e segnalare i casi da rivedere.",
      scope: [
        [
          "Contatti e opportunità",
          "Classifico richieste da Meta Ads, email e ticket per intento, informazioni mancanti e reparto. Testiamo il sistema su esempi verificati e manteniamo la revisione umana per i casi incerti.",
        ],
        [
          "Controllo qualità",
          "Rilevo incongruenze nei documenti, classifico prodotti e verifico se un annuncio o una risposta AI rispetta i criteri del tuo team.",
        ],
        [
          "Mercato e concorrenza",
          "Analizzo recensioni e richieste di assistenza per individuare problemi ricorrenti. Monitoro prezzi e novità dei concorrenti da fonti pubbliche.",
        ],
        [
          "Modelli e costi",
          "Confronto modelli su casi reali, misuro errori, costi e tempi, poi configuro la scelta del modello per attività, la cache e, se serve, l’esecuzione locale.",
        ],
        [
          "Software su misura",
          "Sviluppo prototipi funzionanti, pannelli di controllo e integrazioni AI anche in modalità white label per agenzie.",
        ],
      ],
      packages: [
        ["Qualificazione contatti", "€1.990"],
        ["Progetto pilota su misura", "€2.000"],
        ["Monitoraggio del classificatore", "€199 / mese"],
      ],
      action: "Proponi un caso d’uso",
    },
    en: {
      summary: "Custom software to support decisions with data.",
      pitch:
        "Hundreds of enquiries to sort? I combine rules and decision models such as Jev to identify intent and flag cases for review.",
      scope: [
        [
          "Leads and opportunities",
          "Classify Meta leads, emails and tickets by intent, missing information and department. We test on verified examples and keep people in control of uncertain cases.",
        ],
        [
          "Quality control",
          "Spot inconsistencies in documents, categorize products and check ads or AI responses against your criteria.",
        ],
        [
          "Market and competitors",
          "Analyze reviews and support requests for recurring issues. Monitor competitor pricing and changes using public sources.",
        ],
        [
          "Models and costs",
          "I compare models on real tasks, measure errors, cost and latency, then configure task routing, caching and local inference where useful.",
        ],
        [
          "Custom software",
          "I build working prototypes, dashboards and AI integrations, including white-label development for agencies.",
        ],
      ],
      packages: [
        ["Lead classification", "€1,990"],
        ["Custom pilot", "€2,000"],
        ["Classifier monitoring", "€199 / month"],
      ],
      action: "Discuss a use case",
    },
  },
];

export const training = {
  it: [
    ["Consulenza individuale · 90 minuti", "€149"],
    ["Analisi delle opportunità AI in azienda", "€490"],
    ["Workshop pratico · mezza giornata", "€790"],
    ["Formazione su misura · una giornata", "€1.490"],
    ["Manuale AI per il team", "€990"],
  ],
  en: [
    ["Individual consultation · 90 minutes", "€149"],
    ["Company AI opportunity assessment", "€490"],
    ["Hands-on half-day workshop", "€790"],
    ["Custom full-day training", "€1,490"],
    ["Team AI handbook", "€990"],
  ],
};
