// Every word on the site, in English and Italian. Strings with links are trusted HTML written here.

export const repo = 'https://github.com/getmonktv/MonkTV';
const blob = `${repo}/blob/main`;
export const links = {
  repo,
  releases: `${repo}/releases`,
  issues: `${repo}/issues/new/choose`,
  build: `${repo}#build-it`,
  contributing: `${blob}/CONTRIBUTING.md`,
  security: `${blob}/SECURITY.md`,
  trademarks: `${blob}/TRADEMARKS.md`,
  licence: `${blob}/LICENSE`,
  brand: `${repo}/tree/main/docs/design/brand`,
  credits: `${blob}/docs/media/CREDITS.md`,
  allo: 'https://github.com/joshpuckett/allo',
  site: 'https://github.com/getmonktv/website',
};

export type Lang = 'en' | 'it';
export const langs: Lang[] = ['en', 'it'];

const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;

const en = {
  langName: 'English',
  skip: 'Skip to content',
  nav: { get: 'Get it', faq: 'FAQ', code: 'GitHub', home: 'MonkTV home' },
  home: {
    title: 'MonkTV: movies, series and live TV from your sources',
    description:
      'A free, open-source player for your IPTV subscription, M3U playlists, Jellyfin server and Stremio add-ons, on phones, tablets, TVs, computers and the web.',
    heroAlt: 'MonkTV',
    h1: 'Movies, series and live TV from your own sources',
    lede: 'MonkTV turns your IPTV subscription, M3U playlists, Jellyfin server and Stremio add-ons into one library, with posters, a TV guide and a player that works the same on phones, tablets, TVs, computers and the web.',
    get: 'Get MonkTV',
    code: 'Source code',
    version: 'Version 0.1.0 alpha · Free and open source',
    alpha:
      'This is the first alpha. We use it every day on our own devices and so far it has been very stable. The beta is close.',
    tourTv: 'MonkTV on a TV, driven by a remote: Home, a title, then playing',
    tourPhone: 'MonkTV on a phone: Home, then a title',
    featuresTitle: 'What it does',
    features: [
      {
        title: 'One library from all your sources',
        body: 'Add as many sources as you want and put them in order. Play uses the first one that has the title, and the title page lists every source that has it, so you can choose.',
      },
      {
        title: 'Movie and series pages',
        body: 'Posters, descriptions, cast and trailers come from TMDB (or Cinemeta), whichever source the title comes from.',
      },
      {
        title: 'Live TV with a guide',
        body: 'Channels by category, a TV guide, catch-up where your provider offers it, pause and rewind on live channels. Big channel lists stay fast, even on old TVs.',
      },
      {
        title: 'A player with what you need',
        body: 'Audio and subtitle tracks, subtitles from add-ons, playback speed, skip intro and recap, the next episode and picture in picture.',
      },
      {
        title: 'Profiles and your library',
        body: 'Profiles with avatars, kids profiles and a PIN. Continue watching, a Watchlist, Favourites and lists of your own.',
      },
      {
        title: 'Every device',
        body: 'iPhone, iPad, Android, Android TV, Fire TV, Apple TV, Samsung, LG and Hisense TVs, macOS, Windows, Linux and the browser, with the same features on each. In English and Italian.',
      },
    ],
    screensTitle: 'Screens',
    screens: {
      home: 'Home',
      title: 'Title page',
      guide: 'TV guide',
      player: 'Player',
      phoneHome: 'Home on a phone',
      phoneTitle: 'A title on a phone',
      browser: 'Home in a browser',
    },
    getTitle: 'Get it',
    getIntro: `Builds are on the ${a(links.releases, 'releases page')} on GitHub. For a device without one yet, you can ${a(links.build, 'build MonkTV yourself')}.`,
    releases: 'Releases',
    buildIt: 'Build it yourself',
    device: 'Device',
    tested: 'Tested',
    devices: [
      ['Web browsers', 'Chromium and WebKit browsers, in automated tests'],
      ['iPhone, iPad', 'Every day on an iPhone; iPad in the Simulator only'],
      ['Apple TV', 'In the Simulator only'],
      ['Android phones and tablets', 'Builds; not yet run on a device'],
      ['Android TV, Google TV, Fire TV', 'Builds; not yet run on a device'],
      ['Fire TV on Vega OS', 'On Amazon’s virtual device only'],
      ['LG TVs (webOS 3 and later)', 'On a webOS 3 TV'],
      ['Hisense TVs (VIDAA)', 'On a VIDAA TV; live channels do not play yet'],
      ['Samsung TVs (Tizen)', 'Builds; not yet run on a TV'],
      ['macOS', 'On a Mac'],
      ['Windows, Linux', 'Not built yet'],
    ],
    tryIt: `Tried MonkTV on a device we haven’t? ${a(links.issues, 'Open an issue')} and tell us how it went.`,
    contentNote: 'MonkTV does not provide any content: it plays the sources you add. Only use it with sources you are allowed to watch.',
    freeTitle: 'Free and open source',
    free: 'Everything you need to watch is free, on every device. The code is under the Mozilla Public License 2.0 and lives on GitHub. Bug reports, tests on real devices and small fixes are very welcome.',
    private: 'Your sources and passwords stay on your device. No ads, no tracking, no account.',
    contribute: 'How to contribute',
    securityLink: 'Report a security issue',
    logoTitle: 'The logo',
    logo: 'The logo is a monk drawn with a single brush stroke. In the app, his face also shows what is happening:',
    moods: { still: 'Idle', drawing: 'Loading', 'one-eye-open': 'Something went wrong', awake: 'Ready' },
  },
  faq: {
    title: 'Questions and answers · MonkTV',
    description: 'What MonkTV is, which sources it plays, what it knows about you and how to get help.',
    h1: 'Questions and answers',
    items: [
      {
        q: 'Does MonkTV come with channels, films or series?',
        a: 'No. MonkTV is a player: it shows and plays what your own sources offer, and it does not include, sell or link to any content. Only use it with sources you are allowed to watch.',
      },
      {
        q: 'Which sources can I add?',
        a: 'Xtream accounts, M3U playlists, Stalker portals, Jellyfin servers and Stremio add-ons. Add as many as you want and choose their order: Play tries them in that order, and the title page lets you pick any of them.',
      },
      {
        q: 'Where do posters and descriptions come from?',
        a: 'From public catalogs: TMDB, or Cinemeta without a TMDB key, and lists from MDBList. They never receive your sources, links or passwords.',
      },
      {
        q: 'Is it really free?',
        a: 'Yes. Everything you need to watch is free on every device and in every build, with no ads and no data sold. The code is open source under the Mozilla Public License 2.0.',
      },
      {
        q: 'What does MonkTV know about me?',
        a: 'Nothing. You don’t need an account, and there is no server of ours between you and your streams: your sources, passwords and links stay on your device.',
      },
      {
        q: 'Why doesn’t the browser version play some streams?',
        a: 'Browsers have limits that apps don’t: an HTTP stream inside an HTTPS page, a provider that does not let other websites read its streams, a format the browser cannot decode, or headers a browser cannot send. When that happens, MonkTV tells you which one and points you to the app for your device.',
      },
      {
        q: 'Which devices does it run on?',
        a: `Phones, tablets, TVs, computers and the browser. The ${a('../#get', 'list of devices')} says how far each one has been tested.`,
      },
      {
        q: 'Is it stable?',
        a: 'It is an alpha. We use it every day on our own devices and so far it has been very stable, but some devices have not been tried on real hardware yet.',
      },
      {
        q: 'How do I report a bug or ask for something?',
        a: `${a(links.issues, 'Open an issue on GitHub')}, saying which device and which kind of source you used. Never paste passwords, playlist links or MAC addresses.`,
      },
      {
        q: 'I found a security issue. Where do I report it?',
        a: `Privately, through the repository’s Security tab, as ${a(links.security, 'SECURITY.md')} explains. Please do not open a public issue.`,
      },
      {
        q: 'Can I use the MonkTV name and logo?',
        a: `To write about MonkTV, link to it or review it, yes: the files are in the ${a(links.brand, 'brand kit')}. A modified version or a fork needs its own name and icons, as ${a(links.trademarks, 'TRADEMARKS.md')} explains.`,
      },
    ],
  },
  notFound: { title: 'Page not found · MonkTV', h1: 'This page does not exist', back: 'Go to the home page' },
  footer: {
    content: 'MonkTV does not include any content. Only use it with sources you are allowed to watch.',
    licence: `Code under the ${a(links.licence, 'MPL-2.0')}; the MonkTV name and logo are not (${a(links.trademarks, 'trademarks')}).`,
    tmdb: 'This product uses the TMDB API but is not endorsed or certified by TMDB.',
    films: `The films in the screenshots are Blender Studio’s open movies, under CC BY (${a(links.credits, 'credits')}).`,
    site: `This site sets no cookies and has no analytics. It is hosted on GitHub Pages; its ${a(links.site, 'source')} is on GitHub. Text set in ${a(links.allo, 'Allo')}.`,
  },
};

type Strings = typeof en;

const it: Strings = {
  langName: 'Italiano',
  skip: 'Vai al contenuto',
  nav: { get: 'Scarica', faq: 'Domande', code: 'GitHub', home: 'Pagina principale di MonkTV' },
  home: {
    title: 'MonkTV: film, serie e TV in diretta dalle tue fonti',
    description:
      'Un player gratuito e open source per il tuo abbonamento IPTV, le playlist M3U, il server Jellyfin e gli add-on Stremio, su telefoni, tablet, TV, computer e web.',
    heroAlt: 'MonkTV',
    h1: 'Film, serie e TV in diretta dalle tue fonti',
    lede: 'MonkTV riunisce il tuo abbonamento IPTV, le playlist M3U, il server Jellyfin e gli add-on Stremio in un’unica libreria, con locandine, guida TV e un player che funziona allo stesso modo su telefoni, tablet, TV, computer e web.',
    get: 'Scarica MonkTV',
    code: 'Codice sorgente',
    version: 'Versione 0.1.0 alpha · Gratuito e open source',
    alpha:
      'Questa è la prima alpha. La usiamo ogni giorno sui nostri dispositivi e finora è stata molto stabile. La beta è vicina.',
    tourTv: 'MonkTV su una TV, con il telecomando: Home, un titolo, poi la riproduzione',
    tourPhone: 'MonkTV su un telefono: Home, poi un titolo',
    featuresTitle: 'Cosa fa',
    features: [
      {
        title: 'Una libreria da tutte le tue fonti',
        body: 'Aggiungi tutte le fonti che vuoi e mettile in ordine. Il tasto Riproduci usa la prima che ha il titolo, e la pagina del titolo elenca tutte le fonti che lo hanno, così puoi scegliere.',
      },
      {
        title: 'Pagine di film e serie',
        body: 'Locandine, trame, cast e trailer arrivano da TMDB (o da Cinemeta), da qualunque fonte venga il titolo.',
      },
      {
        title: 'TV in diretta con la guida',
        body: 'Canali per categoria, guida TV, catch-up dove il tuo provider lo offre, pausa e riavvolgimento sui canali in diretta. Anche le liste di canali più lunghe restano veloci, persino sulle TV meno recenti.',
      },
      {
        title: 'Un player con quello che serve',
        body: 'Tracce audio e sottotitoli, sottotitoli dagli add-on, velocità di riproduzione, salto di sigla e riassunto, episodio successivo e picture in picture.',
      },
      {
        title: 'Profili e la tua libreria',
        body: 'Profili con avatar, profili per bambini e PIN. Continua a guardare, Da guardare, Preferiti e le tue liste.',
      },
      {
        title: 'Su ogni dispositivo',
        body: 'iPhone, iPad, Android, Android TV, Fire TV, Apple TV, TV Samsung, LG e Hisense, macOS, Windows, Linux e il browser, con le stesse funzioni su ognuno. In italiano e in inglese.',
      },
    ],
    screensTitle: 'Schermate',
    screens: {
      home: 'Home',
      title: 'Pagina del titolo',
      guide: 'Guida TV',
      player: 'Player',
      phoneHome: 'Home su un telefono',
      phoneTitle: 'Un titolo su un telefono',
      browser: 'Home in un browser',
    },
    getTitle: 'Scarica',
    getIntro: `Le build sono nella ${a(links.releases, 'pagina delle release')} su GitHub. Per un dispositivo che non ne ha ancora una, puoi ${a(links.build, 'compilare MonkTV da te')}.`,
    releases: 'Release',
    buildIt: 'Compilalo da te',
    device: 'Dispositivo',
    tested: 'Provato',
    devices: [
      ['Browser web', 'Browser Chromium e WebKit, nei test automatici'],
      ['iPhone, iPad', 'Ogni giorno su un iPhone; iPad solo nel Simulator'],
      ['Apple TV', 'Solo nel Simulator'],
      ['Telefoni e tablet Android', 'Si compila; non ancora avviato su un dispositivo'],
      ['Android TV, Google TV, Fire TV', 'Si compila; non ancora avviato su un dispositivo'],
      ['Fire TV con Vega OS', 'Solo sul dispositivo virtuale di Amazon'],
      ['TV LG (webOS 3 e successivi)', 'Su una TV webOS 3'],
      ['TV Hisense (VIDAA)', 'Su una TV VIDAA; i canali in diretta non si vedono ancora'],
      ['TV Samsung (Tizen)', 'Si compila; non ancora avviato su una TV'],
      ['macOS', 'Su un Mac'],
      ['Windows, Linux', 'Non ancora compilato'],
    ],
    tryIt: `Hai provato MonkTV su un dispositivo che noi non abbiamo provato? ${a(links.issues, 'Apri una segnalazione')} e raccontaci com’è andata.`,
    contentNote: 'MonkTV non fornisce alcun contenuto: riproduce le fonti che aggiungi tu. Usalo solo con fonti che hai il diritto di guardare.',
    freeTitle: 'Gratuito e open source',
    free: 'Tutto quello che serve per guardare è gratuito, su ogni dispositivo. Il codice è sotto la Mozilla Public License 2.0 ed è su GitHub. Segnalazioni di bug, prove su dispositivi reali e piccole correzioni sono benvenute.',
    private: 'Le tue fonti e le tue password restano sul tuo dispositivo. Niente pubblicità, niente tracciamento, nessun account.',
    contribute: 'Come contribuire',
    securityLink: 'Segnala un problema di sicurezza',
    logoTitle: 'Il logo',
    logo: 'Il logo è un monaco disegnato con un solo tratto di pennello. Nell’app il suo volto mostra anche cosa sta succedendo:',
    moods: { still: 'In attesa', drawing: 'Caricamento', 'one-eye-open': 'Qualcosa non è andato', awake: 'Pronto' },
  },
  faq: {
    title: 'Domande e risposte · MonkTV',
    description: 'Cos’è MonkTV, quali fonti riproduce, cosa sa di te e come ricevere aiuto.',
    h1: 'Domande e risposte',
    items: [
      {
        q: 'MonkTV include canali, film o serie?',
        a: 'No. MonkTV è un player: mostra e riproduce quello che offrono le tue fonti, e non include, vende né indica alcun contenuto. Usalo solo con fonti che hai il diritto di guardare.',
      },
      {
        q: 'Quali fonti posso aggiungere?',
        a: 'Account Xtream, playlist M3U, portali Stalker, server Jellyfin e add-on Stremio. Aggiungine quante vuoi e scegli il loro ordine: il tasto Riproduci le prova in quell’ordine, e la pagina del titolo ti fa scegliere quella che vuoi.',
      },
      {
        q: 'Da dove arrivano locandine e trame?',
        a: 'Da cataloghi pubblici: TMDB, o Cinemeta senza una chiave TMDB, e le liste di MDBList. Non ricevono mai le tue fonti, i tuoi link o le tue password.',
      },
      {
        q: 'È davvero gratuito?',
        a: 'Sì. Tutto quello che serve per guardare è gratuito su ogni dispositivo e in ogni build, senza pubblicità e senza vendere dati. Il codice è open source sotto la Mozilla Public License 2.0.',
      },
      {
        q: 'Cosa sa MonkTV di me?',
        a: 'Niente. Non serve un account, e tra te e i tuoi stream non c’è nessun nostro server: fonti, password e link restano sul tuo dispositivo.',
      },
      {
        q: 'Perché la versione per browser non riproduce alcuni stream?',
        a: 'I browser hanno limiti che le app non hanno: uno stream HTTP dentro una pagina HTTPS, un provider che non permette ad altri siti di leggere i suoi stream, un formato che il browser non sa decodificare o intestazioni che un browser non può inviare. Quando succede, MonkTV ti dice quale e ti indica l’app per il tuo dispositivo.',
      },
      {
        q: 'Su quali dispositivi funziona?',
        a: `Telefoni, tablet, TV, computer e browser. L’${a('../#get', 'elenco dei dispositivi')} dice fin dove è stato provato ognuno.`,
      },
      {
        q: 'È stabile?',
        a: 'È una alpha. La usiamo ogni giorno sui nostri dispositivi e finora è stata molto stabile, ma alcuni dispositivi non sono ancora stati provati su hardware reale.',
      },
      {
        q: 'Come segnalo un bug o chiedo qualcosa?',
        a: `${a(links.issues, 'Apri una segnalazione su GitHub')}, dicendo quale dispositivo e che tipo di fonte hai usato. Non incollare mai password, link di playlist o indirizzi MAC.`,
      },
      {
        q: 'Ho trovato un problema di sicurezza. Dove lo segnalo?',
        a: `In privato, dalla scheda Security del repository, come spiega ${a(links.security, 'SECURITY.md')}. Per favore non aprire una segnalazione pubblica.`,
      },
      {
        q: 'Posso usare il nome e il logo di MonkTV?',
        a: `Per scrivere di MonkTV, linkarlo o recensirlo, sì: i file sono nel ${a(links.brand, 'kit del marchio')}. Una versione modificata o un fork deve avere nome e icone propri, come spiega ${a(links.trademarks, 'TRADEMARKS.md')}.`,
      },
    ],
  },
  notFound: { title: 'Pagina non trovata · MonkTV', h1: 'Questa pagina non esiste', back: 'Vai alla pagina principale' },
  footer: {
    content: 'MonkTV non include alcun contenuto. Usalo solo con fonti che hai il diritto di guardare.',
    licence: `Codice sotto la ${a(links.licence, 'MPL-2.0')}; il nome e il logo di MonkTV no (${a(links.trademarks, 'marchi')}).`,
    tmdb: 'Questo prodotto usa le API di TMDB ma non è approvato né certificato da TMDB.',
    films: `I film nelle schermate sono gli open movie di Blender Studio, sotto CC BY (${a(links.credits, 'crediti')}).`,
    site: `Questo sito non usa cookie né statistiche. È ospitato su GitHub Pages; il suo ${a(links.site, 'codice')} è su GitHub. Testo in ${a(links.allo, 'Allo')}.`,
  },
};

export const strings: Record<Lang, Strings> = { en, it };

/** A page's address in a language: `path` is relative to the language's root, '' for its home. */
export function href(lang: Lang, path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${lang === 'it' ? 'it/' : ''}${path}`;
}

/** A file in `public/`. */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${path}`;
}
