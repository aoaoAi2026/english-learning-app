import type { PhonicsLevel } from '@/types'

export const phonicsLevels: PhonicsLevel[] = [
  {
    level: 1,
    title: '26 字母基本发音',
    subtitle: '认识 26 个字母及其在单词中的基本发音',
    color: 'purple',
    rules: [
      { id: 'l1-a', rule: 'Aa', sound: '/æ/', description: '嘴张大，舌头放平在口腔底部', examples: [{ word: 'apple', zh: '苹果' }, { word: 'ant', zh: '蚂蚁' }, { word: 'cat', zh: '猫' }, { word: 'bag', zh: '包' }, { word: 'hat', zh: '帽子' }] },
      { id: 'l1-b', rule: 'Bb', sound: '/b/', description: '双唇紧闭后爆开，震动声带', examples: [{ word: 'ball', zh: '球' }, { word: 'book', zh: '书' }, { word: 'boy', zh: '男孩' }, { word: 'big', zh: '大的' }, { word: 'bed', zh: '床' }] },
      { id: 'l1-c', rule: 'Cc', sound: '/k/', description: '舌根顶住上颚后爆开，不震动声带', examples: [{ word: 'cat', zh: '猫' }, { word: 'cake', zh: '蛋糕' }, { word: 'car', zh: '汽车' }, { word: 'cup', zh: '杯子' }, { word: 'cold', zh: '冷' }] },
      { id: 'l1-d', rule: 'Dd', sound: '/d/', description: '舌尖顶上齿龈后爆开，震动声带', examples: [{ word: 'dog', zh: '狗' }, { word: 'door', zh: '门' }, { word: 'duck', zh: '鸭子' }, { word: 'desk', zh: '书桌' }, { word: 'day', zh: '白天' }] },
      { id: 'l1-e', rule: 'Ee', sound: '/e/', description: '嘴张开一半，舌头中位', examples: [{ word: 'egg', zh: '鸡蛋' }, { word: 'elephant', zh: '大象' }, { word: 'bed', zh: '床' }, { word: 'pen', zh: '笔' }, { word: 'ten', zh: '十' }] },
      { id: 'l1-f', rule: 'Ff', sound: '/f/', description: '上齿轻咬下唇，气流从缝隙吹出', examples: [{ word: 'fish', zh: '鱼' }, { word: 'four', zh: '四' }, { word: 'food', zh: '食物' }, { word: 'fun', zh: '有趣' }, { word: 'face', zh: '脸' }] },
      { id: 'l1-g', rule: 'Gg', sound: '/g/', description: '舌根顶住上颚后爆开，震动声带', examples: [{ word: 'go', zh: '去' }, { word: 'girl', zh: '女孩' }, { word: 'good', zh: '好的' }, { word: 'game', zh: '游戏' }, { word: 'get', zh: '得到' }] },
      { id: 'l1-h', rule: 'Hh', sound: '/h/', description: '气息从喉咙送出，声带不震动', examples: [{ word: 'hat', zh: '帽子' }, { word: 'hot', zh: '热的' }, { word: 'house', zh: '房子' }, { word: 'hand', zh: '手' }, { word: 'happy', zh: '快乐' }] },
      { id: 'l1-i', rule: 'Ii', sound: '/ɪ/', description: '舌位略低，肌肉放松，短促发音', examples: [{ word: 'igloo', zh: '冰屋' }, { word: 'is', zh: '是' }, { word: 'in', zh: '在...里' }, { word: 'sit', zh: '坐' }, { word: 'big', zh: '大的' }] },
      { id: 'l1-j', rule: 'Jj', sound: '/dʒ/', description: '舌头先顶住后放下，震动声带', examples: [{ word: 'jump', zh: '跳' }, { word: 'juice', zh: '果汁' }, { word: 'jet', zh: '喷气式飞机' }, { word: 'job', zh: '工作' }, { word: 'jam', zh: '果酱' }] },
      { id: 'l1-k', rule: 'Kk', sound: '/k/', description: '舌根顶住上颚后爆开', examples: [{ word: 'key', zh: '钥匙' }, { word: 'kite', zh: '风筝' }, { word: 'king', zh: '国王' }, { word: 'kid', zh: '小孩' }, { word: 'keep', zh: '保持' }] },
      { id: 'l1-l', rule: 'Ll', sound: '/l/', description: '舌尖顶上齿龈，两侧留出空隙', examples: [{ word: 'lion', zh: '狮子' }, { word: 'look', zh: '看' }, { word: 'love', zh: '爱' }, { word: 'long', zh: '长的' }, { word: 'light', zh: '光' }] },
      { id: 'l1-m', rule: 'Mm', sound: '/m/', description: '双唇紧闭，气流从鼻腔出来', examples: [{ word: 'monkey', zh: '猴子' }, { word: 'milk', zh: '牛奶' }, { word: 'mother', zh: '母亲' }, { word: 'map', zh: '地图' }, { word: 'moon', zh: '月亮' }] },
      { id: 'l1-n', rule: 'Nn', sound: '/n/', description: '舌尖顶上齿龈，气流从鼻腔出来', examples: [{ word: 'nose', zh: '鼻子' }, { word: 'no', zh: '不' }, { word: 'night', zh: '夜晚' }, { word: 'new', zh: '新的' }, { word: 'name', zh: '名字' }] },
      { id: 'l1-o', rule: 'Oo', sound: '/ɒ/', description: '嘴张成圆形，短促发音', examples: [{ word: 'orange', zh: '橙子' }, { word: 'on', zh: '在...上' }, { word: 'ox', zh: '牛' }, { word: 'dog', zh: '狗' }, { word: 'hot', zh: '热' }] },
      { id: 'l1-p', rule: 'Pp', sound: '/p/', description: '双唇紧闭后爆开，不震动声带', examples: [{ word: 'pig', zh: '猪' }, { word: 'park', zh: '公园' }, { word: 'pen', zh: '钢笔' }, { word: 'paper', zh: '纸' }, { word: 'play', zh: '玩' }] },
      { id: 'l1-q', rule: 'Qq', sound: '/kw/', description: '与 u 组合发 /kw/ 音', examples: [{ word: 'queen', zh: '女王' }, { word: 'question', zh: '问题' }, { word: 'quiet', zh: '安静' }, { word: 'quick', zh: '快速' }, { word: 'quit', zh: '退出' }] },
      { id: 'l1-r', rule: 'Rr', sound: '/r/', description: '舌头卷起悬空，不碰到任何部位', examples: [{ word: 'rabbit', zh: '兔子' }, { word: 'run', zh: '跑' }, { word: 'red', zh: '红色' }, { word: 'rain', zh: '雨' }, { word: 'room', zh: '房间' }] },
      { id: 'l1-s', rule: 'Ss', sound: '/s/', description: '舌尖靠近上齿龈，气流摩擦', examples: [{ word: 'sun', zh: '太阳' }, { word: 'sea', zh: '海' }, { word: 'school', zh: '学校' }, { word: 'sit', zh: '坐' }, { word: 'see', zh: '看见' }] },
      { id: 'l1-t', rule: 'Tt', sound: '/t/', description: '舌尖顶上齿龈后爆开，不震动声带', examples: [{ word: 'tiger', zh: '老虎' }, { word: 'tree', zh: '树' }, { word: 'top', zh: '顶部' }, { word: 'ten', zh: '十' }, { word: 'time', zh: '时间' }] },
      { id: 'l1-u', rule: 'Uu', sound: '/ʌ/', description: '嘴微张，舌头放松', examples: [{ word: 'umbrella', zh: '雨伞' }, { word: 'up', zh: '向上' }, { word: 'under', zh: '在...下' }, { word: 'cup', zh: '杯子' }, { word: 'sun', zh: '太阳' }] },
      { id: 'l1-v', rule: 'Vv', sound: '/v/', description: '上齿必须咬下唇，震动声带', examples: [{ word: 'van', zh: '面包车' }, { word: 'violin', zh: '小提琴' }, { word: 'vase', zh: '花瓶' }, { word: 'very', zh: '非常' }, { word: 'voice', zh: '声音' }] },
      { id: 'l1-w', rule: 'Ww', sound: '/w/', description: '嘴唇收圆，快速过渡到元音', examples: [{ word: 'water', zh: '水' }, { word: 'window', zh: '窗户' }, { word: 'white', zh: '白色' }, { word: 'week', zh: '周' }, { word: 'warm', zh: '温暖' }] },
      { id: 'l1-x', rule: 'Xx', sound: '/ks/', description: '发 k 与 s 连在一起的音', examples: [{ word: 'box', zh: '盒子' }, { word: 'fox', zh: '狐狸' }, { word: 'six', zh: '六' }, { word: 'mix', zh: '混合' }, { word: 'text', zh: '文本' }] },
      { id: 'l1-y', rule: 'Yy', sound: '/j/', description: '舌面前部抬起，类似"耶"', examples: [{ word: 'yellow', zh: '黄色' }, { word: 'yes', zh: '是' }, { word: 'young', zh: '年轻' }, { word: 'year', zh: '年' }, { word: 'you', zh: '你' }] },
      { id: 'l1-z', rule: 'Zz', sound: '/z/', description: '舌尖靠近上齿龈，震动声带', examples: [{ word: 'zoo', zh: '动物园' }, { word: 'zero', zh: '零' }, { word: 'zebra', zh: '斑马' }, { word: 'zone', zh: '区域' }, { word: 'lazy', zh: '懒惰' }] }
    ]
  },
  {
    level: 2,
    title: '短元音 CVC 结构',
    subtitle: '辅音-元音-辅音结构：掌握 5 个短元音的基本发音',
    color: 'blue',
    rules: [
      { id: 'l2-a', rule: 'a /æ/', sound: '短元音 a', description: 'cat, bag, map, hat 等单词', examples: [{ word: 'cat', zh: '猫' }, { word: 'hat', zh: '帽子' }, { word: 'bag', zh: '包' }, { word: 'map', zh: '地图' }, { word: 'fan', zh: '风扇' }, { word: 'man', zh: '男人' }] },
      { id: 'l2-e', rule: 'e /e/', sound: '短元音 e', description: 'bed, pen, red, ten 等单词', examples: [{ word: 'bed', zh: '床' }, { word: 'pen', zh: '笔' }, { word: 'red', zh: '红' }, { word: 'ten', zh: '十' }, { word: 'leg', zh: '腿' }, { word: 'hen', zh: '母鸡' }] },
      { id: 'l2-i', rule: 'i /ɪ/', sound: '短元音 i', description: 'big, pig, sit, win 等单词', examples: [{ word: 'big', zh: '大' }, { word: 'pig', zh: '猪' }, { word: 'sit', zh: '坐' }, { word: 'win', zh: '赢' }, { word: 'fish', zh: '鱼' }, { word: 'milk', zh: '牛奶' }] },
      { id: 'l2-o', rule: 'o /ɒ/', sound: '短元音 o', description: 'dog, hot, pot, top 等单词', examples: [{ word: 'dog', zh: '狗' }, { word: 'hot', zh: '热' }, { word: 'pot', zh: '锅' }, { word: 'top', zh: '顶' }, { word: 'box', zh: '盒子' }, { word: 'fox', zh: '狐狸' }] },
      { id: 'l2-u', rule: 'u /ʌ/', sound: '短元音 u', description: 'sun, cup, run, mud 等单词', examples: [{ word: 'sun', zh: '太阳' }, { word: 'cup', zh: '杯子' }, { word: 'run', zh: '跑' }, { word: 'mud', zh: '泥' }, { word: 'bus', zh: '公共汽车' }, { word: 'duck', zh: '鸭子' }] }
    ]
  },
  {
    level: 3,
    title: '长元音 Magic E',
    subtitle: '元音字母在单词中发字母本身的音，词尾 e 不发音',
    color: 'green',
    rules: [
      { id: 'l3-a', rule: 'a_e /eɪ/', sound: '长 a', description: 'a 发字母本身的音，结尾 e 不发音', examples: [{ word: 'cake', zh: '蛋糕' }, { word: 'name', zh: '名字' }, { word: 'lake', zh: '湖' }, { word: 'date', zh: '日期' }, { word: 'game', zh: '游戏' }, { word: 'face', zh: '脸' }] },
      { id: 'l3-i', rule: 'i_e /aɪ/', sound: '长 i', description: 'i 发字母本身的音，结尾 e 不发音', examples: [{ word: 'kite', zh: '风筝' }, { word: 'five', zh: '五' }, { word: 'like', zh: '喜欢' }, { word: 'time', zh: '时间' }, { word: 'ride', zh: '骑' }, { word: 'bike', zh: '自行车' }] },
      { id: 'l3-o', rule: 'o_e /əʊ/', sound: '长 o', description: 'o 发字母本身的音，结尾 e 不发音', examples: [{ word: 'home', zh: '家' }, { word: 'nose', zh: '鼻子' }, { word: 'note', zh: '便条' }, { word: 'phone', zh: '电话' }, { word: 'rose', zh: '玫瑰' }, { word: 'bone', zh: '骨头' }] },
      { id: 'l3-u', rule: 'u_e /juː/', sound: '长 u', description: 'u 发字母本身的音，结尾 e 不发音', examples: [{ word: 'cute', zh: '可爱' }, { word: 'mule', zh: '骡子' }, { word: 'use', zh: '使用' }, { word: 'huge', zh: '巨大' }, { word: 'tube', zh: '管子' }, { word: 'cube', zh: '立方体' }] },
      { id: 'l3-e', rule: 'e_e /iː/', sound: '长 e', description: 'e 发字母本身的长音', examples: [{ word: 'these', zh: '这些' }, { word: 'we', zh: '我们' }, { word: 'tree', zh: '树' }, { word: 'she', zh: '她' }, { word: 'see', zh: '看见' }, { word: 'bee', zh: '蜜蜂' }] }
    ]
  },
  {
    level: 4,
    title: '辅音组合',
    subtitle: '两个或多个字母组合发一个新的音',
    color: 'orange',
    rules: [
      { id: 'l4-sh', rule: 'sh /ʃ/', sound: 'ship 的 sh', description: '舌头收圆，气息摩擦，声带不震动', examples: [{ word: 'ship', zh: '船' }, { word: 'shop', zh: '商店' }, { word: 'fish', zh: '鱼' }, { word: 'wash', zh: '洗' }, { word: 'cash', zh: '现金' }, { word: 'dish', zh: '盘子' }] },
      { id: 'l4-ch', rule: 'ch /tʃ/', sound: 'chair 的 ch', description: '舌头先顶后放，送气', examples: [{ word: 'chair', zh: '椅子' }, { word: 'cheese', zh: '奶酪' }, { word: 'beach', zh: '海滩' }, { word: 'chat', zh: '聊天' }, { word: 'chip', zh: '芯片' }, { word: 'match', zh: '比赛' }] },
      { id: 'l4-th', rule: 'th /θ/ /ð/', sound: 'think 的 th', description: '舌尖轻放在上下齿之间', examples: [{ word: 'think', zh: '想' }, { word: 'three', zh: '三' }, { word: 'this', zh: '这个' }, { word: 'that', zh: '那个' }, { word: 'thin', zh: '瘦' }, { word: 'then', zh: '然后' }] },
      { id: 'l4-wh', rule: 'wh /w/', sound: 'what 的 wh', description: 'wh 组合发 w 的音', examples: [{ word: 'what', zh: '什么' }, { word: 'when', zh: '何时' }, { word: 'why', zh: '为什么' }, { word: 'where', zh: '哪里' }, { word: 'white', zh: '白色' }, { word: 'wheel', zh: '轮子' }] },
      { id: 'l4-ph', rule: 'ph /f/', sound: 'phone 的 ph', description: 'ph 组合发 f 的音', examples: [{ word: 'phone', zh: '电话' }, { word: 'photo', zh: '照片' }, { word: 'graph', zh: '图表' }, { word: 'phrase', zh: '短语' }, { word: 'physical', zh: '身体的' }, { word: 'elephant', zh: '大象' }] },
      { id: 'l4-bl', rule: 'bl /bl/', sound: 'blue 的 bl', description: '辅音连缀，b 与 l 连读', examples: [{ word: 'blue', zh: '蓝色' }, { word: 'black', zh: '黑色' }, { word: 'blow', zh: '吹' }, { word: 'block', zh: '块' }, { word: 'blank', zh: '空白' }, { word: 'blind', zh: '盲' }] },
      { id: 'l4-cr', rule: 'cr /kr/', sound: 'cry 的 cr', description: '辅音连缀，c 与 r 连读', examples: [{ word: 'cry', zh: '哭' }, { word: 'cream', zh: '奶油' }, { word: 'cross', zh: '交叉' }, { word: 'crown', zh: '皇冠' }, { word: 'crash', zh: '碰撞' }, { word: 'create', zh: '创造' }] },
      { id: 'l4-st', rule: 'st /st/', sound: 'star 的 st', description: '辅音连缀，s 与 t 连读', examples: [{ word: 'star', zh: '星' }, { word: 'stop', zh: '停止' }, { word: 'stone', zh: '石头' }, { word: 'street', zh: '街道' }, { word: 'stand', zh: '站' }, { word: 'study', zh: '学习' }] }
    ]
  },
  {
    level: 5,
    title: '元音组合',
    subtitle: '两个元音字母组合发音',
    color: 'pink',
    rules: [
      { id: 'l5-ai', rule: 'ai /eɪ/', sound: 'rain 的 ai', description: 'ai 组合发长 a 音', examples: [{ word: 'rain', zh: '雨' }, { word: 'mail', zh: '邮件' }, { word: 'tail', zh: '尾巴' }, { word: 'wait', zh: '等待' }, { word: 'paint', zh: '油漆' }, { word: 'train', zh: '火车' }] },
      { id: 'l5-ea', rule: 'ea /iː/', sound: 'tea 的 ea', description: 'ea 组合常发长 e 音', examples: [{ word: 'tea', zh: '茶' }, { word: 'read', zh: '读' }, { word: 'sea', zh: '海' }, { word: 'leaf', zh: '叶子' }, { word: 'eat', zh: '吃' }, { word: 'team', zh: '团队' }] },
      { id: 'l5-oa', rule: 'oa /əʊ/', sound: 'boat 的 oa', description: 'oa 组合发长 o 音', examples: [{ word: 'boat', zh: '船' }, { word: 'road', zh: '路' }, { word: 'coat', zh: '外套' }, { word: 'goat', zh: '山羊' }, { word: 'soap', zh: '肥皂' }, { word: 'toast', zh: '烤面包' }] },
      { id: 'l5-oo', rule: 'oo /uː/', sound: 'moon 的 oo', description: 'oo 组合发长 u 音', examples: [{ word: 'moon', zh: '月亮' }, { word: 'book', zh: '书' }, { word: 'food', zh: '食物' }, { word: 'foot', zh: '脚' }, { word: 'room', zh: '房间' }, { word: 'soon', zh: '很快' }] },
      { id: 'l5-ou', rule: 'ou /aʊ/', sound: 'out 的 ou', description: 'ou 组合发 aʊ 音', examples: [{ word: 'out', zh: '外面' }, { word: 'house', zh: '房子' }, { word: 'cloud', zh: '云' }, { word: 'mouse', zh: '老鼠' }, { word: 'about', zh: '关于' }, { word: 'sound', zh: '声音' }] },
      { id: 'l5-ow', rule: 'ow /aʊ/ /əʊ/', sound: 'cow 的 ow', description: 'ow 组合可发 aʊ 或 əʊ', examples: [{ word: 'cow', zh: '牛' }, { word: 'down', zh: '下' }, { word: 'town', zh: '镇' }, { word: 'now', zh: '现在' }, { word: 'low', zh: '低' }, { word: 'slow', zh: '慢' }] },
      { id: 'l5-oi', rule: 'oi /ɔɪ/', sound: 'coin 的 oi', description: 'oi 组合发 ɔɪ 音', examples: [{ word: 'coin', zh: '硬币' }, { word: 'oil', zh: '油' }, { word: 'join', zh: '加入' }, { word: 'point', zh: '点' }, { word: 'voice', zh: '声音' }, { word: 'noise', zh: '噪音' }] },
      { id: 'l5-aw', rule: 'aw /ɔː/', sound: 'law 的 aw', description: 'aw 组合发长 ɔ 音', examples: [{ word: 'law', zh: '法律' }, { word: 'draw', zh: '画' }, { word: 'paw', zh: '爪子' }, { word: 'saw', zh: '看见(过去式)' }, { word: 'raw', zh: '生的' }, { word: 'dawn', zh: '黎明' }] }
    ]
  },
  {
    level: 6,
    title: '特殊规则',
    subtitle: '一些特殊的字母组合发音规则',
    color: 'teal',
    rules: [
      { id: 'l6-igh', rule: 'igh /aɪ/', sound: 'high 的 igh', description: 'igh 组合发长 i 音，gh 不发音', examples: [{ word: 'high', zh: '高' }, { word: 'night', zh: '夜晚' }, { word: 'light', zh: '光' }, { word: 'right', zh: '正确' }, { word: 'fight', zh: '战斗' }, { word: 'sight', zh: '视力' }] },
      { id: 'l6-dge', rule: 'dge /dʒ/', sound: 'judge 的 dge', description: 'dge 组合发 j 的音', examples: [{ word: 'judge', zh: '法官' }, { word: 'badge', zh: '徽章' }, { word: 'bridge', zh: '桥' }, { word: 'edge', zh: '边缘' }, { word: 'dodge', zh: '躲避' }, { word: 'fridge', zh: '冰箱' }] },
      { id: 'l6-tch', rule: 'tch /tʃ/', sound: 'match 的 tch', description: 'tch 组合发 ch 的音', examples: [{ word: 'match', zh: '比赛' }, { word: 'watch', zh: '手表' }, { word: 'catch', zh: '抓' }, { word: 'hatch', zh: '孵化' }, { word: 'patch', zh: '补丁' }, { word: 'stretch', zh: '伸展' }] },
      { id: 'l6-ck', rule: 'ck /k/', sound: 'clock 的 ck', description: 'ck 组合发 k 的音', examples: [{ word: 'clock', zh: '钟' }, { word: 'duck', zh: '鸭子' }, { word: 'black', zh: '黑' }, { word: 'sock', zh: '袜子' }, { word: 'back', zh: '后面' }, { word: 'neck', zh: '脖子' }] },
      { id: 'l6-wr', rule: 'wr /r/', sound: 'write 的 wr', description: 'wr 组合 w 不发音，只发 r', examples: [{ word: 'write', zh: '写' }, { word: 'wrong', zh: '错误' }, { word: 'wrap', zh: '包装' }, { word: 'wreck', zh: '残骸' }, { word: 'wrist', zh: '手腕' }, { word: 'wrinkle', zh: '皱纹' }] }
    ]
  }
]
