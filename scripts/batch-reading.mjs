// Reading batch: 9 new graded texts across HSK 1-4.
import { writeReading } from './content-lib.mjs';

const items = [
  {
    slug: 'my-family',
    title: 'My family',
    level: 'HSK 1',
    summary: 'A short introduction to family members — simple sentences you can reuse about your own family.',
    wordCount: 85,
    readTime: '2 min read',
    body: `这是我家。我家有四个人：爸爸、妈妈、妹妹和我。

我爸爸很高，他喜欢看报纸。我妈妈很忙，她在工作。我妹妹很小，她喜欢玩。我不忙，我喜欢看书。

我们住在一个小房子里。我们有两只猫。猫很可爱。

我很爱我的家。周末我们一起吃饭，聊天。我很开心。

---

**Notes**

- 家人 (jiā rén) — family member
- 爸爸 / 妈妈 (bà ba / mā ma) — dad / mum
- 妹妹 (mèi mei) — younger sister
- 忙 (máng) — busy
- 可爱 (kě ài) — cute
- 一起 (yì qǐ) — together

**Comprehension**
1. How many people are in the family?
2. What does the father like to do?
3. How many cats do they have?`,
  },
  {
    slug: 'a-day-at-school',
    title: 'A day at school',
    level: 'HSK 1',
    summary: 'Follow a student through a typical day — times, classes and after-school plans.',
    wordCount: 95,
    readTime: '2 min read',
    body: `我每天早上七点起床。七点半吃早饭，然后去学校。

学校八点上课。我喜欢的课是中文和音乐。中文老师很好，她说话很慢。中午我和朋友一起吃饭。

下午四点下课。我有时候去图书馆看书，有时候和朋友打球。五点半我回家。

晚上我写作业，然后看电视。我十点睡觉。

---

**Notes**

- 起床 (qǐ chuáng) — get up
- 上课 / 下课 (shàng kè / xià kè) — start / finish class
- 然后 (rán hòu) — then
- 有时候 (yǒu shí hou) — sometimes
- 图书馆 (tú shū guǎn) — library
- 作业 (zuò yè) — homework

**Comprehension**
1. What time does the narrator get up?
2. Which classes does the narrator like?
3. What does the narrator do after finishing homework?`,
  },
  {
    slug: 'shopping-for-clothes',
    title: 'Shopping for clothes',
    level: 'HSK 2',
    summary: 'A practical dialogue at a clothing shop with prices, sizes and trying things on.',
    wordCount: 140,
    readTime: '3 min read',
    body: `星期六我和朋友去商店买衣服。商店里有很多衣服，颜色很好看。

我看上一件蓝色的上衣，问店员："这件多少钱？" 店员说："一百二十块。" 我觉得有点贵，问："有便宜一点的吗？"

店员给我看一件白色的，八十块。我试了一下，很合适。我买了这件白上衣。

朋友买了一条裤子，花了九十块。我们还买了一双袜子。

我们买完东西，去旁边的咖啡店喝咖啡。今天很开心。

---

**Notes**

- 商店 (shāng diàn) — shop, store
- 店员 (diàn yuán) — shop assistant
- 试 (shì) — to try on
- 合适 (hé shì) — suitable, fitting
- 便宜 (pián yi) — cheap
- 花 (huā) — to spend (money)

**Comprehension**
1. How much was the first shirt the narrator liked?
2. What did the narrator buy in the end?
3. What did they do after shopping?`,
  },
  {
    slug: 'at-the-restaurant',
    title: 'At the restaurant',
    level: 'HSK 2',
    summary: 'Ordering food, asking for recommendations and paying the bill in a Chinese restaurant.',
    wordCount: 150,
    readTime: '3 min read',
    body: `晚上我和同学去饭馆吃饭。饭馆不大，但是人很多，很热闹。

服务员给我们菜单。我想吃米饭和炒菜，同学想吃面条。我问服务员："有什么推荐？" 服务员说："我们的饺子很好吃。"

我们点了饺子、一个炒菜和两碗米饭。菜来得很快，味道很好。饺子特别好吃。

吃完以后，我要买单。服务员说一共八十五块。我付了钱，我们离开饭馆。

下次我还想来这里。

---

**Notes**

- 饭馆 (fàn guǎn) — restaurant
- 服务员 (fú wù yuán) — waiter, server
- 菜单 (cài dān) — menu
- 推荐 (tuī jiàn) — to recommend
- 点菜 (diǎn cài) — to order food
- 买单 (mǎi dān) — to pay the bill

**Comprehension**
1. What did the waiter recommend?
2. How much was the bill?
3. Does the narrator want to return?`,
  },
  {
    slug: 'taking-a-taxi',
    title: 'Taking a taxi',
    level: 'HSK 2',
    summary: 'A short story about getting around the city by taxi — useful phrases for travellers.',
    wordCount: 130,
    readTime: '3 min read',
    body: `今天早上我起晚了。我住的地方离公司很远，坐地铁要四十分钟。我怕迟到，所以决定打车。

我站在路边招手，一辆出租车停下来了。司机问："您去哪儿？" 我说："去中央大街，麻烦快一点。"

路上有点堵车，但是司机开车很稳。二十分钟后我们到了。一共三十五块。

我给了司机四十块，说："不用找了。" 司机笑着说谢谢。

我没有迟到。以后出门我要早点出发。

---

**Notes**

- 打车 (dǎ chē) — to take a taxi
- 司机 (sī jī) — driver
- 堵车 (dǔ chē) — traffic jam
- 麻烦 (má fan) — could you..., trouble
- 找钱 (zhǎo qián) — to give change
- 出发 (chū fā) — to set off

**Comprehension**
1. Why did the narrator take a taxi?
2. How long did the trip take?
3. How much did the narrator pay?`,
  },
  {
    slug: 'the-four-seasons',
    title: 'The four seasons',
    level: 'HSK 3',
    summary: 'A descriptive look at the seasons in northern China, with rich but accessible vocabulary.',
    wordCount: 220,
    readTime: '4 min read',
    body: `中国北方有四个明显的季节。每个季节都有自己的颜色、味道和声音。

春天来的时候，天气慢慢变暖。树长出绿叶，花也开了。三月的风还有一点凉，但是人们已经脱下厚衣服。孩子们喜欢放风筝。

夏天很热，有时候下雨。下雨以后，空气很清新。人们吃西瓜，喝冷饮。晚上大家在树下乘凉，聊到很晚。

秋天是最舒服的季节。天气凉爽，天空很蓝。树叶变成黄色和红色，非常漂亮。这个季节水果很多，苹果、梨、葡萄都成熟了。

冬天很冷，常常下雪。雪覆盖了这个城市，到处都是白色。人们穿羽绒服、戴帽子和手套。孩子们堆雪人、打雪仗，虽然手很冷，但是很开心。

我最喜欢秋天，因为它不冷也不热。你呢？

---

**Notes**

- 季节 (jì jié) — season
- 变暖 (biàn nuǎn) — to get warm
- 风筝 (fēng zheng) — kite
- 清新 (qīng xīn) — fresh (air)
- 乘凉 (chéng liáng) — enjoy the cool in summer
- 覆盖 (fù gài) — to cover
- 羽绒服 (yǔ róng fú) — down jacket
- 堆雪人 (duī xuě rén) — to build a snowman

**Comprehension**
1. Which season does the narrator like best, and why?
2. What do people do in summer evenings?
3. What words describe autumn in this text?`,
  },
  {
    slug: 'a-trip-to-beijing',
    title: 'A trip to Beijing',
    level: 'HSK 3',
    summary: 'A travel diary: the Great Wall, the Forbidden City and hutong food.',
    wordCount: 240,
    readTime: '4 min read',
    body: `上个星期我去北京旅游，住了五天。这是我第一次去北京，所以很兴奋。

第一天我去了故宫。故宫很大，有很多房子和院子。我跟着导游听故事，学到了很多历史知识。下午我去了天安门广场，拍了很多照片。

第二天我们去爬长城。长城比我想象的还要壮观。爬到高处的时候，我有点累，但是风景非常美。我们在那里待了三个小时。

第三天我坐地铁去了一个老胡同。胡同很窄，两边是老房子。我在一家小店吃了炸酱面，味道很好。还买了一把折扇作纪念。

最后两天我参观了博物馆，喝了茶，还在公园里散步。北京既古老又现代，我很喜欢。下次我想带家人一起来。

---

**Notes**

- 旅游 (lǚ yóu) — to travel
- 导游 (dǎo yóu) — tour guide
- 壮观 (zhuàng guān) — magnificent
- 胡同 (hú tòng) — narrow old street/lane
- 炸酱面 (zhá jiàng miàn) — noodles with fried bean sauce
- 纪念 (jì niàn) — souvenir, to commemorate
- 古老 (gǔ lǎo) — ancient

**Comprehension**
1. How long did the narrator stay in Beijing?
2. What did the narrator do on the second day?
3. What did the narrator buy as a souvenir?`,
  },
  {
    slug: 'making-dumplings',
    title: 'Making dumplings',
    level: 'HSK 3',
    summary: 'A family gathers to make dumplings — a warm story with food and process vocabulary.',
    wordCount: 210,
    readTime: '4 min read',
    body: `冬至那天，我们全家一起包饺子。奶奶负责和面，爸爸做馅儿，妈妈擀皮，我负责包。

一开始我包得很难看，饺子总是站不住。奶奶教我把边捏紧，放的时候不要太满。练了几个以后，我包的饺子慢慢像样了。

馅儿是猪肉白菜的。妈妈还在几个饺子里放了硬币，说谁吃到就代表有新运气。大家都笑。

水开了，饺子下锅。它们浮上来以后，又煮了一会儿。我们蘸着醋和酱油吃，热乎乎的，特别香。

一家人围在一起吃饭，聊天，很热闹。我觉得包饺子不只是做饭，更重要的是在一起。

---

**Notes**

- 包饺子 (bāo jiǎo zi) — to make dumplings
- 和面 (huó miàn) — to knead dough
- 馅儿 (xiànr) — filling
- 擀皮 (gǎn pí) — to roll dough wrappers
- 捏 (niē) — to pinch
- 浮 (fú) — to float
- 蘸 (zhàn) — to dip (in sauce)

**Comprehension**
1. What filling did the family use?
2. What did mother put in a few dumplings?
3. What did the narrator learn from grandmother?`,
  },
  {
    slug: 'a-busy-weekend',
    title: 'A busy weekend',
    level: 'HSK 4',
    summary: 'A longer narrative with connecting words — see how a weekend unfolds from Friday night to Monday.',
    wordCount: 320,
    readTime: '5 min read',
    body: `上周末我过得很忙，但是很有意思。

星期五晚上，我本来打算早点睡，结果朋友打电话来，邀我去看电影。电影十点才结束，回家已经十一点半了。第二天早上我起得很晚。

星期六上午，我先把上周没洗的衣服洗了，又打扫了房间。中午随便吃了点东西。下午约了牙医，检查了一下牙齿。医生说我刷牙的方法不对，还教我怎么用牙线。

星期天更忙。早上我去超市买东西，人很多，排队排了很久。回家以后，我花了两个小时准备周一的报告。中午朋友来找我，我们一起做饭，边做边聊。虽然有点累，但是心情很好。

晚上我早早睡了。星期一早上，我顺利地交了报告，还得到了领导的表扬。忙了两天，我觉得很值得。

---

**Notes**

- 本来 (běn lái) — originally
- 结果 (jié guǒ) — as a result
- 随便 (suí biàn) — casually, whatever
- 约 (yuē) — to make an appointment
- 牙线 (yá xiàn) — dental floss
- 排队 (pái duì) — to queue
- 表扬 (biǎo yáng) — to praise
- 值得 (zhí de) — worthwhile

**Comprehension**
1. Why did the narrator get up late on Saturday?
2. What did the dentist say?
3. What made the busy weekend feel worthwhile?`,
  },
];

for (const r of items) writeReading(r);
console.log(`Generated ${items.length} reading entries.`);
