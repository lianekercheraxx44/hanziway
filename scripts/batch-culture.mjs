// Culture batch: 9 new articles across festivals, food, arts, society.
import { writeCulture } from './content-lib.mjs';

const items = [
  {
    slug: 'spring-festival',
    title: 'Spring Festival: the Chinese New Year',
    category: 'Festivals',
    summary: 'How families celebrate the most important holiday in the Chinese-speaking world.',
    body: `Spring Festival (春节, Chūn Jié) marks the start of the lunar new year, usually in January or February. It is the biggest holiday in China, and the whole country slows down for it.

## Before the holiday

Families clean their homes from top to bottom — a symbolic sweep-away of bad luck. Doors are decorated with red couplets (春联) and paper cuttings, and red lanterns hang in the streets. Red is the colour of good fortune.

## New Year's Eve

The whole family gathers for a large dinner. Dishes carry meanings: fish (鱼) sounds like "surplus", so it is almost always on the table. After dinner many people watch the Spring Festival Gala on television and stay up late, a custom called 守岁.

Children receive red envelopes (红包) containing money from elders. The red paper itself is a blessing.

## The first days

The first day is for visiting close family, the following days for friends and relatives. Firecrackers and dragon dances are common in many places. The holiday officially lasts seven days, making it the longest public holiday of the year.

## Useful words

- 过年 (guò nián) — to celebrate the new year
- 拜年 (bài nián) — to visit and wish people well
- 红包 (hóng bāo) — red envelope
- 春联 (chūn lián) — spring couplets
- 恭喜发财 (gōng xǐ fā cái) — "wishing you wealth"`,
  },
  {
    slug: 'mid-autumn-festival',
    title: 'The Mid-Autumn Festival',
    category: 'Festivals',
    summary: 'Mooncakes, family reunions and the story behind one of China’s most loved festivals.',
    body: `The Mid-Autumn Festival (中秋节, Zhōng Qiū Jié) falls on the 15th day of the eighth lunar month, when the moon is said to be at its fullest and brightest. It is a festival of reunion and gratitude.

## The moon and the family

Families gather in the evening to share a meal and admire the moon together. In the past, people wrote poems about the moon and missed relatives who lived far away. The festival carries the same feeling today: being apart is harder on a night like this.

## Mooncakes

The festival food is the mooncake (月饼), a round pastry with a rich filling. Common fillings include lotus seed paste, red bean paste and salted egg yolk. Round shape means completeness. Mooncakes are given as gifts, and in recent years the price of elaborate gift boxes has become a topic of public debate.

## Stories and customs

One famous tale tells of Chang'e (嫦娥), who flew to the moon. Children may carry brightly coloured lanterns in the evening. In some regions people eat 桂花糕, sweet cakes scented with osmanthus flowers.

## Useful words

- 月饼 (yuè bǐng) — mooncake
- 团圆 (tuán yuán) — family reunion
- 赏月 (shǎng yuè) — to admire the moon
- 灯笼 (dēng long) — lantern
- 桂花 (guì huā) — osmanthus flower`,
  },
  {
    slug: 'dragon-boat-festival',
    title: 'The Dragon Boat Festival',
    category: 'Festivals',
    summary: 'Racing boats, wrapping rice dumplings and the poet behind this summer festival.',
    body: `The Dragon Boat Festival (端午节, Duān Wǔ Jié) falls on the fifth day of the fifth lunar month, usually in late May or June. It is a public holiday known for boat races and a distinctive food.

## The story of Qu Yuan

The festival is linked to Qu Yuan (屈原), a poet and minister of the state of Chu more than two thousand years ago. When his kingdom fell, he drowned himself in a river. Local people are said to have rushed out in boats to search for him and threw rice into the water to feed the fish.

## Dragon boat racing

Teams race long, narrow boats to the beat of drums. The boats are decorated with dragon heads and tails. The sport is now international, with races held in many countries.

## Zongzi

The food of the festival is zongzi (粽子) — sticky rice wrapped in bamboo or reed leaves, with fillings such as red bean, dates or pork. Families often wrap them together in the days before the festival.

## A threaded bracelet

Children may wear a five-coloured silk thread bracelet, believed to protect against illness. It is traditionally cut and burned after the festival.

## Useful words

- 粽子 (zòng zi) — rice dumpling wrapped in leaves
- 赛龙舟 (sài lóng zhōu) — dragon boat racing
- 糯米 (nuò mǐ) — glutinous rice
- 纪念 (jì niàn) — to commemorate`,
  },
  {
    slug: 'table-manners',
    title: 'Table manners and the shared meal',
    category: 'Daily life',
    summary: 'Why dishes are shared, who pays, and what a Chinese dinner table is really about.',
    body: `In China, a meal is usually a shared event. Dishes are placed in the middle of the table and everyone takes from them — often with their own chopsticks, or with serving chopsticks if provided.

## The round table

Round tables are common because everyone can reach the dishes and no one sits at a "head". The seat facing the door is traditionally the place of honour, reserved for the guest of honour or the eldest person.

## Who pays

If someone invites you, they usually pay. Among friends, people often compete to cover the bill — an exchange called 买单 (mǎi dān). It is polite to offer, and polite to let your host win.

## Small customs

- Wait to be seated at a formal meal, and start eating when the host or eldest person does.
- Do not stick chopsticks upright in a bowl of rice — it resembles incense burned for the dead.
- Tapping a bowl with chopsticks to ask for more rice is not a Chinese custom; just ask.
- It is fine to make a little noise when eating noodles; slurping is not rude here.

## Toasting

At dinner, people may raise a glass and say 干杯 (gān bēi, "dry the glass"). It is polite to join, but you can simply touch the rim to your lips if you do not drink alcohol.

## Useful words

- 请客 (qǐng kè) — to treat someone to a meal
- 慢慢吃 (màn man chī) — "take your time eating"
- 光盘 (guāng pán) — finishing everything on your plate`,
  },
  {
    slug: 'tea-culture',
    title: 'Tea culture beyond the cup',
    category: 'Food & drink',
    summary: 'From leaf to ritual: what tea means in daily life, friendship and conversation.',
    body: `Tea (茶, chá) has been part of Chinese life for over a thousand years. It is drunk at home, offered to guests, and served in business meetings. To offer someone a cup of tea is a small, ordinary act of welcome.

## Main kinds of tea

Chinese tea is often grouped by how the leaves are processed:

- **Green tea (绿茶)** — lightly processed, fresh taste; Longjing (龙井) is famous.
- **Oolong tea (乌龙茶)** — partly oxidised, complex aroma; Tieguanyin (铁观音) is well known.
- **Black tea (红茶)** — fully oxidised, called "red tea" in Chinese; 正山小种 is a classic.
- **Flower tea (花茶)** — tea scented with flowers such as jasmine.

## The gongfu tea ceremony

In the south, tea is sometimes brewed in small cups using a clay teapot. The leaves are rinsed with hot water first, then steeped several times; the flavour changes with each infusion. The word 功夫 (gōng fu) here means skill and time.

## Everyday etiquette

When someone pours tea for you, tapping two fingers lightly on the table is a quiet way to say thank you. It is a custom said to date back to an emperor who once poured tea for his officials.

## Useful words

- 喝茶 (hē chá) — to drink tea
- 茶馆 (chá guǎn) — teahouse
- 泡茶 (pào chá) — to brew tea
- 茶壶 (chá hú) — teapot`,
  },
  {
    slug: 'chinese-zodiac',
    title: 'The twelve animal signs',
    category: 'Beliefs & traditions',
    summary: 'How the animal year cycle works, and why people ask about your sign.',
    body: `Each lunar year is linked to an animal, in a repeating cycle of twelve: rat, ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog and pig. This is the Chinese zodiac (生肖, shēng xiào).

## Your animal year

Your sign is determined by the year you were born. Because the cycle follows the lunar calendar, people born in January or early February should check the exact date. The year of your own sign, called 本命年 (běn mìng nián), is traditionally thought to be a time of change; some people wear red to bring good luck.

## Popular beliefs

The dragon is the most praised sign, associated with power and good fortune. People often say a child born in a dragon year will do great things. The tiger suggests courage, the rabbit gentleness, the monkey cleverness.

## In conversation

"What animal are you?" is a common, friendly question, especially around the new year: 你属什么？(Nǐ shǔ shén me?) — "What do you belong to?" A typical answer is 我属兔 (I am a rabbit).

## Useful words

- 生肖 (shēng xiào) — zodiac sign
- 属 (shǔ) — to belong to a zodiac sign
- 本命年 (běn mìng nián) — your own animal year
- 运气 (yùn qi) — luck, fortune`,
  },
  {
    slug: 'calligraphy',
    title: 'Calligraphy: writing as an art',
    category: 'Arts',
    summary: 'How a brush turns Chinese characters into one of the most respected visual arts.',
    body: `Calligraphy (书法, shū fǎ) is the art of writing Chinese characters with a brush. For centuries it was considered one of the highest arts, practised by scholars and emperors, and it remains widely taught today.

## The four treasures

The "four treasures of the study" (文房四宝) are brush, ink, paper and inkstone. The brush is held upright and moves freely; the pressure and speed of each stroke change its thickness and texture.

## Major styles

- **Seal script (篆书)** — ancient, pictorial, used on seals.
- **Clerical script (隶书)** — flat and wide, with distinctive flared strokes.
- **Regular script (楷书)** — clear and balanced; the standard for learning.
- **Running script (行书)** — flowing and semi-cursive, popular for daily writing.
- **Cursive script (草书)** — highly abbreviated, often hard to read, valued for expression.

## Learning it

Children in China often practise regular script with tracing books. A famous saying holds that the style of your handwriting reflects your character — 字如其人 (zì rú qí rén).

## Useful words

- 书法 (shū fǎ) — calligraphy
- 毛笔 (máo bǐ) — writing brush
- 墨 (mò) — ink
- 字帖 (zì tiè) — calligraphy practice book`,
  },
  {
    slug: 'family-and-names',
    title: 'Family names and how Chinese names work',
    category: 'Society',
    summary: 'Why the surname comes first, and what a Chinese name can tell you.',
    body: `A Chinese name has two parts: the family name (姓, xìng) first, then the given name (名, míng). So Mao Zedong is 毛 (Mao, family name) + 泽东 (Zedong, given name).

## Family names come first

This order reflects the importance of the family line. It is not a mistake when a Chinese person writes their name this way. On official documents in English, some people reverse the order; others keep it, which can cause confusion.

## Hundreds of surnames

There are several thousand Chinese surnames in history, but a small number are very common. 王 (Wang), 李 (Li) and 张 (Zhang) each have tens of millions of bearers. The classic "Hundred Surnames" text (百家姓) begins 赵钱孙李 (Zhao, Qian, Sun, Li) — a list, not a ranking of size.

## Choosing a given name

Given names are chosen for meaning, sound and balance. Parents may consult a fortune teller or choose characters that suggest virtues — 安 (peace), 明 (bright), 慧 (wise). Two-character given names are common today, partly to reduce repeated names.

## Names and respect

In China it is polite to address older people and teachers by their full name or title, not by the given name. Close friends and family use nicknames.

## Useful words

- 姓 (xìng) — surname
- 名字 (míng zi) — name
- 全名 (quán míng) — full name
- 小名 (xiǎo míng) — childhood nickname`,
  },
  {
    slug: 'food-regions',
    title: 'A taste of China’s regional food',
    category: 'Food & drink',
    summary: 'Eight great cuisines, northern noodles and southern rice — a quick map of Chinese food.',
    body: `China's food varies enormously by region. A common classification lists eight great cuisines (八大菜系), each shaped by local climate, ingredients and history.

## The eight great cuisines

- **Cantonese (粤菜)** — mild and fresh, famous for dim sum and seafood.
- **Sichuan (川菜)** — bold and spicy, known for chilli and the numbing Sichuan pepper.
- **Shandong (鲁菜)** — the northern court cuisine, skilled with broth and seafood.
- **Jiangsu (苏菜)** — delicate and slightly sweet, careful presentation.
- **Zhejiang (浙菜)** — fresh, light, often from the lakes and sea.
- **Fujian (闽菜)** — soups and seafood, light and aromatic.
- **Hunan (湘菜)** — spicy and smoky, with a different heat from Sichuan.
- **Anhui (徽菜)** — hearty, using preserved and mountain ingredients.

## North and south

A simple rule: wheat in the north, rice in the south. Northerners eat noodles, dumplings and steamed buns; southerners eat rice and rice noodles. Sweet or savoury preferences also differ sharply by city.

## Food and conversation

People greet each other with 吃了吗？("Have you eaten?") — a casual hello, not a real question about your meals. Talking about what and where you eat is an easy way to make conversation.

## Useful words

- 菜系 (cài xì) — cuisine
- 辣 (là) — spicy
- 清淡 (qīng dàn) — light, mild (of food)
- 面食 (miàn shí) — wheat-based food
- 米饭 (mǐ fàn) — cooked rice`,
  },
];

for (const c of items) writeCulture(c);
console.log(`Generated ${items.length} culture entries.`);
