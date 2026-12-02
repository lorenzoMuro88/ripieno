import type { Locale } from './config';

/**
 * Testi dell'interfaccia e contenuti di pagina.
 * Fonte: brochure "Ripieno – Brochure digitale EN" (ott. 2026).
 * La versione IT è una traduzione dalla brochure inglese: va validata dal cliente.
 */
const it = {
  site: {
    name: 'RIPIENO',
    tagline: '*pasta alla mano',
    defaultDescription:
      'RIPIENO è il nuovo street food italiano: i grandi primi della tradizione in un guscio di pasta colorata da mangiare con le mani. Scopri menù, store e franchising.',
  },
  a11y: {
    skip: 'Vai al contenuto',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    mainNav: 'Navigazione principale',
    langSwitch: 'Cambia lingua',
    home: 'RIPIENO – torna alla home',
    close: 'Chiudi',
  },
  nav: {
    home: 'Home',
    about: 'Chi Siamo',
    menu: 'Menù e Prodotto',
    stores: 'Gli Store',
    franchising: 'Franchising',
    contact: 'Contatti',
    privacy: 'Privacy policy',
    cookie: 'Cookie policy',
  },
  cta: {
    discoverMenu: 'Scopri il menù',
    becomePartner: 'Diventa partner',
    findStore: 'Trova lo store',
    apply: 'Candidati ora',
    contactUs: 'Contattaci',
    readStory: 'La nostra storia',
  },
  meta: {
    home: {
      title: 'RIPIENO – Pasta alla mano, il nuovo street food italiano',
      description:
        'La pasta esce dal piatto ed entra nella vita di tutti i giorni: Carbonara, Amatriciana, Pesto e molti altri primi italiani in un guscio di pasta da mangiare con le mani.',
    },
    about: {
      title: 'Chi siamo – La storia di RIPIENO',
      description:
        'Dall’idea di Livio Pesle a un prodotto brevettato: la storia, la vision e la mission di RIPIENO, il nuovo fast food italiano.',
    },
    menu: {
      title: 'Menù e prodotto – I RIPIENI salati e dolci',
      description:
        'Carbonara, Norma, Pomodoro, Pesto, Tonno, Ragù, Amatriciana, Cacio e Pepe e i RIPIENI dolci: ingredienti DOP e IGP, colori 100% naturali, pronti in 3 minuti.',
    },
    stores: {
      title: 'Gli store RIPIENO – Trova il corner più vicino',
      description:
        'Scopri dove trovare i corner RIPIENO: centri commerciali, department store, travel retail ed eventi. Mappa degli store e prossime aperture.',
    },
    franchising: {
      title: 'Franchising RIPIENO – Apri un corner chiavi in mano',
      description:
        'Un format brevettato, operations snelle e un modello chiavi in mano con costi chiari: scopri il franchising RIPIENO e i passi per aprire il tuo corner.',
    },
    contact: {
      title: 'Contatti – Parla con il team RIPIENO',
      description:
        'Vuoi portare RIPIENO nella tua città? Invia la tua candidatura: lo sviluppo commerciale è seguito da FRetail Srl.',
    },
    privacy: { title: 'Privacy policy', description: 'Informativa sul trattamento dei dati personali di RIPIENO.' },
    cookie: { title: 'Cookie policy', description: 'Informativa sull’uso dei cookie del sito RIPIENO.' },
    notFound: { title: 'Pagina non trovata', description: 'La pagina che cerchi non esiste.' },
  },

  home: {
    heroTitle: 'Il nuovo street food italiano',
    heroLead: 'I grandi primi della tradizione in un morbido guscio di pasta colorata, da mangiare con le mani.',
    heroImgAlt: 'Una mano con lo smalto rosso tiene un RIPIENO viola su sfondo giallo',
    introKicker: 'Ripieno /ri·piè·no/',
    introTitle: 'La pasta esce dal piatto ed entra nella vita di tutti i giorni.',
    introText:
      'RIPIENO (plurale: RIPIENI) significa “farcito”. Una nuova forma per i sapori iconici della tradizione italiana: ricette bilanciate per il perfetto mix di gusto e consistenza, pronte in 3 minuti.',
    marquee: ['Carbonara', 'Norma', 'Pomodoro', 'Pesto', 'Tonno', 'Ragù', 'Amatriciana', 'Cacio e Pepe', 'Strudel'],
    menuTitle: 'Scegli il tuo RIPIENO',
    menuLead: 'Otto ricette salate e tre dolci. Un colore per ogni sapore.',
    uniqueTitle: 'Cosa lo rende unico',
    storesTitle: 'Dove trovarci',
    storesLead: 'Centri commerciali, stazioni, aeroporti ed eventi: RIPIENO va dove vai tu.',
    franchiseKicker: 'Franchising',
    franchiseTitle: 'Vuoi portare la rivoluzione della pasta nella tua città?',
    franchiseText:
      'Un concept brevettato e senza concorrenti diretti, un modello chiavi in mano e un partner che ti segue dalla strategia all’apertura.',
  },

  about: {
    h1: 'Chi siamo',
    chapter: 'Il mondo RIPIENO',
    chapterLead: 'Storia, vision, mission e identità',
    historyTitle: 'La storia del brand',
    historyKicker: 'Da un background internazionale a una rivoluzione italiana',
    history: [
      'Ogni grande idea ha bisogno di fondamenta solide. Il progetto <strong>RIPIENO</strong> nasce da <strong>Livio Pesle</strong>, figura di spicco dell’imprenditoria italiana, ideatore di brevetti innovativi e fondatore di Evergreen Life Products, azienda con decine di milioni di euro di fatturato annuo e sedi in Europa e negli Stati Uniti.',
      'Forte di un’esperienza internazionale nella crescita di imprese e nello sviluppo di nuovi prodotti, nel 2019 Pesle individua uno spazio vuoto nel mercato del food-to-go.',
      'Ispirato dal successo globale dei dumpling asiatici, decide di applicare lo stesso concetto alla tradizione culinaria italiana. Il risultato, dopo quattro anni di ricerca intensiva, è <strong>RIPIENO</strong>: un prodotto davvero nuovo, con un processo produttivo <strong>protetto da brevetto internazionale</strong>.',
      'Un nuovo formato di street food: i sapori preferiti d’Italia in un guscio di pasta pratico e moderno.',
    ],
    founderAlt: 'Livio Pesle, fondatore di RIPIENO, in un uliveto in campagna',
    timeline: [
      { year: '2019', text: 'L’intuizione: un vuoto nel mercato del food-to-go.' },
      { year: '4 anni', text: 'Di ricerca e sviluppo sul prodotto e sul processo.' },
      { year: 'Brevetto', text: 'Processo produttivo protetto da brevetto internazionale.' },
      { year: 'Oggi', text: 'Il format corner pronto per crescere in Italia e nel mondo.' },
    ],
    visionTitle: 'Vision',
    vision:
      '<strong>RIPIENO</strong> è il simbolo globale di un nuovo fast food italiano, in cui <mark>la pasta esce dal piatto ed entra nella vita di tutti i giorni</mark>. Un nuovo modo di vivere lo stile italiano nel mondo: rilassato, moderno e accessibile.',
    missionTitle: 'Mission',
    mission:
      'Cambiare il modo di mangiare la pasta trasformandola in un’<mark>esperienza pratica, di qualità e coinvolgente</mark>: un prodotto artigianale “da passeggio”, fatto con ingredienti di prima scelta e pensato per essere gustato ovunque, senza rinunciare al <mark>gusto autentico della cucina italiana</mark>.',
    visionAlt: 'Due ragazzi ridono mangiando RIPIENI colorati in una piazza italiana al tramonto',
    experienceTitle: 'L’esperienza in store',
    experienceLead:
      'Per chi sceglie <strong>RIPIENO</strong> l’esperienza in negozio è veloce e coinvolgente. Il percorso è semplice: <strong>il protagonista è il prodotto</strong>.',
    experienceSteps: [
      'Il cliente entra, sceglie e ordina rapidamente al banco. In pochi minuti ha in mano il suo RIPIENO, caldo e appena cotto.',
      'Durante la breve attesa, l’esperienza si arricchisce di brevi video che raccontano la storia del brand.',
    ],
    experienceHighlight:
      'Il momento clou? Il primo morso: lo street food diventa sorpresa e puro piacere, evocando i sapori dei primi più amati della cultura italiana.',
    experienceAlt: 'Primo piano di una mano che tiene un RIPIENO giallo',
  },

  menu: {
    h1: 'Menù e prodotto',
    chapter: 'Pasta alla mano',
    chapterLead: 'Prodotto, qualità e gamma',
    intro:
      'I sapori iconici della tradizione italiana in una forma completamente nuova: un morbido guscio di pasta colorata, da mangiare con le mani. <strong>Ricette bilanciate per il perfetto mix di gusto e consistenza.</strong>',
    ingredientsAlt: 'Tre RIPIENI giallo, rosso e verde su marmo con basilico, pinoli, pepe, pomodoro e formaggio',
    qualities: [
      { title: 'Eccellenza e territorio', text: 'Rigorosa selezione delle migliori materie prime italiane, garantite da certificazioni DOP e IGP.' },
      { title: 'Bello, buono e naturale', text: 'Solo coloranti 100% naturali e ricette bilanciate per il morso perfetto, tra gusto e consistenza.' },
      { title: 'Completo ed equilibrato', text: 'Un pasto ispirato alla dieta mediterranea.' },
      { title: 'Identità inconfondibile', text: 'Il punto d’incontro tra la grande tradizione culinaria e l’innovazione dello street food.' },
    ],
    savoryTitle: 'I RIPIENI salati',
    sweetTitle: 'I RIPIENI dolci',
    savoryAlt: 'RIPIENI colorati in volo con melanzane, guanciale, pomodori, basilico e formaggio su sfondo giallo',
    savory2Alt: 'RIPIENI in volo con tonno, ragù, guanciale croccante, peperoncino e pecorino su sfondo giallo',
    sweetAlt: 'RIPIENI dolci al cioccolato e alla marmellata in volo con mela, uvetta, burro e pane',
    allergensNote: 'Informazioni su allergeni e valori nutrizionali disponibili in store.',
    uniqueTitle: 'Cosa lo rende unico',
    uniqueAlt: 'Una mano tiene un RIPIENO viola contro il cielo azzurro',
  },

  stores: {
    h1: 'Gli store',
    chapter: 'Il concept retail',
    chapterLead: 'Design del corner ed esperienza cliente',
    lead: 'RIPIENO è pensato per chi è sempre in movimento: lo trovi nei luoghi ad alto passaggio.',
    previewBadge: 'Anteprima',
    previewNote:
      'Le prime aperture sono in arrivo. I punti sulla mappa sono dimostrativi e mostrano come appariranno gli store.',
    mapLabel: 'Mappa degli store RIPIENO',
    listTitle: 'Elenco store',
    comingSoon: 'Prossima apertura',
    open: 'Aperto',
    directions: 'Indicazioni',
    hours: 'Orari',
    loadingMap: 'Caricamento mappa…',
    channelsTitle: 'I canali',
    cornerTitle: 'Il corner',
    cornerText:
      'Pensato come una vera vetrina per i nostri <strong>RIPIENI</strong>, il corner unisce stile e uso intelligente dello spazio. Il layout è organizzato in <strong>tre aree funzionali</strong>:',
    cornerAreas: [
      { title: 'Un’area cottura semi-chiusa', text: 'che mantiene il banco sempre in ordine;' },
      { title: 'Un’area espositiva', text: 'dedicata a mettere in risalto il prodotto;' },
      { title: 'Un’area cassa', text: 'per ordinare e pagare velocemente.' },
    ],
    cornerPlanAlt: 'Pianta tecnica del corner RIPIENO di 5 x 3 metri con area cottura, vetrina refrigerata e cassa',
    designTitle: 'Layout e design',
    designLead: 'Un interior moderno e luminoso, con il calore di una cucina di casa.',
    design: [
      { text: 'I <strong>RIPIENI</strong> sono esposti su <mark>tradizionali taglieri in legno chiaro</mark>, un omaggio alle nostre radici artigiane.', alt: 'Pasta fresca colorata esposta in cassette di legno chiaro' },
      { text: 'Il cuore dello store è l’<mark>elegante top in marmo bianco di Carrara</mark>: piano di lavoro e invitante bancone snack.', alt: 'Dettaglio di un piano in marmo bianco di Carrara' },
      { text: 'Le <mark>piastrelle tridimensionali</mark> riprendono colori, ritmo e forme morbide dei nostri RIPIENI.', alt: 'Piastrelle tridimensionali in verde salvia, bordeaux e pesca' },
    ],
    renderAlt: 'Rendering del corner RIPIENO con insegna luminosa, banco in marmo, sgabelli in legno e parete a mosaico colorato',
  },

  franchising: {
    h1: 'Franchising',
    chapter: 'Perché RIPIENO',
    chapterLead: 'I vantaggi del format e della partnership',
    intro:
      'Scegliere <strong>RIPIENO</strong> significa investire in un concept brevettato e senza concorrenti diretti, che <strong>unisce il fascino della tradizione italiana alla redditività dello street food</strong>.',
    intro2:
      'Un modello di business solido grazie a un’<strong>offerta unica</strong> e a un <strong>target ampio e trasversale</strong>. Processi operativi rapidi significano alta rotazione, basso costo del lavoro e una gestione semplice.',
    targetTitle: 'Target e canali',
    targetLead: '<strong>RIPIENO</strong> è pensato per <strong>chi è in movimento</strong> e parla a un pubblico ampio e moderno:',
    audiences: ['Gen Z', 'Millennials', 'Professionisti', 'Famiglie', 'Viaggiatori'],
    channelsLead: 'Il format rende al meglio in location ad alto traffico:',
    channels: ['Centri commerciali', 'Department store', 'Travel retail', 'Eventi'],
    channelsNote: 'La crescita internazionale è guidata da Master Franchisee.',
    targetAlt: 'Una ragazza sorridente in camicia gialla tiene un RIPIENO viola e una carta d’imbarco',
    receivesTitle: 'Cosa riceve il franchisee',
    receives: [
      { title: 'Brand e prodotto', text: 'L’uso del marchio <strong>RIPIENO</strong>, sinonimo di qualità e di un <mark>approccio innovativo alla tradizione italiana</mark>.' },
      { title: 'Logistica semplificata', text: 'Approvvigionamenti centralizzati tramite <mark>un’unica piattaforma d’acquisto</mark>.' },
      { title: 'Ricerca e sviluppo', text: 'Sviluppo continuo <mark>di nuove ricette</mark>.' },
      { title: 'Design e comunicazione', text: 'Consulenza tecnica e architettonica per l’<mark>adattamento ottimale degli spazi e grafiche in-store su misura</mark>.' },
      { title: 'Formazione e procedure', text: 'Manuali operativi, video di training e <mark>formazione continua dello staff</mark>, con procedure chiare per <mark>massimizzare il flusso clienti</mark> e le performance di cassa.' },
      { title: 'Trasparenza', text: 'Business plan dedicato e pacchetto di apertura chiavi in mano, con <mark>costi chiari e definiti</mark> fin dal primo giorno.' },
    ],
    uniqueTitle: 'Un format pensato per il retail',
    performanceTitle: 'Business e performance',
    performanceLead: 'I numeri che contano: margini e redditività. La forza del format <strong>RIPIENO</strong> produce risultati concreti.',
    performance: [
      'Il costo del venduto è progettato per massimizzare la redditività dello store.',
      'Ogni store è accompagnato verso un break-even mensile chiaro.',
    ],
    performanceAlt: 'Due mani si passano un RIPIENO verde e uno al pepe',
    leanTitle: 'Operations snelle',
    leanLead: 'Un servizio veloce e semplice è il motore del format.',
    lean: [
      'Grazie a tempi di rigenerazione molto brevi, il prodotto arriva al cliente in <strong>soli 3 minuti</strong>.',
      'Questo si traduce in molti ordini all’ora e in un <strong>servizio fluido anche nei momenti di picco</strong>.',
    ],
    leanScalable:
      '<strong>Dal punto di vista operativo il modello è scalabile al 100%:</strong> richiede solo l’attrezzatura essenziale (piastre Spidocook, banco refrigerato e freezer) e un team agile, senza bisogno di chef.',
    leanAlt: 'Un ragazzo con occhiali da sole addenta un RIPIENO rosso',
    investTitle: 'Investimento',
    investSubtitle: 'CAPEX, fee e modello chiavi in mano',
    investText:
      'Investire in <strong>RIPIENO</strong> significa avere il controllo finanziario dal primo giorno. L’azienda offre un modello di apertura chiavi in mano, con una struttura dei costi chiara, trasparente e definita nel business plan.',
    investLead: 'Le principali voci di investimento, definite in fase di trattativa commerciale, si basano su <strong>tre pilastri</strong>:',
    pillars: ['Fee d’ingresso', 'Costi di allestimento (CAPEX)', 'Royalty sulle vendite'],
    investAlt: 'File di RIPIENI colorati disposti a scacchiera su una superficie rosa',
    partnerTitle: 'Il piano di espansione',
    partnerText:
      'Lo sviluppo commerciale è affidato a <strong>FRetail Srl</strong>, società specializzata nella creazione e nello sviluppo di food concept innovativi e scalabili, pronti per il mercato globale. FRetail accompagna imprenditori e brand in un percorso completo, dalla strategia alla gestione quotidiana, seguendo ogni aspetto del franchising e del retail.',
    partnerAlt: 'Tre RIPIENI giallo, verde e rosa impilati su un piedistallo',
    stepsTitle: 'I prossimi passi',
    stepsLead: 'Vuoi portare la rivoluzione della pasta nella tua città? Diventa protagonista del nuovo street food italiano.',
    steps: [
      { title: 'Primo contatto', text: 'Invia la tua candidatura per fissare una call conoscitiva. Insieme analizzeremo le tue esigenze e il potenziale della tua zona.' },
      { title: 'Business plan e fattibilità', text: 'Valutazione della location (o la cerchiamo insieme) e business plan su misura, per la massima trasparenza su costi e margini.' },
      { title: 'Accordo e progetto', text: 'Firma dell’accordo e avvio della progettazione architettonica del tuo corner, in linea con l’identità del brand.' },
      { title: 'Start-up e inaugurazione', text: 'Consegna chiavi in mano del locale, formazione completa del team e supporto operativo nel giorno dell’inaugurazione.' },
    ],
  },

  unique: [
    { title: 'Prodotto surgelato', text: 'Lunga conservazione e spreco alimentare quasi zero in store.' },
    { title: 'Niente cappa aspirante', text: 'Installazione semplice, adatta anche agli spazi più piccoli e a qualsiasi location retail.' },
    { title: 'Pronto in 3 minuti', text: 'Servizio rapido, più vendite, niente code nei momenti di picco.' },
    { title: 'Nessuno staff specializzato', text: 'Operations standardizzate e guidate.' },
    { title: 'Facile da tenere, facile da mangiare', text: 'Da gustare in movimento: il sugo resta dentro, niente gocce, niente disordine.' },
    { title: 'Pop e instagrammabile', text: 'Forme morbide, colori 100% naturali e un packaging d’impatto, perfetto per i social.' },
  ],

  contact: {
    h1: 'Contatti',
    lead: 'Iniziamo! Scrivici oggi stesso.',
    text:
      'Lo sviluppo commerciale dei singoli store è curato dal nostro partner <strong>FRetail Srl</strong>, società con grande esperienza nella gestione e nello sviluppo di progetti retail, che fornisce ai franchisee tutto il supporto e gli strumenti per aprire e gestire il proprio store.',
    formTitle: 'Candidati o chiedi informazioni',
    form: {
      name: 'Nome e cognome',
      email: 'Email',
      phone: 'Telefono',
      city: 'Città / zona di interesse',
      topic: 'Mi interessa',
      topics: ['Aprire un franchising', 'Diventare Master Franchisee', 'Informazioni sul prodotto', 'Stampa e collaborazioni', 'Altro'],
      message: 'Messaggio',
      privacy: 'Ho letto l’<a href="{privacy}">informativa privacy</a> e acconsento al trattamento dei dati per essere ricontattato.',
      marketing: 'Acconsento a ricevere comunicazioni commerciali (facoltativo).',
      submit: 'Invia richiesta',
      sending: 'Invio in corso…',
      success: 'Grazie! Ti ricontatteremo al più presto.',
      error: 'Qualcosa è andato storto. Riprova o scrivi a {email}.',
      required: 'Campo obbligatorio',
      invalidEmail: 'Inserisci un indirizzo email valido',
      demoNote: 'Modulo dimostrativo: l’invio non è ancora collegato.',
    },
    fretailTitle: 'Sviluppo retail e franchising',
    companyTitle: 'Società',
  },

  legal: {
    placeholderTitle: 'Contenuto in preparazione',
    placeholderText: 'Questa pagina sarà pubblicata prima della messa online del sito, con i testi forniti dal titolare del trattamento.',
  },

  notFound: {
    title: 'Ops, questo RIPIENO è vuoto.',
    text: 'La pagina che cerchi non esiste o è stata spostata.',
    back: 'Torna alla home',
  },

  footer: {
    claim: 'La pasta esce dal piatto.',
    explore: 'Esplora',
    legal: 'Note legali',
    follow: 'Seguici',
    vat: 'P.IVA',
    office: 'Sede legale',
    rights: 'Tutti i diritti riservati.',
  },
};

type Dict = typeof it;

const en: Dict = {
  site: {
    name: 'RIPIENO',
    tagline: '*pasta alla mano',
    defaultDescription:
      'RIPIENO is the new Italian street food: Italy’s favourite pasta dishes in a colourful pasta shell you eat with your hands. Discover the menu, stores and franchising.',
  },
  a11y: {
    skip: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    langSwitch: 'Change language',
    home: 'RIPIENO – back to home',
    close: 'Close',
  },
  nav: {
    home: 'Home',
    about: 'About us',
    menu: 'Menu & Product',
    stores: 'Stores',
    franchising: 'Franchising',
    contact: 'Contact',
    privacy: 'Privacy policy',
    cookie: 'Cookie policy',
  },
  cta: {
    discoverMenu: 'Discover the menu',
    becomePartner: 'Become a partner',
    findStore: 'Find a store',
    apply: 'Apply now',
    contactUs: 'Contact us',
    readStory: 'Our story',
  },
  meta: {
    home: {
      title: 'RIPIENO – Handheld pasta, the new Italian street food',
      description:
        'Pasta steps out of the plate and into everyday life: Carbonara, Amatriciana, Pesto and more Italian classics in a pasta shell made to be eaten with your hands.',
    },
    about: {
      title: 'About us – The RIPIENO story',
      description:
        'From Livio Pesle’s idea to a patented product: the history, vision and mission of RIPIENO, the new Italian fast food.',
    },
    menu: {
      title: 'Menu & product – Savoury and sweet RIPIENI',
      description:
        'Carbonara, Norma, Pomodoro, Pesto, Tonno, Ragù, Amatriciana, Cacio e Pepe and sweet RIPIENI: PDO and PGI ingredients, 100% natural colours, ready in 3 minutes.',
    },
    stores: {
      title: 'RIPIENO stores – Find your nearest corner',
      description:
        'Find RIPIENO corners in shopping malls, department stores, travel retail and events. Store map and upcoming openings.',
    },
    franchising: {
      title: 'RIPIENO franchising – Open a turnkey corner',
      description:
        'A patented format, lean operations and a turnkey model with clear costs: discover the RIPIENO franchise and the steps to open your own corner.',
    },
    contact: {
      title: 'Contact – Talk to the RIPIENO team',
      description:
        'Want to bring RIPIENO to your city? Send your application: commercial development is managed by FRetail Srl.',
    },
    privacy: { title: 'Privacy policy', description: 'How RIPIENO processes personal data.' },
    cookie: { title: 'Cookie policy', description: 'How the RIPIENO website uses cookies.' },
    notFound: { title: 'Page not found', description: 'The page you are looking for does not exist.' },
  },

  home: {
    heroTitle: 'The new Italian street food',
    heroLead: 'Italy’s most iconic pasta dishes in a soft, colourful pasta shell, made to be eaten with your hands.',
    heroImgAlt: 'A hand with red nail polish holding a purple RIPIENO against a yellow background',
    introKicker: 'Ripieno /ri·pyeh·no/',
    introTitle: 'Pasta steps out of the plate and into everyday life.',
    introText:
      'RIPIENO (plural: RIPIENI) means “filled” in Italian. A brand-new form for the iconic flavours of Italian tradition: balanced recipes for the perfect mix of flavour and texture, ready in 3 minutes.',
    marquee: ['Carbonara', 'Norma', 'Pomodoro', 'Pesto', 'Tonno', 'Ragù', 'Amatriciana', 'Cacio e Pepe', 'Strudel'],
    menuTitle: 'Pick your RIPIENO',
    menuLead: 'Eight savoury recipes and three sweet ones. One colour for every flavour.',
    uniqueTitle: 'What makes it unique',
    storesTitle: 'Where to find us',
    storesLead: 'Shopping malls, stations, airports and events: RIPIENO goes where you go.',
    franchiseKicker: 'Franchising',
    franchiseTitle: 'Do you want to bring the pasta revolution to your city?',
    franchiseText:
      'A patented concept with no direct competitors, a turnkey model and a partner who guides you from strategy to grand opening.',
  },

  about: {
    h1: 'About us',
    chapter: 'The RIPIENO world',
    chapterLead: 'History, vision, mission & identity',
    historyTitle: 'Brand history',
    historyKicker: 'From a global background to an Italian revolution',
    history: [
      'Every big idea needs solid foundations. The <strong>RIPIENO</strong> project was created by <strong>Livio Pesle</strong>, a prominent figure of Italian entrepreneurship, creator of innovative patents and founder of Evergreen Life Products, an established company with tens of millions of euros in annual revenue and offices in Europe and the United States.',
      'With international experience in growing businesses and developing new products, in 2019 Pesle identified a gap in the food-to-go market.',
      'Inspired by the global success of Asian dumplings, he decided to apply the same concept to Italian culinary tradition. The result of this vision, after four years of intensive research, is <strong>RIPIENO</strong>: a truly new product with a production process <strong>protected by an international patent</strong>.',
      'A new street food format: Italy’s favourite flavours in a practical, modern pasta shell.',
    ],
    founderAlt: 'Livio Pesle, founder of RIPIENO, standing in an olive grove in the countryside',
    timeline: [
      { year: '2019', text: 'The insight: a gap in the food-to-go market.' },
      { year: '4 years', text: 'Of research and development on product and process.' },
      { year: 'Patent', text: 'Production process protected by an international patent.' },
      { year: 'Today', text: 'A corner format ready to grow in Italy and worldwide.' },
    ],
    visionTitle: 'Vision',
    vision:
      '<strong>RIPIENO</strong> is the global symbol of a new kind of Italian fast food, where <mark>pasta steps out of the plate and enters everyday life</mark>. A new way to experience the Italian lifestyle worldwide: relaxed, modern and accessible.',
    missionTitle: 'Mission',
    mission:
      'To change the way people eat pasta by turning it into a practical, high-quality and <mark>engaging experience</mark>: an artisanal “handheld” product made with top-tier ingredients and designed to be enjoyed anywhere, without sacrificing the <mark>authentic taste of Italian cuisine</mark>.',
    visionAlt: 'Two young people laughing while eating colourful RIPIENI in an Italian square at dusk',
    experienceTitle: 'The in-store experience',
    experienceLead:
      'For those who choose <strong>RIPIENO</strong>, the in-store experience is fast and engaging. The customer journey is designed to be simple: <strong>the product itself is the star</strong>.',
    experienceSteps: [
      'The customer walks in, makes a choice and quickly orders at the counter. Within a few minutes, they are holding their RIPIENO, hot and freshly cooked.',
      'During the brief wait, the experience is enriched by short videos that tell the brand’s story.',
    ],
    experienceHighlight:
      'The highlight of the journey? The very first bite, when street food becomes a moment of surprise and pure pleasure, evoking the flavours of Italy’s most beloved first courses.',
    experienceAlt: 'Close-up of a hand holding a yellow RIPIENO',
  },

  menu: {
    h1: 'Menu & product',
    chapter: 'Handheld pasta',
    chapterLead: 'Product, quality & range',
    intro:
      'The iconic flavours of Italian tradition in a completely brand-new form: a soft shell of colourful pasta, made to be eaten with your hands. <strong>Perfectly balanced recipes for the perfect mix of flavour and texture.</strong>',
    ingredientsAlt: 'Yellow, red and green RIPIENI on marble with basil, pine nuts, pepper, tomato and cheese',
    qualities: [
      { title: 'Excellence and local heritage', text: 'Rigorous selection of the finest Italian raw materials, guaranteed by PDO and PGI certifications.' },
      { title: 'Beautiful, delicious and natural', text: 'Exclusive use of 100% natural colourings and balanced recipes for the perfect bite of flavour and texture.' },
      { title: 'Complete and balanced', text: 'A meal inspired by the Mediterranean diet.' },
      { title: 'Unmistakable identity', text: 'The meeting point between great culinary tradition and street food innovation.' },
    ],
    savoryTitle: 'Savoury RIPIENI',
    sweetTitle: 'Sweet RIPIENI',
    savoryAlt: 'Colourful RIPIENI flying with aubergine, guanciale, tomatoes, basil and cheese on a yellow background',
    savory2Alt: 'RIPIENI flying with tuna, ragù, crispy guanciale, chilli and pecorino on a yellow background',
    sweetAlt: 'Chocolate and jam sweet RIPIENI flying with apple, raisins, butter and bread',
    allergensNote: 'Allergen and nutrition information available in store.',
    uniqueTitle: 'What makes it unique',
    uniqueAlt: 'A hand holding a purple RIPIENO against the blue sky',
  },

  stores: {
    h1: 'Stores',
    chapter: 'The retail concept',
    chapterLead: 'Corner design & customer experience',
    lead: 'RIPIENO is designed for people on the move: you’ll find it in high-traffic locations.',
    previewBadge: 'Preview',
    previewNote: 'The first openings are coming soon. The pins on the map are for demonstration and show how stores will appear.',
    mapLabel: 'Map of RIPIENO stores',
    listTitle: 'Store list',
    comingSoon: 'Coming soon',
    open: 'Open',
    directions: 'Directions',
    hours: 'Opening hours',
    loadingMap: 'Loading map…',
    channelsTitle: 'Channels',
    cornerTitle: 'The corner',
    cornerText:
      'Designed as a true showcase for our <strong>RIPIENI</strong>, the corner combines style with smart use of space. The layout is structured into <strong>three functional areas</strong>:',
    cornerAreas: [
      { title: 'A semi-enclosed cooking area', text: 'that keeps the counter tidy;' },
      { title: 'A display area', text: 'dedicated to highlighting the product;' },
      { title: 'A checkout/POS area', text: 'for fast ordering and payment.' },
    ],
    cornerPlanAlt: 'Technical floor plan of the 5 x 3 metre RIPIENO corner with cooking area, refrigerated display and checkout',
    designTitle: 'Store layout and design',
    designLead: 'The interior design feels modern and light, with the warmth of a home kitchen.',
    design: [
      { text: '<strong>RIPIENI</strong> are displayed on <mark>traditional light-wood boards</mark>, a tribute to our artisan roots.', alt: 'Colourful fresh pasta displayed in light-wood trays' },
      { text: 'The centrepiece of the store is the <mark>elegant white Carrara marble top</mark>: a practical work surface and an inviting snack counter.', alt: 'Detail of a white Carrara marble top' },
      { text: 'The <mark>three-dimensional tiles</mark> echo the colour, rhythm and soft shapes of our RIPIENI.', alt: 'Three-dimensional tiles in sage green, burgundy and peach' },
    ],
    renderAlt: 'Render of the RIPIENO corner with illuminated sign, marble counter, wooden stools and colourful mosaic wall',
  },

  franchising: {
    h1: 'Franchising',
    chapter: 'Why RIPIENO',
    chapterLead: 'The advantages of the format & partnership',
    intro:
      'Choosing <strong>RIPIENO</strong> means investing in a patent-protected concept with no direct competitors, <strong>combining the appeal of Italian tradition with the profitability of street food</strong>.',
    intro2:
      'A strong business model, thanks to a <strong>unique offering</strong> and an <strong>extremely broad, diverse target audience</strong>. Operational processes ensure very fast preparation, resulting in high turnover, low labour costs and simple day-to-day running.',
    targetTitle: 'Target audience and channels',
    targetLead: '<strong>RIPIENO</strong> is designed for <strong>people on the move</strong> and engages a broad, modern audience:',
    audiences: ['Gen Z', 'Millennials', 'Professionals', 'Families', 'Travellers'],
    channelsLead: 'The format works best in high-traffic locations such as:',
    channels: ['Shopping malls', 'Department stores', 'Travel retail', 'Events'],
    channelsNote: 'International growth is led by Master Franchisees.',
    targetAlt: 'A smiling woman in a yellow shirt holding a purple RIPIENO and a boarding pass',
    receivesTitle: 'What the franchisee receives',
    receives: [
      { title: 'Brand and product', text: 'Use of the <strong>RIPIENO</strong> brand, synonymous with quality and an <mark>innovative approach to Italian tradition</mark>.' },
      { title: 'Streamlined logistics', text: 'Centralised supplies through <mark>a single purchasing platform</mark>.' },
      { title: 'Research and development', text: 'Ongoing development <mark>of new recipes</mark>.' },
      { title: 'Design and communication', text: 'Technical and architectural consulting for the <mark>optimal adaptation of spaces and custom in-store graphics</mark>.' },
      { title: 'Training and procedures', text: 'Operating manuals, training videos and <mark>continuous staff training</mark>, with clear procedures to <mark>maximise customer flow</mark> and checkout performance.' },
      { title: 'Transparency', text: 'A dedicated business plan and turnkey opening package, with <mark>clear, fixed costs</mark> from day one.' },
    ],
    uniqueTitle: 'A format built for retail',
    performanceTitle: 'Business & performance',
    performanceLead: 'The numbers that matter: margins and profitability. The strength of the <strong>RIPIENO</strong> format delivers strong results.',
    performance: [
      'The cost of goods sold is designed to maximise the store’s profitability.',
      'Each store is guided towards a clear monthly break-even.',
    ],
    performanceAlt: 'Two hands passing a green RIPIENO and a peppered one',
    leanTitle: 'Lean operations',
    leanLead: 'Fast, simple service is what drives the format.',
    lean: [
      'Thanks to very short reheating times, the product is delivered to the customer in <strong>just 3 minutes</strong>.',
      'This translates into a high number of orders per hour and <strong>smooth service at peak times</strong>.',
    ],
    leanScalable:
      '<strong>Operationally, the model is 100% scalable:</strong> it requires only essential equipment (Spidocook plates, a refrigerated counter and a freezer unit) and an agile team, with no need for trained chefs.',
    leanAlt: 'A man with sunglasses biting into a red RIPIENO',
    investTitle: 'Investment',
    investSubtitle: 'CAPEX, fees & turnkey model',
    investText:
      'Investing in <strong>RIPIENO</strong> means having financial control from day one. The company offers a turnkey opening model based on a cost structure that is clear, transparent and strictly defined by the business plan.',
    investLead: 'The main investment items, tailored during commercial negotiations, are built upon <strong>three essential pillars</strong>:',
    pillars: ['Initial franchise fee', 'Store fit-out costs (CAPEX)', 'Royalties based on sales'],
    investAlt: 'Rows of colourful RIPIENI arranged in a pattern on a pink surface',
    partnerTitle: 'Expansion plan',
    partnerText:
      'Business development has been entrusted to <strong>FRetail Srl</strong>, a company specialising in the creation and development of innovative, scalable food concepts ready for the global market. FRetail guides entrepreneurs and brands through a complete process, from strategy to day-to-day operations, overseeing every aspect of franchising and retail.',
    partnerAlt: 'Three yellow, green and pink RIPIENI stacked on a pedestal',
    stepsTitle: 'Next steps',
    stepsLead: 'Do you want to bring the pasta revolution to your city? Become a key player in the new Italian street food scene.',
    steps: [
      { title: 'Initial contact', text: 'Submit your application to schedule an introductory call. Together, we will analyse your needs and the potential of your area.' },
      { title: 'Business plan & feasibility', text: 'Location review (or we search together) and a tailored business plan, for total transparency on costs and margins.' },
      { title: 'Agreement & design', text: 'Finalising the agreement and starting the architectural design of your corner, in line with the brand’s visual identity.' },
      { title: 'Start-up & grand opening', text: 'Turnkey handover of the premises, comprehensive training for your team and operational support on opening day.' },
    ],
  },

  unique: [
    { title: 'Frozen product', text: 'Long shelf life and almost zero food waste in store.' },
    { title: 'No extractor hood needed', text: 'Simple setup that fits even the smallest spaces and any retail location.' },
    { title: 'Ready in 3 minutes', text: 'Fast service, more sales, no queues at peak times.' },
    { title: 'No specialised staff needed', text: 'Standardised, guided operations.' },
    { title: 'Easy to hold, easy to eat', text: 'Eat it on the go: the sauce stays inside, no drips, no mess.' },
    { title: 'Pop & Instagrammable', text: 'Soft shapes, 100% natural colours and high-impact packaging with strong social media appeal.' },
  ],

  contact: {
    h1: 'Contact',
    lead: 'Let’s get started! Contact us today.',
    text:
      'The commercial development of individual stores is handled by our partner <strong>FRetail Srl</strong>, a company with extensive experience in managing and developing retail projects, which provides franchisees with all the support and tools needed to open and operate their stores.',
    formTitle: 'Apply or ask for information',
    form: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone',
      city: 'City / area of interest',
      topic: 'I’m interested in',
      topics: ['Opening a franchise', 'Becoming a Master Franchisee', 'Product information', 'Press & partnerships', 'Other'],
      message: 'Message',
      privacy: 'I have read the <a href="{privacy}">privacy notice</a> and consent to the processing of my data in order to be contacted.',
      marketing: 'I agree to receive marketing communications (optional).',
      submit: 'Send request',
      sending: 'Sending…',
      success: 'Thank you! We will get back to you soon.',
      error: 'Something went wrong. Please try again or write to {email}.',
      required: 'Required field',
      invalidEmail: 'Please enter a valid email address',
      demoNote: 'Demo form: submission is not connected yet.',
    },
    fretailTitle: 'Retail and franchise development',
    companyTitle: 'Company',
  },

  legal: {
    placeholderTitle: 'Content in preparation',
    placeholderText: 'This page will be published before the website goes live, with the text provided by the data controller.',
  },

  notFound: {
    title: 'Oops, this RIPIENO is empty.',
    text: 'The page you are looking for does not exist or has been moved.',
    back: 'Back to home',
  },

  footer: {
    claim: 'Pasta steps out of the plate.',
    explore: 'Explore',
    legal: 'Legal',
    follow: 'Follow us',
    vat: 'VAT No.',
    office: 'Registered office',
    rights: 'All rights reserved.',
  },
};

export const ui: Record<Locale, Dict> = { it, en };
export const t = (lang: Locale) => ui[lang];
export type UI = Dict;
