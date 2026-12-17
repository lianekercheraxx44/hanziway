// Grammar batch: 12 new points across HSK 1-4.
import { writeGrammar } from './content-lib.mjs';

const items = [
  {
    slug: 'word-order',
    title: 'Basic word order: subject, verb, object',
    level: 'HSK 1',
    pattern: 'Subject + verb + object',
    summary: 'Chinese uses the same subject-verb-object order as English in most simple sentences.',
    body: `Chinese follows **SVO** (subject-verb-object) order, the same as English:

- 我喝茶。— I drink tea.
- 他学中文。— He studies Chinese.
- 她买苹果。— She buys apples.

## Time and place come before the verb

Unlike English, time and place are placed **before** the action, not at the end:

- 我明天在学校见他。— I will see him at school tomorrow.
- 我们在家吃饭。— We eat at home.

The general order is: **when + where + who + does what**.

## No agreement, no tense endings

Verbs never change form. 我喝茶, 他喝茶 and 我昨天喝茶 all use 喝. Time is shown by words like 昨天 (yesterday) or 明天 (tomorrow), not by changing the verb.`,
  },
  {
    slug: 'question-words',
    title: 'Question words: 什么, 谁, 哪儿',
    level: 'HSK 1',
    pattern: 'Question word in place of the unknown information',
    summary: 'Ask "what / who / where" by swapping in a question word — the word order stays the same.',
    body: `Chinese question words stay in the position of the information you want. You do **not** move them to the front as in English.

- 你叫什么名字？— What is your name? (你叫什么名字 = you are called what name)
- 这是谁？— Who is this?
- 你去哪儿？— Where are you going?

## Common question words

| Word | Meaning |
| --- | --- |
| 什么 (shén me) | what |
| 谁 (shéi) | who |
| 哪儿 (nǎr) / 哪里 | where |
| 怎么 (zěn me) | how |
| 几 (jǐ) | how many (small numbers) |

## Do not add 吗

When a question word is present, do not add 吗 at the end. 你叫什么名字吗？is wrong. Use either a question word **or** 吗, never both.`,
  },
  {
    slug: 'hen-adjective',
    title: '很 + adjective: more than just "very"',
    level: 'HSK 1',
    pattern: 'Subject + 很 + adjective',
    summary: 'Why Chinese speakers say 很好 even when they simply mean "good".',
    body: `In Chinese, adjectives do not work like English adjectives. You cannot say 她漂亮 as a complete sentence — you need 很:

- 她很漂亮。— She is pretty.
- 今天很冷。— It is cold today.
- 我很忙。— I am busy.

Here 很 (hěn) often does **not** mean "very". It simply makes the adjective into a predicate. The "very" meaning is weak and can be dropped in translation.

## Making it really mean "very"

For emphasis, use 非常 (fēi cháng) or add 真的 (really):

- 她非常漂亮。— She is very pretty.
- 今天真冷！— It is really cold today!

## The negative form

Negate an adjective with 不, and 很 usually disappears:

- 我不忙。— I am not busy.
- 今天不冷。— It is not cold today.`,
  },
  {
    slug: 'zai-location',
    title: '在 + place: where something happens',
    level: 'HSK 1',
    pattern: 'Subject + 在 + place + verb',
    summary: 'Put the location before the verb with 在, not after it as in English.',
    body: `The preposition 在 (zài) means "at / in" and comes **before** the verb:

- 我在家工作。— I work at home.
- 他在学校学习。— He studies at school.
- 我们在饭馆吃饭。— We eat at a restaurant.

English says "I work at home"; Chinese says 我在家工作 — literally "I at home work".

## 在 with 是

Do not confuse 在 (at) with 是 (to be):

- 我在家。— I am at home. (location)
- 我是学生。— I am a student. (identity)

## Asking where

Use 在哪儿？:

- 你在哪儿？— Where are you?
- 洗手间在哪儿？— Where is the restroom?`,
  },
  {
    slug: 'you-possession',
    title: '有 for possession and existence',
    level: 'HSK 1',
    pattern: 'Subject + 有 + noun',
    summary: 'One verb covers both "to have" and "there is / there are".',
    body: `The verb 有 (yǒu) means "to have" and works for people and things:

- 我有一本书。— I have a book.
- 他有一辆自行车。— He has a bicycle.
- 你有时间吗？— Do you have time?

## "There is / there are"

Place + 有 also means "there is":

- 桌上有一杯茶。— There is a cup of tea on the table.
- 学校里有很多学生。— There are many students in the school.

## The negative is 没, not 不

To say "do not have", use 没 (méi) instead of 不:

- 我没有钱。— I do not have money.
- 我没时间。— I have no time.

Note that 没 replaces 有 — you do not say 不有.`,
  },
  {
    slug: 'le-completed',
    title: '了 for completed actions',
    level: 'HSK 2',
    pattern: 'Verb + 了',
    summary: 'Mark that an action is finished by adding the particle 了 after the verb.',
    body: `The particle 了 (le) after a verb signals that an action is **completed**:

- 我买了一本书。— I bought a book.
- 他吃了晚饭。— He ate dinner.
- 我看了这个电影。— I watched this film.

It is not a past-tense marker exactly — it marks completion, and often appears with past events.

## 了 with a specific object

When there is a concrete object, Chinese often adds a measure word or other detail:

- 我买了一本书。— I bought a book.
- 我买了书。— I bought books. (less specific)

## The negative form

For a completed action that did not happen, use 没 (not 不) and **drop 了**:

- 我没买书。— I did not buy the book.
- 他没来。— He did not come.

 saying 我没买了 is a common mistake — 没 and 了 do not go together here.`,
  },
  {
    slug: 'bi-comparison',
    title: '比 comparisons: "more than"',
    level: 'HSK 2',
    pattern: 'A + 比 + B + adjective',
    summary: 'Compare two things with 比 and put the adjective after the compared noun.',
    body: `To say "A is more ... than B", use **A + 比 + B + adjective**:

- 他比我高。— He is taller than me.
- 今天比昨天冷。— Today is colder than yesterday.
- 中文比英文难。— Chinese is harder than English.

Notice the adjective comes **after** B, not before 比.

## Making the difference explicit

Add a degree after the adjective:

- 他比我高一点。— He is a little taller than me.
- 这个比那个贵很多。— This one is much more expensive than that one.

## Comparing with 没

To say "A is not as ... as B", use 没 (or 没有) instead of 比:

- 我没他高。— I am not as tall as him.
- 今天没昨天冷。— Today is not as cold as yesterday.

Do not use 不比 for this meaning — 没 is the standard form.`,
  },
  {
    slug: 'modal-verbs',
    title: '会, 能, 可以: three ways to say "can"',
    level: 'HSK 2',
    pattern: 'Subject + modal verb + verb',
    summary: 'Learn when to use 会 (know how), 能 (be able), and 可以 (may).',
    body: `English uses "can" for several ideas; Chinese splits them into different words.

## 会 — know how to (a learned skill)

- 我会说中文。— I know how to speak Chinese.
- 他会游泳。— He can swim.

## 能 — be able to (physical ability or possibility)

- 我今天不能来。— I cannot come today.
- 这个杯子能装很多水。— This cup can hold a lot of water.

## 可以 — may (permission)

- 我可以进来吗？— May I come in?
- 你可以在这里抽烟。— You may smoke here. (notice 可以 allows, 禁止 forbids)

In everyday speech 能 and 可以 often overlap for ability. But 会 always means a skill you have learned, and it is the one speakers reach for first when talking about language ability.`,
  },
  {
    slug: 'guo-experience',
    title: '过 for past experience',
    level: 'HSK 3',
    pattern: 'Verb + 过',
    summary: 'Talk about things you have done at least once, without focusing on when.',
    body: `Put 过 (guo) after a verb to say you have had the experience of doing it:

- 我去过北京。— I have been to Beijing.
- 他吃过饺子吗？— Have you ever eaten dumplings?
- 我没看过这个电影。— I have never seen this film.

The focus is on **whether it happened**, not on the exact time.

## 过 versus 了

- 我去了北京。— I went to Beijing. (a specific trip, completed)
- 我去过北京。— I have been to Beijing. (experience, at some point)

If you add a specific time, 了 is more natural: 我去年去了北京。

## The negative

Use 没(有) + verb + 过:

- 我没去过上海。— I have never been to Shanghai.`,
  },
  {
    slug: 'zhe-state',
    title: '着 for an ongoing state',
    level: 'HSK 3',
    pattern: 'Verb + 着',
    summary: 'Describe a state that continues, like wearing, sitting or holding.',
    body: `The particle 着 (zhe) follows a verb to describe a state that continues after the action:

- 他穿着一件红衣服。— He is wearing a red coat.
- 门开着。— The door is open.
- 她坐着看书。— She is sitting and reading.

It is close to English "-ing" but describes a **state**, not an activity in progress.

## 着 plus another action

A common pattern is "V着 + V", where the first action sets the scene:

- 他笑着说话。— He spoke with a smile.
- 我躺着听音乐。— I listen to music lying down.

## Do not confuse with 在

在 + verb emphasises that an action is in progress (我正在吃饭 — I am eating). 着 describes the resulting state (门开着 — the door is open).`,
  },
  {
    slug: 'ba-construction',
    title: 'The 把 construction',
    level: 'HSK 4',
    pattern: 'Subject + 把 + object + verb + result',
    summary: 'Emphasise what happens to a specific object with 把.',
    body: `Use 把 (bǎ) to bring the object forward and focus on what you do to it:

- 我把门打开了。— I opened the door.
- 他把杯子打破了。— He broke the cup.
- 请把作业交给我。— Please hand in the homework to me.

Structure: **subject + 把 + object + verb + result/other element**.

## The verb cannot stand alone

After 把, the verb usually needs a complement, a 了, or a direction:

- 我把书放在桌上。— I put the book on the table. (result/place)
- 把灯关了。— Turn off the light. (了)
- 他把门推开了。— He pushed the door open. (result)

Saying 我把书看 is incomplete — add a result such as 我把书看完了 (I finished reading the book).

## The object must be definite

把 introduces a specific, known object: 把**那本**书 (that book), not 把一本书 (a book).`,
  },
  {
    slug: 'bei-passive',
    title: 'The 被 passive',
    level: 'HSK 4',
    pattern: 'Object + 被 + agent + verb',
    summary: 'Say what happened to something, and by whom, with 被.',
    body: `被 (bèi) marks the passive. The affected thing comes first, followed by 被 and the doer:

- 我的钱包被偷了。— My wallet was stolen.
- 这本书被他借走了。— This book was borrowed by him.
- 窗户被风吹开了。— The window was blown open by the wind.

## When the doer is unknown or unimportant

The agent can be omitted:

- 我的自行车被偷了。— My bicycle was stolen. (by someone unknown)

## 被 is not always negative

Traditionally 被 was used for unpleasant events, but modern Chinese also uses it for neutral or positive ones:

- 他被选为班长。— He was elected class monitor.

## Comparison with English

English passives use "be + past participle"; Chinese uses 被 + doer + verb, with no change to the verb itself.`,
  },
];

for (const g of items) writeGrammar(g);
console.log(`Generated ${items.length} grammar entries.`);
