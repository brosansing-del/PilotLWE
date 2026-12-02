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
