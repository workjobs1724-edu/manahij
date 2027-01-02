(function () {
  var S = window.STEPD;
  if (!S) return;
  var BASE = 'https://workjobs1724-edu.github.io/manahij/step-audio/';

  S.audio = S.audio || {};
  var A = {
    audio4: 'audio4.mp3', audio5: 'audio5.mp3', audio12: 'audio12.mp3',
    books: 'books.mp3', borrow: 'borrow.mp3', car: 'car.mp3', cast: 'cast.mp3',
    chair: 'chair.mp3', class: 'class.mp3', lab: 'lab.mp3', market: 'market.mp3',
    meal: 'meal.mp3', mixed19: 'mixed19.mp3', mixed22: 'mixed22.mp3', mixed24: 'mixed24.mp3',
    parcel: 'parcel.mp3', patient: 'patient.mp3', restaurant: 'restaurant.mp3',
    teacher: 'teacher.mp3', tour: 'tour.mp3', warm: 'warm.mp3',
    stepr01: 'step-r01-research-task.mp3',
    stepr02: 'step-r02-great-mosque-of-cordoba.mp3',
    stepr03: 'step-r03-ikea.mp3',
    stepr04: 'step-r04-new-zealand-housing-crisis.mp3',
    stepr05: 'step-r05-airlines.mp3',
    stepr06: 'step-r06-eiffel-tower.mp3',
    stepr07: 'step-r07-survey.mp3',
    stepr08: 'step-r08-queen-elizabeth-ii.mp3',
    stepr09: 'step-r09-overfishing.mp3',
    stepr10: 'step-r10-pepsi.mp3',
    stepr11: 'step-r11-the-telescope.mp3',
    stepr12: 'step-r12-life-expectancy.mp3',
    stepr13: 'step-r13-music-and-shopping-choices.mp3'
  };
  for (var k in A) {
    if (!S.audio[k]) S.audio[k] = { module: 'audioData', file: A[k], mime: 'audio/mpeg', kind: 'original' };
  }

  var RECS = [
    ['stepr01', 'Research Task', 'محادثة'],
    ['stepr02', 'Great Mosque of Cordoba', 'محاضرة'],
    ['stepr03', 'IKEA', 'محاضرة'],
    ['stepr04', 'New Zealand Housing Crisis', 'محاضرة'],
    ['stepr05', 'Airlines', 'محاضرة'],
    ['stepr06', 'Eiffel Tower', 'محاضرة'],
    ['stepr07', 'Survey', 'حوار'],
    ['stepr08', 'Queen Elizabeth II', 'محاضرة'],
    ['stepr09', 'Overfishing', 'محاضرة'],
    ['stepr10', 'Pepsi', 'محاضرة'],
    ['stepr11', 'The Telescope', 'محاضرة'],
    ['stepr12', 'Life Expectancy (نموذج ٢٦)', 'حوار'],
    ['stepr13', 'Music and Shopping Choices (نموذج ٢٦)', 'حوار']
  ];

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderRecs() {
    if (location.hash.indexOf('#/step/listening') !== 0) return;
    if (document.getElementById('st-steprecs')) return;
    var app = document.getElementById('app');
    if (!app || !app.innerHTML) return;
    var box = document.createElement('div');
    box.id = 'st-steprecs';
    box.className = 'st-sec';
    var h = '<h3>تسجيلات STEP الأصلية</h3><p class="sub">' + RECS.length +
      ' تسجيل استماع حقيقي من نماذج STEP. اسمع التسجيل مرة، ثم أجب من غير ما ترجع للنص.</p><div class="st-grid2">';
    for (var i = 0; i < RECS.length; i++) {
      var key = RECS[i][0];
      h += '<div class="st-item"><h4>' + esc(RECS[i][1]) + '</h4><p>' + esc(RECS[i][2]) + '</p>' +
        '<div class="st-audio"><audio controls preload="metadata" src="' + BASE + A[key] + '"></audio></div></div>';
    }
    h += '</div>';
    box.innerHTML = h;
    app.appendChild(box);
  }


  /* ---------------- VOA listening (public domain) ---------------- */

  var VOA_BASE = 'https://workjobs1724-edu.github.io/manahij/voa-audio/';

  var VOA = [
    ['voa-l01-welcome.mp3', '1: Welcome!', 'حوار خدمة/معاملة', 29],
    ['voa-l02-hello-i-m-anna.mp3', '2: Hello, I\'m Anna!', 'حوار خدمة/معاملة', 48],
    ['voa-l03-i-m-here.mp3', '3: I\'m Here!', 'حوار خدمة/معاملة', 120],
    ['voa-l04-what-is-it.mp3', '4: What Is It?', 'حوار خدمة/معاملة', 89],
    ['voa-l05-where-are-you.mp3', '5: Where Are You?', 'مواعيد وأرقام', 60],
    ['voa-l06-where-is-the-gym.mp3', '6: Where Is the Gym?', 'مواعيد وأرقام', 108],
    ['voa-l07-what-are-you-doing.mp3', '7: What Are You Doing?', 'حوار خدمة/معاملة', 149],
    ['voa-l08-are-you-busy.mp3', '8: Are You Busy?', 'حوار خدمة/معاملة', 118],
    ['voa-l09-is-it-cold.mp3', '9: Is It Cold?', 'حوار خدمة/معاملة', 121],
    ['voa-l10-come-over-to-my-place.mp3', '10: Come Over to My Place', 'وصف مكان/جولة', 90],
    ['voa-l11-this-is-my-neighborhood.mp3', '11: This Is My Neighborhood', 'وصف مكان/جولة', 110],
    ['voa-l12-meet-my-family.mp3', '12: Meet My Family', 'حوار خدمة/معاملة', 189],
    ['voa-l13-happy-birthday-william-shakespeare.mp3', '13: Happy Birthday, William Shakespeare!', 'مواعيد وأرقام', 130],
    ['voa-l14-how-about-this.mp3', '14: How About This?', 'حوار خدمة/معاملة', 207],
    ['voa-l15-i-love-people-watching.mp3', '15: I Love People-Watching!', 'حوار خدمة/معاملة', 171],
    ['voa-l16-where-are-you-from.mp3', '16: Where Are You From?', 'مواعيد وأرقام', 205],
    ['voa-l18-she-always-does-that.mp3', '18: She Always Does That', 'حوار خدمة/معاملة', 242],
    ['voa-l19-when-do-i-start.mp3', '19: When Do I Start?', 'حوار خدمة/معاملة', 170],
    ['voa-l20-what-can-you-do.mp3', '20: What Can You Do?', 'حوار خدمة/معاملة', 219],
    ['voa-l21-can-you-come-to-the-party.mp3', '21: Can You Come to the Party?', 'حوار خدمة/معاملة', 177],
    ['voa-l22-next-summer.mp3', '22: Next Summer...', 'حوار خدمة/معاملة', 194],
    ['voa-l23-what-do-you-want.mp3', '23: What Do You Want?', 'حوار خدمة/معاملة', 177],
    ['voa-l24-yesterday-was-amazing.mp3', '24: Yesterday Was Amazing!', 'حوار خدمة/معاملة', 157],
    ['voa-l25-watch-out.mp3', '25: Watch Out!', 'حوار خدمة/معاملة', 149],
    ['voa-l26-this-game-is-fun.mp3', '26: This Game Is Fun!', 'حوار خدمة/معاملة', 122],
    ['voa-l27-i-can-t-come-in.mp3', '27: I Can\'t Come In', 'حوار خدمة/معاملة', 201],
    ['voa-l28-i-passed-it.mp3', '28: I Passed It!', 'حوار خدمة/معاملة', 198],
    ['voa-l29-a-long-time-ago.mp3', '29: A Long Time Ago', 'حوار خدمة/معاملة', 200],
    ['voa-l30-rolling-on-the-river.mp3', '30: Rolling on the River', 'حوار خدمة/معاملة', 199],
    ['voa-l31-take-me-out-to-the-ball-game.mp3', '31: Take Me Out to the Ball Game', 'حوار خدمة/معاملة', 209],
    ['voa-l32-welcome-to-the-treehouse.mp3', '32: Welcome to the Treehouse!', 'وصف مكان/جولة', 228],
    ['voa-l34-what-will-i-do.mp3', '34: What Will I Do?', 'حوار خدمة/معاملة', 244],
    ['voa-l35-let-s-make-dinner.mp3', '35: Let’s Make Dinner!', 'حوار خدمة/معاملة', 166],
    ['voa-l36-i-can-fix-this.mp3', '36: I Can Fix This!', 'حوار خدمة/معاملة', 122],
    ['voa-l37-let-s-agree-to-disagree.mp3', '37: Let\'s Agree to Disagree', 'حوار خدمة/معاملة', 217],
    ['voa-l38-she-s-my-best-friend.mp3', '38: She\'s My Best Friend!', 'حوار خدمة/معاملة', 210],
    ['voa-l39-it-s-unbelievable.mp3', '39: It’s Unbelievable!', 'حوار خدمة/معاملة', 207],
    ['voa-l40-the-woods-are-alive.mp3', '40: The Woods Are Alive', 'حوار خدمة/معاملة', 251],
    ['voa-l41-teamwork-works-best-with-a-team.mp3', '41: Teamwork Works Best With a Team', 'حوار خدمة/معاملة', 212],
    ['voa-l42-i-was-minding-my-own-business.mp3', '42: I Was Minding My Own Business', 'حوار خدمة/معاملة', 181],
    ['voa-l43-time-for-plan-b.mp3', '43: Time for Plan B', 'حوار خدمة/معاملة', 218],
    ['voa-l44-making-healthy-choices.mp3', '44: Making Healthy Choices', 'حوار خدمة/معاملة', 214],
    ['voa-l46-may-i-borrow-that.mp3', '46: May I Borrow That?', 'حوار خدمة/معاملة', 179],
    ['voa-l47-how-can-i-help.mp3', '47: How Can I help?', 'حوار خدمة/معاملة', 191],
    ['voa-l48-have-you-ever.mp3', '48: Have You Ever ...?', 'حوار خدمة/معاملة', 217],
    ['voa-l49-operation-spy.mp3', '49: Operation Spy!', 'حوار خدمة/معاملة', 204],
    ['voa-l50-back-to-school.mp3', '50: Back to School', 'حوار خدمة/معاملة', 201],
    ['voa-l51-a-good-habit.mp3', '51: A Good Habit', 'حوار خدمة/معاملة', 185],
    ['voa-l52-taking-chances.mp3', '52: Taking Chances', 'حوار خدمة/معاملة', 221]
  ];

  /* ---- STEP-style questions for each VOA recording (hand-written, evidence-pinned) ---- */
  var VQ = {"l01":[{"t":"تفصيل","q":"How does Anna spell her name?","o":["A-N-A","A-N-N-A","A-N-N-E","A-N-N-A-H"],"a":1,"e":"No, A-N-N-A."},{"t":"تفصيل","q":"What is the address of Pete's apartment?","o":["1400 Irving Street","1500 Irving Street","1400 Columbia Street","14 Irving Street"],"a":0,"e":"Well, Anna with two N's, welcome to 1400 Irving Street."},{"t":"فكرة رئيسية","q":"What are the two speakers mainly doing?","o":["Ordering food in a restaurant","Meeting and introducing themselves","Giving directions to a house","Talking about their jobs"],"a":1,"e":"Hi, are you Anna?"},{"t":"مفردات في السياق","q":"What does Pete mean when he says \"Let's try that again\"?","o":["They should say hello to each other again","They should stop talking","They should leave the apartment","They should call Marsha"],"a":0,"e":"Let's try that again."}],"l02":[{"t":"تفصيل","q":"Where is Anna from?","o":["A small town","Washington, D.C.","New York","Apartment B4"],"a":0,"e":"I am from a small town."},{"t":"تفصيل","q":"Which apartment does Jonathan live in?","o":["C2","B4","D7","C4"],"a":1,"e":"I'm in apartment B4."},{"t":"استنتاج","q":"Who is Marsha?","o":["Anna's boss","Anna's roommate","Jonathan's sister","Pete's neighbor"],"a":1,"e":"Marsha is my roommate."},{"t":"تفصيل","q":"What does Pete remind Anna to do?","o":["Call Marsha at work","Buy a phone","Meet Jonathan at D7","Go home early"],"a":0,"e":"Remember to call Marsha at work."}],"l03":[{"t":"تفصيل","q":"What number does Anna dial by mistake?","o":["555-8986","555-8689","555-8896","555-9868"],"a":1,"e":"No, this is 555-8689."},{"t":"تفصيل","q":"Where is the supermarket?","o":["1500 Irving Street","1400 Irving Street","On the corner of Marsha's street","Next to the post office"],"a":0,"e":"The supermarket is at 1500 Irving Street."},{"t":"فكرة رئيسية","q":"Why does Anna call Marsha?","o":["To ask for a recipe","To find a supermarket","To say she is at home","To invite her to dinner"],"a":1,"e":"I want to find a supermarket."},{"t":"استنتاج","q":"What is Marsha's relationship to Anna?","o":["Her coworker","Her roommate","Her teacher","Her sister"],"a":1,"e":"I live with Marsha."}],"l05":[{"t":"تفصيل","q":"Which room does Anna enter first in the house?","o":["The living room","The kitchen","The bathroom","The bedroom"],"a":1,"e":"Marsha, I am in the kitchen."},{"t":"تفصيل","q":"Where does Anna relax?","o":["In the bedroom","In the kitchen","In the living room","In the bathroom"],"a":2,"e":"I relax in the living room."},{"t":"فكرة رئيسية","q":"What is the talk mainly about?","o":["Rooms in a house and what people do in them","How to cook dinner for friends","Why Marsha's house is expensive","How to buy a new house"],"a":0,"e":"We cook in the kitchen."},{"t":"تفصيل","q":"What does Anna do in the bedroom?","o":["She washes","She cooks","She sleeps","She eats"],"a":2,"e":"I sleep in the bedroom."}],"l07":[{"t":"تفصيل","q":"Who is Katie Weaver?","o":["Anna's coworker","Anna's boss","Anna's teacher","A radio guest"],"a":1,"e":"I am your boss, Katie Weaver, but please call me Katie."},{"t":"تفصيل","q":"What is Jonathan doing when Anna talks to him?","o":["Writing a letter","Recording his show","Reading the news","Cleaning the studio"],"a":1,"e":"I am doing my show."},{"t":"استنتاج","q":"What does Anna say she is doing at the end?","o":["Helping her coworkers","Bothering people","Learning to write","Recording a show"],"a":1,"e":"I am bothering people, Ms."},{"t":"فكرة رئيسية","q":"What is the main problem in this lesson?","o":["Anna cannot find her office","Anna keeps interrupting busy coworkers","Anna forgets her boss's name","Anna loses her notes"],"a":1,"e":"Please meet your coworkers, but remember, they are busy working."}],"l08":[{"t":"تفصيل","q":"What time does Ms. Weaver want Anna in her office?","o":["10:00 a.m.","5:00 p.m.","5:00 a.m.","3:00 p.m."],"a":1,"e":"My office, 5:00 p.m."},{"t":"استنتاج","q":"What does the studio light mean?","o":["The studio is empty","Jonathan is recording","Anna may enter","The show is finished"],"a":1,"e":"When the studio light is on, I am recording my evening show."},{"t":"استنتاج","q":"How does the day end for Anna?","o":["She loses her job","She gets a surprise party and keeps her job","She leaves the office early","She meets a new boss"],"a":1,"e":"A party."},{"t":"فكرة رئيسية","q":"What does Anna want to do at the beginning?","o":["Ask for a new office","Apologize to her coworkers","Record her first show","Meet the president"],"a":1,"e":"Today, I want to apologize to my coworkers."}],"l09":[{"t":"تفصيل","q":"What is 18 degrees Celsius in Fahrenheit?","o":["18 degrees","65 degrees","86 degrees","50 degrees"],"a":1,"e":"That is 65 degrees Fahrenheit."},{"t":"فكرة رئيسية","q":"What does Anna learn about the weather in Washington, D.C.?","o":["It is always warm","It changes often, so she should check the forecast","It never rains","It is colder than Mexico"],"a":1,"e":"Here in Washington D.C., the weather changes often."},{"t":"استنتاج","q":"Why was the phone's forecast wrong for Anna?","o":["The phone was broken","The forecast was for Mexico City","Anna asked the wrong question","The phone had no internet"],"a":1,"e":"It is warm and sunny in Mexico City, Mexico."},{"t":"تفصيل","q":"What is the real weather like in D.C. that day?","o":["Warm and sunny","Cold and windy","Snowy and warm","Cold, windy and snowy"],"a":3,"e":"It is cold and windy and snowy."}],"l10":[{"t":"تفصيل","q":"What does Ashley do right after she exits the metro?","o":["She turns left","She turns right","She walks straight ahead","She takes a bus"],"a":1,"e":"Exit the metro and turn right."},{"t":"تفصيل","q":"What is Anna's apartment across from?","o":["A coffee shop","A bus station","A big department store","The Columbia Heights Metro"],"a":2,"e":"My apartment is across from a big department store."},{"t":"استنتاج","q":"Why does Ashley call Anna again?","o":["She is lost near the metro","There are three coffee shops and she needs more detail","She forgot the address","She wants to cancel the visit"],"a":1,"e":"There are three coffee shops."},{"t":"فكرة رئيسية","q":"What is the recording mainly about?","o":["How to use the metro in D.C.","Giving directions to Anna's apartment","Buying a new apartment","Meeting a friend at a coffee shop"],"a":1,"e":"Where is your apartment?"}],"l11":[{"t":"تفصيل","q":"Where is the library?","o":["Behind the bank","On this street, on the corner","Across from the store","Next to the post office"],"a":1,"e":"It is on this street, on the corner."},{"t":"تفصيل","q":"Where is the bank?","o":["Behind Anna","Across from the store","Next to the library","Inside the post office"],"a":0,"e":"There is a bank behind you."},{"t":"استنتاج","q":"Why does Anna need cash?","o":["To return her books","To buy stamps","To buy ice cream","To pay for a mailbox"],"a":1,"e":"Marsha, now I need to buy stamps."},{"t":"فكرة رئيسية","q":"What are Anna and Marsha doing?","o":["Visiting a museum","Running errands in the neighborhood","Looking for a new apartment","Meeting Anna's family"],"a":1,"e":"In our neighborhood, I can do all my errands."}],"l12":[{"t":"تفصيل","q":"What do Anna's parents do?","o":["They are teachers","They are rodeo clowns","They are farmers","They are musicians"],"a":1,"e":"They are rodeo clowns."},{"t":"تفصيل","q":"What does Uncle John do?","o":["He makes spoons","He is a chicken farmer and makes guitars","He is a gardener","He works in a rodeo"],"a":1,"e":"He's a chicken farmer and makes guitars."},{"t":"تفصيل","q":"Who is Aunt Lavender?","o":["Anna's father's sister","Anna's mother's sister","Anna's cousin","Marsha's aunt"],"a":1,"e":"She is my mom's sister."},{"t":"استنتاج","q":"Why does Anna show Marsha photos?","o":["She wants to move home","She feels homesick","She is cleaning her bag","She wants to sell them"],"a":1,"e":"I'm feeling homesick."}],"l13":[{"t":"فكرة رئيسية","q":"What is the recording mainly about?","o":["A concert Anna goes to at night","A birthday party in D.C. for William Shakespeare","A puppet show about a politician","Anna's first day at a museum"],"a":1,"e":"It's a big birthday party for the writer William Shakespeare."},{"t":"تفصيل","q":"What does Anna do when she feels bored?","o":["She goes shopping","She looks for something unusual to do","She calls Marsha","She listens to music at home"],"a":1,"e":"When I feel bored, I always look for something unusual to do."},{"t":"مفردات في السياق","q":"In the recording, \"unusual\" means…","o":["not common","very old","very big","beautiful"],"a":0,"e":"His clothes are unusual."},{"t":"استنتاج","q":"Why is Anna listening to a drum band today?","o":["She plays in the band","Because it is Shakespeare's birthday","Her friend asked her to come","She has nothing else to do"],"a":1,"e":"I never listen to a drum band, but today I am listening to a drum band because it's Shakespeare's birthday."}],"l14":[{"t":"فكرة رئيسية","q":"What is Anna trying to do?","o":["Find a magazine to read","Choose clothes to wear to the theater","Buy a green dress","Meet her friends at a restaurant"],"a":1,"e":"Tonight, I am going to the theater with my friends, but I don't know what clothes to wear."},{"t":"تفصيل","q":"What is wrong with the green dress?","o":["The color is wrong","It is too small","It is too formal","It is too expensive"],"a":1,"e":"Wow, Genie, this dress is beautiful, but it's not the right size."},{"t":"مفردات في السياق","q":"In the recording, \"casual\" means…","o":["not formal","very expensive","very new","not clean"],"a":0,"e":"Jeans and a t-shirt are too casual."},{"t":"استنتاج","q":"Who is Genie?","o":["A shop owner","Someone who helps Anna find the right clothes","Anna's friend from the theater","A writer for a magazine"],"a":1,"e":"I am here to help you find the right clothes."}],"l15":[{"t":"فكرة رئيسية","q":"What do Anna and Ashley do during lunch?","o":["They eat inside the office","They watch people walking by","They go shopping","They meet Kiana at a restaurant"],"a":1,"e":"Let's people watch a little more."},{"t":"تفصيل","q":"What does Anna love doing at work?","o":["Eating lunch outside","Working late","Meeting new people","Walking to the office"],"a":0,"e":"When I'm at work, I love eating lunch outside."},{"t":"تفصيل","q":"Who is Kiana?","o":["Ashley's sister","A coworker of Anna's","Anna's boss","A tourist from another country"],"a":1,"e":"She works in my office."},{"t":"استنتاج","q":"Why does Ashley want to stop people watching at first?","o":["She is hungry","She has to return to work","She does not like the weather","She does not know Kiana"],"a":1,"e":"Ooh, we have to return to work."}],"l16":[{"t":"فكرة رئيسية","q":"What is Anna's job today?","o":["To write a story about monuments","To interview tourists","To work as a tour guide","To take photos of Washington"],"a":1,"e":"Today, my job is to interview tourists."},{"t":"تفصيل","q":"Where is Sabrina from?","o":["Bangladesh","India","Washington, D.C.","The News"],"a":0,"e":"I'm from Bangladesh."},{"t":"تفصيل","q":"What does Sabrina like to do in Washington, D.C.?","o":["Go shopping","Walk around and look at monuments and memorials","Meet politicians","Eat at restaurants"],"a":1,"e":"I like history, so I like walking around and looking at all the monuments and memorials."},{"t":"مفردات في السياق","q":"Sabrina's nationality is…","o":["Bangladeshi","Indian","American","British"],"a":0,"e":"My nationality is Bangladeshi."}],"l18":[{"t":"فكرة رئيسية","q":"What is Anna learning to do?","o":["Write news stories","Read the news without showing her feelings","Interview people on the street","Work with Ms. Weaver's computer"],"a":1,"e":"We never show our feelings."},{"t":"تفصيل","q":"What are news readers always reading, according to Ms. Weaver?","o":["Feelings","Facts","Stories about animals","Questions from the audience"],"a":1,"e":"Now, Anna, remember, when we read the news, we are always reading facts."},{"t":"تفصيل","q":"What is the first news story about?","o":["A new school","A lost duckling","A popular children's book writer","A family in Washington"],"a":1,"e":"It is about a lost duckling."},{"t":"استنتاج","q":"Why does Ms. Weaver stop Anna?","o":["Anna reads too fast","Anna sounds sad, so she is showing a feeling","Anna reads the wrong story","Anna forgets the words"],"a":1,"e":"Anna, when you say the words duck and duckling, you look really sad."}],"l19":[{"t":"تفصيل","q":"Why is Anna walking to work?","o":["She wants to exercise","The metro is closed","She missed the bus","Her office is near her apartment"],"a":1,"e":"So I am walking to work."},{"t":"فكرة رئيسية","q":"What does Ms. Weaver want to tell Anna?","o":["Good news and bad news","About a new job in another city","About the weather forecast","About Anna's vacation"],"a":0,"e":"Anna, I have good news and I have bad news."},{"t":"تفصيل","q":"What is the bad news?","o":["Anna is late","Anna is not good at reading the news","Anna has no office","The metro will stay closed"],"a":1,"e":"The bad news is you are not good at reading the news."},{"t":"مفردات في السياق","q":"In the recording, \"late\" means…","o":["after the right time","very early","very tired","sick"],"a":0,"e":"Weaver, I am late this morning."}],"l20":[{"t":"فكرة رئيسية","q":"What is the lesson mainly about?","o":["Finding a job in government","Helping Pete find his skill","Working in a coffee shop","Anna's new office"],"a":1,"e":"I don't have a skill."},{"t":"تفصيل","q":"What does Pete say he does not have?","o":["A friend","A job","A beard","A skill"],"a":1,"e":"I do not have a job."},{"t":"تفصيل","q":"What does Anna say she is good at?","o":["Asking questions","Writing news","Making coffee","Finding jobs"],"a":0,"e":"Pete, I am good at asking questions."},{"t":"استنتاج","q":"Why does Anna say \"Everyone has a skill\"?","o":["To encourage Pete","To end the conversation","To get a job for herself","To change the subject"],"a":0,"e":"Everyone has a skill."}],"l21":[{"t":"تفصيل","q":"Why can't Anna go with Marsha at first?","o":["She has to work","She has to get her driver's license","She has no car","She is going to a coffee shop"],"a":1,"e":"I have to get my driver's license."},{"t":"تفصيل","q":"What must Anna do first for her license?","o":["Take a test in the car","Take a test on the computer","Pay for a new car","Read a book about driving"],"a":1,"e":"First, I have to take a test on the computer."},{"t":"استنتاج","q":"Why can Anna go to the party after all?","o":["She finishes her tests quickly","The party is at night, after the daytime tests","Marsha drives her","The party is on Sunday"],"a":1,"e":"The party is at night."},{"t":"فكرة رئيسية","q":"What are Anna and Marsha mainly talking about?","o":["Making plans for Saturday","Buying a new car","Their favorite coffee shop","Anna's new job"],"a":0,"e":"My friend is having a party on Saturday."}],"l22":[{"t":"فكرة رئيسية","q":"What are Anna and Amelia planning?","o":["A trip to another country","A show about summer vacation","A new book for children","Anna's vacation"],"a":1,"e":"I want to talk about summer vacation."},{"t":"تفصيل","q":"Why is summer Anna's favorite season?","o":["The weather is hot","Because of summer vacation","She can work outside","She can visit her family"],"a":1,"e":"My favorite season is summer because of summer vacation."},{"t":"تفصيل","q":"When will Anna go on vacation?","o":["This summer","Next summer","This winter","She has no plans"],"a":1,"e":"I can go on vacation next summer."},{"t":"مفردات في السياق","q":"In the recording, a \"season\" is…","o":["one of the four parts of the year","a holiday","a kind of weather","a month of vacation"],"a":0,"e":"has four seasons: winter, spring, summer, and autumn or fall."}],"l23":[{"t":"تفصيل","q":"Where are Anna, Jonathan and Ms. Weaver eating?","o":["At a restaurant","At food trucks","In the office","At a coffee shop"],"a":1,"e":"We are eating at food trucks."},{"t":"تفصيل","q":"What time is it when Jonathan says they have to go?","o":["11:50","12:00","12:15","11:15"],"a":0,"e":"11:50."},{"t":"فكرة رئيسية","q":"What is the plan for lunch?","o":["Eat food from around the world at food trucks","Go to a new restaurant near the office","Order food and eat in the office","Cook food together"],"a":0,"e":"Weaver says we're going on a trip around the world, but she knows I only have an hour for lunch."},{"t":"مفردات في السياق","q":"When Ms. Weaver says \"Surprise us,\" she means…","o":["choose something we do not expect","tell us the price","bring us some water","cook the food yourself"],"a":0,"e":"Surprise us."}],"l24":[{"t":"فكرة رئيسية","q":"What is Anna doing at the start of the recording?","o":["Writing a letter about her amazing day","Reading a book about festivals","Talking to her friend Penelope","Working at the festival"],"a":0,"e":"So, I am writing her a letter."},{"t":"تفصيل","q":"What festival did Anna see?","o":["The Smithsonian Folklife Festival","A Basque music festival","A Washington food festival","A festival at her office"],"a":0,"e":"It's the Smithsonian Folklife Festival."},{"t":"تفصيل","q":"Which culture was shown this year at the festival?","o":["The Basque culture","The Mexican culture","The American culture","The Bangladeshi culture"],"a":0,"e":"This year, one of the cultures was the Basque culture."},{"t":"مفردات في السياق","q":"In the letter, \"amazing\" means…","o":["very good","very long","very usual","very busy"],"a":0,"e":"Yesterday was the most amazing day."}],"l04":[{"t":"فكرة رئيسية","q":"What is Anna looking for?","o":["Her pen","Her book","Her map","Her coffee"],"a":0,"e":"Anna, do you have a pen?"},{"t":"تفصيل","q":"What does Pete take out of the bag first?","o":["A book","A pillow","A map","A lamp"],"a":0,"e":"It is a book."},{"t":"تفصيل","q":"What is the last thing Anna finds in the bag?","o":["A lamp","A map","A pillow","A toy"],"a":0,"e":"And now you have a lamp."},{"t":"استنتاج","q":"What is the lesson mainly about?","o":["Anna trying to find her pen in her bag","Anna and Pete getting coffee","Anna moving to a new apartment","Anna buying a new bag"],"a":0,"e":"Pete, Marsha, I know I have a pen."}],"l25":[{"t":"فكرة رئيسية","q":"What is Anna doing at the start of the recording?","o":["Visiting presidential memorials","Working at a museum","Playing baseball","Interviewing tourists"],"a":0,"e":"Today, I am visiting the ones built in memory of our presidents, Washington, Jefferson, Lincoln, and Roosevelt."},{"t":"تفصيل","q":"How many points is the bald eagle worth?","o":["20 points","40 points","60 points","100 points"],"a":3,"e":"That is 100 points."},{"t":"تفصيل","q":"Which symbol does Anna find at the Jefferson Memorial?","o":["The Statue of Liberty","An American flag","Uncle Sam","The bald eagle"],"a":1,"e":"It's an American flag."},{"t":"مفردات في السياق","q":"In the recording, a \"scavenger hunt\" is…","o":["a game where you look for things","a walk in the park","a map of the city","a kind of museum"],"a":0,"e":"It's like a scavenger hunt."}],"l26":[{"t":"فكرة رئيسية","q":"What are Anna and Dan competing to do?","o":["Find the bald eagle first","Win the most points at the Roosevelt Memorial","Meet a president","Sell the app to tourists"],"a":0,"e":"First one to find it wins."},{"t":"تفصيل","q":"What fun fact did Anna learn about Abraham Lincoln?","o":["He was a great wrestler","He wrote 19,000 letters","He was the first to fly in a plane","He built the Lincoln Memorial"],"a":0,"e":"Abraham Lincoln was a great wrestler."},{"t":"تفصيل","q":"How many points did Anna win in total?","o":["40 points","60 points","120 points","100 points"],"a":2,"e":"Yes, I found three and I won 120 points."},{"t":"مفردات في السياق","q":"In the recording, \"ought to\" means…","o":["should","must not","want to","cannot"],"a":0,"e":"I learned a lot about presidents with this game, but I ought to be more careful."}],"l27":[{"t":"فكرة رئيسية","q":"Why is Anna not going to work?","o":["She is on vacation","She is sick","She is late","She lost her phone"],"a":1,"e":"I think I'm sick."},{"t":"تفصيل","q":"What did Ms. Weaver do when she was sick?","o":["She went to work","She slept a lot and drank a lot of water","She called the doctor for Anna","She took a lot of medicine"],"a":1,"e":"I slept a lot, and I drank a lot of water."},{"t":"تفصيل","q":"Why was Anna's first temperature wrong?","o":["The thermometer was broken","The thermometer was in her hot coffee","She read it upside down","She used the wrong thermometer"],"a":1,"e":"The thermometer was in my hot cup of coffee."},{"t":"استنتاج","q":"What does the doctor tell Anna to do?","o":["Go to work tomorrow","Stay home for a couple of days and rest","Take a lot of medicine","Come to the hospital"],"a":1,"e":"Don't go to work for a couple of days."}],"l28":[{"t":"فكرة رئيسية","q":"What is Anna talking about at the start?","o":["Renting a car","Passing her driving test","Driving to the White House","Her farm equipment"],"a":1,"e":"I passed my driving test."},{"t":"تفصيل","q":"When did Anna pass the driving test?","o":["The first time","The second time","The third time","She did not pass"],"a":1,"e":"But I did pass the second time."},{"t":"تفصيل","q":"What did Anna almost hit during her first test?","o":["A police car","A bicycle","A car","A tree"],"a":2,"e":"You almost hit that car."},{"t":"استنتاج","q":"Why do Anna and Marsha walk at the end?","o":["The car has no gas","You cannot drive up to the White House","The police took the car","Anna cannot drive at night"],"a":1,"e":"Anna, you do know you can't drive up to the White House, don't you?"}],"l29":[{"t":"فكرة رئيسية","q":"What are Anna and Marsha talking about?","o":["Their childhood dreams","Their work at the theater","A bus advertisement","A trip to the Air and Space Museum"],"a":0,"e":"You know, Marsha, childhood dreams are important."},{"t":"تفصيل","q":"What did Anna want to be as a child?","o":["A teacher","President of the United States","A writer","An astronaut"],"a":1,"e":"In fact, I wanted to be, don't laugh, President of the United States."},{"t":"تفصيل","q":"What did Marsha want to do as a child?","o":["Fly into outer space","Become an actress","Work in a theater","Study history"],"a":0,"e":"I wanted to fly into outer space."},{"t":"تفصيل","q":"Where are Anna and Marsha going tonight?","o":["To the Air and Space Museum","To a show at Ford's Theatre","To a restaurant outdoors","To the playground"],"a":1,"e":"No, we're going to see a show at Ford's Theatre, just like Abraham Lincoln did when he died."}],"l30":[{"t":"فكرة رئيسية","q":"Why is Anna at the seafood market?","o":["To interview Pete","To buy seafood for her dinner party","To sail a boat","To work with Pete"],"a":1,"e":"In fact, I am here to buy some seafood for my dinner party."},{"t":"تفصيل","q":"How much money can Anna spend?","o":["$50","$40","$49.95","$100"],"a":0,"e":"I can only spend $50."},{"t":"تفصيل","q":"How much did the seafood cost?","o":["$50","$49.95","$45","$40.95"],"a":1,"e":"That'll be $49.95."},{"t":"مفردات في السياق","q":"In the recording, \"a dozen\" means…","o":["twelve","ten","a large number","a pound"],"a":0,"e":"I want a dozen crabs."}],"l31":[{"t":"فكرة رئيسية","q":"What is Anna trying to do?","o":["Go to a Nationals baseball game","Meet Jonathan at the airport","Ride a bicycle in the park","Buy a ticket for Ashley"],"a":0,"e":"I am going to see a Nationals baseball game."},{"t":"تفصيل","q":"What time is the game?","o":["6:00","7:00","8:00","5:00"],"a":1,"e":"7:00."},{"t":"تفصيل","q":"How does Anna finally travel to the park?","o":["By taxi","By bicycle","By metro","By bus"],"a":2,"e":"You ought to take the metro."},{"t":"استنتاج","q":"Why could Anna not watch the game?","o":["She arrived too late","The tickets were sold out","She had no money","The metro was closed"],"a":1,"e":"The tickets are sold out?"}],"l32":[{"t":"فكرة رئيسية","q":"What is happening for Anna today?","o":["Her first children's show is on television","She is meeting a new partner","She is traveling to another country","She is starting a new job"],"a":0,"e":"My first children's show is on television."},{"t":"تفصيل","q":"What does Mindy's name mean?","o":["Massive Information Navigation Device for you","My Intelligent Navigation Device","Many Interesting New Discoveries","A machine that answers questions"],"a":0,"e":"My name means Massive Information Navigation Device for you."},{"t":"تفصيل","q":"What did Leila ask the show?","o":["How do you play baseball?","Where is the treehouse?","What do children eat?","How do you travel in time?"],"a":0,"e":"I'd like to know how do you play baseball?"},{"t":"استنتاج","q":"Why does Mindy's device cause a problem?","o":["It takes Anna to places that cannot answer the question","It stops working completely","It takes Anna to the wrong country","It makes Anna late for work"],"a":0,"e":"An ocean cannot teach us about baseball."}],"l34":[{"t":"فكرة رئيسية","q":"What does Anna need for the Halloween party?","o":["A costume","A ticket","A friend","A genie"],"a":0,"e":"I don't have a costume."},{"t":"تفصيل","q":"What is Anna's second costume?","o":["A genie","A rock star","A mind reader","A junior in college"],"a":1,"e":"I'm a rock star."},{"t":"تفصيل","q":"What does the first man Anna talks to study?","o":["Journalism","Medicine","Music","History"],"a":0,"e":"I study journalism."},{"t":"استنتاج","q":"Why does Anna decide not to be a genie?","o":["Reading minds is hard","The costume is too small","She does not like Halloween","Genie said no"],"a":0,"e":"I don't want to be a genie for Halloween."}],"l35":[{"t":"فكرة رئيسية","q":"What is Anna's job for the dinner party?","o":["Cooking the dinner","Doing the shopping","Cleaning the apartment","Inviting the guests"],"a":1,"e":"I am doing the shopping."},{"t":"تفصيل","q":"Which shopping list did Anna use?","o":["The dinner list on the refrigerator","The breakfast list from the counter","The list on the floor","The list in her bag"],"a":1,"e":"Anna, this is the shopping list for breakfast."},{"t":"تفصيل","q":"When will the guests arrive?","o":["In 30 minutes","In an hour","Tomorrow night","In 10 minutes"],"a":0,"e":"They arrive in 30 minutes."},{"t":"مفردات في السياق","q":"In the recording, \"ingredients\" are…","o":["the foods you need to cook a dish","the shops where you buy food","the list of guests","the meals you eat in the morning"],"a":0,"e":"Anna, please buy all the ingredients on the list."}],"l36":[{"t":"فكرة رئيسية","q":"What does Anna make for dinner?","o":["Peanut butter banana pancakes","A salad and bread","Shrimp and crabs","Pancake mix and coffee"],"a":0,"e":"Peanut butter banana pancakes."},{"t":"تفصيل","q":"Where does Anna put the flour?","o":["In the cabinet","In the refrigerator","Under the sink","On the counter"],"a":1,"e":"I put the flour inside the refrigerator."},{"t":"تفصيل","q":"Where does Anna put the eggs?","o":["In the refrigerator","In the cabinet under the sink","On the table","In the living room"],"a":1,"e":"The eggs are inside the cabinet under the sink."},{"t":"استنتاج","q":"What is the lesson's advice when a plan goes wrong?","o":["Change the plan","Call a friend","Buy more ingredients","Wait for help"],"a":0,"e":"When something goes wrong with your plan, just change the plan."}],"l37":[{"t":"فكرة رئيسية","q":"What are Anna and the visitor talking about?","o":["Living in the city or in the country","Looking for a lost bag","Working in a museum","Traveling to Boston"],"a":0,"e":"So, do you like living in the country or in the city?"},{"t":"تفصيل","q":"Where is the visitor from?","o":["A small town in the country","Boston","Washington, D.C.","Another country"],"a":0,"e":"I'm from a small town in the country."},{"t":"تفصيل","q":"Why does the visitor like the city?","o":["It has more culture and more jobs","The air is clean","People always say hello","It has more nature"],"a":0,"e":"It has more culture than the country."},{"t":"مفردات في السياق","q":"In the recording, \"rude\" means…","o":["not polite","very busy","very loud","not friendly to tourists only"],"a":0,"e":"I think city people are rude."}],"l38":[{"t":"فكرة رئيسية","q":"Who is coming to visit Anna?","o":["Her best friend from her hometown","Her boss from work","Her sister from the farm","A tourist from Boston"],"a":0,"e":"My best friend from my hometown is coming here to Washington, D.C."},{"t":"تفصيل","q":"How long until Penelope's train arrives?","o":["10 minutes","20 minutes","An hour","5 minutes"],"a":0,"e":"Her train arrives in 10 minutes."},{"t":"تفصيل","q":"What is Penelope's job?","o":["A turkey farmer","A teacher","An actress","A cook"],"a":0,"e":"You are the most famous turkey farmer I know."},{"t":"استنتاج","q":"Why does Anna say she is the luckiest woman in D.C.?","o":["She has a great apartment, work she loves and awesome friends","She is going to be in a movie","She is moving back to her hometown","She has a new roommate"],"a":0,"e":"I am the luckiest woman in Washington, D.C."}],"l39":[{"t":"فكرة رئيسية","q":"What problem does Anna have at the start?","o":["The wind messes up her hair","She is tired of her job","Her hair is too long","She cannot find her hat"],"a":0,"e":"And wind messes up my hair."},{"t":"تفصيل","q":"How much does one can of Hair Be Good cost?","o":["$10","$20","$2","$100"],"a":0,"e":"One can costs only $10."},{"t":"تفصيل","q":"What happened after Anna used the product?","o":["Her hair did not look good","Her hair looked fabulous","Nothing happened","The can was empty"],"a":0,"e":"Your hair does not look good."},{"t":"مفردات في السياق","q":"In the ad, \"inexpensive\" means…","o":["not expensive","very good","very new","hard to find"],"a":0,"e":"Hair Be Good works, and it's inexpensive."}],"l40":[{"t":"فكرة رئيسية","q":"What is Anna's New Year's resolution?","o":["To be an actor on the stage","To learn to sing","To write a play","To move to a new apartment"],"a":0,"e":"I want to be an actor on the stage."},{"t":"تفصيل","q":"What is the name of the show she auditions for?","o":["The Woods Are Alive","The Time Traveling Treehouse","Around the Corner","Tree Number 15"],"a":0,"e":"Today I will audition for a show called The Woods Are Alive."},{"t":"تفصيل","q":"What part does Anna get in the show?","o":["A tree","The director","A girl lost in the woods","The narrator"],"a":0,"e":"I'm a tree."},{"t":"استنتاج","q":"Why does the director give Anna the part of a tree?","o":["Her acting does not fit the other parts","She asked for that part","She is the tallest actor","She wrote the play"],"a":0,"e":"You know, Anna, I think I have the perfect part for you."}],"l41":[{"t":"فكرة رئيسية","q":"What does Ms. Weaver want to see?","o":["The audience numbers go up","Anna write a new show","The team take a vacation","A new chart of the office"],"a":0,"e":"I want to see these numbers go up and up and up."},{"t":"تفصيل","q":"What did the chart show when Anna first looked at it?","o":["The audience is going down","The audience is big","The audience is the same","The audience is not on the chart"],"a":0,"e":"Your audience is going down, down, down."},{"t":"استنتاج","q":"Why was the chart wrong?","o":["It was upside down","It was from last year","It was a different show","The numbers were not counted"],"a":0,"e":"Weaver, I think the chart is upside down."},{"t":"تفصيل","q":"Which idea poster does Ms. Weaver like best?","o":["Teamwork works best with a team","Working hard looks hard","If at first you succeed, you will be a success","Cats are a popular pet"],"a":0,"e":"Teamwork works best with a team."}],"l42":[{"t":"فكرة رئيسية","q":"What is Anna telling the reporter?","o":["What she saw during a crime","How she got her new job","Where she works","Why she was late for lunch"],"a":0,"e":"Anna, what did you see and what happened to your arm?"},{"t":"تفصيل","q":"What were the robbers doing?","o":["Grabbing a woman's bag","Stealing a bus","Hitting people with an umbrella","Running into an office"],"a":0,"e":"Two robbers were grabbing her bag."},{"t":"تفصيل","q":"How did Anna really hurt her arm?","o":["In a vending machine buying chips","While running after the bus","When someone stepped on her arm","While fighting the robbers"],"a":0,"e":"You hurt your arm in a vending machine buying a bag of chips?"},{"t":"تفصيل","q":"Why were the robbers kicked off the bus?","o":["They did not pay","They were yelling","They had a stolen bag","The police stopped the bus"],"a":0,"e":"They didn't pay."}],"l43":[{"t":"فكرة رئيسية","q":"What did Anna lose?","o":["Her wallet","Her ukulele","Her metro card only","Her phone"],"a":0,"e":"Oh no, I lost my wallet."},{"t":"تفصيل","q":"What was Anna going to teach tonight?","o":["A ukulele class","A music show","An English class","A driving lesson"],"a":0,"e":"Tonight, I am teaching my ukulele class."},{"t":"تفصيل","q":"How much money does Anna ask Ashley for?","o":["$20","$10","$50","$2"],"a":0,"e":"Ashley, I was wondering, would you be able to come downtown and could you give me $20?"},{"t":"استنتاج","q":"What was her father's advice?","o":["Always have emergency money","Never ride the metro","Always carry a credit card","Ask friends for help"],"a":0,"e":"\"Always have emergency money.\" It's empty."}],"l44":[{"t":"فكرة رئيسية","q":"What is Anna fighting about with herself?","o":["Healthy food and junk food","Which supermarket to visit","Her friend Ashley","Her work at the office"],"a":0,"e":"But I know I should eat healthy food, so I fight with myself."},{"t":"تفصيل","q":"What does the web say about celery?","o":["It is 95% water","It is a kind of ice cream","It has a lot of sugar","It is full of cholesterol"],"a":0,"e":"Celery is 95% water, 100% not ice cream."},{"t":"تفصيل","q":"What does Anna finally buy?","o":["Her healthy food and her junk food","Only vegetables","Only donuts","Nothing at all"],"a":0,"e":"I am going to buy my healthy food and my junk food."},{"t":"مفردات في السياق","q":"In the recording, an \"aisle\" is…","o":["a walkway between shelves in a store","a kind of food","a shopping cart","a place where bread is baked"],"a":0,"e":"Take this cart to the frozen food aisle."}],"l46":[{"t":"فكرة رئيسية","q":"What is Anna making?","o":["A birthday gift for Marsha","A birthday cake","A shopping list","A new hat for work"],"a":0,"e":"I'll make her a gift."},{"t":"تفصيل","q":"What time is Marsha's birthday celebration?","o":["7:00 p.m.","7:00 a.m.","8:00 p.m.","6:00 p.m."],"a":0,"e":"We are celebrating at 7:00 p.m."},{"t":"تفصيل","q":"What does Anna borrow from Amelia?","o":["Her stapler","Her scissors","Her pen","Her tape"],"a":0,"e":"Amelia, may I borrow your stapler?"},{"t":"تفصيل","q":"What is Anna's gift?","o":["An office supply hat","A balloon","A box of pens","A new stapler"],"a":0,"e":"So, this is your own office supply hat."}],"l47":[{"t":"فكرة رئيسية","q":"What is Pete doing when Anna arrives?","o":["Fixing his car","Washing his car","Watching a video about cars","Buying a new car"],"a":0,"e":"Right now, I am fixing my car."},{"t":"تفصيل","q":"How many lessons does the video course have?","o":["450","45","10","15"],"a":0,"e":"450."},{"t":"تفصيل","q":"What had Pete done with the spark plugs?","o":["He took out the extra ones","He bought new ones","He broke them","He put them in the wrong place"],"a":0,"e":"I know that, Anna, but there were too many spark plugs in there, so I took out the extra ones."},{"t":"استنتاج","q":"Why would the car not start?","o":["It was out of gas","The engine was broken","The key was wrong","The spark plugs were new"],"a":0,"e":"You are out of gas."}],"l48":[{"t":"فكرة رئيسية","q":"Who does Anna meet in this lesson?","o":["A tourist named Jean from Boston","A museum guide","A zoo keeper","Her old friend from the farm"],"a":0,"e":"I've just flown in from Boston."},{"t":"تفصيل","q":"Which place does Anna suggest for sculptures?","o":["The Sculpture Garden","The Museum of the American Indian","The U.S. Botanic Gardens","The zoo"],"a":0,"e":"I like the Sculpture Garden."},{"t":"تفصيل","q":"Why has Anna never been to the zoo?","o":["She grew up on a farm","She does not like animals","The zoo is far away","She has no time"],"a":0,"e":"I grew up on a farm, Jean."},{"t":"استنتاج","q":"What did Jean help Anna do?","o":["See more of her own city","Find a new apartment","Get a job at a museum","Learn about American Indian culture"],"a":0,"e":"Jean, the tourist, helped me see more of my city."}],"l49":[{"t":"فكرة رئيسية","q":"What is Anna's mission?","o":["To learn about spying for a new show","To buy spy things for a museum","To find a secret air duct","To meet a real spy"],"a":0,"e":"I want you to learn all you can about spying."},{"t":"تفصيل","q":"What is Anna's code name?","o":["Agent Flamingo","Agent Peacock","Agent Eagle","Agent Secret"],"a":0,"e":"This is Agent Flamingo reporting for duty."},{"t":"تفصيل","q":"What is Ms. Weaver's code name?","o":["Agent Peacock","Agent Flamingo","Agent Secret","Agent Sparrow"],"a":0,"e":"Yes, Agent Peacock."},{"t":"استنتاج","q":"What was Ms. Weaver's last mission for Anna?","o":["Bringing her lunch","Cracking a code","Sneaking down an air duct","Being in good shape"],"a":0,"e":"Yummy, you brought my lunch."}],"l50":[{"t":"فكرة رئيسية","q":"What is Anna doing at Georgetown?","o":["Going back to school","Teaching a class","Writing a report about universities","Visiting a friend"],"a":0,"e":"I am going back to school."},{"t":"تفصيل","q":"How long has the student been studying at Georgetown?","o":["Since 2015","Since 2019","For 10 minutes","Since last year"],"a":0,"e":"I've been studying here since 2015."},{"t":"تفصيل","q":"What is Anna's report about?","o":["Violins in the city","Violence in the city","The history of Georgetown","Snowstorms in D.C."],"a":0,"e":"Here is my report on violins in the city."},{"t":"استنتاج","q":"Why does the class react to Anna's report?","o":["The topic was violence, not violins","Anna did not bring her draft","The professor was late","Anna spoke too softly"],"a":0,"e":"If we put a violin in the hands of every child Anna, the topic is violence in the city."}],"l51":[{"t":"فكرة رئيسية","q":"What is Anna's goal?","o":["To run a marathon and maybe win a medal","To raise money for a charity","To train with Ashley every day","To watch a marathon"],"a":0,"e":"I want to challenge myself in a marathon and maybe win a medal."},{"t":"تفصيل","q":"How long had Anna been training?","o":["An hour and 7 minutes","Seven days","A week","Two hours"],"a":0,"e":"I've been training for an hour No, an hour and 7 minutes."},{"t":"تفصيل","q":"Why can't Anna enter the race?","o":["The race is for children","The race is full","She has no ticket","She is too slow"],"a":0,"e":"Ma'am, this race is for children."},{"t":"استنتاج","q":"What does Anna decide to do instead?","o":["Help raise money for sick children","Run in another marathon","Train with Ashley","Give up running"],"a":0,"e":"Well, you could help us with our goal, which is to raise money for sick children."}],"l52":[{"t":"فكرة رئيسية","q":"What is Anna's big news?","o":["She will be acting in three movies","She is moving to Hollywood","She has a new job in television","She is getting married"],"a":0,"e":"Kelly, I will be acting in three movies."},{"t":"تفصيل","q":"What is the first kind of movie Anna will act in?","o":["A science fiction movie","A romantic comedy","An action movie","A children's show"],"a":0,"e":"Well, the first is a science fiction movie."},{"t":"تفصيل","q":"Will Anna move to Hollywood?","o":["No, she will make the movies and come back","Yes, she is moving there","Only for one year","She has not decided"],"a":0,"e":"I'll make the movies and then come back."},{"t":"استنتاج","q":"What did Anna have to do to prepare for the play?","o":["Find out what it was like to be a tree in the world","Learn to act in movies","Write a new show","Interview the director"],"a":0,"e":"To prepare for your play, I had to find out what it was like to be a tree in the world."}]};

  function fmtDur(s) {
    s = Math.round(s || 0);
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function renderVOA() {
    if (location.hash.indexOf('#/step/listening') !== 0) return;
    if (document.getElementById('st-voa')) return;
    var app = document.getElementById('app');
    if (!app || !app.innerHTML) return;
    var box = document.createElement('div');
    box.id = 'st-voa';
    box.className = 'st-sec';
    var h = '<h3>تسجيلات استماع VOA Learning English</h3>' +
      '<p class="sub">' + VOA.length + ' تسجيل بصوت بشري حقيقي، منها ' + Object.keys(VQ).length + ' مقطعاً بأسئلة بنمط ستيب (' + (function(){var n=0;for(var z in VQ)n+=VQ[z].length;return n;})() + ' سؤالاً) مع مفتاح إجابة موثّق من التفريغ. ' +
      'المصدر: <a href="https://learningenglish.voanews.com" target="_blank" rel="noopener">learningenglish.voanews.com</a> — ' +
      'ملك عام (public domain)، مسموح إعادة النشر بشرط ذكر المصدر.</p>' +
      '<div class="st-grid2">';
    for (var i = 0; i < VOA.length; i++) {
      var v = VOA[i];
      var mk = (v[0].match(/voa-(l\d+)/) || [])[1] || '';
      var qs = VQ[mk] || [];
      var qh = '';
      for (var qi = 0; qi < qs.length; qi++) {
        var q = qs[qi], oh = '';
        for (var oi = 0; oi < q.o.length; oi++) {
          oh += '<button type="button" class="st-opt" data-i="' + oi + '">' + esc(q.o[oi]) + '</button>';
        }
        qh += '<div class="st-q" data-a="' + q.a + '">' +
          '<p class="st-qq"><span class="st-chip">' + esc(q.t) + '</span></p>' +
          '<p class="st-qt" dir="ltr">' + esc(q.q) + '</p>' +
          '<div class="st-opts">' + oh + '</div>' +
          '<p class="st-fb"></p>' +
          '<p class="st-ev"><span class="st-evl">الجملة المصدر:</span> <span dir="ltr">' + esc(q.e) + '</span></p></div>';
      }
      h += '<div class="st-item"><h4><span class="st-ttl" dir="ltr">' + esc(v[1]) + '</span></h4>' +
        '<p>' + esc(v[2]) + ' · مبتدئ · ' + fmtDur(v[3]) + '</p>' +
        '<div class="st-audio"><audio controls preload="none" src="' + VOA_BASE + esc(v[0]) + '"></audio></div>' +
        (qs.length ? '<details class="st-qz"><summary>اختبر نفسك — ' + qs.length + ' أسئلة</summary>' + qh + '</details>'
                   : '<p class="st-ev">الأسئلة قيد الإعداد لهذا المقطع.</p>') +
        '</div>';
    }
    h += '</div>' +
      '<p class="sub">الكتالوج الكامل مع فلتر الأنماط: ' +
      '<a href="' + VOA_BASE + 'index.html" target="_blank" rel="noopener">صفحة تسجيلات VOA</a> · ' +
      'وكل التسجيلات من VOA Learning English (ملك عام).</p>' +
      '<style>.st-ttl{unicode-bidi:isolate}.st-qz{margin-top:10px;border-top:1px dashed #cbd5e1;padding-top:8px}' +
      '.st-qz summary{cursor:pointer;font-weight:700;color:#0f766e}' +
      '.st-q{margin:10px 0 14px}.st-qq{margin:0 0 2px}' +
      '.st-qt{margin:0 0 6px;font-weight:600;line-height:1.55;font-size:14px;direction:ltr;text-align:left}' +
      '.st-chip{display:inline-block;background:#e0f2f1;color:#0f766e;border-radius:10px;padding:1px 8px;font-size:12px;margin-inline-end:6px}' +
      '.st-opts{display:flex;flex-direction:column;gap:6px}' +
      '.st-opt{direction:ltr;text-align:left;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:7px 10px;cursor:pointer;font:inherit;font-size:14px}' +
      '.st-opt.ok{background:#dcfce7;border-color:#16a34a}.st-opt.no{background:#fee2e2;border-color:#dc2626}' +
      '.st-fb{margin:6px 0 0;font-size:13px;font-weight:700}.st-ev{margin:4px 0 0;font-size:12px;color:#64748b;display:none}' +
      '.st-ev span[dir=ltr]{direction:ltr;unicode-bidi:isolate}' +
      '.st-q.done .st-ev{display:block}</style>';
    box.innerHTML = h;
    if (!box.dataset.bound) {
      box.dataset.bound = '1';
      box.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.st-opt') : null;
        if (!b) return;
        var qd = b.closest('.st-q');
        if (!qd || qd.classList.contains('done')) return;
        var ans = parseInt(qd.getAttribute('data-a'), 10);
        var pick = parseInt(b.getAttribute('data-i'), 10);
        var opts = qd.querySelectorAll('.st-opt');
        for (var i = 0; i < opts.length; i++) {
          if (i === ans) opts[i].classList.add('ok');
        }
        var fb = qd.querySelector('.st-fb');
        if (pick === ans) { fb.textContent = 'إجابة صحيحة ✓'; fb.style.color = '#16a34a'; }
        else { b.classList.add('no'); fb.textContent = 'إجابة غير صحيحة ✗ — الإجابة الصحيحة مظللة بالأخضر'; fb.style.color = '#dc2626'; }
        qd.classList.add('done');
      });
    }
    app.appendChild(box);
  }

  /* ---------------- short answer drill ---------------- */

  var SHORT = null;

  var ARD = '٠١٢٣٤٥٦٧٨٩';

  function norm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    s = s.replace(/[٠-٩]/g, function (c) { return String(ARD.indexOf(c)); });
    s = s.replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
    s = s.replace(/[^a-z0-9\u0600-\u06FF ]+/g, ' ');
    s = s.replace(/\b(the|a|an)\b/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  function bigrams(s) {
    var out = {};
    for (var i = 0; i < s.length - 1; i++) {
      var g = s.substr(i, 2);
      out[g] = (out[g] || 0) + 1;
    }
    return out;
  }

  function dice(a, b) {
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return a === b ? 1 : 0;
    var A2 = bigrams(a), B2 = bigrams(b), inter = 0, total = 0, g;
    for (g in A2) { if (B2[g]) inter += Math.min(A2[g], B2[g]); total += A2[g]; }
    for (g in B2) total += B2[g];
    return (2 * inter) / total;
  }

  function judge(userText, keyText) {
    var u = norm(userText), kk = norm(keyText);
    if (!u) return { ok: false, near: false };
    if (u === kk) return { ok: true, near: true };
    if (kk.length >= 4 && (u.indexOf(kk) >= 0 || kk.indexOf(u) >= 0) && Math.abs(u.length - kk.length) <= Math.max(12, kk.length * 0.5)) {
      return { ok: true, near: true };
    }
    var d = dice(u, kk);
    if (d >= 0.86) return { ok: true, near: true };
    if (d >= 0.66) return { ok: false, near: true };
    return { ok: false, near: false };
  }

  var SA = { area: 'all', list: [], idx: 0, answered: {}, picked: null };

  function saBuild() {
    var all = (SHORT && SHORT.items) || [];
    SA.list = all.filter(function (x) { return SA.area === 'all' || x.a === SA.area; });
    SA.idx = 0;
    SA.picked = null;
  }

  function saPaint() {
    var box = document.getElementById('st-short-body');
    if (!box) return;
    var it = SA.list[SA.idx];
    if (!it) { box.innerHTML = '<p class="sub">مفيش أسئلة في القسم ده.</p>'; return; }
    var pas = it.p ? (SHORT.passages || {})[it.p] : '';
    var rec = SA.answered[it.id];
    var h = '<p class="sub">السؤال ' + (SA.idx + 1) + ' من ' + SA.list.length + '</p>';
    if (pas) h += '<div class="st-passage"><p>' + esc(pas) + '</p></div>';
    h += '<div class="st-sec"><h3>' + esc(it.q) + '</h3>';
    h += '<input id="st-sa-input" type="text" dir="auto" style="width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;font:inherit;margin:10px 0" placeholder="اكتب إجابتك بالإنجليزي هنا" value="' + (rec ? esc(rec.user) : '') + '">';
    h += '<div class="st-actions"><button class="st-btn" id="st-sa-check">تحقّق</button>' +
      '<button class="st-btn ghost" id="st-sa-next">التالي</button>' +
      '<button class="st-btn soft" id="st-sa-show">ورّيني الإجابة</button></div>';
    if (rec) {
      var cls = rec.ok ? 'st-tag' : 'st-tag';
      h += '<div class="st-sec" style="margin-top:12px">' +
        '<p><strong>' + (rec.ok ? 'إجابة صحيحة ✓' : (rec.near ? 'قريب… راجع الإجابة' : 'مش صح')) + '</strong></p>' +
        '<p class="sub">الإجابة الصح: <span dir="ltr">' + esc(it.k) + '</span></p></div>';
    }
    h += '</div>';
    box.innerHTML = h;
    var inp = document.getElementById('st-sa-input');
    if (inp) {
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('st-sa-check').click(); });
    }
    document.getElementById('st-sa-check').addEventListener('click', function () {
      var v = (document.getElementById('st-sa-input').value || '').trim();
      if (!v) return;
      var r = judge(v, it.k);
      SA.answered[it.id] = { user: v, ok: r.ok, near: r.near };
      saPaint();
    });
    document.getElementById('st-sa-show').addEventListener('click', function () {
      var v = (document.getElementById('st-sa-input').value || '').trim();
      if (!SA.answered[it.id]) SA.answered[it.id] = { user: v, ok: false, near: false };
      saPaint();
    });
    document.getElementById('st-sa-next').addEventListener('click', function () {
      if (SA.idx + 1 >= SA.list.length) { SA.idx = 0; } else { SA.idx++; }
      saPaint();
    });
  }

  function renderShort() {
    if (location.hash.indexOf('#/step/practice') !== 0) return;
    if (document.getElementById('st-short')) return;
    var app = document.getElementById('app');
    if (!app || !app.innerHTML || !SHORT) return;
    saBuild();
    var box = document.createElement('div');
    box.id = 'st-short';
    box.className = 'st-sec';
    var h = '<h3>بنك الأسئلة — إجابة قصيرة</h3>' +
      '<p class="sub">' + (SHORT.items || []).length + ' سؤال من نماذج STEP: اكتب إجابتك، والتصحيح بمطابقة تقريبية، والإجابة الصح تظهر بعد الإجابة.</p>' +
      '<div class="st-actions" style="margin-bottom:8px">' +
      '<button class="st-btn' + (SA.area === 'all' ? '' : ' ghost') + '" data-sa="all">كل الأقسام</button>' +
      '<button class="st-btn' + (SA.area === 'read' ? '' : ' ghost') + '" data-sa="read">فهم المقروء</button>' +
      '<button class="st-btn' + (SA.area === 'grammar' ? '' : ' ghost') + '" data-sa="grammar">التراكيب النحوية</button>' +
      '</div><div id="st-short-body"></div>';
    box.innerHTML = h;
    app.appendChild(box);
    [].forEach.call(box.querySelectorAll('[data-sa]'), function (b) {
      b.addEventListener('click', function () {
        SA.area = b.getAttribute('data-sa');
        saBuild();
        [].forEach.call(box.querySelectorAll('[data-sa]'), function (x) {
          x.className = 'st-btn' + (x.getAttribute('data-sa') === SA.area ? '' : ' ghost');
        });
        saPaint();
      });
    });
    saPaint();
  }

  /* ---------------- loading ---------------- */

  function loadBank() {
    if (!S.bankItems) S.bankItems = [];
    if (!S.drillIds) S.drillIds = [];
    var have = {}, seen = {}, i;
    for (i = 0; i < S.bankItems.length; i++) have[S.bankItems[i].id] = 1;
    for (i = 0; i < S.drillIds.length; i++) seen[S.drillIds[i]] = 1;
    fetch(BASE + 'step-bank.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var items = (d && d.items) || [], added = 0;
        for (var n = 0; n < items.length; n++) {
          var it = items[n];
          if (have[it.id]) continue;
          S.bankItems.push(it);
          if (!seen[it.id]) { S.drillIds.push(it.id); seen[it.id] = 1; }
          added++;
        }
        if (added) { try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} }
      })
      .catch(function () {});
  }

  function loadShort() {
    fetch(BASE + 'step-short.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        SHORT = d;
        if (location.hash.indexOf('#/step/practice') === 0) {
          var old = document.getElementById('st-short');
          if (old) old.remove();
          renderShort();
        }
      })
      .catch(function () {});
  }

  function onRoute() {
    setTimeout(renderRecs, 60);
    setTimeout(renderVOA, 70);
    setTimeout(renderShort, 80);
  }

  window.addEventListener('hashchange', onRoute);

  function boot() {
    loadBank();
    loadShort();
    setTimeout(renderRecs, 300);
    setTimeout(renderVOA, 310);
    setTimeout(renderShort, 320);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
