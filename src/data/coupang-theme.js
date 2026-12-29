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
    picks: [],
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
    picks: [],
    guides: [
      ['年前大掃除收納怎麼準備', '/guides/year-end-declutter-storage/'],
    ],
  },
];
