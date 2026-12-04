export const categories = [
  {
    id: 'food',
    name: '食品',
    title: '看懂份量、成分與保存',
    description: '從包裝標示和使用情境比較食品。拆封後吃不吃得完，和買哪一款一樣重要。',
    color: 'sand',
    guide: {
      href: '/guides/rolled-oats-label/',
      title: '大燕麥片怎麼挑？看懂成分、糖量和每 100 公克價格',
      description: '用完整成分表、相同重量的糖量與單價比較大燕麥片，並核對包裝容量和保存條件。',
    },
    checks: [
      ['一次吃多少？', '先看每份重量與整包份數，再用相同重量比較。試吃、囤貨和多人分享適合的包裝大小不同。'],
      ['需要避開哪些成分？', '查看完整成分與過敏原標示。有飲食限制時，細看是否含有你要避開的成分。'],
      ['拆封後怎麼保存？', '確認保存期限、是否需要冷藏，以及開封後的保存說明。'],
    ],
  },
  {
    id: 'tech',
    name: '3C',
    title: '先確認規格與相容性',
    description: '從手上的設備、接頭和使用需求出發，判斷配件買回來能不能直接用。',
    color: 'blue',
    guide: {
      href: '/guides/usb-c-65w-dual-port/',
      title: '65W 充電器能同時充筆電和手機嗎？',
      description: '用原廠輸出表核對 USB-C 充電器的雙埠功率、實際插法與線材額定功率。',
    },
    checks: [
      ['接頭一樣，功能也一樣嗎？', 'USB-C 只是接頭外形。充電、資料傳輸和影像輸出，要分別核對設備與配件標示。'],
      ['多孔充電會怎麼分配？', '同時替手機和筆電充電前，確認使用多個接頭時各埠分到的功率。'],
      ['盒內附哪些配件？', '核對包裝清單，確認是否要另購線材、轉接頭或電源供應器。'],
    ],
  },
  {
    id: 'home',
    name: '家居',
    title: '量好空間，選對安裝方式',
    description: '從可用尺寸、安裝方式和清潔維護出發，挑適合空間與生活習慣的用品。',
    color: 'sage',
    checks: [
      ['量得到，也放得進去嗎？', '量安裝位置的實際空間，再留出開門、抽拉和插拔的操作距離。'],
      ['目前的表面適合固定嗎？', '確認材質、平整度與承重，租屋時也要考慮搬走後如何拆除。'],
      ['清潔和更換方便嗎？', '確認配件能否拆洗，易耗部件是否可替換。'],
    ],
  },
];

export function productCategory(product) {
  // Products added before category support were all desk-organization products.
  return product.category ?? 'home';
}
