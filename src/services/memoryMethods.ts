// @ts-nocheck
/**
 * 记忆方法服务 - 为小学生提供多种记忆策略
 */

// 记忆方法类型
export interface MemoryMethod {
  type: 'phonetic' | 'association' | 'spelling' | 'root' | 'contrast' | 'scene' | 'rhyme'
  title: string
  icon: string
  description: string
  content: string
  difficulty?: 'easy' | 'medium' | 'hard'
}

// 常见谐音映射
const phoneticMap: Record<string, string> = {
  // A开头
  'apple': '阿婆(吃)苹果 → apple',
  'ant': '蚂蚁(ant)搬东西',
  'animal': '爱你摸(动物) → animal',
  'afternoon': '午后(aft)erne',
  
  // B开头
  'book': '不(看)书(book)',
  'boy': 'boy = 男孩',
  'ball': '球(ball)在弹跳',
  'bird': 'bird = 小鸟',
  'banana': ' banana 香蕉不拿那',
  'bed': '床(bed)边有个(b)',
  'box': '盒子(b)ox',
  'bus': '公交车bus',
  'butterfly': '蝴蝶(butter)fly',
  'baby': '宝贝baby',
  'back': 'back = 背部',
  
  // C开头
  'cat': '猫咪(cat)喵喵叫',
  'car': '汽车car跑得快',
  'cake': '蛋糕cake甜又香',
  'chair': '椅子(ch)air',
  'chicken': '鸡(chicken)吃米',
  'child': 'chil(d) = 孩子',
  'class': 'class = 班级',
  'clean': 'clean = 清洁',
  'clock': 'clock = 钟',
  'cloud': 'cloud = 云',
  'cold': 'cold = 冷的',
  'color': 'color = 颜色',
  'come': 'come = 来',
  'computer': 'compute(r) = 电脑',
  'cool': 'cool = 酷',
  'cut': 'cut = 切',
  
  // D开头
  'dog': '狗(dog)汪汪叫',
  'desk': '桌子(desk)学习用',
  'day': 'day = 一天',
  'do': 'do = 做',
  'door': 'door = 门',
  'drink': 'drink = 喝',
  'drive': 'drive = 驾驶',
  'dry': 'dry = 干燥',
  
  // E开头
  'egg': '鸡蛋(egg)圆又白',
  'eye': '眼睛(eye)看世界',
  'ear': '耳朵(ear)听声音',
  'eat': 'eat = 吃',
  'eight': 'eight = 8',
  'elephant': '大象(elephant)大',
  'eleven': 'eleven = 11',
  'end': 'end = 结束',
  'English': 'English = 英语',
  'even': 'even = 甚至',
  'ever': 'ever = 曾经',
  'every': 'every = 每个',
  
  // F开头
  'fish': '鱼(fish)儿水里游',
  'flower': '花(flower)儿香又美',
  'friend': '朋友(friend)一起玩',
  'father': '父亲(father)爱家庭',
  'family': '家庭(family)温暖',
  'far': 'far = 远',
  'farm': 'farm = 农场',
  'fast': 'fast = 快',
  'fat': 'fat = 胖',
  'favorite': 'favorite = 最爱',
  'find': 'find = 发现',
  'fine': 'fine = 好',
  'finish': 'finish = 完成',
  'fire': 'fire = 火',
  'first': 'first = 第一',
  'five': 'five = 5',
  'floor': 'floor = 地板',
  'fly': 'fly = 飞',
  'food': 'food = 食物',
  'foot': 'foot = 脚',
  'for': 'for = 为了',
  'fork': 'fork = 叉子',
  'four': 'four = 4',
  'free': 'free = 自由',
  'fresh': 'fresh = 新鲜',
  'Friday': 'Friday = 星期五',
  'friend': 'friend = 朋友',
  'frog': 'frog = 青蛙',
  'from': 'from = 从',
  'fruit': 'fruit = 水果',
  'full': 'full = 满',
  'fun': 'fun = 有趣',
  
  // G开头
  'girl': '女孩(girl)爱唱歌',
  'good': '好(good)东西',
  'grass': '草(grass)儿绿油油',
  'green': '绿色(green)真美丽',
  'grandfather': '爷爷(grandfather)',
  'grandmother': '奶奶(grandmother)',
  'game': 'game = 游戏',
  'garden': 'garden = 花园',
  'get': 'get = 得到',
  'give': 'give = 给',
  'glad': 'glad = 高兴',
  'glass': 'glass = 玻璃',
  'go': 'go = 去',
  'goodbye': 'goodbye = 再见',
  'grade': 'grade = 年级',
  'grand': 'grand = 宏伟',
  'grandma': 'grandma = 奶奶',
  'grandpa': 'grandpa = 爷爷',
  'grape': 'grape = 葡萄',
  'great': 'great = 伟大',
  'ground': 'ground = 地面',
  'group': 'group = 组',
  'grow': 'grow = 成长',
  'guitar': 'guitar = 吉他',
  
  // H开头
  'hand': '手(hand)来抓',
  'happy': '快乐(happy)每一天',
  'hat': '帽子(hat)戴头上',
  'head': '头(head)脑聪明',
  'hello': '你好(hello)',
  'horse': '马(horse)儿跑得快',
  'hot': '热(hot)天喝冰水',
  'house': '房子(house)温暖家',
  'hundred': 'hundred = 百',
  'hungry': 'hungry = 饿',
  'hurry': 'hurry = 匆忙',
  
  // I开头
  'ice': '冰(ice)凉凉的',
  'ice-cream': '冰淇淋(ice-cream)甜又凉',
  'in': 'in = 在...里',
  'is': 'is = 是',
  'it': 'it = 它',
  'its': 'its = 它的',
  
  // J开头
  'jump': '跳(jump)得高高的',
  'juice': '果汁(juice)好喝',
  'January': 'January = 一月',
  'July': 'July = 七月',
  'June': 'June = 六月',
  'just': 'just = 刚刚',
  
  // K开头
  'kite': '风筝(kite)飞得高',
  'key': 'key = 钥匙',
  'kill': 'kill = 杀',
  'kind': 'kind = 友善',
  'king': 'king = 国王',
  'kitchen': 'kitchen = 厨房',
  'knee': 'knee = 膝盖',
  'knife': 'knife = 刀',
  'knock': 'knock = 敲',
  'know': 'know = 知道',
  
  // L开头
  'lion': '狮子(lion)森林王',
  'love': '爱(love)在心中',
  'like': '喜欢(like)交朋友',
  'lake': '湖(lake)水清又清',
  'lamp': 'lamp = 台灯',
  'land': 'land = 土地',
  'large': 'large = 大',
  'late': 'late = 晚',
  'later': 'later = 后来',
  'laugh': 'laugh = 笑',
  'leaf': 'leaf = 叶子',
  'learn': 'learn = 学习',
  'least': 'least = 最少',
  'leave': 'leave = 离开',
  'left': 'left = 左',
  'leg': 'leg = 腿',
  'lesson': 'lesson = 课',
  'let': 'let = 让',
  'letter': 'letter = 信',
  'library': 'library = 图书馆',
  'lie': 'lie = 躺',
  'life': 'life = 生活',
  'lift': 'lift = 举起',
  'light': 'light = 灯',
  'like': 'like = 喜欢',
  'line': 'line = 线',
  'list': 'list = 列表',
  'listen': 'listen = 听',
  'little': 'little = 小',
  'live': 'live = 生活',
  'long': 'long = 长',
  'look': 'look = 看',
  'lose': 'lose = 失去',
  'lot': 'lot = 许多',
  'loud': 'loud = 大声',
  'love': 'love = 爱',
  'low': 'low = 低',
  'lunch': 'lunch = 午餐',
  
  // M开头
  'morning': '早上(morning)空气好',
  'moon': '月亮(moon)圆又亮',
  'mother': '妈妈(mother)最爱你',
  'milk': '牛奶(milk)白白香',
  'mouth': '嘴巴(mouth)笑哈哈',
  'map': 'map = 地图',
  'March': 'March = 三月',
  'mark': 'mark = 标记',
  'market': 'market = 市场',
  'marry': 'marry = 结婚',
  'match': 'match = 比赛',
  'matter': 'matter = 事情',
  'May': 'May = 五月',
  'maybe': 'maybe = 也许',
  'me': 'me = 我',
  'meal': 'meal = 餐',
  'mean': 'mean = 意味',
  'meat': 'meat = 肉',
  'meet': 'meet = 遇见',
  'meeting': 'meeting = 会议',
  'member': 'member = 成员',
  'memory': 'memory = 记忆',
  'men': 'men = 男人',
  'middle': 'middle = 中间',
  'might': 'might = 可能',
  'mile': 'mile = 英里',
  'milk': 'milk = 牛奶',
  'million': 'million = 百万',
  'mind': 'mind = 头脑',
  'mine': 'mine = 我的',
  'minute': 'minute = 分钟',
  'miss': 'miss = 想念',
  'mistake': 'mistake = 错误',
  'mix': 'mix = 混合',
  'model': 'model = 模型',
  'modern': 'modern = 现代',
  'moment': 'moment = 时刻',
  'Monday': 'Monday = 星期一',
  'money': 'money = 钱',
  'month': 'month = 月',
  'moon': 'moon = 月亮',
  'morning': 'morning = 早上',
  'mother': 'mother = 妈妈',
  'motor': 'motor = 马达',
  'mountain': 'mountain = 山',
  'mouse': 'mouse = 老鼠',
  'mouth': 'mouth = 嘴',
  'move': 'move = 移动',
  'movie': 'movie = 电影',
  'much': 'much = 多',
  'mum': 'mum = 妈妈',
  'murder': 'murder = 谋杀',
  'music': 'music = 音乐',
  'must': 'must = 必须',
  'my': 'my = 我的',
  'myself': 'myself = 我自己',
  
  // N开头
  'name': '名字(name)很重要',
  'nest': '鸟巢(nest)高高挂',
  'nose': '鼻子(nose)闻花香',
  'not': 'not = 不',
  'now': 'now = 现在',
  'nation': 'nation = 国家',
  'nature': 'nature = 自然',
  'near': 'near = 近',
  'necessary': 'necessary = 必要',
  'neck': 'neck = 脖子',
  'need': 'need = 需要',
  'neighbor': 'neighbor = 邻居',
  'never': 'never = 从不',
  'new': 'new = 新',
  'news': 'news = 新闻',
  'next': 'next = 下一个',
  'nice': 'nice = 美好',
  'night': 'night = 夜',
  'nine': 'nine = 9',
  'nineteen': 'nineteen = 19',
  'ninety': 'ninety = 90',
  'no': 'no = 不',
  'nobody': 'nobody = 没人',
  'none': 'none = 没有',
  'noon': 'noon = 中午',
  'nor': 'nor = 也不',
  'north': 'north = 北',
  'note': 'note = 笔记',
  'nothing': 'nothing = 没什么',
  'notice': 'notice = 注意',
  'November': 'November = 十一月',
  'number': 'number = 数字',
  
  // O开头
  'orange': '橙子(orange)黄又甜',
  'open': '打开(open)门和窗',
  'owl': '猫头鹰(owl)夜里忙',
  'ocean': 'ocean = 海洋',
  'October': 'October = 十月',
  'of': 'of = 的',
  'off': 'off = 关',
  'office': 'office = 办公室',
  'often': 'often = 经常',
  'oh': 'oh = 哦',
  'oil': 'oil = 油',
  'ok': 'ok = 好',
  'old': 'old = 老',
  'on': 'on = 在...上',
  'once': 'once = 一次',
  'one': 'one = 一',
  'only': 'only = 只有',
  'or': 'or = 或者',
  'order': 'order = 订单',
  'other': 'other = 其他',
  'our': 'our = 我们的',
  'out': 'out = 外',
  'outside': 'outside = 外面',
  'over': 'over = 结束',
  'own': 'own = 自己的',
  
  // P开头
  'pen': '钢笔(pen)写好字',
  'pencil': '铅笔(pencil)画图画',
  'pizza': '披萨(pizza)香又脆',
  'page': 'page = 页',
  'paint': 'paint = 画',
  'pair': 'pair = 双',
  'palace': 'palace = 宫殿',
  'pale': 'pale = 苍白',
  'pancake': 'pancake = 煎饼',
  'pants': 'pants = 裤子',
  'paper': 'paper = 纸',
  'parent': 'parent = 父母',
  'park': 'park = 公园',
  'part': 'part = 部分',
  'party': 'party = 派对',
  'pass': 'pass = 通过',
  'past': 'past = 过去',
  'path': 'path = 小路',
  'pause': 'pause = 暂停',
  'pay': 'pay = 付钱',
  'peace': 'peace = 和平',
  'peaceful': 'peaceful = 和平',
  'peach': 'peach = 桃',
  'pear': 'pear = 梨',
  'people': 'people = 人们',
  'perfect': 'perfect = 完美',
  'perhaps': 'perhaps = 也许',
  'person': 'person = 人',
  'personal': 'personal = 个人',
  'pet': 'pet = 宠物',
  'phone': 'phone = 电话',
  'photo': 'photo = 照片',
  'piano': 'piano = 钢琴',
  'pick': 'pick = 摘',
  'picnic': 'picnic = 野餐',
  'picture': 'picture = 图片',
  'pie': 'pie = 派',
  'piece': 'piece = 片',
  'pig': 'pig = 猪',
  'pillow': 'pillow = 枕头',
  'pink': 'pink = 粉红',
  'pioneer': 'pioneer = 先驱',
  'pity': 'pity = 遗憾',
  'pizza': 'pizza = 披萨',
  'place': 'place = 地方',
  'plain': 'plain = 平原',
  'plan': 'plan = 计划',
  'plane': 'plane = 飞机',
  'planet': 'planet = 行星',
  'plant': 'plant = 植物',
  'plastic': 'plastic = 塑料',
  'plate': 'plate = 盘子',
  'play': 'play = 玩',
  'player': 'player = 球员',
  'please': 'please = 请',
  'pleased': 'pleased = 高兴',
  'plenty': 'plenty = 充足',
  'pocket': 'pocket = 口袋',
  'poem': 'poem = 诗',
  'poet': 'poet = 诗人',
  'point': 'point = 点',
  'poison': 'poison = 毒',
  'police': 'police = 警察',
  'policeman': 'policeman = 警察',
  'polite': 'polite = 有礼貌',
  'pond': 'pond = 池塘',
  'pool': 'pool = 池',
  'poor': 'poor = 穷',
  'pop': 'pop = 流行',
  'population': 'population = 人口',
  'pork': 'pork = 猪肉',
  'porridge': 'porridge = 粥',
  'possible': 'possible = 可能',
  'post': 'post = 邮寄',
  'postcard': 'postcard = 明信片',
  'potato': 'potato = 土豆',
  'pound': 'pound = 磅',
  'pour': 'pour = 倒',
  'power': 'power = 力量',
  'powerful': 'powerful = 强大',
  'praise': 'praise = 表扬',
  'prepare': 'prepare = 准备',
  'present': 'present = 礼物',
  'pretty': 'pretty = 漂亮',
  'prevent': 'prevent = 阻止',
  'price': 'price = 价格',
  'pride': 'pride = 自豪',
  'primary': 'primary = 主要',
  'print': 'print = 打印',
  'prison': 'prison = 监狱',
  'prisoner': 'prisoner = 囚犯',
  'prize': 'prize = 奖',
  'probably': 'probably = 可能',
  'problem': 'problem = 问题',
  'produce': 'produce = 生产',
  'program': 'program = 程序',
  'project': 'project = 项目',
  'promise': 'promise = 承诺',
  'pronounce': 'pronounce = 发音',
  'pronunciation': 'pronunciation = 发音',
  'proper': 'proper = 适当',
  'protect': 'protect = 保护',
  'proud': 'proud = 自豪',
  'prove': 'prove = 证明',
  'provide': 'provide = 提供',
  'public': 'public = 公共',
  'pull': 'pull = 拉',
  'punish': 'punish = 惩罚',
  'pupil': 'pupil = 学生',
  'purple': 'purple = 紫',
  'purpose': 'purpose = 目的',
  'push': 'push = 推',
  'put': 'put = 放',
  
  // Q开头
  'queen': '女王(queen)高高坐',
  'question': 'question = 问题',
  'quick': 'quick = 快',
  'quickly': 'quickly = 快地',
  'quiet': 'quiet = 安静',
  'quite': 'quite = 相当',
  
  // R开头
  'rabbit': '兔子(rabbit)跳跳跳',
  'rain': '雨(rain)天要带伞',
  'rainbow': '彩虹(rainbow)真美丽',
  'red': '红色(red)像苹果',
  'rice': '米饭(rice)香喷喷',
  'river': '河流(river)长又长',
  'robot': '机器人(robot)真神奇',
  'race': 'race = 赛跑',
  'radio': 'radio = 收音机',
  'railway': 'railway = 铁路',
  'rainy': 'rainy = 下雨',
  'raise': 'raise = 举起',
  'rank': 'rank = 排名',
  'rapid': 'rapid = 快',
  'rather': 'rather = 相当',
  'reach': 'reach = 到达',
  'read': 'read = 读',
  'ready': 'ready = 准备好',
  'real': 'real = 真实',
  'realize': 'realize = 实现',
  'really': 'really = 真正',
  'reason': 'reason = 理由',
  'receive': 'receive = 收到',
  'recent': 'recent = 最近',
  'record': 'record = 记录',
  'reduce': 'reduce = 减少',
  'reform': 'reform = 改革',
  'refuse': 'refuse = 拒绝',
  'regard': 'regard = 关心',
  'region': 'region = 地区',
  'regret': 'regret = 遗憾',
  'relation': 'relation = 关系',
  'remain': 'remain = 保持',
  'remember': 'remember = 记得',
  'repair': 'repair = 修理',
  'repeat': 'repeat = 重复',
  'report': 'report = 报告',
  'republic': 'republic = 共和国',
  'request': 'request = 请求',
  'require': 'require = 需要',
  'research': 'research = 研究',
  'resource': 'resource = 资源',
  'respect': 'respect = 尊敬',
  'rest': 'rest = 休息',
  'result': 'result = 结果',
  'return': 'return = 返回',
  'review': 'review = 复习',
  'revolution': 'revolution = 革命',
  'rich': 'rich = 富',
  'ride': 'ride = 骑',
  'right': 'right = 右/正确',
  'ring': 'ring = 戒指',
  'rise': 'rise = 升起',
  'risk': 'risk = 风险',
  'road': 'road = 路',
  'roast': 'roast = 烤',
  'rock': 'rock = 摇滚',
  'role': 'role = 角色',
  'roll': 'roll = 滚动',
  'roof': 'roof = 屋顶',
  'room': 'room = 房间',
  'root': 'root = 根',
  'rope': 'rope = 绳子',
  'rose': 'rose = 玫瑰',
  'rotten': 'rotten = 腐烂',
  'rough': 'rough = 粗糙',
  'round': 'round = 圆',
  'route': 'route = 路线',
  'row': 'row = 行',
  'royal': 'royal = 皇家',
  'rubber': 'rubber = 橡胶',
  'rubbish': 'rubbish = 垃圾',
  'rude': 'rude = 粗鲁',
  'rule': 'rule = 规则',
  'ruler': 'ruler = 尺',
  'run': 'run = 跑',
  'rush': 'rush = 冲',
  
  // S开头
  'sun': '太阳(sun)红彤彤',
  'star': '星星(star)亮晶晶',
  'school': '学校(school)学习忙',
  'sea': '大海(sea)蓝又蓝',
  'sheep': '绵羊(sheep)白又软',
  'ship': '轮船(ship)海上行',
  'shoes': '鞋子(shoes)真漂亮',
  'short': '短的(short)矮个子',
  'sick': '生病(sick)要吃药',
  'side': 'side = 边',
  'sight': 'sight = 视力',
  'sign': 'sign = 标记',
  'silk': 'silk = 丝绸',
  'silly': 'silly = 傻',
  'silver': 'silver = 银',
  'simple': 'simple = 简单',
  'since': 'since = 以来',
  'sing': 'sing = 唱',
  'singer': 'singer = 歌手',
  'single': 'single = 单个',
  'sink': 'sink = 下沉',
  'sir': 'sir = 先生',
  'sister': 'sister = 姐妹',
  'sit': 'sit = 坐',
  'situation': 'situation = 情况',
  'six': 'six = 6',
  'sixteen': 'sixteen = 16',
  'sixth': 'sixth = 第六',
  'sixty': 'sixty = 60',
  'size': 'size = 尺寸',
  'skirt': 'skirt = 裙子',
  'sky': 'sky = 天空',
  'slave': 'slave = 奴隶',
  'sleep': 'sleep = 睡',
  'sleepy': 'sleepy = 困',
  'slice': 'slice = 片',
  'slide': 'slide = 滑',
  'slight': 'slight = 轻微',
  'slip': 'slip = 滑倒',
  'slow': 'slow = 慢',
  'slowly': 'slowly = 慢地',
  'small': 'small = 小',
  'smart': 'smart = 聪明',
  'smell': 'smell = 闻',
  'smile': 'smile = 微笑',
  'smoke': 'smoke = 烟',
  'smooth': 'smooth = 平滑',
  'snake': 'snake = 蛇',
  'snow': 'snow = 雪',
  'snowy': 'snowy = 下雪',
  'so': 'so = 如此',
  'soap': 'soap = 肥皂',
  'social': 'social = 社会',
  'society': 'society = 社会',
  'sock': 'sock = 袜子',
  'sofa': 'sofa = 沙发',
  'soft': 'soft = 软',
  'soil': 'soil = 土壤',
  'soldier': 'soldier = 士兵',
  'solid': 'solid = 固体',
  'some': 'some = 一些',
  'somebody': 'somebody = 某人',
  'somehow': 'somehow = 不知怎么',
  'someone': 'someone = 某人',
  'something': 'something = 某事',
  'sometimes': 'sometimes = 有时',
  'somewhere': 'somewhere = 某处',
  'son': 'son = 儿子',
  'song': 'song = 歌曲',
  'soon': 'soon = 不久',
  'sorrow': 'sorrow = 悲伤',
  'sorry': 'sorry = 对不起',
  'sort': 'sort = 分类',
  'sought': 'sought = seek的过去式',
  'sound': 'sound = 声音',
  'soup': 'soup = 汤',
  'source': 'source = 来源',
  'south': 'south = 南',
  'southern': 'southern = 南方的',
  'space': 'space = 空间',
  'spare': 'spare = 空闲',
  'speak': 'speak = 说话',
  'speaker': 'speaker = 演讲者',
  'special': 'special = 特殊',
  'speech': 'speech = 演讲',
  'speed': 'speed = 速度',
  'spell': 'spell = 拼写',
  'spelling': 'spelling = 拼写',
  'spend': 'spend = 花费',
  'spirit': 'spirit = 精神',
  'spiritual': 'spiritual = 精神',
  'spit': 'spit = 吐',
  'split': 'split = 分裂',
  'spoil': 'spoil = 宠坏',
  'spoon': 'spoon = 勺',
  'sport': 'sport = 运动',
  'spot': 'spot = 点',
  'spread': 'spread = 传播',
  'spring': 'spring = 春天',
  'spy': 'spy = 间谍',
  'square': 'square = 正方形',
  'squeeze': 'squeeze = 挤',
  'stable': 'stable = 稳定',
  'stadium': 'stadium = 体育场',
  'staff': 'staff = 员工',
  'stage': 'stage = 阶段',
  'stair': 'stair = 楼梯',
  'stake': 'stake = 赌注',
  'stamp': 'stamp = 邮票',
  'stand': 'stand = 站',
  'standard': 'standard = 标准',
  'star': '星星(star)亮晶晶',
  'stare': 'stare = 盯着',
  'start': 'start = 开始',
  'state': 'state = 州',
  'station': 'station = 站',
  'statue': 'statue = 雕像',
  'status': 'status = 地位',
  'stay': 'stay = 停留',
  'steady': 'steady = 稳定',
  'steal': 'steal = 偷',
  'steam': 'steam = 蒸汽',
  'steel': 'steel = 钢',
  'steep': 'steep = 陡峭',
  'step': 'step = 步',
  'stick': 'stick = 棍',
  'still': 'still = 仍然',
  'stir': 'stir = 搅拌',
  'stock': 'stock = 股票',
  'stomach': 'stomach = 胃',
  'stone': 'stone = 石',
  'stop': 'stop = 停',
  'store': 'store = 商店',
  'storm': 'storm = 风暴',
  'story': 'story = 故事',
  'straight': 'straight = 直',
  'strain': 'strain = 拉紧',
  'strange': 'strange = 奇怪',
  'stranger': 'stranger = 陌生人',
  'stream': 'stream = 溪',
  'street': 'street = 街道',
  'strength': 'strength = 力量',
  'stress': 'stress = 压力',
  'strict': 'strict = 严格',
  'strike': 'strike = 打击',
  'string': 'string = 线',
  'strip': 'strip = 剥夺',
  'strong': 'strong = 强',
  'strongly': 'strongly = 强地',
  'struggle': 'struggle = 斗争',
  'student': 'student = 学生',
  'studio': 'studio = 工作室',
  'study': 'study = 学习',
  'stuff': 'stuff = 材料',
  'stupid': 'stupid = 笨',
  'style': 'style = 风格',
  'subject': 'subject = 科目',
  'substance': 'substance = 物质',
  'succeed': 'succeed = 成功',
  'success': 'success = 成功',
  'successful': 'successful = 成功',
  'such': 'such = 这样',
  'suck': 'suck = 吸',
  'sudden': 'sudden = 突然',
  'suddenly': 'suddenly = 突然',
  'suffer': 'suffer = 受苦',
  'sufficient': 'sufficient = 足够',
  'sugar': 'sugar = 糖',
  'suggest': 'suggest = 建议',
  'suit': 'suit = 套装',
  'suitable': 'suitable = 适合',
  'summer': 'summer = 夏天',
  'Sunday': 'Sunday = 星期日',
  'sunny': 'sunny = 阳光',
  'supper': 'supper = 晚餐',
  'supply': 'supply = 供应',
  'support': 'support = 支持',
  'suppose': 'suppose = 假设',
  'sure': 'sure = 确定',
  'surface': 'surface = 表面',
  'surprise': 'surprise = 惊讶',
  'sweater': 'sweater = 毛衣',
  'sweet': 'sweet = 甜',
  'swim': 'swim = 游泳',
  
  // T开头
  'table': '桌子(table)学习用',
  'teacher': '老师(teacher)教知识',
  'tiger': '老虎(tiger)很威武',
  'tree': '树(tree)高又大',
  'train': '火车(train)跑得快',
  'TV': '电视(TV)真好看',
  'tail': 'tail = 尾巴',
  'take': 'take = 拿',
  'tale': 'tale = 故事',
  'talk': 'talk = 谈话',
  'tall': 'tall = 高',
  'tank': 'tank = 坦克',
  'tape': 'tape = 磁带',
  'task': 'task = 任务',
  'taste': 'taste = 品尝',
  'tax': 'tax = 税',
  'taxi': 'taxi = 出租车',
  'tea': 'tea = 茶',
  'teach': 'teach = 教',
  'team': 'team = 队',
  'tear': 'tear = 眼泪',
  'technical': 'technical = 技术',
  'technique': 'technique = 技术',
  'technology': 'technology = 技术',
  'teenager': 'teenager = 青少年',
  'telephone': 'telephone = 电话',
  'television': 'television = 电视',
  'tell': 'tell = 告诉',
  'ten': 'ten = 十',
  'tennis': 'tennis = 网球',
  'tense': 'tense = 时态',
  'tent': 'tent = 帐篷',
  'term': 'term = 学期',
  'terrible': 'terrible = 可怕',
  'test': 'test = 测试',
  'text': 'text = 文本',
  'than': 'than = 比',
  'thank': 'thank = 感谢',
  'that': 'that = 那',
  'the': 'the = 定冠词',
  'theatre': 'theatre = 剧院',
  'their': 'their = 他们的',
  'them': 'them = 他们',
  'themselves': 'themselves = 他们自己',
  'then': 'then = 然后',
  'there': 'there = 那里',
  'these': 'these = 这些',
  'they': 'they = 他们',
  'thick': 'thick = 厚',
  'thief': 'thief = 贼',
  'thin': 'thin = 薄/瘦',
  'thing': 'thing = 东西',
  'think': 'think = 想',
  'third': 'third = 第三',
  'thirteen': 'thirteen = 13',
  'thirty': 'thirty = 30',
  'this': 'this = 这',
  'those': 'those = 那些',
  'though': 'though = 虽然',
  'thought': 'thought = 想法',
  'thousand': 'thousand = 千',
  'thread': 'thread = 线',
  'three': 'three = 三',
  'through': 'through = 通过',
  'throughout': 'throughout = 遍及',
  'throw': 'throw = 扔',
  'Thursday': 'Thursday = 星期四',
  'thus': 'thus = 因此',
  'ticket': 'ticket = 票',
  'tidy': 'tidy = 整洁',
  'tie': 'tie = 领带',
  'tight': 'tight = 紧',
  'till': 'till = 直到',
  'time': 'time = 时间',
  'tiny': 'tiny = 极小',
  'tire': 'tire = 疲劳',
  'tired': 'tired = 累',
  'title': 'title = 标题',
  'to': 'to = 到',
  'tobacco': 'tobacco = 烟草',
  'today': 'today = 今天',
  'together': 'together = 一起',
  'toilet': 'toilet = 厕所',
  'tomato': 'tomato = 西红柿',
  'tomorrow': 'tomorrow = 明天',
  'tone': 'tone = 音调',
  'tongue': 'tongue = 舌头',
  'tonight': 'tonight = 今晚',
  'too': 'too = 也',
  'took': 'took = take的过去式',
  'tool': 'tool = 工具',
  'tooth': 'tooth = 牙齿',
  'top': 'top = 顶部',
  'topic': 'topic = 话题',
  'total': 'total = 总计',
  'touch': 'touch = 触摸',
  'tough': 'tough = 艰难',
  'tour': 'tour = 旅行',
  'tourist': 'tourist = 游客',
  'toward': 'toward = 向',
  'towards': 'towards = 向',
  'tower': 'tower = 塔',
  'town': 'town = 城镇',
  'toy': 'toy = 玩具',
  'track': 'track = 轨道',
  'trade': 'trade = 贸易',
  'tradition': 'tradition = 传统',
  'traditional': 'traditional = 传统',
  'traffic': 'traffic = 交通',
  'training': 'training = 训练',
  'translate': 'translate = 翻译',
  'translation': 'translation = 翻译',
  'travel': 'travel = 旅行',
  'treat': 'treat = 对待',
  'treatment': 'treatment = 治疗',
  'trend': 'trend = 趋势',
  'trial': 'trial = 审判',
  'trick': 'trick = 恶作剧',
  'trip': 'trip = 旅行',
  'troop': 'troop = 部队',
  'trouble': 'trouble = 麻烦',
  'trousers': 'trousers = 裤子',
  'truck': 'truck = 卡车',
  'true': 'true = 真',
  'truly': 'truly = 真正',
  'trust': 'trust = 信任',
  'truth': 'truth = 真相',
  'try': 'try = 试',
  'Tuesday': 'Tuesday = 星期二',
  'turn': 'turn = 转',
  'twelve': 'twelve = 12',
  'twenty': 'twenty = 20',
  'two': 'two = 二',
  'type': 'type = 类型',
  'typical': 'typical = 典型',
  
  // U开头
  'umbrella': '雨伞(umbrella)挡风雨',
  'under': 'under = 在...下',
  'understand': 'understand = 理解',
  'unit': 'unit = 单位',
  'unite': 'unite = 联合',
  'united': 'united = 联合',
  'universe': 'universe = 宇宙',
  'university': 'university = 大学',
  'unknown': 'unknown = 未知',
  'unless': 'unless = 除非',
  'unlike': 'unlike = 不同',
  'until': 'until = 直到',
  'up': 'up = 上',
  'upon': 'upon = 在...上',
  'upper': 'upper = 较高',
  'upset': 'upset = 心烦',
  'upstairs': 'upstairs = 楼上',
  'us': 'us = 我们',
  'use': 'use = 使用',
  'used': 'used = 用过',
  'useful': 'useful = 有用',
  'usual': 'usual = 通常',
  'usually': 'usually = 通常',
  
  // V开头
  'vegetable': '蔬菜(vegetable)营养好',
  'very': 'very = 非常',
  'video': 'video = 视频',
  'view': 'view = 视图',
  'village': 'village = 村庄',
  'violin': 'violin = 小提琴',
  'virtue': 'virtue = 美德',
  'virus': 'virus = 病毒',
  'vision': 'vision = 视野',
  'visit': 'visit = 访问',
  'visitor': 'visitor = 游客',
  'vocabulary': 'vocabulary = 词汇',
  'voice': 'voice = 声音',
  'volleyball': 'volleyball = 排球',
  'volunteer': 'volunteer = 志愿者',
  'vote': 'vote = 投票',
  
  // W开头
  'water': '水(water)生命源',
  'watch': '手表(watch)看时间',
  'white': '白色(white)像白云',
  'window': '窗户(window)明亮亮',
  'woman': '女人(woman)真伟大',
  'wonderful': '精彩的(wonderful)',
  'world': '世界(world)真大呀',
  'wait': 'wait = 等待',
  'wake': 'wake = 醒来',
  'walk': 'walk = 走',
  'wall': 'wall = 墙',
  'wallet': 'wallet = 钱包',
  'want': 'want = 想要',
  'war': 'war = 战争',
  'warm': 'warm = 温暖',
  'warn': 'warn = 警告',
  'wash': 'wash = 洗',
  'waste': 'waste = 浪费',
  'wave': 'wave = 波浪',
  'way': 'way = 方式',
  'we': 'we = 我们',
  'weak': 'weak = 弱',
  'wealth': 'wealth = 财富',
  'wear': 'wear = 穿',
  'weather': 'weather = 天气',
  'website': 'website = 网站',
  'Wednesday': 'Wednesday = 星期三',
  'week': 'week = 周',
  'weekend': 'weekend = 周末',
  'weigh': 'weigh = 称重',
  'weight': 'weight = 重量',
  'welcome': 'welcome = 欢迎',
  'well': 'well = 好',
  'west': 'west = 西',
  'western': 'western = 西方的',
  'wet': 'wet = 湿',
  'whale': 'whale = 鲸',
  'what': 'what = 什么',
  'whatever': 'whatever = 无论',
  'wheat': 'wheat = 小麦',
  'wheel': 'wheel = 轮子',
  'when': 'when = 当',
  'where': 'where = 哪里',
  'whether': 'whether = 是否',
  'which': 'which = 哪个',
  'while': 'while = 当',
  'who': 'who = 谁',
  'whole': 'whole = 整个',
  'whom': 'whom = 谁',
  'whose': 'whose = 谁的',
  'why': 'why = 为什么',
  'wide': 'wide = 宽',
  'wife': 'wife = 妻子',
  'wild': 'wild = 野',
  'will': 'will = 将',
  'win': 'win = 赢',
  'wind': 'wind = 风',
  'wine': 'wine = 葡萄酒',
  'wing': 'wing = 翅膀',
  'winner': 'winner = 获胜者',
  'winter': 'winter = 冬天',
  'wipe': 'wipe = 擦',
  'wire': 'wire = 电线',
  'wise': 'wise = 聪明',
  'wish': 'wish = 希望',
  'with': 'with = 和',
  'within': 'within = 在内',
  'without': 'without = 没有',
  'wonder': 'wonder = 惊奇',
  'wood': 'wood = 木头',
  'wooden': 'wooden = 木制',
  'wool': 'wool = 羊毛',
  'word': 'word = 单词',
  'work': 'work = 工作',
  'worker': 'worker = 工人',
  'worm': 'worm = 虫',
  'worried': 'worried = 担心',
  'worry': 'worry = 担心',
  'worse': 'worse = 更糟',
  'worst': 'worst = 最糟',
  'worth': 'worth = 值得',
  'would': 'would = 将',
  'wound': 'wound = 伤口',
  'write': 'write = 写',
  'writer': 'writer = 作家',
  'wrong': 'wrong = 错误',
  
  // X Y Z
  'year': 'year = 年',
  'yellow': 'yellow = 黄色',
  'yes': 'yes = 是',
  'yesterday': 'yesterday = 昨天',
  'yet': 'yet = 还',
  'you': 'you = 你',
  'young': 'young = 年轻',
  'your': 'your = 你的',
  'yours': 'yours = 你的',
  'yourself': 'yourself = 你自己',
  'zero': 'zero = 零',
  'zoo': 'zoo = 动物园',
  'zebra': 'zebra = 斑马',
}

// 联想记忆场景
const associationScenes: Record<string, string[]> = {
  // 动物类
  animal: ['在动物园里', '和动物朋友玩', '观察动物特点'],
  pet: ['在家里照顾宠物', '和宠物散步', '给宠物喂食'],
  wild: ['在森林里', '在大自然中', '观察野生动物'],
  
  // 食物类
  fruit: ['在水果店', '吃水果时', '制作水果沙拉'],
  vegetable: ['在菜市场', '做饭时', '吃蔬菜的好处'],
  food: ['在餐厅', '自己做饭', '野餐时'],
  
  // 自然类
  nature: ['在公园里', '观察大自然', '户外活动'],
  weather: ['每天出门前', '看天气预报', '不同的天气'],
  season: ['不同季节的变化', '季节性活动', '四季的特点'],
  
  // 学校类
  school: ['在学校里', '上课时', '和同学相处'],
  subject: ['学习不同科目', '做作业', '考试时'],
  classroom: ['在教室里', '听课', '回答问题'],
  
  // 家庭类
  family: ['在家里', '和家人相处', '家庭活动'],
  room: ['在不同房间', '整理房间', '家居生活'],
  home: ['在家里', '回家的感觉', '温馨的家'],
  
  // 动作类
  action: ['做运动时', '日常活动中', '学习新技能'],
  hobby: ['发展爱好', '休闲时光', '享受兴趣'],
  
  // 情感类
  emotion: ['表达感受', '理解情绪', '与朋友相处'],
  
  // 时间类
  time: ['看时间', '做计划', '时间管理'],
  day: ['一天的生活', '日常安排', '特殊的日子'],
}

// 生成自然拼读记忆法
function generateSpellingMethod(word: string): MemoryMethod {
  const vowels = ['a', 'e', 'i', 'o', 'u']
  const consonants = 'bcdfghjklmnpqrstvwxyz'
  
  let pattern = ''
  let tip = ''
  
  // 分析音节
  const letters = word.toLowerCase().split('')
  const syllablePattern = letters.map(letter => {
    if (vowels.includes(letter)) return 'V' // 元音
    return 'C' // 辅音
  }).join('')
  
  // 简单模式识别
  if (word.length <= 3) {
    pattern = '短单词，多读几遍就记住啦！'
    tip = '小单词不用怕，多读就能记住它！'
  } else if (word.endsWith('tion') || word.endsWith('sion')) {
    pattern = '结尾有 -tion 或 -sion，通常读作"深"'
    tip = 'tion结尾像"神"，一起读：t-i-o-n = 神~'
  } else if (word.endsWith('ing')) {
    pattern = '结尾有 -ing，表示"正在做某事"'
    tip = 'ing-ing 表示进行时，正在做事情'
  } else if (word.endsWith('ed')) {
    pattern = '结尾有 -ed，表示"已经做了"'
    tip = 'ed-ed 表示过去式，已经发生过'
  } else if (word.endsWith('ly')) {
    pattern = '结尾有 -ly，变成副词'
    tip = 'quick + ly = quickly 快地'
  } else if (word.startsWith('un') || word.startsWith('dis') || word.startsWith('re')) {
    const prefix = word.substring(0, 2)
    const prefixes: Record<string, string> = {
      'un': '不/相反',
      'dis': '不/相反',
      're': '再/重新'
    }
    pattern = `开头有 "${prefix}" 表示"${prefixes[prefix] || '特殊含义'}"`
    tip = `unhappy = 不快乐，un-表示相反`
  } else {
    // 尝试找元音+辅音模式
    const vowelCount = letters.filter(l => vowels.includes(l)).length
    const consonantCount = letters.filter(l => consonants.includes(l)).length
    
    if (vowelCount >= 2) {
      pattern = `这个词有 ${vowelCount} 个元音字母，发音会比较丰富`
      tip = '元音多，单词发音会更饱满'
    } else {
      pattern = '这个词辅音比较多，发音要干脆利落'
      tip = '辅音多，像敲鼓一样干脆'
    }
  }
  
  return {
    type: 'spelling',
    title: '🔤 自然拼读法',
    icon: '🔤',
    description: '根据字母和发音规律记忆',
    content: `📝 **拼写规律**：${pattern}\n\n💡 **小技巧**：${tip}\n\n🎯 **练习**：把这个单词读 ${Math.ceil(word.length / 2)} 遍，边读边用手指在空中写出来！`,
    difficulty: 'medium'
  }
}

// 生成谐音记忆法
function generatePhoneticMethod(word: string): MemoryMethod {
  const lowerWord = word.toLowerCase()
  
  // 查找预设谐音
  for (const [key, value] of Object.entries(phoneticMap)) {
    if (lowerWord === key || lowerWord.startsWith(key + ' ')) {
      return {
        type: 'phonetic',
        title: '🔊 谐音记忆法',
        icon: '🔊',
        description: '用有趣的中文谐音帮助记忆发音',
        content: `🎵 **谐音**：${value}\n\n🎯 **练习**：先读中文谐音，再读英文单词，对比一下它们的发音有多像！`,
        difficulty: 'easy'
      }
    }
  }
  
  // 自动生成简单谐音
  const firstLetter = lowerWord[0]
  const vowelSound = lowerWord.match(/[aeiou]/)?.[0] || ''
  const rhymeWord = getRhymeWord(firstLetter, vowelSound)
  
  return {
    type: 'phonetic',
    title: '🔊 谐音记忆法',
    icon: '🔊',
    description: '用有趣的中文谐音帮助记忆发音',
    content: `🎵 **谐音技巧**：\n- 这个单词以 **${firstLetter}** 开头\n- 发音像 "${rhymeWord}" \n\n💡 **记忆口诀**：\n看到 **${word}**，就想到 **"${rhymeWord}"** \n\n🎯 **练习**：大声读 ${word} 三遍，感受它的节奏！`,
    difficulty: 'easy'
  }
}

// 获取押韵词
function getRhymeWord(firstLetter: string, vowel: string): string {
  const rhymes: Record<string, string> = {
    'a': '啊',
    'e': '鹅',
    'i': '爱',
    'o': '哦',
    'u': '乌',
    'b': '不',
    'c': '可',
    'd': '的',
    'f': '福',
    'g': '歌',
    'h': '好',
    'j': '家',
    'k': '可',
    'l': '乐',
    'm': '妈',
    'n': '呢',
    'p': '扑',
    'q': '去',
    'r': '啊',
    's': '四',
    't': '特',
    'v': '舞',
    'w': '屋',
    'x': '西',
    'y': '呀',
    'z': '子'
  }
  return rhymes[firstLetter] || '啊'
}

// 生成联想记忆法
function generateAssociationMethod(word: string, wordData?: any): MemoryMethod {
  const category = wordData?.topicCategory || wordData?.gradeLevel?.toString() || 'common'
  
  // 查找相关场景
  let scenes: string[] = []
  for (const [key, value] of Object.entries(associationScenes)) {
    if (category.includes(key) || key.includes(category)) {
      scenes = value as string[]
      break
    }
  }
  
  if (scenes.length === 0) {
    scenes = [
      '想象你在使用这个词的场景',
      '把这个词和喜欢的东西联系起来',
      '编一个小故事记住它'
    ]
  }
  
  const scene = scenes[Math.floor(Math.random() * scenes.length)]
  
  return {
    type: 'association',
    title: '🎨 联想记忆法',
    icon: '🎨',
    description: '通过图像和情景联想记忆',
    content: `🌟 **联想场景**：${scene}\n\n💭 **想象练习**：\n1. 闭上眼睛，想象 ${scene} 的画面\n2. 在这个场景中，你会怎么使用 **${word}**？\n3. 把这个画面记在脑海里！\n\n🎯 **小任务**：试着用 **${word}** 说一句话，描述你想象的那个场景。`,
    difficulty: 'easy'
  }
}

// 生成场景记忆法
function generateSceneMethod(word: string, examples?: any[]): MemoryMethod {
  const firstExample = examples && examples.length > 0 ? examples[0] : null
  const exampleEn = firstExample?.en || `I can use ${word}`
  const exampleZh = firstExample?.zh || `我会用 ${word}`
  
  return {
    type: 'scene',
    title: '📖 场景记忆法',
    icon: '📖',
    description: '在真实生活场景中使用记忆',
    content: `🎬 **真实场景**：\n\n📝 **例句**：${exampleEn}\n   翻译：${exampleZh}\n\n🌟 **如何记忆**：\n1. 想象一个你生活中会出现这个词的场景\n2. 把例句变成你自己的话\n3. 试着用这个词描述今天发生的事\n\n💡 **小提示**：在真实生活中使用过的单词，记得最牢！`,
    difficulty: 'medium'
  }
}

// 生成口诀记忆法
function generateRhymeMethod(word: string): MemoryMethod {
  const firstLetter = word[0].toUpperCase()
  
  // 生成简单的押韵口诀
  const rhymes: Record<string, string> = {
    'A': `${word} ${word} 真伟大，阿姨(阿姨)都爱它！`,
    'B': `${word} ${word} 像本书，不(b)读你就输(book)！`,
    'C': `${word} ${word} 咔咔响，可(c)乐(cola)真难忘！`,
    'D': `${word} ${word} 咚咚咚，的(d)士带你行！`,
    'E': `${word} ${word} 笑呵呵，饿了(e)就要吃！`,
    'F': `${word} ${word} 飞呀飞，风(f)儿吹！`,
    'G': `${word} ${word} 嘎嘎叫，大哥(g)好！`,
    'H': `${word} ${word} 哈哈笑，好(h)开心！`,
    'I': `${word} ${word} 我爱它，我就是(i)最棒的！`,
    'J': `${word} ${word} 咚咚咚，姐(jie)姐真棒！`,
    'K': `${word} ${word} 酷酷的，可(k)以的！`,
    'L': `${word} ${word} 笑哈哈，乐(l)一乐！`,
    'M': `${word} ${word} 喵喵喵，妈(m)妈好！`,
    'N': `${word} ${word} 哈哈哈，能(n)学会！`,
    'O': `${word} ${word} 哦哦哦，我(o)会的！`,
    'P': `${word} ${word} 砰砰砰，怕(p)什么！`,
    'Q': `${word} ${word} 悄悄的，去(q)看看！`,
    'R': `${word} ${word} 跑跑跑，啊(r)！`,
    'S': `${word} ${word} 思思思，是(s)的！`,
    'T': `${word} ${word} 踢踢踢，特(t)别棒！`,
    'U': `${word} ${word} 呜呜呜，你(u)真棒！`,
    'V': `${word} ${word} 微微笑，维(v)生素！`,
    'W': `${word} ${word} 呜呜呜，我(w)会的！`,
    'X': `${word} ${word} 嘻嘻嘻，学(x)一学！`,
    'Y': `${word} ${word} 呀呀呀，why(为什么)呀？`,
    'Z': `${word} ${word} 滋滋滋，字(z)真棒！`
  }
  
  const rhyme = rhymes[firstLetter] || `${word} ${word} 真棒！记住它，很简单！`
  
  return {
    type: 'rhyme',
    title: '🎵 口诀记忆法',
    icon: '🎵',
    description: '通过顺口溜和小歌谣记忆',
    content: `🎤 **记忆口诀**：\n${rhyme}\n\n📝 **使用方法**：\n1. 先读一遍口诀，感受节奏\n2. 大声朗读3遍\n3. 试着自己改编口诀\n\n🎯 **小挑战**：能不能用 **${word}** 编一个你自己的口诀？`,
    difficulty: 'easy'
  }
}

// 主函数：为一个单词生成多种记忆方法
export function generateMemoryMethods(word: string, wordData?: any): MemoryMethod[] {
  const methods: MemoryMethod[] = []
  
  // 1. 谐音记忆法（最简单有趣，适合小学生）
  methods.push(generatePhoneticMethod(word))
  
  // 2. 联想记忆法
  methods.push(generateAssociationMethod(word, wordData))
  
  // 3. 自然拼读法
  methods.push(generateSpellingMethod(word))
  
  // 4. 场景记忆法
  methods.push(generateSceneMethod(word, wordData?.exampleSentences))
  
  // 5. 口诀记忆法
  methods.push(generateRhymeMethod(word))
  
  // 6. 如果有词根词缀信息，添加词根词缀法
  if (wordData?.rootAffix) {
    methods.push({
      type: 'root',
      title: '🧩 词根词缀法',
      icon: '🧩',
      description: '通过分解单词结构记忆',
      content: `📚 **词根词缀分析**：\n${wordData.rootAffix.prefix ? `前缀：${wordData.rootAffix.prefix}\n` : ''}${wordData.rootAffix.root ? `词根：${wordData.rootAffix.root}\n` : ''}${wordData.rootAffix.suffix ? `后缀：${wordData.rootAffix.suffix}\n` : ''}\n💡 **记忆**：把各个部分拼起来，就是这个单词啦！`,
      difficulty: 'medium'
    })
  }
  
  // 7. 如果有同义词/反义词，添加对比记忆法
  if (wordData?.synonyms?.length || wordData?.antonyms?.length) {
    const content = `🔄 **对比记忆**：\n${wordData.synonyms?.length ? `近义词：${wordData.synonyms.join('、')}\n` : ''}${wordData.antonyms?.length ? `反义词：${wordData.antonyms.join('、')}\n` : ''}\n💡 **技巧**：记住一个词，就能记住一群词！`
    
    methods.push({
      type: 'contrast',
      title: '🔄 对比记忆法',
      icon: '🔄',
      description: '通过近义词和反义词对比记忆',
      content,
      difficulty: 'easy'
    })
  }
  
  return methods
}

// 获取记忆方法的显示信息
export function getMemoryMethodInfo(type: MemoryMethod['type']): { color: string; emoji: string } {
  const info: Record<string, { color: string; emoji: string }> = {
    phonetic: { color: '#FF6B9D', emoji: '🔊' },
    association: { color: '#F59E0B', emoji: '🎨' },
    spelling: { color: '#8B5CF6', emoji: '🔤' },
    root: { color: '#10B981', emoji: '🧩' },
    contrast: { color: '#3B82F6', emoji: '🔄' },
    scene: { color: '#EC4899', emoji: '📖' },
    rhyme: { color: '#F97316', emoji: '🎵' }
  }
  return info[type] || { color: '#6B7280', emoji: '💡' }
}
