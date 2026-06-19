import type { PhoneticsGroup, PhoneticsComparison } from '@/types'

export const phoneticsGroups: PhoneticsGroup[] = [
  {
    id: 'monophthong-front',
    title: '单元音（前）',
    subtitle: '发音时舌头前部抬起',
    symbols: [
      {
        id: 'iː', symbol: '/iː/', name: '长 i',
        description: '嘴角向两侧拉开，舌头抬到口腔上部，声音拉长',
        mouth: '嘴角用力向两侧拉开，舌头抬到口腔上部',
        examples: [
          { word: 'see', phonetic: '/siː/', zh: '看见' },
          { word: 'tree', phonetic: '/triː/', zh: '树' },
          { word: 'sheep', phonetic: '/ʃiːp/', zh: '绵羊' },
          { word: 'eat', phonetic: '/iːt/', zh: '吃' }
        ]
      },
      {
        id: 'ɪ', symbol: '/ɪ/', name: '短 i',
        description: '舌位略低，肌肉放松，短促发音',
        mouth: '嘴微张，舌头放松',
        examples: [
          { word: 'sit', phonetic: '/sɪt/', zh: '坐' },
          { word: 'big', phonetic: '/bɪɡ/', zh: '大' },
          { word: 'ship', phonetic: '/ʃɪp/', zh: '船' },
          { word: 'fish', phonetic: '/fɪʃ/', zh: '鱼' }
        ]
      },
      {
        id: 'e', symbol: '/e/', name: '短 e',
        description: '嘴巴张开一半，舌头中位',
        mouth: '嘴张开一半，舌头中位',
        examples: [
          { word: 'bed', phonetic: '/bed/', zh: '床' },
          { word: 'pen', phonetic: '/pen/', zh: '笔' },
          { word: 'red', phonetic: '/red/', zh: '红' },
          { word: 'ten', phonetic: '/ten/', zh: '十' }
        ]
      },
      {
        id: 'æ', symbol: '/æ/', name: '短 a',
        description: '嘴张大，舌头放平在口腔底部',
        mouth: '嘴张大，舌头放平在口腔底部',
        examples: [
          { word: 'cat', phonetic: '/kæt/', zh: '猫' },
          { word: 'hat', phonetic: '/hæt/', zh: '帽子' },
          { word: 'bag', phonetic: '/bæɡ/', zh: '包' },
          { word: 'map', phonetic: '/mæp/', zh: '地图' }
        ]
      }
    ]
  },
  {
    id: 'monophthong-mid',
    title: '单元音（中）',
    subtitle: '发音时舌头中部抬起',
    symbols: [
      {
        id: 'ɜː', symbol: '/ɜː/', name: '长 er',
        description: '嘴角略拉，舌头中位，声音拉长',
        mouth: '嘴角略拉，舌头中位',
        examples: [
          { word: 'bird', phonetic: '/bɜːd/', zh: '鸟' },
          { word: 'girl', phonetic: '/ɡɜːl/', zh: '女孩' },
          { word: 'first', phonetic: '/fɜːst/', zh: '第一' },
          { word: 'turn', phonetic: '/tɜːn/', zh: '转动' }
        ]
      },
      {
        id: 'ə', symbol: '/ə/', name: '中央元音(轻音)',
        description: '嘴自然放松，发音最轻最短',
        mouth: '嘴自然放松',
        examples: [
          { word: 'about', phonetic: '/əˈbaʊt/', zh: '关于' },
          { word: 'sister', phonetic: '/ˈsɪstə/', zh: '姐妹' },
          { word: 'winter', phonetic: '/ˈwɪntə/', zh: '冬天' },
          { word: 'banana', phonetic: '/bəˈnɑːnə/', zh: '香蕉' }
        ]
      },
      {
        id: 'ʌ', symbol: '/ʌ/', name: '短 uh',
        description: '嘴微张，舌头放松',
        mouth: '嘴微张，舌头放松',
        examples: [
          { word: 'cup', phonetic: '/kʌp/', zh: '杯子' },
          { word: 'sun', phonetic: '/sʌn/', zh: '太阳' },
          { word: 'run', phonetic: '/rʌn/', zh: '跑' },
          { word: 'bus', phonetic: '/bʌs/', zh: '公共汽车' }
        ]
      }
    ]
  },
  {
    id: 'monophthong-back',
    title: '单元音（后）',
    subtitle: '发音时舌头后部抬起',
    symbols: [
      {
        id: 'uː', symbol: '/uː/', name: '长 u',
        description: '嘴唇收圆，声音拉长',
        mouth: '嘴唇收圆，声音拉长',
        examples: [
          { word: 'moon', phonetic: '/muːn/', zh: '月亮' },
          { word: 'food', phonetic: '/fuːd/', zh: '食物' },
          { word: 'blue', phonetic: '/bluː/', zh: '蓝色' },
          { word: 'soon', phonetic: '/suːn/', zh: '很快' }
        ]
      },
      {
        id: 'ʊ', symbol: '/ʊ/', name: '短 u',
        description: '嘴唇略圆，短促发音',
        mouth: '嘴唇略圆',
        examples: [
          { word: 'book', phonetic: '/bʊk/', zh: '书' },
          { word: 'look', phonetic: '/lʊk/', zh: '看' },
          { word: 'foot', phonetic: '/fʊt/', zh: '脚' },
          { word: 'good', phonetic: '/ɡʊd/', zh: '好' }
        ]
      },
      {
        id: 'ɔː', symbol: '/ɔː/', name: '长 o',
        description: '嘴张成圆形拉长',
        mouth: '嘴张成圆形拉长',
        examples: [
          { word: 'four', phonetic: '/fɔː/', zh: '四' },
          { word: 'horse', phonetic: '/hɔːs/', zh: '马' },
          { word: 'door', phonetic: '/dɔː/', zh: '门' },
          { word: 'morning', phonetic: '/ˈmɔːnɪŋ/', zh: '早晨' }
        ]
      },
      {
        id: 'ɒ', symbol: '/ɒ/', name: '短 o',
        description: '嘴张成圆形，短促发音',
        mouth: '嘴张成圆形',
        examples: [
          { word: 'hot', phonetic: '/hɒt/', zh: '热' },
          { word: 'dog', phonetic: '/dɒɡ/', zh: '狗' },
          { word: 'pot', phonetic: '/pɒt/', zh: '锅' },
          { word: 'box', phonetic: '/bɒks/', zh: '盒子' }
        ]
      },
      {
        id: 'ɑː', symbol: '/ɑː/', name: '长 a',
        description: '嘴巴张大，舌头放平在底部',
        mouth: '嘴巴张大，舌头放平在底部',
        examples: [
          { word: 'car', phonetic: '/kɑː/', zh: '汽车' },
          { word: 'star', phonetic: '/stɑː/', zh: '星' },
          { word: 'farm', phonetic: '/fɑːm/', zh: '农场' },
          { word: 'dark', phonetic: '/dɑːk/', zh: '黑暗' }
        ]
      }
    ]
  },
  {
    id: 'diphthong',
    title: '双元音',
    subtitle: '由两个元音组合滑动发音',
    symbols: [
      {
        id: 'eɪ', symbol: '/eɪ/', name: 'ay',
        description: '从 /e/ 滑到 /ɪ/',
        mouth: '从 /e/ 滑到 /ɪ/',
        examples: [
          { word: 'day', phonetic: '/deɪ/', zh: '天' },
          { word: 'name', phonetic: '/neɪm/', zh: '名字' },
          { word: 'cake', phonetic: '/keɪk/', zh: '蛋糕' },
          { word: 'play', phonetic: '/pleɪ/', zh: '玩' }
        ]
      },
      {
        id: 'aɪ', symbol: '/aɪ/', name: 'eye',
        description: '从 /a/ 滑到 /ɪ/',
        mouth: '从 /a/ 滑到 /ɪ/',
        examples: [
          { word: 'my', phonetic: '/maɪ/', zh: '我的' },
          { word: 'time', phonetic: '/taɪm/', zh: '时间' },
          { word: 'kite', phonetic: '/kaɪt/', zh: '风筝' },
          { word: 'night', phonetic: '/naɪt/', zh: '夜晚' }
        ]
      },
      {
        id: 'ɔɪ', symbol: '/ɔɪ/', name: 'oy',
        description: '从 /ɔ/ 滑到 /ɪ/',
        mouth: '从 /ɔ/ 滑到 /ɪ/',
        examples: [
          { word: 'boy', phonetic: '/bɔɪ/', zh: '男孩' },
          { word: 'coin', phonetic: '/kɔɪn/', zh: '硬币' },
          { word: 'oil', phonetic: '/ɔɪl/', zh: '油' },
          { word: 'voice', phonetic: '/vɔɪs/', zh: '声音' }
        ]
      },
      {
        id: 'əʊ', symbol: '/əʊ/', name: 'oh',
        description: '从 /ə/ 滑到 /ʊ/',
        mouth: '从 /ə/ 滑到 /ʊ/',
        examples: [
          { word: 'go', phonetic: '/ɡəʊ/', zh: '去' },
          { word: 'home', phonetic: '/həʊm/', zh: '家' },
          { word: 'no', phonetic: '/nəʊ/', zh: '不' },
          { word: 'boat', phonetic: '/bəʊt/', zh: '船' }
        ]
      },
      {
        id: 'aʊ', symbol: '/aʊ/', name: 'ow',
        description: '从 /a/ 滑到 /ʊ/',
        mouth: '从 /a/ 滑到 /ʊ/',
        examples: [
          { word: 'now', phonetic: '/naʊ/', zh: '现在' },
          { word: 'cow', phonetic: '/kaʊ/', zh: '牛' },
          { word: 'down', phonetic: '/daʊn/', zh: '下' },
          { word: 'town', phonetic: '/taʊn/', zh: '镇' }
        ]
      },
      {
        id: 'ɪə', symbol: '/ɪə/', name: 'ear',
        description: '从 /ɪ/ 滑到 /ə/',
        mouth: '从 /ɪ/ 滑到 /ə/',
        examples: [
          { word: 'ear', phonetic: '/ɪə/', zh: '耳朵' },
          { word: 'hear', phonetic: '/hɪə/', zh: '听见' },
          { word: 'near', phonetic: '/nɪə/', zh: '近' },
          { word: 'clear', phonetic: '/klɪə/', zh: '清楚' }
        ]
      },
      {
        id: 'eə', symbol: '/eə/', name: 'air',
        description: '从 /e/ 滑到 /ə/',
        mouth: '从 /e/ 滑到 /ə/',
        examples: [
          { word: 'air', phonetic: '/eə/', zh: '空气' },
          { word: 'hair', phonetic: '/heə/', zh: '头发' },
          { word: 'chair', phonetic: '/tʃeə/', zh: '椅子' },
          { word: 'care', phonetic: '/keə/', zh: '关心' }
        ]
      },
      {
        id: 'ʊə', symbol: '/ʊə/', name: 'oor',
        description: '从 /ʊ/ 滑到 /ə/',
        mouth: '从 /ʊ/ 滑到 /ə/',
        examples: [
          { word: 'tour', phonetic: '/tʊə/', zh: '旅行' },
          { word: 'poor', phonetic: '/pʊə/', zh: '穷' },
          { word: 'pure', phonetic: '/pjʊə/', zh: '纯' },
          { word: 'sure', phonetic: '/ʃʊə/', zh: '肯定' }
        ]
      }
    ]
  },
  {
    id: 'voiceless-consonant',
    title: '清辅音',
    subtitle: '发音时声带不震动',
    symbols: [
      {
        id: 'p', symbol: '/p/', name: 'p',
        description: '双唇紧闭后爆开，不震动声带',
        mouth: '双唇紧闭后爆开，不震动声带',
        examples: [
          { word: 'pen', phonetic: '/pen/', zh: '笔' },
          { word: 'park', phonetic: '/pɑːk/', zh: '公园' },
          { word: 'paper', phonetic: '/ˈpeɪpə/', zh: '纸' },
          { word: 'happy', phonetic: '/ˈhæpɪ/', zh: '快乐' }
        ]
      },
      {
        id: 't', symbol: '/t/', name: 't',
        description: '舌尖顶上齿龈后爆开，不震动声带',
        mouth: '舌尖顶上齿龈后爆开',
        examples: [
          { word: 'top', phonetic: '/tɒp/', zh: '顶部' },
          { word: 'ten', phonetic: '/ten/', zh: '十' },
          { word: 'time', phonetic: '/taɪm/', zh: '时间' },
          { word: 'water', phonetic: '/ˈwɔːtə/', zh: '水' }
        ]
      },
      {
        id: 'k', symbol: '/k/', name: 'k',
        description: '舌根顶住上颚后爆开，不震动声带',
        mouth: '舌根顶住上颚后爆开',
        examples: [
          { word: 'cake', phonetic: '/keɪk/', zh: '蛋糕' },
          { word: 'cat', phonetic: '/kæt/', zh: '猫' },
          { word: 'kite', phonetic: '/kaɪt/', zh: '风筝' },
          { word: 'book', phonetic: '/bʊk/', zh: '书' }
        ]
      },
      {
        id: 'f', symbol: '/f/', name: 'f',
        description: '上齿轻咬下唇，气流从缝隙吹出',
        mouth: '上齿轻咬下唇，气流从缝隙吹出',
        examples: [
          { word: 'fish', phonetic: '/fɪʃ/', zh: '鱼' },
          { word: 'four', phonetic: '/fɔː/', zh: '四' },
          { word: 'food', phonetic: '/fuːd/', zh: '食物' },
          { word: 'coffee', phonetic: '/ˈkɒfi/', zh: '咖啡' }
        ]
      },
      {
        id: 'θ', symbol: '/θ/', name: 'th (清)',
        description: '舌尖轻放在上下齿之间，声带不震动',
        mouth: '舌尖轻放在上下齿之间',
        examples: [
          { word: 'think', phonetic: '/θɪŋk/', zh: '想' },
          { word: 'three', phonetic: '/θriː/', zh: '三' },
          { word: 'thin', phonetic: '/θɪn/', zh: '瘦' },
          { word: 'thing', phonetic: '/θɪŋ/', zh: '事情' }
        ]
      },
      {
        id: 's', symbol: '/s/', name: 's',
        description: '舌尖靠近上齿龈，气流摩擦',
        mouth: '舌尖靠近上齿龈，气流摩擦',
        examples: [
          { word: 'sun', phonetic: '/sʌn/', zh: '太阳' },
          { word: 'sea', phonetic: '/siː/', zh: '海' },
          { word: 'sit', phonetic: '/sɪt/', zh: '坐' },
          { word: 'bus', phonetic: '/bʌs/', zh: '公共汽车' }
        ]
      },
      {
        id: 'ʃ', symbol: '/ʃ/', name: 'sh',
        description: '舌头收圆，气息摩擦，声带不震动',
        mouth: '舌头收圆，气息摩擦',
        examples: [
          { word: 'ship', phonetic: '/ʃɪp/', zh: '船' },
          { word: 'shop', phonetic: '/ʃɒp/', zh: '商店' },
          { word: 'fish', phonetic: '/fɪʃ/', zh: '鱼' },
          { word: 'wash', phonetic: '/wɒʃ/', zh: '洗' }
        ]
      },
      {
        id: 'tʃ', symbol: '/tʃ/', name: 'ch',
        description: '舌头先顶后放，送气',
        mouth: '舌头先顶后放，送气',
        examples: [
          { word: 'chair', phonetic: '/tʃeə/', zh: '椅子' },
          { word: 'cheese', phonetic: '/tʃiːz/', zh: '奶酪' },
          { word: 'chat', phonetic: '/tʃæt/', zh: '聊天' },
          { word: 'match', phonetic: '/mætʃ/', zh: '比赛' }
        ]
      },
      {
        id: 'tr', symbol: '/tr/', name: 'tr',
        description: 't 与 r 连在一起的发音',
        mouth: 't 与 r 连读',
        examples: [
          { word: 'tree', phonetic: '/triː/', zh: '树' },
          { word: 'try', phonetic: '/traɪ/', zh: '尝试' },
          { word: 'train', phonetic: '/treɪn/', zh: '火车' },
          { word: 'trip', phonetic: '/trɪp/', zh: '旅行' }
        ]
      },
      {
        id: 'ts', symbol: '/ts/', name: 'ts',
        description: 't 与 s 连在一起的发音',
        mouth: 't 与 s 连读',
        examples: [
          { word: 'cats', phonetic: '/kæts/', zh: '猫(复数)' },
          { word: 'hats', phonetic: '/hæts/', zh: '帽子(复数)' },
          { word: 'its', phonetic: '/ɪts/', zh: '它的' },
          { word: 'sweets', phonetic: '/swiːts/', zh: '糖果' }
        ]
      },
      {
        id: 'h', symbol: '/h/', name: 'h',
        description: '气息从喉咙送出，声带不震动',
        mouth: '气息从喉咙送出',
        examples: [
          { word: 'hot', phonetic: '/hɒt/', zh: '热' },
          { word: 'hat', phonetic: '/hæt/', zh: '帽子' },
          { word: 'house', phonetic: '/haʊs/', zh: '房子' },
          { word: 'hand', phonetic: '/hænd/', zh: '手' }
        ]
      }
    ]
  },
  {
    id: 'voiced-consonant',
    title: '浊辅音',
    subtitle: '发音时声带震动',
    symbols: [
      {
        id: 'b', symbol: '/b/', name: 'b',
        description: '双唇紧闭后爆开，震动声带',
        mouth: '双唇紧闭后爆开，震动声带',
        examples: [
          { word: 'boy', phonetic: '/bɔɪ/', zh: '男孩' },
          { word: 'ball', phonetic: '/bɔːl/', zh: '球' },
          { word: 'book', phonetic: '/bʊk/', zh: '书' },
          { word: 'big', phonetic: '/bɪɡ/', zh: '大' }
        ]
      },
      {
        id: 'd', symbol: '/d/', name: 'd',
        description: '舌尖顶上齿龈后爆开，震动声带',
        mouth: '舌尖顶上齿龈后爆开，震动声带',
        examples: [
          { word: 'dog', phonetic: '/dɒɡ/', zh: '狗' },
          { word: 'door', phonetic: '/dɔː/', zh: '门' },
          { word: 'day', phonetic: '/deɪ/', zh: '天' },
          { word: 'desk', phonetic: '/desk/', zh: '书桌' }
        ]
      },
      {
        id: 'g', symbol: '/g/', name: 'g',
        description: '舌根顶住上颚后爆开，震动声带',
        mouth: '舌根顶住上颚后爆开，震动声带',
        examples: [
          { word: 'go', phonetic: '/ɡəʊ/', zh: '去' },
          { word: 'girl', phonetic: '/ɡɜːl/', zh: '女孩' },
          { word: 'good', phonetic: '/ɡʊd/', zh: '好' },
          { word: 'game', phonetic: '/ɡeɪm/', zh: '游戏' }
        ]
      },
      {
        id: 'v', symbol: '/v/', name: 'v',
        description: '上齿必须咬下唇，震动声带',
        mouth: '上齿必须咬下唇，震动声带',
        examples: [
          { word: 'van', phonetic: '/væn/', zh: '面包车' },
          { word: 'very', phonetic: '/ˈveri/', zh: '非常' },
          { word: 'voice', phonetic: '/vɔɪs/', zh: '声音' },
          { word: 'love', phonetic: '/lʌv/', zh: '爱' }
        ]
      },
      {
        id: 'ð', symbol: '/ð/', name: 'th (浊)',
        description: '舌尖轻放在上下齿之间，震动声带',
        mouth: '舌尖轻放在上下齿之间，震动声带',
        examples: [
          { word: 'this', phonetic: '/ðɪs/', zh: '这个' },
          { word: 'that', phonetic: '/ðæt/', zh: '那个' },
          { word: 'then', phonetic: '/ðen/', zh: '然后' },
          { word: 'the', phonetic: '/ðə/', zh: '这/那' }
        ]
      },
      {
        id: 'z', symbol: '/z/', name: 'z',
        description: '舌尖靠近上齿龈，震动声带',
        mouth: '舌尖靠近上齿龈，震动声带',
        examples: [
          { word: 'zoo', phonetic: '/zuː/', zh: '动物园' },
          { word: 'zero', phonetic: '/ˈzɪərəʊ/', zh: '零' },
          { word: 'busy', phonetic: '/ˈbɪzi/', zh: '忙' },
          { word: 'lazy', phonetic: '/ˈleɪzi/', zh: '懒惰' }
        ]
      },
      {
        id: 'ʒ', symbol: '/ʒ/', name: 'zh',
        description: '舌头收圆，震动声带',
        mouth: '舌头收圆，震动声带',
        examples: [
          { word: 'measure', phonetic: '/ˈmeʒə/', zh: '测量' },
          { word: 'vision', phonetic: '/ˈvɪʒn/', zh: '视力' },
          { word: 'treasure', phonetic: '/ˈtreʒə/', zh: '宝藏' },
          { word: 'pleasure', phonetic: '/ˈpleʒə/', zh: '愉快' }
        ]
      },
      {
        id: 'dʒ', symbol: '/dʒ/', name: 'j',
        description: '舌头先顶后放，震动声带',
        mouth: '舌头先顶后放，震动声带',
        examples: [
          { word: 'jump', phonetic: '/dʒʌmp/', zh: '跳' },
          { word: 'juice', phonetic: '/dʒuːs/', zh: '果汁' },
          { word: 'job', phonetic: '/dʒɒb/', zh: '工作' },
          { word: 'age', phonetic: '/eɪdʒ/', zh: '年龄' }
        ]
      },
      {
        id: 'dr', symbol: '/dr/', name: 'dr',
        description: 'd 与 r 连在一起的发音',
        mouth: 'd 与 r 连读',
        examples: [
          { word: 'drink', phonetic: '/drɪŋk/', zh: '喝' },
          { word: 'draw', phonetic: '/drɔː/', zh: '画' },
          { word: 'dream', phonetic: '/driːm/', zh: '梦' },
          { word: 'dry', phonetic: '/draɪ/', zh: '干' }
        ]
      },
      {
        id: 'dz', symbol: '/dz/', name: 'dz',
        description: 'd 与 z 连在一起的发音',
        mouth: 'd 与 z 连读',
        examples: [
          { word: 'beds', phonetic: '/bedz/', zh: '床(复数)' },
          { word: 'kids', phonetic: '/kɪdz/', zh: '孩子(复数)' },
          { word: 'words', phonetic: '/wɜːdz/', zh: '词(复数)' },
          { word: 'sands', phonetic: '/sændz/', zh: '沙(复数)' }
        ]
      },
      {
        id: 'r', symbol: '/r/', name: 'r',
        description: '舌头卷起悬空，不碰到任何部位',
        mouth: '舌头卷起悬空，不碰到任何部位',
        examples: [
          { word: 'red', phonetic: '/red/', zh: '红' },
          { word: 'run', phonetic: '/rʌn/', zh: '跑' },
          { word: 'room', phonetic: '/ruːm/', zh: '房间' },
          { word: 'rain', phonetic: '/reɪn/', zh: '雨' }
        ]
      }
    ]
  },
  {
    id: 'nasal-semivowel-lateral',
    title: '鼻音、半元音与边音',
    subtitle: '气流通过鼻腔或舌两侧的特殊辅音',
    symbols: [
      {
        id: 'm', symbol: '/m/', name: 'm',
        description: '双唇紧闭，气流从鼻腔出来',
        mouth: '双唇紧闭，气流从鼻腔出来',
        examples: [
          { word: 'mother', phonetic: '/ˈmʌðə/', zh: '母亲' },
          { word: 'milk', phonetic: '/mɪlk/', zh: '牛奶' },
          { word: 'map', phonetic: '/mæp/', zh: '地图' },
          { word: 'moon', phonetic: '/muːn/', zh: '月亮' }
        ]
      },
      {
        id: 'n', symbol: '/n/', name: 'n',
        description: '舌尖顶上齿龈，气流从鼻腔出来',
        mouth: '舌尖顶上齿龈，气流从鼻腔出来',
        examples: [
          { word: 'no', phonetic: '/nəʊ/', zh: '不' },
          { word: 'night', phonetic: '/naɪt/', zh: '夜晚' },
          { word: 'name', phonetic: '/neɪm/', zh: '名字' },
          { word: 'new', phonetic: '/njuː/', zh: '新' }
        ]
      },
      {
        id: 'ŋ', symbol: '/ŋ/', name: 'ng',
        description: '舌根抬起，气流从鼻腔出来',
        mouth: '舌根抬起，气流从鼻腔出来',
        examples: [
          { word: 'sing', phonetic: '/sɪŋ/', zh: '唱' },
          { word: 'king', phonetic: '/kɪŋ/', zh: '国王' },
          { word: 'long', phonetic: '/lɒŋ/', zh: '长' },
          { word: 'thing', phonetic: '/θɪŋ/', zh: '事情' }
        ]
      },
      {
        id: 'w', symbol: '/w/', name: 'w',
        description: '嘴唇收圆，快速过渡到元音',
        mouth: '嘴唇收圆，快速过渡到元音',
        examples: [
          { word: 'water', phonetic: '/ˈwɔːtə/', zh: '水' },
          { word: 'window', phonetic: '/ˈwɪndəʊ/', zh: '窗户' },
          { word: 'white', phonetic: '/waɪt/', zh: '白色' },
          { word: 'warm', phonetic: '/wɔːm/', zh: '温暖' }
        ]
      },
      {
        id: 'j', symbol: '/j/', name: 'y',
        description: '舌面前部抬起，类似"耶"',
        mouth: '舌面前部抬起',
        examples: [
          { word: 'yes', phonetic: '/jes/', zh: '是' },
          { word: 'you', phonetic: '/juː/', zh: '你' },
          { word: 'year', phonetic: '/jɪə/', zh: '年' },
          { word: 'young', phonetic: '/jʌŋ/', zh: '年轻' }
        ]
      },
      {
        id: 'l', symbol: '/l/', name: 'l',
        description: '舌尖顶上齿龈，两侧留出空隙',
        mouth: '舌尖顶上齿龈，两侧留出空隙',
        examples: [
          { word: 'light', phonetic: '/laɪt/', zh: '光' },
          { word: 'look', phonetic: '/lʊk/', zh: '看' },
          { word: 'love', phonetic: '/lʌv/', zh: '爱' },
          { word: 'long', phonetic: '/lɒŋ/', zh: '长' }
        ]
      }
    ]
  }
]

export const phoneticsComparisons: PhoneticsComparison[] = [
  {
    id: 'th', title: 'th 的发音（中国学生难点）',
    sounds: [
      {
        id: 'th1', symbol: '/θ/', name: '清辅音 th',
        description: '舌尖轻放在上下齿之间，声带不震动',
        mouth: '舌尖轻放在上下齿之间，气流摩擦',
        examples: [
          { word: 'think', phonetic: '/θɪŋk/', zh: '想' },
          { word: 'three', phonetic: '/θriː/', zh: '三' },
          { word: 'thin', phonetic: '/θɪn/', zh: '瘦' }
        ]
      },
      {
        id: 'th2', symbol: '/ð/', name: '浊辅音 th',
        description: '舌尖轻放在上下齿之间，震动声带',
        mouth: '舌尖轻放在上下齿之间，震动声带',
        examples: [
          { word: 'this', phonetic: '/ðɪs/', zh: '这个' },
          { word: 'that', phonetic: '/ðæt/', zh: '那个' },
          { word: 'then', phonetic: '/ðen/', zh: '然后' }
        ]
      }
    ],
    tip: '中文里没有 th 音。很多学生容易发成 s/z，或者直接漏掉。练习时请把舌尖真正放在上下齿之间，让气流从舌尖与上齿之间送出。'
  },
  {
    id: 'v-w', title: 'v 与 w 的区别',
    sounds: [
      {
        id: 'v1', symbol: '/v/', name: 'v',
        description: '上齿必须咬下唇，震动声带',
        mouth: '上齿必须咬下唇，震动声带',
        examples: [
          { word: 'van', phonetic: '/væn/', zh: '面包车' },
          { word: 'very', phonetic: '/ˈveri/', zh: '非常' },
          { word: 'voice', phonetic: '/vɔɪs/', zh: '声音' }
        ]
      },
      {
        id: 'w1', symbol: '/w/', name: 'w',
        description: '嘴唇收圆放松，类似发"乌"但短',
        mouth: '嘴唇收圆放松，类似发"乌"但短',
        examples: [
          { word: 'water', phonetic: '/ˈwɔːtə/', zh: '水' },
          { word: 'window', phonetic: '/ˈwɪndəʊ/', zh: '窗户' },
          { word: 'white', phonetic: '/waɪt/', zh: '白色' }
        ]
      }
    ],
    tip: '中文没有 v 音。学生常把 very 读成 wery。发 v 时故意让上齿咬住下唇，感受震动；发 w 时双唇圆润，像吹口哨。'
  },
  {
    id: 'l-r', title: 'l 与 r 的区别',
    sounds: [
      {
        id: 'r1', symbol: '/r/', name: 'r',
        description: '舌头卷起悬空，不要碰到任何部位',
        mouth: '舌头卷起悬空，不碰到任何部位',
        examples: [
          { word: 'red', phonetic: '/red/', zh: '红' },
          { word: 'run', phonetic: '/rʌn/', zh: '跑' },
          { word: 'right', phonetic: '/raɪt/', zh: '正确' }
        ]
      },
      {
        id: 'l1', symbol: '/l/', name: 'l',
        description: '舌尖顶上齿龈固定',
        mouth: '舌尖顶上齿龈固定',
        examples: [
          { word: 'light', phonetic: '/laɪt/', zh: '光' },
          { word: 'long', phonetic: '/lɒŋ/', zh: '长' },
          { word: 'look', phonetic: '/lʊk/', zh: '看' }
        ]
      }
    ],
    tip: '中文中 r 和 l 容易混淆。练习 r 时嘴微张，舌头向后卷但不接触；练习 l 时舌尖必须顶到上齿龈。'
  },
  {
    id: 'long-short', title: '长短元音混淆',
    sounds: [
      {
        id: 'long1', symbol: '/iː/', name: '长元音',
        description: '嘴角用力向两侧拉，声音拉长',
        mouth: '嘴角用力向两侧拉，声音拉长',
        examples: [
          { word: 'sheep', phonetic: '/ʃiːp/', zh: '绵羊' },
          { word: 'leave', phonetic: '/liːv/', zh: '离开' },
          { word: 'beat', phonetic: '/biːt/', zh: '打败' }
        ]
      },
      {
        id: 'short1', symbol: '/ɪ/', name: '短元音',
        description: '嘴放松，短促有力',
        mouth: '嘴放松，短促有力',
        examples: [
          { word: 'ship', phonetic: '/ʃɪp/', zh: '船' },
          { word: 'live', phonetic: '/lɪv/', zh: '生活' },
          { word: 'bit', phonetic: '/bɪt/', zh: '一点' }
        ]
      }
    ],
    tip: '英语长短元音区分意思（ship/sheep, live/leave）。长元音嘴巴更紧张，声音更长；短元音更放松。注意：sheep 和 ship 意义完全不同！'
  },
  {
    id: 'ed', title: '-ed 结尾三种发音',
    sounds: [
      {
        id: 'ed1', symbol: '/t/', name: '发 /t/ 音',
        description: '动词以清辅音结尾时，-ed 发 /t/',
        mouth: '清辅音后发 t',
        examples: [
          { word: 'walked', phonetic: '/wɔːkt/', zh: '走(过去式)' },
          { word: 'helped', phonetic: '/helpt/', zh: '帮助(过去式)' },
          { word: 'looked', phonetic: '/lʊkt/', zh: '看(过去式)' }
        ]
      },
      {
        id: 'ed2', symbol: '/d/', name: '发 /d/ 音',
        description: '动词以浊辅音或元音结尾时，-ed 发 /d/',
        mouth: '浊辅音/元音后发 d',
        examples: [
          { word: 'played', phonetic: '/pleɪd/', zh: '玩(过去式)' },
          { word: 'called', phonetic: '/kɔːld/', zh: '叫(过去式)' },
          { word: 'loved', phonetic: '/lʌvd/', zh: '爱(过去式)' }
        ]
      },
      {
        id: 'ed3', symbol: '/ɪd/', name: '发 /ɪd/ 音',
        description: '动词以 t 或 d 结尾时，-ed 发 /ɪd/',
        mouth: 't/d 后发 ɪd',
        examples: [
          { word: 'wanted', phonetic: '/ˈwɒntɪd/', zh: '想要(过去式)' },
          { word: 'needed', phonetic: '/ˈniːdɪd/', zh: '需要(过去式)' },
          { word: 'visited', phonetic: '/ˈvɪzɪtɪd/', zh: '访问(过去式)' }
        ]
      }
    ],
    tip: '记住规则：清辅音后发 /t/，浊辅音/元音后发 /d/，t/d 结尾发 /ɪd/。多听 native speaker 朗读，培养语感。'
  }
]
