import type { WordEntry, ExampleSentence } from '@/types'

function audio(word: string, accent: 'uk' | 'us'): string {
  return `speech:${accent}:${word}`
}

function ex(en: string, zh: string): ExampleSentence {
  return { en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }
}

function word(
  id: string,
  word: string,
  phoneticUK: string,
  phoneticUS: string,
  definitionCN: string,
  definitionEN: string,
  examples: ExampleSentence[],
  gradeLevel: number,
  topicCategory: string,
  difficulty: 1 | 2 | 3 | 4 | 5,
  collocations?: string[]
): WordEntry {
  return {
    id,
    word,
    phoneticUK,
    phoneticUS,
    audioUrlUK: audio(word, 'uk'),
    audioUrlUS: audio(word, 'us'),
    partOfSpeech: 'noun',
    definitionCN,
    definitionEN,
    exampleSentences: examples,
    imageUrl: '',
    gradeLevel,
    topicCategory,
    difficulty,
    examFrequency: 'medium',
    learningStage: 'recognition',
    collocations,
    synonyms: [],
    antonyms: [],
    wordFamily: [],
    memoryTip: '',
    phoneticDifficulty: [],
    examTags: [],
    culturalNote: ''
  }
}

export const TRAVEL_WORDS: WordEntry[] = [
  word(
    'travel-1',
    'airport',
    '/ˈeəpɔːt/',
    '/ˈerpɔːrt/',
    '机场',
    'a place where planes take off and land',
    [ex('We arrived at the airport two hours early.', '我们提前两小时到达机场。')],
    3,
    'travel',
    2
  ),
  word(
    'travel-2',
    'passport',
    '/ˈpɑːspɔːt/',
    '/ˈpæspɔːrt/',
    '护照',
    'an official document that allows you to travel abroad',
    [ex('Please show me your passport.', '请出示您的护照。')],
    3,
    'travel',
    2
  ),
  word(
    'travel-3',
    'luggage',
    '/ˈlʌɡɪdʒ/',
    '/ˈlʌɡɪdʒ/',
    '行李',
    'bags and cases that you carry when traveling',
    [ex('My luggage is too heavy.', '我的行李太重了。')],
    4,
    'travel',
    2
  ),
  word(
    'travel-4',
    'ticket',
    '/ˈtɪkɪt/',
    '/ˈtɪkɪt/',
    '票',
    'a piece of paper that shows you have paid to travel',
    [ex('Here is my train ticket.', '这是我的火车票。')],
    3,
    'travel',
    1
  ),
  word(
    'travel-5',
    'hotel',
    '/həʊˈtel/',
    '/hoʊˈtel/',
    '酒店',
    'a place where people pay to stay in rooms and eat meals',
    [ex('We stayed at a nice hotel.', '我们住在一家不错的酒店。')],
    3,
    'travel',
    2
  ),
  word(
    'travel-6',
    'flight',
    '/flaɪt/',
    '/flaɪt/',
    '航班',
    'a trip in an airplane',
    [ex('Our flight was delayed.', '我们的航班延误了。')],
    4,
    'travel',
    2
  ),
  word(
    'travel-7',
    'destination',
    '/ˌdestɪˈneɪʃn/',
    '/ˌdestɪˈneɪʃn/',
    '目的地',
    'the place where someone is going',
    [ex('Paris is our final destination.', '巴黎是我们的最终目的地。')],
    5,
    'travel',
    3
  ),
  word(
    'travel-8',
    'itinerary',
    '/aɪˈtɪnərəri/',
    '/aɪˈtɪnəreri/',
    '行程',
    'a plan of a journey',
    [ex('Here is our travel itinerary.', '这是我们的旅行行程。')],
    5,
    'travel',
    4
  ),
  word(
    'travel-9',
    'reservation',
    '/ˌrezəˈveɪʃn/',
    '/ˌrezərˈveɪʃn/',
    '预订',
    'an arrangement to have something kept for you',
    [ex('I made a reservation for two.', '我预订了两人位。')],
    5,
    'travel',
    3
  ),
  word(
    'travel-10',
    'departure',
    '/dɪˈpɑːtʃə/',
    '/dɪˈpɑːrtʃər/',
    '出发',
    'the act of leaving a place',
    [ex('The departure time is 9 AM.', '出发时间是上午9点。')],
    5,
    'travel',
    3
  )
]
