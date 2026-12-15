// Chronology of civilian IED incidents in Chhattisgarh (2023–2026)
// Source document: "IED Incident" research compilation (Victims' Corner).
// Counts are civilian casualties only. Security-force casualties go in `notes`.

export interface Source {
  label: string;
  url: string;
}

export interface Incident {
  id: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  district: string;
  location: string;
  killed: number;
  injured: number;
  victims: string; // named victims, short form
  summary: string;
  activity?: string; // what the victims were doing
  minorInvolved?: boolean;
  notes?: string;
  verified: boolean;
  sources: Source[];
  /** Optional: your own photo, e.g. "/PilotLWE/images/ied/sukki.jpg" or a full URL. Overrides the automatic one. */
  image?: string;
}

export interface Profile {
  name: string;
  title: string;
  district: string;
  summary: string;
  incidentId?: string;
  sources: Source[];
  image?: string;
}

export const incidents: Incident[] = [
  // ───────────── 2023 ─────────────
  {
    id: "2023-03-08-kanker",
    title: "Kanker IED Blast: Villager Biresh Mandavi Killed, One Injured",
    date: "2023-03-08",
    district: "Kanker",
    location: "Near Bhainsgaon village, Korar PS limits",
    killed: 1,
    injured: 1,
    victims: "Biresh Mandavi (27), killed · Khilesh Korram, minor injuries",
    summary:
      "Two villagers stepped on a pressure-activated IED planted by Maoists in the morning. Mandavi died on the spot; Korram sustained minor injuries.",
    verified: true,
    sources: [
      {
        label: "The New Indian Express",
        url: "https://www.newindianexpress.com/india/2023/Mar/08/villager-killed-another-hurt-as-ied-planted-by-naxalites-goes-off-in-chhattisgarhs-kanker-district-2554263.html",
      },
    ],
  },
  {
    id: "2023-04-26-dantewada",
    title: "Dantewada IED Attack: Civilian Driver Dhaniram Yadav Killed Along With 10 DRG Jawans",
    date: "2023-04-26",
    district: "Dantewada",
    location: "Aranpur–Sameli Road, near Pedka village, Aranpur PS limits",
    killed: 1,
    injured: 0,
    victims: "Dhaniram Yadav, civilian driver of a hired mini-goods van",
    summary:
      "Maoists detonated an IED planted beneath the road as a District Reserve Guard (DRG) team returned from an anti-Maoist operation in a hired civilian vehicle.",
    notes: "10 DRG personnel were also killed.",
    verified: true,
    sources: [
      {
        label: "Times of India",
        url: "https://timesofindia.indiatimes.com/city/raipur/11-including-10-drg-jawans-killed-in-maoist-attack-in-chhattisgarhs-dantewada/articleshow/99785295.cms",
      },
    ],
  },
  {
    id: "2023-11-06-kanker",
    title: "Kanker IED Blast: Two Polling Staff Injured on Eve of Assembly Polls",
    date: "2023-11-06",
    district: "Kanker",
    location: "Near Rengaghati–Rengagondi polling booth, Chhotebethiya PS limits",
    killed: 0,
    injured: 2,
    victims: "Two unnamed polling personnel, minor injuries",
    summary:
      "A pressure-plate IED exploded around 4:00 PM while a joint security team escorted four polling parties from Marbeda camp to their booths, a day before Phase 1 of the state assembly elections.",
    notes: "BSF constable Chandraprakash Seval was also injured.",
    verified: true,
    sources: [
      {
        label: "The Hindu",
        url: "https://www.thehindu.com/elections/chhattisgarh-assembly/two-polling-staff-bsf-jawan-hurt-in-ied-blast-in-chhattisgarh-day-ahead-of-1st-phase-voting/article67504392.ece",
      },
    ],
  },
  {
    id: "2023-11-24-narayanpur",
    title: "Narayanpur IED Blast: Mine Labourers Ritesh and Shravan Gagda Killed",
    date: "2023-11-24",
    district: "Narayanpur",
    location: "Aamdai Ghati iron ore mine, Chhotedongar PS limits",
    killed: 2,
    injured: 1,
    victims:
      "Ritesh Gagda (21) and Shravan Gagda (24), killed · Umesh Rana, critical",
    summary:
      "Three mine labourers heading to work at the Jayaswal Neco Industries Limited (JNIL) iron ore site triggered a Maoist-planted pressure IED.",
    activity: "Going to work",
    verified: true,
    sources: [
      {
        label: "ETV Bharat",
        url: "https://www.etvbharat.com/english/state/chhattisgarh/chhattisgarh-ied-blast-at-iron-ore-mine-in-naxal-hit-narayanpur/na20231124113423165165412",
      },
    ],
  },

  // ───────────── 2024 ─────────────
  {
    id: "2024-04-12-bijapur",
    title: "Bijapur IED Blast: Villager Munna Bharti Killed",
    date: "2024-04-12",
    district: "Bijapur",
    location: "Mirtur region",
    killed: 1,
    injured: 0,
    victims: "Munna Bharti (40)",
    summary:
      "Killed after stepping on a roadside pressure IED while travelling on foot from Dumripalnar to Gangaloor.",
    activity: "Travelling on foot",
    verified: true,
    sources: [
      {
        label: "Times of India",
        url: "https://timesofindia.indiatimes.com/city/raipur/villager-killed-in-ied-blast-in-bijapur/articleshow/109259852.cms",
      },
    ],
  },
  {
    id: "2024-05-13-bijapur",
    title: "Bijapur IED Blast: Two Children Killed While Collecting Tendu Leaves",
    date: "2024-05-13",
    district: "Bijapur",
    location: "Bodga village",
    killed: 2,
    injured: 0,
    victims: "Lakshman Oyaam and Boti Oyaam (minors)",
    summary: "Two children were killed while collecting tendu leaves.",
    activity: "Collecting tendu leaves",
    minorInvolved: true,
    notes: "Source reports give inconsistent ages (13/14 and 11/6).",
    verified: true,
    sources: [
      {
        label: "The Statesman",
        url: "https://www.thestatesman.com/india/two-innocent-lives-lost-to-ied-blast-in-chhattisgarh-1503300325.html",
      },
      {
        label: "Organiser",
        url: "https://organiser.org/2024/05/14/237394/bharat/chhattisgarh/chhattisgarh-two-minors-killed-in-ied-blast-planted-by-maoist-in-bijapur-five-killed-in-a-month-alone/",
      },
    ],
  },
  {
    id: "2024-05-26-sukma",
    title: "Sukma IED Blast: 13-Year-Old Madkam Sukki Loses Her Leg",
    date: "2024-05-26",
    district: "Sukma",
    location: "Bheemapuram",
    killed: 0,
    injured: 2,
    victims: "Madkam Sukki (13), left leg amputated · one companion, minor injuries",
    summary:
      "Sukki was seriously injured; her left leg was shattered and later amputated. Her companion reportedly sustained minor injuries.",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "Times of India",
        url: "https://timesofindia.indiatimes.com/city/raipur/girl-13-loses-leg-in-ied-blast-asks-will-i-get-blown-up-again/articleshow/111027281.cms",
      },
      {
        label: "PTI",
        url: "https://www.ptinews.com/detail/south/Chhattisgarh-Two-years-after-losing-leg-in-Naxal-IED-blast-Sukma-woman-gets-prosthetic-limb/4170496",
      },
    ],
  },
  {
    id: "2024-06-27-dantewada",
    title: "Dantewada IED Blast: Siblings Juru Ram and Sunita Katlami Injured",
    date: "2024-06-27",
    district: "Dantewada",
    location: "Tadelbaya",
    killed: 0,
    injured: 2,
    victims: "Juru Ram Katlami (39) · Sunita Katlami (25)",
    summary:
      "Juru Ram was seriously injured in his legs; his sister Sunita sustained facial injuries from splinters.",
    verified: true,
    sources: [
      {
        label: "Deccan Chronicle",
        url: "https://www.deccanchronicle.com/nation/chhattisgarh-two-tribals-wounded-in-maoist-ied-blast-in-dantewada-901239",
      },
    ],
  },
  {
    id: "2024-07-17-bijapur",
    title: "Bijapur IED Incident (Unverified Entry)",
    date: "2024-07-17",
    district: "Bijapur",
    location: "Tarrem / Mandimaka forest",
    killed: 0,
    injured: 0,
    victims: "Unverified",
    summary:
      "The entry lists STF constables Bharat Lal Sahu and Satyer Singh Kange killed and four injured, but the linked reports describe villager Manaru Akali killed near Kosalnar, Dantewada, in December 2024.",
    notes: "Held back pending correction. Not counted in totals.",
    verified: false,
    sources: [
      {
        label: "ThePrint",
        url: "https://theprint.in/india/villager-killed-as-ied-planted-by-naxalites-explodes-in-chhattisgarhs-dantewada/2406176/",
      },
      {
        label: "Rediff",
        url: "https://m.rediff.com/news/commentary/2024/dec/16/villager-killed-as-ied-planted-by-maoists-explodes-in-chhattisgarh/6ac69f4787ea8629d62a8ae3671457c4",
      },
    ],
  },

  // ───────────── 2025 ─────────────
  {
    id: "2025-01-10-narayanpur",
    title: "Narayanpur IED Blasts: One Villager Killed, Three Injured",
    date: "2025-01-10",
    district: "Narayanpur",
    location: "Kurushnar",
    killed: 1,
    injured: 3,
    victims: "One villager killed; others injured",
    summary:
      "One villager was killed and others injured in two IED blasts. The overall report gives three injured across two locations; the Kurushnar account mentions two.",
    verified: true,
    sources: [
      {
        label: "Deccan Herald",
        url: "https://www.deccanherald.com/india/chhattisgarh/villager-killed-three-injured-in-two-ied-blasts-in-chhattisgarh-3350161",
      },
    ],
  },
  {
    id: "2025-01-12-sukma",
    title: "Sukma IED Blast: 10-Year-Old Sodhi Malle Injured",
    date: "2025-01-12",
    district: "Sukma",
    location: "Timmapuram",
    killed: 0,
    injured: 1,
    victims: "Sodhi Malle (10)",
    summary:
      "A 10-year-old girl was injured after stepping on a pressure IED; her condition was reported stable, and she later made a strong recovery.",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "The New Indian Express",
        url: "https://www.newindianexpress.com/india/2025/Jan/13/minor-girl-injured-as-ied-planted-by-naxalites-explodes-in-chhattisgarhs-sukma",
      },
      {
        label: "The Hindu",
        url: "https://www.thehindu.com/news/national/chhattisgarh/minor-girl-injured-as-ied-planted-by-maoists-explodes-in-chhattisgarhs-sukma/article69094691.ece",
      },
      {
        label: "Times of India (recovery)",
        url: "https://timesofindia.indiatimes.com/city/raipur/chhattisgarh-blown-up-by-ied-10-yr-old-sukma-girl-makes-magical-recovery/articleshow/117560404.cms",
      },
    ],
  },
  {
    id: "2025-03-30-bijapur",
    title: "Bijapur IED Blast: Sushila Sodhi Killed While Collecting Mahua",
    date: "2025-03-30",
    district: "Bijapur",
    location: "Bottamarka Hills",
    killed: 1,
    injured: 0,
    victims: "Sushila Sodhi (40)",
    summary: "Killed in an IED explosion while reportedly collecting mahua.",
    activity: "Collecting mahua",
    verified: true,
    sources: [
      {
        label: "ThePrint",
        url: "https://theprint.in/india/woman-killed-as-ied-planted-by-naxalites-goes-off-in-chhattisgarhs-bijapur/2571761/",
      },
      {
        label: "The New Indian Express",
        url: "https://www.newindianexpress.com/india/2025/Mar/30/woman-killed-as-ied-planted-by-naxalites-goes-off-in-chhattisgarhs-bijapur",
      },
    ],
  },
  {
    id: "2025-04-04-narayanpur",
    title: "Narayanpur IED Blast: Rajesh Usendi Killed, Ramlal Korram Injured",
    date: "2025-04-04",
    district: "Narayanpur",
    location: "Jadda–Markur forest",
    killed: 1,
    injured: 1,
    victims: "Rajesh Usendi (25), killed · Ramlal Korram (25), injured",
    summary: "Two men were hit while collecting forest produce.",
    activity: "Collecting forest produce",
    verified: true,
    sources: [
      {
        label: "ANI",
        url: "https://www.aninews.in/news/national/general-news/chhattisgarh-villager-killed-another-injured-after-stepping-on-naxal-planted-ied20250405100010/",
      },
      {
        label: "ThePrint",
        url: "https://theprint.in/india/man-killed-one-injured-in-naxal-ied-blast-in-chhattisgarhs-narayanpur/2578590/",
      },
      {
        label: "PTI",
        url: "https://www.ptinews.com/story/national/man-killed-one-injured-in-naxal-ied-blast-in-chhattisgarh-s-narayanpur/2435084",
      },
    ],
  },
  {
    id: "2025-07-01-bijapur",
    title: "Bijapur IED Blast: Vishal Gote Hemla Injured While Collecting Mushrooms",
    date: "2025-07-01",
    district: "Bijapur",
    location: "Pegdapalli forest",
    killed: 0,
    injured: 1,
    victims: "Vishal Gote Hemla (32)",
    summary: "Seriously injured while collecting mushrooms.",
    activity: "Collecting mushrooms",
    verified: true,
    sources: [
      {
        label: "PTI",
        url: "https://www.ptinews.com/story/national/man-injured-ied-planted-by-naxalites-explodes-in-chhattisgarh-s-bijapur/2692241",
      },
      {
        label: "The New Indian Express",
        url: "https://www.newindianexpress.com/india/2025/Jul/02/man-injured-ied-planted-by-naxalites-explodes-in-chhattisgarhs-bijapur",
      },
    ],
  },
  {
    id: "2025-07-13-bijapur",
    title: "Bijapur IED Blast: Three Villagers Injured While Foraging for Mushrooms",
    date: "2025-07-13",
    district: "Bijapur",
    location: "Dhangol village",
    killed: 0,
    injured: 3,
    victims: "Chidem Kanhaiya (24), Korse Santosh (26), Kavita Kudiyam (16)",
    summary: "Three villagers were injured while collecting mushrooms.",
    activity: "Collecting mushrooms",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "Times of India",
        url: "https://timesofindia.indiatimes.com/city/raipur/three-injured-as-maoist-ied-explodes-in-chhattisgarhs-bijapur-victims-were-foraging-for-mushrooms/articleshow/122431066.cms",
      },
      {
        label: "The Hans India",
        url: "https://www.thehansindia.com/news/national/chhattisgarh-three-villagers-injured-in-ied-blast-987994",
      },
      {
        label: "Deccan Herald",
        url: "https://www.deccanherald.com/india/chhattisgarh/3-injured-as-ied-planted-by-naxalites-explodes-in-chhattisgarhs-bijapur-3628926",
      },
    ],
  },
  {
    id: "2025-07-19-bijapur",
    title: "Bijapur IED Blast: 16-Year-Old Krishna Gota Injured While Grazing Cattle",
    date: "2025-07-19",
    district: "Bijapur",
    location: "Kondapadgu",
    killed: 0,
    injured: 1,
    victims: "Krishna Gota (16)",
    summary: "Injured while grazing cattle in the forest.",
    activity: "Grazing cattle",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "ANI",
        url: "https://www.aninews.in/news/national/general-news/16-year-old-injured-in-ied-blast-in-chhattisgarhs-bijapur20250720163031/",
      },
      {
        label: "The New Indian Express",
        url: "https://www.newindianexpress.com/india/2025/Jul/20/16-year-old-injured-in-ied-blast-planted-by-naxals-in-chhattisgarhs-bijapur",
      },
    ],
  },
  {
    id: "2025-10-09-bijapur",
    title: "Bijapur IED Blast: Minor Boy Injured in Pidia Village",
    date: "2025-10-09",
    district: "Bijapur",
    location: "Pidia village",
    killed: 0,
    injured: 1,
    victims: "Unnamed minor boy",
    summary: "A boy was injured after coming in contact with a pressure IED.",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "The Hindu",
        url: "https://www.thehindu.com/incoming/bijapur-maoist-ied-explosion-minor-injured-october-10-2025/article70146941.ece",
      },
      {
        label: "ETV Bharat",
        url: "https://www.etvbharat.com/en/!state/minor-boy-critical-in-naxalites-ied-blast-in-chhattisgarh-bijapur-enn25101000715",
      },
    ],
  },
  {
    id: "2025-12-11-bijapur",
    title: "Bijapur IED Blast: Lachhi Madvi Injured While Grazing Cattle",
    date: "2025-12-11",
    district: "Bijapur",
    location: "Chuchkonta",
    killed: 0,
    injured: 1,
    victims: "Lachhi Madvi (24)",
    summary: "Injured after stepping on a pressure IED while grazing cattle.",
    activity: "Grazing cattle",
    verified: true,
    sources: [
      {
        label: "PTI",
        url: "https://www.ptinews.com/detail/national/Woman-injured-as-IED-planted-by-Naxalites-explodes-in-Chhattisgarh-s-Bijapur/3183124",
      },
      {
        label: "MSN",
        url: "https://www.msn.com/en-in/news/India/woman-injured-as-ied-planted-by-naxalites-explodes-in-chhattisgarh-s-bijapur/ar-AA1SdGt3",
      },
    ],
  },

  // ───────────── 2026 ─────────────
  {
    id: "2026-01-05-bijapur",
    title: "Bijapur IED Blast: 15-Year-Old Ram Potam Seriously Injured",
    date: "2026-01-05",
    district: "Bijapur",
    location: "Lendra–Korcholi forest",
    killed: 0,
    injured: 1,
    victims: "Ram Potam (15)",
    summary: "Seriously injured in a pressure IED explosion.",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "Dainik Bhaskar",
        url: "https://www.bhaskar.com/local/chhattisgarh/bijapur/news/teenager-injured-after-being-hit-by-pressure-ied-in-bijapur-136865070.html",
      },
      {
        label: "Navbharat Times",
        url: "https://navbharattimes.indiatimes.com/state/chhattisgarh/raipur/ied-blast-in-bijapur-one-villager-injured-security-forces-launch-search-operation/articleshow/126349162.cms",
      },
      { label: "Video report", url: "https://www.youtube.com/watch?v=CAflJNtNcO4" },
      {
        label: "The Hindu",
        url: "https://www.thehindu.com/news/national/chhattisgarh-bijapur-maoists-ied-blast/article70473461.ece",
      },
    ],
  },
  {
    id: "2026-01-18-bijapur",
    title: "Bijapur IED Blast: Villager Aayta Kuhrami Killed",
    date: "2026-01-18",
    district: "Bijapur",
    location: "Kasturipad village",
    killed: 1,
    injured: 0,
    victims: "Aayta Kuhrami (20)",
    summary: "Killed after stepping on a pressure IED.",
    verified: true,
    sources: [
      {
        label: "ANI",
        url: "https://www.aninews.in/news/national/general-news/chhattisgarh-villager-dies-in-bijapur-ied-blast20260118235253/",
      },
      {
        label: "The Tribune",
        url: "https://www.tribuneindia.com/news/india/man-killed-in-ied-blast-in-chhattisgarhs-bijapur/",
      },
      {
        label: "The New Indian Express",
        url: "https://www.newindianexpress.com/india/2026/Jan/19/man-killed-in-ied-blast-in-chhattisgarhs-bijapur-security-launch-search-operation",
      },
    ],
  },
  {
    id: "2026-01-22-bijapur",
    title: "Bijapur IED Blast: Injured Raju Modiyami Walks 7 km for Help",
    date: "2026-01-22",
    district: "Bijapur",
    location: "Lankapalli",
    killed: 0,
    injured: 1,
    victims: "Raju / Raj Modiyami (30)",
    summary:
      "His right heel was reportedly shattered. He walked nearly seven kilometres to reach help.",
    verified: true,
    sources: [
      { label: "Video report", url: "https://www.youtube.com/watch?v=JcydlK3Xxxc" },
      {
        label: "Times of India",
        url: "https://timesofindia.indiatimes.com/city/raipur/villager-survives-ied-blast-limps-7-km-for-help/articleshow/127302405.cms",
      },
      {
        label: "ETV Bharat",
        url: "https://www.etvbharat.com/en/state/chhattisgarh-villager-seriously-injured-in-ied-blast-in-bijapur-forest-enn26012303349",
      },
    ],
  },
  {
    id: "2026-07-28-sukma",
    title: "Sukma IED Blast: 13-Year-Old Sodhi Deva Injured Near Neelam Sarai Waterfall",
    date: "2026-07-28",
    district: "Sukma",
    location: "Near Neelam Sarai waterfall",
    killed: 0,
    injured: 1,
    victims: "Sodhi Deva (13)",
    summary:
      "Injured in his right heel after stepping on a pressure IED while travelling with a group of youths and children.",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "ETV Bharat",
        url: "https://www.etvbharat.com/en/state/security-forces-recover-four-tiffin-ieds-in-chhattisgarh-kanker-enn26072907177",
      },
    ],
  },
  {
    id: "2026-07-28-bijapur",
    title: "Bijapur IED Blast: 15-Year-Old Vinod Kattam Injured Near Nambi Stream",
    date: "2026-07-28",
    district: "Bijapur",
    location: "Near Nambi village",
    killed: 0,
    injured: 1,
    victims: "Vinod Kattam (15)",
    summary: "Injured in his right heel while grazing cattle near Nambi stream.",
    activity: "Grazing cattle",
    minorInvolved: true,
    verified: true,
    sources: [
      {
        label: "ETV Bharat",
        url: "https://www.etvbharat.com/en/state/security-forces-recover-four-tiffin-ieds-in-chhattisgarh-kanker-enn26072907177",
      },
    ],
  },
];

export const profiles: Profile[] = [
  {
    name: "Madkam Sukki",
    title: "Madkam Sukki: Life After Losing a Leg to an IED",
    district: "Sukma",
    incidentId: "2024-05-26-sukma",
    summary:
      "Lost her left leg in the 26 May 2024 blast at Bheemapuram. Her account reflects the fear and uncertainty civilian IED victims live with. She was later among 30 victims given prosthetic limbs and assistive devices at a camp in Dantewada.",
    sources: [
      {
        label: "Times of India",
        url: "https://timesofindia.indiatimes.com/city/raipur/girl-13-loses-leg-in-ied-blast-asks-will-i-get-blown-up-again/articleshow/111027281.cms",
      },
      {
        label: "PTI",
        url: "https://www.ptinews.com/detail/south/Chhattisgarh-Two-years-after-losing-leg-in-Naxal-IED-blast-Sukma-woman-gets-prosthetic-limb/4170496",
      },
    ],
  },
  {
    name: "Kishan Kumar Hapka",
    title: "Kishan Kumar Hapka: From IED Survivor to Archer",
    district: "Bijapur",
    summary:
      "Reportedly lost a leg in an IED blast and then took up archery, aiming for a gold medal at the Bastar Olympics.",
    sources: [{ label: "Video", url: "https://www.youtube.com/watch?v=jy7U52Ky3Vg" }],
  },
];
