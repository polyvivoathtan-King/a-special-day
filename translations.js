// Each pair contains English first, then Khmer.
const messages = [
  [
    "Hey, LyMey ♡",
    "សួស្តី LyMey ♡"
  ],
  [
    "I know I'm a little late, but I wanted to do something a little different for you.",
    "ដឹងថាយឺតបន្តិចហើយ តែលើកនេះខ្ញុំចង់ធ្វើអ្វីប្លែកបន្តិចជូន LyMey។"
  ],
  [
    "Something you can come back to whenever you need a little smile.",
    "ពេលណាចង់ញញឹមបន្តិច អាចត្រឡប់មកបើកមើលម្តងទៀតបានណា។"
  ],
  [
    "I made this for you",
    "ខ្ញុំធ្វើនេះជូនអ្នក"
  ],
  [
    "Happy Belated Birthday, LyMey 🤍",
    "រីករាយថ្ងៃកំណើតយឺតបន្តិចណា LyMey 🤍"
  ],
  [
    "Sorry for being late, pretty girl.\nI hope this new chapter of your life brings you more happiness, more confidence, more beautiful memories and fewer things to worry about.\nI hope you get to experience all the little things you've been looking forward to.\nMay you always be surrounded by genuine people, good opportunities and reasons to smile.\nAnd most importantly, I hope you grow into someone you're genuinely proud of.",
    "សុំទោសផងដែលខ្ញុំជូនពរយឺតណា ស្រីស្អាត។\nសូមឲ្យឆ្នាំថ្មីនៃជីវិតនេះ នាំមកឲ្យ LyMey នូវសុភមង្គល ទំនុកចិត្តលើខ្លួនឯង និងអនុស្សាវរីយ៍ល្អៗកាន់តែច្រើន ហើយមានរឿងត្រូវបារម្ភកាន់តែតិច។\nសង្ឃឹមថាអ្នកនឹងបានជួបរឿងតូចៗទាំងអស់ដែលអ្នកទន្ទឹងរង់ចាំ។\nសូមឲ្យអ្នកបានជួបមនុស្សស្មោះត្រង់ មានឱកាសល្អៗ និងមានរឿងឲ្យញញឹមជានិច្ច។\nសំខាន់បំផុត ខ្ញុំសង្ឃឹមថាអ្នកនឹងធំឡើងក្លាយជាមនុស្សម្នាក់ដែលអ្នកពិតជាមានមោទនភាពចំពោះខ្លួនឯង។"
  ],
  [
    "There's something else I want to tell you.",
    "មានរឿងមួយទៀតចង់ប្រាប់"
  ],
  [
    "To my favorite Grade 12 student ♡",
    "ជូនសិស្សថ្នាក់ទី ១២ ដែលខ្ញុំចូលចិត្តជាងគេ ♡"
  ],
  [
    "I know Grade 12 isn't easy.\nThere will be days when you're tired, stressed or worried about whether you're doing enough.\nBut I hope you remember that you don't have to figure everything out at once.\nTake your time, keep learning and believe in what you're capable of.\nI really hope you pass your Bac II examination with the grade you've been dreaming of.\nI hope all those hours of studying, all the early mornings and all the effort you put in will be worth it.\nStudy hard, but please remember to rest too.\nYour health, your happiness and your peace of mind are just as important as your results.\nAnd whatever happens, I hope you're proud of yourself for how far you've come.\nI'm rooting for you, LyMey.",
    "ខ្ញុំដឹងថារៀនថ្នាក់ទី ១២ មិនងាយស្រួលទេ។\nថ្ងៃខ្លះអ្នកប្រហែលជាហត់ តានតឹង ឬបារម្ភថាខ្លួនឯងខំប្រឹងគ្រប់គ្រាន់ហើយឬនៅ។\nចាំណា អ្នកមិនចាំបាច់រកចម្លើយឲ្យគ្រប់រឿងក្នុងពេលតែមួយទេ។\nធ្វើបន្តិចម្តងៗ បន្តរៀន ហើយជឿជាក់លើសមត្ថភាពខ្លួនឯង។\nខ្ញុំជូនពរឲ្យ LyMey ប្រឡងបាក់ឌុបជាប់ ទទួលបាននិទ្ទេសដែលខ្លួនស្រមៃចង់បាន។\nសង្ឃឹមថាពេលវេលាដែលអ្នកចំណាយលើការរៀន ការក្រោកពីព្រលឹម និងការខិតខំទាំងអស់ នឹងផ្តល់លទ្ធផលល្អសមនឹងការប្រឹងប្រែងរបស់អ្នក។\nខំរៀនណា តែកុំភ្លេចសម្រាកផង។\nសុខភាព ភាពសប្បាយរីករាយ និងភាពស្ងប់ក្នុងចិត្តរបស់អ្នក ក៏សំខាន់ដូចលទ្ធផលប្រឡងដែរ។\nទោះលទ្ធផលយ៉ាងណា សង្ឃឹមថាអ្នកមានមោទនភាពដែលបានដើរមកដល់ត្រង់នេះ។\nខ្ញុំនៅចាំលើកទឹកចិត្ត LyMey ជានិច្ច។"
  ],
  [
    "Future successful girl in progress.",
    "ស្រីស្អាតកំពុងឈានទៅរកភាពជោគជ័យ"
  ],
  [
    "Tap for a little motivation",
    "ចុចទីនេះដើម្បីទទួលកម្លាំងចិត្ត"
  ],
  [
    "You've got this, pretty girl.",
    "ស្រីស្អាតធ្វើបានណា!"
  ],
  [
    "One lesson at a time. No need to rush.",
    "រៀនមួយមេរៀនម្តងៗ មិនបាច់ប្រញាប់ទេ។"
  ],
  [
    "A difficult day doesn't mean a bad future.",
    "ថ្ងៃនេះលំបាក មិនមែនមានន័យថាថ្ងៃមុខមិនល្អទេ។"
  ],
  [
    "Resting is part of studying too.",
    "ការសម្រាកក៏ជាផ្នែកមួយនៃការរៀនដែរ។"
  ],
  [
    "Don't underestimate yourself.",
    "កុំមើលស្រាលសមត្ថភាពខ្លួនឯងណា។"
  ],
  [
    "I hope you get that Grade A you're working for.",
    "សូមឲ្យបាននិទ្ទេស A ដូចដែលអ្នកខំប្រឹងចង់បានណា។"
  ],
  [
    "Your future self will thank you.",
    "ថ្ងៃក្រោយអ្នកនឹងអរគុណខ្លួនឯងចំពោះការខំប្រឹងថ្ងៃនេះ។"
  ],
  [
    "I'm proud of you for trying.",
    "ខ្ញុំមានមោទនភាពចំពោះការខិតខំរបស់អ្នក។"
  ],
  [
    "Drink some water before studying again.",
    "ផឹកទឹកបន្តិចសិន ចាំបន្តរៀនទៀតណា។"
  ],
  [
    "You can do it. I believe in you.",
    "អ្នកធ្វើបាន។ ខ្ញុំជឿជាក់លើអ្នក។"
  ],
  [
    "Just a few things I hope you remember.",
    "មានរឿងពីរបីដែលខ្ញុំចង់ឲ្យអ្នកចងចាំ។"
  ],
  [
    "Please take good care of yourself.\nEat properly, drink enough water and don't stay up too late every night.\nDon't be too hard on yourself when things don't go the way you planned.\nYou don't always have to be strong. It's okay to have bad days, to feel tired and to take a little break.\nPlease don't lose yourself trying to make other people happy.\nDon't let someone's opinion make you question your worth, and don't give up on your dreams just because someone doesn't believe in you.\nChoose people who respect you, appreciate you and make you feel comfortable being yourself.\nProtect your peace, enjoy your youth and give yourself the same kindness you give others.\nThere's so much more waiting for you in life, and I genuinely hope you get to experience the best of it.\nYou deserve to be happy too.",
    "ថែខ្លួនឯងឲ្យបានល្អណា។\nញ៉ាំបាយឲ្យទៀងពេល ផឹកទឹកឲ្យគ្រប់ ហើយកុំចូលគេងយប់ជ្រៅពេករាល់ថ្ងៃ។\nបើមានរឿងមិនដូចបំណង កុំបន្ទោសខ្លួនឯងខ្លាំងពេក។\nអ្នកមិនចាំបាច់រឹងមាំគ្រប់ពេលទេ។ ថ្ងៃខ្លះមិនសូវល្អ មានអារម្មណ៍ហត់ ចង់សម្រាកបន្តិចក៏មិនអីដែរ។\nកុំបាត់បង់ភាពជាខ្លួនឯង ព្រោះតែចង់ផ្គាប់ចិត្តអ្នកដទៃ។\nកុំឲ្យសម្តីអ្នកដទៃធ្វើឲ្យអ្នកសង្ស័យពីតម្លៃខ្លួនឯង ហើយកុំបោះបង់ក្តីស្រមៃ គ្រាន់តែព្រោះមានអ្នកមិនជឿលើអ្នក។\nនៅក្បែរមនុស្សដែលគោរព ឲ្យតម្លៃ និងធ្វើឲ្យអ្នកអាចធ្វើជាខ្លួនឯងដោយស្រួលចិត្ត។\nរក្សាចិត្តឲ្យស្ងប់ រីករាយនឹងវ័យយុវវ័យ ហើយចេះស្រឡាញ់ថ្នាក់ថ្នមខ្លួនឯង ដូចដែលអ្នកធ្វើចំពោះអ្នកដទៃ។\nនៅមានរឿងជាច្រើនកំពុងរង់ចាំអ្នក ហើយខ្ញុំពិតជាសង្ឃឹមថាអ្នកនឹងបានជួបរឿងល្អៗបំផុត។\nអ្នកក៏សមនឹងទទួលបានសុភមង្គលដែរ។"
  ],
  [
    "Someone who's quietly cheering for you, Voath.",
    "ពីមនុស្សម្នាក់ដែលតែងលើកទឹកចិត្តអ្នកស្ងាត់ៗ Voath"
  ],
  [
    "Okay, can we talk about how pretty you are?",
    "សុំសួរបន្តិច ម៉េចក៏ស្អាតម្ល៉េះ?"
  ],
  [
    "This one deserves to be framed.",
    "រូបនេះគួរតែដាក់ស៊ុមហើយ។"
  ],
  [
    "Okay, you're actually really pretty.",
    "មើលទៅ ពិតជាស្អាតមែន។"
  ],
  [
    "I think this might be my favorite.",
    "ប្រហែលជាខ្ញុំចូលចិត្តរូបនេះជាងគេ។"
  ],
  [
    "Never mind, this one too.",
    "អត់ទេ រូបនេះក៏ចូលចិត្តដែរ។"
  ],
  [
    "How am I supposed to choose?",
    "បែបនេះឲ្យខ្ញុំជ្រើសមួយណាទៅ?"
  ],
  [
    "Your smile is really something.",
    "ស្នាមញញឹមនេះពិតជាពិសេសមែន។"
  ],
  [
    "Pretty without even trying.",
    "មិនបាច់ប្រឹងក៏ស្អាតដែរ។"
  ],
  [
    "I was supposed to be coding, by the way.",
    "តាមពិត ខ្ញុំគួរតែកំពុងសរសេរកូដ។"
  ],
  [
    "Someone's going to have a hard time competing with this smile.",
    "ពិបាករកអ្នកញញឹមស្អាតជាងនេះណាស់។"
  ],
  [
    "And yes, I went through all these pictures just to make this website.",
    "មែនហើយ ខ្ញុំមើលរូបទាំងនេះអស់ហើយ ដើម្បីធ្វើគេហទំព័រនេះ។"
  ],
  [
    "Wait, you haven't made a wish yet.",
    "ចាំបន្តិច អ្នកមិនទាន់ផ្សងប្រាថ្នាទេ។"
  ],
  [
    "Close your eyes for a moment and think about something you really want.",
    "បិទភ្នែកមួយភ្លែត ហើយនឹកដល់អ្វីមួយដែលអ្នកពិតជាចង់បាន។"
  ],
  [
    "Blow out the candles",
    "ផ្លុំពន្លត់ទៀន"
  ],
  [
    "I don't know what you wished for, but I really hope it happens.",
    "ខ្ញុំមិនដឹងថាអ្នកផ្សងអ្វីទេ តែខ្ញុំសង្ឃឹមថាវានឹងក្លាយជាការពិត។"
  ],
  [
    "And if it's something you've been working hard for, don't give up on it, okay?",
    "បើវាជាអ្វីដែលអ្នកខំប្រឹងធ្វើកន្លងមក កុំបោះបង់ណា។"
  ],
  [
    "I hope you become successful enough to give yourself the life you've always wanted and make your family proud.\nI hope you get to travel to beautiful places, buy the things you love and live a life that feels right for you.",
    "ខ្ញុំសង្ឃឹមថាអ្នកនឹងជោគជ័យ អាចរស់នៅតាមបែបដែលអ្នកតែងតែចង់បាន ហើយធ្វើឲ្យគ្រួសារមានមោទនភាព។\nសូមឲ្យអ្នកបានធ្វើដំណើរទៅកន្លែងស្អាតៗ ទិញអ្វីដែលអ្នកចូលចិត្ត និងរស់នៅតាមបែបដែលស័ក្តិសមនឹងអ្នក។"
  ],
  [
    "I like how talking to you can make an ordinary day feel a little better.\nAnd honestly, I think your smile is a little too cute sometimes.",
    "ខ្ញុំចូលចិត្តត្រង់ថា គ្រាន់តែបាននិយាយជាមួយអ្នក ថ្ងៃធម្មតាមួយក៏ល្អជាងមុនបន្តិចដែរ។\nនិយាយតាមត្រង់ ពេលខ្លះអ្នកញញឹមគួរឲ្យស្រឡាញ់ពេកហើយ។"
  ],
  [
    "Sometimes I see something funny and immediately think about sending it to you.\nI guess I just enjoy having you around a little more than I expected.",
    "ពេលខ្លះឃើញអីកំប្លែងបន្តិច ខ្ញុំនឹកចង់ផ្ញើទៅអ្នកភ្លាម។\nប្រហែលជាខ្ញុំចូលចិត្តមានអ្នកនៅក្បែរ លើសពីអ្វីដែលខ្ញុំគិតបន្តិចហើយ។"
  ],
  [
    "Merry Christmas, LyMey 🎄",
    "រីករាយបុណ្យណូអែល LyMey 🎄"
  ],
  [
    "I hope the remaining days of December are filled with good food, good memories and people who make you laugh.\nI hope the coming year brings you closer to your dreams, gives you more confidence and introduces you to beautiful opportunities.\nMay your worries become smaller, your happiness become greater and your efforts finally pay off.\nEnjoy your Christmas, take lots of pictures, eat something delicious and don't forget to save a little time for yourself.",
    "សូមឲ្យថ្ងៃដែលនៅសល់ក្នុងខែធ្នូនេះ មានអាហារឆ្ងាញ់ៗ អនុស្សាវរីយ៍ល្អៗ និងមនុស្សដែលធ្វើឲ្យអ្នកសើចសប្បាយ។\nសូមឲ្យឆ្នាំថ្មីនាំអ្នកឲ្យកាន់តែជិតក្តីស្រមៃ មានទំនុកចិត្តលើខ្លួនឯង និងបានជួបឱកាសល្អៗ។\nសូមឲ្យក្តីបារម្ភកាន់តែតិច សុភមង្គលកាន់តែច្រើន ហើយការខិតខំរបស់អ្នកទទួលបានផ្លែផ្កា។\nរីករាយថ្ងៃណូអែលណា ថតរូបឲ្យបានច្រើន ញ៉ាំអីឆ្ងាញ់ៗ ហើយកុំភ្លេចទុកពេលឲ្យខ្លួនឯងផង។"
  ],
  [
    "And hopefully, I'll still get to annoy you a little next year too.",
    "សង្ឃឹមថាឆ្នាំក្រោយ ខ្ញុំនៅតែអាចរំខាន LyMey លេងបន្តិចទៀត។"
  ],
  [
    "One last thing, LyMey.",
    "រឿងចុងក្រោយមួយទៀតណា LyMey។"
  ],
  [
    "I hope you know that you don't have to be perfect to be appreciated.\nYou don't have to achieve everything before you deserve to be happy.\nI hope you succeed in your studies, pass your Bac II examination, make your family proud and become the person you've always wanted to be.\nBut even while you're working toward all those things, please remember to enjoy being you.\nI genuinely enjoy talking to you, and I'm glad I got to know you.\nI could have simply sent you a birthday message.\nBut I thought you deserved something a little more special.\nSo here we are.",
    "អ្នកមិនចាំបាច់ល្អឥតខ្ចោះ ទើបមានអ្នកឲ្យតម្លៃទេ។\nអ្នកមិនចាំបាច់សម្រេចគ្រប់យ៉ាងសិន ទើបសមនឹងទទួលបានសុភមង្គលទេ។\nខ្ញុំជូនពរឲ្យអ្នកជោគជ័យក្នុងការសិក្សា ប្រឡងបាក់ឌុបជាប់ ធ្វើឲ្យគ្រួសារមានមោទនភាព ហើយក្លាយជាមនុស្សដែលអ្នកចង់ក្លាយជា។\nតែក្នុងពេលដែលអ្នកកំពុងខំប្រឹង កុំភ្លេចរីករាយនឹងការធ្វើជាខ្លួនឯងណា។\nខ្ញុំពិតជាចូលចិត្តនិយាយជាមួយអ្នក ហើយខ្ញុំសប្បាយចិត្តដែលបានស្គាល់អ្នក។\nតាមពិត ខ្ញុំអាចផ្ញើត្រឹមសារជូនពរថ្ងៃកំណើតមួយក៏បាន។\nតែខ្ញុំគិតថាអ្នកសមនឹងទទួលបានអ្វីដែលពិសេសជាងនេះបន្តិច។\nហ្នឹងហើយ ទើបមានកាដូនេះ។"
  ],
  [
    "Happy Birthday & Merry Christmas, LyMey ♡",
    "រីករាយថ្ងៃកំណើត និងបុណ្យណូអែល LyMey ♡"
  ],
  [
    "Made especially for you, Voath.",
    "ធ្វើជាពិសេសសម្រាប់អ្នក ពី Voath"
  ],
  [
    "One more time?",
    "ចង់មើលម្តងទៀតទេ?"
  ]
];
// Name, Khmer label, background hue and gift ribbon rotation
const themes = [
  ['Pink','ផ្កាឈូក',334,-69], ['Red','ក្រហម',355,-44], ['Peach','ប៉េស',18,-22],
  ['Gold','មាស',44,0], ['Lime','បៃតងខ្ចី',85,42], ['Emerald','បៃតង',145,95],
  ['Mint','បៃតងមីន',169,126], ['Sky','ផ្ទៃមេឃ',195,149], ['Blue','ខៀវ',218,176],
  ['Indigo','ខៀវចាស់',240,201], ['Lilac','ស្វាយខ្ចី',270,228], ['Orchid','ស្វាយ',302,256]
];
