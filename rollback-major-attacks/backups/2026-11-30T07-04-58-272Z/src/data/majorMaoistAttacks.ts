/**
 * Selected Maoist-attributed attacks, transcribed and condensed from
 * the editor-supplied 'mAJOR INCIDENT.docx' (30 Nov 2026).
 * Fatality figures are reported counts/ranges, not independently verified.
 * The 2018 Kasnasur–Boriya security operation is intentionally excluded.
 * The image files are editorial illustrations, not incident photographs.
 * Review all details and image permissions before public release.
 */
export type MaoistAttackRecord = {
  slug: string;
  title: string;
  date: string; // ISO 8601 YYYY-MM-DD
  dateLabel: string;
  place: string;
  fatalities: string; // keep reported ranges, do not sum
  category: 'police' | 'security' | 'civilian' | 'political';
  brief: string;
  image: string; // path relative to Astro's public/ folder
};

export const majorMaoistAttacks: MaoistAttackRecord[] = [
  {
    slug: "koraput-2004",
    title: "Koraput Armoury and Police Installation Attack",
    date: "2004-02-06",
    dateLabel: "6 Feb 2004",
    place: "Koraput, Odisha",
    fatalities: "3–4 security personnel",
    category: "police",
    brief: "A coordinated assault on police and government facilities in Koraput resulted in fatalities, injuries and the loss of police weapons.",
    image: 'images/maoist-attacks/koraput-2004.svg',
  },
  {
    slug: "jehanabad-2005",
    title: "Jehanabad Prison Attack",
    date: "2005-11-13",
    dateLabel: "13 Nov 2005",
    place: "Jehanabad, Bihar",
    fatalities: "2–5 people",
    category: "police",
    brief: "Maoist cadres attacked the district jail and nearby security facilities. Hundreds of inmates escaped during the incident.",
    image: 'images/maoist-attacks/jehanabad-2005.svg',
  },
  {
    slug: "rani-bodli-2007",
    title: "Rani Bodli Police Camp Attack",
    date: "2007-03-15",
    dateLabel: "15 Mar 2007",
    place: "Rani Bodli, Chhattisgarh",
    fatalities: "55 security personnel",
    category: "police",
    brief: "An attack on a police camp at Rani Bodli killed 55 security personnel and left others injured.",
    image: 'images/maoist-attacks/rani-bodli-2007.svg',
  },
  {
    slug: "nayagarh-2008",
    title: "Nayagarh Armoury Raid",
    date: "2008-02-15",
    dateLabel: "15 Feb 2008",
    place: "Nayagarh, Odisha",
    fatalities: "14–15 people",
    category: "police",
    brief: "Multiple police installations were attacked in Nayagarh district. Those killed included police personnel and a civilian.",
    image: 'images/maoist-attacks/nayagarh-2008.svg',
  },
  {
    slug: "laheri-2009",
    title: "Laheri Police Ambush",
    date: "2009-10-08",
    dateLabel: "8 Oct 2009",
    place: "Laheri, Gadchiroli, Maharashtra",
    fatalities: "17–18 police personnel",
    category: "security",
    brief: "A police and C-60 commando patrol was ambushed in the forests near Laheri, causing heavy police casualties.",
    image: 'images/maoist-attacks/laheri-2009.svg',
  },
  {
    slug: "chintalnar-2010",
    title: "Dantewada (Chintalnar) Ambush",
    date: "2010-04-06",
    dateLabel: "6 Apr 2010",
    place: "Chintalnar, Dantewada, Chhattisgarh",
    fatalities: "76 security personnel",
    category: "security",
    brief: "A joint CRPF and Chhattisgarh Police patrol was attacked near Chintalnar in one of the deadliest Maoist attacks on security forces.",
    image: 'images/maoist-attacks/chintalnar-2010.svg',
  },
  {
    slug: "dantewada-bus-2010",
    title: "Dantewada Passenger Bus Bombing",
    date: "2010-05-17",
    dateLabel: "17 May 2010",
    place: "Chingavaram, Dantewada, Chhattisgarh",
    fatalities: "31–44 people",
    category: "civilian",
    brief: "An explosive attack on a passenger bus on the Dantewada–Sukma road killed civilians and Special Police Officers.",
    image: 'images/maoist-attacks/dantewada-bus-2010.svg',
  },
  {
    slug: "narayanpur-2010",
    title: "Narayanpur CRPF Ambush",
    date: "2010-06-29",
    dateLabel: "29 Jun 2010",
    place: "Jhadha Ghati, Narayanpur, Chhattisgarh",
    fatalities: "26–27 security personnel",
    category: "security",
    brief: "A CRPF and state police patrol was attacked near Jhadha Ghati, resulting in significant security-force casualties.",
    image: 'images/maoist-attacks/narayanpur-2010.svg',
  },
  {
    slug: "darbha-2013",
    title: "Darbha Valley (Jhiram Ghati) Attack",
    date: "2013-05-25",
    dateLabel: "25 May 2013",
    place: "Jhiram Ghati, Bastar, Chhattisgarh",
    fatalities: "27–32 people",
    category: "political",
    brief: "A convoy carrying political leaders and workers returning from the Parivartan Yatra was attacked. Senior Congress leaders were among those killed.",
    image: 'images/maoist-attacks/darbha-2013.svg',
  },
  {
    slug: "bhejji-2017",
    title: "Bhejji CRPF Ambush",
    date: "2017-03-11",
    dateLabel: "11 Mar 2017",
    place: "Kottacheru, Sukma, Chhattisgarh",
    fatalities: "12 CRPF personnel",
    category: "security",
    brief: "A CRPF road-opening party supporting road construction was ambushed near Kottacheru in Sukma district.",
    image: 'images/maoist-attacks/bhejji-2017.svg',
  },
  {
    slug: "burkapal-2017",
    title: "Burkapal CRPF Ambush",
    date: "2017-04-24",
    dateLabel: "24 Apr 2017",
    place: "Burkapal, Sukma, Chhattisgarh",
    fatalities: "25 CRPF personnel",
    category: "security",
    brief: "A CRPF contingent protecting road construction work was attacked near Burkapal. The incident caused extensive loss of life.",
    image: 'images/maoist-attacks/burkapal-2017.svg',
  },
  {
    slug: "jambhulkheda-2019",
    title: "Jambhulkheda IED Attack",
    date: "2019-05-01",
    dateLabel: "1 May 2019",
    place: "Jambhulkheda, Gadchiroli, Maharashtra",
    fatalities: "16 people",
    category: "security",
    brief: "An explosive attack on a vehicle carrying C-60 commandos killed 15 police personnel and their civilian driver.",
    image: 'images/maoist-attacks/jambhulkheda-2019.svg',
  },
  {
    slug: "minpa-2020",
    title: "Minpa Security Force Ambush",
    date: "2020-03-21",
    dateLabel: "21 Mar 2020",
    place: "Minpa, Sukma, Chhattisgarh",
    fatalities: "17 security personnel",
    category: "security",
    brief: "A joint security-force team was attacked near Minpa in Sukma district. Fifteen others were reported injured.",
    image: 'images/maoist-attacks/minpa-2020.svg',
  },
  {
    slug: "tekulgudem-2021",
    title: "Bijapur–Sukma (Tekulgudem) Attack",
    date: "2021-04-03",
    dateLabel: "3 Apr 2021",
    place: "Tekulgudem, Bijapur–Sukma border, Chhattisgarh",
    fatalities: "22 security personnel",
    category: "security",
    brief: "A joint security-force team was attacked near Tekulgudem and Jonaguda on the Bijapur–Sukma border.",
    image: 'images/maoist-attacks/tekulgudem-2021.svg',
  },
  {
    slug: "aranpur-2023",
    title: "Aranpur IED Attack",
    date: "2023-04-26",
    dateLabel: "26 Apr 2023",
    place: "Aranpur–Sameli road, Dantewada, Chhattisgarh",
    fatalities: "11 people",
    category: "security",
    brief: "An IED struck a vehicle carrying District Reserve Guard personnel, killing ten personnel and their civilian driver.",
    image: 'images/maoist-attacks/aranpur-2023.svg',
  },
];
