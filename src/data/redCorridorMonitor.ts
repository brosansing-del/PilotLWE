// Add each new development here. Both homepage and archive use this list.
// Keep source links as supplied; verify links and attribution before publication.
export type MonitorEntry = {date:string;sortDate:string;place:string;category:string;summary:string;source:string};
export const monitorEntries: MonitorEntry[] = [
  {
    "date": "14 Dec 2026",
    "place": "Paschim Bardhaman, West Bengal",
    "summary": "Revolutionary Students Front condemned the ECL mine explosion and demanded rescue operations, compensation, repeal of the four labour codes and improved workplace safety.",
    "source": "https://redherald.org/2026/12/15/india-rsf-murder-of-workers-in-mine-explosion/",
    "sortDate": "2026-12-14",
    "category": "Labour & safety"
  },
  {
    "date": "12–14 Dec 2026",
    "place": "Kalahandi / Rayagada, Odisha",
    "summary": "PUCL representatives and other civil liberties activists conducted a fact-finding visit concerning arrests of anti-mining protesters in the Sijimali/Tijmali Hills.",
    "source": "https://countercurrents.org/2026/12/national-fact-finding-interim-report-tijmali-another-niyamgiri/",
    "sortDate": "2026-12-14",
    "category": "Civil liberties"
  },
  {
    "date": "10 Dec 2026",
    "place": "Kolkata, West Bengal",
    "summary": "APDR, Bandi Mukti Committee and other groups condemned alleged encounter killings, described Vishal Singh’s death as “institutional murder” and demanded the release of detained workers’ protest activists.",
    "source": "https://countercurrents.org/2026/10/west-bengal-civil-liberties-and-human-rights-groups-condemn-delhi-police-crackdown-on-peaceful-protesters-and-journalists-demand-accountability/",
    "sortDate": "2026-12-10",
    "category": "Civil liberties"
  },
  {
    "date": "10 Dec 2026",
    "place": "Kolkata, West Bengal",
    "summary": "APDR, Sangrami Shramik Mancha and other groups alleged that SIR and proposed delimitation measures could be used to target Bangladeshi immigrants.",
    "source": "https://www.tribuneindia.com/news/india/left-leaning-rights-groups-rally-in-kolkata-against-alleged-bid-to-introduce-nrc-through-sir/",
    "sortDate": "2026-12-10",
    "category": "Electoral issues"
  },
  {
    "date": "10 Dec 2026",
    "place": "Kurnool, Andhra Pradesh",
    "summary": "Rayalaseema Vidyavantula Vedika alleged neglect of Rayalaseema by successive governments and warned of a movement seeking separate statehood.",
    "source": "https://www.andhrajyothy.com/2026/andhra-pradesh/kurnool/want-rayalaseema-state-1576946.html",
    "sortDate": "2026-12-10",
    "category": "Regional issues"
  },
  {
    "date": "10 Dec 2026",
    "place": "Nizamabad, Telangana",
    "summary": "Civil Liberties Committee and other groups called for abolition of capital punishment at a seminar titled “Death Penalty in Modern India”.",
    "source": "https://www.mee24news.com/news/Telangana/Nizamabad/Nizamabad-South/6b1ba8e5da419b82821e9120",
    "sortDate": "2026-12-10",
    "category": "Legal issues"
  },
  {
    "date": "10 Dec 2026",
    "place": "New Delhi",
    "summary": "Coordination of Democratic Rights Organisations demanded repeal of UAPA, release of people it described as political prisoners, withdrawal of SIR and revocation of death sentences in the Jheeram Ghati case.",
    "source": "https://countercurrents.org/2026/10/condemn-the-unprecedented-arrest-detention-and-repression-of-the-protestors-in-delhi/",
    "sortDate": "2026-12-10",
    "category": "Civil liberties"
  },
  {
    "date": "09 Dec 2026",
    "place": "Varanasi, Uttar Pradesh",
    "summary": "Bhagat Singh Students Morcha demanded justice for Vishal Singh and raised slogans supporting Marxism-Leninism-Maoism at a programme on the BHU campus.",
    "source": "https://www.janchowk.com/event-at-bhu-on-the-topic-lessons-of-the-great-october-revolution/",
    "sortDate": "2026-12-09",
    "category": "Student activities"
  },
  {
    "date": "07 Dec 2026",
    "place": "Kolkata, West Bengal",
    "summary": "Revolutionary Students Front and other groups alleged communal polarisation and suppression of student dissent at a Jadavpur University programme marking the anniversary of the Babri Masjid demolition.",
    "source": "https://timesofindia.indiatimes.com/city/kolkata/jadavpur-university-students-object-to-ayodhya-banner-on-campus/articleshow/136733298.cms",
    "sortDate": "2026-12-07",
    "category": "Student activities"
  }
] as MonitorEntry[];
export const latestMonitorEntries = [...monitorEntries].sort((a,b)=>b.sortDate.localeCompare(a.sortDate)).slice(0,6);
