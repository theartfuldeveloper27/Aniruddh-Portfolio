/* Verified project data — facts from Aniruddh's resume & brief.
   Live-link status checked December 2026. Artwork is original illustration. */
(function () {
  var S = 'stroke="#d7d7dc" fill="none" stroke-width="2"';
  var R = 'stroke="#e50925" fill="none" stroke-width="2.5"';
  var T = 'fill="#f6f6f7" font-family="Syne,sans-serif" font-weight="800"';
  var M = 'fill="#a9a9b2" font-family="JetBrains Mono,monospace" font-size="13" letter-spacing="3"';

  var ART = {
    fable:
      '<svg viewBox="0 0 520 300" role="img" aria-label="Illustration of a local AI chat window with connected nodes">' +
      '<circle cx="260" cy="142" r="112" ' + R + ' opacity=".45"/><circle cx="260" cy="142" r="88" ' + S + ' opacity=".3" stroke-dasharray="4 7"/>' +
      '<rect x="150" y="52" width="220" height="180" rx="14" fill="#0a0a0b" stroke="#d7d7dc" stroke-width="2.5"/>' +
      '<path d="M150 88h220" ' + S + ' opacity=".4"/><circle cx="174" cy="70" r="6" fill="#e50925"/><circle cx="198" cy="70" r="6" fill="#d7d7dc"/><circle cx="222" cy="70" r="6" fill="#55555e"/>' +
      '<rect x="172" y="106" width="128" height="26" rx="13" fill="#17171a" stroke="#3a3a40" stroke-width="1.5"/>' +
      '<rect x="220" y="146" width="128" height="26" rx="13" fill="#750014" stroke="#e50925" stroke-width="1.5"/>' +
      '<g fill="#f6f6f7"><circle cx="196" cy="119" r="3.5"/><circle cx="214" cy="119" r="3.5"/><circle cx="232" cy="119" r="3.5"/></g>' +
      '<path d="M244 159h80" stroke="#f6f6f7" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
      '<rect x="172" y="190" width="176" height="24" rx="12" fill="none" stroke="#d7d7dc" stroke-width="1.5" opacity=".7"/>' +
      '<circle cx="330" cy="202" r="7" fill="#e50925"/><path d="M327 202h6M331 198l4 4-4 4" stroke="#f6f6f7" stroke-width="1.8" fill="none"/>' +
      '<g ' + R + ' opacity=".8"><path d="M150 92L104 64M370 92l46-28M150 200l-46 26M370 200l46 26"/></g>' +
      '<g fill="#e50925"><circle cx="100" cy="62" r="6"/><circle cx="420" cy="62" r="6"/><circle cx="100" cy="228" r="6"/><circle cx="420" cy="228" r="6"/></g>' +
      '<text x="260" y="282" text-anchor="middle" ' + M + '>LOCAL AI · OFFLINE · OPEN SOURCE</text></svg>',
    veltroncel:
      '<svg viewBox="0 0 520 300" role="img" aria-label="Illustration of a premium smartphone">' +
      '<circle cx="260" cy="150" r="118" ' + R + ' opacity=".55"/><circle cx="260" cy="150" r="92" ' + S + ' opacity=".3" stroke-dasharray="4 7"/>' +
      '<rect x="212" y="42" width="96" height="216" rx="20" fill="#101012" stroke="#d7d7dc" stroke-width="2.5"/>' +
      '<rect x="224" y="66" width="72" height="150" rx="6" fill="#750014" opacity=".65"/>' +
      '<circle cx="260" cy="236" r="7" ' + R + '/><rect x="242" y="52" width="36" height="5" rx="2.5" fill="#d7d7dc"/>' +
      '<path d="M150 92l34 34M370 92l-34 34M150 214l34-34M370 214l-34-34" ' + R + ' opacity=".7"/>' +
      '<text x="260" y="292" text-anchor="middle" ' + M + '>INSPECTED · PRE-OWNED · PREMIUM</text></svg>',
    finsab:
      '<svg viewBox="0 0 520 300" role="img" aria-label="Illustration of finance charts">' +
      '<circle cx="168" cy="148" r="86" stroke="#2a2a2f" fill="none" stroke-width="30"/>' +
      '<circle cx="168" cy="148" r="86" stroke="#e50925" fill="none" stroke-width="30" stroke-dasharray="330 541" transform="rotate(-90 168 148)"/>' +
      '<circle cx="168" cy="148" r="86" stroke="#d7d7dc" fill="none" stroke-width="30" stroke-dasharray="110 541" stroke-dashoffset="-345" transform="rotate(-90 168 148)"/>' +
      '<text x="168" y="158" text-anchor="middle" ' + T + ' font-size="30">₹</text>' +
      '<g fill="#3a3a40"><rect x="310" y="190" width="26" height="58"/><rect x="350" y="160" width="26" height="88"/><rect x="390" y="120" width="26" height="128"/><rect x="430" y="86" width="26" height="162" fill="#e50925"/></g>' +
      '<path d="M300 252h176" ' + S + ' opacity=".5"/><path d="M310 176l53-34 40-26 53-42" ' + R + '/>' +
      '<text x="260" y="292" text-anchor="middle" ' + M + '>WALLETS · BUDGETS · ANALYTICS</text></svg>',
    nox:
      '<svg viewBox="0 0 520 300" role="img" aria-label="Illustration of a code terminal">' +
      '<rect x="86" y="46" width="348" height="208" rx="10" fill="#0a0a0b" stroke="#d7d7dc" stroke-width="2"/>' +
      '<path d="M86 84h348" ' + S + ' opacity=".4"/><circle cx="110" cy="65" r="6" fill="#e50925"/><circle cx="134" cy="65" r="6" fill="#d7d7dc"/><circle cx="158" cy="65" r="6" fill="#55555e"/>' +
      '<text x="116" y="150" ' + T + ' font-size="46">&lt;/&gt;</text>' +
      '<g font-family="JetBrains Mono,monospace" font-size="15"><text x="116" y="196" fill="#a9a9b2">$ nox build --web --apps</text>' +
      '<text x="116" y="226" fill="#e50925">✓ deployed</text></g>' +
      '<text x="260" y="290" text-anchor="middle" ' + M + '>WEB · E-COMMERCE · UI/UX</text></svg>',
    atsbv:
      '<svg viewBox="0 0 520 300" role="img" aria-label="Illustration of a school building">' +
      '<path d="M260 38l168 66H92z" fill="#17171a" stroke="#d7d7dc" stroke-width="2.5"/>' +
      '<circle cx="260" cy="82" r="15" ' + R + '/><path d="M260 72v10l8 6" ' + R + '/>' +
      '<g fill="#101012" stroke="#d7d7dc" stroke-width="2"><rect x="122" y="128" width="30" height="104"/><rect x="188" y="128" width="30" height="104"/><rect x="302" y="128" width="30" height="104"/><rect x="368" y="128" width="30" height="104"/></g>' +
      '<rect x="238" y="160" width="44" height="72" fill="#750014" stroke="#e50925" stroke-width="2"/>' +
      '<path d="M82 246h356M66 264h388" ' + S + '/>' +
      '<text x="260" y="294" text-anchor="middle" ' + M + '>NOTICES · FACULTY · GALLERY</text></svg>',
    voice:
      '<svg viewBox="0 0 520 300" role="img" aria-label="Illustration of a voice waveform">' +
      '<circle cx="260" cy="140" r="104" ' + R + ' opacity=".5"/><circle cx="260" cy="140" r="76" ' + S + ' opacity=".35" stroke-dasharray="4 7"/>' +
      '<rect x="240" y="76" width="40" height="84" rx="20" fill="#101012" stroke="#f6f6f7" stroke-width="2.5"/>' +
      '<path d="M216 128a44 44 0 0 0 88 0M260 176v30M228 212h64" ' + R + '/>' +
      '<g fill="#e50925"><rect x="96" y="126" width="7" height="30" rx="3"/><rect x="116" y="110" width="7" height="62" rx="3"/><rect x="136" y="122" width="7" height="38" rx="3" fill="#d7d7dc"/></g>' +
      '<g fill="#e50925"><rect x="378" y="122" width="7" height="38" rx="3" fill="#d7d7dc"/><rect x="398" y="110" width="7" height="62" rx="3"/><rect x="418" y="126" width="7" height="30" rx="3"/></g>' +
      '<text x="260" y="282" text-anchor="middle" ' + M + '>SPEECH-TO-TEXT · OS AUTOMATION</text></svg>'
  };

  window.PROJECTS = [
    {
      id: 'nox', name: 'NOX DEVELOPERS', kind: 'Personal project · developer services site',
      status: 'Live', statusClass: '', url: 'https://noxdevelopers.vercel.app',
      tags: ['HTML5', 'CSS3', 'Git'],
      summary: 'A personal developer-platform website presenting web development services, built with responsive HTML5/CSS3 frontend pages.',
      purpose: 'Present development services and project enquiry options in one place.',
      role: 'Built the frontend pages and structure, managed with Git/GitHub.',
      features: ['Responsive service and pricing pages (as shown on the live site)', 'Multi-section routing in hand-written HTML5/CSS3', 'Contact options including WhatsApp (as shown on the live site)'],
      note: 'No client work, users or revenue are claimed for this project.'
    },
    {
      id: 'finsab', name: 'FinSab', kind: 'Personal project · money-tracking app', featured: true,
      status: 'Live site · Android APK v1.0', statusClass: '', url: 'https://finsab.netlify.app',
      tags: ['Android App', 'Project Website', 'Personal Finance'],
      summary: 'A personal money-tracking project: an Android app offered as a direct APK download (version 1.0, outside app stores) with a project website describing its features.',
      purpose: 'Explore building a complete consumer-style product — app, landing page and download flow — around everyday expense tracking.',
      role: 'Built the app project and its website; the site presents the app’s screens and feature descriptions.',
      features: ['Described on the project site: expense/income entries with categories', 'Described on the project site: budgets, multiple wallets, charts (donut and daily bars)', 'Described on the project site: offline use with sync when online, CSV export, light/dark themes', 'Listed on the project site as coming soon: AI insights'],
      note: 'Feature descriptions above are taken from the FinSab project website and resume. The Android app itself was not installed or independently tested for this portfolio, so these are presented as described features, not verified production functionality.'
    },
    {
      id: 'veltroncel', name: 'VELTRONCEL', kind: 'Personal project · pre-owned smartphone business site', featured: true,
      status: 'Live · ongoing', statusClass: '', url: 'https://veltroncel.netlify.app',
      tags: ['Web Platform', 'Responsive UI', 'Netlify'],
      summary: 'An ongoing personal project: a website for a pre-owned smartphone business, built with a modular, responsive frontend and hosted on Netlify.',
      purpose: 'Present a pre-owned smartphone business online with a clean, premium-looking storefront page.',
      role: 'Designing and developing the site myself as an ongoing personal project.',
      features: ['Responsive multi-section business website', 'Modular frontend structure', 'Hosted and deployed on Netlify'],
      note: 'Business details shown on the live site (such as phone sourcing or delivery) are the site’s own content and were not independently verified for this portfolio.'
    },
    {
      id: 'atsbv', name: 'ATSBV', kind: 'School portal website',
      status: 'Live', statusClass: '', url: 'https://atsbv.vercel.app',
      tags: ['HTML5', 'CSS3', 'Git'],
      summary: 'A school portal website (Acharya Tulsi Sarvodaya Bal Vidyalaya) with public information sections, built with responsive HTML5/CSS3.',
      purpose: 'Give the school a structured public website for notices and information.',
      role: 'Built responsive frontend interfaces and page structure, managed with Git/GitHub.',
      features: ['Notices, faculty, achievements and gallery sections (as shown on the live site)', 'Login pages linked from the site (as shown on the live site)', 'Responsive multi-section layouts'],
      note: 'The exact working arrangement with the school is not stated on the resume, so no client relationship is claimed here.'
    },
    {
      id: 'fable', name: 'Fable 5.2 — Free Community Edition', kind: 'Open-source project · free local AI chat', featured: true,
      status: 'Free on GitHub', statusClass: '', url: 'https://github.com/theartfuldeveloper27/fable-5-2-free',
      urlLabel: 'GitHub / Download free ↗',
      tags: ['Open Source', 'Local AI', 'Ollama', 'Offline'],
      summary: 'A free, open-source AI chat that runs locally on your own computer via Ollama — no account and no cloud needed once set up. It comes with a Hindi + English guide, 8 chat modes and a Deep Think mode. An unofficial community project, not affiliated with Anthropic.',
      purpose: 'Make a capable AI chat free for everyone — private and offline on the user’s own machine, with a guide in Hindi and English so anyone can set it up.',
      role: 'Designed, built and published it as a free open-source project under The Artful Developers.',
      features: ['Runs locally via Ollama — chats stay on your computer and work offline after setup', '8 chat modes, including a Deep Think mode for harder questions', 'Step-by-step setup guide in Hindi and English', 'Free and open source on GitHub — download and run it yourself'],
      note: 'Fable 5.2 is an unofficial community project and is not affiliated with Anthropic or its Claude models. The AI model itself is downloaded separately through Ollama; it is not bundled in the download.'
    },
    {
      id: 'voice', name: 'Desktop Personal Voice Assistant', kind: 'Personal project · Python automation',
      status: 'Built · personal project', statusClass: 'built', url: '',
      tags: ['Python', 'Speech-to-Text', 'OS Automation'],
      summary: 'A personal Python project: a voice-controlled desktop assistant using speech-to-text libraries to run operating-system commands and everyday tasks by voice.',
      purpose: 'Learn how speech recognition can drive desktop automation and reduce repetitive manual steps.',
      role: 'Designed and built it as a personal learning project.',
      features: ['Voice input through speech-to-text libraries', 'Runs desktop/OS commands from spoken input', 'Built to automate repetitive daily workflows'],
      note: 'Personal project — no public download or repository link is available, so none is shown.'
    }
  ];
  window.PROJECT_ART = ART;
})();
