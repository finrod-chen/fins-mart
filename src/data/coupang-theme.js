// Seasonal theme shared by /specials/coupang/ and /specials/lunar-new-year/.
// A group with no picks still renders its tip and guides; add picks once the catalog has affiliate links.
export const lunarNewYearPath = '/specials/lunar-new-year/';
export const lunarNewYearPageSlug = 'specials/lunar-new-year';

export const giftGroups = [
  {
    id: 'reunion-dinner',
    title: '年菜圍爐',
    description: '先算幾個人吃、冰箱放不放得下，再看賣場標示的到貨日。常溫、冷藏和冷凍的保存方式不同，下單前先分清楚。',
    placement: 'cny_food',
    picks: [
      { id: 'coupang-696811656167436', note: '常溫罐頭佛跳牆禮盒，不占冷凍庫。先看內容量夠幾人吃。' },
      { id: 'coupang-737085543563320', note: '想加一道海鮮羹時可以看。下單前核對份量、保存溫度和加熱方式。' },
      { id: 'coupang-507019547082754', note: '圍爐想加一鍋熱湯時可以看。先確認保存方式和淨重。' },
    ],
    guides: [
      ['年菜宅配什麼時候訂', '/guides/reunion-dinner-delivery-order/'],
      ['年菜幾人份怎麼抓', '/guides/reunion-dinner-portions/'],
      ['過年剩菜怎麼收', '/guides/lunar-new-year-leftovers-storage/'],
      ['玻璃與塑膠保鮮盒怎麼選', '/guides/glass-vs-plastic-food-containers/'],
    ],
  },
  {
    id: 'gift-boxes',
    title: '新年禮盒',
    description: '依送給誰來挑。食品先看保存期限，確認放得到過完年。',
    placement: 'cny_box',
    picks: [
      { id: 'coupang-567189966929920', note: '送長輩、同事的濾掛咖啡禮盒。下單前看入數、口味分配和保存期限。' },
      { id: 'coupang-575152123265025', note: '送平常就喝咖啡的人。下單前看選定款式的包數。' },
      { id: 'coupang-478415085862916', note: '給早餐習慣吃燕麥的長輩。先看包裝上的沖泡或烹煮方式。' },
    ],
    guides: [
      ['過年送禮怎麼挑', '/guides/lunar-new-year-gifts/'],
      ['濾掛咖啡禮盒怎麼挑', '/guides/drip-coffee-gift-box-buying/'],
      ['尾牙抽獎、交換禮物依預算挑', '/guides/exchange-gift-budget/'],
    ],
  },
  {
    id: 'home-decor',
    title: '新年家飾',
    description: '春聯先量門框和門板寬度；鐵門可先拿磁鐵試吸。跨境商品另外核對字體和到貨日。',
    placement: 'cny_decor',
    picks: [
      { id: 'coupang-493267401474060', note: '先量門框和門板，再對照賣場標示的春聯尺寸。' },
      { id: 'coupang-490741331623938', note: '商品名標示 50.5 × 17.5 公分，適合先量好張貼位置再買。' },
      { id: 'coupang-760259911991338', note: '立體毛絨福字貼。先確認張貼面材質能不能黏、撕下會不會留膠。' },
      { id: 'coupang-763310181728282', note: '羊年造型紅包袋。下單前看入數，以及紙鈔放不放得下。' },
      { id: 'coupang-643651436576804', note: '想找較素雅的紅包袋時可以看。先看尺寸和入數。' },
    ],
    guides: [
      ['年前大掃除收納怎麼準備', '/guides/year-end-declutter-storage/'],
    ],
  },
];
