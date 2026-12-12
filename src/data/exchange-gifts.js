// Price bands come from Coupang search prices recorded in the n8n candidate table.
// Prices are not shown on the site; `checked` is the date the price fell inside the band.
export const exchangeGiftPath = '/guides/exchange-gift-budget/';
export const exchangeGiftPageSlug = 'guides/exchange-gift-budget';

export const budgetBands = [
  {
    id: 'under-300',
    title: '300 元內',
    placement: 'gift_budget_300',
    tip: '預算小，挑拆開就能一起玩、或每天會用掉的東西，比擺飾安全。',
    picks: [
      { id: 'coupang-716859007451149', checked: '2026-12-12', note: '聚會現場就能開一局的親子理財桌遊。先看建議人數和適用年齡，大人小孩都在的場合比較適合。' },
      { id: 'coupang-171122179915776', checked: '2026-12-12', note: '不知道對方喜好時，濾掛咖啡是常見的安全牌。先看包數，確認不是只有一兩包的試喝裝。' },
      { id: 'coupang-575152123265025', checked: '2026-12-12', note: '中焙口味，不確定對方喜歡深焙或淺焙時可以先考慮。下單前看選定款式的包數。' },
    ],
  },
  {
    id: 'under-500',
    title: '500 元內',
    placement: 'gift_budget_500',
    tip: '可以送有點實用度的 3C 小物，但要選不太挑裝置的規格。',
    picks: [
      { id: 'coupang-674826267967523', checked: '2026-12-12', note: '三孔快充頭能同時充手機和其他裝置。USB-C 孔支援 PD，送一般手機使用者比較不容易買錯。' },
      { id: 'coupang-209878501015554', checked: '2026-12-11', note: '整盒綜合口味的濾掛咖啡，適合分給同事一起喝。先看每盒包數和成分。' },
      { id: 'coupang-468659885555716', checked: '2026-12-07', note: '原廠標示 8 歲以上、2 至 5 人、一局約 10 至 15 分鐘，拆完當場就能玩。' },
    ],
  },
  {
    id: 'under-1000',
    title: '1000 元內',
    placement: 'gift_budget_1000',
    tip: '預算較高時，挑對方「想買但還沒買」的升級品，例如一顆能同時充筆電和手機的充電器。',
    picks: [
      { id: 'coupang-479423702712330', checked: '2026-12-12', note: '三孔 65W 氮化鎵充電器，一顆可以同時充筆電和手機。先確認對方筆電用 USB-C 充電。' },
      { id: 'coupang-742997796618246', checked: '2026-12-12', note: '預算較寬時的濾掛咖啡選擇。先看包數與烘焙度，確認對方平常喝咖啡。' },
      { id: 'coupang-707105723826199', checked: '2026-12-12', note: '以情緒為主題的旅行版桌遊，適合有小孩的同事或朋友。先核對適用年齡與零件清單。' },
    ],
  },
];

export const exchangeGiftFaq = [
  ['交換禮物送什麼比較不會踩雷？', '先照聚會的金額上限挑，再選對方每天用得到、拆開就能用的東西，例如咖啡、充電器或能一起玩的桌遊。不知道對方喜好時，消耗品比擺飾安全。'],
  ['預算要算運費嗎？', '多數聚會的金額上限只算商品本身，但最好先問主辦人。下單前在賣場確認結帳總額，避免加上運費後超出預算。'],
  ['怕來不及寄到怎麼辦？', '下單前看賣場標示的預計到貨日，並保留一兩天緩衝。來不及時，可以改送能當天在實體店買到的同類商品。'],
];
