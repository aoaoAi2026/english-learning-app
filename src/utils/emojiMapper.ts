// emojiMapper.ts - 单词到 emoji 图标的映射工具

const EMOJI_EXACT: Record<string, string> = {};
(() => {
  const m = EMOJI_EXACT;
  m['ability'] = '💪';
  m['abroad'] = '✈️';
  m['absorb'] = '🧽';
  m['abstract'] = '💭';
  m['acceleration'] = '📈';
  m['accent'] = '🗣️';
  m['access'] = '🔑';
  m['accommodate'] = '🏠';
  m['accommodation'] = '🏨';
  m['accomplish'] = '✅';
  m['account'] = '📊';
  m['accountant'] = '🧮';
  m['accumulate'] = '📦';
  m['accuracy'] = '🎯';
  m['accurate'] = '🎯';
  m['achievement'] = '🏆';
  m['acid'] = '🧪';
  m['acquire'] = '📥';
  m['activist'] = '🗣️';
  m['actor'] = '🎭';
  m['actress'] = '🎭';
  m['ad'] = '📢';
  m['adapt'] = '🔄';
  m['adequate'] = '✅';
  m['adjacent'] = '🔗';
  m['administration'] = '🏛️';
  m['adopt'] = '👨‍👩‍👧';
  m['adventure'] = '⛰️';
  m['adventurous'] = '⛰️';
  m['advertisement'] = '📢';
  m['advertising'] = '📢';
  m['advocate'] = '📢';
  m['affect'] = '💥';
  m['affirm'] = '✅';
  m['affordable'] = '💰';
  m['afforestation'] = '🌱';
  m['afraid'] = '😱';
  m['aggressive'] = '😠';
  m['agreement'] = '✍️';
  m['airline'] = '✈️';
  m['airplane'] = '✈️';
  m['airport'] = '✈️';
  m['algorithm'] = '🧮';
  m['allegory'] = '📖';
  m['allergic'] = '🤧';
  m['allergy'] = '🤧';
  m['alliance'] = '🤝';
  m['alliteration'] = '🔤';
  m['alternative'] = '⚡';
  m['ambiguous'] = '❓';
  m['ambition'] = '🎯';
  m['ambulance'] = '🚑';
  m['amphibian'] = '🐸';
  m['analogy'] = '🔄';
  m['analysis'] = '🔍';
  m['analyst'] = '📊';
  m['analytics'] = '📊';
  m['analyze'] = '🔍';
  m['anarchy'] = '⚔️';
  m['ancestor'] = '👴';
  m['ancient'] = '🏺';
  m['anemia'] = '🩸';
  m['angry'] = '😡';
  m['anniversary'] = '🎂';
  m['announce'] = '📢';
  m['annoyance'] = '😑';
  m['ant'] = '🐜';
  m['anxiety'] = '😰';
  m['aphorism'] = '💬';
  m['api'] = '🔌';
  m['app'] = '📱';
  m['appetizer'] = '🥗';
  m['apple'] = '🍎';
  m['application'] = '💻';
  m['approach'] = '🧭';
  m['appropriate'] = '✅';
  m['aquarium'] = '🐠';
  m['arbitrary'] = '🎲';
  m['arbitration'] = '⚖️';
  m['archaeologist'] = '🧑‍🔬';
  m['archaeology'] = '🏺';
  m['architect'] = '🏛️';
  m['architecture'] = '🏛️';
  m['argue'] = '💬';
  m['arise'] = '🌅';
  m['aristocracy'] = '👑';
  m['arithmetic'] = '🔢';
  m['arm'] = '💪';
  m['arrival'] = '🏁';
  m['art'] = '🎨';
  m['article'] = '📄';
  m['artifact'] = '🗿';
  m['artificial'] = '🤖';
  m['aspect'] = '📋';
  m['assassinate'] = '🔪';
  m['assemble'] = '🧩';
  m['assembly'] = '👥';
  m['assert'] = '❗';
  m['assess'] = '📊';
  m['assessment'] = '📋';
  m['asset'] = '💰';
  m['assignment'] = '📄';
  m['assimilation'] = '🔄';
  m['assist'] = '🤝';
  m['associate'] = '🔗';
  m['assume'] = '💭';
  m['assure'] = '🤝';
  m['asthma'] = '🫁';
  m['astronomy'] = '🌌';
  m['athlete'] = '🏃';
  m['atmosphere'] = '☁️';
  m['atom'] = '⚛️';
  m['attach'] = '📎';
  m['attempt'] = '🎯';
  m['attend'] = '👥';
  m['attitude'] = '😎';
  m['attract'] = '🧲';
  m['attraction'] = '🎯';
  m['attribute'] = '📋';
  m['audience'] = '👥';
  m['audio'] = '🔊';
  m['audit'] = '📋';
  m['aunt'] = '👩';
  m['authentic'] = '✅';
  m['authentication'] = '✅';
  m['author'] = '✍️';
  m['authority'] = '🔑';
  m['autobiography'] = '📖';
  m['autocracy'] = '👑';
  m['automation'] = '🤖';
  m['autumn'] = '🍂';
  m['available'] = '✅';
  m['avenue'] = '🛣️';
  m['avoid'] = '🚫';
  m['aware'] = '👁️';
  m['baby'] = '👶';
  m['backache'] = '🤕';
  m['backpack'] = '🎒';
  m['backpacker'] = '🥾';
  m['backup'] = '📦';
  m['bacteria'] = '🦠';
  m['bad'] = '👎';
  m['badminton'] = '🏸';
  m['bag'] = '👜';
  m['baggage'] = '🧳';
  m['bail'] = '🔓';
  m['bake'] = '🥖';
  m['baker'] = '🍞';
  m['balance'] = '⚖️';
  m['balanced'] = '⚖️';
  m['ball'] = '⚽';
  m['ballet'] = '🩰';
  m['balloon'] = '🎈';
  m['ban'] = '🚫';
  m['banana'] = '🍌';
  m['bandage'] = '🩹';
  m['bandwidth'] = '📶';
  m['bank'] = '🏦';
  m['banquet'] = '🍽️';
  m['base'] = '🏛️';
  m['baseball'] = '⚾';
  m['basketball'] = '🏀';
  m['bathroom'] = '🛁';
  m['battle'] = '⚔️';
  m['beach'] = '🏖️';
  m['beak'] = '🐦';
  m['bear'] = '🐻';
  m['beautiful'] = '😍';
  m['bed'] = '🛏️';
  m['bedroom'] = '🛏️';
  m['bee'] = '🐝';
  m['behave'] = '🧍';
  m['behavior'] = '🧍';
  m['belief'] = '🙏';
  m['bell'] = '🔔';
  m['beneficial'] = '🎁';
  m['benefit'] = '🎁';
  m['bestseller'] = '📚';
  m['betrayal'] = '💔';
  m['beverage'] = '🥤';
  m['bias'] = '⚖️';
  m['bicycle'] = '🚲';
  m['big'] = '🔴';
  m['bike'] = '🚲';
  m['billion'] = '🌍';
  m['binary'] = '0️⃣';
  m['bind'] = '🔗';
  m['biodiversity'] = '🦋';
  m['biography'] = '📖';
  m['biological'] = '🧬';
  m['biologist'] = '🧬';
  m['biology'] = '🧬';
  m['biopsy'] = '🔬';
  m['bird'] = '🐦';
  m['birthday'] = '🎂';
  m['biscuit'] = '🍪';
  m['black'] = '⚫';
  m['blackboard'] = '📋';
  m['blame'] = '👉';
  m['blitz'] = '⚡';
  m['blog'] = '📝';
  m['blue'] = '🔵';
  m['bluetooth'] = '🔵';
  m['boarding'] = '✈️';
  m['boat'] = '⛵';
  m['body'] = '🧍';
  m['boil'] = '🫖';
  m['bond'] = '🔗';
  m['bone'] = '🦴';
  m['bonus'] = '💰';
  m['book'] = '📖';
  m['booking'] = '📝';
  m['books'] = '📚';
  m['boom'] = '📈';
  m['border'] = '🚧';
  m['bored'] = '😐';
  m['boss'] = '👤';
  m['boundary'] = '🚧';
  m['box'] = '📦';
  m['brain'] = '🧠';
  m['brand'] = '🏷️';
  m['brave'] = '🦁';
  m['bravery'] = '🦸';
  m['bread'] = '🍞';
  m['break'] = '☕';
  m['breakfast'] = '🍳';
  m['bridge'] = '🌉';
  m['brief'] = '📝';
  m['bring'] = '📦';
  m['broadcast'] = '📡';
  m['broccoli'] = '🥦';
  m['brook'] = '🏞️';
  m['brother'] = '👦';
  m['brown'] = '🟤';
  m['browser'] = '🌍';
  m['budget'] = '📋';
  m['bureaucracy'] = '🏛️';
  m['burger'] = '🍔';
  m['burn'] = '🔥';
  m['burrow'] = '🕳️';
  m['bus'] = '🚌';
  m['business'] = '💼';
  m['businessman'] = '💼';
  m['businesswoman'] = '💼';
  m['butcher'] = '🥩';
  m['butter'] = '🧈';
  m['butterfly'] = '🦋';
  m['cabin'] = '🏕️';
  m['cafe'] = '☕';
  m['cage'] = '🔲';
  m['cake'] = '🎂';
  m['calculate'] = '🧮';
  m['calculation'] = '🧮';
  m['calculator'] = '🧮';
  m['calculus'] = '📐';
  m['calendar'] = '📅';
  m['call'] = '📞';
  m['calorie'] = '🔥';
  m['camel'] = '🐪';
  m['camera'] = '📷';
  m['camp'] = '⛺';
  m['campaign'] = '📢';
  m['campground'] = '⛺';
  m['canal'] = '💧';
  m['cancel'] = '❌';
  m['cancer'] = '🎗️';
  m['candidate'] = '👤';
  m['candy'] = '🍬';
  m['canon'] = '📚';
  m['canteen'] = '🍽️';
  m['capability'] = '⚡';
  m['capable'] = '💪';
  m['capacity'] = '📦';
  m['capital'] = '💰';
  m['capsule'] = '💊';
  m['captain'] = '👨‍✈️';
  m['captivating'] = '✨';
  m['capture'] = '🎯';
  m['car'] = '🚗';
  m['carbohydrate'] = '🍞';
  m['carbon'] = '💨';
  m['care'] = '❤️';
  m['career'] = '📈';
  m['carpenter'] = '🪚';
  m['carriage'] = '🚃';
  m['carrot'] = '🥕';
  m['cash'] = '💵';
  m['castle'] = '🏰';
  m['cat'] = '🐱';
  m['causation'] = '➡️';
  m['cause'] = '⚡';
  m['cave'] = '🕳️';
  m['cease'] = '⏹️';
  m['celebrate'] = '🎊';
  m['celebration'] = '🎊';
  m['cell'] = '🧫';
  m['census'] = '📊';
  m['center'] = '📍';
  m['century'] = '📅';
  m['ceo'] = '👔';
  m['ceremony'] = '🎎';
  m['certainty'] = '✅';
  m['certificate'] = '📜';
  m['chair'] = '🪑';
  m['chalk'] = '🖍️';
  m['chalkboard'] = '📋';
  m['challenge'] = '🎯';
  m['challenging'] = '🎯';
  m['champion'] = '🏆';
  m['channel'] = '📺';
  m['character'] = '🎭';
  m['characteristic'] = '🎯';
  m['charity'] = '❤️';
  m['chat'] = '💬';
  m['check'] = '✅';
  m['checkup'] = '👨‍⚕️';
  m['cheese'] = '🧀';
  m['chef'] = '👨‍🍳';
  m['chemical'] = '🧪';
  m['chemist'] = '👨‍🔬';
  m['chemistry'] = '⚗️';
  m['cherry'] = '🍒';
  m['chicken'] = '🐔';
  m['child'] = '🧒';
  m['chocolate'] = '🍫';
  m['cholesterol'] = '🧪';
  m['chop'] = '🔪';
  m['chore'] = '🧹';
  m['christmas'] = '🎄';
  m['chronic'] = '⏳';
  m['church'] = '⛪';
  m['cinema'] = '🎬';
  m['circulate'] = '🔄';
  m['circulation'] = '🩸';
  m['circumstance'] = '🌍';
  m['cite'] = '📑';
  m['citizen'] = '👤';
  m['citizenship'] = '🪪';
  m['civilization'] = '🏛️';
  m['clarify'] = '💡';
  m['class'] = '👥';
  m['classic'] = '📜';
  m['classification'] = '📂';
  m['classify'] = '📂';
  m['classmate'] = '👥';
  m['classroom'] = '🏫';
  m['claw'] = '🦖';
  m['clean'] = '🧼';
  m['clever'] = '🧠';
  m['click'] = '👆';
  m['client'] = '👤';
  m['cliff'] = '⛰️';
  m['climate'] = '🌦️';
  m['climax'] = '📈';
  m['climb'] = '🧗';
  m['clinic'] = '🏥';
  m['clock'] = '🕐';
  m['cloud'] = '☁️';
  m['cloudy'] = '☁️';
  m['coach'] = '👨‍🏫';
  m['coal'] = '⬛';
  m['coast'] = '🏖️';
  m['coat'] = '🧥';
  m['code'] = '📝';
  m['coding'] = '💻';
  m['coefficient'] = '🔢';
  m['coffee'] = '☕';
  m['cognitive'] = '🧠';
  m['coherent'] = '📖';
  m['coincide'] = '🔗';
  m['cold'] = '🤧';
  m['collaborate'] = '👥';
  m['collaboration'] = '👥';
  m['colleague'] = '👥';
  m['collecting'] = '📦';
  m['college'] = '🏛️';
  m['colonization'] = '🚢';
  m['colony'] = '🐜';
  m['combine'] = '🔗';
  m['come'] = '🏃';
  m['commence'] = '🚀';
  m['commerce'] = '🏬';
  m['commercial'] = '📺';
  m['commit'] = '✍️';
  m['commodity'] = '📦';
  m['communicate'] = '💬';
  m['communication'] = '💬';
  m['communist'] = '🚩';
  m['community'] = '🏘️';
  m['company'] = '🏢';
  m['comparable'] = '🔄';
  m['compare'] = '🔄';
  m['comparison'] = '🔄';
  m['compass'] = '🧭';
  m['compassion'] = '💝';
  m['compensate'] = '💰';
  m['competition'] = '🏆';
  m['complex'] = '🧩';
  m['comply'] = '✅';
  m['composer'] = '🎵';
  m['compound'] = '🧪';
  m['comprehensive'] = '📖';
  m['computation'] = '🧮';
  m['compute'] = '🧮';
  m['computer'] = '💻';
  m['concentrate'] = '🎯';
  m['concept'] = '💡';
  m['concern'] = '💭';
  m['concert'] = '🎵';
  m['conclude'] = '✅';
  m['conclusion'] = '✅';
  m['conduct'] = '🧍';
  m['confidence'] = '💪';
  m['confirm'] = '✅';
  m['conflict'] = '⚔️';
  m['confuse'] = '😕';
  m['confused'] = '😕';
  m['congress'] = '🏛️';
  m['congruent'] = '📐';
  m['connect'] = '🔗';
  m['connection'] = '🔗';
  m['conquest'] = '⚔️';
  m['consequence'] = '📋';
  m['conservation'] = '🌱';
  m['conservationist'] = '🌱';
  m['conserve'] = '♻️';
  m['consider'] = '🤔';
  m['consist'] = '📋';
  m['consistent'] = '🔄';
  m['constitution'] = '📜';
  m['consultant'] = '💼';
  m['consume'] = '🍽️';
  m['consumer'] = '🛒';
  m['consumption'] = '🛒';
  m['contamination'] = '💀';
  m['contemporary'] = '🌆';
  m['content'] = '📦';
  m['contentment'] = '😌';
  m['continent'] = '🌍';
  m['contract'] = '📜';
  m['contrast'] = '🔁';
  m['contribute'] = '🤝';
  m['control'] = '🎛️';
  m['controversial'] = '⚔️';
  m['cook'] = '👨‍🍳';
  m['cookie'] = '🍪';
  m['cool'] = '❄️';
  m['cooperation'] = '🤝';
  m['coordinate'] = '🎯';
  m['copy'] = '📋';
  m['copyright'] = '©️';
  m['core'] = '🍎';
  m['corn'] = '🌽';
  m['corner'] = '📍';
  m['corporate'] = '🏢';
  m['corporation'] = '🏢';
  m['correlation'] = '🔗';
  m['cost'] = '💰';
  m['costume'] = '👘';
  m['cough'] = '😷';
  m['county'] = '🏛️';
  m['coup'] = '🎯';
  m['couple'] = '💑';
  m['courage'] = '🦁';
  m['courageous'] = '🦸';
  m['course'] = '🍖';
  m['court'] = '⚖️';
  m['courteous'] = '🙇';
  m['courtesy'] = '🙇';
  m['cousin'] = '🧑';
  m['cow'] = '🐄';
  m['cpu'] = '💻';
  m['crab'] = '🦀';
  m['cream'] = '🍦';
  m['create'] = '✨';
  m['creativity'] = '🎨';
  m['credit'] = '💳';
  m['creek'] = '🏞️';
  m['crew'] = '👥';
  m['crime'] = '🚫';
  m['crisis'] = '⚠️';
  m['criteria'] = '📋';
  m['criterion'] = '📋';
  m['critic'] = '📝';
  m['critical'] = '🔑';
  m['crucial'] = '🔑';
  m['cruelty'] = '😠';
  m['cruise'] = '🚢';
  m['cubic'] = '3️⃣';
  m['cucumber'] = '🥒';
  m['cultural'] = '🏛️';
  m['culture'] = '🌍';
  m['curious'] = '🤔';
  m['currency'] = '💵';
  m['curriculum'] = '📚';
  m['custom'] = '🎭';
  m['customer'] = '👤';
  m['customs'] = '🛃';
  m['dad'] = '👨';
  m['dam'] = '🌊';
  m['dance'] = '💃';
  m['dancing'] = '💃';
  m['data'] = '📊';
  m['database'] = '🗄️';
  m['date'] = '📅';
  m['daughter'] = '👧';
  m['day'] = '📅';
  m['deadline'] = '⏰';
  m['debate'] = '⚔️';
  m['debit'] = '🏧';
  m['debt'] = '💳';
  m['debugging'] = '🔍';
  m['decade'] = '🔟';
  m['decent'] = '👍';
  m['decimal'] = '🔟';
  m['decision'] = '🎯';
  m['declaration'] = '📜';
  m['declare'] = '📢';
  m['decline'] = '📉';
  m['decorate'] = '🎨';
  m['decrease'] = '📉';
  m['deduction'] = '➖';
  m['defeat'] = '😢';
  m['define'] = '📖';
  m['definition'] = '📜';
  m['deflation'] = '📉';
  m['deforestation'] = '🪓';
  m['degree'] = '🌡️';
  m['delay'] = '⏳';
  m['delete'] = '🗑️';
  m['delight'] = '🤩';
  m['delta'] = '🌊';
  m['demand'] = '📋';
  m['democracy'] = '🗳️';
  m['democratic'] = '🗳️';
  m['demonstrate'] = '🎬';
  m['demonstration'] = '👥';
  m['den'] = '🕳️';
  m['departure'] = '🚪';
  m['dependable'] = '✅';
  m['deplete'] = '📉';
  m['depression'] = '😢';
  m['derive'] = '🔍';
  m['descendant'] = '👶';
  m['describe'] = '📝';
  m['description'] = '📋';
  m['desert'] = '🏜️';
  m['desertification'] = '🏜️';
  m['design'] = '🎨';
  m['designer'] = '🎨';
  m['desirable'] = '✨';
  m['desk'] = '🪑';
  m['desktop'] = '🖥️';
  m['despair'] = '😢';
  m['dessert'] = '🍰';
  m['destination'] = '📍';
  m['determination'] = '💪';
  m['device'] = '📱';
  m['diabetes'] = '💉';
  m['diagnosis'] = '🔍';
  m['diagram'] = '📊';
  m['dialect'] = '🗣️';
  m['dialogue'] = '💬';
  m['dice'] = '🎲';
  m['dictator'] = '👑';
  m['diction'] = '📖';
  m['diet'] = '🥗';
  m['difference'] = '🔀';
  m['differential'] = '📊';
  m['digestion'] = '🍽️';
  m['digital'] = '🔢';
  m['digitization'] = '📱';
  m['diligent'] = '📚';
  m['dinner'] = '🍽️';
  m['dioxide'] = '💨';
  m['diploma'] = '🎓';
  m['diplomacy'] = '🤝';
  m['diplomat'] = '👤';
  m['director'] = '🎬';
  m['disaster'] = '🌪️';
  m['discipline'] = '📚';
  m['discovery'] = '💡';
  m['discrimination'] = '❌';
  m['discuss'] = '💬';
  m['discussion'] = '💬';
  m['disease'] = '🦠';
  m['dish'] = '🥦';
  m['disinfect'] = '🧪';
  m['dissertation'] = '📖';
  m['distinct'] = '🎯';
  m['distract'] = '👀';
  m['distraction'] = '👀';
  m['distribute'] = '🔗';
  m['distribution'] = '📦';
  m['district'] = '🗺️';
  m['distrust'] = '❌';
  m['diversity'] = '🌈';
  m['dna'] = '🧬';
  m['doctor'] = '👨‍⚕️';
  m['document'] = '📄';
  m['dog'] = '🐶';
  m['doll'] = '👧';
  m['dolphin'] = '🐬';
  m['domain'] = '🎯';
  m['domestic'] = '🏠';
  m['donor'] = '❤️';
  m['door'] = '🚪';
  m['double'] = '2️⃣';
  m['doubt'] = '🤔';
  m['down'] = '⬇️';
  m['download'] = '⬇️';
  m['dozen'] = '🥚';
  m['drama'] = '🎭';
  m['draw'] = '🎨';
  m['drawing'] = '✏️';
  m['dream'] = '💭';
  m['dress'] = '👗';
  m['drink'] = '🥤';
  m['driver'] = '🚗';
  m['drought'] = '🌵';
  m['dry'] = '🏜️';
  m['duck'] = '🦆';
  m['dust'] = '💨';
  m['duty'] = '📋';
  m['dynamic'] = '⚡';
  m['dynasty'] = '🏯';
  m['eagle'] = '🦅';
  m['ear'] = '👂';
  m['earthquake'] = '🌋';
  m['eat'] = '🍽️';
  m['ecological'] = '🌱';
  m['ecology'] = '🌍';
  m['economic'] = '📊';
  m['economical'] = '💰';
  m['economist'] = '👨‍💼';
  m['economy'] = '💰';
  m['ecosystem'] = '🌍';
  m['edit'] = '✏️';
  m['edition'] = '📖';
  m['editor'] = '📝';
  m['education'] = '🎓';
  m['efficiency'] = '⚡';
  m['efficient'] = '⚡';
  m['effort'] = '💪';
  m['egg'] = '🥚';
  m['eggplant'] = '🍆';
  m['eight'] = '8️⃣';
  m['election'] = '🗳️';
  m['electrician'] = '⚡';
  m['electronic'] = '⚡';
  m['element'] = '⚗️';
  m['elephant'] = '🐘';
  m['eliminate'] = '❌';
  m['eloquent'] = '📢';
  m['email'] = '📧';
  m['embassy'] = '🏛️';
  m['emergency'] = '🚑';
  m['emerging'] = '🌱';
  m['emigration'] = '✈️';
  m['emission'] = '💨';
  m['emit'] = '💨';
  m['emotion'] = '💭';
  m['empathy'] = '💞';
  m['emperor'] = '👑';
  m['emphasis'] = '❗';
  m['emphasize'] = '❗';
  m['empire'] = '🏛️';
  m['empirical'] = '🧪';
  m['employee'] = '👥';
  m['employment'] = '💼';
  m['empress'] = '👸';
  m['enable'] = '🔛';
  m['encounter'] = '👋';
  m['encryption'] = '🔐';
  m['endangered'] = '⚠️';
  m['endocrine'] = '🩺';
  m['endurance'] = '⏱️';
  m['energy'] = '⚡';
  m['engine'] = '⚙️';
  m['engineer'] = '👷';
  m['engineering'] = '👷';
  m['enhance'] = '⬆️';
  m['ensure'] = '✅';
  m['enterprise'] = '🚀';
  m['enthusiasm'] = '🔥';
  m['enthusiastic'] = '🔥';
  m['entrepreneur'] = '🚀';
  m['environment'] = '🌍';
  m['environmental'] = '🌍';
  m['enzyme'] = '🧪';
  m['epic'] = '⚔️';
  m['epidemic'] = '🦠';
  m['epilogue'] = '📖';
  m['equality'] = '⚖️';
  m['equation'] = '📐';
  m['equipment'] = '🔧';
  m['era'] = '⏳';
  m['eraser'] = '🧽';
  m['erosion'] = '🏜️';
  m['error'] = '❌';
  m['essay'] = '✍️';
  m['essential'] = '⭐';
  m['establish'] = '🏛️';
  m['estimate'] = '📊';
  m['estuary'] = '🏞️';
  m['ethical'] = '⚖️';
  m['ethics'] = '⚖️';
  m['ethnic'] = '🌍';
  m['ethnicity'] = '🌍';
  m['etiquette'] = '🎭';
  m['evaluate'] = '📋';
  m['evaluation'] = '📋';
  m['even'] = '⚖️';
  m['event'] = '📋';
  m['ever'] = '⏳';
  m['every'] = '🔁';
  m['everybody'] = '👥';
  m['everyone'] = '👥';
  m['everything'] = '📦';
  m['evidence'] = '📋';
  m['evolution'] = '🦕';
  m['exact'] = '🎯';
  m['exam'] = '📝';
  m['except'] = '🚫';
  m['excessive'] = '⚠️';
  m['excite'] = '😄';
  m['excited'] = '🤩';
  m['executive'] = '👔';
  m['exercise'] = '🏃';
  m['exhibition'] = '🖼️';
  m['exist'] = '✅';
  m['expand'] = '📈';
  m['expect'] = '🎯';
  m['expedition'] = '🚀';
  m['expense'] = '💸';
  m['expensive'] = '💰';
  m['experience'] = '🌟';
  m['experiment'] = '🧪';
  m['experimentation'] = '🔬';
  m['expert'] = '👨‍🔬';
  m['explain'] = '💡';
  m['explanation'] = '📖';
  m['exploration'] = '🧭';
  m['explore'] = '🧭';
  m['explorer'] = '🧭';
  m['exponent'] = '⏫';
  m['exponential'] = '📈';
  m['expression'] = '💬';
  m['extend'] = '📏';
  m['extinct'] = '🦕';
  m['extreme'] = '🔥';
  m['eye'] = '👁️';
  m['eyes'] = '👀';
  m['fable'] = '📖';
  m['face'] = '😊';
  m['facility'] = '🏢';
  m['fact'] = '✅';
  m['fail'] = '❌';
  m['failure'] = '❌';
  m['fairness'] = '⚖️';
  m['family'] = '👨‍👩‍👧';
  m['famine'] = '🌽';
  m['farm'] = '🌾';
  m['farmer'] = '👨‍🌾';
  m['fascism'] = '👑';
  m['fast'] = '⚡';
  m['fat'] = '🧈';
  m['father'] = '👨';
  m['favorable'] = '👍';
  m['fear'] = '😨';
  m['feather'] = '🪶';
  m['feeling'] = '💭';
  m['feet'] = '🦶';
  m['ferry'] = '⛴️';
  m['festival'] = '🎉';
  m['festive'] = '🎉';
  m['fever'] = '🤒';
  m['fiber'] = '🌾';
  m['fiction'] = '📚';
  m['field'] = '📐';
  m['figure'] = '🎭';
  m['file'] = '📁';
  m['film'] = '🎬';
  m['fin'] = '🐟';
  m['finance'] = '💹';
  m['financial'] = '💹';
  m['financing'] = '💰';
  m['finger'] = '👆';
  m['firefighter'] = '🚒';
  m['fish'] = '🐟';
  m['fitness'] = '💪';
  m['five'] = '5️⃣';
  m['flavor'] = '👅';
  m['flexibility'] = '🤸';
  m['flexible'] = '🔄';
  m['flight'] = '✈️';
  m['flock'] = '🐑';
  m['flood'] = '🌊';
  m['flour'] = '🌾';
  m['flower'] = '🌸';
  m['flowers'] = '💐';
  m['flu'] = '🤒';
  m['focus'] = '🎯';
  m['focused'] = '🎯';
  m['fog'] = '🌫️';
  m['foggy'] = '🌫️';
  m['folklore'] = '📖';
  m['food'] = '🍽️';
  m['foot'] = '🦶';
  m['football'] = '⚽';
  m['force'] = '💪';
  m['forecast'] = '📊';
  m['forest'] = '🌲';
  m['forgiveness'] = '🤗';
  m['formula'] = '📐';
  m['fossil'] = '🦴';
  m['foster'] = '👨‍👩‍👧';
  m['fountain'] = '⛲';
  m['four'] = '4️⃣';
  m['fraction'] = '½';
  m['fracture'] = '🦴';
  m['fragile'] = '🥚';
  m['framework'] = '🏗️';
  m['freedom'] = '🕊️';
  m['frequency'] = '📊';
  m['friday'] = '📅';
  m['fridge'] = '🧊';
  m['friendship'] = '👫';
  m['fright'] = '😱';
  m['frog'] = '🐸';
  m['frontier'] = '🌄';
  m['fruit'] = '🍎';
  m['frustration'] = '😤';
  m['fry'] = '🍳';
  m['fuel'] = '⛽';
  m['fundamental'] = '🧱';
  m['gadget'] = '📲';
  m['gallery'] = '🖼️';
  m['game'] = '🎮';
  m['garrison'] = '🏰';
  m['gathering'] = '👥';
  m['gdp'] = '📊';
  m['gender'] = '👤';
  m['general'] = '🎖️';
  m['generation'] = '👨‍👩‍👧';
  m['generosity'] = '🎁';
  m['genetics'] = '🧬';
  m['genius'] = '🧠';
  m['genocide'] = '💀';
  m['genre'] = '🎨';
  m['gentle'] = '🕊️';
  m['geography'] = '🌍';
  m['geologist'] = '🪨';
  m['geology'] = '🪨';
  m['gesture'] = '👋';
  m['gift'] = '🎁';
  m['gill'] = '🐟';
  m['giraffe'] = '🦒';
  m['glad'] = '😄';
  m['glasses'] = '👓';
  m['global'] = '🌍';
  m['globalization'] = '🌐';
  m['go'] = '🚶';
  m['goal'] = '🥅';
  m['good'] = '👍';
  m['govern'] = '🏛️';
  m['government'] = '🏛️';
  m['gpu'] = '🎮';
  m['grade'] = '📊';
  m['grandfather'] = '👴';
  m['grandma'] = '👵';
  m['grandmother'] = '👵';
  m['grandpa'] = '👴';
  m['grape'] = '🍇';
  m['grapes'] = '🍇';
  m['graphic'] = '🎨';
  m['grass'] = '🌱';
  m['grate'] = '🧀';
  m['gratitude'] = '🙏';
  m['gravity'] = '🪐';
  m['green'] = '🟢';
  m['greenhouse'] = '🏠';
  m['grief'] = '😭';
  m['grill'] = '🔥';
  m['guide'] = '📖';
  m['guilt'] = '😢';
  m['guitar'] = '🎸';
  m['gym'] = '🏋️';
  m['gymnastics'] = '🤸';
  m['habit'] = '🔄';
  m['habitat'] = '🌍';
  m['haiku'] = '📝';
  m['half'] = '½';
  m['hamburger'] = '🍔';
  m['hand'] = '✋';
  m['hands'] = '🤲';
  m['handsome'] = '😎';
  m['happy'] = '😊';
  m['harbor'] = '⚓';
  m['hardware'] = '🔧';
  m['hardwork'] = '💪';
  m['harmful'] = '☠️';
  m['hat'] = '🧢';
  m['hate'] = '😡';
  m['head'] = '🧠';
  m['headache'] = '🤕';
  m['headline'] = '📰';
  m['headphone'] = '🎧';
  m['healthy'] = '💪';
  m['hear'] = '👂';
  m['heart'] = '❤️';
  m['heartbeat'] = '❤️';
  m['hegemony'] = '👑';
  m['helicopter'] = '🚁';
  m['help'] = '🆘';
  m['herb'] = '🌿';
  m['herd'] = '🐄';
  m['heritage'] = '📜';
  m['highway'] = '🛣️';
  m['hike'] = '🥾';
  m['hill'] = '⛰️';
  m['historical'] = '📜';
  m['history'] = '📜';
  m['hive'] = '🐝';
  m['hobby'] = '🎨';
  m['hockey'] = '🏒';
  m['holiday'] = '🎉';
  m['holocaust'] = '💀';
  m['home'] = '🏡';
  m['homework'] = '📝';
  m['honesty'] = '🤝';
  m['honey'] = '🍯';
  m['hoof'] = '🐴';
  m['hope'] = '🌈';
  m['hopeful'] = '🌟';
  m['hopeless'] = '💔';
  m['hormone'] = '💉';
  m['horn'] = '🦏';
  m['horror'] = '😱';
  m['horse'] = '🐴';
  m['hospital'] = '🏥';
  m['hostel'] = '🏠';
  m['hot'] = '🔥';
  m['hotdog'] = '🌭';
  m['hotel'] = '🏨';
  m['hour'] = '⏰';
  m['house'] = '🏠';
  m['household'] = '🏠';
  m['housework'] = '🧹';
  m['humid'] = '💧';
  m['humility'] = '🙇';
  m['hundred'] = '💯';
  m['hungry'] = '🍽️';
  m['hurricane'] = '🌀';
  m['husband'] = '👨';
  m['hydration'] = '💧';
  m['hydrogen'] = '⚛️';
  m['hygiene'] = '🧼';
  m['hyperbole'] = '📏';
  m['hypotenuse'] = '📐';
  m['hypothesis'] = '❓';
  m['hypothetical'] = '🤔';
  m['icecream'] = '🍦';
  m['identity'] = '👤';
  m['ideology'] = '💭';
  m['ill'] = '🤒';
  m['illness'] = '🤒';
  m['illusion'] = '🪞';
  m['illustrate'] = '🎨';
  m['illustration'] = '🖼️';
  m['image'] = '🖼️';
  m['imagination'] = '✨';
  m['imaging'] = '📷';
  m['immigration'] = '🛂';
  m['immunity'] = '🛡️';
  m['imperialism'] = '🏴';
  m['imply'] = '💭';
  m['improve'] = '⬆️';
  m['include'] = '➕';
  m['including'] = '➕';
  m['income'] = '📈';
  m['increase'] = '📈';
  m['incredible'] = '😲';
  m['independence'] = '🗽';
  m['indigenous'] = '🌿';
  m['individual'] = '👤';
  m['industry'] = '🏭';
  m['infect'] = '🦠';
  m['infection'] = '🦠';
  m['infectious'] = '🦠';
  m['infer'] = '💭';
  m['inference'] = '💡';
  m['inflation'] = '📈';
  m['influence'] = '✨';
  m['information'] = '📋';
  m['infrastructure'] = '🏗️';
  m['ingredient'] = '🥗';
  m['inheritance'] = '🧬';
  m['initial'] = '🔰';
  m['initiative'] = '🚀';
  m['injection'] = '💉';
  m['injury'] = '🩹';
  m['inn'] = '🏠';
  m['innovation'] = '💡';
  m['input'] = '📥';
  m['insect'] = '🐜';
  m['install'] = '📦';
  m['institution'] = '🏛️';
  m['instrument'] = '🎹';
  m['insult'] = '😞';
  m['insurance'] = '🛡️';
  m['integral'] = '📐';
  m['integration'] = '🔗';
  m['integrity'] = '🤝';
  m['intelligence'] = '🧠';
  m['intelligent'] = '🧠';
  m['intensive'] = '🔥';
  m['interaction'] = '🤝';
  m['intercept'] = '📍';
  m['interest'] = '📈';
  m['interface'] = '🖥️';
  m['internet'] = '🌐';
  m['interpret'] = '🔍';
  m['interpretation'] = '📖';
  m['intersection'] = '✖️';
  m['interview'] = '💬';
  m['intrinsic'] = '💎';
  m['invasion'] = '⚔️';
  m['invention'] = '🔧';
  m['inverse'] = '🔄';
  m['invest'] = '📈';
  m['investigation'] = '🔍';
  m['investment'] = '📈';
  m['investor'] = '👤';
  m['invoice'] = '🧾';
  m['irony'] = '🎭';
  m['irrational'] = '📐';
  m['irritation'] = '😠';
  m['island'] = '🏝️';
  m['issue'] = '📋';
  m['itinerary'] = '📋';
  m['jacket'] = '🧥';
  m['job'] = '💼';
  m['journalist'] = '📝';
  m['journey'] = '🗺️';
  m['joy'] = '😄';
  m['judicial'] = '⚖️';
  m['judiciary'] = '⚖️';
  m['juice'] = '🧃';
  m['jump'] = '🦘';
  m['junction'] = '🔗';
  m['jungle'] = '🌴';
  m['jury'] = '👥';
  m['justice'] = '⚖️';
  m['justify'] = '⚖️';
  m['kangaroo'] = '🦘';
  m['key'] = '🔑';
  m['keyboard'] = '⌨️';
  m['kidney'] = '🫀';
  m['kin'] = '👨‍👩‍👧';
  m['kindness'] = '💗';
  m['king'] = '👑';
  m['kingdom'] = '🏰';
  m['kitchen'] = '🍳';
  m['kite'] = '🪁';
  m['kiwi'] = '🥝';
  m['knead'] = '🍞';
  m['know'] = '🧠';
  m['knowledge'] = '🧠';
  m['laboratory'] = '🏫';
  m['lack'] = '❌';
  m['lake'] = '🏞️';
  m['lamp'] = '💡';
  m['landmark'] = '🗼';
  m['landscape'] = '🏞️';
  m['lane'] = '🛣️';
  m['language'] = '📖';
  m['laptop'] = '💻';
  m['law'] = '⚖️';
  m['lawyer'] = '⚖️';
  m['lazy'] = '😴';
  m['leader'] = '👤';
  m['leadership'] = '👔';
  m['leaf'] = '🍃';
  m['learn'] = '📚';
  m['learning'] = '📚';
  m['lecture'] = '🎓';
  m['left'] = '⬅️';
  m['leg'] = '🦵';
  m['legal'] = '⚖️';
  m['legend'] = '📖';
  m['legion'] = '👥';
  m['legislation'] = '📜';
  m['legislature'] = '🏛️';
  m['lemon'] = '🍋';
  m['lesson'] = '📖';
  m['level'] = '📊';
  m['liberation'] = '🕊️';
  m['liberty'] = '🕊️';
  m['library'] = '📚';
  m['light'] = '💡';
  m['lightning'] = '⚡';
  m['like'] = '👍';
  m['limitation'] = '⚠️';
  m['lion'] = '🦁';
  m['literary'] = '📚';
  m['literature'] = '📚';
  m['litigation'] = '⚖️';
  m['liver'] = '🫀';
  m['loan'] = '💰';
  m['logarithm'] = '📐';
  m['look'] = '👀';
  m['lose'] = '😢';
  m['loser'] = '😢';
  m['loss'] = '💸';
  m['love'] = '❤️';
  m['loyalty'] = '❤️';
  m['luggage'] = '🧳';
  m['lunch'] = '🥪';
  m['lung'] = '🫁';
  m['machine'] = '🤖';
  m['machinery'] = '⚙️';
  m['magazine'] = '📖';
  m['magnate'] = '💰';
  m['magnitude'] = '📏';
  m['maintenance'] = '🔧';
  m['major'] = '⭐';
  m['malware'] = '💀';
  m['mammal'] = '🐄';
  m['management'] = '👔';
  m['manager'] = '👔';
  m['mane'] = '🦁';
  m['mango'] = '🥭';
  m['manner'] = '🧍';
  m['manufacture'] = '🏭';
  m['manuscript'] = '📜';
  m['map'] = '🗺️';
  m['marathon'] = '🏃';
  m['mark'] = '✏️';
  m['marker'] = '🖊️';
  m['market'] = '🏪';
  m['marketing'] = '📣';
  m['marshal'] = '🎖️';
  m['massive'] = '🏔️';
  m['masterful'] = '🎨';
  m['masterpiece'] = '🎨';
  m['match'] = '🏆';
  m['material'] = '🧱';
  m['mathematics'] = '🔢';
  m['mature'] = '🌰';
  m['maximum'] = '⬆️';
  m['meal'] = '🍱';
  m['measure'] = '📏';
  m['measurement'] = '📏';
  m['mechanic'] = '🔧';
  m['mechanism'] = '⚙️';
  m['medal'] = '🥇';
  m['media'] = '📺';
  m['medication'] = '💊';
  m['medicine'] = '💊';
  m['medieval'] = '🏰';
  m['memoir'] = '📖';
  m['memorize'] = '🧠';
  m['memory'] = '🧠';
  m['mental'] = '🧠';
  m['mercy'] = '🙏';
  m['merger'] = '🔗';
  m['message'] = '💬';
  m['metabolism'] = '🔥';
  m['metaphor'] = '✨';
  m['methane'] = '💨';
  m['method'] = '📋';
  m['microbe'] = '🔬';
  m['microscope'] = '🔬';
  m['migration'] = '🚶';
  m['milestone'] = '🗼';
  m['militarism'] = '⚔️';
  m['milk'] = '🥛';
  m['million'] = '💰';
  m['mindset'] = '🧠';
  m['miner'] = '⛏️';
  m['mineral'] = '💊';
  m['minimum'] = '⬇️';
  m['mining'] = '⛏️';
  m['minister'] = '👤';
  m['minute'] = '⏱️';
  m['mission'] = '🎯';
  m['mix'] = '🥣';
  m['mixture'] = '🧫';
  m['mobile'] = '📱';
  m['model'] = '🔧';
  m['modern'] = '🏢';
  m['modesty'] = '🙇';
  m['molecule'] = '⚛️';
  m['mom'] = '👩';
  m['monday'] = '📅';
  m['money'] = '💰';
  m['monkey'] = '🐵';
  m['monopoly'] = '👑';
  m['month'] = '📆';
  m['monument'] = '🏛️';
  m['mood'] = '😊';
  m['moon'] = '🌙';
  m['mop'] = '🧹';
  m['morality'] = '⚖️';
  m['morning'] = '🌅';
  m['mosque'] = '🕌';
  m['motel'] = '🏨';
  m['mother'] = '👩';
  m['motion'] = '🏃';
  m['motivation'] = '🔥';
  m['mountain'] = '⛰️';
  m['mouse'] = '🐭';
  m['mouth'] = '👄';
  m['movement'] = '🚶';
  m['movie'] = '🎥';
  m['mri'] = '🧲';
  m['multicultural'] = '🌍';
  m['mum'] = '👩';
  m['muscle'] = '💪';
  m['museum'] = '🏛️';
  m['mushroom'] = '🍄';
  m['music'] = '🎵';
  m['myth'] = '📜';
  m['mythology'] = '📜';
  m['narrative'] = '📖';
  m['narrator'] = '🎙️';
  m['nation'] = '🌍';
  m['nationalism'] = '🏳️';
  m['nationality'] = '🇨🇳';
  m['natural'] = '🌱';
  m['nature'] = '🌿';
  m['navigation'] = '🗺️';
  m['necessity'] = '❗';
  m['negotiation'] = '🤝';
  m['neighborhood'] = '🏘️';
  m['nephew'] = '👦';
  m['nervous'] = '😰';
  m['nest'] = '🪺';
  m['network'] = '🌐';
  m['new'] = '🆕';
  m['newspaper'] = '📰';
  m['nice'] = '😊';
  m['niece'] = '👧';
  m['night'] = '🌙';
  m['nine'] = '9️⃣';
  m['noise'] = '🔊';
  m['non-renewable'] = '⛔';
  m['nonfiction'] = '📖';
  m['noodle'] = '🍜';
  m['noodles'] = '🍜';
  m['norm'] = '📏';
  m['nose'] = '👃';
  m['notebook'] = '📓';
  m['notion'] = '💭';
  m['novel'] = '📕';
  m['novelist'] = '✍️';
  m['nurse'] = '👩‍⚕️';
  m['nutrition'] = '🥦';
  m['obesity'] = '⚖️';
  m['objective'] = '🎯';
  m['obligation'] = '📜';
  m['observation'] = '🔍';
  m['obvious'] = '👀';
  m['occupation'] = '💼';
  m['ocean'] = '🌊';
  m['octopus'] = '🐙';
  m['offense'] = '🚫';
  m['office'] = '💼';
  m['officer'] = '👮';
  m['offline'] = '⚫';
  m['oil'] = '🛢️';
  m['old'] = '👴';
  m['one'] = '1️⃣';
  m['onion'] = '🧅';
  m['online'] = '🟢';
  m['onomatopoeia'] = '🔊';
  m['opera'] = '🎭';
  m['opinion'] = '💬';
  m['optimal'] = '🎯';
  m['optimism'] = '😊';
  m['orange'] = '🟠';
  m['organ'] = '🫀';
  m['organism'] = '🦠';
  m['organize'] = '📋';
  m['original'] = '✨';
  m['os'] = '💻';
  m['output'] = '📤';
  m['outskirts'] = '🏘️';
  m['outstanding'] = '⭐';
  m['owl'] = '🦉';
  m['oxygen'] = '💨';
  m['ozone'] = '🛡️';
  m['pack'] = '🐺';
  m['package'] = '📦';
  m['pain'] = '😣';
  m['painting'] = '🎨';
  m['pair'] = '👥';
  m['palliative'] = '🏥';
  m['panda'] = '🐼';
  m['pandemic'] = '🦠';
  m['pants'] = '👖';
  m['paper'] = '📄';
  m['parable'] = '📖';
  m['parabola'] = '📈';
  m['parallel'] = '📐';
  m['paramedic'] = '🚑';
  m['parameter'] = '🎛️';
  m['parent'] = '👨‍👩';
  m['park'] = '🌳';
  m['parliament'] = '🏛️';
  m['party'] = '🎉';
  m['pass'] = '✅';
  m['passenger'] = '👤';
  m['passive'] = '😐';
  m['passport'] = '📘';
  m['password'] = '🔐';
  m['pasta'] = '🍝';
  m['paste'] = '📋';
  m['patience'] = '⏳';
  m['pattern'] = '🔳';
  m['paw'] = '🐾';
  m['payment'] = '💳';
  m['payroll'] = '💰';
  m['peace'] = '🕊️';
  m['peach'] = '🍑';
  m['peak'] = '⛰️';
  m['pear'] = '🍐';
  m['peel'] = '🍌';
  m['pen'] = '🖊️';
  m['penalty'] = '⚠️';
  m['pencil'] = '✏️';
  m['pension'] = '💰';
  m['pepper'] = '🌶️';
  m['perception'] = '👁️';
  m['performance'] = '🎭';
  m['period'] = '⏱️';
  m['perpendicular'] = '📐';
  m['perseverance'] = '🏃';
  m['persevere'] = '💪';
  m['personality'] = '👤';
  m['perspective'] = '👁️';
  m['pessimism'] = '😕';
  m['pharmacist'] = '💊';
  m['pharmacy'] = '💊';
  m['phenomenon'] = '✨';
  m['philosophy'] = '💭';
  m['phone'] = '📱';
  m['photo'] = '🖼️';
  m['photographer'] = '📷';
  m['photography'] = '📷';
  m['photosynthesis'] = '🌱';
  m['physical'] = '🏃';
  m['physicist'] = '👨‍🔬';
  m['physics'] = '⚛️';
  m['piano'] = '🎹';
  m['pie'] = '🥧';
  m['pig'] = '🐷';
  m['pill'] = '💊';
  m['pilot'] = '👨‍✈️';
  m['pineapple'] = '🍍';
  m['pingpong'] = '🏓';
  m['pink'] = '🌸';
  m['pit'] = '🍑';
  m['pizza'] = '🍕';
  m['plague'] = '🦠';
  m['plaintiff'] = '👤';
  m['plane'] = '✈️';
  m['plant'] = '🌱';
  m['plastic'] = '🗑️';
  m['platform'] = '📱';
  m['play'] = '🎮';
  m['player'] = '🏃';
  m['playground'] = '⚽';
  m['playing'] = '🎮';
  m['pleased'] = '😊';
  m['pleasure'] = '😊';
  m['plot'] = '📖';
  m['podcast'] = '🎙️';
  m['poem'] = '📜';
  m['poet'] = '✍️';
  m['poetry'] = '📝';
  m['point'] = '🔢';
  m['police'] = '👮';
  m['policy'] = '📋';
  m['polite'] = '🙇';
  m['political'] = '🏛️';
  m['politician'] = '👤';
  m['politics'] = '🏛️';
  m['pollutant'] = '💨';
  m['pollute'] = '💨';
  m['pollution'] = '💨';
  m['polygon'] = '⬡';
  m['polynomial'] = '📐';
  m['pond'] = '🪷';
  m['population'] = '👥';
  m['postoffice'] = '📮';
  m['potato'] = '🥔';
  m['potential'] = '🌟';
  m['pouch'] = '🦘';
  m['poverty'] = '💔';
  m['power'] = '⚡';
  m['practical'] = '🛠️';
  m['practice'] = '📝';
  m['practise'] = '📝';
  m['precise'] = '🎯';
  m['precision'] = '🎯';
  m['predator'] = '🦁';
  m['predict'] = '🔮';
  m['prediction'] = '🔮';
  m['prehistoric'] = '🦕';
  m['prejudice'] = '❌';
  m['preliminary'] = '📋';
  m['premier'] = '👔';
  m['premium'] = '💰';
  m['preparation'] = '📝';
  m['prepare'] = '📝';
  m['prescription'] = '📝';
  m['presentation'] = '🎤';
  m['preserve'] = '🌿';
  m['pressure'] = '📊';
  m['pretty'] = '🌸';
  m['prevalent'] = '🌍';
  m['prevention'] = '🛡️';
  m['prey'] = '🐇';
  m['price'] = '🏷️';
  m['pricing'] = '💲';
  m['pride'] = '🦁';
  m['primary'] = '🥇';
  m['prime'] = '👑';
  m['principal'] = '👨‍💼';
  m['principle'] = '🧪';
  m['print'] = '🖨️';
  m['private'] = '🔒';
  m['privilege'] = '👑';
  m['probability'] = '🎲';
  m['procedure'] = '📝';
  m['process'] = '⚙️';
  m['processor'] = '⚙️';
  m['procrastinate'] = '⏰';
  m['producer'] = '🏭';
  m['product'] = '📦';
  m['production'] = '🏭';
  m['profession'] = '🎓';
  m['professional'] = '👔';
  m['professor'] = '👨‍🏫';
  m['proficient'] = '✅';
  m['profit'] = '💰';
  m['profound'] = '🎨';
  m['program'] = '💻';
  m['programmer'] = '👨‍💻';
  m['programming'] = '💻';
  m['project'] = '📋';
  m['prologue'] = '📖';
  m['prominent'] = '⭐';
  m['promotion'] = '📈';
  m['prose'] = '📖';
  m['protagonist'] = '🎭';
  m['protectionism'] = '🚧';
  m['protein'] = '🥩';
  m['protest'] = '🗣️';
  m['protocol'] = '📜';
  m['prototype'] = '🔬';
  m['proud'] = '🥳';
  m['province'] = '🏛️';
  m['provision'] = '📋';
  m['psychologist'] = '🧑‍⚕️';
  m['psychology'] = '🧠';
  m['public'] = '👥';
  m['publisher'] = '📚';
  m['pulse'] = '💓';
  m['pumpkin'] = '🎃';
  m['pun'] = '😄';
  m['punctual'] = '⏰';
  m['purchase'] = '🛒';
  m['pure'] = '💎';
  m['purple'] = '🟣';
  m['puzzle'] = '🧩';
  m['qualification'] = '🏅';
  m['quality'] = '✨';
  m['quantity'] = '🔢';
  m['quarter'] = '¼';
  m['queen'] = '👸';
  m['quiz'] = '❓';
  m['quota'] = '📊';
  m['rabbit'] = '🐰';
  m['race'] = '🏁';
  m['racism'] = '🚫';
  m['radiation'] = '☢️';
  m['radio'] = '📻';
  m['railway'] = '🚃';
  m['rain'] = '🌧️';
  m['rainforest'] = '🌳';
  m['rainy'] = '🌧️';
  m['ratio'] = '➗';
  m['rational'] = '📐';
  m['reaction'] = '💥';
  m['read'] = '📖';
  m['reader'] = '📚';
  m['reading'] = '📖';
  m['realism'] = '🖼️';
  m['reality'] = '🌍';
  m['realm'] = '🏰';
  m['recall'] = '🔙';
  m['recess'] = '🛝';
  m['recession'] = '📉';
  m['recipe'] = '📖';
  m['reciprocal'] = '📐';
  m['record'] = '🏅';
  m['recovery'] = '💪';
  m['recruitment'] = '📝';
  m['recycle'] = '♻️';
  m['recycling'] = '♻️';
  m['red'] = '🔴';
  m['reduction'] = '📉';
  m['referee'] = '👮';
  m['reform'] = '🔄';
  m['regime'] = '👑';
  m['region'] = '🌍';
  m['regulation'] = '📋';
  m['rehabilitation'] = '🏋️';
  m['relationship'] = '💕';
  m['relative'] = '👨‍👩‍👧';
  m['relaxation'] = '😌';
  m['reliability'] = '🔄';
  m['reliable'] = '✅';
  m['relic'] = '🗿';
  m['relief'] = '😌';
  m['religion'] = '⛪';
  m['religious'] = '⛪';
  m['renaissance'] = '🎨';
  m['renew'] = '🔄';
  m['renewable'] = '♻️';
  m['report'] = '📊';
  m['reporter'] = '📰';
  m['representative'] = '👥';
  m['reproduction'] = '👶';
  m['reptile'] = '🐍';
  m['republic'] = '🏛️';
  m['research'] = '📊';
  m['reservation'] = '📝';
  m['reservoir'] = '💧';
  m['residual'] = '📊';
  m['resilience'] = '💪';
  m['resilient'] = '💪';
  m['resolution'] = '✅';
  m['resort'] = '🏖️';
  m['respect'] = '🙇';
  m['respiration'] = '🫁';
  m['respiratory'] = '🫁';
  m['responsibility'] = '📋';
  m['responsible'] = '👔';
  m['rest'] = '😴';
  m['restaurant'] = '🍽️';
  m['result'] = '📊';
  m['resume'] = '📄';
  m['reunion'] = '🤝';
  m['reuse'] = '♻️';
  m['revise'] = '📖';
  m['revision'] = '📖';
  m['revisionist'] = '📖';
  m['revolution'] = '🔄';
  m['revolutionary'] = '🔄';
  m['rhyme'] = '🎵';
  m['rhythm'] = '🎵';
  m['rice'] = '🍚';
  m['right'] = '➡️';
  m['rights'] = '⚖️';
  m['risk'] = '⚠️';
  m['ritual'] = '🕯️';
  m['river'] = '🏞️';
  m['roast'] = '🍗';
  m['robot'] = '🤖';
  m['robotics'] = '🤖';
  m['rocket'] = '🚀';
  m['room'] = '🛏️';
  m['root'] = '🌱';
  m['rotation'] = '🔄';
  m['rough'] = '🪨';
  m['roundabout'] = '🔄';
  m['route'] = '🗺️';
  m['routine'] = '🔄';
  m['rugby'] = '🏉';
  m['ruin'] = '🏯';
  m['ruler'] = '📏';
  m['ruling'] = '👑';
  m['run'] = '🏃';
  m['running'] = '🏃';
  m['rural'] = '🌾';
  m['sad'] = '😢';
  m['sadness'] = '😢';
  m['safari'] = '🦁';
  m['sailor'] = '⚓';
  m['salary'] = '💼';
  m['sales'] = '📈';
  m['salt'] = '🧂';
  m['sample'] = '🧪';
  m['sanction'] = '⚠️';
  m['sand'] = '🏖️';
  m['sandwich'] = '🥪';
  m['sanitary'] = '🧼';
  m['sanitation'] = '🚽';
  m['satire'] = '🎭';
  m['saturday'] = '🎉';
  m['save'] = '💾';
  m['savings'] = '💰';
  m['scalar'] = '🔢';
  m['scale'] = '🐟';
  m['scan'] = '🩻';
  m['scared'] = '😨';
  m['scenery'] = '🏞️';
  m['schedule'] = '📅';
  m['school'] = '🏫';
  m['science'] = '🔬';
  m['scientific'] = '🔬';
  m['scientist'] = '👨‍🔬';
  m['score'] = '🎯';
  m['screen'] = '📺';
  m['script'] = '📝';
  m['sculptor'] = '🗿';
  m['sculpture'] = '🗿';
  m['sea'] = '🌊';
  m['search'] = '🔍';
  m['season'] = '🌸';
  m['second'] = '⏱️';
  m['secretary'] = '📝';
  m['security'] = '🔐';
  m['see'] = '👁️';
  m['segregation'] = '🚧';
  m['self-esteem'] = '😊';
  m['semester'] = '📅';
  m['seminar'] = '💬';
  m['senate'] = '🏛️';
  m['sensor'] = '📡';
  m['sentence'] = '📜';
  m['sequence'] = '🔢';
  m['server'] = '🖥️';
  m['service'] = '💼';
  m['setting'] = '📍';
  m['settlement'] = '🏠';
  m['seven'] = '7️⃣';
  m['shame'] = '😔';
  m['share'] = '📈';
  m['shark'] = '🦈';
  m['sheep'] = '🐑';
  m['shell'] = '🐚';
  m['ship'] = '🚢';
  m['shirt'] = '👕';
  m['shoal'] = '🐟';
  m['shoe'] = '👟';
  m['shoes'] = '👟';
  m['shop'] = '🛍️';
  m['shore'] = '🌊';
  m['short'] = '📝';
  m['show'] = '🎬';
  m['shy'] = '😳';
  m['sick'] = '🤒';
  m['siege'] = '🏰';
  m['sightseeing'] = '🗺️';
  m['significance'] = '⭐';
  m['significant'] = '⭐';
  m['simile'] = '✨';
  m['simulation'] = '🎮';
  m['sing'] = '🎤';
  m['singing'] = '🎤';
  m['sister'] = '👧';
  m['sit'] = '🪑';
  m['six'] = '6️⃣';
  m['skateboard'] = '🛹';
  m['skill'] = '🛠️';
  m['sky'] = '☁️';
  m['slavery'] = '⛓️';
  m['sleep'] = '😴';
  m['slice'] = '🔪';
  m['slope'] = '📐';
  m['slow'] = '🐌';
  m['small'] = '🔵';
  m['smartphone'] = '📱';
  m['smog'] = '🌫️';
  m['snack'] = '🍿';
  m['snake'] = '🐍';
  m['snow'] = '❄️';
  m['snowy'] = '❄️';
  m['soccer'] = '⚽';
  m['social'] = '👥';
  m['society'] = '👥';
  m['sociology'] = '👥';
  m['sock'] = '🧦';
  m['soft'] = '☁️';
  m['software'] = '💿';
  m['soil'] = '🪴';
  m['solar'] = '☀️';
  m['soldier'] = '🪖';
  m['solute'] = '🧂';
  m['solution'] = '💧';
  m['solvent'] = '💧';
  m['son'] = '👦';
  m['song'] = '🎵';
  m['sonnet'] = '📜';
  m['sore'] = '🤕';
  m['sorrow'] = '😢';
  m['sound'] = '🔊';
  m['souvenir'] = '🎁';
  m['sovereign'] = '👑';
  m['sovereignty'] = '👑';
  m['speak'] = '💬';
  m['speaker'] = '🔊';
  m['specialist'] = '🎯';
  m['species'] = '🧬';
  m['specific'] = '🎯';
  m['speed'] = '⚡';
  m['spice'] = '🌶️';
  m['spider'] = '🕷️';
  m['sport'] = '⚽';
  m['sports'] = '⚽';
  m['spring'] = '🌸';
  m['stamina'] = '⚡';
  m['stand'] = '🧍';
  m['stanza'] = '📜';
  m['star'] = '⭐';
  m['starter'] = '🍲';
  m['state'] = '🏛️';
  m['station'] = '🚉';
  m['statistic'] = '📊';
  m['statistics'] = '📊';
  m['status'] = '📊';
  m['statute'] = '📜';
  m['steam'] = '♨️';
  m['stem'] = '🌿';
  m['stepbrother'] = '👦';
  m['stepfather'] = '👨';
  m['stepmother'] = '👩';
  m['stepsister'] = '👧';
  m['stereotype'] = '🖼️';
  m['sterile'] = '🧼';
  m['stingy'] = '💰';
  m['stir'] = '🥄';
  m['stock'] = '📈';
  m['stomach'] = '🫃';
  m['stomachache'] = '🤢';
  m['storage'] = '💾';
  m['store'] = '🏪';
  m['storm'] = '⛈️';
  m['story'] = '📖';
  m['strategy'] = '📋';
  m['strawberry'] = '🍓';
  m['stream'] = '📺';
  m['strength'] = '💪';
  m['stress'] = '😫';
  m['strike'] = '✊';
  m['strong'] = '💪';
  m['student'] = '🧑‍🎓';
  m['studious'] = '📚';
  m['study'] = '📖';
  m['style'] = '🎨';
  m['subject'] = '📚';
  m['subsidy'] = '💰';
  m['subway'] = '🚇';
  m['sugar'] = '🍬';
  m['suitcase'] = '🧳';
  m['summarize'] = '📝';
  m['summary'] = '📋';
  m['summer'] = '☀️';
  m['sun'] = '☀️';
  m['sunday'] = '⛪';
  m['sunny'] = '☀️';
  m['supermarket'] = '🛒';
  m['supervisor'] = '👨‍💼';
  m['supply'] = '📦';
  m['surgeon'] = '👨‍⚕️';
  m['surgery'] = '🏥';
  m['surprised'] = '😲';
  m['survival'] = '🪵';
  m['survive'] = '💪';
  m['sushi'] = '🍣';
  m['sustain'] = '🌱';
  m['sustainable'] = '🌍';
  m['swarm'] = '🐛';
  m['sweep'] = '🧹';
  m['swim'] = '🏊';
  m['swimming'] = '🏊';
  m['syllabus'] = '📋';
  m['symbol'] = '🔣';
  m['symmetry'] = '⚖️';
  m['sympathy'] = '💗';
  m['symptom'] = '🤒';
  m['system'] = '🖥️';
  m['t-shirt'] = '👕';
  m['table'] = '🪑';
  m['tablet'] = '💊';
  m['taco'] = '🌮';
  m['tactic'] = '🎯';
  m['tail'] = '🐕';
  m['tailor'] = '🧵';
  m['tale'] = '📖';
  m['talent'] = '⭐';
  m['tap'] = '👆';
  m['task'] = '✅';
  m['tax'] = '🧾';
  m['taxi'] = '🚕';
  m['tea'] = '🍵';
  m['teacher'] = '👩‍🏫';
  m['team'] = '👥';
  m['teamwork'] = '🤝';
  m['technique'] = '🎯';
  m['technological'] = '💻';
  m['technology'] = '💻';
  m['teeth'] = '🦷';
  m['telephone'] = '☎️';
  m['telescope'] = '🔭';
  m['television'] = '📺';
  m['temperament'] = '😎';
  m['temperature'] = '🌡️';
  m['temple'] = '🛕';
  m['ten'] = '🔟';
  m['tender'] = '💝';
  m['tennis'] = '🎾';
  m['terminal'] = '✈️';
  m['territory'] = '🗺️';
  m['terror'] = '😨';
  m['test'] = '📝';
  m['textbook'] = '📘';
  m['theater'] = '🎭';
  m['theme'] = '🎨';
  m['theory'] = '📐';
  m['therapy'] = '🧘';
  m['thermometer'] = '🌡️';
  m['thesis'] = '📜';
  m['think'] = '🤔';
  m['thirsty'] = '💧';
  m['thousand'] = '🔢';
  m['three'] = '3️⃣';
  m['thrive'] = '🌿';
  m['throat'] = '👄';
  m['thunder'] = '⚡';
  m['ticket'] = '🎫';
  m['tidy'] = '🧹';
  m['tiger'] = '🐯';
  m['time'] = '⏰';
  m['timeline'] = '📊';
  m['timetable'] = '📅';
  m['tired'] = '😴';
  m['tissue'] = '🧬';
  m['toast'] = '🍞';
  m['today'] = '📅';
  m['tolerance'] = '🤝';
  m['tomato'] = '🍅';
  m['tomorrow'] = '📆';
  m['tone'] = '🎵';
  m['tongue'] = '👅';
  m['tooth'] = '🦷';
  m['toothache'] = '🦷';
  m['tough'] = '💪';
  m['tour'] = '🚌';
  m['tourism'] = '🏖️';
  m['tourist'] = '📸';
  m['tournament'] = '🏆';
  m['tower'] = '🗼';
  m['toy'] = '🧸';
  m['trade'] = '🤝';
  m['trading'] = '📈';
  m['tradition'] = '📜';
  m['traditional'] = '🏮';
  m['traffic'] = '🚦';
  m['train'] = '🚂';
  m['training'] = '🏋️';
  m['trait'] = '⭐';
  m['transaction'] = '💳';
  m['translator'] = '🌍';
  m['transmission'] = '📶';
  m['travel'] = '✈️';
  m['treatment'] = '🏥';
  m['treaty'] = '📜';
  m['tree'] = '🌳';
  m['trek'] = '🥾';
  m['tribunal'] = '⚖️';
  m['trimester'] = '📅';
  m['trip'] = '🧳';
  m['triple'] = '3️⃣';
  m['triumph'] = '🏆';
  m['trophy'] = '🏆';
  m['truck'] = '🚚';
  m['trunk'] = '🐘';
  m['trust'] = '🤝';
  m['truth'] = '✨';
  m['tshirt'] = '👕';
  m['tunnel'] = '🕳️';
  m['turtle'] = '🐢';
  m['tusk'] = '🐘';
  m['tutorial'] = '📖';
  m['tv'] = '📺';
  m['twin'] = '👯';
  m['two'] = '2️⃣';
  m['typhoon'] = '🌀';
  m['ui'] = '🖥️';
  m['uncertainty'] = '❓';
  m['uncle'] = '🧔';
  m['understand'] = '💡';
  m['understanding'] = '💡';
  m['unemployment'] = '❌';
  m['uniform'] = '👕';
  m['unity'] = '🤝';
  m['university'] = '🏛️';
  m['up'] = '⬆️';
  m['update'] = '🔄';
  m['upload'] = '⬆️';
  m['upset'] = '😞';
  m['urban'] = '🏙️';
  m['user'] = '👤';
  m['ux'] = '💡';
  m['vacation'] = '🏖️';
  m['vaccine'] = '💉';
  m['validity'] = '✅';
  m['valley'] = '🏞️';
  m['valuable'] = '💎';
  m['value'] = '💰';
  m['variable'] = '🔢';
  m['vassal'] = '👤';
  m['vector'] = '➡️';
  m['vegetable'] = '🥕';
  m['vehicle'] = '🚗';
  m['velocity'] = '🚀';
  m['venture'] = '🚀';
  m['verdict'] = '⚖️';
  m['verse'] = '📜';
  m['vibration'] = '📳';
  m['victory'] = '🏆';
  m['video'] = '📹';
  m['viewpoint'] = '👁️';
  m['vinegar'] = '🍶';
  m['violation'] = '⚠️';
  m['violence'] = '💥';
  m['virtual'] = '💻';
  m['virtue'] = '🌟';
  m['virus'] = '🦠';
  m['visa'] = '📜';
  m['visit'] = '🚪';
  m['visual'] = '👁️';
  m['vital'] = '💪';
  m['vitamin'] = '💊';
  m['vlog'] = '📹';
  m['vocation'] = '🎯';
  m['volcano'] = '🌋';
  m['volleyball'] = '🏐';
  m['volunteer'] = '🙋';
  m['vote'] = '🗳️';
  m['voyage'] = '⛵';
  m['wage'] = '💴';
  m['waiter'] = '👨‍🍳';
  m['waitress'] = '👩‍🍳';
  m['walk'] = '🚶';
  m['war'] = '⚔️';
  m['warm'] = '☀️';
  m['warming'] = '🌡️';
  m['wash'] = '🧼';
  m['waste'] = '🗑️';
  m['watch'] = '⌚';
  m['water'] = '💧';
  m['waterfall'] = '💦';
  m['watermelon'] = '🍉';
  m['wave'] = '🌊';
  m['weakness'] = '😔';
  m['wealth'] = '💰';
  m['weapon'] = '🗡️';
  m['weather'] = '🌤️';
  m['webpage'] = '🌐';
  m['website'] = '🌐';
  m['wedding'] = '💒';
  m['week'] = '📅';
  m['weekend'] = '📅';
  m['welfare'] = '🏠';
  m['wellness'] = '😊';
  m['wetland'] = '🏞️';
  m['whale'] = '🐋';
  m['whisk'] = '🥚';
  m['white'] = '⚪';
  m['whiteboard'] = '📋';
  m['wholesale'] = '🏭';
  m['wife'] = '👩';
  m['wifi'] = '📶';
  m['wild'] = '🦁';
  m['wilderness'] = '🌲';
  m['wildlife'] = '🦁';
  m['win'] = '🏆';
  m['wind'] = '💨';
  m['window'] = '🪟';
  m['windy'] = '💨';
  m['wing'] = '🪽';
  m['winner'] = '🏆';
  m['winter'] = '❄️';
  m['wisdom'] = '🧘';
  m['witness'] = '👁️';
  m['work'] = '💼';
  m['workout'] = '💪';
  m['workplace'] = '🏢';
  m['workshop'] = '🛠️';
  m['worried'] = '😟';
  m['worry'] = '😟';
  m['wound'] = '🩹';
  m['write'] = '✍️';
  m['writer'] = '✍️';
  m['writing'] = '✍️';
  m['x-ray'] = '🩻';
  m['year'] = '📅';
  m['yellow'] = '🟡';
  m['yesterday'] = '⏪';
  m['yoga'] = '🧘';
  m['zealot'] = '🔥';
  m['zebra'] = '🦓';
  m['zinc'] = '💊';
  m['zoo'] = '🦁';
})();

const EMOJI_KEYWORDS: Array<{ pattern: RegExp; emoji: string }> = [
  // 家庭
  { pattern: /grand(father|pa|dad|parent)/i, emoji: '👴' },
  { pattern: /grand(mother|ma|mom|parent)/i, emoji: '👵' },
  { pattern: /parent/i, emoji: '👨‍👩' },
  { pattern: /famil/i, emoji: '👨‍👩‍👧' },
  { pattern: /brother|sibling/i, emoji: '👦' },
  { pattern: /sister/i, emoji: '👧' },
  { pattern: /baby|infant|newborn/i, emoji: '👶' },
  { pattern: /child|kid/i, emoji: '🧒' },
  { pattern: /cousin|nephew|niece/i, emoji: '🧑' },
  // 动物
  { pattern: /butterfl|moth/i, emoji: '🦋' },
  { pattern: /dinosaur|trex/i, emoji: '🦖' },
  { pattern: /elephant/i, emoji: '🐘' },
  { pattern: /kangaroo/i, emoji: '🦘' },
  { pattern: /giraffe/i, emoji: '🦒' },
  { pattern: /monkey|ape|gorilla/i, emoji: '🐵' },
  { pattern: /panda/i, emoji: '🐼' },
  { pattern: /rabbit|bunny|hare/i, emoji: '🐰' },
  { pattern: /cat|kitten|feline/i, emoji: '🐱' },
  { pattern: /dog|puppy|canine/i, emoji: '🐶' },
  { pattern: /bird|avian/i, emoji: '🐦' },
  { pattern: /fish|fishing/i, emoji: '🐟' },
  { pattern: /shark/i, emoji: '🦈' },
  { pattern: /whale/i, emoji: '🐋' },
  { pattern: /turtle|tortoise/i, emoji: '🐢' },
  { pattern: /snake|serpent|cobra/i, emoji: '🐍' },
  { pattern: /bee|wasp/i, emoji: '🐝' },
  { pattern: /ant/i, emoji: '🐜' },
  { pattern: /insect|bug/i, emoji: '🐛' },
  { pattern: /animal|pet/i, emoji: '🐾' },
  // 食物
  { pattern: /breakfast/i, emoji: '🍳' },
  { pattern: /lunch|brunch/i, emoji: '🥪' },
  { pattern: /dinner|supper/i, emoji: '🍽️' },
  { pattern: /strawberr/i, emoji: '🍓' },
  { pattern: /apple/i, emoji: '🍎' },
  { pattern: /banana/i, emoji: '🍌' },
  { pattern: /orange|citrus/i, emoji: '🍊' },
  { pattern: /grape/i, emoji: '🍇' },
  { pattern: /pineapple/i, emoji: '🍍' },
  { pattern: /watermelon/i, emoji: '🍉' },
  { pattern: /vegetable|veggie/i, emoji: '🥕' },
  { pattern: /fruit/i, emoji: '🍎' },
  { pattern: /rice/i, emoji: '🍚' },
  { pattern: /bread|toast/i, emoji: '🍞' },
  { pattern: /noodle|pasta|soup/i, emoji: '🍜' },
  { pattern: /pizza/i, emoji: '🍕' },
  { pattern: /burger|hamburger/i, emoji: '🍔' },
  { pattern: /sandwich/i, emoji: '🥪' },
  { pattern: /cheese/i, emoji: '🧀' },
  { pattern: /milk|dairy/i, emoji: '🥛' },
  { pattern: /cake|pastry|cupcake/i, emoji: '🍰' },
  { pattern: /cookie|biscuit/i, emoji: '🍪' },
  { pattern: /chocolate|cocoa/i, emoji: '🍫' },
  { pattern: /candy|sweets/i, emoji: '🍬' },
  { pattern: /ice cream/i, emoji: '🍦' },
  { pattern: /coffee/i, emoji: '☕' },
  { pattern: /tea/i, emoji: '🍵' },
  { pattern: /juice/i, emoji: '🧃' },
  { pattern: /honey/i, emoji: '🍯' },
  // 学校
  { pattern: /school|classroom/i, emoji: '🏫' },
  { pattern: /teacher|instructor/i, emoji: '👩‍🏫' },
  { pattern: /student|pupil/i, emoji: '👨‍🎓' },
  { pattern: /book|novel|story/i, emoji: '📖' },
  { pattern: /library/i, emoji: '📚' },
  { pattern: /pencil|crayon/i, emoji: '✏️' },
  { pattern: /eraser/i, emoji: '🧽' },
  { pattern: /test|exam|quiz/i, emoji: '📝' },
  { pattern: /homework|assignment/i, emoji: '📝' },
  { pattern: /graduation|graduate/i, emoji: '🎓' },
  // 运动
  { pattern: /football|soccer/i, emoji: '⚽' },
  { pattern: /basketball/i, emoji: '🏀' },
  { pattern: /baseball/i, emoji: '⚾' },
  { pattern: /tennis/i, emoji: '🎾' },
  { pattern: /volleyball/i, emoji: '🏐' },
  { pattern: /swim|swimming|pool/i, emoji: '🏊' },
  { pattern: /run|running|jog|marathon/i, emoji: '🏃' },
  { pattern: /jump|hop|leap/i, emoji: '🦘' },
  { pattern: /bike|bicycle|cycling/i, emoji: '🚲' },
  { pattern: /dance|dancing/i, emoji: '💃' },
  { pattern: /sing|singer/i, emoji: '🎤' },
  { pattern: /music|song/i, emoji: '🎵' },
  { pattern: /game|gaming|videogame/i, emoji: '🎮' },
  { pattern: /sport|exercise/i, emoji: '⚽' },
  // 交通
  { pattern: /car|automobile/i, emoji: '🚗' },
  { pattern: /bus/i, emoji: '🚌' },
  { pattern: /truck|van/i, emoji: '🚚' },
  { pattern: /taxi|cab/i, emoji: '🚕' },
  { pattern: /train|railway/i, emoji: '🚂' },
  { pattern: /subway|metro/i, emoji: '🚇' },
  { pattern: /plane|aircraft|jet/i, emoji: '✈️' },
  { pattern: /boat|ship|cruise/i, emoji: '⛵' },
  { pattern: /rocket|spaceship/i, emoji: '🚀' },
  // 天气自然
  { pattern: /sun|sunny/i, emoji: '☀️' },
  { pattern: /moon|lunar/i, emoji: '🌙' },
  { pattern: /star/i, emoji: '⭐' },
  { pattern: /cloud|cloudy/i, emoji: '☁️' },
  { pattern: /rain|rainy/i, emoji: '🌧️' },
  { pattern: /snow|snowy/i, emoji: '❄️' },
  { pattern: /wind|windy/i, emoji: '💨' },
  { pattern: /tree|forest|woods/i, emoji: '🌳' },
  { pattern: /flower|blossom/i, emoji: '🌸' },
  { pattern: /grass|lawn/i, emoji: '🌱' },
  { pattern: /mountain|hill/i, emoji: '⛰️' },
  { pattern: /river|stream/i, emoji: '🏞️' },
  { pattern: /sea|ocean|beach|coast/i, emoji: '🌊' },
  { pattern: /water|ocean/i, emoji: '💧' },
  // 房屋
  { pattern: /house|home|building/i, emoji: '🏠' },
  { pattern: /room|bedroom|bathroom|kitchen/i, emoji: '🛏️' },
  { pattern: /door|gate/i, emoji: '🚪' },
  { pattern: /bed|sleep|pillow/i, emoji: '🛏️' },
  { pattern: /table|desk/i, emoji: '🪑' },
  { pattern: /chair|seat/i, emoji: '🪑' },
  { pattern: /fridge|refrigerator/i, emoji: '🧊' },
  // 科技
  { pattern: /computer|laptop|pc/i, emoji: '💻' },
  { pattern: /phone|mobile|cell/i, emoji: '📱' },
  { pattern: /television|tv/i, emoji: '📺' },
  { pattern: /camera|photo/i, emoji: '📷' },
  // 情感
  { pattern: /happy|joy|fun/i, emoji: '😊' },
  { pattern: /sad|sadness/i, emoji: '😢' },
  { pattern: /angry|mad/i, emoji: '😡' },
  { pattern: /love|heart/i, emoji: '❤️' },
  { pattern: /laugh|laughing/i, emoji: '😂' },
  { pattern: /cry|crying/i, emoji: '😭' },
  { pattern: /scared|fear/i, emoji: '😨' },
  { pattern: /sleep|sleepy|tired/i, emoji: '😴' },
  // 时间
  { pattern: /time|clock/i, emoji: '⏰' },
  { pattern: /today/i, emoji: '📅' },
  { pattern: /tomorrow/i, emoji: '📆' },
  { pattern: /yesterday/i, emoji: '⏪' },
  { pattern: /morning/i, emoji: '🌅' },
  { pattern: /night|midnight/i, emoji: '🌙' },
  { pattern: /birthday/i, emoji: '🎂' },
  { pattern: /christmas|holiday/i, emoji: '🎄' },
  { pattern: /party|celebration/i, emoji: '🎉' },
  // 职业
  { pattern: /doctor|medical/i, emoji: '👨‍⚕️' },
  { pattern: /police/i, emoji: '👮' },
  { pattern: /chef|cook/i, emoji: '👨‍🍳' },
  { pattern: /farm|farming/i, emoji: '👨‍🌾' },
  { pattern: /artist|paint/i, emoji: '👨‍🎨' },
  // 常见
  { pattern: /friend/i, emoji: '👫' },
  { pattern: /boy/i, emoji: '👦' },
  { pattern: /girl/i, emoji: '👧' },
  { pattern: /man|men/i, emoji: '👨' },
  { pattern: /woman|women/i, emoji: '👩' },
  { pattern: /eye|see|look/i, emoji: '👁️' },
  { pattern: /ear|hear|listen/i, emoji: '👂' },
  { pattern: /walk/i, emoji: '🚶' },
  { pattern: /fly/i, emoji: '✈️' },
  { pattern: /eat|food/i, emoji: '🍽️' },
  { pattern: /drink|beverage/i, emoji: '🥤' },
  // 学校扩展
  { pattern: /subject|textbook|curriculum/i, emoji: '📚' },
  { pattern: /homework|assignment|project/i, emoji: '📝' },
  { pattern: /quiz|test|exam/i, emoji: '❓' },
  { pattern: /score|grade|mark|point/i, emoji: '🎯' },
  { pattern: /diploma|certificate|qualification/i, emoji: '🎓' },
  { pattern: /achievement|trophy/i, emoji: '🏆' },
  { pattern: /knowledge|understanding|wisdom/i, emoji: '🧠' },
  { pattern: /skill|ability|talent|capability/i, emoji: '💪' },
  { pattern: /potential/i, emoji: '🌟' },
  { pattern: /schedule|timetable/i, emoji: '📅' },
  { pattern: /backpack|uniform/i, emoji: '🎒' },
  { pattern: /classmate|classroom|student/i, emoji: '👥' },
  { pattern: /principal|teacher|instructor/i, emoji: '👨‍🏫' },
  // 旅行扩展
  { pattern: /travel|trip|journey|tour|voyage/i, emoji: '✈️' },
  { pattern: /airport|station/i, emoji: '🚉' },
  { pattern: /passport|visa/i, emoji: '📘' },
  { pattern: /luggage|suitcase/i, emoji: '🧳' },
  { pattern: /ticket/i, emoji: '🎫' },
  { pattern: /hotel|motel|inn/i, emoji: '🏨' },
  { pattern: /sightseeing|tourist|destination/i, emoji: '🗺️' },
  { pattern: /passenger|crew/i, emoji: '👥' },
  { pattern: /driver|pilot|captain/i, emoji: '👨‍✈️' },
  { pattern: /departure|arrival/i, emoji: '🚪' },
  { pattern: /delay|cancel/i, emoji: '⏳' },
  { pattern: /vacation|holiday|weekend/i, emoji: '🏖️' },
  // 爱好
  { pattern: /paint|draw/i, emoji: '🎨' },
  { pattern: /sing|song|music/i, emoji: '🎤' },
  { pattern: /dance|dancing/i, emoji: '💃' },
  { pattern: /read|book|novel/i, emoji: '📖' },
  { pattern: /write|writing/i, emoji: '✍️' },
  { pattern: /collect|collecting/i, emoji: '📦' },
  { pattern: /puzzle|jigsaw/i, emoji: '🧩' },
  { pattern: /toy|doll/i, emoji: '🧸' },
  { pattern: /kite/i, emoji: '🪁' },
  { pattern: /balloon/i, emoji: '🎈' },
  { pattern: /bicycle|bike|cycling/i, emoji: '🚲' },
  { pattern: /skateboard|skating/i, emoji: '🛹' },
  // 运动扩展
  { pattern: /badminton/i, emoji: '🏸' },
  { pattern: /tennis|ping pong|table tennis/i, emoji: '🎾' },
  { pattern: /swim|swimming|pool/i, emoji: '🏊' },
  { pattern: /basketball|basket/i, emoji: '🏀' },
  { pattern: /football|soccer|soccer|futbol/i, emoji: '⚽' },
  { pattern: /volleyball/i, emoji: '🏐' },
  { pattern: /baseball/i, emoji: '⚾' },
  { pattern: /run|running|marathon|race/i, emoji: '🏃' },
  { pattern: /jump|hop|leap|high jump|long jump/i, emoji: '🦘' },
  { pattern: /coach|referee|ref/i, emoji: '👨‍🏫' },
  { pattern: /victory|champion|tournament/i, emoji: '🏆' },
  { pattern: /defeat|lose/i, emoji: '😢' },
  { pattern: /goal|score/i, emoji: '🥅' },
  { pattern: /record|medal|trophy/i, emoji: '🏅' },
  { pattern: /train|training|practice/i, emoji: '🏋️' },
  { pattern: /gymnastics|athlete/i, emoji: '🤸' },
  { pattern: /team|player|teammate/i, emoji: '👥' },
  // 动物分类
  { pattern: /mammal/i, emoji: '🐄' },
  { pattern: /reptile|snake|lizard/i, emoji: '🐍' },
  { pattern: /amphibian|frog|toad/i, emoji: '🐸' },
  { pattern: /insect|bug|bee|ant/i, emoji: '🐜' },
  { pattern: /wild|wildlife|jungle|forest|rainforest/i, emoji: '🦁' },
  { pattern: /domestic|farm|ranch/i, emoji: '🌾' },
  { pattern: /aquarium|fish|aquatic/i, emoji: '🐠' },
  { pattern: /nest|hive|burrow|den/i, emoji: '🪺' },
  { pattern: /habitat|species|ecosystem/i, emoji: '🌍' },
  { pattern: /extinct|endangered/i, emoji: '🦕' },
  { pattern: /predator|hunter/i, emoji: '🦁' },
  { pattern: /prey/i, emoji: '🐇' },
  { pattern: /herd|flock|shoal|swarm|pack|colony|pride/i, emoji: '🐄' },
  { pattern: /pouch|kangaroo/i, emoji: '🦘' },
  { pattern: /fin|gill|scale/i, emoji: '🐟' },
  { pattern: /wing|feather|bird|avian/i, emoji: '🪽' },
  { pattern: /shell|turtle|tortoise/i, emoji: '🐢' },
  { pattern: /claw|talon|paw|hoof/i, emoji: '🐾' },
  { pattern: /horn|tusk/i, emoji: '🦏' },
  { pattern: /trunk|elephant/i, emoji: '🐘' },
  { pattern: /mane|lion/i, emoji: '🦁' },
  { pattern: /tail/i, emoji: '🐕' },
  { pattern: /beak|bill/i, emoji: '🐦' },
  // 情绪
  { pattern: /happy|joy|joyful|delight|glad|pleased/i, emoji: '😊' },
  { pattern: /sad|sorrow|sadness|grief|upset|despair/i, emoji: '😢' },
  { pattern: /angry|mad|furious|anger/i, emoji: '😡' },
  { pattern: /tired|fatigue|exhaust/i, emoji: '😴' },
  { pattern: /hungry|hunger/i, emoji: '🍽️' },
  { pattern: /thirsty|thirst/i, emoji: '💧' },
  { pattern: /excited|thrill/i, emoji: '🤩' },
  { pattern: /bored|boredom/i, emoji: '😐' },
  { pattern: /scared|afraid|fear|fright|horror|terror/i, emoji: '😨' },
  { pattern: /proud/i, emoji: '🥳' },
  { pattern: /shy|bashful/i, emoji: '😳' },
  { pattern: /nervous|anxiety|anxious|stress/i, emoji: '😰' },
  { pattern: /worried|worry|concern/i, emoji: '😟' },
  { pattern: /surprised|shock|astonish/i, emoji: '😲' },
  { pattern: /confused|puzzle|confusion/i, emoji: '😕' },
  { pattern: /curious|curiosity/i, emoji: '🤔' },
  { pattern: /brave|courage|courageous/i, emoji: '🦁' },
  { pattern: /hopeful|hope/i, emoji: '🌟' },
  { pattern: /hopeless|despair/i, emoji: '💔' },
  // 社会
  { pattern: /friendship|friendly/i, emoji: '👫' },
  { pattern: /kind|kindness/i, emoji: '💗' },
  { pattern: /cruel|cruelty/i, emoji: '😠' },
  { pattern: /mercy|merciful/i, emoji: '🙏' },
  { pattern: /compassion|sympathy|empathy/i, emoji: '💝' },
  { pattern: /respect|respectful/i, emoji: '🙇' },
  { pattern: /tolerate|tolerance/i, emoji: '🤝' },
  { pattern: /patience|patient/i, emoji: '⏳' },
  // 身体健康
  { pattern: /healthy|health|fitness/i, emoji: '💪' },
  { pattern: /sick|ill|illness|disease/i, emoji: '🤒' },
  { pattern: /cough|cold|flu/i, emoji: '🤧' },
  { pattern: /fever|temperature/i, emoji: '🤒' },
  { pattern: /headache|toothache|backache|stomachache|sore/i, emoji: '🤕' },
  { pattern: /medicine|pill|tablet|capsule|drug/i, emoji: '💊' },
  { pattern: /hospital|clinic|pharmacy/i, emoji: '🏥' },
  { pattern: /doctor|nurse|medical/i, emoji: '👨‍⚕️' },
  { pattern: /symptom/i, emoji: '🤒' },
  { pattern: /injury|injure|wound/i, emoji: '🩹' },
  { pattern: /pain|hurt/i, emoji: '😣' },
  { pattern: /treatment|therapy|recover|recovery/i, emoji: '🏥' },
  { pattern: /exercise|workout/i, emoji: '🏃' },
  { pattern: /diet|nutrition|calorie/i, emoji: '🥗' },
  { pattern: /vitamin|protein|nutrient/i, emoji: '💊' },
  { pattern: /muscle|strength/i, emoji: '💪' },
  { pattern: /bone|skeleton/i, emoji: '🦴' },
  { pattern: /brain|mind/i, emoji: '🧠' },
  { pattern: /heart|cardio/i, emoji: '❤️' },
  { pattern: /lung|breathe|respiration/i, emoji: '🫁' },
  { pattern: /stomach|digest|digestion/i, emoji: '🫃' },
  { pattern: /weakness|weak/i, emoji: '😔' },
  // 科学
  { pattern: /science|scientist/i, emoji: '🔬' },
  { pattern: /experiment|lab|laboratory/i, emoji: '🧪' },
  { pattern: /research|study/i, emoji: '📊' },
  { pattern: /discovery|discover|invention|invent/i, emoji: '💡' },
  { pattern: /theory|thesis/i, emoji: '📐' },
  { pattern: /hypothesis/i, emoji: '❓' },
  { pattern: /data|analysis|analyze/i, emoji: '📊' },
  { pattern: /conclusion|conclude/i, emoji: '✅' },
  { pattern: /chemistry|chemical/i, emoji: '⚗️' },
  { pattern: /physics|physical/i, emoji: '⚛️' },
  { pattern: /biology|biological|life science/i, emoji: '🧬' },
  { pattern: /mathematics|math/i, emoji: '🔢' },
  { pattern: /astronomy|space|star|planet/i, emoji: '🌌' },
  { pattern: /geology|geological|earth science|rock|stone/i, emoji: '🪨' },
  // 自然
  { pattern: /nature|natural|environment/i, emoji: '🌿' },
  { pattern: /plant|leaf|root|stem|flower|grass/i, emoji: '🌱' },
  { pattern: /forest|jungle|rainforest|wood/i, emoji: '🌳' },
  { pattern: /ocean|sea|beach|coast|shore/i, emoji: '🌊' },
  { pattern: /desert/i, emoji: '🏜️' },
  { pattern: /mountain|hill|peak/i, emoji: '⛰️' },
  { pattern: /river|lake|water/i, emoji: '🏞️' },
  { pattern: /valley|canyon/i, emoji: '🏞️' },
  { pattern: /island/i, emoji: '🏝️' },
  { pattern: /global warming|climate|ozone|carbon dioxide/i, emoji: '🌡️' },
  { pattern: /oxygen|hydrogen|gas/i, emoji: '💨' },
  { pattern: /sky|cloud|weather/i, emoji: '☁️' },
  { pattern: /earthquake|volcano/i, emoji: '🌋' },
  { pattern: /wave|tide|current/i, emoji: '🌊' },
  // 技术
  { pattern: /computer|laptop|desktop|pc/i, emoji: '💻' },
  { pattern: /phone|smartphone|mobile|telephone|cellphone/i, emoji: '📱' },
  { pattern: /tablet|ipad/i, emoji: '📱' },
  { pattern: /internet|online|website|web/i, emoji: '🌐' },
  { pattern: /email|e-mail|mail/i, emoji: '📧' },
  { pattern: /message|chat|text/i, emoji: '💬' },
  { pattern: /video|video call|video chat/i, emoji: '📹' },
  { pattern: /camera|photo|photograph/i, emoji: '📷' },
  { pattern: /screen|display|monitor/i, emoji: '📺' },
  { pattern: /keyboard/i, emoji: '⌨️' },
  { pattern: /software|hardware|program|app|application|system|network/i, emoji: '💻' },
  { pattern: /password|passcode|login/i, emoji: '🔐' },
  { pattern: /user|member/i, emoji: '👤' },
  { pattern: /file|folder|document/i, emoji: '📁' },
  { pattern: /download/i, emoji: '⬇️' },
  { pattern: /upload/i, emoji: '⬆️' },
  { pattern: /click|tap|press/i, emoji: '👆' },
  { pattern: /save|backup/i, emoji: '💾' },
  { pattern: /delete|remove|erase/i, emoji: '🗑️' },
  { pattern: /copy|paste/i, emoji: '📋' },
  { pattern: /print|printer/i, emoji: '🖨️' },
  { pattern: /digital|technology|tech/i, emoji: '🔢' },
  { pattern: /offline|disconnect/i, emoji: '⚫' },
  // 媒体
  { pattern: /television|tv|television/i, emoji: '📺' },
  { pattern: /radio|broadcast/i, emoji: '📻' },
  { pattern: /program|show|channel/i, emoji: '📺' },
  { pattern: /advertisement|ad|commercial|advertise|advertising/i, emoji: '📢' },
  { pattern: /newspaper|magazine|journal|news/i, emoji: '📰' },
  { pattern: /journalist|reporter|editor|writer/i, emoji: '📝' },
  { pattern: /article|headline|story|report/i, emoji: '📄' },
  { pattern: /media|social media|networking/i, emoji: '📺' },
  // 节日文化
  { pattern: /festival|festive|celebrate|celebration/i, emoji: '🎉' },
  { pattern: /holiday|vacation/i, emoji: '🎉' },
  { pattern: /tradition|traditional|custom|heritage/i, emoji: '📜' },
  { pattern: /habit|routine/i, emoji: '🔄' },
  { pattern: /ritual|ceremony|ceremonial/i, emoji: '🎎' },
  { pattern: /wedding|marriage|marry/i, emoji: '💒' },
  { pattern: /birthday|anniversary/i, emoji: '🎂' },
  { pattern: /party|gathering|reunion|celebration/i, emoji: '🎉' },
  { pattern: /dance|dancing|dancer/i, emoji: '💃' },
  { pattern: /song|music|melody/i, emoji: '🎵' },
  { pattern: /art|painting|draw|drawing|picture/i, emoji: '🎨' },
  { pattern: /sculpture|statue/i, emoji: '🗿' },
  { pattern: /architecture|building|architect/i, emoji: '🏛️' },
  { pattern: /literature|book|novel|story|writing/i, emoji: '📚' },
  { pattern: /poem|poetry|poet/i, emoji: '📝' },
  { pattern: /drama|theater|theatre|play/i, emoji: '🎭' },
  { pattern: /film|movie|cinema/i, emoji: '🎬' },
  { pattern: /opera|ballet|concert|performance|show/i, emoji: '🎭' },
  { pattern: /exhibition|museum|gallery/i, emoji: '🖼️' },
  { pattern: /culture|cultural|civilization/i, emoji: '🌍' },
  { pattern: /history|historical|past/i, emoji: '📜' },
  { pattern: /ancient|old|historic/i, emoji: '🏺' },
  { pattern: /modern|contemporary/i, emoji: '🏢' },
  { pattern: /folklore|myth|legend|story/i, emoji: '📖' },
  { pattern: /decorate|decoration|decor/i, emoji: '🎨' },
  { pattern: /costume|outfit|clothing|dress/i, emoji: '👘' },
  { pattern: /symbol|sign|mark|emblem/i, emoji: '🔣' },
  // 食物动作
  { pattern: /cook|chef|cooking/i, emoji: '👨‍🍳' },
  { pattern: /bake|baking|bread|cake/i, emoji: '🥖' },
  { pattern: /fry|fried|frying/i, emoji: '🍳' },
  { pattern: /roast|grill|toast/i, emoji: '🔥' },
  { pattern: /boil|boiling|steam|steaming/i, emoji: '♨️' },
  { pattern: /chop|slice|cut|dice|grate|peel/i, emoji: '🔪' },
  { pattern: /stir|mix|whisk|knead/i, emoji: '🥄' },
  { pattern: /season|spice|flavor|taste/i, emoji: '🧂' },
  { pattern: /sugar|sweet|candy/i, emoji: '🍬' },
  { pattern: /salt|salty/i, emoji: '🧂' },
  { pattern: /pepper|spicy|hot/i, emoji: '🌶️' },
  { pattern: /oil|butter|fat/i, emoji: '🧈' },
  { pattern: /vinegar|sour|acid/i, emoji: '🍶' },
  { pattern: /cheese|dairy|milk|cream/i, emoji: '🧀' },
  { pattern: /flour|grain|wheat|bread/i, emoji: '🌾' },
  { pattern: /egg|omelet/i, emoji: '🥚' },
  { pattern: /cookie|biscuit|pastry/i, emoji: '🍪' },
  { pattern: /pie|tart/i, emoji: '🥧' },
  { pattern: /dessert|sweet|snack/i, emoji: '🍰' },
  { pattern: /beverage|drink|liquid/i, emoji: '🥤' },
  { pattern: /ingredient|recipe|component/i, emoji: '🥕' },
  { pattern: /appetizer|starter|entrée/i, emoji: '🥗' },
  { pattern: /main course|dish|meal/i, emoji: '🍖' },
  { pattern: /side dish|vegetable|veggie/i, emoji: '🥦' },
  { pattern: /soup|sauce|broth|stew/i, emoji: '🍲' },
  // 5年级 - 职业
  { pattern: /engineer/i, emoji: '👷' },
  { pattern: /professor/i, emoji: '👨‍🏫' },
  { pattern: /lawyer|legal/i, emoji: '⚖️' },
  { pattern: /accountant|finance/i, emoji: '🧮' },
  { pattern: /firefighter|fire/i, emoji: '🚒' },
  { pattern: /manager|director|boss/i, emoji: '👔' },
  { pattern: /employee|worker|laborer/i, emoji: '👥' },
  { pattern: /secretary|assistant/i, emoji: '📝' },
  { pattern: /waiter|waitress|server/i, emoji: '👨‍🍳' },
  { pattern: /baker|bakery/i, emoji: '🍞' },
  { pattern: /butcher|meat/i, emoji: '🥩' },
  { pattern: /tailor|sew/i, emoji: '🧵' },
  { pattern: /carpenter|wood/i, emoji: '🪚' },
  { pattern: /mechanic|repair/i, emoji: '🔧' },
  { pattern: /electrician|electric/i, emoji: '⚡' },
  { pattern: /sailor|navy/i, emoji: '⚓' },
  { pattern: /soldier|army|military/i, emoji: '🪖' },
  { pattern: /officer/i, emoji: '👮' },
  { pattern: /photographer|photo/i, emoji: '📷' },
  // 5年级 - 科学
  { pattern: /observation|observe/i, emoji: '🔍' },
  { pattern: /variable|vary/i, emoji: '🔢' },
  { pattern: /principle|fundamental/i, emoji: '🧪' },
  { pattern: /phenomenon|phenomena/i, emoji: '✨' },
  { pattern: /equipment|instrument|tool/i, emoji: '🔧' },
  { pattern: /microscope/i, emoji: '🔬' },
  { pattern: /telescope|astronom/i, emoji: '🔭' },
  { pattern: /evolution|evolve/i, emoji: '🦕' },
  { pattern: /genetics|gene|DNA/i, emoji: '🧬' },
  { pattern: /cell|biology/i, emoji: '🧫' },
  { pattern: /molecule|atom|element|compound/i, emoji: '⚛️' },
  { pattern: /reaction|react/i, emoji: '💥' },
  { pattern: /force|motion|movement/i, emoji: '💪' },
  { pattern: /gravity|gravitational/i, emoji: '🪐' },
  { pattern: /speed|velocity|acceleration/i, emoji: '⚡' },
  { pattern: /frequency/i, emoji: '📊' },
  // 5年级 - 历史
  { pattern: /archaeology|archaeologist/i, emoji: '🏺' },
  { pattern: /artifact|ancient/i, emoji: '🗿' },
  { pattern: /monument|memorial/i, emoji: '🏛️' },
  { pattern: /king|queen|royal/i, emoji: '👑' },
  { pattern: /emperor|empress/i, emoji: '👑' },
  { pattern: /kingdom|empire|dynasty/i, emoji: '🏰' },
  { pattern: /revolution|revolve/i, emoji: '🔄' },
  { pattern: /battle|war|combat/i, emoji: '⚔️' },
  { pattern: /general|military/i, emoji: '🎖️' },
  { pattern: /philosophy|philosopher/i, emoji: '💭' },
  { pattern: /religion|belief/i, emoji: '⛪' },
  { pattern: /constitution|law/i, emoji: '📜' },
  { pattern: /independence|free/i, emoji: '🗽' },
  { pattern: /parliament|congress|assembly/i, emoji: '🏛️' },
  { pattern: /election|vote/i, emoji: '🗳️' },
  // 5年级 - 环境
  { pattern: /ecosystem|ecology/i, emoji: '🌍' },
  { pattern: /biodiversity|diversity/i, emoji: '🦋' },
  { pattern: /pollution|pollute/i, emoji: '💨' },
  { pattern: /recycle|recycling/i, emoji: '♻️' },
  { pattern: /conservation|preserve|sustainable/i, emoji: '🌱' },
  { pattern: /greenhouse|carbon/i, emoji: '🏠' },
  { pattern: /atmosphere|air/i, emoji: '☁️' },
  { pattern: /soil|earth/i, emoji: '🪴' },
  // 5年级 - 技术
  { pattern: /webpage|website|browser/i, emoji: '🌐' },
  { pattern: /search|engine/i, emoji: '🔍' },
  { pattern: /database|data/i, emoji: '🗄️' },
  { pattern: /server|host/i, emoji: '🖥️' },
  { pattern: /storage|memory/i, emoji: '💾' },
  { pattern: /processor|CPU|GPU/i, emoji: '⚙️' },
  { pattern: /install|setup/i, emoji: '📦' },
  { pattern: /update|upgrade/i, emoji: '🔄' },
  { pattern: /connect|connection/i, emoji: '🔗' },
  { pattern: /WiFi|wireless/i, emoji: '📶' },
  { pattern: /Bluetooth/i, emoji: '🔵' },
  { pattern: /speaker|headphone|audio/i, emoji: '🔊' },
  // 5年级 - 经济
  { pattern: /economy|economic/i, emoji: '💰' },
  { pattern: /finance|financial/i, emoji: '💹' },
  { pattern: /currency|money/i, emoji: '💵' },
  { pattern: /bank|account|balance/i, emoji: '🏦' },
  { pattern: /credit|debit|card/i, emoji: '💳' },
  { pattern: /cash|payment/i, emoji: '💵' },
  { pattern: /price|cost|expense/i, emoji: '💰' },
  { pattern: /income|salary|wage/i, emoji: '📈' },
  { pattern: /tax|budget/i, emoji: '🧾' },
  { pattern: /investment|invest|stock/i, emoji: '📈' },
  { pattern: /trade|business/i, emoji: '🤝' },
  { pattern: /corporation|company|enterprise/i, emoji: '🏢' },
  { pattern: /industry|manufacture/i, emoji: '🏭' },
  { pattern: /consumer|customer|client/i, emoji: '👤' },
  { pattern: /sales|purchase|buy|sell/i, emoji: '🛒' },
  { pattern: /profit|loss|debt|loan|interest/i, emoji: '💰' },
  // 5年级 - 文学艺术
  { pattern: /prose|essay/i, emoji: '📖' },
  { pattern: /fiction|novel|story/i, emoji: '📚' },
  { pattern: /nonfiction|biography|autobiography/i, emoji: '📖' },
  { pattern: /mythology|fable|tale/i, emoji: '📜' },
  { pattern: /poet|poetry/i, emoji: '✍️' },
  { pattern: /character|plot|theme|setting|style/i, emoji: '🎭' },
  { pattern: /composer|music/i, emoji: '🎵' },
  { pattern: /photography|photo/i, emoji: '📷' },
  { pattern: /cinema|film|movie/i, emoji: '🎬' },
  // 5年级 - 社会政治
  { pattern: /society|social/i, emoji: '👥' },
  { pattern: /community|population/i, emoji: '🏘️' },
  { pattern: /urban|city/i, emoji: '🏙️' },
  { pattern: /rural|countryside/i, emoji: '🌾' },
  { pattern: /citizen|public/i, emoji: '👤' },
  { pattern: /private|personal/i, emoji: '🔒' },
  { pattern: /rights|equality|justice/i, emoji: '⚖️' },
  { pattern: /politics|policy|politician/i, emoji: '🏛️' },
  { pattern: /minister|prime/i, emoji: '👤' },
  { pattern: /diplomacy|diplomat|treaty|alliance/i, emoji: '🤝' },
  { pattern: /peace|conflict|war/i, emoji: '🕊️' },
  { pattern: /negotiation|agreement|cooperation/i, emoji: '🤝' },
  { pattern: /power|authority|influence/i, emoji: '⚡' },
  { pattern: /reform|revolution/i, emoji: '🔄' },
  { pattern: /protest|demonstration|movement/i, emoji: '🗣️' },
  // 5年级 - 旅行冒险
  { pattern: /route|itinerary/i, emoji: '🗺️' },
  { pattern: /reservation|booking/i, emoji: '📝' },
  { pattern: /border|customs/i, emoji: '🛃' },
  { pattern: /baggage|luggage/i, emoji: '🧳' },
  { pattern: /airline|flight/i, emoji: '✈️' },
  { pattern: /adventure|explore|explorer|expedition/i, emoji: '⛰️' },
  { pattern: /trek|hike|camp/i, emoji: '🥾' },
  { pattern: /climb|peak|mountain/i, emoji: '🧗' },
  { pattern: /cave|waterfall|wilderness/i, emoji: '🌲' },
  { pattern: /survival|challenge/i, emoji: '🪵' },
  // 5年级 - 其他
  { pattern: /knowledge|information/i, emoji: '🧠' },
  { pattern: /communication/i, emoji: '💬' },
  { pattern: /innovation|creative|creativity/i, emoji: '💡' },
  { pattern: /imagination|imagine/i, emoji: '✨' },
  { pattern: /intelligence|smart/i, emoji: '🧠' },
  { pattern: /learning|education/i, emoji: '📚' },
  { pattern: /college|university/i, emoji: '🏛️' },
  { pattern: /experience|skill|ability/i, emoji: '🌟' },
  { pattern: /effort|hardwork|perseverance/i, emoji: '💪' },
  { pattern: /determination|courage|confidence/i, emoji: '💪' },
  { pattern: /responsibility|honesty/i, emoji: '📋' },
  { pattern: /forgiveness|gratitude/i, emoji: '🙏' },
  { pattern: /hope|dream/i, emoji: '💭' },
  // 6年级 - 职业
  { pattern: /professional|occupation|career|vocation/i, emoji: '💼' },
  { pattern: /employment|unemployment/i, emoji: '👔' },
  { pattern: /recruitment|interview|resume/i, emoji: '📝' },
  { pattern: /promotion|bonus|salary|wage/i, emoji: '📈' },
  { pattern: /contract|workplace/i, emoji: '📜' },
  { pattern: /colleague|supervisor|manager|executive/i, emoji: '👥' },
  { pattern: /entrepreneur|consultant|specialist/i, emoji: '🚀' },
  { pattern: /architect|designer|analyst/i, emoji: '🎨' },
  { pattern: /diplomat|translator/i, emoji: '🌍' },
  // 6年级 - 科学
  { pattern: /scientific|empirical/i, emoji: '🔬' },
  { pattern: /hypothesis|theory|principle/i, emoji: '📐' },
  { pattern: /phenomenon|observation/i, emoji: '✨' },
  { pattern: /experiment|experimentation|laboratory|lab/i, emoji: '🧪' },
  { pattern: /investigation|investigate/i, emoji: '🔍' },
  { pattern: /analysis|analyze|evidence/i, emoji: '📊' },
  { pattern: /conclusion|conclude/i, emoji: '✅' },
  { pattern: /sample|population/i, emoji: '👥' },
  { pattern: /measurement|precision|accuracy/i, emoji: '📏' },
  { pattern: /error|validity|reliability/i, emoji: '❌' },
  { pattern: /significance|statistic|statistics/i, emoji: '📊' },
  { pattern: /probability|correlation|causation/i, emoji: '🎲' },
  { pattern: /inference|prediction/i, emoji: '💡' },
  { pattern: /model|simulation/i, emoji: '🎮' },
  { pattern: /discovery|invention/i, emoji: '💡' },
  { pattern: /engineering/i, emoji: '👷' },
  { pattern: /biology|chemistry|physics|astronomy|ecology|psychology/i, emoji: '🔬' },
  // 6年级 - 历史
  { pattern: /historical|prehistoric/i, emoji: '📜' },
  { pattern: /ancient|medieval/i, emoji: '🏺' },
  { pattern: /modern|contemporary/i, emoji: '🏢' },
  { pattern: /civilization|culture/i, emoji: '🏛️' },
  { pattern: /tradition|heritage/i, emoji: '📜' },
  { pattern: /archaeology|artifact|monument|relic|ruin/i, emoji: '🗿' },
  { pattern: /kingdom|empire|dynasty/i, emoji: '🏰' },
  { pattern: /revolution|battle|war|peace/i, emoji: '⚔️' },
  { pattern: /treaty|alliance|conquest/i, emoji: '🤝' },
  { pattern: /independence|colony|colonization/i, emoji: '🗽' },
  { pattern: /exploration|expedition/i, emoji: '🧭' },
  { pattern: /migration|immigration|emigration|settlement/i, emoji: '🚶' },
  { pattern: /philosophy|literature|art|music|architecture|sculpture|painting/i, emoji: '🎨' },
  { pattern: /ceremony|festival|custom|ritual/i, emoji: '🎉' },
  { pattern: /mythology|legend|folklore/i, emoji: '📖' },
  // 6年级 - 环境
  { pattern: /environmental|ecological/i, emoji: '🌍' },
  { pattern: /conservation|preserve|sustainable/i, emoji: '🌱' },
  { pattern: /pollution|pollute|contamination/i, emoji: '💨' },
  { pattern: /waste|recycle|recycling/i, emoji: '♻️' },
  { pattern: /renewable|non-renewable/i, emoji: '♻️' },
  { pattern: /fossil|carbon|emission/i, emoji: '💨' },
  { pattern: /climate|weather|atmosphere/i, emoji: '🌦️' },
  { pattern: /natural|nature|habitat/i, emoji: '🌿' },
  { pattern: /endangered|extinct/i, emoji: '🦕' },
  { pattern: /forest|deforestation|afforestation/i, emoji: '🌲' },
  { pattern: /wetland|erosion|desertification/i, emoji: '🏜️' },
  { pattern: /landscape|ozone|acid|smog|dust|noise|radiation|pollutant/i, emoji: '💨' },
  { pattern: /conservationist|activist/i, emoji: '🌱' },
  // 6年级 - 技术
  { pattern: /technological|digital|electronic/i, emoji: '💻' },
  { pattern: /automation|artificial|intelligence|algorithm/i, emoji: '🤖' },
  { pattern: /software|hardware|programming|programmer|coding|code/i, emoji: '💻' },
  { pattern: /framework|library|database/i, emoji: '📚' },
  { pattern: /server|client|network|internet|website/i, emoji: '🌐' },
  { pattern: /cloud|storage|memory|processor|CPU|GPU/i, emoji: '⚙️' },
  { pattern: /interface|UI|UX/i, emoji: '🖥️' },
  { pattern: /mobile|app|application|system|OS|platform/i, emoji: '📱' },
  { pattern: /API|security|encryption|authentication/i, emoji: '🔐' },
  { pattern: /virus|malware|debugging/i, emoji: '🦠' },
  // 6年级 - 经济
  { pattern: /economical|economist|economy/i, emoji: '💰' },
  { pattern: /financing|capital|investment|investor/i, emoji: '📈' },
  { pattern: /share|stock|trading|trade/i, emoji: '📈' },
  { pattern: /commerce|business/i, emoji: '🏬' },
  { pattern: /consumption|production|service/i, emoji: '🛒' },
  { pattern: /expense|debt|inflation|deflation|recession|depression/i, emoji: '💸' },
  { pattern: /boom|growth|development/i, emoji: '📈' },
  { pattern: /policy|tax|government|bank/i, emoji: '🏛️' },
  // 6年级 - 文学艺术
  { pattern: /literary|literature/i, emoji: '📚' },
  { pattern: /fiction|nonfiction|novel|novelist/i, emoji: '📚' },
  { pattern: /short|story|tale|fable|myth/i, emoji: '📖' },
  { pattern: /poem|poetry|poet/i, emoji: '✍️' },
  { pattern: /prose|essay|article|memoir/i, emoji: '📄' },
  { pattern: /drama|theater|play/i, emoji: '🎭' },
  { pattern: /narrator|character|plot|theme|setting|style/i, emoji: '🎭' },
  { pattern: /symbol|metaphor|simile|alliteration|rhyme|stanza/i, emoji: '✨' },
  { pattern: /prologue|epilogue/i, emoji: '📖' },
  { pattern: /author|writer|reader|publisher/i, emoji: '✍️' },
  { pattern: /edition|manuscript|copyright/i, emoji: '📜' },
  { pattern: /bestseller|classic|masterpiece/i, emoji: '📚' },
  { pattern: /critic/i, emoji: '📝' },
  // 6年级 - 社会
  { pattern: /sociology|society|social/i, emoji: '👥' },
  { pattern: /community|population/i, emoji: '🏘️' },
  { pattern: /ethnic|ethnicity/i, emoji: '🌍' },
  { pattern: /religion|religious|belief/i, emoji: '⛪' },
  { pattern: /morality|ethical|justice|fairness/i, emoji: '⚖️' },
  { pattern: /discrimination|prejudice|stereotype/i, emoji: '❌' },
  { pattern: /identity|citizen/i, emoji: '👤' },
  { pattern: /democracy|democratic/i, emoji: '🗳️' },
  { pattern: /politics|political|politician/i, emoji: '🏛️' },
  { pattern: /government|govern|administration/i, emoji: '🏛️' },
  { pattern: /policy|legislation|legal|constitution/i, emoji: '📜' },
  { pattern: /parliament|congress|senate|assembly/i, emoji: '🏛️' },
  { pattern: /election|vote|campaign|candidate/i, emoji: '🗳️' },
  { pattern: /party|leader/i, emoji: '👥' },
  { pattern: /diplomacy|diplomat|treaty|alliance/i, emoji: '🤝' },
  { pattern: /peace|conflict|war|negotiation/i, emoji: '🕊️' },
  // 6年级 - 旅行
  { pattern: /travel|journey|trip|voyage/i, emoji: '✈️' },
  { pattern: /adventure|adventurous|explore|explorer|expedition/i, emoji: '⛰️' },
  { pattern: /tour|tourism|tourist/i, emoji: '🚌' },
  { pattern: /destination|itinerary|route/i, emoji: '📍' },
  { pattern: /backpacker|backpack/i, emoji: '🥾' },
  { pattern: /camp|campground|tent/i, emoji: '⛺' },
  { pattern: /safari|cruise|flight/i, emoji: '🚢' },
  { pattern: /airport|terminal|boarding/i, emoji: '✈️' },
  { pattern: /passport|visa|ticket/i, emoji: '📘' },
  { pattern: /reservation|booking/i, emoji: '📝' },
  { pattern: /accommodation|hotel|resort|hostel/i, emoji: '🏨' },
  { pattern: /guide|map|compass|navigation/i, emoji: '🧭' },
  { pattern: /souvenir|photograph|memory|experience/i, emoji: '🎁' },
  // 6年级 - 其他
  { pattern: /abstract|concept|notion/i, emoji: '💭' },
  { pattern: /fundamental|essential|significant|crucial|critical|vital/i, emoji: '⭐' },
  { pattern: /strategy|tactic|approach|method|technique/i, emoji: '📋' },
  { pattern: /capability|capacity|potential|talent|gift|genius/i, emoji: '💪' },
  { pattern: /wisdom|knowledge/i, emoji: '🧠' },
  { pattern: /fact|truth|reality|illusion/i, emoji: '✨' },
  { pattern: /perception|perspective|viewpoint|opinion/i, emoji: '👁️' },
  { pattern: /attitude|mindset/i, emoji: '🧠' },
  { pattern: /behavior|conduct|manner|etiquette/i, emoji: '🧍' },
  // 7年级 - 学术词汇
  { pattern: /curriculum|syllabus/i, emoji: '📚' },
  { pattern: /semester|trimester|term/i, emoji: '📅' },
  { pattern: /deadline/i, emoji: '⏰' },
  { pattern: /assignment|project|homework/i, emoji: '📝' },
  { pattern: /presentation|seminar|workshop|tutorial|lecture/i, emoji: '🎤' },
  { pattern: /discussion|debate/i, emoji: '💬' },
  { pattern: /essay|report|thesis|dissertation/i, emoji: '📖' },
  { pattern: /research|analyze|analysis|evaluate|assess|examine/i, emoji: '🔍' },
  { pattern: /conclude|conclusion|summarize|summary/i, emoji: '📋' },
  { pattern: /compare|comparison|contrast/i, emoji: '🔄' },
  { pattern: /classify|classification/i, emoji: '📂' },
  { pattern: /define|definition/i, emoji: '📖' },
  { pattern: /describe|description|explain|explanation|illustrate|demonstrate|interpret|infer|predict/i, emoji: '💡' },
  // 7年级 - 科学
  { pattern: /phenomenon/i, emoji: '✨' },
  { pattern: /theory|hypothesis|principle/i, emoji: '📐' },
  { pattern: /experiment|laboratory|lab/i, emoji: '🧪' },
  { pattern: /observation|evidence|result|data/i, emoji: '📊' },
  { pattern: /variable|control|sample/i, emoji: '🎛️' },
  { pattern: /microscope|telescope/i, emoji: '🔬' },
  { pattern: /gravity|gravitation/i, emoji: '🪐' },
  { pattern: /force|motion|energy|power/i, emoji: '💪' },
  { pattern: /light|sound|wave|vibration|frequency/i, emoji: '🌊' },
  { pattern: /molecule|atom|element|compound|mixture|solution/i, emoji: '⚛️' },
  { pattern: /reaction|chemical/i, emoji: '⚗️' },
  { pattern: /physical|biological|ecological/i, emoji: '🔬' },
  { pattern: /ecosystem|habitat|species|organism/i, emoji: '🌍' },
  { pattern: /cell|tissue|organ|system/i, emoji: '🧬' },
  { pattern: /photosynthesis|respiration|reproduction|evolution|inheritance/i, emoji: '🌱' },
  // 7年级 - 健康
  { pattern: /nutrition|vitamin|mineral|protein|carbohydrate|fat|calorie|fiber/i, emoji: '🥗' },
  { pattern: /hydration|water/i, emoji: '💧' },
  { pattern: /exercise|workout|fitness|strength|endurance|flexibility|stamina|recovery/i, emoji: '💪' },
  { pattern: /wellness|health/i, emoji: '😊' },
  { pattern: /hygiene|sanitation|clean/i, emoji: '🧼' },
  { pattern: /disease|illness|infection/i, emoji: '🦠' },
  { pattern: /symptom|diagnosis/i, emoji: '📊' },
  { pattern: /treatment|therapy|medication|medicine|prescription|vaccine|prevention/i, emoji: '💊' },
  { pattern: /immunity|immune/i, emoji: '🛡️' },
  { pattern: /mental|mind|brain/i, emoji: '🧠' },
  { pattern: /stress|anxiety/i, emoji: '😫' },
  { pattern: /relaxation|rest|sleep/i, emoji: '😌' },
  { pattern: /metabolism|digestion|circulation|respiration/i, emoji: '🔥' },
  { pattern: /heartbeat|pulse|heart/i, emoji: '❤️' },
  { pattern: /temperature|thermometer/i, emoji: '🌡️' },
  { pattern: /pressure|blood pressure|cholesterol/i, emoji: '📊' },
  { pattern: /balanced|balance/i, emoji: '⚖️' },
  { pattern: /routine|habit/i, emoji: '🔄' },
  // 7年级 - 技术
  { pattern: /digital|electronic|device|gadget/i, emoji: '📱' },
  { pattern: /software|hardware|program|application|app/i, emoji: '💻' },
  { pattern: /platform|system/i, emoji: '🖥️' },
  { pattern: /network|internet|website|webpage|browser/i, emoji: '🌐' },
  { pattern: /search|engine|find/i, emoji: '🔍' },
  { pattern: /algorithm|code|coding|programming/i, emoji: '🧮' },
  { pattern: /database|data|server|cloud|storage|memory/i, emoji: '🗄️' },
  { pattern: /backup|download|upload|stream/i, emoji: '📦' },
  { pattern: /video|audio|image|graphic|design|edit|create/i, emoji: '🎨' },
  { pattern: /share|connect|communicate|message|chat|email/i, emoji: '💬' },
  { pattern: /social|media|blog|vlog|podcast|channel|content/i, emoji: '📺' },
  { pattern: /user|interface|UI|UX/i, emoji: '👤' },
  { pattern: /digitization|automation|innovation|technology/i, emoji: '🤖' },
  // 7年级 - 社会
  { pattern: /society|social|community|population/i, emoji: '👥' },
  { pattern: /culture|cultural|tradition|heritage|custom/i, emoji: '🎭' },
  { pattern: /festival|celebration|celebrate|holiday/i, emoji: '🎉' },
  { pattern: /identity|citizenship|citizen/i, emoji: '👤' },
  { pattern: /diversity|diverse|multicultural/i, emoji: '🌈' },
  { pattern: /generation|age group/i, emoji: '👨‍👩‍👧' },
  { pattern: /relationship|connection|interaction|relation/i, emoji: '💕' },
  { pattern: /communication|communicate|cooperation|collaboration|teamwork/i, emoji: '🤝' },
  { pattern: /leadership|leader/i, emoji: '👔' },
  { pattern: /responsibility|obligation|duty/i, emoji: '📋' },
  { pattern: /right|freedom|liberty|privilege/i, emoji: '⚖️' },
  { pattern: /equality|fairness|justice/i, emoji: '⚖️' },
  { pattern: /democracy|democratic/i, emoji: '🗳️' },
  { pattern: /nationality|nation|country/i, emoji: '🏳️' },
  { pattern: /ethnicity|ethnic/i, emoji: '🌍' },
  { pattern: /language|dialect|accent/i, emoji: '📖' },
  { pattern: /expression|gesture/i, emoji: '💬' },
  { pattern: /manner|etiquette|protocol|behavior|behaviour/i, emoji: '🎭' },
  { pattern: /attitude|mindset|perspective|opinion|viewpoint|belief/i, emoji: '🧠' },
  // 7年级 - 旅行
  { pattern: /abroad|overseas|international/i, emoji: '✈️' },
  { pattern: /accommodation|hotel|hostel|resort|inn/i, emoji: '🏨' },
  { pattern: /adventure|explore|explorer|expedition/i, emoji: '⛰️' },
  { pattern: /airport|airline|airplane|plane|flight/i, emoji: '🛫' },
  { pattern: /attraction|tourist|sightseeing/i, emoji: '🎯' },
  { pattern: /backpack|backpacker|luggage|baggage|suitcase/i, emoji: '🎒' },
  { pattern: /beach|seaside|coast/i, emoji: '🏖️' },
  { pattern: /border|customs|immigration|visa|passport/i, emoji: '🛂' },
  { pattern: /cabin|camp|camping|tent|campground/i, emoji: '⛺' },
  { pattern: /capital|city|town/i, emoji: '🏛️' },
  { pattern: /carriage|railway|train/i, emoji: '🚃' },
  { pattern: /castle|palace|fortress|fort/i, emoji: '🏰' },
  { pattern: /cave|cavern/i, emoji: '🕳️' },
  { pattern: /climate|weather/i, emoji: '🌦️' },
  { pattern: /continent|ocean|sea|land/i, emoji: '🌍' },
  { pattern: /cruise|ship|boat|ferry|voyage/i, emoji: '🚢' },
  { pattern: /destination|route|itinerary|journey|tour|travel|trip/i, emoji: '📍' },
  { pattern: /document|paperwork/i, emoji: '📄' },
  { pattern: /guide|guidance|map|navigation|compass/i, emoji: '🧭' },
  { pattern: /harbor|harbour|port|dock/i, emoji: '⚓' },
  { pattern: /highway|road|street|route|path/i, emoji: '🛣️' },
  { pattern: /landmark|monument|tower|museum/i, emoji: '🗼' },
  { pattern: /peak|mountain|hill/i, emoji: '⛰️' },
  { pattern: /schedule|plan|agenda|timeline/i, emoji: '📅' },
  { pattern: /scenery|landscape|view|scene/i, emoji: '🏞️' },
  { pattern: /souvenir|memento|keepsake/i, emoji: '🎁' },
  { pattern: /vacation|holiday|leave|day off/i, emoji: '🏖️' },
  { pattern: /vehicle|car|bus|truck|transportation/i, emoji: '🚗' },
  // 7年级 - 情绪品格
  { pattern: /emotion|feeling|mood/i, emoji: '💭' },
  { pattern: /temperament|personality|character|characteristic|trait|attribute/i, emoji: '👤' },
  { pattern: /quality|excellence|virtue|integrity|honesty|loyalty/i, emoji: '✨' },
  { pattern: /value|principle|standard|ideal/i, emoji: '📐' },
  { pattern: /courage|bravery|brave|hero/i, emoji: '🦁' },
  { pattern: /confidence|selfesteem|self esteem|self-confidence/i, emoji: '💪' },
  { pattern: /motivation|motivate|drive|inspiration|inspire/i, emoji: '🔥' },
  { pattern: /ambition|ambitious|aspiration|goal|aim/i, emoji: '🎯' },
  { pattern: /determination|determined|resolve|perseverance|persistent|endurance|resilience/i, emoji: '💪' },
  { pattern: /patience|patient|tolerance|tolerant/i, emoji: '⏳' },
  { pattern: /empathy|sympathy|compassion|kindness|kind|generous|generosity/i, emoji: '💗' },
  { pattern: /gratitude|grateful|thankful|thanks/i, emoji: '🙏' },
  { pattern: /humility|humble|modesty|modest/i, emoji: '🙇' },
  { pattern: /pride|proud/i, emoji: '🦁' },
  { pattern: /shame|ashamed|guilt|guilty/i, emoji: '😔' },
  { pattern: /anxiety|anxious|worry|worried|stress|stressed/i, emoji: '😰' },
  { pattern: /fear|afraid|scared|frightened/i, emoji: '😱' },
  { pattern: /hope|hopeful|optimism|optimistic/i, emoji: '🌈' },
  { pattern: /pessimism|pessimistic|negative/i, emoji: '😕' },
  { pattern: /contentment|content|satisfaction|satisfied/i, emoji: '😌' },
  // 7年级 - 经济
  { pattern: /economy|economic|economics|economist/i, emoji: '💰' },
  { pattern: /finance|financial|financing|capital|investment|investor|stock/i, emoji: '📈' },
  { pattern: /business|commerce|company|corporation|enterprise|industry/i, emoji: '💼' },
  { pattern: /trade|trading|market|commerce|commercial/i, emoji: '🤝' },
  { pattern: /consumer|customer|client|buyer/i, emoji: '👥' },
  { pattern: /producer|production|product|manufacture|factory/i, emoji: '🏭' },
  { pattern: /supply|storage|stockpile|inventory/i, emoji: '📦' },
  { pattern: /demand|need|requirement|want/i, emoji: '📋' },
  { pattern: /price|cost|value|worth|fee|charge/i, emoji: '🏷️' },
  { pattern: /profit|income|revenue|earning|salary|wage/i, emoji: '📈' },
  { pattern: /loss|debt|deficit|expense|expenditure/i, emoji: '📉' },
  { pattern: /budget|financial plan/i, emoji: '📋' },
  { pattern: /savings|save|money|cash|currency/i, emoji: '💰' },
  { pattern: /credit|debit|loan|mortgage|borrow|interest/i, emoji: '💳' },
  { pattern: /tax|taxation|duty|tariff/i, emoji: '🧾' },
  { pattern: /employment|employee|job|work|career|profession|occupation|workforce|labor|labour/i, emoji: '👔' },
  { pattern: /management|manager|supervisor|executive|leadership|administration/i, emoji: '👔' },
  { pattern: /marketing|advertising|advertisement|promotion|sales|selling/i, emoji: '📣' },
  { pattern: /product|goods|merchandise|service|customer service/i, emoji: '📦' },
  { pattern: /quality|excellence|standard/i, emoji: '✨' },
  { pattern: /quantity|amount|number|volume/i, emoji: '🔢' },
  { pattern: /competition|competitor|rival|contest/i, emoji: '🏆' },
  { pattern: /cooperation|cooperate|collaboration|collaborate|teamwork|partnership/i, emoji: '🤝' },
  { pattern: /negotiation|negotiate|bargain|deal|agreement|contract/i, emoji: '🤝' },
  { pattern: /entrepreneur|entrepreneurship|startup|founder|business owner/i, emoji: '🚀' },
  // 7年级 - 历史
  { pattern: /history|historical|historic/i, emoji: '📜' },
  { pattern: /civilization|civilisation|culture|society/i, emoji: '🏛️' },
  { pattern: /ancient|old|archaic|primitive/i, emoji: '🏺' },
  { pattern: /medieval|middle age|feudal|feudalism/i, emoji: '🏰' },
  { pattern: /modern|contemporary|present day|current/i, emoji: '🏢' },
  { pattern: /era|period|age|epoch|time period/i, emoji: '⏳' },
  { pattern: /century|decade|year/i, emoji: '📅' },
  { pattern: /timeline|chronology|chronological/i, emoji: '📊' },
  { pattern: /event|incident|occurrence|happening/i, emoji: '📋' },
  { pattern: /milestone|landmark|turning point|significant event/i, emoji: '🗼' },
  { pattern: /achievement|accomplishment|success|feat/i, emoji: '🏆' },
  { pattern: /invention|invent|innovation|innovate|discovery|discover/i, emoji: '💡' },
  { pattern: /revolution|revolutionary|rebel|rebellion|uprising|insurrection/i, emoji: '🔄' },
  { pattern: /evolution|evolve|develop|development|progress/i, emoji: '🦕' },
  { pattern: /settlement|settle|colony|colonization|colonisation|migration|migrate|immigration|immigrate|emigration|emigrate/i, emoji: '🏘️' },
  { pattern: /independence|independence movement|self-rule|self government|liberation|liberate|freedom/i, emoji: '🗽' },
  { pattern: /war|warfare|battle|fight|conflict|military|army|navy|air force/i, emoji: '⚔️' },
  { pattern: /peace|peaceful|truce|armistice|ceasefire/i, emoji: '🕊️' },
  { pattern: /treaty|agreement|pact|contract|alliance|coalition|union/i, emoji: '📜' },
  { pattern: /resolution|resolve|solution|outcome|result/i, emoji: '✅' },
  { pattern: /nationalism|patriotism|nationalist|patriot/i, emoji: '🏳️' },
  { pattern: /archaeology|archaeologist|archaeological|artifact|artefact|relic|remains|ruin|monument|dynasty|empire|kingdom|republic|ruler|monarch|king|queen|emperor|empress|government|rule|govern|administration/i, emoji: '🏛️' },
  // 7年级 - 高级词汇
  { pattern: /acquire|acquisition|obtain|get|gain|attain|achieve/i, emoji: '📥' },
  { pattern: /adapt|adaptation|adjust|modify|change|alter/i, emoji: '🔄' },
  { pattern: /adequate|enough|sufficient|satisfactory|acceptable/i, emoji: '✅' },
  { pattern: /adjacent|next to|near|close to|proximate|neighbouring|neighboring/i, emoji: '🔗' },
  { pattern: /advocate|promote|support|champion|endorse/i, emoji: '📢' },
  { pattern: /alternative|option|choice|substitute|replacement/i, emoji: '⚡' },
  { pattern: /arbitrary|random|unpredictable|whimsical|subjective/i, emoji: '🎲' },
  { pattern: /appropriate|suitable|proper|fitting|relevant/i, emoji: '✅' },
  { pattern: /aspect|facet|feature|characteristic|dimension|perspective|angle|point of view/i, emoji: '📋' },
  { pattern: /assist|help|aid|support|facilitate|assistance/i, emoji: '🤝' },
  { pattern: /assume|assumption|presume|presupposition|suppose|supposition|guess/i, emoji: '💭' },
  { pattern: /authority|power|control|influence|dominance|jurisdiction|official|government/i, emoji: '👔' },
  { pattern: /available|accessible|obtainable|ready|free|open/i, emoji: '✅' },
  { pattern: /aware|conscious|aware of|know about|realize|realise|recognize|recognise/i, emoji: '👁️' },
  { pattern: /capacity|capability|ability|potential|power|skill|talent|faculty|aptitude/i, emoji: '💪' },
  { pattern: /challenge|difficulty|obstacle|barrier|hurdle|problem|test/i, emoji: '🎯' },
  { pattern: /circumstance|situation|condition|context|environment|setting|scenario|background/i, emoji: '🌍' },
  { pattern: /clarify|clarification|explain|simplify|clear up|make clear|illuminate/i, emoji: '💡' },
  { pattern: /coherent|consistent|logical|reasonable|clear|intelligible|comprehensible/i, emoji: '📖' },
  { pattern: /coincide|coincidence|happen at same time|occur together|match|correspond/i, emoji: '🔗' },
  { pattern: /collaborate|collaboration|cooperate|cooperation|work together|team up|partner|partnership/i, emoji: '👥' },
  { pattern: /commence|begin|start|initiate|launch|open|start off|kick off/i, emoji: '🚀' },
  { pattern: /commit|commitment|dedicate|dedication|devote|pledge|promise|undertake/i, emoji: '✍️' },
  { pattern: /comparable|similar|analogous|equivalent|comparative|compare|comparison/i, emoji: '🔄' },
  { pattern: /compensate|compensation|reward|pay back|reimburse|offset|make up for|indemnify/i, emoji: '💰' },
  { pattern: /complex|complexity|complicated|intricate|difficult|hard|sophisticated|elaborate/i, emoji: '🧩' },
  { pattern: /comprehensive|complete|full|thorough|exhaustive|inclusive|wide ranging|extensive/i, emoji: '📖' },
  { pattern: /consequence|result|outcome|effect|impact|implication|repercussion|aftermath/i, emoji: '📋' },
  { pattern: /consistent|consistency|constant|steady|uniform|regular|unchanging|predictable/i, emoji: '🔄' },
  { pattern: /contribute|contribution|donate|give|provide|supply|add|play part in|be a factor in/i, emoji: '🤝' },
  { pattern: /coordinate|coordination|organize|organise|arrange|manage|integrate|synchronize|synchronise/i, emoji: '🎯' },
]

// 获取单词对应的 emoji
export function getWordEmoji(word: string | undefined | null): string {
  if (!word || typeof word !== 'string') return ''
  const normalized = word.trim().toLowerCase()
  if (EMOJI_EXACT[normalized]) return EMOJI_EXACT[normalized]
  for (const item of EMOJI_KEYWORDS) {
    if (item.pattern.test(normalized)) return item.emoji
  }
  // 复合词处理
  const parts = normalized.split(/[\s\-_]/)
  if (parts.length > 1) {
    for (const part of parts) {
      if (EMOJI_EXACT[part]) return EMOJI_EXACT[part]
      for (const item of EMOJI_KEYWORDS) {
        if (item.pattern.test(part)) return item.emoji
      }
    }
  }
  return ''
}

// 获取单词列表对应的多个 emoji
export function getWordEmojis(words: (string | undefined | null)[]): string {
  return words.map(w => getWordEmoji(w)).filter(Boolean).join(' ')
}

export default { getWordEmoji, getWordEmojis }
