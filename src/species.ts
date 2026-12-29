// iNaturalist place 218402 covers Alexander Park in Pushkin.
const sightings = (taxon: number) =>
  `https://www.inaturalist.org/observations?place_id=218402&taxon_id=${taxon}`
const tower = 'https://www.plantarium.ru/page/landscape/id/71399.html'
const oak = 'https://www.tzar.ru/news/1698134760'
const pines = 'https://pushkin.spb.ru/news/pushkin-news/sosni-v-parke-1358.html'

export const sheets = {
  'animals-1': [1536, 1024],
  'animals-2': [1312, 1199],
  'plants-1': [1254, 1254],
  'plants-2': [1237, 1272],
} as const

export type Species = {
  id: string
  name: string
  latin: string
  group: 'Растения' | 'Звери' | 'Птицы'
  clue: string
  source: string
  sheet: keyof typeof sheets
  // Each rectangle follows the actual drawing, including tails and ear tips.
  bounds: [left: number, top: number, width: number, height: number]
}

export const species: Species[] = [
  {
    id: 'squirrel', name: 'Белка', latin: 'Sciurus vulgaris', group: 'Звери',
    clue: 'Замри у дерева и посмотри на развилки ветвей. Иногда из-за ствола сначала показывается пушистый хвост, а потом уже сама белка.',
    source: sightings(46001), sheet: 'animals-1', bounds: [0, 0, 742, 475],
  },
  {
    id: 'oak', name: 'Дуб черешчатый', latin: 'Quercus robur', group: 'Растения',
    clue: 'Поищи у Фасадного пруда листья с округлыми выемками. Здесь садовники посадили дуб, который вырастили из жёлудя старого паркового дерева.',
    source: oak, sheet: 'plants-1', bounds: [0, 0, 636, 596],
  },
  {
    id: 'tit', name: 'Большая синица', latin: 'Parus major', group: 'Птицы',
    clue: 'Кто перепрыгивает с ветки на ветку? Проверь две приметы синицы — белые щёки и чёрный «галстук» на жёлтой грудке.',
    source: sightings(203153), sheet: 'animals-1', bounds: [810, 0, 726, 482],
  },
  {
    id: 'linden', name: 'Липа мелколистная', latin: 'Tilia cordata', group: 'Растения',
    clue: 'Присмотрись к липам в Новом саду. Лист похож на сердечко, а рядом с душистыми цветками торчит светлое крылышко. Осенью оно поможет плодам улететь.',
    source: sightings(132600), sheet: 'plants-1', bounds: [652, 0, 602, 596],
  },
  {
    id: 'woodpecker', name: 'Большой пёстрый дятел', latin: 'Dendrocopos major', group: 'Птицы',
    clue: 'Слышишь короткую барабанную дробь? Осмотри стволы деревьев. У дятла чёрная спина, большие белые пятна на плечах и красное пятнышко под хвостом.',
    source: sightings(17871), sheet: 'animals-1', bounds: [0, 475, 695, 549],
  },
  {
    id: 'pine', name: 'Сосна', latin: 'Pinus', group: 'Растения',
    clue: 'Посмотри, как сосны обрамляют поляны. Сравни их хвою с еловой. У сосны на рисунке длинные иголки собраны в пары.',
    source: pines, sheet: 'plants-1', bounds: [0, 597, 638, 657],
  },
  {
    id: 'fox', name: 'Лисица', latin: 'Vulpes vulpes', group: 'Звери',
    clue: 'Встреча с лисицей в парке — большая удача. Если вдали мелькнёт рыжая шубка, понаблюдай с дорожки. Разглядишь тёмные лапы и длинный хвост?',
    source: sightings(42069), sheet: 'animals-2', bounds: [0, 556, 627, 643],
  },
  {
    id: 'birch', name: 'Берёза повислая', latin: 'Betula pendula', group: 'Растения',
    clue: 'Поищи берёзы возле Белой башни. На белой коре видны тёмные чёрточки, а тонкие веточки свисают с кроны.',
    source: tower, sheet: 'plants-1', bounds: [640, 597, 614, 657],
  },
  {
    id: 'spruce', name: 'Ель', latin: 'Picea', group: 'Растения',
    clue: 'Рядом с Белой башней поищи ель. Её короткие иголки растут по одной. Посмотри вверх — удастся ли найти длинную свисающую шишку?',
    source: tower, sheet: 'plants-2', bounds: [0, 0, 594, 631],
  },
  {
    id: 'mallard', name: 'Кряква', latin: 'Anas platyrhynchos', group: 'Птицы',
    clue: 'Понаблюдай за утками на прудах. Весной селезня легко узнать по блестящей зелёной голове и белому кольцу на шее. Уточка одета в бурые пёстрые перья.',
    source: sightings(6930), sheet: 'animals-1', bounds: [796, 480, 740, 544],
  },
  {
    id: 'maple', name: 'Клён остролистный', latin: 'Acer platanoides', group: 'Растения',
    clue: 'Кленовый лист напоминает раскрытую ладонь с острыми пальцами. Поищи у Крестового канала крылатые плоды. При падении они крутятся, как вертолётики.',
    source: sightings(54763), sheet: 'plants-2', bounds: [595, 0, 642, 631],
  },
  {
    id: 'hedgehog', name: 'Белогрудый ёж', latin: 'Erinaceus roumanicus', group: 'Звери',
    clue: 'Днём ёж обычно прячется. В сумерках прислушайся к шороху листьев у кустов и попробуй заметить колючую спинку.',
    source: sightings(43048), sheet: 'animals-2', bounds: [619, 36, 693, 527],
  },
  {
    id: 'rowan', name: 'Рябина обыкновенная', latin: 'Sorbus aucuparia', group: 'Растения',
    clue: 'Сколько маленьких листочков уместилось на одном большом листе рябины? Посчитай их на рисунке, а потом на дереве. К осени на ветках краснеют гроздья плодов.',
    source: sightings(56063), sheet: 'plants-2', bounds: [0, 632, 608, 640],
  },
  {
    id: 'chaffinch', name: 'Зяблик', latin: 'Fringilla coelebs', group: 'Птицы',
    clue: 'Поищи две светлые полоски на каждом крыле. Весной у самца зяблика рыжеватая грудка и голубовато-серая шапочка.',
    source: sightings(10070), sheet: 'animals-2', bounds: [33, 18, 586, 539],
  },
  {
    id: 'willow', name: 'Ива', latin: 'Salix', group: 'Растения',
    clue: 'У воды поищи иву. На рисунке у неё узкие листья, а у некоторых ив в парке они овальные. Весной на веточках можно увидеть пушистые серёжки.',
    source: sightings(53453), sheet: 'plants-2', bounds: [610, 632, 627, 640],
  },
  {
    id: 'mole', name: 'Крот', latin: 'Talpa europaea', group: 'Звери',
    clue: 'Крот прокладывает ходы широкими передними лапами. Обычно над землёй видны только следы его работы — холмики рыхлой земли. Заметишь такой холмик — отмечай находку!',
    source: sightings(46970), sheet: 'animals-2', bounds: [627, 657, 685, 529],
  },
]
