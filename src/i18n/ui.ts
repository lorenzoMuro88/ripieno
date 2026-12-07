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
    about: 'Chi siamo',
    menu: 'Menù e prodotto',
    stores: 'Gli store',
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
        'La pasta esce dal piatto ed entra nella vita di tutti i giorni: Carbonara, Amatriciana, Pesto e altri primi in un guscio di pasta da mangiare con le mani.',
    },
    about: {
      title: 'Chi siamo – La storia di RIPIENO',
      description:
        'Dall’idea di Livio Pesle a un prodotto brevettato: la storia, la vision e la mission di RIPIENO, il nuovo fast food italiano.',
    },
    menu: {
      title: 'Menù e prodotto – I RIPIENI salati e dolci',
      description:
        'Carbonara, Norma, Pomodoro, Pesto, Tonno, Ragù, Amatriciana, Cacio e Pepe e i dolci: ingredienti DOP e IGP, colori 100% naturali, pronti in 3 minuti.',
    },
    stores: {
      title: 'Gli store RIPIENO – Trova il corner più vicino',
      description:
        'Scopri dove trovare i corner RIPIENO: centri commerciali, department store, travel retail ed eventi. Mappa degli store e prossime aperture.',
    },
    franchising: {
      title: 'Franchising RIPIENO – Apri un corner chiavi in mano',
      description:
        'Un format brevettato, una gestione snella e un modello chiavi in mano con costi chiari: scopri il franchising RIPIENO e i passi per aprire il tuo corner.',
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
    introTitle: 'La pasta esce dal piatto ed entra nella vita di tutti i giorni.',
    introText:
      'RIPIENO (plurale: RIPIENI) significa “farcito”. I sapori dei primi italiani in una forma nuova, con ricette studiate per bilanciare gusto e consistenza e pronte in 3 minuti.',
    menuTitle: 'Scegli il tuo RIPIENO',
    menuLead: 'Otto ricette salate e tre dolci. Un colore per ogni sapore.',
    storesTitle: 'Dove trovarci',
    storesLead: 'Centri commerciali, stazioni, aeroporti ed eventi: RIPIENO va dove vai tu.',
    storesChips: ['Centri commerciali', 'Stazioni', 'Aeroporti', 'Eventi'],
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
    historyKicker: 'Da un’esperienza internazionale allo street food italiano',
    history: [
      'Il progetto <strong>RIPIENO</strong> nasce da <strong>Livio Pesle</strong>, imprenditore con più brevetti all’attivo e fondatore di Evergreen Life Products, azienda con decine di milioni di euro di fatturato annuo e sedi in Europa e negli Stati Uniti.',
      'Nel 2019 Pesle, che ha fatto crescere imprese e sviluppato prodotti in più paesi, individua un vuoto nel mercato del food-to-go.',
      'Prende come modello i dumpling asiatici, diffusi in tutto il mondo, e applica la stessa idea alla cucina italiana. Dopo quattro anni di ricerca nasce RIPIENO, con un processo produttivo <strong>protetto da brevetto internazionale</strong>.',
      'La gamma conta otto ricette salate, tra cui Carbonara e Amatriciana, e tre dolci, ognuna chiusa in un guscio di pasta colorata da mangiare con le mani.',
    ],
    founderAlt: 'Livio Pesle, fondatore di RIPIENO, in un uliveto in campagna',
    visionTitle: 'Vision',
    vision:
      'Fare di <strong>RIPIENO</strong> il simbolo nel mondo di un nuovo fast food italiano, in cui <mark>la pasta esce dal piatto ed entra nella vita di tutti i giorni</mark>: un modo informale e accessibile di vivere lo stile italiano.',
    missionTitle: 'Mission',
    mission:
      'Cambiare il modo di mangiare la pasta con un prodotto artigianale “da passeggio”, fatto con ingredienti di prima scelta e da gustare ovunque, <mark>senza rinunciare al sapore della cucina italiana</mark>.',
    visionAlt: 'Due ragazzi ridono mangiando RIPIENI colorati in una piazza italiana al tramonto',
    experienceTitle: 'L’esperienza in store',
    experienceLead:
      'In negozio il servizio è rapido e la scena è tutta per il prodotto.',
    experienceSteps: [
      'Il cliente entra, sceglie e ordina rapidamente al banco. In pochi minuti ha in mano il suo RIPIENO, caldo e appena cotto.',
      'Mentre aspetta, brevi video raccontano la storia del brand.',
    ],
    experienceHighlight:
      'Poi arriva il primo morso, e dentro ci sono i sapori dei primi italiani più amati.',
    experienceAlt: 'Primo piano di una mano che tiene un RIPIENO giallo',
  },

  menu: {
    h1: 'Menù e prodotto',
    chapter: 'Pasta alla mano',
    chapterLead: 'Prodotto, qualità e gamma',
    intro:
      'I primi della tradizione italiana in un morbido guscio di pasta colorata, da mangiare con le mani. Ogni ricetta è studiata per bilanciare gusto e consistenza.',
    ingredientsAlt: 'Tre RIPIENI giallo, rosso e verde su marmo con basilico, pinoli, pepe, pomodoro e formaggio',
    qualitiesTitle: 'La qualità RIPIENO',
    qualities: [
      { title: 'Eccellenza e territorio', text: 'Selezione delle migliori materie prime italiane, con certificazioni DOP e IGP.' },
      { title: 'Bello, buono e naturale', text: 'Il colore della pasta viene solo da coloranti 100% naturali.' },
      { title: 'Completo ed equilibrato', text: 'Un pasto ispirato alla dieta mediterranea.' },
      { title: 'Identità inconfondibile', text: 'Le ricette della grande tradizione italiana, nella forma e nei tempi dello street food.' },
    ],
    savoryTitle: 'I RIPIENI salati',
    sweetTitle: 'I RIPIENI dolci',
    savoryAlt: 'RIPIENI colorati in volo con melanzane, guanciale, pomodori, basilico e formaggio su sfondo giallo',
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
      'Il corner è pensato come vetrina dei RIPIENI e divide lo spazio in <strong>tre aree</strong>:',
    cornerAreas: [
      { title: 'Un’area cottura semi-chiusa', text: 'che mantiene il banco sempre in ordine;' },
      { title: 'Un’area espositiva', text: 'che mette in mostra il prodotto;' },
      { title: 'Un’area cassa', text: 'per ordinare e pagare velocemente.' },
    ],
    cornerPlanAlt: 'Pianta tecnica del corner RIPIENO di 5 x 3 metri con area cottura, vetrina refrigerata e cassa',
    designTitle: 'Layout e design',
    designLead: 'Un ambiente moderno e luminoso, con il calore di una cucina di casa.',
    design: [
      { text: 'I <strong>RIPIENI</strong> sono esposti su <mark>tradizionali taglieri in legno chiaro</mark>, un omaggio alle nostre radici artigiane.', alt: 'Pasta fresca colorata esposta in cassette di legno chiaro' },
      { text: 'Il cuore dello store è il <mark>top in marmo bianco di Carrara</mark>, che fa da piano di lavoro e da bancone per mangiare.', alt: 'Dettaglio di un piano in marmo bianco di Carrara' },
      { text: 'Le <mark>piastrelle tridimensionali</mark> riprendono colori, ritmo e forme morbide dei nostri RIPIENI.', alt: 'Piastrelle tridimensionali in verde salvia, bordeaux e pesca' },
    ],
    renderAlt: 'Rendering del corner RIPIENO con insegna luminosa, banco in marmo, sgabelli in legno e parete a mosaico colorato',
  },

  franchising: {
    h1: 'Franchising',
    chapter: 'Perché RIPIENO',
    chapterLead: 'I vantaggi del format e della partnership',
    intro:
      'RIPIENO è un concept brevettato e <strong>senza concorrenti diretti</strong>: i primi della tradizione italiana con la redditività dello street food.',
    intro2:
      'Il pubblico è ampio e trasversale. La preparazione è rapida, quindi la rotazione è alta, il costo del lavoro è basso e la gestione resta semplice.',
    targetTitle: 'Target e canali',
    targetLead: 'RIPIENO è pensato per <strong>chi è in movimento</strong>:',
    audiences: ['Gen Z', 'Millennials', 'Professionisti', 'Famiglie', 'Viaggiatori'],
    channelsLead: 'Il format rende al meglio in location ad alto traffico:',
    channels: ['Centri commerciali', 'Department store', 'Travel retail', 'Eventi'],
    channelsNote: 'La crescita internazionale è guidata da Master Franchisee.',
    targetAlt: 'Una ragazza sorridente in camicia gialla tiene un RIPIENO viola e una carta d’imbarco',
    receivesTitle: 'Cosa riceve il franchisee',
    receives: [
      { title: 'Brand e prodotto', text: 'L’uso del marchio <strong>RIPIENO</strong> e del suo prodotto.' },
      { title: 'Logistica semplificata', text: 'Approvvigionamenti centralizzati tramite <mark>un’unica piattaforma d’acquisto</mark>.' },
      { title: 'Ricerca e sviluppo', text: 'Sviluppo continuo di nuove ricette.' },
      { title: 'Design e comunicazione', text: 'Consulenza tecnica e architettonica per adattare il corner allo spazio disponibile, e grafiche in store su misura.' },
      { title: 'Formazione e procedure', text: 'Manuali operativi, video di formazione e aggiornamento continuo dello staff, con procedure per gestire il flusso di clienti e velocizzare la cassa.' },
      { title: 'Trasparenza', text: 'Business plan dedicato e pacchetto di apertura chiavi in mano, con <mark>costi chiari e definiti</mark> fin dal primo giorno.' },
    ],
    uniqueTitle: 'Un format pensato per il retail',
    performanceTitle: 'Margini e break-even',
    performanceLead: 'Costi e margini di ogni store sono calcolati nel business plan su misura che ricevi in fase di valutazione.',
    performance: [
      'Il costo del venduto è progettato per massimizzare la redditività dello store.',
      'Ogni store è seguito verso un punto di pareggio mensile definito.',
    ],
    performanceAlt: 'Due mani si passano un RIPIENO verde e uno al pepe',
    leanTitle: 'Gestione snella',
    leanLead: 'Il format si regge su un servizio veloce e semplice.',
    lean: [
      'Grazie a tempi di rigenerazione molto brevi, il prodotto arriva al cliente in <strong>soli 3 minuti</strong>.',
      'Così il banco gestisce molti ordini all’ora e <strong>regge i momenti di picco</strong>.',
    ],
    leanScalable:
      '<strong>Dal punto di vista operativo il modello è scalabile al 100%:</strong> richiede solo l’attrezzatura essenziale (piastre Spidocook, banco refrigerato e freezer) e un team ridotto, senza bisogno di chef.',
    leanAlt: 'Un ragazzo con occhiali da sole addenta un RIPIENO rosso',
    investTitle: 'Investimento',
    investSubtitle: 'CAPEX, fee e modello chiavi in mano',
    investText:
      'L’apertura è chiavi in mano e la struttura dei costi è definita nel business plan: sai fin dal primo giorno quanto investi.',
    investLead: 'Le voci di investimento, definite nella trattativa commerciale, sono <strong>tre</strong>:',
    pillars: ['Fee d’ingresso', 'Costi di allestimento (CAPEX)', 'Royalty sulle vendite'],
    investAlt: 'File di RIPIENI colorati disposti a scacchiera su una superficie rosa',
    partnerTitle: 'Il partner per lo sviluppo',
    partnerText:
      'Lo sviluppo commerciale è affidato a <strong>FRetail Srl</strong> di Rimini, specializzata nel creare e sviluppare food concept scalabili per il mercato internazionale. Segue imprenditori e brand nel franchising e nel retail, dalla strategia alla gestione quotidiana dei punti vendita.',
    partnerAlt: 'Tre RIPIENI giallo, verde e rosa impilati su un piedistallo',
    stepsTitle: 'I prossimi passi',
    stepsLead: 'Come si apre un corner RIPIENO, in quattro passaggi.',
    steps: [
      { title: 'Primo contatto', text: 'Invia la candidatura e fissiamo un colloquio conoscitivo, per valutare insieme i tuoi obiettivi e il potenziale della tua zona.' },
      { title: 'Business plan e fattibilità', text: 'Valutiamo la location (o la cerchiamo insieme) e prepariamo un business plan su misura, con costi e margini previsti.' },
      { title: 'Accordo e progetto', text: 'Firma dell’accordo e avvio della progettazione architettonica del tuo corner, in linea con l’identità del brand.' },
      { title: 'Allestimento e inaugurazione', text: 'Consegna chiavi in mano del locale, formazione completa del team e supporto operativo nel giorno dell’inaugurazione.' },
    ],
  },

  unique: [
    { title: 'Prodotto surgelato', text: 'Lunga conservazione e spreco alimentare quasi zero in store.' },
    { title: 'Niente cappa aspirante', text: 'Installazione semplice, adatta anche agli spazi più piccoli e a qualsiasi location retail.' },
    { title: 'Pronto in 3 minuti', text: 'Servizio rapido, più vendite, niente code nei momenti di picco.' },
    { title: 'Nessuno staff specializzato', text: 'Procedure standardizzate e guidate.' },
    { title: 'Facile da tenere, facile da mangiare', text: 'Da gustare in movimento: il sugo resta dentro, niente gocce, niente disordine.' },
    { title: 'Pop e instagrammabile', text: 'Forme morbide, colori 100% naturali e un packaging d’impatto, perfetto per i social.' },
  ],

  contact: {
    h1: 'Contatti',
    lead: 'Hai un progetto o una domanda? Scrivici.',
    text:
      'Lo sviluppo commerciale dei singoli store è seguito dal nostro partner <strong>FRetail Srl</strong>, che affianca i franchisee nell’apertura e nella gestione del proprio store.',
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
      notConnected: 'Il modulo non è ancora collegato: la tua richiesta non è stata inviata. Scrivici a {email}.',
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
    menu: 'Menu & product',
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
        'Pasta steps out of the plate and into everyday life: Carbonara, Amatriciana, Pesto and more Italian classics in a pasta shell you eat with your hands.',
    },
    about: {
      title: 'About us – The RIPIENO story',
      description:
        'From Livio Pesle’s idea to a patented product: the history, vision and mission of RIPIENO, the new Italian fast food.',
    },
    menu: {
      title: 'Menu & product – Savoury and sweet RIPIENI',
      description:
        'Carbonara, Norma, Pomodoro, Pesto, Tonno, Ragù, Amatriciana, Cacio e Pepe and sweets: PDO and PGI ingredients, 100% natural colours, ready in 3 minutes.',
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
    heroLead: 'Italy’s classic pasta dishes in a soft, colourful pasta shell, made to be eaten with your hands.',
    heroImgAlt: 'A hand with red nail polish holding a purple RIPIENO against a yellow background',
    introTitle: 'Pasta steps out of the plate and into everyday life.',
    introText:
      'RIPIENO (plural: RIPIENI) means “filled” in Italian. The flavours of Italian pasta dishes in a new form, with recipes designed to balance flavour and texture and ready in 3 minutes.',
    menuTitle: 'Pick your RIPIENO',
    menuLead: 'Eight savoury recipes and three sweet ones. One colour for every flavour.',
    storesTitle: 'Where to find us',
    storesLead: 'Shopping malls, stations, airports and events: RIPIENO goes where you go.',
    storesChips: ['Shopping malls', 'Stations', 'Airports', 'Events'],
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
    historyKicker: 'From an international career to Italian street food',
    history: [
      'The <strong>RIPIENO</strong> project was created by <strong>Livio Pesle</strong>, an entrepreneur with several patents to his name and founder of Evergreen Life Products, a company with tens of millions of euros in annual revenue and offices in Europe and the United States.',
      'In 2019 Pesle, who had grown businesses and developed products in several countries, spotted a gap in the food-to-go market.',
      'He took Asian dumplings, eaten all over the world, as a model and applied the same idea to Italian cooking. After four years of research came RIPIENO, with a production process <strong>protected by an international patent</strong>.',
      'The range has eight savoury recipes, including Carbonara and Amatriciana, and three sweet ones, each sealed in a colourful pasta shell you eat with your hands.',
    ],
    founderAlt: 'Livio Pesle, founder of RIPIENO, standing in an olive grove in the countryside',
    visionTitle: 'Vision',
    vision:
      'To make <strong>RIPIENO</strong> the global symbol of a new kind of Italian fast food, where <mark>pasta steps out of the plate and into everyday life</mark>: a relaxed, accessible way to enjoy Italian style anywhere.',
    missionTitle: 'Mission',
    mission:
      'To change the way people eat pasta with an artisanal “handheld” product, made with top-quality ingredients and enjoyed anywhere, <mark>without giving up the taste of Italian cooking</mark>.',
    visionAlt: 'Two young people laughing while eating colourful RIPIENI in an Italian square at dusk',
    experienceTitle: 'The in-store experience',
    experienceLead:
      'In store, service is quick and the product takes centre stage.',
    experienceSteps: [
      'The customer walks in, makes a choice and quickly orders at the counter. Within a few minutes, they are holding their RIPIENO, hot and freshly cooked.',
      'While they wait, short videos tell the brand’s story.',
    ],
    experienceHighlight:
      'Then comes the first bite, with the flavours of Italy’s best-loved pasta dishes inside.',
    experienceAlt: 'Close-up of a hand holding a yellow RIPIENO',
  },

  menu: {
    h1: 'Menu & product',
    chapter: 'Handheld pasta',
    chapterLead: 'Product, quality & range',
    intro:
      'Classic Italian pasta dishes in a soft shell of colourful pasta, made to be eaten with your hands. Each recipe is designed to balance flavour and texture.',
    ingredientsAlt: 'Yellow, red and green RIPIENI on marble with basil, pine nuts, pepper, tomato and cheese',
    qualitiesTitle: 'RIPIENO quality',
    qualities: [
      { title: 'Excellence and local heritage', text: 'A selection of the finest Italian raw materials, with PDO and PGI certifications.' },
      { title: 'Beautiful, delicious and natural', text: 'The pasta gets its colour only from 100% natural colourings.' },
      { title: 'Complete and balanced', text: 'A meal inspired by the Mediterranean diet.' },
      { title: 'Unmistakable identity', text: 'Recipes from the great Italian tradition, in the shape and at the speed of street food.' },
    ],
    savoryTitle: 'Savoury RIPIENI',
    sweetTitle: 'Sweet RIPIENI',
    savoryAlt: 'Colourful RIPIENI flying with aubergine, guanciale, tomatoes, basil and cheese on a yellow background',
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
      'The corner is designed as a showcase for RIPIENI and divides the space into <strong>three areas</strong>:',
    cornerAreas: [
      { title: 'A semi-enclosed cooking area', text: 'that keeps the counter tidy;' },
      { title: 'A display area', text: 'that puts the product on show;' },
      { title: 'A checkout/POS area', text: 'for fast ordering and payment.' },
    ],
    cornerPlanAlt: 'Technical floor plan of the 5 x 3 metre RIPIENO corner with cooking area, refrigerated display and checkout',
    designTitle: 'Store layout and design',
    designLead: 'The interior design feels modern and light, with the warmth of a home kitchen.',
    design: [
      { text: '<strong>RIPIENI</strong> are displayed on <mark>traditional light-wood boards</mark>, a tribute to our artisan roots.', alt: 'Colourful fresh pasta displayed in light-wood trays' },
      { text: 'The centrepiece of the store is the <mark>white Carrara marble top</mark>, which serves as both work surface and snack counter.', alt: 'Detail of a white Carrara marble top' },
      { text: 'The <mark>three-dimensional tiles</mark> echo the colour, rhythm and soft shapes of our RIPIENI.', alt: 'Three-dimensional tiles in sage green, burgundy and peach' },
    ],
    renderAlt: 'Render of the RIPIENO corner with illuminated sign, marble counter, wooden stools and colourful mosaic wall',
  },

  franchising: {
    h1: 'Franchising',
    chapter: 'Why RIPIENO',
    chapterLead: 'The advantages of the format & partnership',
    intro:
      'RIPIENO is a patent-protected concept with <strong>no direct competitors</strong>: Italy’s classic pasta dishes with the profitability of street food.',
    intro2:
      'The audience is broad and varied. Preparation is fast, so turnover is high, labour costs are low and day-to-day running stays simple.',
    targetTitle: 'Target audience and channels',
    targetLead: 'RIPIENO is designed for <strong>people on the move</strong>:',
    audiences: ['Gen Z', 'Millennials', 'Professionals', 'Families', 'Travellers'],
    channelsLead: 'The format works best in high-traffic locations such as:',
    channels: ['Shopping malls', 'Department stores', 'Travel retail', 'Events'],
    channelsNote: 'International growth is led by Master Franchisees.',
    targetAlt: 'A smiling woman in a yellow shirt holding a purple RIPIENO and a boarding pass',
    receivesTitle: 'What the franchisee receives',
    receives: [
      { title: 'Brand and product', text: 'Use of the <strong>RIPIENO</strong> brand and its product.' },
      { title: 'Streamlined logistics', text: 'Centralised supplies through <mark>a single purchasing platform</mark>.' },
      { title: 'Research and development', text: 'Ongoing development of new recipes.' },
      { title: 'Design and communication', text: 'Technical and architectural advice to fit the corner to the available space, plus custom in-store graphics.' },
      { title: 'Training and procedures', text: 'Operating manuals, training videos and ongoing staff training, with procedures to manage customer flow and speed up checkout.' },
      { title: 'Transparency', text: 'A dedicated business plan and turnkey opening package, with <mark>clear, fixed costs</mark> from day one.' },
    ],
    uniqueTitle: 'A format built for retail',
    performanceTitle: 'Margins & break-even',
    performanceLead: 'Costs and margins for each store are set out in the tailored business plan you receive at the feasibility stage.',
    performance: [
      'The cost of goods sold is designed to maximise the store’s profitability.',
      'Each store is guided towards a defined monthly break-even point.',
    ],
    performanceAlt: 'Two hands passing a green RIPIENO and a peppered one',
    leanTitle: 'Lean operations',
    leanLead: 'Fast, simple service is what drives the format.',
    lean: [
      'Thanks to very short reheating times, the product is delivered to the customer in <strong>just 3 minutes</strong>.',
      'So the counter can handle many orders an hour and <strong>keep up at peak times</strong>.',
    ],
    leanScalable:
      '<strong>Operationally, the model is 100% scalable:</strong> it requires only essential equipment (Spidocook plates, a refrigerated counter and a freezer unit) and a small team, with no need for chefs.',
    leanAlt: 'A man with sunglasses biting into a red RIPIENO',
    investTitle: 'Investment',
    investSubtitle: 'CAPEX, fees & turnkey model',
    investText:
      'Opening is turnkey and the cost structure is defined in the business plan: you know from day one how much you are investing.',
    investLead: 'The investment, agreed during commercial negotiations, is made up of <strong>three</strong> items:',
    pillars: ['Initial franchise fee', 'Store fit-out costs (CAPEX)', 'Royalties based on sales'],
    investAlt: 'Rows of colourful RIPIENI arranged in a pattern on a pink surface',
    partnerTitle: 'Development partner',
    partnerText:
      'Business development is handled by Rimini-based <strong>FRetail Srl</strong>, which specialises in creating and developing scalable food concepts for international markets. It works with entrepreneurs and brands on franchising and retail, from strategy to the day-to-day running of each store.',
    partnerAlt: 'Three yellow, green and pink RIPIENI stacked on a pedestal',
    stepsTitle: 'Next steps',
    stepsLead: 'How to open a RIPIENO corner, in four steps.',
    steps: [
      { title: 'Initial contact', text: 'Send your application and we’ll arrange an introductory call to look at your goals and the potential of your area together.' },
      { title: 'Business plan & feasibility', text: 'We assess the location (or look for one together) and prepare a tailored business plan with projected costs and margins.' },
      { title: 'Agreement & design', text: 'Finalising the agreement and starting the architectural design of your corner, in line with the brand’s visual identity.' },
      { title: 'Fit-out & grand opening', text: 'Turnkey handover of the premises, full training for your team and operational support on opening day.' },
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
    lead: 'Have a project or a question? Write to us.',
    text:
      'The commercial development of individual stores is handled by our partner <strong>FRetail Srl</strong>, which supports franchisees in opening and running their stores.',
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
      notConnected: 'This form is not connected yet: your request has not been sent. Please write to {email}.',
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
