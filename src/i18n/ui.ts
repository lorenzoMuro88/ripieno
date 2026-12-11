import type { Locale } from './config';

/**
 * Testi del sito. Fonte: brochure EN (ott. 2026).
 * L'italiano è tradotto dalla brochure: da far validare al cliente.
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
    home: 'RIPIENO, torna alla home',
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
      title: 'RIPIENO | Pasta alla mano, il nuovo street food italiano',
      description:
        'La pasta esce dal piatto ed entra nella vita di tutti i giorni: Carbonara, Amatriciana, Pesto e molti altri primi italiani in un guscio di pasta da mangiare con le mani.',
    },
    about: {
      title: 'Chi siamo | La storia di RIPIENO',
      description:
        'Dall’idea di Livio Pesle a un prodotto brevettato: la storia, la vision e la mission di RIPIENO, il nuovo fast food italiano.',
    },
    menu: {
      title: 'Menù e prodotto | I RIPIENI salati e dolci',
      description:
        'Carbonara, Norma, Pomodoro, Pesto, Tonno, Ragù, Amatriciana, Cacio e Pepe e i RIPIENI dolci: ingredienti DOP e IGP, colori 100% naturali, pronti in 3 minuti.',
    },
    stores: {
      title: 'Gli store RIPIENO | Trova il corner più vicino',
      description:
        'Scopri dove trovare i corner RIPIENO: centri commerciali, department store, travel retail ed eventi. Mappa degli store e prossime aperture.',
    },
    franchising: {
      title: 'Franchising RIPIENO | Apri un corner chiavi in mano',
      description:
        'Un format brevettato, operations snelle e un modello chiavi in mano con costi chiari: scopri il franchising RIPIENO e i passi per aprire il tuo corner.',
    },
    contact: {
      title: 'Contatti | Parla con il team RIPIENO',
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
      'RIPIENO (plurale: RIPIENI) significa “farcito”. Una nuova forma per i sapori iconici della tradizione italiana: ricette bilanciate per il perfetto mix di gusto e consistenza, pronte in 3 minuti.',
    menuTitle: 'Scegli il tuo RIPIENO',
    menuLead: 'Otto ricette salate e tre dolci. Un colore per ogni sapore.',
    storesTitle: 'Dove trovarci',
    storesLead: 'Centri commerciali, stazioni, aeroporti ed eventi: RIPIENO va dove vai tu.',
    franchiseKicker: 'Franchising',
    franchiseTitle: 'Vuoi portare la rivoluzione della pasta nella tua città?',
    franchiseText:
      'Un concept brevettato e senza concorrenti diretti, un modello chiavi in mano e un partner che ti segue dalla strategia all’apertura.',
    socialTitle: 'Seguici sui social',
    socialText: 'Nuove aperture, gusti in arrivo e tutto quello che succede dietro il bancone.',
  },

  about: {
    h1: 'Chi siamo',
    chapter: 'Il mondo RIPIENO',
    chapterLead: 'Storia, vision, mission e identità',
    historyTitle: 'La storia del brand',
    historyKicker: 'Come è nato RIPIENO',
    history: [
      '<strong>RIPIENO</strong> è un’idea di <strong>Livio Pesle</strong>, imprenditore, autore di diversi brevetti e fondatore di Evergreen Life Products, azienda con decine di milioni di euro di fatturato annuo e sedi in Europa e negli Stati Uniti.',
      'Nel 2019 Pesle nota che nel food-to-go manca un prodotto italiano.',
      'Prende come modello i dumpling asiatici e li applica ai primi della cucina italiana. Dopo quattro anni di ricerca nasce <strong>RIPIENO</strong>, con un processo produttivo <strong>protetto da brevetto internazionale</strong>.',
    ],
    founderAlt: 'Livio Pesle, fondatore di RIPIENO, in un uliveto in campagna',
    visionTitle: 'Vision',
    vision:
      '<strong>RIPIENO</strong> è il simbolo globale di un nuovo fast food italiano, in cui <mark>la pasta esce dal piatto ed entra nella vita di tutti i giorni</mark>. Lo stile italiano, in versione rilassata e alla portata di tutti.',
    missionTitle: 'Mission',
    mission:
      'Cambiare il modo di mangiare la pasta: un prodotto artigianale <mark>da passeggio</mark>, fatto con ingredienti di prima scelta, che si mangia ovunque e <mark>sa di cucina italiana</mark>.',
    visionAlt: 'Due ragazzi ridono mangiando RIPIENI colorati in una piazza italiana al tramonto',
    experienceTitle: 'L’esperienza in store',
    experienceLead:
      'In negozio si fa in fretta, e al centro c’è <strong>il prodotto</strong>.',
    experienceSteps: [
      'Il cliente entra, sceglie e ordina rapidamente al banco. In pochi minuti ha in mano il suo RIPIENO, caldo e appena cotto.',
      'Mentre aspetta, sugli schermi scorrono brevi video sulla storia del brand.',
    ],
    experienceHighlight:
      'Poi il primo morso, e dentro c’è una carbonara, un ragù, un cacio e pepe.',
    experienceAlt: 'Primo piano di una mano che tiene un RIPIENO giallo',
  },

  menu: {
    h1: 'Menù e prodotto',
    chapter: 'Pasta alla mano',
    chapterLead: 'Prodotto, qualità e gamma',
    intro:
      'I primi classici della cucina italiana chiusi in un guscio di pasta colorata, da mangiare con le mani.',
    ingredientsAlt: 'Tre RIPIENI giallo, rosso e verde su marmo con basilico, pinoli, pepe, pomodoro e formaggio',
    qualities: [
      { title: 'Eccellenza e territorio', text: 'Rigorosa selezione delle migliori materie prime italiane, garantite da certificazioni DOP e IGP.' },
      { title: 'Bello, buono e naturale', text: 'Solo coloranti 100% naturali e ricette bilanciate per il morso perfetto, tra gusto e consistenza.' },
      { title: 'Completo ed equilibrato', text: 'Un pasto ispirato alla dieta mediterranea.' },
      { title: 'Tradizione da strada', text: 'Ricette di casa in un formato da street food.' },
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
      'Il corner fa da vetrina ai <strong>RIPIENI</strong> e occupa pochi metri quadri. È diviso in tre aree:',
    cornerAreas: [
      { title: 'Un’area cottura semi-chiusa', text: 'che mantiene il banco sempre in ordine;' },
      { title: 'Un’area espositiva', text: 'dedicata a mettere in risalto il prodotto;' },
      { title: 'Un’area cassa', text: 'per ordinare e pagare velocemente.' },
    ],
    cornerPlanAlt: 'Pianta tecnica del corner RIPIENO di 5 x 3 metri con area cottura, vetrina refrigerata e cassa',
    designTitle: 'Layout e design',
    designLead: 'Luminoso e moderno, con materiali da cucina di casa.',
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
      '<strong>RIPIENO</strong> è un concept brevettato che porta i primi italiani nel formato dello street food.',
    intro2:
      'La preparazione è rapida: più ordini all’ora, meno personale e una gestione semplice.',
    targetTitle: 'Target e canali',
    targetLead: '<strong>RIPIENO</strong> è pensato per <strong>chi è in movimento</strong> e si rivolge a:',
    audiences: ['Gen Z', 'Millennials', 'Professionisti', 'Famiglie', 'Viaggiatori'],
    channelsLead: 'Il format rende al meglio in location ad alto traffico:',
    channels: ['Centri commerciali', 'Department store', 'Travel retail', 'Eventi'],
    channelsNote: 'La crescita internazionale è guidata da Master Franchisee.',
    targetAlt: 'Una ragazza sorridente in camicia gialla tiene un RIPIENO viola e una carta d’imbarco',
    receivesTitle: 'Cosa riceve il franchisee',
    receives: [
      { title: 'Brand e prodotto', text: 'L’uso del marchio <strong>RIPIENO</strong> e delle sue <mark>ricette</mark>.' },
      { title: 'Logistica semplificata', text: 'Approvvigionamenti centralizzati tramite <mark>un’unica piattaforma d’acquisto</mark>.' },
      { title: 'Ricerca e sviluppo', text: 'Sviluppo continuo <mark>di nuove ricette</mark>.' },
      { title: 'Design e comunicazione', text: 'Consulenza tecnica e architettonica per <mark>adattare il corner al locale</mark> e grafiche in-store su misura.' },
      { title: 'Formazione e procedure', text: 'Manuali operativi, video di training e <mark>formazione continua dello staff</mark>, con procedure per <mark>servire più clienti</mark> nei momenti di picco.' },
      { title: 'Trasparenza', text: 'Business plan dedicato e pacchetto di apertura chiavi in mano, con <mark>costi chiari e definiti</mark> fin dal primo giorno.' },
    ],
    uniqueTitle: 'Un format pensato per il retail',
    performanceTitle: 'Business e performance',
    performanceLead: 'Margini e punto di pareggio sono stimati nel business plan di ogni store.',
    performance: [
      'Il costo del venduto è calcolato per lasciare un margine alto allo store.',
      'Ogni store ha un obiettivo di break-even mensile.',
    ],
    performanceAlt: 'Due mani si passano un RIPIENO verde e uno al pepe',
    leanTitle: 'Operations snelle',
    leanLead: 'Il format regge sulla velocità del servizio.',
    lean: [
      'Il prodotto si rigenera in fretta e arriva al cliente in <strong>3 minuti</strong>.',
      'Molti ordini all’ora, <strong>niente code nei momenti di picco</strong>.',
    ],
    leanScalable:
      'Servono solo piastre Spidocook, un banco refrigerato e un freezer. <strong>Non serve uno chef.</strong>',
    leanAlt: 'Un ragazzo con occhiali da sole addenta un RIPIENO rosso',
    investTitle: 'Investimento',
    investSubtitle: 'CAPEX, fee e modello chiavi in mano',
    investText:
      'L’apertura è chiavi in mano e i costi sono scritti nel business plan fin dall’inizio.',
    investLead: 'Le voci di investimento, definite in trattativa, sono tre:',
    pillars: ['Fee d’ingresso', 'Costi di allestimento (CAPEX)', 'Royalty sulle vendite'],
    investAlt: 'File di RIPIENI colorati disposti a scacchiera su una superficie rosa',
    partnerTitle: 'Il piano di espansione',
    partnerText:
      'Lo sviluppo commerciale è affidato a <strong>FRetail Srl</strong>, società che sviluppa food concept in franchising. FRetail segue i franchisee dalla scelta della location alla gestione quotidiana del punto vendita.',
    partnerAlt: 'Tre RIPIENI giallo, verde e rosa impilati su un piedistallo',
    stepsTitle: 'I prossimi passi',
    stepsLead: 'Dal primo contatto all’inaugurazione, in quattro passi.',
    steps: [
      { title: 'Primo contatto', text: 'Invia la candidatura e fissiamo una call per parlare di te e della tua zona.' },
      { title: 'Business plan e fattibilità', text: 'Valutiamo la location (o la cerchiamo insieme) e prepariamo un business plan con costi e margini.' },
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
      'Le aperture sono seguite dal nostro partner <strong>FRetail Srl</strong>, che affianca i franchisee nell’apertura e nella gestione dello store.',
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
      demoSuccess: 'Modulo compilato correttamente. È una dimostrazione: nessun dato è stato inviato.',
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
    home: 'RIPIENO, back to home',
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
      title: 'RIPIENO | Handheld pasta, the new Italian street food',
      description:
        'Pasta steps out of the plate and into everyday life: Carbonara, Amatriciana, Pesto and more Italian classics in a pasta shell made to be eaten with your hands.',
    },
    about: {
      title: 'About us | The RIPIENO story',
      description:
        'From Livio Pesle’s idea to a patented product: the history, vision and mission of RIPIENO, the new Italian fast food.',
    },
    menu: {
      title: 'Menu & product | Savoury and sweet RIPIENI',
      description:
        'Carbonara, Norma, Pomodoro, Pesto, Tonno, Ragù, Amatriciana, Cacio e Pepe and sweet RIPIENI: PDO and PGI ingredients, 100% natural colours, ready in 3 minutes.',
    },
    stores: {
      title: 'RIPIENO stores | Find your nearest corner',
      description:
        'Find RIPIENO corners in shopping malls, department stores, travel retail and events. Store map and upcoming openings.',
    },
    franchising: {
      title: 'RIPIENO franchising | Open a turnkey corner',
      description:
        'A patented format, lean operations and a turnkey model with clear costs: discover the RIPIENO franchise and the steps to open your own corner.',
    },
    contact: {
      title: 'Contact | Talk to the RIPIENO team',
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
    introTitle: 'Pasta steps out of the plate and into everyday life.',
    introText:
      'RIPIENO (plural: RIPIENI) means “filled” in Italian. A brand-new form for the iconic flavours of Italian tradition: balanced recipes for the perfect mix of flavour and texture, ready in 3 minutes.',
    menuTitle: 'Pick your RIPIENO',
    menuLead: 'Eight savoury recipes and three sweet ones. One colour for every flavour.',
    storesTitle: 'Where to find us',
    storesLead: 'Shopping malls, stations, airports and events: RIPIENO goes where you go.',
    franchiseKicker: 'Franchising',
    franchiseTitle: 'Do you want to bring the pasta revolution to your city?',
    franchiseText:
      'A patented concept with no direct competitors, a turnkey model and a partner who guides you from strategy to grand opening.',
    socialTitle: 'Follow us',
    socialText: 'New openings, upcoming flavours and everything that happens behind the counter.',
  },

  about: {
    h1: 'About us',
    chapter: 'The RIPIENO world',
    chapterLead: 'History, vision, mission & identity',
    historyTitle: 'Brand history',
    historyKicker: 'How RIPIENO started',
    history: [
      '<strong>RIPIENO</strong> is the idea of <strong>Livio Pesle</strong>, an entrepreneur, holder of several patents and founder of Evergreen Life Products, a company with tens of millions of euros in annual revenue and offices in Europe and the United States.',
      'In 2019 Pesle noticed that food-to-go had no Italian product.',
      'He took Asian dumplings as a model and applied the idea to Italian pasta dishes. Four years of research later came <strong>RIPIENO</strong>, with a production process <strong>protected by an international patent</strong>.',
    ],
    founderAlt: 'Livio Pesle, founder of RIPIENO, standing in an olive grove in the countryside',
    visionTitle: 'Vision',
    vision:
      '<strong>RIPIENO</strong> is the global symbol of a new kind of Italian fast food, where <mark>pasta steps out of the plate and enters everyday life</mark>. Italian style, relaxed and within everyone’s reach.',
    missionTitle: 'Mission',
    mission:
      'To change the way people eat pasta: an artisanal <mark>handheld</mark> product, made with top-quality ingredients, that you can eat anywhere and that <mark>tastes of Italian cooking</mark>.',
    visionAlt: 'Two young people laughing while eating colourful RIPIENI in an Italian square at dusk',
    experienceTitle: 'The in-store experience',
    experienceLead:
      'In store everything moves quickly, and <strong>the product</strong> is the focus.',
    experienceSteps: [
      'The customer walks in, makes a choice and quickly orders at the counter. Within a few minutes, they are holding their RIPIENO, hot and freshly cooked.',
      'While they wait, screens play short videos about the brand’s story.',
    ],
    experienceHighlight:
      'Then the first bite, and inside there’s a carbonara, a ragù, a cacio e pepe.',
    experienceAlt: 'Close-up of a hand holding a yellow RIPIENO',
  },

  menu: {
    h1: 'Menu & product',
    chapter: 'Handheld pasta',
    chapterLead: 'Product, quality & range',
    intro:
      'Classic Italian pasta dishes sealed in a colourful pasta shell, made to be eaten with your hands.',
    ingredientsAlt: 'Yellow, red and green RIPIENI on marble with basil, pine nuts, pepper, tomato and cheese',
    qualities: [
      { title: 'Excellence and local heritage', text: 'Rigorous selection of the finest Italian raw materials, guaranteed by PDO and PGI certifications.' },
      { title: 'Beautiful, delicious and natural', text: 'Exclusive use of 100% natural colourings and balanced recipes for the perfect bite of flavour and texture.' },
      { title: 'Complete and balanced', text: 'A meal inspired by the Mediterranean diet.' },
      { title: 'Street-style tradition', text: 'Home recipes in a street food format.' },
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
      'The corner is a showcase for <strong>RIPIENI</strong> and takes up only a few square metres. It has three areas:',
    cornerAreas: [
      { title: 'A semi-enclosed cooking area', text: 'that keeps the counter tidy;' },
      { title: 'A display area', text: 'dedicated to highlighting the product;' },
      { title: 'A checkout/POS area', text: 'for fast ordering and payment.' },
    ],
    cornerPlanAlt: 'Technical floor plan of the 5 x 3 metre RIPIENO corner with cooking area, refrigerated display and checkout',
    designTitle: 'Store layout and design',
    designLead: 'Bright and modern, with home-kitchen materials.',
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
      '<strong>RIPIENO</strong> is a patented concept that brings Italian pasta dishes into the street food format.',
    intro2:
      'Preparation is fast: more orders per hour, fewer staff and simple day-to-day running.',
    targetTitle: 'Target audience and channels',
    targetLead: '<strong>RIPIENO</strong> is designed for <strong>people on the move</strong> and targets:',
    audiences: ['Gen Z', 'Millennials', 'Professionals', 'Families', 'Travellers'],
    channelsLead: 'The format works best in high-traffic locations such as:',
    channels: ['Shopping malls', 'Department stores', 'Travel retail', 'Events'],
    channelsNote: 'International growth is led by Master Franchisees.',
    targetAlt: 'A smiling woman in a yellow shirt holding a purple RIPIENO and a boarding pass',
    receivesTitle: 'What the franchisee receives',
    receives: [
      { title: 'Brand and product', text: 'Use of the <strong>RIPIENO</strong> brand and its <mark>recipes</mark>.' },
      { title: 'Streamlined logistics', text: 'Centralised supplies through <mark>a single purchasing platform</mark>.' },
      { title: 'Research and development', text: 'Ongoing development <mark>of new recipes</mark>.' },
      { title: 'Design and communication', text: 'Technical and architectural consulting to <mark>fit the corner to your premises</mark>, plus custom in-store graphics.' },
      { title: 'Training and procedures', text: 'Operating manuals, training videos and <mark>continuous staff training</mark>, with procedures to <mark>serve more customers</mark> at peak times.' },
      { title: 'Transparency', text: 'A dedicated business plan and turnkey opening package, with <mark>clear, fixed costs</mark> from day one.' },
    ],
    uniqueTitle: 'A format built for retail',
    performanceTitle: 'Business & performance',
    performanceLead: 'Margins and break-even are estimated in each store’s business plan.',
    performance: [
      'The cost of goods sold is set to leave the store a high margin.',
      'Each store has a monthly break-even target.',
    ],
    performanceAlt: 'Two hands passing a green RIPIENO and a peppered one',
    leanTitle: 'Lean operations',
    leanLead: 'The format runs on speed of service.',
    lean: [
      'The product reheats quickly and reaches the customer in <strong>3 minutes</strong>.',
      'Plenty of orders per hour, <strong>no queues at peak times</strong>.',
    ],
    leanScalable:
      'All it takes is Spidocook plates, a refrigerated counter and a freezer. <strong>No chef needed.</strong>',
    leanAlt: 'A man with sunglasses biting into a red RIPIENO',
    investTitle: 'Investment',
    investSubtitle: 'CAPEX, fees & turnkey model',
    investText:
      'Openings are turnkey and costs are set out in the business plan from the start.',
    investLead: 'The investment, defined during negotiations, has three items:',
    pillars: ['Initial franchise fee', 'Store fit-out costs (CAPEX)', 'Royalties based on sales'],
    investAlt: 'Rows of colourful RIPIENI arranged in a pattern on a pink surface',
    partnerTitle: 'Expansion plan',
    partnerText:
      'Business development is handled by <strong>FRetail Srl</strong>, a company that develops franchised food concepts. FRetail works with franchisees from choosing the location to running the store day to day.',
    partnerAlt: 'Three yellow, green and pink RIPIENI stacked on a pedestal',
    stepsTitle: 'Next steps',
    stepsLead: 'From first contact to opening day, in four steps.',
    steps: [
      { title: 'Initial contact', text: 'Send your application and we’ll set up a call to talk about you and your area.' },
      { title: 'Business plan & feasibility', text: 'We review the location (or look for one together) and prepare a business plan with costs and margins.' },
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
      'Openings are managed by our partner <strong>FRetail Srl</strong>, which supports franchisees in opening and running their store.',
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
      demoSuccess: 'The form is filled in correctly. This is a demo: no data has been sent.',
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
