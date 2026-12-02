/**
 * Victims' Corner-only editorial article list.
 * No entries are pre-populated: do not substitute Opinions or development articles.
 * Add a verified original source, its title, and a short attributed description.
 */
export type VictimsArticle = {
  title: string;
  url: string;
  publisher: string;
  description: string;
  date?: string;
  location?: string;
  image?: string;
};

export const victimsArticles: VictimsArticle[] = [
  {
    publisher: 'India Today NE',
    title: 'BSF Constable and Two Polling Team Members Injured in Kanker IED Blast',
    url: 'https://www.indiatodayne.in/national/story/chhattisgarh-ied-blast-in-kanker-district-injures-bsf-constable-and-2-polling-team-members-706672-2023-11-06',
    description: 'A BSF constable and two polling team members were injured in an IED explosion in Kanker district, Chhattisgarh, on 6 November 2023. The incident exposed the risks faced by personnel carrying out election duties in conflict-affected areas.',
    location: 'Kanker, Chhattisgarh',
    date: '2023-11-06',
  },
  {
    publisher: 'The Hindu',
    title: 'Two BSF Personnel Injured in IED Blast in Chhattisgarh',
    url: 'https://www.thehindu.com/news/national/other-states/two-bsf-personnel-hurt-in-ied-blast-in-chhattisgarh/article66670500.ece/amp/',
    description: 'Two Border Security Force personnel were injured in an IED explosion in Chhattisgarh in March 2023. The blast illustrates the dangers faced by security personnel during operations in areas affected by Maoist violence.',
    location: 'Chhattisgarh',
    date: '2023-03',
  },
  {
    publisher: 'The Telegraph',
    title: 'Families of Maoist Violence Victims Question Kundan Pahan’s Surrender',
    url: 'https://www.telegraphindia.com/india/outrage-over-rebel-surrender/cid/1500044',
    description: 'After Maoist commander Kundan Pahan surrendered in Ranchi in May 2017, relatives of people killed in attacks attributed to him questioned the rehabilitation benefits offered and demanded accountability. The report includes the concerns of families of slain police officers and political leaders.',
    location: 'Ranchi, Jharkhand',
    date: '2017-05-15',
  },
  {
    publisher: 'The Hindu',
    title: 'Woman Injured in IED Explosion in Chhattisgarh',
    url: 'https://www.thehindu.com/news/national/chhattisgarh/woman-injured-as-ied-planted-by-naxalites-explodes-in-chhattisgarh/article68306829.ece',
    description: 'A woman in Chhattisgarh was injured when an improvised explosive device, reported to have been planted by Naxalites, detonated. The incident highlights the danger unexploded devices pose to civilians.',
    location: 'Chhattisgarh',
  },
  {
    publisher: 'ETV Bharat',
    title: 'Villager Seriously Injured in IED Blast in Bijapur Forest',
    url: 'https://www.etvbharat.com/en/state/chhattisgarh-villager-seriously-injured-in-ied-blast-in-bijapur-forest-enn26012303349',
    description: 'A villager sustained serious injuries in an IED explosion while in a forested area of Bijapur, Chhattisgarh. The blast illustrates the risks faced by residents travelling through conflict-affected forests.',
    location: 'Bijapur, Chhattisgarh',
  },
  {
    publisher: 'The Indian Express',
    title: 'Girl Killed, Two Women Injured in IED Blast in Jharkhand Village',
    url: 'https://indianexpress.com/article/india/girl-killed-2-women-injured-ied-blast-maoists-jharkhand-village-10391860/',
    description: 'A girl was killed and two women were injured when an IED exploded in a village in Jharkhand. The explosion left civilian families facing loss and serious injuries.',
    location: 'Jharkhand',
  },
  {
    publisher: 'India Today',
    title: 'Villager Injured in IED Blast in Jharkhand’s Saranda Forest',
    url: 'https://www.indiatoday.in/india/story/villager-injured-in-naxal-planted-ied-blast-in-jharkhands-saranda-forest-2733823-2025-06-01',
    description: 'A villager was injured in an explosion involving a suspected Naxal-planted IED in Jharkhand’s Saranda forest. The incident underscores the danger to people using forest routes.',
    location: 'Saranda, Jharkhand',
  },
  {
    publisher: 'The Times of India',
    title: 'IED Blast Injures Three Villagers in Bijapur',
    url: 'https://timesofindia.indiatimes.com/india/ied-blast-injures-three-villagers-in-insurgency-hit-bijapur-in-chhattisgarh/articleshow/121525558.cms',
    description: 'Three villagers were injured when an IED exploded in Bijapur, Chhattisgarh. The blast caused civilian casualties in a region affected by the Maoist conflict.',
    location: 'Bijapur, Chhattisgarh',
  },
  {
    publisher: 'ThePrint',
    title: 'Tribal Woman Receives Prosthetic Limb Two Years After Naxal IED Injury',
    url: 'https://theprint.in/india/two-years-after-losing-leg-in-naxal-ied-blast-tribal-woman-gets-prosthetic-limb-in-chhattisgarh/3073217/',
    description: 'A tribal woman in Chhattisgarh who lost a leg in a Naxal IED explosion received a prosthetic limb two years later, marking an important step in her recovery and mobility.',
    location: 'Chhattisgarh',
  },
];
