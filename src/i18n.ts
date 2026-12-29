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
  mail: 'mailto:getmonktv@gmail.com',
};

export type Lang = 'en' | 'it';
export const langs: Lang[] = ['en', 'it'];

const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;

const en = {
  langName: 'English',
  skip: 'Skip to content',
  nav: { get: 'Get it', faq: 'FAQ', code: 'GitHub', home: 'MonkTV home', privacy: 'Privacy' },
  home: {
    title: 'MonkTV: movies, series and live TV from your sources',
    description:
      'A free, open-source player for your IPTV subscription, M3U playlists, Jellyfin, Emby or Plex server and Stremio add-ons, on phones, tablets, TVs, computers and the web.',
    heroAlt: 'MonkTV',
    h1: 'Movies, series and live TV from your own sources',
    lede: 'MonkTV turns your IPTV subscription, M3U playlists, Jellyfin, Emby or Plex server and Stremio add-ons into one library, with posters, a TV guide and a player, on phones, tablets, TVs, computers and the web.',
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
        body: 'Channels by category, a TV guide, catch-up where your provider offers it, and pause on live channels. Channel lists load a page at a time, so even very long ones open quickly.',
      },
      {
        title: 'A player with what you need',
        body: 'Audio and subtitle tracks, playback speed, the next episode, and picture in picture on phones, tablets, computers and browsers. On many devices you can also add subtitles from add-ons and skip intros and recaps.',
      },
      {
        title: 'Profiles and your library',
        body: 'Profiles with avatars, kids profiles without adult content or settings, and a PIN. Continue watching, a Watchlist, Favourites and lists of your own.',
      },
      {
        title: 'Every device',
        body: 'iPhone, iPad, Android, Android TV, Fire TV, Apple TV, Samsung, LG and Hisense TVs, macOS, Windows, Linux and the browser, as one app with the same look on each. In English and Italian.',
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
    screensAlt: {
      home: 'Home on a TV: a featured film above rows of posters',
      title: 'A film’s page on a TV, with Play, its description and similar titles',
      guide: 'The TV guide on a TV: channels on the left, programmes by time',
      player: 'A film playing on a TV, with the player’s controls',
      phoneHome: 'Home on a phone, light theme: a featured film and rows of posters',
      phoneTitle: 'A film’s page on a phone, light theme, with Play and Sources',
      browser: 'Home in a browser, light theme: a featured film above a row of posters',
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
      ['Android phones and tablets', 'On an Android phone'],
      ['Android TV, Google TV, Fire TV', 'On an Android TV; not yet on a Fire TV'],
      ['Fire TV on Vega OS', 'On Amazon’s virtual device only'],
      ['LG TVs (webOS 3 and later)', 'On a webOS 3 TV'],
      ['Hisense TVs (VIDAA)', 'On a VIDAA TV; live channels do not play yet'],
      ['Samsung TVs (Tizen)', 'In use on a Samsung TV'],
      ['macOS', 'On a Mac'],
      ['Windows, Linux', 'Builds; not yet run on a PC'],
    ],
    tryIt: `Tried MonkTV on a device we haven’t? ${a(links.issues, 'Open an issue')} and tell us how it went.`,
    contentNote: 'MonkTV does not provide any content: it plays the sources you add. Only use it with sources you are allowed to watch.',
    freeTitle: 'Free and open source',
    free: 'Everything you need to watch is free, on every device. The code is under the Mozilla Public License 2.0 and lives on GitHub. Bug reports, tests on real devices and small fixes are very welcome.',
    private: 'Your sources and passwords stay on your device. No ads, no tracking, no account.',
    contribute: 'How to contribute',
    securityLink: 'Report a security issue',
    logoTitle: 'The logo',
    logo: 'The logo is a monk drawn with a single brush stroke. In the app, his face also shows what is happening. Try it:',
    moods: { still: 'Idle', drawing: 'Loading', 'one-eye-open': 'Something went wrong', awake: 'Ready' },
    moodLabel: 'The MonkTV logo',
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
        a: 'Xtream accounts, M3U playlists, Stalker portals (in the apps for iPhone, iPad, Android, Android TV, Apple TV and Fire TV), Jellyfin, Emby and Plex servers and Stremio add-ons. Add as many as you want and choose their order: Play tries them in that order, and the title page lets you pick any of them.',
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
        a: `Nothing. You don’t need an account, and there is no server of ours between you and your streams: your sources, passwords and links stay on your device. The ${a('../privacy/', 'privacy page')} lists every service the app talks to.`,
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
        q: 'Does MonkTV do the same on every device?',
        a: 'It looks and works the same, but a few things depend on what the device allows. Stalker portals need the apps for iPhone, iPad, Android, Android TV, Apple TV or Fire TV: browsers, Samsung, LG and Hisense TVs and the desktop app cannot connect to them. Picture in picture is not on TVs. Subtitles from add-ons and skipping intros and recaps are not on every device yet.',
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
        a: `Privately, by e-mail to ${a(links.mail, 'getmonktv@gmail.com')}, as ${a(links.security, 'SECURITY.md')} explains. Please do not open a public issue.`,
      },
      {
        q: 'Can I use the MonkTV name and logo?',
        a: `To write about MonkTV, link to it or review it, yes: the files are in the ${a(links.brand, 'brand kit')}. A modified version or a fork needs its own name and icons, as ${a(links.trademarks, 'TRADEMARKS.md')} explains.`,
      },
    ],
  },
  privacy: {
    title: 'Privacy · MonkTV',
    description: 'What MonkTV keeps on your device, which services it talks to and what they receive.',
    h1: 'Privacy',
    lede: 'Updated 29 December 2026. MonkTV has no account, no ads, no analytics and no crash reports, and no server of ours: we, its developers, receive nothing about you or what you watch. This page says what the app keeps on your device and which services it talks to on your behalf.',
    items: [
      {
        q: 'What does MonkTV keep on my device?',
        a: 'The sources you add and their sign-ins; the channel, film and series lists and the TV guide they send; your profiles (with their PINs and photos), watch history, lists, recent searches and settings; and cached posters and logos. On Android and Apple devices the sign-ins are kept in the system’s encrypted store (Keystore or Keychain). On TVs, Fire TV, browsers and computers they sit in the app’s own storage, which anyone with access to the device could read. Removing a source deletes its data; uninstalling the app deletes everything.',
      },
      {
        q: 'Who receives my sign-ins and links?',
        a: 'Only the source they belong to: your Xtream or Stalker provider, the host of your M3U playlist or guide, your Jellyfin, Emby or Plex server, or the Stremio add-on you added. They never go to us or to the catalogs.',
      },
      {
        q: 'Which services does the app talk to?',
        a: `Besides your own sources, only these, and only for what MonkTV shows you:
<br>• <b>TMDB</b>, for posters, details and search: the titles and people you open, what you type in Search, and your language and region (${a('https://www.themoviedb.org/privacy-policy', 'TMDB’s policy')}).
<br>• <b>Cinemeta</b>, Stremio’s public catalog: the IMDb rating of a title you open, and the list of community add-ons when you browse it.
<br>• <b>MDBList</b>, only for the lists you add to Home.
<br>• <b>OpenSubtitles</b>, through the built-in subtitles add-on: which film or episode is playing, to offer subtitles. You can switch it off in Settings › Sources.
<br>• <b>IntroDB</b>, <b>AniSkip</b>, the <b>ARM</b> anime map and <b>Kitsu</b>: which episode is playing, to find intros and recaps to skip and to number an anime’s episodes.
<br>• <b>ESPN</b>, for Sport and, if you have a source of channels, its row in Home: the competitions’ games of the day while you look at them, and the game you open (${a('https://privacy.thewaltdisneycompany.com/en/', 'Disney’s policy')}). Hide the row in Settings › Home.
<br>• <b>YouTube</b>, for trailers on the devices that show them: which trailer plays. YouTube may set its own cookies (${a('https://policies.google.com/privacy', 'Google’s policy')}). Switch trailers off in Settings › Playback.
<br>• <b>Plex</b> (plex.tv), only if you add Plex: your sign-in, on Plex’s own page, and where your server is (${a('https://www.plex.tv/about/privacy-legal/', 'Plex’s policy')}).
<br>• <b>GitHub</b>, once a day in the apps you install yourself: which version is the latest, to tell you when a new one is out (${a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub’s policy')}).
<br>• The sites that host the channel logos and posters your sources and add-ons name.
<br>Each of them sees your IP address, as any website you visit does. None of them receives your sources, sign-ins or links.`,
      },
      {
        q: 'What does my device share?',
        a: 'Things the system does for every app: voice search sends your voice to Google, Apple or your browser’s maker, only while you hold the microphone; on Android TV, Continue watching appears in the system’s row, which Google TV may sync with your Google account; the system’s media controls show what is playing; and your device’s own backups (Google, iCloud) may include the app’s data, without the sign-ins on Android. Typing on your phone stays on your home network.',
      },
      {
        q: 'And in a browser?',
        a: 'If you open MonkTV as a web page, the site that serves it sees your visit, like any website. Everything else above stays the same.',
      },
      {
        q: 'Children',
        a: 'MonkTV is not made for children, but it has kids’ profiles, which hide adult content and lock sources and settings. The app collects nothing about anyone, children included.',
      },
      {
        q: 'My rights',
        a: 'We hold no data about you, so there is nothing to see, correct or delete with us: your data is on your device, and you control it. For what a service above receives, its own privacy policy applies.',
      },
      {
        q: 'Changes and contact',
        a: `When the app starts to talk to a new service, this page changes first, with its date. Questions: write to ${a(links.mail, 'getmonktv@gmail.com')}, or ${a(links.issues, 'open an issue on GitHub')} if they can be public.`,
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
  nav: { get: 'Scarica', faq: 'Domande', code: 'GitHub', home: 'Pagina principale di MonkTV', privacy: 'Privacy' },
  home: {
    title: 'MonkTV: film, serie e TV in diretta dalle tue fonti',
    description:
      'Un player gratuito e open source per il tuo abbonamento IPTV, le playlist M3U, il server Jellyfin, Emby o Plex e gli add-on Stremio, su telefoni, tablet, TV, computer e browser.',
    heroAlt: 'MonkTV',
    h1: 'Film, serie e TV in diretta dalle tue fonti',
    lede: 'MonkTV riunisce il tuo abbonamento IPTV, le playlist M3U, il server Jellyfin, Emby o Plex e gli add-on Stremio in un’unica libreria, con locandine, guida TV e un player, su telefoni, tablet, TV, computer e browser.',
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
        body: 'Canali per categoria, guida TV, catch-up dove il tuo provider lo offre, e pausa sui canali in diretta. Le liste di canali si caricano una pagina alla volta, così anche le più lunghe si aprono in fretta.',
      },
      {
        title: 'Un player con quello che serve',
        body: 'Tracce audio e sottotitoli, velocità di riproduzione, episodio successivo e picture in picture su telefoni, tablet, computer e browser. Su molti dispositivi puoi anche aggiungere sottotitoli dagli add-on e saltare sigla e riassunto.',
      },
      {
        title: 'Profili e la tua libreria',
        body: 'Profili con avatar, profili per bambini senza contenuti per adulti né impostazioni, e PIN. Continua a guardare, Da guardare, Preferiti e le tue liste.',
      },
      {
        title: 'Su ogni dispositivo',
        body: 'iPhone, iPad, Android, Android TV, Fire TV, Apple TV, TV Samsung, LG e Hisense, macOS, Windows, Linux e il browser, come un’unica app con lo stesso aspetto su ognuno. In italiano e in inglese.',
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
    screensAlt: {
      home: 'Home su una TV: un film in evidenza sopra file di locandine',
      title: 'La pagina di un film su una TV, con Riproduci, la trama e titoli simili',
      guide: 'La guida TV su una TV: i canali a sinistra, i programmi per orario',
      player: 'Un film in riproduzione su una TV, con i comandi del player',
      phoneHome: 'Home su un telefono, tema chiaro: un film in evidenza e file di locandine',
      phoneTitle: 'La pagina di un film su un telefono, tema chiaro, con Riproduci e Fonti',
      browser: 'Home in un browser, tema chiaro: un film in evidenza sopra una fila di locandine',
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
      ['Telefoni e tablet Android', 'Su un telefono Android'],
      ['Android TV, Google TV, Fire TV', 'Su una Android TV; non ancora su una Fire TV'],
      ['Fire TV con Vega OS', 'Solo sul dispositivo virtuale di Amazon'],
      ['TV LG (webOS 3 e successivi)', 'Su una TV webOS 3'],
      ['TV Hisense (VIDAA)', 'Su una TV VIDAA; i canali in diretta non si vedono ancora'],
      ['TV Samsung (Tizen)', 'In uso su una TV Samsung'],
      ['macOS', 'Su un Mac'],
      ['Windows, Linux', 'Si compila; non ancora avviato su un PC'],
    ],
    tryIt: `Hai provato MonkTV su un dispositivo che noi non abbiamo provato? ${a(links.issues, 'Apri una segnalazione')} e raccontaci com’è andata.`,
    contentNote: 'MonkTV non fornisce alcun contenuto: riproduce le fonti che aggiungi tu. Usalo solo con fonti che hai il diritto di guardare.',
    freeTitle: 'Gratuito e open source',
    free: 'Tutto quello che serve per guardare è gratuito, su ogni dispositivo. Il codice è sotto la Mozilla Public License 2.0 ed è su GitHub. Segnalazioni di bug, prove su dispositivi reali e piccole correzioni sono benvenute.',
    private: 'Le tue fonti e le tue password restano sul tuo dispositivo. Niente pubblicità, niente tracciamento, nessun account.',
    contribute: 'Come contribuire',
    securityLink: 'Segnala un problema di sicurezza',
    logoTitle: 'Il logo',
    logo: 'Il logo è un monaco disegnato con un solo tratto di pennello. Nell’app il suo volto mostra anche cosa sta succedendo. Prova:',
    moods: { still: 'In attesa', drawing: 'Caricamento', 'one-eye-open': 'Qualcosa è andato storto', awake: 'Pronto' },
    moodLabel: 'Il logo di MonkTV',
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
        a: 'Account Xtream, playlist M3U, portali Stalker (nelle app per iPhone, iPad, Android, Android TV, Apple TV e Fire TV), server Jellyfin, Emby e Plex e add-on Stremio. Aggiungine quante vuoi e scegli il loro ordine: il tasto Riproduci le prova in quell’ordine, e la pagina del titolo ti fa scegliere quella che vuoi.',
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
        a: `Niente. Non serve un account, e tra te e i tuoi stream non c’è nessun nostro server: fonti, password e link restano sul tuo dispositivo. La ${a('../privacy/', 'pagina sulla privacy')} elenca ogni servizio con cui parla l’app.`,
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
        q: 'MonkTV fa le stesse cose su ogni dispositivo?',
        a: 'Ha lo stesso aspetto e funziona allo stesso modo, ma alcune cose dipendono da quello che il dispositivo permette. I portali Stalker richiedono le app per iPhone, iPad, Android, Android TV, Apple TV o Fire TV: i browser, le TV Samsung, LG e Hisense e l’app per computer non possono collegarsi. Il picture in picture non c’è sulle TV. I sottotitoli dagli add-on e il salto di sigla e riassunto non sono ancora su tutti i dispositivi.',
      },
      {
        q: 'È stabile?',
        a: 'È un’alpha. La usiamo ogni giorno sui nostri dispositivi e finora è stata molto stabile, ma alcuni dispositivi non sono ancora stati provati su hardware reale.',
      },
      {
        q: 'Come segnalo un bug o chiedo qualcosa?',
        a: `${a(links.issues, 'Apri una segnalazione su GitHub')}, dicendo quale dispositivo e che tipo di fonte hai usato. Non incollare mai password, link di playlist o indirizzi MAC.`,
      },
      {
        q: 'Ho trovato un problema di sicurezza. Dove lo segnalo?',
        a: `In privato, per e-mail a ${a(links.mail, 'getmonktv@gmail.com')}, come spiega ${a(links.security, 'SECURITY.md')}. Per favore non aprire una segnalazione pubblica.`,
      },
      {
        q: 'Posso usare il nome e il logo di MonkTV?',
        a: `Per scrivere di MonkTV, linkarlo o recensirlo, sì: i file sono nel ${a(links.brand, 'kit del marchio')}. Una versione modificata o un fork deve avere nome e icone propri, come spiega ${a(links.trademarks, 'TRADEMARKS.md')}.`,
      },
    ],
  },
  privacy: {
    title: 'Privacy · MonkTV',
    description: 'Cosa tiene MonkTV sul tuo dispositivo, con quali servizi parla e cosa ricevono.',
    h1: 'Privacy',
    lede: 'Aggiornata il 29 dicembre 2026. MonkTV non ha account, pubblicità, statistiche né segnalazioni di crash, e nessun nostro server: noi sviluppatori non riceviamo niente su di te o su cosa guardi. Questa pagina dice cosa tiene l’app sul tuo dispositivo e con quali servizi parla per conto tuo.',
    items: [
      {
        q: 'Cosa tiene MonkTV sul mio dispositivo?',
        a: 'Le fonti che aggiungi e i loro dati di accesso; le liste di canali, film e serie e la guida TV che inviano; i tuoi profili (con PIN e foto), la cronologia, le liste, le ricerche recenti e le impostazioni; e le locandine e i loghi in cache. Su Android e sui dispositivi Apple i dati di accesso stanno nell’archivio cifrato del sistema (Keystore o Portachiavi). Su TV, Fire TV, browser e computer stanno nell’archivio dell’app, che chiunque abbia accesso al dispositivo potrebbe leggere. Togliere una fonte cancella i suoi dati; disinstallare l’app cancella tutto.',
      },
      {
        q: 'Chi riceve i miei dati di accesso e i miei link?',
        a: 'Solo la fonte a cui appartengono: il tuo provider Xtream o Stalker, chi ospita la tua playlist M3U o la guida, il tuo server Jellyfin, Emby o Plex, o l’add-on Stremio che hai aggiunto. Non arrivano mai a noi né ai cataloghi.',
      },
      {
        q: 'Con quali servizi parla l’app?',
        a: `Oltre alle tue fonti, solo questi, e solo per quello che MonkTV ti mostra:
<br>• <b>TMDB</b>, per locandine, schede e ricerca: i titoli e le persone che apri, quello che scrivi in Cerca, la tua lingua e il tuo paese (${a('https://www.themoviedb.org/privacy-policy', 'privacy di TMDB')}).
<br>• <b>Cinemeta</b>, il catalogo pubblico di Stremio: il voto IMDb del titolo che apri, e l’elenco degli add-on della community quando lo sfogli.
<br>• <b>MDBList</b>, solo per le liste che aggiungi alla Home.
<br>• <b>OpenSubtitles</b>, tramite l’add-on dei sottotitoli incluso: quale film o episodio stai guardando, per offrirti i sottotitoli. Puoi spegnerlo in Impostazioni › Fonti.
<br>• <b>IntroDB</b>, <b>AniSkip</b>, la mappa anime <b>ARM</b> e <b>Kitsu</b>: quale episodio stai guardando, per trovare sigle e riassunti da saltare e numerare gli episodi di un anime.
<br>• <b>ESPN</b>, per Sport e, se hai una fonte di canali, la sua riga in Home: le partite del giorno delle competizioni mentre le guardi, e la partita che apri (${a('https://privacy.thewaltdisneycompany.com/it/', 'privacy di Disney')}). Nascondi la riga in Impostazioni › Home.
<br>• <b>YouTube</b>, per i trailer sui dispositivi che li mostrano: quale trailer parte. YouTube può impostare i suoi cookie (${a('https://policies.google.com/privacy?hl=it', 'privacy di Google')}). Spegni i trailer in Impostazioni › Riproduzione.
<br>• <b>Plex</b> (plex.tv), solo se aggiungi Plex: il tuo accesso, sulla pagina di Plex, e dov’è il tuo server (${a('https://www.plex.tv/about/privacy-legal/', 'privacy di Plex')}).
<br>• <b>GitHub</b>, una volta al giorno nelle app che installi da te: qual è l’ultima versione, per dirti quando ne esce una nuova (${a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'privacy di GitHub')}).
<br>• I siti che ospitano i loghi dei canali e le locandine indicati dalle tue fonti e dai tuoi add-on.
<br>Ognuno vede il tuo indirizzo IP, come ogni sito che visiti. Nessuno riceve le tue fonti, i tuoi dati di accesso o i tuoi link.`,
      },
      {
        q: 'Cosa condivide il mio dispositivo?',
        a: 'Quello che il sistema fa per ogni app: la ricerca vocale invia la tua voce a Google, Apple o al produttore del browser, solo mentre tieni premuto il microfono; su Android TV, Continua a guardare compare nella riga del sistema, che Google TV può sincronizzare con il tuo account Google; i controlli multimediali del sistema mostrano cosa stai guardando; e i backup del dispositivo (Google, iCloud) possono includere i dati dell’app, senza i dati di accesso su Android. Scrivere dal telefono resta nella tua rete di casa.',
      },
      {
        q: 'E nel browser?',
        a: 'Se apri MonkTV come pagina web, il sito che la serve vede la tua visita, come ogni sito. Tutto il resto qui sopra non cambia.',
      },
      {
        q: 'Minori',
        a: 'MonkTV non è fatto per i bambini, ma ha i profili bambini, che nascondono i contenuti per adulti e bloccano fonti e impostazioni. L’app non raccoglie niente su nessuno, bambini compresi.',
      },
      {
        q: 'I miei diritti',
        a: 'Non abbiamo dati su di te, quindi non c’è niente da vedere, correggere o cancellare presso di noi: i tuoi dati sono sul tuo dispositivo e li controlli tu. Per quello che riceve uno dei servizi qui sopra vale la sua privacy policy.',
      },
      {
        q: 'Modifiche e contatti',
        a: `Quando l’app inizia a parlare con un nuovo servizio, prima cambia questa pagina, con la sua data. Domande: scrivi a ${a(links.mail, 'getmonktv@gmail.com')}, oppure ${a(links.issues, 'apri una segnalazione su GitHub')} se possono essere pubbliche.`,
      },
    ],
  },
  notFound: { title: 'Pagina non trovata · MonkTV', h1: 'Questa pagina non esiste', back: 'Vai alla pagina principale' },
  footer: {
    content: 'MonkTV non include alcun contenuto. Usalo solo con fonti che hai il diritto di guardare.',
    licence: `Codice sotto la ${a(links.licence, 'MPL-2.0')}; il nome e il logo di MonkTV no (${a(links.trademarks, 'marchi')}).`,
    tmdb: 'Questo prodotto usa le API di TMDB ma non è approvato né certificato da TMDB.',
    films: `I film nelle schermate sono gli open movie di Blender Studio, sotto CC BY (${a(links.credits, 'crediti')}).`,
    site: `Questo sito non usa cookie né statistiche. È ospitato su GitHub Pages; il suo ${a(links.site, 'codice')} è su GitHub. Carattere: ${a(links.allo, 'Allo')}.`,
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
