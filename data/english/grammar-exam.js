/* English: written practice for grammar, vocabulary and language functions (task 252). In the board paper these are asked as
   one-mark multiple-choice items in Group A; these 2-mark "do as directed" questions practise the same points in writing.
   They are not drawn into mock papers, whose Group B comes from literature only, so the paper grid stays the same. Our own wording. */
(function () {
  const NOTE = 'Written practice. In the board paper this is asked as one-mark multiple-choice questions in Group A.';
  const X = (id, list) => { const t = window.TOPICS.find(x => x.id === id); if (!t) throw new Error('grammar-exam: no topic ' + id);
    list.forEach(([q, a, b, model]) => t.exam.push({ id: `${id}-e${t.exam.length}`, g: 'B', gl: 'Written grammar practice', m: 2, marks: 2, note: NOTE, parts: [[q, [[a, 1], [b, 1]], ['say', model]]] })); };

  X('e-adj', [
    ['(a) Find the adverb in “The tired farmer walked slowly.” and say what it tells us. (b) Give the comparative of “slowly”.', 'Slowly is the adverb: it tells how the farmer walked (manner).', 'More slowly: adverbs ending in ‑ly take more.', 'The adverb is slowly, because it tells how the farmer walked. Its comparative is more slowly.'],
    ['(a) Put the adjectives in the right order: “She bought a red beautiful small bag.” (b) Complete: “This is the …… (good) result in our class.”', 'A beautiful small red bag: opinion, then size, then colour.', 'Best: the superlative of good.', 'She bought a beautiful small red bag. This is the best result in our class.']]);
  X('e-concord', [
    ['Choose the right verb. (a) The leader, along with his supporters, (was/were) at the meeting. (b) Neither the students nor the teacher (knows/know) the answer.', 'Was: along with does not change the subject; the leader is singular.', 'Knows: with neither … nor, the verb agrees with the nearer subject, the teacher.', '(a) The leader, along with his supporters, was at the meeting. (b) Neither the students nor the teacher knows the answer.'],
    ['Choose the right verb. (a) Mathematics (is/are) my favourite subject. (b) A number of students (has/have) left the hall.', 'Is: a subject name ending in ‑ics takes a singular verb.', 'Have: a number of means many, so the verb is plural.', '(a) Mathematics is my favourite subject. (b) A number of students have left the hall.']]);
  X('e-prep', [
    ['Fill in the gaps. (a) She was born …… 2008. (b) He has been ill …… Monday.', 'In: years and months take in.', 'Since: a starting point of time takes since.', '(a) She was born in 2008. (b) He has been ill since Monday.'],
    ['Fill in the gaps. (a) Do not rely …… rumours. (b) She is proud …… her village.', 'On: rely on.', 'Of: proud of.', '(a) Do not rely on rumours. (b) She is proud of her village.']]);
  X('e-modals', [
    ['Fill in a modal. (a) You look pale. You …… see a doctor. (advice) (b) Students …… not use mobile phones in the exam hall. (not allowed)', 'Should (or ought to): advice.', 'Must: must not means it is not allowed.', '(a) You should see a doctor. (b) Students must not use mobile phones in the exam hall.'],
    ['Fill in a modal. (a) The lights are off. They …… be asleep. (b) He …… swim when he was five, but now he has forgotten how.', 'Must: we are nearly certain from what we see (may or might if less sure).', 'Could: ability in the past.', '(a) They must be asleep. (b) He could swim when he was five.']]);
  X('e-tense', [
    ['Use the right form. (a) We …… (live) in Dharan for ten years now. (b) While she …… (cook), the guests arrived.', 'Have lived (or have been living): for + a length of time up to now.', 'Was cooking: an action in progress when another happened.', '(a) We have lived in Dharan for ten years now. (b) While she was cooking, the guests arrived.'],
    ['(a) Use the right form: By the time the police came, the thief …… (escape). (b) Correct the sentence: “I have met her last week.”', 'Had escaped: the earlier of two past actions takes the past perfect.', 'I met her last week: a named past time takes the simple past.', '(a) By the time the police came, the thief had escaped. (b) I met her last week.']]);
  X('e-gerund', [
    ['Use the right form. (a) My brother enjoys …… (play) chess. (b) They decided …… (visit) Lumbini.', 'Playing: enjoy takes the ‑ing form.', 'To visit: decide takes to + verb.', '(a) My brother enjoys playing chess. (b) They decided to visit Lumbini.'],
    ['Explain the difference in meaning: (a) He stopped smoking. (b) He stopped to smoke.', 'Stopped smoking: he no longer smokes.', 'Stopped to smoke: he stopped what he was doing in order to smoke.', '(a) means he gave up smoking. (b) means he stopped another activity so that he could smoke.']]);
  X('e-conj', [
    ['Join the sentences with the word given. (a) It was raining. We went to the market. (although) (b) He worked hard. He failed. (but)', 'Although it was raining, we went to the market.', 'He worked hard, but he failed.', '(a) Although it was raining, we went to the market. (b) He worked hard, but he failed.'],
    ['(a) Rewrite with despite: “Although he was ill, he came to college.” (b) Choose: “(Although/Despite) the heavy rain, the match went on.”', 'Despite being ill (or despite his illness), he came to college.', 'Despite: a noun phrase (the heavy rain) follows despite; although needs a clause.', '(a) Despite being ill, he came to college. (b) Despite the heavy rain, the match went on.']]);
  X('e-relative', [
    ['Join with a relative pronoun. (a) This is the boy. He won the race. (b) I found the book. I had lost it.', 'This is the boy who won the race.', 'I found the book which (or that) I had lost.', '(a) This is the boy who won the race. (b) I found the book which I had lost.'],
    ['Fill in the relative word. (a) Kathmandu, …… is the capital of Nepal, is crowded. (b) That is the house …… my grandfather was born.', 'Which: extra information between commas about a thing; that is not used with commas.', 'Where (or in which): it refers to a place.', '(a) Kathmandu, which is the capital of Nepal, is crowded. (b) That is the house where my grandfather was born.']]);
  X('e-voice', [
    ['Change into the passive. (a) The farmer grows rice. (b) Someone has stolen my bicycle.', 'Rice is grown by the farmer.', 'My bicycle has been stolen (by someone is left out).', '(a) Rice is grown by the farmer. (b) My bicycle has been stolen.'],
    ['Change into the passive. (a) They are building a new bridge. (b) Open the window.', 'A new bridge is being built (by them).', 'Let the window be opened.', '(a) A new bridge is being built. (b) Let the window be opened.']]);
  X('e-reported', [
    ['Change into indirect speech. (a) Ram said, “I am busy now.” (b) She said to me, “Where do you live?”', 'Ram said that he was busy then: I → he, am → was, now → then.', 'She asked me where I lived: asked, statement word order, past tense.', '(a) Ram said that he was busy then. (b) She asked me where I lived.'],
    ['Change into indirect speech. (a) The teacher said to us, “Do not make a noise.” (b) He said, “Shall I carry your bag?” (use offered)', 'The teacher told us not to make a noise.', 'He offered to carry my bag.', '(a) The teacher told us not to make a noise. (b) He offered to carry my bag.']]);
  X('e-words', [
    ['(a) Give the word class of “happiness” and of “beautify”. (b) What does the prefix “mis‑” mean in “misunderstand”?', 'Happiness is a noun (‑ness) and beautify is a verb (‑ify).', 'Mis‑ means wrongly: misunderstand means understand wrongly.', '(a) Happiness is a noun and beautify is a verb. (b) Mis‑ means wrongly, so misunderstand means to understand wrongly.'],
    ['(a) Make a noun from “decide” and an adjective from “nation”. (b) Give the plural of “criterion” and of “child”.', 'Decision; national.', 'Criteria; children.', '(a) decide → decision, nation → national. (b) criterion → criteria, child → children.']]);
  X('e-dict', [
    ['Arrange in dictionary order: market, master, marble, march.', 'Marble, march, market: they share mar‑, so the fourth letters b, c, k decide.', 'Master comes last: its third letter s comes after r.', 'marble, march, market, master'],
    ['(a) Choose the correct spelling: recieve or receive. (b) Punctuate: where are you going asked the teacher', 'Receive: i before e, except after c.', '“Where are you going?” asked the teacher.', '(a) receive (b) “Where are you going?” asked the teacher.']]);
  X('e-idioms', [
    ['Give the meaning. (a) The exam was a piece of cake. (b) He let the cat out of the bag.', 'A piece of cake: very easy.', 'Let the cat out of the bag: told a secret, often by mistake.', '(a) The exam was very easy. (b) He told the secret.'],
    ['(a) Use a phrasal verb in place of “postponed”: “The meeting was postponed.” (b) Give an antonym of “generous”.', 'Put off: The meeting was put off.', 'Mean (or selfish, stingy).', '(a) The meeting was put off. (b) generous ↔ mean']]);
  X('e-functions', [
    ['Write what you would say. (a) Congratulate a friend who has passed an exam. (b) Advise a friend who is always late for college.', 'A congratulation, for example: Congratulations on passing your exam!', 'Advice with should or if I were you, for example: You should get up earlier.', '(a) Congratulations on passing your exam! I am really happy for you. (b) If I were you, I would get up half an hour earlier.'],
    ['Write what you would say. (a) Disagree politely with “Mobile phones should be banned in colleges.” (b) Ask permission to use a friend’s laptop.', 'Polite disagreement with a reason, for example: I am afraid I don’t agree, because phones help us study.', 'A polite request for permission, for example: May I use your laptop, please?', '(a) I am afraid I don’t agree. Phones can help us look up words and notes. (b) May I use your laptop for a few minutes, please?']]);
})();
