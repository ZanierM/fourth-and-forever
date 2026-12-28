/* ============================================================
   CARDS: everything that isn't football, and some that is.

   id    unique name            ph   when it can turn up: col, pro (summer), mid (week nine)
   cat   heading                if   only deal it when this is true
   w     how likely (3 normal)  held only appears when something else calls for it
   t x   title and text         o    the choices

   A choice has t (label), fx (always happens) and r (what happened next).
   A gamble has p (chance), then y/yr if it works and n/nr if it doesn't.

   fx keys: coach room fam (meters)  fame (multiplier)  c (cost in $m, minus is income)
            mil (wear)  form  phys skill mind (attributes)  at:{key:n}  miss (games)
            flag  due:[card, years]  invest / fund (share moved)  retire
   Words in {braces} are filled in from the save.
   ============================================================ */

const fl = () => G.fl;
const rookie = () => G.proY === 0;
const since = k => G.fl[k] ? G.yr - G.fl[k] : -1;

const CARDS = [

/* ------------------------------ COLLEGE ------------------------------ */
{ id: 'stats', ph: 'col', cat: 'Class', t: 'Eight a.m. statistics',
  x: 'Weights finish at 7.15. Statistics starts at 8, on the fourth floor, taught by a man who thinks the season is in spring.',
  o: [
    { t: 'Sit at the front', fx: { fam: 6, mind: 2 }, r: 'A B plus. Your mum has framed it and moved a photo of your brother to make room.' },
    { t: 'Sit at the back and watch film', p: .6, y: { skill: 2 }, yr: 'You learned three coverages and nothing about standard deviation. Nobody has asked you about either.', n: { coach: -6 }, nr: 'He called on you. You said “cover two”. The coaches have seen the video.' },
    { t: 'Ask him to explain it with football', p: .55, y: { mind: 3, fam: 3 }, yr: 'He came to a game with a clipboard. He now has views on fourth down and emails them to the head coach.', n: { fam: -2 }, nr: 'He set the class a question about you. The answer was a low number.' },
  ] },
{ id: 'tuba', ph: 'col', cat: 'Campus', t: 'Your roommate plays the tuba',
  x: 'He’s in the marching band. He practises at five in the morning because, he says, the sound travels better.',
  o: [
    { t: 'Buy him a mute', fx: { c: .00009, form: 1 }, r: 'It was the size of a bin. He was so touched that he now practises twice as long.' },
    { t: 'Get up and train with him', fx: { phys: 2, mil: 2 }, r: 'You ran sprints to a tuba all semester. You’re quicker, and you flinch at low notes.' },
    { t: 'Take up the cymbals', fx: { room: 6, coach: -3 }, r: 'You played one half-time in full pads. The coach asked which team you were on.' },
  ] },
{ id: 'mattress', ph: 'col', cat: 'Money', t: 'Your first advert',
  x: 'A local mattress shop will pay you $6,000 to lie down. There’s a script. It has the word “snooze” in it nine times.',
  o: [
    { t: 'Lie down', fx: { c: -.006, fame: 1.3, flag: { mattress: 1 }, due: ['mattress2', 7] }, r: 'It runs in every break in the local news. Strangers shout “snooze” at you in the library.' },
    { t: 'Ask for more money', p: .5, y: { c: -.014, fame: 1.3, flag: { mattress: 1 }, due: ['mattress2', 7] }, yr: 'They paid you $14,000 and gave you a better pillow.', n: {}, nr: 'They used the punter. He’s very good in it.' },
    { t: 'Keep your dignity', fx: { coach: 4 }, r: 'You’ve still got your dignity. You’ve also still got a mattress from 2009.' },
  ] },
{ id: 'oldcoach', ph: 'col', cat: 'Home', t: 'Your old school coach rings',
  x: 'He’d like you to speak at the end-of-season banquet. It’s a six-hour drive, there’s chicken, and he’s already printed your name on the programmes.',
  o: [
    { t: 'Drive home and do it', fx: { fam: 8, form: -1 }, r: 'You spoke for four minutes. He cried for six. You were back in time for practice, just.' },
    { t: 'Send a video', fx: { fam: 2 }, r: 'They played it on the gym wall. The sound didn’t work. People clapped where it seemed right.' },
    { t: 'Say you can’t', fx: { fam: -5, coach: 3 }, r: 'He said he understood, in the voice he used to use when you fumbled.' },
  ] },
{ id: 'thanks', ph: 'col', cat: 'Home', t: 'Thanksgiving',
  x: 'You’ve got a day and a half off. The strength coach says he’ll be in the gym, if anyone’s serious.',
  o: [
    { t: 'Go home', fx: { fam: 8, mil: -1 }, r: 'You slept for fourteen hours and ate for three. Your gran said you looked thin. You don’t look thin.' },
    { t: 'Stay and train', fx: { phys: 2, coach: 4, fam: -5 }, r: 'It was the two of you. He’d brought a sandwich each and a speech.' },
    { t: 'Take six team-mates home', fx: { fam: 6, room: 7, c: .0004 }, r: 'They broke a chair and fixed the gutter. Your mum asks after all of them by name.' },
  ] },
{ id: 'podcast', ph: 'col', cat: 'Campus', t: 'The podcast',
  x: 'Two seniors run a podcast called Third and Wrong. It has 40 listeners and one of them is a coach.',
  o: [
    { t: 'Go on and be honest', p: .5, y: { fame: 1.25, room: 4 }, yr: 'You were funny for an hour. It’s got 900 listeners now.', n: { coach: -7 }, nr: 'You said the playbook “reads like a ransom note”. It was read back to you at practice.' },
    { t: 'Go on and say nothing', fx: { fame: 1.05 }, r: 'You gave it 110 per cent and took it one game at a time. They’ve asked you not to come back.' },
    { t: 'Stay off it', fx: { coach: 2 }, r: 'The long snapper went instead. He’s now famous on two floors of one building.' },
  ] },
{ id: 'texts', ph: 'col', cat: 'Public life', t: 'The other lot have your number',
  x: 'Someone’s put your phone number on your rivals’ message board. You’ve had 612 texts since lunch.',
  o: [
    { t: 'Change your number', fx: { form: 1, fam: -2 }, r: 'Peace. Nobody told your gran.' },
    { t: 'Reply politely to every one', fx: { fame: 1.4, form: -1 }, r: 'It took three days. Their student paper ran it under the headline “He’s nice, actually”.' },
    { t: 'Read the best ones to the team', fx: { room: 7 }, r: 'The one about your haircut is now on a T-shirt. Your own team-mates made it.' },
  ] },
{ id: 'mascot', ph: 'col', cat: 'Campus', t: 'The mascot wants a race',
  x: 'Forty yards, at half-time of the basketball. The {masc} is an economics student in a foam suit and he’s been training.',
  o: [
    { t: 'Win it', p: .75, y: { fame: 1.15 }, yr: 'You won by a second and a half. He fell over his own feet, which are two feet long.', n: { mil: 5, fame: 1.2 }, nr: 'Your hamstring went at thirty yards. You were beaten by a foam {masc} on regional television.' },
    { t: 'Let him win', fx: { fame: 1.2, room: 4 }, r: 'The crowd went mad. He’s never mentioned that you slowed down. He mentions the win daily.' },
    { t: 'Turn it down', fx: { coach: 4 }, r: 'Your coach thanked you for your maturity and raced the mascot himself.' },
  ] },
{ id: 'hat', ph: 'col', cat: 'Money', t: 'The man in the very large hat',
  x: 'He owns eleven car dealerships and a bit of the stadium. He’d like you to call him Buck, and to come fishing.',
  o: [
    { t: 'Go fishing', p: .6, y: { c: -.01, fame: 1.1 }, yr: 'You caught nothing and signed a $10,000 appearance deal on a boat.', n: { form: -2 }, nr: 'The engine died. You spent five hours in the reeds hearing about 1988.' },
    { t: 'Say thanks, but no', fx: { coach: 3 }, r: 'He respects that. He’s said so to your coach, the local paper and a waiter.' },
    { t: 'Send your roommate', fx: { room: 4 }, r: 'They speak every day now. It’s lovely, really.' },
  ] },
{ id: 'cleaner', ph: 'col', cat: 'Training', t: 'The film room at midnight',
  x: 'The cleaner lets you in after hours. She used to coach her son’s team, and she has notes.',
  o: [
    { t: 'Ask for the notes', fx: { mind: 3, skill: 1 }, r: 'She was right about your feet. She was right about everybody’s feet.' },
    { t: 'Put your headphones on', fx: { skill: 1 }, r: 'You watched forty plays. She watched you miss the same thing in all of them.' },
    { t: 'Go to bed', fx: { mil: -2, form: 1 }, r: 'Nine hours. You’d forgotten mornings could be like that.' },
  ] },
{ id: 'fivestar', ph: 'col', cat: 'Depth chart', if: () => started() && G.colY > 0, w: 6, t: 'A five-star has arrived',
  x: 'He plays your position. His car has its own name. He’s very friendly, which is worse.',
  o: [
    { t: 'Show him round', fx: { room: 6 }, r: 'You’re friends now. You also know all his weaknesses, which is a coincidence.' },
    { t: 'Outwork him', fx: { phys: 1, skill: 2, mil: 3, fam: -2 }, r: 'First in and last out, all spring. He asked if everything was all right at home.' },
    { t: 'Ask the coach where you stand', p: .5, y: { coach: 5, form: 1 }, yr: '“Right where you were,” he said. He even looked up from his lunch.', n: { form: -2, coach: -2 }, nr: '“Competition’s healthy,” he said, to a point on the wall.' },
  ] },
{ id: 'exams', ph: 'col', cat: 'Class', if: () => G.colY > 0, t: 'Geology and a bowl game',
  x: 'The bowl game’s in nine days. So is the geology exam. The geology’s worth 60 per cent.',
  o: [
    { t: 'Revise on the plane', p: .6, y: { mind: 2, fam: 3 }, yr: 'You passed. You can name nine kinds of rock and you’ve been asked to stop.', n: { fam: -3, form: -1 }, nr: 'You wrote “sediment” eleven times. The resit’s in spring.' },
    { t: 'Football first', fx: { skill: 2, fam: -3 }, r: 'You know their blitzes by heart. You couldn’t pick granite out of a line-up.' },
    { t: 'Rocks first', fx: { fam: 6, mind: 1, coach: -4 }, r: 'An A minus. The lecturer’s 71 and has never had one of you pass before. She hugged you.' },
  ] },
{ id: 'haircut', ph: 'col', cat: 'Campus', if: () => G.colY === 0, w: 7, t: 'Picture day',
  x: 'The seniors give every new player a haircut before the team photo. None of them is trained.',
  o: [
    { t: 'Sit down and accept it', fx: { room: 8 }, r: 'There’s a map of somewhere on the back of your head. Possibly Norway.' },
    { t: 'Shave it yourself first', fx: { room: 3 }, r: 'They respected the thinking. Then they drew on you in marker pen.' },
    { t: 'Hide until it’s over', fx: { room: -5 }, r: 'You’re a grey oval in the photo, with “not pictured” underneath.' },
  ] },
{ id: 'group', ph: 'col', cat: 'Class', t: 'The group project',
  x: 'There are four of you. Two have never replied to a message. The third is doing it all and knows exactly what she thinks of you.',
  o: [
    { t: 'Do your share', fx: { fam: 4, mind: 1 }, r: 'You did the slides. The font was praised.' },
    { t: 'Offer her season tickets', p: .5, y: { fame: 1.08, room: 2 }, yr: 'She did your section too. She’s now the loudest person in Row C.', n: { fam: -3 }, nr: 'She sold them and told the lecturer.' },
    { t: 'Turn up and read it out with confidence', p: .5, y: { mind: 1, fame: 1.05 }, yr: 'A minus, for delivery.', n: { form: -1 }, nr: 'You pronounced “aqueduct” four ways in six minutes.' },
  ] },
{ id: 'laundry', ph: 'col', cat: 'Campus', t: 'The laundry room',
  x: 'Somebody keeps taking your clothes out of the dryer and folding them. Beautifully.',
  o: [
    { t: 'Leave a thank-you note', fx: { form: 1 }, r: 'You got one back. It said, “Your whites are a disgrace.”' },
    { t: 'Stay up and catch them', fx: { mind: 1, mil: 1, room: 3 }, r: 'It’s the strong safety. He says it helps him think. You’ve agreed never to speak of it.' },
    { t: 'Start folding theirs', fx: { room: 6 }, r: 'There’s a system now. Eleven people are in it. Nobody’s lost a sock since October.' },
  ] },
{ id: 'pepper', ph: 'col', cat: 'Home', t: 'Parents’ weekend',
  x: 'Your dad has found the head coach and is explaining the offence to him with the salt and pepper.',
  o: [
    { t: 'Rescue the coach', fx: { coach: 4, fam: -3 }, r: 'He mouthed “thank you”. Your dad kept the pepper.' },
    { t: 'Let it run', p: .5, y: { coach: 4, fam: 5 }, yr: 'They ran it on Saturday. It’s in the playbook as “Pepper”. It gained eleven yards.', n: { coach: -5, fam: 4 }, nr: 'It went on for fifty minutes. The coach missed his own speech.' },
    { t: 'Pull up a chair', fx: { mind: 2, fam: 5 }, r: 'He’s got a point about the mustard.' },
  ] },

/* ------------------------------ THE DRAFT ------------------------------ */
{ id: 'combine', ph: 'x', held: 1, cat: 'The draft', t: 'The scouting combine',
  x: 'Four days in a convention centre in your underwear while men with clipboards measure your hands.',
  o: [
    { t: 'Do every drill', p: () => clamp(.35 + (physAvg() - 66) * .02, .25, .85), y: { stock: 3 }, yr: 'You ran well, jumped well, and answered “what animal would you be” without a pause.', n: { stock: -2.5 }, nr: 'You ran the forty as if there was something in your shoe. There was. It was the other sock.' },
    { t: 'Skip the running and do the interviews', fx: { stock: .7 }, r: 'You told nineteen teams you love football. One asked if you’d ever stolen anything and wrote down how long you took.' },
    { t: 'Save it for your own campus', p: .62, y: { stock: 1.8 }, yr: 'Home turf, a warm day and a friendly thumb on the stopwatch.', n: { stock: -1.2 }, nr: 'It rained. Two scouts came, and one of them was lost.' },
  ] },
{ id: 'combineK', ph: 'x', held: 1, cat: 'The draft', t: 'The scouting combine',
  x: 'The kickers get eleven minutes, at the end, while people are putting the chairs away.',
  o: [
    { t: 'Try one from 65', p: () => clamp(.3 + (G.p.at.leg - 66) * .025, .15, .8), y: { stock: 4 }, yr: 'It went in. A man putting chairs away stopped putting chairs away.', n: { stock: -1.5 }, nr: 'It landed in the car park of a hotel. It wasn’t the hotel you were aiming at.' },
    { t: 'Make fifteen boring ones', fx: { stock: 1.5 }, r: 'Fifteen out of fifteen. One scout wrote “fine” and underlined it.' },
    { t: 'Help with the chairs', fx: { stock: .5, room: 3 }, r: 'One general manager saw you do it. He’s mentioned it in every meeting since.' },
  ] },

/* ------------------------------ HELD FOR THEIR MOMENT ------------------------------ */
{ id: 'head', ph: 'x', held: 1, rep: 1, cat: 'Injury', t: 'The concussion spotter',
  x: 'You took a knock and got up facing the wrong way. A woman in the stands with binoculars has stopped the game for you.',
  o: [
    { t: 'Tell the doctor everything', fx: { miss: 2, fam: 6, mil: 1 }, r: 'Two weeks in a dark room with the radio on. It was the right call and it was very boring.' },
    { t: 'Say you’re fine', p: .3, fx: { mil: 9, form: -4 }, y: {}, yr: 'They believed you. You don’t remember much of November.', n: { miss: 4, coach: -5, fam: -6 }, nr: 'You told the doctor it was Tuesday. It was Sunday, and he was one of the men who hold the chains. You’re out for a month.' },
    { t: 'Ask what day it is', fx: { miss: 2, room: 4, mil: 1 }, r: 'She wrote that down as an answer. You sat out two games and the whole line signed your helmet.' },
  ] },
{ id: 'onemore', ph: 'x', held: 1, rep: 1, cat: 'Your future', t: 'One more year?',
  x: 'It takes you until lunchtime to get going. One of the rookies asked if you’d ever played against his dad. You had.',
  o: [
    { t: 'One more year', fx: { form: 1.5 }, r: 'You said that last year too. Everyone was polite about it.' },
    { t: 'One more year, at your own pace', fx: { mil: -7, coach: -4 }, r: 'No practice on Wednesdays and a chair with your name on it. It’s a very good chair.' },
    { t: 'Call it a day', fx: { retire: 'chose' }, r: '' },
  ] },

/* ------------------------------ PRO: THE LOCKER ROOM ------------------------------ */
{ id: 'dinner', ph: 'pro', cat: 'Locker room', if: rookie, w: 11, once: 1, t: 'The rookie dinner',
  x: 'The veterans have picked the restaurant. There are no prices on the menu, and someone has ordered a second lobster for his dog.',
  o: [
    { t: 'Pay it and smile', fx: { c: .0174, room: 9 }, r: 'It came to $17,400. The dog’s said to have enjoyed it.' },
    { t: 'Ask to split it', fx: { room: -6 }, r: 'It went quiet. Somebody put a hand on your shoulder, not kindly.' },
    { t: 'Order four puddings and fight back', fx: { c: .0179, room: 7, mil: 1 }, r: 'You lost, but the nose tackle says he’s never seen heart like it.' },
  ] },
{ id: 'sing', ph: 'pro', cat: 'Locker room', if: rookie, w: 8, once: 1, t: 'The rookies have to sing',
  x: 'On a chair, in the team meeting, with no music. Last year’s second-round pick did a hymn and has never really come back from it.',
  o: [
    { t: 'Commit completely', p: .65, y: { room: 9 }, yr: 'You did the key change. The offensive line stood up.', n: { room: 4, form: -1 }, nr: 'Your voice went on the high note and didn’t come back until Thursday.' },
    { t: 'Do the national anthem', fx: { room: 2 }, r: 'Everybody had to stand up, so that’s something.' },
    { t: 'Say you’ve got a sore throat', fx: { room: -6 }, r: 'They’ve given you a new slot, every Monday, until you’re better.' },
  ] },
{ id: 'chat', ph: 'pro', cat: 'Locker room', if: () => G.proY < 2, w: 5, t: 'The group chat',
  x: 'There are 53 people in the team group chat. One of them has replied “who is this” to something you said.',
  o: [
    { t: 'Explain who you are', fx: { room: -1, coach: 1 }, r: 'Fourteen people put a thumbs-up. One left.' },
    { t: 'Change your name to “Who is this”', fx: { room: 8 }, r: 'It’s stuck. It’s on your locker.' },
    { t: 'Send a photo of your breakfast', fx: { room: 4 }, r: 'It’s the most popular thing you’ve ever posted. Nobody has asked about the football.' },
  ] },
{ id: 'towel', ph: 'pro', cat: 'Locker room', if: () => G.proY > 0, t: 'The lucky towel',
  x: 'The nose tackle next to you hasn’t washed his lucky towel since the last time you all made the playoffs. It can stand up on its own.',
  o: [
    { t: 'Say nothing', fx: { room: 2, form: -1 }, r: 'You’ve started breathing through your mouth. Reporters think you’re emotional.' },
    { t: 'Buy him a new one', fx: { c: .00005, room: 4 }, r: 'He thanked you, unfolded it, and used it to wrap up the old one.' },
    { t: 'Wash it in secret', p: .4, y: { room: 6, form: 2 }, yr: 'He’s told everyone it healed itself. You’ve won six in a row.', n: { room: -10 }, nr: 'You lost three of the next four. He knows. He hasn’t said how.' },
  ] },
{ id: 'pong', ph: 'pro', cat: 'Locker room', t: 'The table tennis table',
  x: 'The {qb} hasn’t lost at table tennis in three years. You’re 10–9 up and the whole room’s gone quiet.',
  o: [
    { t: 'Finish him', p: .55, y: { room: 7, coach: -2 }, yr: 'He asked for a rematch, then another, then your home address.', n: { room: 4 }, nr: 'He won 12–10 and bowed. It’s the happiest you’ve ever seen him.' },
    { t: 'Lose on purpose', fx: { coach: 3, room: 1 }, r: 'He knows. He’s never going to say so, and neither are you.' },
    { t: 'Suggest doubles', fx: { room: 6 }, r: 'You’re unbeaten together. He calls you “partner” in interviews.' },
  ] },
{ id: 'slogan', ph: 'pro', cat: 'Locker room', if: () => fl().newCoach === G.yr, w: 40, rep: 1, t: 'The new coach has a slogan',
  x: '{coach} has had it painted on the walls and printed on ninety T-shirts. It says ACOUNTABILITY.',
  o: [
    { t: 'Wear the shirt', fx: { coach: 5 }, r: 'It shrank in the wash. The word was already a bit short.' },
    { t: 'Tell him about the spelling', p: .55, y: { coach: 10 }, yr: 'He went very still, then laughed for a full minute. He runs everything past you now.', n: { coach: -7 }, nr: 'He said he’d noticed. He hadn’t noticed.' },
    { t: 'Correct yours with a marker pen', fx: { room: 7, coach: -2 }, r: 'By Friday everyone had. It’s the most accountable the team’s ever been.' },
  ] },
{ id: 'captain', ph: 'pro', cat: 'Locker room', if: () => G.room >= 66 && started() && G.proY >= 3 && !fl().captain, w: 14, once: 1, t: 'They’ve voted you captain',
  x: 'You get a patch for your shirt and the key to a cupboard nobody can explain.',
  o: [
    { t: 'Accept, and say a few words', fx: { coach: 6, form: 1, room: 3, flag: { captain: 1 } }, r: 'It was mostly about punctuality. They clapped on time.' },
    { t: 'Say someone older should have it', fx: { room: 9, flag: { captain: 1 } }, r: 'They made you do it anyway, and now they like you as well.' },
    { t: 'Open the cupboard', fx: { room: 6, form: 2, flag: { captain: 1 } }, r: 'A kettle, nine mugs, and a note from 1994 that says “good luck”.' },
  ] },
{ id: 'playbook', ph: 'pro', cat: 'Training', if: () => G.proY > 0 && (fl().newTeam === G.yr || fl().newTeam === G.yr - 1 || fl().newCoach === G.yr), w: 8, rep: 1, t: 'The new playbook',
  x: 'It’s 540 pages long. Page one tells you to forget everything in the last one.',
  o: [
    { t: 'Learn it on your holiday', fx: { mind: 3, fam: -4, form: 1 }, r: 'You know all of it. You can’t tell anyone a thing about the beach.' },
    { t: 'Get your mum to test you on it', fx: { mind: 2, fam: 4 }, r: 'She called the blitz in week two, from Row 14, before the linebacker had moved.' },
    { t: 'Trust your instincts', p: .4, y: { form: 3 }, yr: 'It turns out you had some.', n: { coach: -8, form: -2 }, nr: 'You went left. Ten other people went right. It was televised.' },
  ] },
{ id: 'heir', ph: 'pro', cat: 'Locker room', if: () => G.p.age >= P().pk2 - 1 && started() && G.proY > 3, w: 7, once: 1, t: 'They’ve drafted your replacement',
  x: 'He’s 21, he calls you “sir”, and he had your poster on his bedroom wall. He mentions the poster a lot.',
  o: [
    { t: 'Teach him everything', fx: { room: 9, coach: 6, rival: 3 }, r: 'He’s good. He’s very good. He still calls you “sir”.' },
    { t: 'Teach him most of it', fx: { coach: 2, room: 1 }, r: 'You left one thing out. He’ll find out what it is in October.' },
    { t: 'Race him every morning', fx: { phys: 2, mil: 4, form: 1 }, r: 'You’ve won all but one. You told him you’d let him have that one.' },
  ] },
{ id: 'holdout', ph: 'pro', cat: 'Locker room', if: () => G.proY > 1, t: 'A team-mate’s holding out',
  x: '{mate} wants a new deal and wants you to say so on camera. He’s written your lines for you.',
  o: [
    { t: 'Back him in public', fx: { room: 8, coach: -6 }, r: 'He got his money. He bought the whole room scooters.' },
    { t: 'Back him in private', fx: { room: 2, coach: 1 }, r: 'You sent a thumbs-up. He’s asked what it means.' },
    { t: 'Stay out of it', fx: { room: -4, coach: 4 }, r: 'He signed in the end. He thanked 51 people by name.' },
  ] },
{ id: 'camp', ph: 'pro', cat: 'Training', if: () => G.proY < 4, t: 'Training camp',
  x: 'Two to a room, in a college dormitory, on beds made for smaller people. Your roommate calls plays in his sleep.',
  o: [
    { t: 'Listen carefully', p: .5, y: { mind: 3 }, yr: 'He knows the lot. You learned third down from a man who was unconscious.', n: { form: -2 }, nr: 'They were last year’s plays. You ran one on the Monday.' },
    { t: 'Answer him', fx: { room: 6 }, r: 'You had a full conversation about the slot receiver. He woke up rested. You didn’t.' },
    { t: 'Sleep in the car', fx: { mil: 2, form: 1 }, r: 'You’ve got a crick in your neck and you know every song on local radio.' },
  ] },
{ id: 'snapper', ph: 'pro', cat: 'Locker room', t: 'The long snapper’s barbecue',
  x: 'He’s invited the whole team. So far it’s you.',
  o: [
    { t: 'Go, and bring people', fx: { room: 9, c: .0003 }, r: 'Thirty came in the end. He cried into the coleslaw. It was better for it.' },
    { t: 'Go on your own', fx: { room: 4, mind: 1 }, r: 'You ate nine burgers and learned to snap a ball between your legs. You could do it if you had to. You hope you have to.' },
    { t: 'Say you’re busy', fx: { form: 1, room: -3 }, r: 'He saved you a burger. It’s in your locker. It’s been there since Sunday.' },
  ] },
{ id: 'shirt', ph: 'pro', cat: 'Locker room', if: () => G.proY > 0, t: 'He wants your number',
  x: 'The new signing wore {num} at his last team and he’d like to buy it from you. He’s opened with a watch.',
  o: [
    { t: 'Sell it for $60,000', fx: { c: -.06, room: 2, num: 1 }, r: 'You’ve got a new number and a new kitchen. Your mum’s had to buy another shirt.' },
    { t: 'Swap it for something better', p: .5, y: { room: 7, form: 1, num: 1 }, yr: 'He cooks for you every Thursday. He’s an unbelievable cook.', n: { room: 1 }, nr: 'He offered a candle. You kept the number.' },
    { t: 'Keep it', fx: { form: 1.5, room: -1 }, r: 'He took 48 and he’s been very good in it, which is annoying.' },
  ] },

/* ------------------------------ PRO: HOME ------------------------------ */
{ id: 'meet', ph: 'pro', cat: 'Home', if: () => !fl().partner, w: 13, t: 'You’ve met someone',
  x: '{pn} is {job} and asked, very kindly, which of the four quarters you play in.',
  o: [
    { t: 'Suggest dinner', p: .78, y: { fam: 8, form: 1, flag: { partner: 'yr' } }, yr: 'You talked until they put the chairs on the tables. {pn} still doesn’t know the rules and isn’t worried about it.', n: {}, nr: '{pn} was busy. Then busy again. You’ve taken up crosswords.' },
    { t: 'Explain all four quarters', p: .45, y: { fam: 8, flag: { partner: 'yr' } }, yr: 'It took two hours. {pn} asked good questions about the clock. You’re seeing each other on Thursday.', n: { form: -1 }, nr: 'You drew diagrams. There isn’t going to be a second date.' },
    { t: 'Concentrate on football', fx: { coach: 3, mind: 1, fam: -2 }, r: 'You spent Saturday night watching film. It was film of you, alone, in the rain.' },
  ] },
{ id: 'distance', ph: 'pro', held: 1, rep: 1, cat: 'Home', if: () => fl().partner && !fl().married, t: 'Nine hundred miles',
  x: '{pn} has a job they love in the city you’ve just left. You live in {city} now.',
  o: [
    { t: 'Fly back every day off', fx: { fam: 8, mil: 3, c: .06 }, r: 'You know the cabin crew by name. One of them has you in her fantasy team.' },
    { t: 'Ask {pn} to move', p: .55, y: { fam: 9 }, yr: 'They found a job in a week, and a better coffee shop than yours in a day.', n: { fam: -9 }, nr: 'It was the wrong question, and you asked it in an airport.' },
    { t: 'Ring every night', fx: { fam: 3, form: -1 }, r: 'Some nights it was just the two of you watching the same programme in two cities.' },
  ] },
{ id: 'ring', ph: 'pro', cat: 'Home', if: () => since('partner') >= 1 && !fl().engaged, w: 14, t: 'The ring',
  x: 'It’s been in your locker since April. The whole defence knows. The equipment manager has asked for news.',
  o: [
    { t: 'Ask at home, on a Tuesday', fx: { fam: 14, flag: { engaged: 1 }, due: ['wedding', 1] }, r: '{pn} said yes before you’d got down on one knee. You were glad. It’s a bad knee.' },
    { t: 'Ask on the big screen', p: .55, y: { fam: 10, fame: 1.2, flag: { engaged: 1 }, due: ['wedding', 1] }, yr: 'Seventy thousand people said yes. {pn} said, “We’ll talk about the screen later,” and then yes.', n: { fam: -8, fame: 1.3 }, nr: 'The camera found the wrong row. A dentist called Graham said yes.' },
    { t: 'Wait for a better moment', fx: { fam: -5 }, r: 'There was a better moment. It was in June. You were at minicamp.' },
  ] },
{ id: 'wedding', ph: 'pro', held: 1, cat: 'Home', once: 1, if: () => !fl().married, t: 'The wedding',
  x: 'You’d like something small. Your mum has a list. Your line coach has a list. There’s a seating plan and it’s laid out like a depth chart.',
  o: [
    { t: 'Keep it small', fx: { fam: 6, room: -3, c: .02, flag: { married: 'yr' } }, r: 'Thirty people and a very good lunch. The left tackle has forgiven you, in writing.' },
    { t: 'Invite everyone', fx: { fam: 8, room: 8, c: .24, flag: { married: 'yr' } }, r: 'Four hundred and ten came. The offensive line did the lifting, which included {pn}’s gran, in her chair, up to the front.' },
    { t: 'Run off and do it on a Tuesday', fx: { fam: -4, form: 3, c: .001, flag: { married: 'yr' } }, r: 'You had two witnesses: a clerk, and a man renewing his fishing licence. It was perfect. Your mum heard about it from the man.' },
  ] },
{ id: 'baby', ph: 'pro', cat: 'Home', if: () => since('married') >= 1 && !fl().kids, w: 18, once: 1, t: 'The baby’s due on a Sunday',
  x: 'It’s an away Sunday, against a division rival, with a one o’clock kick-off.',
  o: [
    { t: 'Be there for the birth', fx: { miss: 1, fam: 16, coach: -2, kid: 1 }, r: '{nkid} arrived at kick-off. You missed one game. You’ve never found out who won.' },
    { t: 'Play, with a plane waiting', p: .5, fx: { c: .08, kid: 1 }, y: { fam: 9, coach: 3 }, yr: 'You landed, ran through a hospital in full kit, and met {nkid} with four minutes to spare.', n: { fam: -7 }, nr: 'You got as far as a field in Ohio. {nkid} was very good about it.' },
    { t: 'Play, and keep your phone on the bench', fx: { kid: 1, fam: -10, coach: 4 }, r: '{nkid} was born in the third quarter. You heard about it from the stadium announcer.' },
  ] },
{ id: 'baby2', ph: 'pro', cat: 'Home', if: () => fl().kids === 1 && G.yr - fl().kid1 >= 2, w: 10, once: 1, t: 'Another one',
  x: 'It’s due in week nine. You’ve been told the second one’s easier. The man who told you doesn’t have any.',
  o: [
    { t: 'Take the week off', fx: { miss: 1, fam: 12, kid: 1 }, r: '{nkid} has your ears and {pn}’s opinion of football.' },
    { t: 'Get your mum in', fx: { fam: 6, kid: 1, c: .004 }, r: 'She came for a fortnight. That was in October. {nkid} thinks she lives here, and so does the postman.' },
    { t: 'Swap nights with {pn}', fx: { fam: 10, kid: 1, form: -2 }, r: '{nkid} sleeps for ninety minutes at a time. You fell asleep in a team photo. You can see it in the team photo.' },
  ] },
{ id: 'word', ph: 'pro', cat: 'Home', if: () => fl().kids && G.yr - fl().kid1 >= 1 && G.yr - fl().kid1 <= 3, w: 18, once: 1, t: 'The first word',
  x: 'It was “hut”. {pn} is looking at you as if you planned it.',
  o: [
    { t: 'Swear you didn’t', fx: { fam: 2 }, r: 'You did. You’ve got a chart.' },
    { t: 'Work on a second word', p: .5, y: { fam: 7 }, yr: 'It was “{pn}”. You’ve been allowed back in the kitchen.', n: { fam: 2, fame: 1.08 }, nr: 'It was “blitz”.' },
    { t: 'Tell absolutely everyone', fx: { fame: 1.15, room: 4 }, r: 'It’s on a T-shirt. The baby gets four per cent.' },
  ] },
{ id: 'soccer', ph: 'pro', cat: 'Home', if: () => fl().kids && G.yr - fl().kid1 >= 4, w: 20, once: 1, t: 'The eldest has picked a sport',
  x: 'It isn’t yours. It’s soccer. There was a speech, and the speech had points.',
  o: [
    { t: 'Learn the rules and go to everything', fx: { fam: 10, mil: -1 }, r: 'You still don’t understand offside. You’ve been drawn a diagram, in crayon, with some impatience.' },
    { t: 'Coach the team', fx: { fam: 6, fame: 1.05, form: -1 }, r: 'You lost 9–0. You gave a stirring talk about field position to eleven people eating oranges.' },
    { t: 'Leave a football lying about', fx: { fam: -2 }, r: 'It got kicked. Very well, actually. A man from an academy would like a word.' },
  ] },
{ id: 'dog', ph: 'pro', cat: 'Home', if: () => !fl().dog, w: 4, t: 'A dog at the shelter',
  x: 'He’s eight, he’s got three legs, and the card on his cage says “not keen on balls”.',
  o: [
    { t: 'Take him home', fx: { fam: 6, form: 1.5, c: .003, flag: { dog: 1 }, due: ['dogplay', 1] }, r: 'He’s called {dog}. He came with the name. He’s asleep on your playbook.' },
    { t: 'Pay the shelter’s bills for a year', fx: { c: .04, fame: 1.12, fam: 2 }, r: 'They send you a photo of every animal. There are 140. You’ve replied to most of them.' },
    { t: 'Walk on', fx: { form: -1 }, r: 'You’ve thought about him every day since. So has everyone you’ve told.' },
  ] },
{ id: 'dogplay', ph: 'pro', held: 1, cat: 'Home', once: 1, if: () => fl().dog, t: '{dog} has eaten the playbook',
  x: 'Not all of it. Pages 40 to 112.',
  o: [
    { t: 'Tell the coach the truth', p: .5, y: { coach: 7 }, yr: 'He laughed, then he asked for proof. {dog} has a visitor’s pass now.', n: { coach: -5 }, nr: 'He’s heard that one before. He heard it in 1997, from a man with no dog.' },
    { t: 'Ask for a spare', fx: { coach: -2 }, r: 'There’s a form. There’s a fine. {dog} has eaten the form.' },
    { t: 'Learn the rest by heart', fx: { mind: 3 }, r: 'You know it better than anyone, apart from the screen game, which the dog knows.' },
  ] },
{ id: 'gutters', ph: 'pro', cat: 'Home', if: () => G.bank > .9, w: 7, once: 1, t: 'You’d like to buy your mum a house',
  x: 'She doesn’t want a house. She likes her house. She’d like the gutters done.',
  o: [
    { t: 'Do the gutters', fx: { c: .0004, fam: 10 }, r: 'You did them yourself. It took a weekend. She’s told the street.' },
    { t: 'Buy the house anyway', fx: { c: .65, fam: 3 }, r: 'It’s got five bathrooms. She uses one and keeps Christmas decorations in the others.' },
    { t: 'Buy the house next door for you', fx: { c: .42, fam: 12, form: -1 }, r: 'She doesn’t knock. Your washing’s folded before you’ve finished wearing it.' },
  ] },
{ id: 'brother', ph: 'pro', cat: 'Home', if: () => G.proY > 0, t: 'Your brother’s your manager now',
  x: 'Nobody asked him. He’s got business cards, a headset, and a logo of your face with wings.',
  o: [
    { t: 'Give him a proper job', p: .45, y: { fam: 8, c: -.12 }, yr: 'He’s very good at it. He got you $120,000 for opening a car wash.', n: { fam: 5, c: .09 }, nr: 'He’s booked you on a cruise. You’re the entertainment.' },
    { t: 'Let him down gently', fx: { fam: -3 }, r: 'He took it well. He’s kept the headset.' },
    { t: 'Get your agent to tell him', fx: { fam: -7, form: 1 }, r: 'They’re not speaking. They both copy you in.' },
  ] },
{ id: 'tickets', ph: 'pro', cat: 'Home', w: 5, t: 'Forty-one people want tickets',
  x: 'You get two. The list includes your dentist, your dentist’s son, and a man called Rick who says you’ll remember him.',
  o: [
    { t: 'Buy all forty-one', fx: { c: .014, fam: 8 }, r: 'They had a lovely time. Rick was there. You don’t remember him.' },
    { t: 'Hold a raffle', fx: { fam: 3, form: 1 }, r: 'Rick won.' },
    { t: 'Turn your phone off until February', fx: { form: 2.5, fam: -5 }, r: 'Bliss. You missed two birthdays and a wedding. The wedding was Rick’s.' },
  ] },

/* ------------------------------ PRO: MONEY ------------------------------ */
{ id: 'mattress2', ph: 'pro', held: 1, cat: 'Money', once: 1, t: 'The mattress people are back',
  x: 'They never stopped running the advert. You look about twelve in it. They’d like to do another, now that you’re properly tired.',
  o: [
    { t: 'Do it for old times’ sake', fx: { c: -.08, fame: 1.12, form: 1 }, r: 'You fell asleep between takes. That’s the bit they’ve used.' },
    { t: 'Ask for proper money', p: .6, y: { c: -.4, fame: 1.1 }, yr: '$400,000, and a mattress so good that you’ve been late twice.', n: {}, nr: 'They’ve gone back to the punter. He’s aged beautifully.' },
    { t: 'Buy the shop', fx: { c: .38, fam: 3, flag: { shop: 1 } }, r: 'You own a mattress shop. The staff discount’s wasted on you.' },
  ] },
{ id: 'truck', ph: 'pro', cat: 'Money', if: () => G.proY < 5, t: 'The free truck',
  x: 'A dealership will give you a truck for nothing. The catch is your face, four feet high, on both doors.',
  o: [
    { t: 'Take the truck', fx: { c: -.07, fame: 1.12, room: 3 }, r: 'You can’t park without a queue forming. Your team-mates salute it.' },
    { t: 'Take it, but only drive at night', fx: { c: -.07, form: 1 }, r: 'It’s on the bonnet as well. It glows.' },
    { t: 'Keep your old car', fx: { fam: 3, coach: 3 }, r: 'It did 190,000 miles and then stopped, on the way to practice, in the rain. The truck went past.' },
  ] },
{ id: 'soup', ph: 'pro', cat: 'Money', if: () => G.bank > .25 && !fl().soup, w: 6, once: 1, t: 'Your cousin has an idea',
  x: 'It’s a food truck that only does soup. He has a name, Broth Brothers, and a man lined up to drive it. The man can’t drive.',
  o: [
    { t: 'Put in $60,000', fx: { c: .06, fam: 4, flag: { soup: 1 }, due: ['soup2', 2] }, r: 'There was a launch party. It was August, it was very hot, and it was soup.' },
    { t: 'Put in $5,000 and a lot of warmth', fx: { c: .005, fam: 5 }, r: 'He understood. He’s named the small size after you.' },
    { t: 'Say no', fx: { fam: -4 }, r: 'He nodded for slightly too long.' },
  ] },
{ id: 'soup2', ph: 'pro', held: 1, cat: 'Money', once: 1, t: 'News from the soup truck',
  x: 'There are four trucks now, somehow. Your cousin wants to go national and he needs another $250,000 to do it.',
  o: [
    { t: 'Go national', p: .42, fx: { c: .25 }, y: { c: -2.4, fam: 6, flag: { soupwin: 1 } }, yr: 'A supermarket has bought it for a frankly silly amount. Your share’s $2.4m.', n: { fam: 2 }, nr: 'It turns out that nobody in Arizona wants soup.' },
    { t: 'Sell your share now', fx: { c: -.3, fam: -2 }, r: '$300,000, for soup.' },
    { t: 'Keep it to four trucks', fx: { c: -.06, fam: 6 }, r: 'It’s a nice little business. The man’s passed his test.' },
  ] },
{ id: 'adviser', ph: 'pro', cat: 'Money', if: () => G.bank > .6 && !G.fund, w: 9, once: 1, t: 'The man with two phones',
  x: 'He’s a wealth adviser. He recommends a llama ranch, for tax. The other option’s an index fund, which he says through his teeth.',
  o: [
    { t: 'The index fund', fx: { invest: .4 }, r: 'You now own a very small piece of everything. It’s extremely boring. That’s the point of it.' },
    { t: 'The llamas', p: .22, fx: { c: .3, flag: { llamas: 1 } }, y: { c: -1.1 }, yr: 'There was a llama boom. Nobody saw it coming, including him.', n: { fam: 4 }, nr: 'They aren’t worth anything, but they come when you call.' },
    { t: 'Keep it in the bank', fx: {}, r: 'It’s safe. It also buys slightly less every year, as your economics teacher tried to tell you.' },
  ] },
{ id: 'crash', ph: 'pro', cat: 'Money', if: () => G.fund > .3, w: 7, once: 1, t: 'The market’s down 22 per cent',
  x: 'Your boring fund is less boring today. The man with two phones has rung you on both of them.',
  o: [
    { t: 'Do nothing', fx: { flag: { calm: 1 } }, r: 'It came back. It took fourteen months. You did nothing the entire time, and you did it very well.' },
    { t: 'Sell the lot', fx: { fundx: .78, fund: 1 }, r: 'It went back up on the Thursday.' },
    { t: 'Buy more', fx: { invest: .3, fundx: 1.12 }, r: 'You bought it while everyone was shouting. You’ve been told that’s the whole trick.' },
  ] },
{ id: 'taxes', ph: 'pro', cat: 'Money', if: () => G.proY > 0 && G.bank > .3, t: 'Nine states have written to you',
  x: 'You played in nine states last year. Each of them would like some of your money for the afternoon you spent there.',
  o: [
    { t: 'Get an accountant', fx: { c: -.04 }, r: 'She charged you $30,000 and found $70,000. She’s also stopped you buying a boat.' },
    { t: 'Do it yourself', p: .3, y: { mind: 2, form: 2 }, yr: 'It balanced, to the dollar. You’ve never felt so alive.', n: { c: .09 }, nr: 'You’ve been fined by Oregon. You didn’t play in Oregon.' },
    { t: 'Put the letters in a drawer', fx: { c: .11 }, r: 'There are more letters. They’ve started using red.' },
  ] },
{ id: 'helmets', ph: 'pro', cat: 'Money', if: () => G.fame > 60000, t: 'Two thousand helmets',
  x: 'You’re paid by the signature. There’s a hotel conference room, a box of pens, and a man whose job is to say “next”.',
  o: [
    { t: 'Sign them all', fx: { c: -.12, mil: 1, form: -1 }, r: 'By the end you were writing “kind regards”.' },
    { t: 'Do five hundred properly', fx: { c: -.03, fame: 1.05, fam: 1 }, r: 'You put a little note on each one. The first is already on sale for double.' },
    { t: 'Give it a miss', fx: { mil: -2 }, r: 'The man said “next” to an empty chair for a while. He seemed to enjoy it.' },
  ] },
{ id: 'sponsor', ph: 'pro', cat: 'Money', if: () => G.fame > 250000, w: 7, t: 'Three companies want you',
  x: 'There’s a sports drink that tastes of batteries, a firm of plumbers, and a foot powder.',
  o: [
    { t: 'The sports drink', fx: { c: -.6, fame: 1.15, form: -1 }, r: 'You have to be seen drinking it. You’ve developed a technique.' },
    { t: 'The plumbers', fx: { c: -.14, fam: 6 }, r: 'They’re eleven brothers. They’ve fixed your sink twice and they come to every home game.' },
    { t: 'The foot powder', fx: { c: -.34, room: -2 }, r: 'There’s a poster in every pharmacy in the state. It’s mainly your feet.' },
  ] },
{ id: 'bowling', ph: 'pro', cat: 'Money', if: () => G.bank > 6 && !fl().house, w: 6, once: 1, t: 'The house',
  x: 'It has nine bedrooms, a lake and a bowling alley. You don’t bowl. The agent says nobody does, at first.',
  o: [
    { t: 'Buy it', fx: { c: 4.2, fame: 1.05, room: 6, flag: { house: 1 } }, r: 'The whole team comes round on Mondays. You’re averaging 94.' },
    { t: 'Buy somewhere with two bedrooms', fx: { c: .7, fam: 5 }, r: 'You can hear next door’s piano. He’s learning. He’s been learning since you moved in.' },
    { t: 'Keep renting', fx: { form: 1.5 }, r: 'Your landlord’s offered to fix the heating in exchange for a signed ball. It’s been three signed balls.' },
  ] },

/* ------------------------------ PRO: PUBLIC LIFE ------------------------------ */
{ id: 'careers', ph: 'pro', cat: 'Public life', w: 5, t: 'Careers day',
  x: 'Your old school would like you to talk about resilience. You’re on between a dentist and a man who does drains.',
  o: [
    { t: 'Talk about resilience', fx: { fam: 5, fame: 1.03 }, r: 'Thirty polite faces. One asked how much you earn. One asked if you knew the drains man.' },
    { t: 'Tell them about the money', fx: { fame: 1.1, fam: -1 }, r: 'They’ve never been so quiet. The head of careers has written to thank you, carefully.' },
    { t: 'Help the man with the drains', fx: { fam: 7, fame: 1.06 }, r: 'You held the torch. It’s the best careers day they’ve ever had. Nine of them want to do drains.' },
  ] },
{ id: 'cabinet', ph: 'pro', cat: 'Public life', if: () => started() && G.proY > 0 && !fl().nick, w: 6, once: 1, t: 'You’ve got a nickname',
  x: 'A commentator’s started calling you “The Filing Cabinet”. He says it’s the way you put things away.',
  o: [
    { t: 'Embrace it', fx: { fame: 1.25, c: -.05, flag: { nick: 1 } }, r: 'There’s a T-shirt. There’s a small, working filing cabinet. It’s sold out.' },
    { t: 'Suggest “Lightning”', fx: { room: 3, fame: 1.05, flag: { nick: 1 } }, r: 'You’re still The Filing Cabinet. Your team-mates also call you Lightning, in a particular voice.' },
    { t: 'Ignore it', fx: { form: 1, flag: { nick: 1 } }, r: 'It’s stuck. Your mum calls you Filing.' },
  ] },
{ id: 'fantasy', ph: 'pro', cat: 'Public life', if: () => G.proY > 0, w: 5, t: 'A man at the petrol station',
  x: 'He’s upset with you. You cost him his fantasy league. It’s twenty dollars to enter and he came fourth.',
  o: [
    { t: 'Apologise', fx: { fame: 1.03, fam: 1 }, r: 'He said it was all right, in the end. He’d like you to do more in the second half.' },
    { t: 'Give him twenty dollars', fx: { c: .00005, fame: 1.15 }, r: 'He’s framed it. He’s told everyone. There’s a queue at the petrol station.' },
    { t: 'Say you’d wanted to do well too', fx: { form: 1.5 }, r: 'He thought about that for some time. “Then why didn’t you?” he said.' },
  ] },
{ id: 'mural', ph: 'pro', cat: 'Public life', if: () => G.fame > 120000, t: 'There’s a mural',
  x: 'It’s forty feet tall, on the side of a carpet warehouse. It’s you, or possibly a horse.',
  o: [
    { t: 'Pose in front of it', fx: { fame: 1.15, room: 5 }, r: 'Four million people have seen the photo. The horse theory’s winning.' },
    { t: 'Pay for a better artist', fx: { c: .02, fame: .98 }, r: 'The new one’s very accurate. Everybody preferred the horse.' },
    { t: 'Find the artist and thank her', fx: { fam: 6, form: 1 }, r: 'She’s sixteen. She did it from memory, in a weekend, up a ladder. She cried, and then so did you.' },
  ] },
{ id: 'game71', ph: 'pro', cat: 'Public life', if: () => !isK(), t: 'The video game’s out',
  x: 'Your speed is 71. The kicker’s speed is 74.',
  o: [
    { t: 'Race the kicker', p: .6, y: { fame: 1.12, room: 5 }, yr: 'You won, in front of the whole team and nine cameras. They’ve put you up to 72.', n: { fame: 1.2, room: 4, form: -1 }, nr: 'He’s quick. He’s really very quick.' },
    { t: 'Complain in public', fx: { fame: 1.1, room: -4 }, r: 'They’ve sent you a free copy with your speed changed to 70.' },
    { t: 'Play as yourself all summer', fx: { form: 1, mind: 1 }, r: 'You’ve been to nine title games. You’ve started doing interviews afterwards, in the kitchen.' },
  ] },
{ id: 'game3', ph: 'pro', cat: 'Public life', if: isK, w: 5, t: 'The video game’s out',
  x: 'Your tackling is 3. It goes down to zero, so it could be worse.',
  o: [
    { t: 'Challenge a linebacker', p: .3, y: { fame: 1.3, room: 9, at: { tkl: 8 } }, yr: 'You brought him down. He says he slipped. You’ve had the photo printed on a cushion.', n: { fame: 1.12, room: 7, mil: 2 }, nr: 'He went round you. Then, because he’s nice, he came back and fell over.' },
    { t: 'Ask who’s on zero', fx: { room: 4, fame: 1.05 }, r: 'Nobody. You’re the lowest. They were saving zero in case you got injured.' },
    { t: 'Work on your tackling', fx: { at: { tkl: 6 }, coach: -1 }, r: 'You spent a month on it. The coach has asked you, politely, never to use it.' },
  ] },
{ id: 'beatable', ph: 'pro', cat: 'Public life', if: () => G.proY > 0, t: 'You said they were beatable',
  x: 'You were being polite. The other lot have printed it out, laminated it, and put it up in their showers.',
  o: [
    { t: 'Apologise', fx: { coach: 4, fame: .99 }, r: 'They’ve laminated the apology.' },
    { t: 'Say it again, louder', p: .5, y: { fame: 1.2, form: 2 }, yr: 'You beat them twice. They left the sign on your team bus, as a gift.', n: { form: -2, coach: -4 }, nr: 'They beat you by 27. The sign has its own account now.' },
    { t: 'Send them a frame for it', fx: { fame: 1.12, room: 6 }, r: 'It’s hung properly now. There’s a grudging respect there, some of it for the frame.' },
  ] },
{ id: 'bear', ph: 'pro', cat: 'Public life', if: () => G.fame > 400000, w: 5, once: 1, t: 'Your children’s book',
  x: 'It’s called The Kid Who Went Long. You’ve been sent a copy to read before people start asking you about it.',
  o: [
    { t: 'Rewrite it yourself', fx: { c: -.05, mind: 1, form: -1, fame: 1.06 }, r: 'It took all summer. It’s now mostly about a dog.' },
    { t: 'Put your name on it as it is', fx: { c: -.16 }, r: 'A six-year-old asked you why the bear gives up. You didn’t know there was a bear.' },
    { t: 'Read it in every library in the state', fx: { fame: 1.12, fam: 4, mil: 1 }, r: 'Sixty-one libraries. You do the bear’s voice without thinking now.' },
  ] },
{ id: 'deli', ph: 'pro', cat: 'Public life', if: started, t: 'They’ve named a sandwich after you',
  x: 'It’s at the deli by the stadium. It’s mostly coleslaw.',
  o: [
    { t: 'Eat it in public', fx: { fame: 1.1, form: -.5 }, r: 'You finished it. People applauded. You had to sit in the car for a while.' },
    { t: 'Ask for changes', fx: { fame: 1.03 }, r: 'They’ve added an egg.' },
    { t: 'Order the {qb}’s sandwich', fx: { room: 5 }, r: 'It’s so much better. Of course it’s better. It’s got brisket.' },
  ] },
{ id: 'crew', ph: 'pro', cat: 'Public life', if: () => G.fame > 500000, w: 5, once: 1, t: 'A film crew wants to follow you',
  x: 'All season, everywhere, including breakfast. They say you’ll forget they’re there. There are eleven of them.',
  o: [
    { t: 'Let them in', fx: { c: -.4, fame: 1.35, form: -2, coach: -4 }, r: 'Episode three is mostly you looking for your keys.' },
    { t: 'Send them to the punter', fx: { room: 6 }, r: 'It’s won an award. He’s moved to Los Angeles.' },
    { t: 'Say no', fx: { coach: 6 }, r: 'Your coach shook your hand. He’d been dreading the make-up.' },
  ] },

/* ------------------------------ PRO: BODY AND TRAINING ------------------------------ */
{ id: 'sleep', ph: 'pro', cat: 'Body', t: 'The sleep coach',
  x: 'The team’s hired a man to improve your sleep. He’d like to start by watching you do it.',
  o: [
    { t: 'Let him', fx: { mil: -4, form: 1 }, r: 'Ten hours a night for a month. He left a small card on the pillow that said “well done”.' },
    { t: 'Do the breathing on your own', fx: { mil: -2, mind: 1 }, r: 'In for four, hold for seven. You’ve been so calm that you’ve missed two meetings.' },
    { t: 'Politely decline', fx: { coach: -2, form: 1 }, r: 'He nodded and wrote down “tense”.' },
  ] },
{ id: 'scan', ph: 'pro', cat: 'Body', if: () => G.mil >= 42, w: 10, t: 'The scan',
  x: 'The doctor turns the screen round. She points at one knee, then the other, then asks what you’d like to be able to do at fifty.',
  o: [
    { t: 'Take the whole summer off', fx: { mil: -13, coach: -4, fam: 6 }, r: 'You did some gardening. You were good at it. Something in your back stopped clicking.' },
    { t: 'Carry on as you were', fx: { mil: 2, coach: 3 }, r: 'She gave you the scan to keep. It’s on the fridge, behind the takeaway menu.' },
    { t: 'See the best knee person in the world', fx: { c: .15, mil: -9 }, r: 'She’s in Switzerland. She said “hm” for an hour, and then she helped.' },
  ] },
{ id: 'chef', ph: 'pro', cat: 'Body', t: 'The new team chef',
  x: 'He used to cook on submarines. Everything comes on a tray and tastes of patience.',
  o: [
    { t: 'Eat what you’re given', fx: { phys: 2, form: -1 }, r: 'You’ve never been fitter. You’ve never thought so much about toast.' },
    { t: 'Bring in your own lunch', fx: { form: 1.5, room: -2 }, r: 'You sit by the window with a sandwich. People watch it go by like a train.' },
    { t: 'Teach him your gran’s recipe', fx: { room: 8, fam: 4 }, r: 'It’s on the rota. Thursdays. People come in for it on their day off.' },
  ] },
{ id: 'yoga', ph: 'pro', cat: 'Body', if: () => !isK(), t: 'The kickers do yoga',
  x: 'They’ve asked you to join them. It’s at dawn, in silence, and they’re all unnervingly bendy.',
  o: [
    { t: 'Join them', fx: { mil: -5, room: 3 }, r: 'You can touch your toes. Only four people on this team can, and three of them kick.' },
    { t: 'Go once', fx: { mil: -1 }, r: 'You fell asleep in the second position and they left you there, out of respect.' },
    { t: 'Lift something heavy instead', fx: { phys: 3, mil: 3 }, r: 'You’re stronger. You can’t put your own socks on, but you’re stronger.' },
  ] },
{ id: 'finger', ph: 'pro', cat: 'Body', if: () => G.proY > 1 && !isK(), t: 'Your finger points the wrong way',
  x: 'It’s been like that since October. It points at the exit.',
  o: [
    { t: 'Have it fixed', fx: { c: .008, mil: -3 }, r: 'It’s straight. You miss it. It was good for directions.' },
    { t: 'Leave it', fx: { fame: 1.08, form: 1 }, r: 'A photo of it’s gone round the world. A glove company has rung.' },
    { t: 'Tape it to the next one', fx: { mil: 1, coach: 3 }, r: 'That’s two that point at the exit.' },
  ] },
{ id: 'barn', ph: 'pro', cat: 'Training', if: () => G.bank > .1, w: 5, t: 'The man in the desert',
  x: 'He trains eight players a year, in a barn, with tyres. He hasn’t got a phone. You heard about him from a man at a petrol station.',
  o: [
    { t: 'Go for six weeks', fx: { phys: 4, c: .06, fam: -4, mil: 2 }, r: 'You pulled a lorry. You pulled it back. In the last week he nodded, once, possibly at a bird.' },
    { t: 'Go for a weekend', fx: { phys: 1, c: .01 }, r: 'You pushed a tyre up a hill and signed it.' },
    { t: 'Train at home, with your mum on the stopwatch', fx: { fam: 5, skill: 1 }, r: 'The times are very good. The times are kinder than they should be.' },
  ] },
{ id: 'reel', ph: 'pro', cat: 'Training', if: () => G.proY > 0, w: 4, t: 'All your worst moments',
  x: 'The coaches have put together every mistake you made last year. It’s 41 minutes long. There’s music.',
  o: [
    { t: 'Watch it alone, twice', fx: { mind: 3, form: -1 }, r: 'If anyone asks, you cried at the music.' },
    { t: 'Watch it with everyone', fx: { room: 7, mind: 1 }, r: 'They brought popcorn. By the end you’d all agreed that it was mostly the music’s fault.' },
    { t: 'Ask to see the good bits', fx: { form: 2.5, coach: -2 }, r: 'It’s four minutes long. It doesn’t have music.' },
  ] },
{ id: 'oldpro', ph: 'pro', cat: 'Training', if: () => G.proY < 6, w: 5, t: 'An old pro rings',
  x: 'He played your position for eleven years, he can’t turn his head to the left, and he’d like to help.',
  o: [
    { t: 'Do everything he says', fx: { skill: 4, mil: 1 }, r: 'He showed you one thing with your feet. It took ten minutes. It’ll last you ten years.' },
    { t: 'Take him to lunch', fx: { mind: 3, c: .0002 }, r: 'He told you who to trust, which was nobody, and what to order, which was the fish.' },
    { t: 'Say you’re all right for help', fx: { form: 1 }, r: '“So was I,” he said, and turned his whole body round to look at you.' },
  ] },

/* ------------------------------ PRO: YOUR POSITION ------------------------------ */
{ id: 'voice', ph: 'pro', cat: 'Training', if: () => G.p.pos === 'QB', w: 8, t: 'Your snap count',
  x: 'The centre says your voice “lacks authority”. He’s suggested a drama teacher.',
  o: [
    { t: 'See the drama teacher', fx: { at: { poise: 4 }, c: .002 }, r: 'They can hear you in the car park. You’ve also been offered a small part in a musical.' },
    { t: 'Just shout louder', fx: { at: { poise: 1 }, coach: 2, form: -1 }, r: 'You lost your voice in week one and called the second half by pointing.' },
    { t: 'Whisper', p: .45, y: { at: { poise: 4 }, room: 5 }, yr: 'Everyone leans in. The defence leans in too. It’s surprisingly effective.', n: { form: -2 }, nr: 'Nobody heard you. Eleven people moved at eleven different times.' },
  ] },
{ id: 'jetski', ph: 'pro', cat: 'Locker room', if: () => G.p.pos === 'QB' && started() && G.proY > 0, w: 8, t: 'What do you buy an offensive line?',
  x: 'There are five of them. They’ve kept you upright since September. One has hinted at jet-skis.',
  o: [
    { t: 'Jet-skis', fx: { c: .09, room: 10 }, r: 'Five enormous men on a lake. The photo’s in your hall. It’s the first thing people see.' },
    { t: 'Watches', fx: { c: .06, room: 5 }, r: 'They don’t fit. They’re wearing one each, on the thumb.' },
    { t: 'A letter each, by hand', p: .55, y: { room: 13 }, yr: 'The centre’s had his laminated. He read it out at Thanksgiving.', n: { room: -6 }, nr: 'They read them. They looked inside the envelopes. They asked about the jet-skis.' },
  ] },
{ id: 'bulb', ph: 'pro', cat: 'Public life', if: () => G.p.pos === 'RB', w: 8, once: 1, t: 'Like light bulbs',
  x: 'The general manager’s said, in an interview, that running backs are “like light bulbs”.',
  o: [
    { t: 'Frame the quote', fx: { form: 3 }, r: 'It’s above your bed. You read it before every game.' },
    { t: 'Ask him what he meant', fx: { coach: -3, mind: 2 }, r: 'He said it was a compliment, about light.' },
    { t: 'Learn to catch', fx: { at: { hnd: 5 }, mil: 1 }, r: 'Two hundred a day off the machine. You’re a light bulb with options now.' },
  ] },
{ id: 'rookieback', ph: 'pro', cat: 'Body', if: () => G.p.pos === 'RB' && G.proY > 0, w: 7, t: 'Four hundred touches',
  x: 'The coach wants to “feed you the ball”. He’s doing the mime. He’s been doing the mime for a while.',
  o: [
    { t: 'Eat', fx: { form: 2, mil: 8, coach: 5 }, r: 'You carried it until your arms had grooves in them. You’ve started referring to stairs by name.' },
    { t: 'Ask for a partner', fx: { mil: -5, room: 4, coach: -2 }, r: 'They found you one. He’s called Dwight, he’s 240 pounds, and he likes the bits you don’t.' },
    { t: 'Do the mime back', fx: { room: 5, mil: 2 }, r: 'It’s the team’s celebration now. Nobody remembers what it means.' },
  ] },
{ id: 'gloves', ph: 'pro', cat: 'Training', if: () => G.p.pos === 'WR', w: 8, t: 'The new gloves',
  x: 'They’re so sticky that you opened a door on Tuesday and it came with you.',
  o: [
    { t: 'Wear them', p: .65, y: { at: { hnd: 4 } }, yr: 'You caught everything, including a pigeon, which was released unharmed.', n: { c: .02, coach: -2 }, nr: 'They’ve been banned. You’ve been fined by the league, and by the people with the door.' },
    { t: 'Go bare-handed all summer', fx: { at: { hnd: 3 }, mil: 1 }, r: 'Your fingers look like roots. Nothing gets past them.' },
    { t: 'Lend them to the quarterback', fx: { room: 6 }, r: 'He couldn’t let go of the ball for a whole practice. It was everyone’s favourite practice.' },
  ] },
{ id: 'routes', ph: 'pro', cat: 'Training', if: () => G.p.pos === 'WR' && G.proY > 0, w: 7, t: 'Dance lessons',
  x: 'The receivers’ coach says your hips are “a rumour”. He’s booked you in for ballroom.',
  o: [
    { t: 'Take it seriously', fx: { at: { rte: 4, rel: 2 }, fam: 1 }, r: 'You and a retired nurse called Dolores came third in the regionals. No cornerback has touched you since.' },
    { t: 'Do the minimum', fx: { at: { rte: 1 } }, r: 'You can do one side of a waltz.' },
    { t: 'Bring the whole group', fx: { room: 8, at: { rte: 1 } }, r: 'Six receivers in a church hall on a Wednesday. Two of them are still going.' },
  ] },
{ id: 'move', ph: 'pro', cat: 'Training', if: () => G.p.pos === 'EDGE' && G.proY > 0, w: 8, t: 'You need a second move',
  x: 'You’ve only got the one. Every tackle in the league has seen it, and one of them has written a blog.',
  o: [
    { t: 'Learn a spin', p: .6, y: { at: { tec: 5 } }, yr: 'It’s beautiful. A tackle in Denver clapped.', n: { mil: 4, room: 2 }, nr: 'You spun into your own linebacker. You’re both fine. He’s cross.' },
    { t: 'Get stronger and keep the old one', fx: { at: { pow: 4 }, mil: 2 }, r: 'They know exactly what’s coming. It’s coming anyway.' },
    { t: 'Read the blog', fx: { at: { tec: 2, mot: 2 } }, r: 'It’s very good. You’ve subscribed.' },
  ] },
{ id: 'quiet3', ph: 'pro', cat: 'Training', if: () => G.p.pos === 'EDGE', w: 6, t: 'The sled',
  x: 'There’s a new blocking sled. It weighs 900 pounds and it’s got a face drawn on it. Nobody will say who drew the face.',
  o: [
    { t: 'Hit it until it moves', fx: { at: { pow: 3, bst: 1 }, mil: 2 }, r: 'It moved. It’s in a different postcode. The face looks worried now.' },
    { t: 'Work on your hands', fx: { at: { tec: 3 } }, r: 'Four hundred reps a day. You accidentally disarmed a man at a buffet.' },
    { t: 'Ask who drew it', fx: { room: 5, mind: 1 }, r: 'It was the head coach. It’s his brother-in-law.' },
  ] },
{ id: 'backpedal', ph: 'pro', cat: 'Training', if: () => G.p.pos === 'CB', w: 8, t: 'Backwards',
  x: 'You spend your working life running backwards. A sprint coach says you do it “like someone leaving a party”.',
  o: [
    { t: 'Learn it again from scratch', fx: { at: { cov: 4 }, mil: 1 }, r: 'You did the whole of a beach, backwards, for a month. You got a very good look at where you’d been.' },
    { t: 'Work on your hands at the line', fx: { at: { prs: 5 } }, r: 'If he never gets going, you never have to turn round.' },
    { t: 'Learn to read hips', fx: { at: { ins: 4 } }, r: 'You can tell where anyone’s going now. It’s ruined supermarkets.' },
  ] },
{ id: 'holder', ph: 'pro', cat: 'Locker room', if: () => isK() && G.proY > 0, w: 9, t: 'The holder’s left',
  x: 'You’d worked together for years. He knew how you liked the laces. The new one’s a backup quarterback and he has other plans.',
  o: [
    { t: 'Take him out for dinner', fx: { c: .0003, room: 4, at: { nrv: 2 } }, r: 'He asked what the thing with the laces was. It was a long dinner, but a good one.' },
    { t: 'Make him do 200 holds a day', fx: { at: { acc: 4 }, mil: 1 }, r: 'He’s perfect. He’s also resigned twice.' },
    { t: 'Write to the old holder', fx: { at: { nrv: 1 }, form: -1 }, r: 'He wrote back. He’s very happy. It was a hard letter to read.' },
  ] },
{ id: 'door', ph: 'pro', cat: 'Training', if: isK, w: 9, t: 'The posts have moved',
  x: 'The coach has narrowed the practice posts. They’re about as wide as a door. He’s standing behind them, eating a sandwich.',
  o: [
    { t: 'Kick through the door', fx: { at: { acc: 4 }, mil: 1 }, r: 'By August you could. The real ones look like the side of a barn.' },
    { t: 'Go for distance instead', fx: { at: { leg: 4 }, mil: 2 }, r: 'You hit one from 71. It landed near a dog. The dog’s fine. The dog was impressed.' },
    { t: 'Aim for the sandwich', p: .3, y: { room: 9, at: { acc: 3 } }, yr: 'You got it. Ham and cheese. Nobody spoke for a while, and then everyone did.', n: { coach: -4 }, nr: 'You got the coach.' },
  ] },
{ id: 'iceman', ph: 'pro', cat: 'Training', if: isK, w: 8, t: 'The sports psychologist',
  x: 'He says every kick’s the same kick. He says it a lot. He’s wearing a fleece.',
  o: [
    { t: 'Believe him', fx: { at: { nrv: 4 } }, r: 'Every kick’s the same kick. You’ve bought a fleece.' },
    { t: 'Ask about the ones that aren’t', fx: { at: { nrv: 2, wnd: 2 } }, r: 'He went quiet. “Well,” he said, “there’s the wind.”' },
    { t: 'Talk about something else entirely', fx: { form: 2, fam: 3 }, r: 'You talked about your dad for an hour. You haven’t missed since.' },
  ] },

/* ------------------------------ WEEK NINE ------------------------------ */
{ id: 'snow', ph: 'mid', cat: 'Game week', t: 'It’s minus fourteen',
  x: 'It’s eleven minutes to kick-off and you can’t see the other end. There may not be another end.',
  o: [
    { t: 'Short sleeves', p: .55, y: { form: 2, fame: 1.12 }, yr: 'You looked magnificent. You couldn’t feel the ball, or the win, until Tuesday.', n: { mil: 4 }, nr: 'You’ve got a cold, a chilblain and a very good photograph.' },
    { t: 'Everything you own', fx: { form: .5, room: 3 }, r: 'Four layers and a bin bag. You couldn’t lower your arms, and the referee gave a touchdown.' },
    { t: 'Stand by the heater', fx: { mil: -2, coach: -3 }, r: 'It’s a lovely heater. Some of your best minutes all year were next to that heater.' },
  ] },
{ id: 'meeting', ph: 'mid', cat: 'Locker room', if: () => G.S.w[G.team] <= 4, w: 9, t: 'Players only',
  x: 'Somebody’s called a players-only meeting. Nobody knows who. Everyone’s looking at you.',
  o: [
    { t: 'Say something', p: .55, y: { room: 11, form: 2 }, yr: 'It was short and it was true. Nobody’s stacked chairs that hard in years.', n: { room: -4 }, nr: 'You said, “Let’s circle back.” You don’t know where it came from.' },
    { t: 'Bring food', fx: { c: .0011, room: 8 }, r: 'Sixty burritos. Morale’s up, and so is the temperature.' },
    { t: 'Look at somebody else', fx: { room: 1, form: 1 }, r: 'It worked. The punter spoke for nine minutes. It’s the best speech any of you have ever heard.' },
  ] },
{ id: 'pylon', ph: 'mid', cat: 'Public life', if: () => !isK() && started(), t: 'The celebration',
  x: 'The league’s fined you $14,000. The letter describes the offence as “use of a pylon as a telephone”.',
  o: [
    { t: 'Pay it and stop', fx: { c: .014, coach: 5 }, r: 'Your next celebration was a handshake. The referee shook it.' },
    { t: 'Pay it and do it again', fx: { c: .042, fame: 1.25, room: 5, coach: -4 }, r: 'It was $28,000 this time. The pylon has an agent.' },
    { t: 'Appeal', p: .35, y: { fame: 1.15 }, yr: 'The panel watched it eleven times and agreed that it was quite good.', n: { c: .03 }, nr: 'They’ve added a fine for the tone of the appeal.' },
  ] },
{ id: 'london', ph: 'mid', cat: 'Game week', if: () => G.team !== 19, t: 'You’re playing in London',
  x: 'It’s half past two in the afternoon and half past nine in the morning. A man in the crowd is wearing four different teams’ shirts.',
  o: [
    { t: 'Sleep on the plane', fx: { form: 2 }, r: 'You played well. You were the only one awake.' },
    { t: 'See the city', fx: { fam: 4, fame: 1.05, form: -1 }, r: 'You walked nine miles and were told to mind the gap. You’ve thought about little else.' },
    { t: 'Ask for a cup of tea', fx: { room: 5 }, r: 'It came to the bench in the second quarter, with a saucer. You finished it before going back on. Standards.' },
  ] },
{ id: 'flight', ph: 'mid', cat: 'Game week', if: () => G.team === 19, w: 12, rep: 1, t: 'Another flight',
  x: 'Every away game’s an ocean away. You’ve seen every film on the plane, including the ones about dogs.',
  o: [
    { t: 'Learn to sleep sitting up', fx: { mil: -1, form: 1 }, r: 'You can do it anywhere now. You did it in a restaurant.' },
    { t: 'Start a card school', fx: { room: 7 }, r: 'It’s for matchsticks. The strong safety owes you nine thousand matchsticks.' },
    { t: 'Work', fx: { mind: 2, form: .5 }, r: 'You watch film from Heathrow to Greenland, and then you just watch Greenland.' },
  ] },
{ id: 'bonus', ph: 'mid', cat: 'Money', if: () => started() && G.con.type !== 'ps', w: 5, t: 'One short of a bonus',
  x: () => `You need one more ${{ QB: 'touchdown pass', RB: 'carry', WR: 'catch', EDGE: 'sack', CB: 'interception', K: 'field goal' }[G.p.pos]} for a $400,000 bonus. You’re winning by 24, and the coach is putting the reserves on.`,
  o: [
    { t: 'Ask for one more go', p: .55, y: { c: -.4, coach: -2 }, yr: 'He let you have it. You got it on the next play and gave the ball to his wife.', n: { coach: -5 }, nr: 'He put his arm round you and said no. It’s a very heavy arm.' },
    { t: 'Say nothing', fx: { coach: 5, room: 6 }, r: 'The captain found out in the car park. He’s told everyone. You’ve had eleven free dinners.' },
    { t: 'Mention it, quietly, to a team-mate', p: .65, y: { c: -.4, room: 3 }, yr: 'He told the huddle. The huddle took it personally. You got it with a minute to go.', n: { room: 2 }, nr: 'He told everyone, very loudly, including the other side.' },
  ] },
{ id: 'thursday', ph: 'mid', cat: 'Game week', t: 'Thursday night',
  x: 'You played on Sunday. You’re playing on Thursday. In between, there’s a day for travelling and a day for finding your knees.',
  o: [
    { t: 'Do everything the physio says', fx: { mil: -2, form: .5 }, r: 'You were in a bath of ice for so long that a penguin would have complained.' },
    { t: 'Get on with it', fx: { form: 2, mil: 4, coach: 3 }, r: 'You played on spite and bananas. It worked. It won’t work twice.' },
    { t: 'Ask for fewer snaps', fx: { mil: -4, coach: -4 }, r: 'He gave you twenty. He counted them out loud.' },
  ] },
{ id: 'turkey', ph: 'mid', cat: 'Home', t: 'The Thanksgiving game',
  x: 'You’re on at half past four. Nineteen relatives are watching, and they’ve arranged the turkey around half-time.',
  o: [
    { t: 'Wave at the camera', fx: { fam: 8, fame: 1.04 }, r: 'Your gran waved back. She’s sure you saw.' },
    { t: 'Play it like any other game', fx: { form: 2 }, r: 'You were excellent. The turkey was dry. These are unrelated, says your dad.' },
    { t: 'Eat a drumstick on live television', fx: { fame: 1.2, form: -.5 }, r: 'You answered four questions without putting it down. It’s the most watched interview of the year.' },
  ] },
{ id: 'mic', ph: 'mid', cat: 'Public life', if: started, t: 'You’re wearing a microphone',
  x: 'The broadcaster’s put one in your shoulder pads. You’d forgotten about it by the second quarter.',
  o: [
    { t: 'Be charming', p: .55, y: { fame: 1.3 }, yr: 'You sang to a linebacker. People have it as a ringtone.', n: { fame: 1.15, coach: -4 }, nr: 'You said what you thought of the play-calling, and so did the highlights.' },
    { t: 'Say nothing at all', fx: { coach: 2, c: -.01 }, r: 'It’s three hours of breathing. They’ve sold it to a sleep app, and you get four per cent.' },
    { t: 'Give it to the punter', fx: { room: 6 }, r: 'He narrated the whole game like a nature programme. He’s been given a series.' },
  ] },
{ id: 'bug', ph: 'mid', cat: 'Body', t: 'Something’s going round',
  x: 'It started with the tight ends. The bus is very quiet.',
  o: [
    { t: 'Play through it', fx: { form: -2, coach: 6, room: 3 }, r: 'You did it with a bucket. The bucket was in every photo.' },
    { t: 'Stay at home', fx: { miss: 1, mil: -2, form: 1 }, r: 'By Sunday night you were the only one who could stand. You’ve been thanked by nobody.' },
    { t: 'Move into a hotel', fx: { c: .002, form: 1.5, room: -2 }, r: 'You had room service and nine hours’ sleep. You’ve been told that isn’t a team.' },
  ] },
{ id: 'cooler', ph: 'mid', cat: 'Locker room', t: 'Half-time, 24–3 down',
  x: 'The coach kicked a cool box. He’s now sitting on it, holding his foot. Somebody should probably say something.',
  o: [
    { t: 'Say something', p: .5, y: { room: 8, form: 2 }, yr: 'You said, “It’s only three scores.” It was only three scores.', n: { room: 1 }, nr: 'You said, “It’s only three scores.” It was five, by the end.' },
    { t: 'Get him some ice', fx: { coach: 8 }, r: 'There was plenty of ice. It was in the cool box.' },
    { t: 'Say nothing and play better', fx: { form: 2, room: 1 }, r: 'You did, too. Nobody noticed, because of the foot.' },
  ] },
{ id: 'kickduty', ph: 'mid', cat: 'Game week', if: () => !isK(), t: 'The kicker’s hurt',
  x: 'The coach has asked if anyone’s ever kicked a ball. You’d put your hand up before you’d thought about it.',
  o: [
    { t: 'Kick it', p: .35, y: { fame: 1.4, room: 9 }, yr: 'Thirty-three yards, end over end, off the post and in. You’ve retired undefeated.', n: { fame: 1.25, room: 6 }, nr: 'It went sideways and hit a man selling pretzels. He’s fine. He’s framed the ball.' },
    { t: 'Nominate the punter', fx: { room: 4 }, r: 'He kicks a ball for a living. Everyone felt a bit silly.' },
    { t: 'Put your hand down', fx: { form: 1 }, r: 'A 320-pound guard did it instead. It went in. He hasn’t stopped talking since.' },
  ] },
{ id: 'fan', ph: 'mid', cat: 'Public life', if: () => SHARE[G.role] > .3, t: 'The man in the front row',
  x: 'He’s shouted at you for nine weeks. This week he’s brought his son, who shouts as well.',
  o: [
    { t: 'Give the boy your gloves', fx: { fame: 1.12, fam: 4 }, r: 'The dad went very quiet. He’s got your name on his back now, stitched over someone else’s.' },
    { t: 'Shout back', fx: { form: 1.5, coach: -2, room: 3 }, r: 'He was delighted. It’s what he’d come for.' },
    { t: 'Learn their names', fx: { mind: 1, fame: 1.05, form: 1 }, r: 'Terry and Little Terry. They still shout, but it’s more like news.' },
  ] },
{ id: 'revenge', ph: 'mid', cat: 'Game week', if: () => fl().newTeam && fl().newTeam >= G.yr - 1 && G.proY > 1 && SHARE[G.role] > .4, w: 14, rep: 1, t: 'You’re playing your old team',
  x: 'They’ve put a tribute to you on the big screen. It’s eleven seconds long and it’s of a game you lost.',
  o: [
    { t: 'Take it personally', p: .55, y: { form: 3, fame: 1.12 }, yr: 'You had the game of the season and shook every single hand very slowly.', n: { form: -2 }, nr: 'You were so keen that you were offside twice, once in the warm-up.' },
    { t: 'Hug everybody', fx: { fam: 2, form: 1, fame: 1.05 }, r: 'You hugged the groundsman, two cooks and the man from the car park. You nearly missed kick-off.' },
    { t: 'Tell the coach what they’re going to do', fx: { coach: 9 }, r: 'You knew the signals. They hadn’t changed the signals. You won by 20.' },
  ] },
{ id: 'lostrook', ph: 'mid', cat: 'Locker room', if: () => G.proY >= 3, t: 'The rookie’s lost',
  x: 'It’s week nine and he still can’t find the meeting room. He’s been in with the accountants twice. They like him.',
  o: [
    { t: 'Walk him there every day', fx: { room: 7, coach: 3 }, r: 'It turns out he wasn’t lost. He just didn’t want to walk in on his own.' },
    { t: 'Draw him a map', fx: { room: 4, mind: 1 }, r: 'You did a key, a scale and a north arrow. Your geography teacher would be proud.' },
    { t: 'Leave him with the accountants', fx: { c: -.02, room: 2 }, r: 'He’s found a mistake in everybody’s expenses. You’re owed $20,000.' },
  ] },
{ id: 'wantball', ph: 'mid', cat: 'Your position', if: () => G.p.pos === 'QB' && started(), w: 11, t: 'Your receiver wants the ball',
  x: 'He’s told you, the coach, the press and, according to your mum, your mum.',
  o: [
    { t: 'Throw it to him', p: .55, y: { form: 1.5, room: 7 }, yr: 'Eleven catches. He pointed at you after every one.', n: { form: -2 }, nr: 'The other side had also heard that he wanted the ball.' },
    { t: 'Throw it to whoever’s open', fx: { mind: 3, room: -3 }, r: 'It’s good football. He’s unfollowed you.' },
    { t: 'Have him round for dinner', fx: { room: 7, fam: 2 }, r: 'What he wanted to talk about was his dad. You still only threw it to him twice.' },
  ] },
{ id: 'wristband', ph: 'mid', cat: 'Your position', if: () => G.p.pos === 'QB', w: 7, t: 'The wristband',
  x: 'All the plays are on your wristband, in very small print. In the third quarter it started to rain.',
  o: [
    { t: 'Make something up', p: .5, y: { form: 2, room: 6, at: { poise: 2 } }, yr: 'You drew it in the mud with a finger. Forty-four yards. They’ve named the mud after you.', n: { form: -2, coach: -3 }, nr: 'You called a play from high school. Two people remembered it. One was on the other team.' },
    { t: 'Ask your centre', fx: { room: 5, mind: 1 }, r: 'He knew all of them. He’s always known all of them. He was waiting to be asked.' },
    { t: 'Call a time-out and dry it', fx: { coach: 3 }, r: 'You used a hand-dryer in the visitors’ toilets, with 68,000 people waiting.' },
  ] },
{ id: 'targets', ph: 'mid', cat: 'Your position', if: () => G.p.pos === 'WR', w: 11, t: 'Two targets in two weeks',
  x: 'One was overthrown. The other was meant for somebody else.',
  o: [
    { t: 'Say you’re just glad to be involved', fx: { room: 6, coach: 4 }, r: 'You said it to the press, to the coach, and to the mirror, where it was less convincing.' },
    { t: 'Put your hand up in the huddle', p: .6, y: { form: 2.5, room: 3 }, yr: 'He laughed. Then he threw it to you nine times.', n: { form: -1 }, nr: 'He thought you had a question.' },
    { t: 'Let your dad ring the radio', fx: { fame: 1.15, coach: -7, fam: 4 }, r: 'He did 22 minutes. He’d brought charts.' },
  ] },
{ id: 'stairs', ph: 'mid', cat: 'Your position', if: () => G.p.pos === 'RB' && SHARE[G.role] > .4, w: 11, t: 'Thirty-four carries',
  x: 'That was Sunday. It’s Tuesday, and you’ve just been helped up some stairs by a man in his seventies.',
  o: [
    { t: 'Ask for a lighter week', fx: { mil: -5, coach: -3, form: -.5 }, r: 'Twelve carries. The stairs are going well.' },
    { t: 'Keep quiet', fx: { mil: 5, coach: 5, form: 1.5 }, r: 'You got another thirty-one. He waits for you at the bottom now.' },
    { t: 'Get in the ice', fx: { mil: -2 }, r: 'Twenty minutes a day. You can’t feel your legs, which is the first good news in a while.' },
  ] },
{ id: 'talker', ph: 'mid', cat: 'Your position', if: () => G.p.pos === 'EDGE' && SHARE[G.role] > .4, w: 11, t: 'The tackle who talks',
  x: 'He’s 330 pounds and he’s done his research. He knows where you went to primary school.',
  o: [
    { t: 'Talk back', p: .5, y: { form: 2.5, fame: 1.06 }, yr: 'You asked about his brother’s wedding. He hadn’t been invited. You had three sacks.', n: { form: -2 }, nr: 'He knew about the swimming gala. Nobody knows about the swimming gala.' },
    { t: 'Say nothing all game', fx: { mind: 3, coach: 2 }, r: 'By the fourth quarter he was telling you about his divorce.' },
    { t: 'Compliment his footwork', fx: { form: 1.5, room: 3 }, r: 'It threw him completely. He thanked you as you went past.' },
  ] },
{ id: 'burned', ph: 'mid', cat: 'Your position', if: () => G.p.pos === 'CB', w: 11, t: 'Eleven million views',
  x: 'You slipped. That’s all it was. He ran 74 yards, waving, and your mum’s sent you the link.',
  o: [
    { t: 'Watch it until it’s boring', fx: { mind: 3, form: 1 }, r: 'It took 200 goes. All you notice now is a man in the crowd dropping a pie.' },
    { t: 'Don’t watch it', fx: { form: -1, fam: 2 }, r: 'Everyone else has. The barista did the wave.' },
    { t: 'Post it yourself', fx: { fame: 1.3, room: 7 }, r: 'You wrote “caution, wet floor”. It’s the most popular thing you’ve ever done.' },
  ] },
{ id: 'transcript', ph: 'mid', cat: 'Your position', if: () => G.p.pos === 'CB', w: 8, t: 'The transcript',
  x: 'The league’s fined you $10,000 for something you said to a receiver. They’ve sent a transcript. It’s quite long.',
  o: [
    { t: 'Switch to compliments', fx: { c: .01, coach: 4, form: 1 }, r: 'It’s so much worse. They can’t cope with it at all.' },
    { t: 'Frame it', fx: { c: .01, room: 7, fame: 1.08 }, r: 'It’s in the hall. Guests read it, and then they look at you.' },
    { t: 'Appeal on the grammar', p: .35, y: { fame: 1.2, room: 4 }, yr: 'They agreed it should have been “fewer”. The fine’s been cancelled.', n: { c: .02 }, nr: 'It was “less”. It’s now $20,000, which is more.' },
  ] },
{ id: 'missed', ph: 'mid', cat: 'Your position', if: () => isK() && started(), w: 12, t: 'From 31 yards',
  x: 'You missed. The holder says it was him. It wasn’t him.',
  o: [
    { t: 'Say it was you', fx: { room: 9, at: { nrv: 2 } }, r: 'You said it at the press conference, twice. He’s bought you a plant.' },
    { t: 'Let him take it', fx: { room: -6, form: 1 }, r: 'He took it. He’s also taken his picture of the two of you down.' },
    { t: 'Go out and hit two hundred more', fx: { at: { acc: 3 }, mil: 2 }, r: 'The groundsman turned the lights off at ten. You did the last thirty in the dark, and they were the best ones.' },
  ] },
{ id: 'nobody', ph: 'mid', cat: 'Your position', if: isK, w: 10, t: 'Nobody’s spoken to you for nine days',
  x: 'It isn’t personal. You’re the kicker. You’ve counted the ceiling tiles in three stadiums.',
  o: [
    { t: 'Bring a book', fx: { at: { nrv: 3 } }, r: 'You’ve finished four. The long snapper’s asked to borrow the third.' },
    { t: 'Learn everyone’s name', fx: { room: 11 }, r: 'All fifty-two. The left tackle has a twin. The twin’s been doing half the training.' },
    { t: 'Practise your tackling', fx: { at: { tkl: 5 }, room: 4 }, r: 'You made one. It was the punter, but it was clean.' },
  ] },
{ id: 'ice', ph: 'mid', cat: 'Your position', if: () => isK() && started(), w: 9, t: 'They keep calling time-out',
  x: 'Every time you line one up, the other coach calls a time-out to make you think. You’ve started to think.',
  o: [
    { t: 'Kick it anyway, for practice', p: .6, y: { form: 2.5 }, yr: 'You put the free one down the middle and then did it again. He’s stopped.', n: { form: -1.5 }, nr: 'You put the free one down the middle. You only had the one in you.' },
    { t: 'Do some stretching', fx: { mil: -1, form: .5 }, r: 'You did a full routine. A section of the crowd’s started doing it with you.' },
    { t: 'Go over and thank him', fx: { fame: 1.12, room: 4 }, r: 'You said you’d been hoping for a breather. He called his next one by accident.' },
  ] },
];
const CARD = {}; CARDS.forEach(c => CARD[c.id] = c);
const physAvg = () => { const a = P().at.filter(x => x[2] === 'P'); return a.reduce((s, x) => s + G.p.at[x[0]], 0) / a.length; };

/* ============================================================
   THE FOUNDERS BOWL: one play for the title.
   lead   your lead before the play (minus means you're behind)
   win / lose   points added: [you, them]
   k      the attribute that decides it.   d: which diagram to draw
   ============================================================ */
const FINALS = {
  QB: [
    { t: 'Fourth and goal, four seconds', x: 'You’re on the 3 and you’re four points down. This is the last play of the season, and somebody has to throw it. It’s you.', lead: -4, win: [6, 0], lose: [0, 0], d: 'goal',
      o: [
        { t: 'Fade to the corner', k: 'acc', y: 'He went up, came down and got one toe in. One toe’s enough.', n: 'It was a foot too far. You could see that all the way there.' },
        { t: 'Slant, right now', k: 'read', y: 'You threw it before he’d turned round. Then he turned round.', n: 'There was a hand. It came from nowhere, and it’ll be there every time you shut your eyes.' },
        { t: 'Keep it and run', k: 'mob', y: 'You left the ground at the 3 and came down a champion.', n: 'An inch short. They measured it. They measured it again.' }] },
    { t: 'Ninety-one yards, 1:48 left', x: 'You’re five points down with no time-outs. It’s so loud that the huddle’s mostly lip-reading. Your left guard wants to know what you’re having for dinner.', lead: -5, win: [6, 0], lose: [0, 0], d: 'drive',
      o: [
        { t: 'Work the sidelines', k: 'acc', y: 'Eleven plays, out of bounds every time, and the last one to a man standing completely on his own.', n: 'You got to the 14. The clock got there first.' },
        { t: 'Take one shot deep', k: 'arm', y: 'Sixty-one yards in the air. It came down into his hands like something being put back on a shelf.', n: 'It was a beautiful throw. Their safety thought so too.' },
        { t: 'Take what they give you', k: 'poise', y: 'They gave you six yards at a time, and then they gave you the trophy.', n: 'They gave you six yards at a time. You needed another ten minutes.' }] },
  ],
  RB: [
    { t: 'Fourth and one', x: 'You’re on the 1, three points down, with two seconds left. Everyone in the building knows who’s getting it.', lead: -3, win: [6, 0], lose: [0, 0], d: 'goal',
      o: [
        { t: 'Over the top', k: 'pow', y: 'You went up and over and landed on your head in the end zone. You’ve never been so comfortable.', n: 'You met a linebacker in mid-air. He’d had the same idea.' },
        { t: 'Bounce it outside', k: 'spd', y: 'There was nobody there. You’d have liked somebody there, for the photo.', n: 'The corner was there. He’s paid to be there, to be fair to him.' },
        { t: 'Follow your left guard', k: 'vis', y: 'He moved two men and a bit of the stadium. You walked in behind him.', n: 'There was a gap. It was a small one, and it was for somebody else.' }] },
    { t: 'They’ve called the screen', x: 'Third and 19, four points down, eleven seconds left. The other side are coming with everybody. That’s the idea.', lead: -4, win: [6, 0], lose: [0, 0], d: 'screen',
      o: [
        { t: 'Wait for the blocks', k: 'vis', y: 'You waited so long that your mum stood up. Then the wall arrived and you strolled in behind it.', n: 'You waited. So did they.' },
        { t: 'Go now', k: 'spd', y: 'Thirty-four yards. Nobody touched you until your own team did.', n: 'You outran your blockers. There were three people in front of you, and none of them were friends.' },
        { t: 'Catch it first, think later', k: 'hnd', y: 'It was behind you, at your knees and spinning. You caught it. The rest was just running.', n: 'It hit both hands. You’ve looked at them a lot since.' }] },
  ],
  WR: [
    { t: 'It’s in the air', x: 'You’re six points down and there’s no time left. Seventy-one thousand people are watching a ball come down towards you and two other men.', lead: -6, win: [7, 0], lose: [0, 0], d: 'deep',
      o: [
        { t: 'Go up and get it', k: 'hnd', y: 'One hand, on your back, with a man on your face. It’s on a stamp.', n: 'It went through your hands, and then through everybody’s.' },
        { t: 'Stand still and box them out', k: 'str', y: 'You stood there like a fridge and it dropped in.', n: 'There were two of them. You’re only one fridge.' },
        { t: 'Keep running', k: 'spd', y: 'It was overthrown for anybody else alive. You ran underneath it.', n: 'You got there. The ball had been and gone.' }] },
    { t: 'Third and eight, 19 seconds', x: 'You’re two points down. Get out of bounds near the 30 and the kicker has a chance. He’s already being sick.', lead: -2, win: [3, 0], lose: [0, 0], d: 'out',
      o: [
        { t: 'Run the out', k: 'rte', y: 'You broke at eleven yards. He broke at twelve. The kicker did the rest with his eyes shut.', n: 'He’d watched the film as well. He was waiting for you like a man at a bus stop.' },
        { t: 'Beat him off the line', k: 'rel', y: 'He reached for you and got air. You were out at the 29, and the kicker had stopped being sick.', n: 'He got a hand on your shirt, and then the other one. The clock ran.' },
        { t: 'Go over the middle and take the hit', k: 'tough', y: 'You held on. You’ve watched it since and you still don’t know how. The kick was good.', n: 'You held on. You were also very much in bounds.' }] },
  ],
  EDGE: [
    { t: 'They have to throw it', x: 'You’re four points up. They’re on your 22 with six seconds left, so it’s one play, and it has to be a touchdown.', lead: 4, win: [0, 0], lose: [0, 6], d: 'rush',
      o: [
        { t: 'Speed, round the outside', k: 'bst', y: 'He heard you before he saw you. The ball came out like soap.', n: 'You got there a tenth of a second late. He’d let go of it a tenth of a second early.' },
        { t: 'Straight through him', k: 'pow', y: 'You put a 320-pound man on top of his own quarterback and lay down on both of them.', n: 'He held you. Everybody saw it, apart from the two people who had whistles.' },
        { t: 'Sell the outside and go in', k: 'tec', y: 'He bit, like they’ve all bitten since August. You were past him before he’d finished.', n: 'He’d seen it on film. He’d waited four months to see it again.' }] },
    { t: 'They’re going for two', x: 'They’ve just scored. You’re a point up, the clock’s at zero, and they’re going for the win. Somebody’s hands are shaking. You think they’re his.', lead: 1, win: [0, 0], lose: [0, 2], d: 'rush',
      o: [
        { t: 'Take away the run', k: 'pow', y: 'They ran it at you. People have stopped doing that since.', n: 'They threw it. There was nobody anywhere near him.' },
        { t: 'Guess the snap', k: 'bst', y: 'You guessed right. He hadn’t finished saying it.', n: 'You were offside. They moved it half the distance and walked it in.' },
        { t: 'Hold back and get your hands up', k: 'mot', y: 'It hit your forearm, then your helmet, then the grass. You’ve had the forearm insured.', n: 'It went over your fingers. You’ve measured since. It was the nail.' }] },
  ],
  CB: [
    { t: 'He’s lined up opposite you', x: 'You’re four points up with five seconds left. He’s caught eleven tonight. He’s just winked.', lead: 4, win: [0, 0], lose: [0, 6], d: 'cover',
      o: [
        { t: 'Jump the route', k: 'ins', y: 'You knew. You took it out of the air like a hat off a peg.', n: 'It was a double move. He winked again on the way past.' },
        { t: 'Stay on top of him', k: 'spd', y: 'He ran as fast as he could. You ran as fast as he could as well.', n: 'He had one more gear. He’d been saving it since September.' },
        { t: 'Jam him at the line', k: 'prs', y: 'He never got off the line. He’s still there, as far as you know.', n: 'You missed with the first hand. There wasn’t time for a second.' }] },
    { t: 'They only need three', x: 'You’re a point up with 24 seconds left, and a field goal beats you. The ball’s coming your way. It’s been coming your way all quarter.', lead: 1, win: [0, 0], lose: [0, 3], d: 'cover',
      o: [
        { t: 'Play it straight', k: 'cov', y: 'Step for step, with a hand in at the last second. It’ll never make a highlight reel. It won the game.', n: 'You did everything right. He did one thing better.' },
        { t: 'Bait him into throwing it', k: 'ins', y: 'You left him a gap about the size of a door, and then you shut it.', n: 'You left him a gap about the size of a door. He came through it.' },
        { t: 'Hit whoever catches it', k: 'tkl', y: 'He had it. Then he didn’t have it, and your safety did.', n: 'You bounced off. Their kicker jogged on. He looked very well.' }] },
  ],
  K: [
    { t: 'Forty-eight yards, three seconds', x: 'You’re two points down. The other coach has called a time-out so that you’ll think about it. You’re thinking about it.', lead: -2, win: [3, 0], lose: [0, 0], d: 'kick',
      o: [
        { t: 'Same as every morning', k: 'acc', y: 'Down the middle. You didn’t watch it. You watched the holder’s face, which was better.', n: 'It hit the post. It made a noise like a dinner gong, and you’d know that noise anywhere.' },
        { t: 'Start it left and trust the wind', k: 'wnd', y: 'It set off for the car park, thought about it, and came home.', n: 'The wind dropped. It’s the only time it dropped all night.' },
        { t: 'Hit it as hard as you can', k: 'leg', y: 'It would’ve been good from sixty. It would’ve been good from the motorway.', n: 'There was enough on it for two kicks. It was just going somewhere else.' }] },
    { t: 'It’s snowing, and it’s you', x: 'Fifty-one yards, a point down, five seconds left. Three team-mates are clearing a bit of grass with their boots. It’s about the size of a tea tray.', lead: -1, win: [3, 0], lose: [0, 0], d: 'kick',
      o: [
        { t: 'Short steps, keep it low', k: 'acc', y: 'It came out low, clipped a fingertip, and crept over like a cat on a fence.', n: 'Your standing foot went. You watched it from the ground, sideways.' },
        { t: 'Think about something else', k: 'nrv', y: 'You thought about the washing-up. When you looked up, everyone was running at you.', n: 'You thought about something else. Then you thought about that.' },
        { t: 'Swing right through the snow', k: 'leg', y: 'You couldn’t see it land. You heard it, from 70,000 people.', n: 'The snow took half of it. It died on the goal line.' }] },
  ],
};

/* ---------- draft night, by where you are on the board ---------- */
const DRAFTROOM = [
  [1, ['Your uncle has brought his own chair.', 'Somebody’s turned the sound up. Somebody else has turned it down.', 'Your mum’s holding your phone in case you drop it.']],
  [11, ['A camera crew’s eating your crisps.', 'Your suit’s a bit tight. You bought it in January.', 'Your aunt has started on the good biscuits.']],
  [33, ['They’ve gone home for the night. You’ve all come back in the same clothes.', 'Your uncle’s stopped making eye contact.', 'Sandwiches are going round, slowly.']],
  [65, ['The suit was hired. It’s due back at nine.', 'The camera crew’s asked if there’s a back door.', 'Your phone rang. It was the suit place.']],
  [101, ['Your mum’s hoovering.', 'Someone’s put the kettle on for the fourth time.', 'Your uncle’s asked what else you’re good at.']],
  [180, ['It’s just you and your dad now. He’s pretending to read.', 'They’ve started taking the stage down behind the man.', 'Your aunt’s texted to ask if there’s any news.']],
];

/* ---------- how it all turned out ---------- */
function hallText() {
  const h = G.hall, L = G.leg;
  if (h.in && h.ballot === 1) return 'The meeting lasted eleven minutes, and nine of those were about lunch.';
  if (h.in) return `It took them ${h.ballot} tries. The voters kept saying it was a strong field. You were in the strong field.`;
  if (L >= 60) return 'You were on the ballot for twenty years. Your name was spelled correctly for most of them.';
  if (L >= 34) return 'You got a few votes. You’ve worked out who they were and you send them all a card at Christmas.';
  if (L >= 15) return 'You weren’t on the ballot. There’s a wall of fame at your old school. It’s a corridor. You’re in it.';
  return 'You weren’t on the ballot. You did play in the league, though, and nobody at the petrol station can say that.';
}
function epilogue() {
  const f = G.fl, out = [];
  if (f.soupwin) out.push('You’re a director of a soup company. You’ve never liked soup.');
  if (f.llamas) out.push('You’ve got forty llamas. They still aren’t worth anything. It’s the best decision you ever made.');
  if (f.shop) out.push('You run the mattress shop. You test them yourself, most afternoons.');
  if (G.fund > 4) out.push(`Your boring fund’s worth ${money(G.fund)}. You explain compound interest at parties. You’re invited to fewer parties.`);
  if (f.captain) out.push('You coach the local under-nines. You’ve banned one play for being too much.');
  if (f.kids && G.p.age - 0 > 30) out.push('You drive to soccer on Saturdays. You’ve nearly got offside.');
  if (G.fame > 3e6) out.push('You’re on television now. You said “physicality” eleven times in your first show.');
  if (f.dog) out.push(`${G.nm.dog} sleeps on the game ball. He was never keen on it before.`);
  if (isK()) out.push('You moved to a small town. Nobody there knew who you were, which was just like work.');
  if (f.nick) out.push('People still shout “Filing Cabinet” at you across car parks. You always wave.');
  out.push('You opened a deli by the stadium. Your sandwich is still mostly coleslaw.');
  return out[Math.abs(G.r) % Math.min(out.length, 4)];
}
