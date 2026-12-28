export const categories = [
  {
    id: 'food',
    name: '食品',
    heading: '食品選購：看懂份量、成分與保存',
    title: '看懂份量、成分與保存',
    description: '從包裝標示和使用情境比較食品。拆封後吃不吃得完，和買哪一款一樣重要。',
    color: 'sand',
    guides: [
      {
        href: '/guides/instant-vs-rolled-oats/',
        checked: '2026-12-28',
        title: '即食燕麥和大燕麥片差在哪？一定要泡熱水嗎？以桂格為例看沖泡方式',
        description: '燕麥不一定要用熱水泡。依只有熱水、方便微波或想保留片感，比較即食燕麥片和大燕麥片該看的沖泡說明，並以桂格的標示為例。',
      },
      {
        href: '/guides/drip-bag-vs-instant-coffee/',
        checked: '2026-12-28',
        title: '即溶咖啡和濾掛咖啡差別：沖法、要準備的東西和每杯成本怎麼比',
        description: '即溶咖啡加水就溶開，濾掛咖啡要掛在杯緣注水。比較兩者的沖法、成分和每杯成本，挑適合辦公室或旅行的那一種。',
      },
      {
        href: '/guides/rolled-oats-label/',
        checked: '2026-12-05',
        title: '大燕麥片怎麼挑？看懂成分、糖量和每 100 公克價格',
        description: '用完整成分表、相同重量的糖量與單價比較大燕麥片，並核對包裝容量和保存條件。',
      },
    ],
    checks: [
      ['一次吃多少？', '先看每份重量與整包份數，再用相同重量比較。試吃、囤貨和多人分享適合的包裝大小不同。'],
      ['需要避開哪些成分？', '查看完整成分與過敏原標示。有飲食限制時，細看是否含有你要避開的成分。'],
      ['拆封後怎麼保存？', '確認保存期限、是否需要冷藏，以及開封後的保存說明。'],
    ],
  },
  {
    id: 'tech',
    name: '3C',
    heading: '3C 配件選購：先確認規格與相容性',
    title: '先確認規格與相容性',
    description: '從手上的設備、接頭和使用需求出發，判斷配件買回來能不能直接用。',
    color: 'blue',
    guides: [
      {
        href: '/guides/charger-buying-guide/',
        checked: '2026-12-12',
        title: '充電器怎麼挑？手機、筆電一顆搞定要看瓦數、孔數和快充協定',
        description: '從要充的裝置、需要的瓦數和同時插幾台出發，挑一顆真的能用的 USB-C 充電器，並認明商品檢驗標識。',
      },
      {
        href: '/guides/usb-pd-pps-phone-charging/',
        checked: '2026-12-28',
        title: 'PD 和 PPS 差在哪？PPS 充電器要不要買，手機快充怎麼看',
        description: '手機原廠快充條件寫 PPS 才需要 PPS 充電器。用手機型號和充電器輸出表，確認哪一個 USB-C 孔支援你要的快充。',
      },
      {
        href: '/guides/usb-c-cable-watts-speed/',
        checked: '2026-12-28',
        title: '充電線規格怎麼看？USB-C 線 60W、240W 和傳輸速度一次看懂',
        description: '充電線規格看三項：充電瓦數、傳輸速度、能不能接螢幕。分開核對，別只看 USB-C 接頭。',
      },
      {
        href: '/guides/usb-c-65w-dual-port/',
        checked: '2026-12-05',
        title: '65W 充電器能同時充筆電和手機嗎？',
        description: '用原廠輸出表核對 USB-C 充電器的雙埠功率、實際插法與線材額定功率。',
      },
      {
        href: '/compare/usb-c-hdmi-adapter-vs-hub/',
        checked: '2026-12-16',
        title: '接 4K 螢幕用轉接頭還是多合一 Hub？先看 60Hz 和 USB 孔速度',
        description: '依電腦 USB-C 孔支援的影像規格，比較 USB-C 轉 HDMI 轉接頭和多合一 Hub，避免接上 4K 螢幕只有 30Hz。',
      },
    ],
    checks: [
      ['接頭一樣，功能也一樣嗎？', 'USB-C 只是接頭外形。充電、資料傳輸和影像輸出，要分別核對設備與配件標示。'],
      ['多孔充電會怎麼分配？', '同時替手機和筆電充電前，確認使用多個接頭時各埠分到的功率。'],
      ['盒內附哪些配件？', '核對包裝清單，確認是否要另購線材、轉接頭或電源供應器。'],
    ],
  },
  {
    id: 'home',
    name: '家居',
    heading: '家居收納選購：量好空間，選對安裝方式',
    title: '量好空間，選對安裝方式',
    description: '從可用尺寸、安裝方式和清潔維護出發，挑適合空間與生活習慣的用品。',
    color: 'sage',
    guides: [
      {
        href: '/guides/storage-box-buying-guide/',
        checked: '2026-12-12',
        title: '收納箱怎麼挑？折疊、透明、抽屜式差在哪，先量空間再決定',
        description: '依要收的東西、放的位置和多常拿取，比較折疊、透明掀蓋和抽屜式收納箱，買前先量好內徑與外徑。',
      },
      {
        href: '/compare/storage-box-types/',
        checked: '2026-12-16',
        title: '折疊、抽屜式、掀蓋收納箱怎麼選？依多久拿一次和放在哪裡',
        description: '用拿取頻率、放置位置和要不要疊放，比較掀蓋整理箱、抽屜式收納箱和折疊收納箱。',
      },
      {
        href: '/guides/year-end-declutter-storage/',
        checked: '2026-12-12',
        title: '年前大掃除收納怎麼準備？先分類再買收納箱',
        description: '過年前整理家裡時，先清出要丟、要捐和要留的東西，量好空間後再決定買幾個、買多大的收納箱。',
      },
      {
        href: '/guides/under-bed-storage-box/',
        checked: '2026-12-07',
        title: '床底收納箱怎麼選？淨高、抽拉空間和開蓋方式怎麼量',
        description: '從床底最低點和床邊走道下手，挑能放進去、也拿得出來的衣物收納箱。',
      },
      {
        href: '/guides/glass-vs-plastic-food-containers/',
        checked: '2026-12-07',
        title: '玻璃與塑膠保鮮盒怎麼選？帶便當、微波和冷凍的挑法',
        description: '依使用情境比較空盒重量、盒身與盒蓋耐熱說明，以及密封圈能否拆洗。',
      },
      {
        href: '/guides/desk-clamp-30mm/',
        checked: '2026-12-04',
        title: '3 公分桌板如何選夾式理線槽？',
        description: '從夾距、橫樑位置和排插尺寸，判斷理線槽能否裝在 3 公分桌板上。',
      },
      {
        href: '/compare/clamp-vs-adhesive/',
        checked: '2026-12-04',
        title: '夾式與黏貼式理線槽怎麼選？',
        description: '依桌板、排插重量及拆卸要求比較兩種免打孔安裝方式。',
      },
    ],
    checks: [
      ['量得到，也放得進去嗎？', '量安裝位置的實際空間，再留出開門、抽拉和插拔的操作距離。'],
      ['目前的表面適合固定嗎？', '確認材質、平整度與承重，租屋時也要考慮搬走後如何拆除。'],
      ['清潔和更換方便嗎？', '確認配件能否拆洗，易耗部件是否可替換。'],
    ],
  },
  {
    id: 'toys',
    name: '玩具',
    heading: '玩具選購：挑孩子願意一玩再玩的玩具',
    title: '挑孩子願意一玩再玩的玩具',
    description: '從適用年齡、玩法和收納方式出發，挑適合自己玩或和家人一起玩的玩具。',
    color: 'rose',
    guides: [
      {
        href: '/guides/lunar-new-year-board-games/',
        checked: '2026-12-12',
        title: '過年家族聚會桌遊怎麼挑？依人數、年齡差和一局時間來選',
        description: '人多、年齡差大的過年聚會，挑規則簡單、一局 10 到 20 分鐘的桌遊，並核對盒子上的人數和適用年齡。',
      },
      {
        href: '/guides/kids-jigsaw-puzzle-buying-guide/',
        checked: '2026-12-12',
        title: '兒童拼圖怎麼挑？依孩子拼得完的片數，從第一套到分階拼圖',
        description: '先確認適用年齡，再依孩子目前拼得完幾片選片數。第一次玩選大片少片，拼得順手再換分階拼圖。',
      },
      {
        href: '/guides/large-building-blocks-buying-guide/',
        checked: '2026-12-12',
        title: '大顆粒積木怎麼挑？看收納方式、顆數和能不能互接',
        description: '比較附收納桶或袋子的組合、顆數多寡，並在下單前確認能不能和家裡現有的積木接在一起。',
      },
      {
        href: '/compare/duplo-vs-compatible-blocks/',
        checked: '2026-12-16',
        title: '樂高得寶和相容大顆粒積木怎麼選？看能不能互接、人偶和零件',
        description: '依能不能接家裡的樂高、要不要原廠人偶和預算，比較樂高得寶與標示可互接的大顆粒積木。',
      },
      {
        href: '/guides/lego-brick-storage/',
        checked: '2026-12-28',
        title: '樂高收納、積木收納怎麼做？依顆粒大小和孩子的玩法來分',
        description: '大顆粒、小顆粒和拼到一半的作品收法不同。依孩子的年齡和玩法選收納箱、分格盒與展示方式。',
      },
      {
        href: '/guides/children-toy-labels/',
        checked: '2026-12-07',
        title: '兒童玩具怎麼挑？買前核對適用年齡、警語和商品檢驗標識',
        description: '用賣場照片和實際包裝核對所選玩具，尤其留意年齡、警語、小零件與可查詢的商品檢驗標識。',
      },
    ],
    checks: [
      ['幾歲可以玩？', '依實際包裝的適用年齡、警語與使用說明來選，送禮前先問清楚孩子幾歲。'],
      ['一個人玩，還是一起玩？', '桌遊先看人數和規則。拼圖先看圖案和片數，再考慮孩子平常能完成多大的拼圖。'],
      ['商品檢驗標識在哪裡？', '向賣家確認所選款式的商品檢驗標識與完整中文標示。家中有多個年齡的孩子時，也要特別留意小零件。'],
    ],
    source: {
      title: '標準檢驗局玩具選購注意事項',
      href: 'https://www.bsmi.gov.tw/wSite/ct?ctNode=8745&mp=5&xItem=113952',
    },
  },
];

export function productCategory(product) {
  // Products added before category support were all desk-organization products.
  return product.category ?? 'home';
}
