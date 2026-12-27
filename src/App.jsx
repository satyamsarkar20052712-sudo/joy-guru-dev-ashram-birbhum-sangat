import { useState, useEffect, useRef } from "react";
import "./App.css";

/* Asol photo dite chaile public/images/ e rekhe path likho. Khali thakle royal SVG art dekhabe. */
const IMAGES = {
  hero1: "", hero2: "", hero3: "", hero4: "", hero5: "", hero6: "", hero7: "",
   mathura: "https://jaygurudev.pages.dev/wp-content/uploads/elementor/thumbs/DSC09104-penfz4vnljv0of3ht7mudu42sckeiew6poc2rzxrig.jpg", ujjain: "https://divybhumi.com/wp-content/uploads/2026/02/Untitled-design-21-1.jpg", khitowra: "https://i.ytimg.com/vi/q-IiRpMjLAA/maxresdefault.jpg",
};

/* ---- DATA ---- */
const ASHRAMS = [
  {
    id: "mathura",
    name: "Mathura Ashram",
    tag: "Braj Bhumi · Mukhya Kendra",
    hue: 275,
    mapQuery: "27.4758, 77.6572",
    address: "Naam Yog Sadhna Mandir, Madhavpuri, NH-19 (Delhi-Agra Highway), Mathura, Uttar Pradesh 281001",
    station: "Mathura Junction (approx. 3.5 km)",
    phone: "Shighroi deowa hobe",
    text: "Shri Krishna-r pobitro bhumi Braj-e sthito ei mukhya ashram sadhok o bhakto-der satsang, seva, bhandara ebong dhyan-er sarbobrihot kendro.",
    facts: [
      ["Sthan", "Madhavpuri, NH-19, Mathura, Uttar Pradesh"],
      ["Pradhan Akorshon", "Naam Yog Sadhna Mandir o Satsang Hall"],
      ["Aarti", "Bhor 5:00 · Sondhya 7:00"],
      ["Bhandara", "Protidin 24 ghonta binamulye prasad"],
    ],
  },
  {
    id: "ujjain",
    name: "Ujjain Ashram",
    tag: "Mahakal Nagri",
    hue: 330,
    mapQuery: "23.2100, 75.8600",
    address: "Baba Jai Gurudev Ashram, Opposite Pingleshwar Railway Station, Maksi Road, Ujjain, Madhya Pradesh 456661",
    station: "Pingleshwar Railway Station (Opposite) · Ujjain Junction (approx. 10 km)",
    phone: "Shighroi deowa hobe",
    text: "Shipra nodir teere, Mahakal-er nogore ei ashram Simhastha mela-y lokkho bhakto-der ashroy, satsang o nishkam seva dey.",
    facts: [
      ["Sthan", "Maksi Road, Pingleshwar, Ujjain, Madhya Pradesh"],
      ["Pradhan Akorshon", "Dhyan Kendro, Goshala o Mohabhandara"],
      ["Aarti", "Bhor 5:30 · Sondhya 7:15"],
      ["Bisesh Utsab", "Maha Shivratri o Simhastha Satsang"],
    ],
  },
  {
    id: "khitowra",
    name: "Khitowra Ashram",
    tag: "Shanti Dham · Janmabhumi",
    hue: 35,
    mapQuery: "26.6900, 79.2600",
    address: "Gram Khitora (Neel Ki Kothi), Tehsil Bharthana, Zila Etawah, Uttar Pradesh 206242",
    station: "Bharthana Railway Station (approx. 8 km)",
    phone: "Shighroi deowa hobe",
    text: "Shanto prakritik poribeshe ei pobitro ashram dhyan, sadhona, gau-seva o gramin unnoyon-er ek adorsho ashroy.",
    facts: [
      ["Sthan", "Khitora, Bharthana, Etawah, Uttar Pradesh"],
      ["Pradhan Akorshon", "Janmabhumi Mandir, Sadhona Kutir o Goshala"],
      ["Aarti", "Bhor 5:00 · Sondhya 7:00"],
      ["Poribesh", "Shanto gramin o sabuj udyan"],
    ],
  },
  {
  name: "Sainthia Ashram",
  id: "sainthia",
tag: "Birbhum Sangat · Sainthia",
hue: 20,
address: "Kalora, Sainthia, Birbhum, West Bengal 731234",
station: "Sainthia Railway Station",
phone: "Shighroi deowa hobe",
text: "Birbhum Sangat er kendra. Satsang, aarti o bhakto somagom er jonno ei ashram e jogajog korun.",
  title: "Baba Jai Guru Dev Ashram",
  mapQuery: "Baba Jai Guru Dev Ashram Kalora Sainthia",
  facts: [
    ["Sthan", "Kalora, Sainthia, Birbhum"],
["Pradhan Akorshon", "Baba Jai Guru Dev Ashram"],
["Aarti", "Somoy shighroi janano hobe"],
["Poribesh", "Gramin poribesh"],
  ],
},
];

const NEWS = [
  ["18 Dec 2026", "Notun Satsang Bhaban-er Udghatan", "Mathura ashrame hajar bhakto-r upostithite notun satsang bhaban-er udghatan hoyeche. Ekhane ekshonge 10,000 bhakto bose satsang shunte parben."],
  ["10 Dec 2026", "Mohasamuhik Bhandara", "Ujjain ashrame ei saptahe hajar hajar bhakto-r jonno satvik prasad bitoron o nishkam seva ayojito hoyeche."],
  ["02 Dec 2026", "Gau Seva Prokolpo Somprosaron", "Khitowra goshala-y notun shed, shuddho jol o chikitsa byabostha soho gau seva prokolpo shuru hoyeche."],
  ["25 Nov 2026", "Free Chokshu o Swasthya Shibir", "Teen ashrame ekshonge binamulye chokshu poriksha, choshma bitoron o swasthya poramorsho shibir somponno."],
  ["14 Nov 2026", "Shishu Sanskar o Shiksha Shibir", "Gramin shishu-der jonno binamulye boi-khata bitoron o noitik shiksha kormoshala ayojito hoyeche."],
  ["01 Nov 2026", "Nasha Mukti Sochetonota Jatra", "Shakahari jibon o nasha mukti-r barta niye 50-ti grame bhakto-der podojatra somponno hoyeche."],
];

const EVENTS = [
  ["15", "JAN", "Makar Sankranti Mela", "Mathura Ashram", "Bhor 5:00 theke"],
  ["26", "JAN", "Basant Panchami Utsav", "Ujjain Ashram", "Sokal 8:00 theke"],
  ["08", "MAR", "Maha Shivratri Jagran", "Ujjain Ashram", "Sondhya 6:00 theke"],
  ["25", "MAR", "Holi Satsang Sammelon", "Khitowra Ashram", "Sokal 9:00 theke"],
  ["13", "JUL", "Guru Purnima Mahotsav", "Mathura Ashram", "3-din byapi utsab"],
  ["19", "OCT", "Sharad Purnima Bhajan Sandhya", "Mathura Ashram", "Sondhya 7:00 theke"],
];

const PRAYERS = [
  ["Mangala Aarti", "4:30 AM", "Brahma muhurte jagaran o prathomik prarthana."],
  ["Prabhat Aarti", "5:00 AM", "Bhorer nirmal bayute naam-smoron o aarti diye din shuru."],
  ["Naam Dhyan", "8:00 AM", "Samuhik dhyan, sumiran o dhyan-sadhona."],
  ["Madhyahna Bhog", "12:00 PM", "Thakur-er bhog nibedon o sarbojonin prasad bitoron."],
  ["Sandhya Aarti", "7:00 PM", "Ghonta, shankho o bhojon-e mukhorito sondhya aarti."],
  ["Shayan Aarti", "9:00 PM", "Diner sheshe shanti-path o shayan aarti."],
];

const TEACHINGS = [
  ["🪷", "Naam Simran", "Protidin naam smoron-e mon shanto, sthir o nirbhoy hoy."],
  ["🤝", "Nishkam Seva", "Phol-er asha charha manush o jiber seva-i asol puja."],
  ["🌿", "Satvik Jibon", "Shuddho shakahari ahar, satya kotha o pabitra achoron."],
  ["🕉️", "Satsang", "Sadhu-sanga-i jiboner andhokar dur kore alo dekhay."],
  ["🔥", "Nasha Mukti", "Sob dhoroner nesha tyag kore sustho o notun jibon shuru."],
  ["🙏", "Guru Bhakti", "Guru-r proti aposhhin bishwas o shrodha-i sadhona-r bhitti."],
  ["🕊️", "Ahimsa o Doya", "Sokol pranir proti doya, khoma o bhalobasha rakha."],
  ["📖", "Swadhyay", "Protidin adhyatmik grantho path o atmo-chintan."],
  ["🌞", "Sadhachar", "Paribarik shanti o somaje adorsho nagorik hoye otha."],
];

const GALLERY = [
  ["Mathura Mukhya Mandir", 275],
  ["Ujjain Shipra Ghat", 330],
  ["Khitowra Shanti Kutir", 35],
  ["Sandhya Aarti Dipmala", 20],
  ["Mohasatsang Sabha", 290],
  ["Binamulye Bhandara Seva", 45],
  ["Goshala o Gau Seva", 135],
  ["Guru Purnima Aloksojja", 310],
  ["Dhyan o Sadhona Udyan", 195],
];

const VISITOR_GUIDES = [
  ["⏰", "Darshan Somoy", "Bhor 4:30 theke Ratri 9:30 porjonto. Ashram-e probesher kono fee nei."],
  ["🏠", "Atithi Nibas (Thakar Byabostha)", "Jatri o poribarer jonno poriskar ghor ache. Boro utsab-er age booking kore asha bhalo."],
  ["🍛", "Bhandara o Prasad", "Protidin shuddho satvik prasad binamulye poribeshon kora hoy."],
  ["👘", "Poshak (Dress Code)", "Shalin o sadharon poshak porun. Mandir-er bhitor juto khule probesh korun."],
  ["🌿", "Ashram-er Niyom", "Porisore shakahari ahar, nasha-mukto achoron o shanto poribesh bojay rakhun."],
  ["📷", "Photography", "Ashram udyane chobi tola jabe, kintu dhyan-kaksho o mukhya mandir-e nishedh."],
];

const MENU = [
  ["home", "Home"],
  ["about", "About", [["about", "About Us"], ["history", "Itihas"], ["volunteer", "Volunteer"]]],
  ["ashrams", "Ashrams", [["ashrams", "All Ashrams"], ...ASHRAMS.map((a) => [a.id, a.name])]],
  ["visitors", "Visitors"],
  ["seva", "Seva", [["seva", "Seva Prokolpo"], ["donate", "Donate"]]],
  ["news", "News"],
  ["events", "Events", [["events", "Ashonno Utsab"], ["festivals", "Utsab Calendar"]]],
  ["prayer", "Prayer"],
  ["knowledge", "Spiritual Knowledge", [["knowledge", "Updesh"], ["books", "Books"], ["videos", "Videos"]]],
  ["gallery", "Gallery"],
  ["faq", "FAQ"],
  ["contact", "Contact"],
];

const GENERIC = {
  history: [
    "Itihas",
    "Amader adhyatmik jatra-r golpo",
    [
      ["🌅", "Shuru-r Din", "Ekti choto satsang o naam-smoron asor theke ei mohan jatra shuru."],
      ["🛕", "Mathura Ashram", "Braj bhumite prothom mukhya ashram o mandir-er sthapona."],
      ["🏞️", "Ujjain Ashram", "Mahakal-er nogore Simhastha upolokkhe notun adhyay."],
      ["🌾", "Khitowra Ashram", "Gramin shiksha, gau-seva o shanti-r notun dishari."],
      ["🕯️", "Utsab-er Porampora", "Bochor bochor Guru Purnima o bhandara-r nirbochinno dhara."],
      ["🌍", "Aajker Poribar", "Desh-bidesher lokkho bhakto-r bishal adhyatmik poribar."],
    ],
  ],
  volunteer: [
    "Volunteer",
    "Nishkam seva-y ongsho nin",
    [
      ["🙌", "Bhandara Seva", "Prasad toiri, poribeshon o jol bitoron-e sahajyo."],
      ["🧹", "Ashram Porichchonnota", "Mandir o udyan poriskar-porichchonno rakha."],
      ["🚑", "Swasthya Shibir Seva", "Binamulye chikitsa shibir-e rogi-der sahajyo."],
      ["📖", "Shiksha o Sanskar", "Shishu-der porano o adhyatmik golpo shonano."],
      ["🐄", "Goshala Seva", "Gau-matar chara, jol o jotno neya."],
      ["📢", "Utsab Byabosthapona", "Boro mela o satsang-e shringkhola rokkha."],
    ],
  ],
  seva: [
    "Seva Prokolpo",
    "Manob o jib-er nishkam seva",
    [
      ["🐄", "Gau Seva", "Goshala-y oshohay gorur ashroy, khabar o chikitsa."],
      ["🍛", "Annadan Bhandara", "Protidin hajar hajar manush-er jonno gorom satvik prasad."],
      ["🩺", "Swasthya Shibir", "Mase mase binamulye chokshu o sadharon swasthya poriksha."],
      ["📚", "Shiksha Sahayota", "Medhabi o doridro shishu-der britti, boi o poshak dan."],
      ["🌳", "Briksho Ropon", "Protyek utsabe poribesh rokkhay hajar hajar chhara ropon."],
      ["💧", "Shuddho Jol Seva", "Gram, biddhyalay o rasta-y paniyo jol-er byabostha."],
    ],
  ],
  donate: [
    "Donate",
    "Pobitro seva-y apnar obodan",
    [
      ["🍲", "Annadan", "Ekdin ba ek thala prasad bitoron-er jonno dan."],
      ["🐄", "Gau Dan Seva", "Goshala-r khoroch o gau-khadya sangrahe sahajyo."],
      ["🛕", "Mandir o Ashram Nirman", "Atithi nibas o satsang hall nirman-e sahajyo."],
      ["🎓", "Shiksha Dan", "Ekjon shishu-r bochor-er porashona-r dayitto."],
      ["🩺", "Chikitsa Sahayota", "Binamulye oushodh o chokshu operation-e obodan."],
      ["🪔", "Utsab o Aarti Seva", "Guru Purnima o mela ayojon-e sahajyo."],
    ],
  ],
  festivals: [
    "Utsab Calendar",
    "Bochor-er pramukh utsab o mela",
    [
      ["🪁", "Makar Sankranti", "15 January · Punya snan o bhandara"],
      ["🌼", "Basant Panchami", "26 January · Bisesh satsang o prarthana"],
      ["🔱", "Maha Shivratri", "08 March · Ratribyapi bhajan o jagran"],
      ["🎨", "Holi Satsang", "March · Phul-er holi o milon utsab"],
      ["🌕", "Guru Purnima", "13 July · Sarbobrihot guru-bandana mahotsav"],
      ["🪔", "Dipabali o Annakut", "Oct / Nov · Lokkho dip prozzolon o bhog"],
    ],
  ],
  books: [
    "Books",
    "Adhyatmik grantho o pustika",
    [
      ["📘", "Updesh Sangraha", "Guru-r amol bani o jibon-dorshon-er sangkolon."],
      ["📗", "Naam Mahima", "Naam smoron o dhyan-er sahoj poddhoti."],
      ["📙", "Seva Dharma", "Nishkam seva-r adorsho o manob-jiboner uddeshya."],
      ["📕", "Bhajan Mala", "Prabhat o sondhya aarti-r 108-ti bhajan."],
      ["📒", "Satvik Ahar o Swasthya", "Shakahari jibon-er boigganik o adhyatmik dik."],
      ["📔", "Shishu Sanskar", "Chotoder jonno noitik golpo o shiksha."],
    ],
  ],
  videos: [
    "Videos",
    "Satsang, bhajan o pravachan",
    [
      ["🎬", "Satsang Live", "Protidin sokal o sondhyar direct satsang."],
      ["🎥", "Mohotsav Jhalak", "Guru Purnima o Simhastha utsab-er sera muhurto."],
      ["🎙️", "Amrit Pravachan", "Jibon-mukhi adhyatmik alochona o proshnottor."],
      ["🎶", "Bhajan Sandhya", "Mon-chhuye jawa bhajan o kirtan-er ayojon."],
      ["🛕", "Ashram Parikrama", "Sainthia, Mathura, Ujjain o Khitowra ashram-er video darsan."],
      ["🧘", "Dhyan Shiksha", "Notun sadhok-der jonno dhyan-er prathomik path."],
    ],
  ],
  faq: [
    "FAQ",
    "Sadharon proshno o uttor",
    [
      ["❓", "Ashram-e kibhabe jabo?", "Visitors page ba Map section-e sob ashram-er thikana o nearest railway station dewa ache."],
      ["❓", "Bhandara-y ongsho nite kono taka lage?", "Na, bhandara sompurno binamulye. Jekono bhakto o jatri prasad grohon korte paren."],
      ["❓", "Ashram-e thakar byabostha ache ki?", "Hya, Atithi Nibas-e thakar byabostha ache. Visitors page theke agei inquiry pathate paren."],
      ["❓", "Kibhabe volunteer hisebe jukto hobo?", "Volunteer page dekhe Contact form-e message pathan ba sorasori ashram office-e jogajog korun."],
      ["❓", "Ashram-er niyom-kanun ki?", "Ashram porisore shakahari khabar, nasha-mukto achoron o shanto poribesh bojay rakha badhyotamulok."],
      ["❓", "Online-e ki satsang shona jay?", "Hya, amader YouTube channel o Videos page-e protidin-er satsang o bhajan pawa jay."],
    ],
  ],
};

/* ---- Royal SVG art (photo na thakle) ---- */
function Art({ k, hue = 275 }) {
  if (IMAGES[k]) return <img className="art" src={IMAGES[k]} alt={k} loading="lazy" />;
  const id = k.replace(/\W/g, "");
  return (
    <svg className="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label={k}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 65% 16%)`} />
          <stop offset="1" stopColor={`hsl(${hue} 55% 38%)`} />
        </linearGradient>
        <radialGradient id={`s${id}`}>
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="1" stopColor="#d4a017" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#g${id})`} />
      <g className="rays">
        {[...Array(16)].map((_, i) => (
          <line
            key={i}
            x1="200"
            y1="115"
            x2={200 + 260 * Math.cos((i * Math.PI) / 8)}
            y2={115 + 260 * Math.sin((i * Math.PI) / 8)}
            stroke="#f4d77a"
            strokeOpacity=".13"
            strokeWidth="4"
          />
        ))}
      </g>
      <circle className="glow" cx="200" cy="115" r="105" fill={`url(#s${id})`} />
      {[...Array(14)].map((_, i) => (
        <circle
          key={i}
          className="star"
          style={{ animationDelay: `${i * 0.3}s` }}
          cx={(i * 97) % 400}
          cy={(i * 41) % 110}
          r="1.6"
          fill="#fff"
        />
      ))}
      <g fill="#14072a" stroke="#d4a017" strokeWidth="1.5">
        <rect x="55" y="185" width="60" height="50" />
        <path d="M60 185 Q85 135 110 185Z" />
        <path d="M85 135 V122" />
        <rect x="285" y="185" width="60" height="50" />
        <path d="M290 185 Q315 135 340 185Z" />
        <path d="M315 135 V122" />
        <rect x="135" y="150" width="130" height="85" />
        <path d="M143 150 Q200 55 257 150Z" />
        <path d="M190 78 Q200 48 210 78Z" />
        <path d="M200 48 V32" />
        <path d="M200 32 l8 6 h-16z" fill="#d4a017" />
        <path d="M182 235 V188 Q200 162 218 188 V235Z" fill="#d4a017" />
      </g>
      <rect y="233" width="400" height="27" fill="#0e0419" />
      <path d="M0 233 Q100 222 200 233 T400 233" fill="none" stroke="#d4a017" strokeWidth="2" />
    </svg>
  );
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          o.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${on ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Counter({ to, suffix = "" }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let v = 0;
    const step = Math.ceil(to / 60);
    const t = setInterval(() => {
      v += step;
      if (v >= to) {
        v = to;
        clearInterval(t);
      }
      setN(v);
    }, 25);
    return () => clearInterval(t);
  }, [to]);
  return (
    <>
      {n.toLocaleString()}
      {suffix}
    </>
  );
}

const Title = ({ children, sub }) => (
  <div className="sec-title">
    <span className="orn">❖ ✦ ❖</span>
    <h2>{children}</h2>
    {sub && <p>{sub}</p>}
    <span className="line" />
  </div>
);

/* ---- Double slider ---- */
function HeroSlider({ go }) {
  const slides = [
    ["hero1", "Jai Gurudev", "Naam · Seva · Satsang-er pobitro alo", 275, "about"],
    ["hero2", "Sainthia · Mathura · Ujjain · Khitowra", "Char pobitro ashram, ek-i adhyatmik poribar", 330, "ashrams"],
    ["hero3", "Mohotsav o Bhandara", "Protyek utsabe bhaktidhara-r mohamilon", 25, "events"],
    ["hero4", "Naam Simran", "Mon-er shanti, atma-r alo", 200, "knowledge"],
    ["hero5", "Gau Seva o Goshala", "Nishkam seva-i asol puja", 120, "seva"],
    ["hero6", "Sandhya Aarti", "Dipmala-y alokito pobitro sondhya", 15, "prayer"],
    ["hero7", "Guru Purnima Mahotsav", "Guru-charone koti koti pronam", 300, "festivals"],
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [slides.length]);
  return (
    <section className="hero">
      {slides.map(([k, t, s, h, p], n) => (
        <div key={k} className={`slide ${n === i ? "on" : ""}`}>
          <Art k={k} hue={h} />
          <div className="hero-txt">
            <h1 className="shimmer">{t}</h1>
            <p>{s}</p>
        <p>Joy Guru Dev Ashram Birbhum Sangat er official website. Satsang, utsab, ashram er khobor, chobi, thikana o jogajog er tottho ekhane paben. Sokol bhakto o dorshonarthi-der sador amontron, asun satsang o seva-r madhyome Guru-charone nijeke samarpan kori. Sainthia, Nabagram, Birbhum.</p>
        <button className="btn" onClick={() => go(p)}>
              Discover More
            </button>
          </div>
        </div>
      ))}
      <button className="arr l" onClick={() => setI((i + slides.length - 1) % slides.length)}>‹</button>
      <button className="arr r" onClick={() => setI((i + 1) % slides.length)}>›</button>
      <div className="dots">
        {slides.map((_, n) => (
          <i key={n} className={n === i ? "on" : ""} onClick={() => setI(n)} />
        ))}
      </div>
    </section>
  );
}

function FeatureSlider({ go }) {
  const ref = useRef(null);
  const items = [
    ...ASHRAMS.map((a) => ({ k: a.id, h: a.hue, t: a.name, d: a.tag, p: a.id })),
    ...EVENTS.map((e, n) => ({ k: "ev" + n, h: 40 + n * 45, t: e[2], d: `${e[0]} ${e[1]} · ${e[3]}`, p: "events" })),
    ...NEWS.slice(0, 4).map((n, i) => ({ k: "nw" + i, h: 200 + i * 30, t: n[1], d: n[0], p: "news" })),
    ...GALLERY.slice(0, 4).map(([t, h], i) => ({ k: "fg" + i, h, t, d: "Gallery", p: "gallery" })),
  ];
  const move = (d) => {
    if (ref.current) ref.current.scrollBy({ left: d * 320, behavior: "smooth" });
  };
  return (
    <section className="feat">
      <Title sub="Ashram, utsab o songbad ek nojore">Featured</Title>
      <button className="arr l" onClick={() => move(-1)}>‹</button>
      <div className="track" ref={ref}>
        {items.map((x) => (
          <article key={x.k} className="fcard" onClick={() => go(x.p)}>
            <Art k={x.k} hue={x.h} />
            <div>
              <h4>{x.t}</h4>
              <span>{x.d}</span>
            </div>
          </article>
        ))}
      </div>
      <button className="arr r" onClick={() => move(1)}>›</button>
    </section>
  );
}

/* ---- Map, schedule, facilities, testimonials ---- */
const SCHEDULE = [
  ["4:30 AM", "Mangala Aarti o Jagaran"],
  ["5:00 AM", "Prabhat Aarti o Prarthana"],
  ["6:30 AM", "Yoga o Pranayam"],
  ["8:00 AM", "Naam Simran o Dhyan"],
  ["12:00 PM", "Madhyahna Bhog o Prasad Bitoron"],
  ["4:00 PM", "Satsang o Amrit Pravachan"],
  ["7:00 PM", "Sandhya Aarti o Bhajan"],
  ["9:00 PM", "Shayan Aarti o Shanti Path"],
];

const FACILITIES = [
  ["🏠", "Atithi Nibas", "Bhakto o jatri-der thakar poriskar o sundor byabostha."],
  ["🍛", "Binamulye Bhandara", "Protidin shuddho satvik gorom prasad bitoron."],
  ["📚", "Pustakalay", "Adhyatmik grantho, boi o potrika-r bishal sangraha."],
  ["🩺", "Dispensary", "Prathomik chikitsa, oushodh o swasthya poramorsho."],
  ["🐄", "Goshala", "Gau seva, chikitsa o jotno-er pobitro kendro."],
  ["🧘", "Dhyan Kutir", "Shanto o niribili poribeshe dhyan o sadhona."],
];

const QUOTES = [
  ["Ramesh Sharma, Mathura", "Ashrame eshe mon-e ojana shanti peyechhi. Bhandara-r seva-r anondo alada."],
  ["Sunita Devi, Ujjain", "Protidin-er aarti o satsang amar jibon-er ovyas hoye gechhe."],
  ["Anirban Das, Khitowra", "Shishu-ra ekhane sanskar, shringkhola o shanti tintei shikhechhe."],
  ["Meera Gupta, Agra", "Atithi Nibas khub poriskar, ar ekhankar manush-er byabohar khub antorik."],
  ["Prakash Verma, Indore", "Nasha mukti shibir-er por amar notun jibon shuru hoyeche."],
  ["Kabita Roy, Kolkata", "Tin ashram-ei gechi—prottek jaygay ek-i bhakti o bhalobasha."],
];

function MapSection({ defaultId = "sainthia" }) {
  const [id, setId] = useState(defaultId);
  const [darkMap, setDarkMap] = useState(true);

  useEffect(() => {
    setId(defaultId);
  }, [defaultId]);

  const cur = ASHRAMS.find((a) => a.id === id) || ASHRAMS[0];
  const q = encodeURIComponent(cur.mapQuery);

  return (
    <section className="wrap">
      <Title sub="Amader ashram-er thikana o jaoar poth">Find Us on Map</Title>

      <div className="maptabs">
        {ASHRAMS.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`btn sm ${a.id === id ? "" : "ghost"}`}
            onClick={() => setId(a.id)}
          >
            📍 {a.name}
          </button>
        ))}
        <button
          type="button"
          className="btn sm ghost"
          onClick={() => setDarkMap((d) => !d)}
          title="Map theme bodlao"
        >
          {darkMap ? "☀️ Light Map" : "🌙 Royal Dark Map"}
        </button>
      </div>

      <div className="mapwrap">
        <div className={`mapbox ${darkMap ? "dark" : ""}`}>
          <iframe
            key={id}
            title={cur.name}
            src={`https://maps.google.com/maps?q=${q}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="card mapinfo">
          <span className="tag">{cur.tag}</span>
          <h3>{cur.name}</h3>
          <p><strong>📍 Thikana:</strong> {cur.address}</p>
          <p><strong>🚆 Nearest Station:</strong> {cur.station}</p>
          <p><strong>🪔 Aarti:</strong> {cur.facts[2][1]}</p>
          <div className="mapactions">
            <a
              className="btn sm"
              href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
              target="_blank"
              rel="noreferrer"
            >
              🧭 Get Directions
            </a>
            <a
              className="btn sm ghost"
              href={`https://www.google.com/maps/search/?api=1&query=${q}`}
              target="_blank"
              rel="noreferrer"
            >
              Google Maps-e kholo →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info() {
  return (
    <section className="wrap">
      <Title sub="Protidin-er karjosuchi">Daily Schedule</Title>
      <div className="timeline">
        {SCHEDULE.map(([t, x], n) => (
          <Reveal key={t} delay={n * 60}>
            <div className="tl">
              <b>{t}</b>
              <span>{x}</span>
            </div>
          </Reveal>
        ))}
      </div>

      <Title sub="Ashram-e ki ki pabeen">Facilities</Title>
      <div className="grid3">
        {FACILITIES.map(([e, t, d], n) => (
          <Reveal key={t} delay={n * 80}>
            <div className="card center">
              <div className="icon">{e}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Title sub="Bhakto-der anubhuti">Testimonials</Title>
      <div className="grid3">
        {QUOTES.map(([w, t], n) => (
          <Reveal key={w} delay={n * 90}>
            <div className="card">
              <p className="quote">“{t}”</p>
              <h3>— {w}</h3>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---- Pages ---- */
function Home({ go }) {
  return (
    <>
      <HeroSlider go={go} />
      <div className="stats">
        {[
          [4, "Pobitro Ashram", ""],
          [50000, "Bhakto Poribar", "+"],
          [365, "Din Seva", ""],
          [120, "Utsab Prottiborsho", "+"],
        ].map(([n, l, s]) => (
          <div key={l}>
            <b><Counter to={n} suffix={s} /></b>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <FeatureSlider go={go} />
      <section className="wrap">
        <Title sub="Guru-r amol bani">Spiritual Knowledge</Title>
        <div className="grid3">
          {TEACHINGS.slice(0, 3).map(([e, t, d], n) => (
            <Reveal key={t} delay={n * 100}>
              <div className="card center">
                <div className="icon">{e}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Title sub="Samprotik songbad">Latest News</Title>
        <div className="grid2">
          {NEWS.slice(0, 2).map(([d, t, x], n) => (
            <Reveal key={t} delay={n * 100}>
              <div className="card">
                <small>{d}</small>
                <h3>{t}</h3>
                <p>{x}</p>
                <a className="more" onClick={() => go("news")}>Sob songbad dekho →</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Info />
      <MapSection defaultId="mathura" />
    </>
  );
}

function Banner({ title, sub }) {
  return (
    <div className="banner">
      <Art k={"b" + title} hue={290} />
      <div className="banner-in">
        <h1 className="shimmer">{title}</h1>
        <p>{sub}</p>
      </div>
    </div>
  );
}

function Ashrams({ sub }) {
  const list = sub ? ASHRAMS.filter((a) => a.id === sub) : ASHRAMS;
  return (
    <>
      <Banner title={sub ? list[0].name : "Our Ashrams"} sub="Sainthia · Mathura · Ujjain · Khitowra" />
      <div className="wrap">
        {list.map((a, n) => (
          <Reveal key={a.id}>
            <div className={`ashram ${n % 2 ? "rev" : ""}`}>
              <div className="frame"><Art k={a.id} hue={a.hue} /></div>
              <div>
                <span className="tag">{a.tag}</span>
                <h2>{a.name}</h2>
                <p>{a.text}</p>
                <table>
                  <tbody>
                    {a.facts.map(([k, v]) => (
                      <tr key={k}>
                        <th>{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <MapSection defaultId={sub || "mathura"} />
    </>
  );
}

function Visitors() {
  const [visit, setVisit] = useState({ name: "", phone: "", ashram: "Mathura Ashram", date: "", people: "2" });
  const [booked, setBooked] = useState(false);

const handleVisit = async (e) => {
  e.preventDefault();
  if (!visit.name.trim() || !visit.phone.trim()) return;
  const res = await fetch("https://formspree.io/f/xyejnrjv", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ type: "Visit Request", ...visit }),
  });
  if (res.ok) {
    setBooked(true);
    setVisit({ name: "", phone: "", ashram: "Mathura Ashram", date: "", people: "2" });
  }
};

  return (
    <>
      <Banner title="Visitors Guide" sub="Atithi o jatri-der jonno sompurno tothyo" />
      <div className="wrap">
        <Title sub="Ashram-e ashar age ja jana dorkar">Visitor Guidelines</Title>
        <div className="grid3">
          {VISITOR_GUIDES.map(([e, t, d], n) => (
            <Reveal key={t} delay={n * 80}>
              <div className="card center">
                <div className="icon">{e}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Title sub="Char ashram-e pouchanor poth">How to Reach</Title>
        <div className="grid2">
          {ASHRAMS.map((a, n) => (
            <Reveal key={a.id} delay={n * 90}>
              <div className="card">
                <span className="tag">{a.tag}</span>
                <h3>{a.name}</h3>
                <p><strong>📍 Thikana:</strong> {a.address}</p>
                <p><strong>🚆 Station:</strong> {a.station}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Title sub="Atithi Nibas ba satsang-e ashar purbo-tothyo">Plan Your Visit</Title>
        <div className="grid2">
          <Reveal>
            <div className="card">
              <h3>Atithi Sahayota Kendra</h3>
              <p>Apni jodi poribar ba dol niye ashram-e ashte chan, tahole pashe dewa form-ti puron korun.</p>
              <p><strong>⏰ Check-in Somoy:</strong> Sokal 8:00 – Ratri 8:00</p>
              <p><strong>🪪 Proyojoniyo Nothi:</strong> Aadhaar / Voter ID card songe rakhun</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <form className="card" onSubmit={handleVisit}>
              <h3>Visit / Stay Inquiry</h3>
              <input
                required
                placeholder="Apnar naam"
                value={visit.name}
                onChange={(e) => setVisit({ ...visit, name: e.target.value })}
              />
              <input
                required
                placeholder="Mobile number"
                value={visit.phone}
                onChange={(e) => setVisit({ ...visit, phone: e.target.value })}
              />
              <select
                value={visit.ashram}
                onChange={(e) => setVisit({ ...visit, ashram: e.target.value })}
              >
                {ASHRAMS.map((a) => (
                  <option key={a.id} value={a.name}>{a.name}</option>
                ))}
              </select>
              <input
                type="date"
                value={visit.date}
                onChange={(e) => setVisit({ ...visit, date: e.target.value })}
              />
              <input
                type="number"
                min="1"
                max="50"
                placeholder="Kotojon asben"
                value={visit.people}
                onChange={(e) => setVisit({ ...visit, people: e.target.value })}
              />
              <button className="btn" type="submit">Request Pathao</button>
              {booked && <p className="okmsg">🙏 Dhonnobad! Apnar visit request joma hoyeche. Shighroi jogajog kora hobe.</p>}
            </form>
          </Reveal>
        </div>
      </div>
      <MapSection defaultId="mathura" />
    </>
  );
}

function Simple({ page }) {
  const [registered, setRegistered] = useState({});
  const [activeNews, setActiveNews] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);

const submitForm = async (e) => {
  e.preventDefault();
  if (!form.name.trim() || !form.msg.trim()) return;
  const res = await fetch("https://formspree.io/f/xyejnrjv", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ name: form.name, email: form.email, message: form.msg, page }),
  });
  if (res.ok) {
    setSent(true);
    setForm({ name: "", email: "", msg: "" });
  }
};

  const g = GENERIC[page];
  const cfg = g
    ? [
        g[0],
        g[1],
        () => (
          <div className="grid3">
            {g[2].map(([e, t, d], n) => (
              <Reveal key={t} delay={n * 80}>
                <div className="card center">
                  <div className="icon">{e}</div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        ),
      ]
    : {
        about: [
          "About Us",
          "Amader porichoy o lokkho",
          () => (
            <div className="grid2">
              <Reveal>
                <div className="card">
                  <h3>Jai Gurudev Parivar</h3>
                  <p>
                    Naam, seva ebong satsang-er madhyome manush-er jibone shanti, shakahari abhyas o sadachar ana-i
                    amader mul uddeshya. Char pobitro ashram — Sainthia, Mathura, Ujjain o Khitowra — theke lokkho bhakto-r sathe
                    amra ei adhyatmik jatra cholachhi.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="card">
                  <h3>Amader Mul Mantro</h3>
                  <p>• Protidin Naam Simran o Dhyan</p>
                  <p>• Nishkam Manob o Gau Seva</p>
                  <p>• Nasha-mukto o Satvik Jibon</p>
                  <p>• Sobar proti Bhalobasha o Somman</p>
                </div>
              </Reveal>
            </div>
          ),
        ],
        news: [
          "News",
          "Songbad o ghoshona",
          () => (
            <>
              <div className="grid2">
                {NEWS.map(([d, t, x], n) => (
                  <Reveal key={t} delay={n * 80}>
                    <div className="card">
                      <small>{d}</small>
                      <h3>{t}</h3>
                      <p>{x}</p>
                      <a className="more" onClick={() => setActiveNews([d, t, x])}>
                        Aro poro →
                      </a>
                    </div>
                  </Reveal>
                ))}
              </div>
              {activeNews && (
                <div className="modal-bg" onClick={() => setActiveNews(null)}>
                  <div className="card modal" onClick={(e) => e.stopPropagation()}>
                    <small>{activeNews[0]}</small>
                    <h3>{activeNews[1]}</h3>
                    <p>{activeNews[2]}</p>
                    <button className="btn sm" onClick={() => setActiveNews(null)}>
                      Bondho Koro
                    </button>
                  </div>
                </div>
              )}
            </>
          ),
        ],
        events: [
          "Events",
          "Ashonno utsab o satsang",
          () => (
            <div className="evlist">
              {EVENTS.map(([d, m, t, p, tm], n) => (
                <Reveal key={t} delay={n * 80}>
                  <div className="ev">
                    <div className="date">
                      <b>{d}</b>
                      {m}
                    </div>
                    <div>
                      <h3>{t}</h3>
                      <p>📍 {p} · ⏰ {tm}</p>
                    </div>
                    <button
                      className={`btn sm ${registered[t] ? "ghost" : ""}`}
                      onClick={() => setRegistered((r) => ({ ...r, [t]: !r[t] }))}
                    >
                      {registered[t] ? "✓ Registered" : "Register"}
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          ),
        ],
        prayer: [
          "Prayer",
          "Protidin-er aarti o puja-r somoy",
          () => (
            <div className="grid3">
              {PRAYERS.map(([t, h, x], n) => (
                <Reveal key={t} delay={n * 90}>
                  <div className="card center">
                    <div className="icon diya">🪔</div>
                    <h3>{t}</h3>
                    <b className="time">{h}</b>
                    <p>{x}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          ),
        ],
        knowledge: [
          "Spiritual Knowledge",
          "Guru-r amol updesh",
          () => (
            <div className="grid3">
              {TEACHINGS.map(([e, t, d], n) => (
                <Reveal key={t} delay={n * 70}>
                  <div className="card center">
                    <div className="icon">{e}</div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          ),
        ],
        gallery: [
          "Gallery",
          "Pobitro muhurtogulo",
          () => (
            <div className="gal">
              {GALLERY.map(([t, h], n) => (
                <Reveal key={t} delay={n * 70}>
                  <figure>
                  <img src={`/gallery${n + 1}.jpg`} alt={t} style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
                    <figcaption>{t}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          ),
        ],
        contact: [
          "Contact",
          "Amader songe jogajog korun",
          () => (
            <div className="grid2">
              <Reveal>
                <div className="card">
                  <h3>Jogajog-er Thikana</h3>
                  <p>📍 Baba Jai Guru Dev Ashram, Kalora, Sainthia, Birbhum 731234</p>
                  <p><a href="https://www.google.com/maps/search/?api=1&query=Baba+Jai+Guru+Dev+Ashram+Kalora+Sainthia" target="_blank" rel="noreferrer">🗺️ Google Maps e Ashram dekho</a></p>
                  <p>Mukhya Ashram: Sainthia · Mathura · Ujjain · Khitowra</p>
                  <p>Phone o email shighroi deowa hobe, apatoto pasher form e message pathan</p>
                  <p>⏰ Office Somoy: Sokal 8:00 – Sondhya 8:00</p>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <form className="card" onSubmit={submitForm}>
                  <h3>Message Pathao</h3>
                  <input
                    required
                    placeholder="Apnar naam"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  <textarea
                    required
                    rows="4"
                    placeholder="Apnar bartha likhun..."
                    value={form.msg}
                    onChange={(e) => setForm({ ...form, msg: e.target.value })}
                  />
                  <button className="btn" type="submit">Pathao</button>
                  {sent && <p className="okmsg">🙏 Dhonnobad! Apnar bartha amader kache poucheche.</p>}
                </form>
              </Reveal>
            </div>
          ),
        ],
      }[page] || ["Page", "", () => null];

  return (
    <>
      <Banner title={cfg[0]} sub={cfg[1]} />
      <div className="wrap">{cfg[2]()}</div>
      {page === "contact" && <MapSection defaultId="mathura" />}
    </>
  );
}

/* ---- App ---- */
export default function App() {
  const [page, setPage] = useState("home");
  const [sub, setSub] = useState(null);
  const [open, setOpen] = useState(false);

  const go = (p, s = null) => {
    if (ASHRAMS.some((a) => a.id === p)) {
      s = p;
      p = "ashrams";
    }
    setPage(p);
    setSub(s);
    setOpen(false);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, sub]);

  return (
    <div className="app">
      <div className="topbar">
        <span className="grow">🕉️ Jai Gurudev — Sainthia · Mathura · Ujjain · Khitowra</span>
        <span>Facebook · YouTube · Instagram</span>
      </div>

      <header className="nav">
        <div className="logo" onClick={() => go("home")}>
        <img src="/IMG-20261227-WA3966.jpg" alt="logo" style={{width:44,height:44,borderRadius:"50%"}} />
          <div>
            <b>Jai Gurudev</b>
            <small>Adhyatmik Sansthan</small>
          </div>
        </div>
        <button className="burger" onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? "open" : ""}>
          {MENU.map(([id, label, subs]) => (
            <div key={id} className={`mi ${page === id ? "act" : ""}`}>
              <a onClick={() => go(id)}>
                {label}
                {subs && " ▾"}
              </a>
              {subs && (
                <div className="drop">
                  {subs.map(([sid, sl]) => (
                    <a key={sid} onClick={() => go(sid)}>
                      {sl}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </header>

      <main key={page + sub} className="page">
        {page === "home" ? (
          <Home go={go} />
        ) : page === "ashrams" ? (
          <Ashrams sub={sub} />
        ) : page === "visitors" ? (
          <Visitors />
        ) : (
          <Simple page={page} />
        )}
      </main>

      <footer className="footer">
        <div className="fgrid">
          <div>
            <h4>🔱 Jai Gurudev</h4>
            <p>Naam, Seva o Satsang-er madhyome shanti-r path.</p>
          </div>
          <div>
            <h4>Useful Links</h4>
            {MENU.slice(0, 6).map(([id, l]) => (
              <a key={id} onClick={() => go(id)}>{l}</a>
            ))}
          </div>
          <div>
            <h4>Ashrams</h4>
            {ASHRAMS.map((a) => (
              <a key={a.id} onClick={() => go(a.id)}>{a.name}</a>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <p>Phone o email shighroi deowa hobe</p>
            <div className="soc">
              <i>f</i>
              <i>▶</i>
              <i>◎</i>
            </div>
          </div>
        </div>
        <div className="copy">© 2026 Jai Gurudev Adhyatmik Sansthan · Sarbo Adhikar Songrokkhito</div>
      </footer>
    </div>
  );
}
