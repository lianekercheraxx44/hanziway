export interface HskLevel {
  level: number;
  name: string;
  words: string;
  cumulative: string;
  tagline: string;
  description: string;
  skills: string[];
  focus: string;
}

export const hskLevels: HskLevel[] = [
  {
    level: 1,
    name: 'HSK 1',
    words: '150',
    cumulative: '150',
    tagline: 'Your first words in Chinese',
    description: 'The very beginning. You will recognise and use a small set of everyday words and simple sentences — greetings, numbers, family and simple needs.',
    skills: ['Greet people and introduce yourself', 'Ask and answer simple questions', 'Read short, basic sentences'],
    focus: 'Pinyin tones, basic characters, word order',
  },
  {
    level: 2,
    name: 'HSK 2',
    words: '300',
    cumulative: '450',
    tagline: 'Handle simple daily tasks',
    description: 'You start to talk about familiar topics: shopping, food, time and your routine. Sentences get a little longer and more useful.',
    skills: ['Talk about daily routines', 'Order food and ask prices', 'Describe people and places simply'],
    focus: 'Measure words, 了, time expressions',
  },
  {
    level: 3,
    name: 'HSK 3',
    words: '600',
    cumulative: '1,050',
    tagline: 'Navigate real conversations',
    description: 'A major step up. You can deal with most situations while travelling and describe experiences, plans and opinions in simple terms.',
    skills: ['Hold conversations on familiar topics', 'Describe past events', 'Express simple opinions and reasons'],
    focus: 'Aspect particles, complements, complex sentences',
  },
  {
    level: 4,
    name: 'HSK 4',
    words: '1,200',
    cumulative: '2,250',
    tagline: 'Discuss a wider range of topics',
    description: 'You can understand the main ideas of longer texts and talk about abstract topics such as work, education and the media.',
    skills: ['Understand short news and articles', 'Discuss work and study', 'Explain reasons and give detail'],
    focus: 'Connectors, 把 sentences, passive voice',
  },
  {
    level: 5,
    name: 'HSK 5',
    words: '2,500',
    cumulative: '4,750',
    tagline: 'Read and express with confidence',
    description: 'You can read newspapers and magazines, follow films and give clear, structured opinions on general topics.',
    skills: ['Read authentic articles', 'Follow conversations at natural speed', 'Write structured short essays'],
    focus: 'Idioms, formal register, nuance',
  },
  {
    level: 6,
    name: 'HSK 6',
    words: '5,000',
    cumulative: '9,750',
    tagline: 'Near-native comprehension',
    description: 'The highest level. You can understand almost everything you read and hear, and express yourself precisely in writing and speech.',
    skills: ['Comprehend complex texts', 'Express ideas precisely', 'Use formal and literary language'],
    focus: 'Classical phrases, style, precision',
  },
];
