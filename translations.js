// Each pair contains English first, then Khmer.
const messages = [
  [
    "Hey, LyMey ♡",
    "សួស្តី LyMey ♡"
  ],
  [
    "I’m a little late, so I made you something you can keep.",
    "ខ្ញុំមកយឺតបន្តិចហើយ ទើបចង់ធ្វើកាដូមួយឲ្យ LyMey ទុកជាអនុស្សាវរីយ៍។"
  ],
  [
    "Open it whenever you need a smile.",
    "ពេលណាចង់ញញឹមបន្តិច បើកមើលបានណា។"
  ],
  [
    "Open your gift",
    "បើកកាដូ"
  ],
  [
    "Happy belated birthday, LyMey ♡",
    "រីករាយថ្ងៃកំណើតយឺតបន្តិចណា LyMey ♡"
  ],
  [
    "Sorry I missed December 3rd, pretty girl. I hope this year brings you more confidence, fewer worries and lots of little moments you’ll want to remember.\nI hope you find good people and new opportunities along the way. Most of all, I hope you’re proud of who you’re becoming.",
    "សុំទោសណាស្រីស្អាត ដែលខ្ញុំខកខានមិនបានជូនពរនៅថ្ងៃទី ៣ ខែធ្នូ។ សូមឲ្យឆ្នាំនេះ LyMey កាន់តែជឿជាក់លើខ្លួនឯង មិនសូវមានរឿងបារម្ភ ហើយមានអនុស្សាវរីយ៍ល្អៗច្រើន។\nសូមឲ្យអ្នកបានជួបមនុស្សល្អៗ និងឱកាសថ្មីៗ។ សំខាន់បំផុត ខ្ញុំសង្ឃឹមថាអ្នកមានមោទនភាពចំពោះខ្លួនឯង។"
  ],
  [
    "One wish for your future",
    "ពាក្យជូនពរសម្រាប់ថ្ងៃអនាគត"
  ],
  [
    "To my favorite Grade 12 student ♡",
    "ជូនសិស្សថ្នាក់ទី ១២ ដែលខ្ញុំចូលចិត្តជាងគេ ♡"
  ],
  [
    "I know Grade 12 can feel like a lot. Take it one lesson at a time. I hope all those early mornings pay off and you get the Bac II grade you’ve been working for.\nWhatever the result, be proud of how far you’ve come. I’m rooting for you every step of the way.",
    "ខ្ញុំដឹងថាថ្នាក់ទី ១២ មិនងាយស្រួលទេ។ រៀនមួយមេរៀនម្តងៗណា។ សូមឲ្យការខំក្រោករៀនពីព្រលឹមទទួលបានផលល្អ ហើយប្រឡងបាក់ឌុបជាប់បាននិទ្ទេសដូចបំណង។\nទោះលទ្ធផលយ៉ាងណា ក៏ត្រូវមានមោទនភាពដែលខ្លួនបានខំមកដល់ត្រង់នេះ។ ខ្ញុំតែងតែលើកទឹកចិត្តអ្នកជានិច្ច។"
  ],
  [
    "Future graduate ♡",
    "អនាគតម្ចាស់សញ្ញាបត្រ ♡"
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
    "A little note for you",
    "សំបុត្រខ្លីមួយជូន LyMey"
  ],
  [
    "I really enjoy talking to you. Thank you for making time for me, even on busy days.\nTake care of yourself, too. Eat well, get some sleep and give yourself a break when you need one.",
    "ខ្ញុំពិតជាចូលចិត្តនិយាយជាមួយ LyMey។ អរគុណដែលតែងតែឆ្លៀតពេលឲ្យខ្ញុំ ទោះជារវល់ក៏ដោយ។\nថែខ្លួនផងណា។ ញ៉ាំបាយឲ្យទៀងពេល គេងឲ្យគ្រប់ ហើយហត់ក៏សម្រាកខ្លះទៅ។"
  ],
  [
    "With care, Voath ♡",
    "ពី Voath ♡"
  ],
  [
    "Two favorites ♡",
    "រូបពីរដែលខ្ញុំចូលចិត្ត ♡"
  ],
  [
    "Pink really suits you.",
    "ពណ៌ផ្កាឈូកសមនឹងអ្នកណាស់។"
  ],
  [
    "That wink made me smile.",
    "ឃើញអ្នកញាក់ភ្នែកបែបនេះ ខ្ញុំក៏ញញឹមតាម។"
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
    "Make a wish, LyMey.",
    "ផ្សងប្រាថ្នាមួយណា LyMey។"
  ],
  [
    "Close your eyes for a second. This one’s just for you.",
    "បិទភ្នែកមួយភ្លែតណា។ បំណងនេះសម្រាប់តែអ្នកប៉ុណ្ណោះ។"
  ],
  [
    "Blow out the candle",
    "ផ្លុំពន្លត់ទៀន"
  ],
  [
    "I hope it comes true.",
    "សូមឲ្យបំណងនោះក្លាយជាការពិត។"
  ],
  [
    "If it takes time, keep going. I’m cheering for you.",
    "ទោះត្រូវចំណាយពេលយូរបន្តិច ក៏កុំបោះបង់ណា។ ខ្ញុំនៅចាំលើកទឹកចិត្តអ្នក។"
  ],
  [
    "I hope you earn enough to take your family on trips, treat yourself and still have plenty left over. ♡",
    "សូមឲ្យអ្នករកលុយបានច្រើន នាំគ្រួសារដើរលេង ទិញអ្វីដែលខ្លួនចូលចិត្ត ហើយនៅសល់លុយសន្សំច្រើនទៀត។ ♡"
  ],
  [
    "I like how a little chat with you can turn my whole day around.",
    "ខ្ញុំចូលចិត្តត្រង់ថា គ្រាន់តែបាននិយាយជាមួយអ្នកបន្តិច ក៏ធ្វើឲ្យខ្ញុំសប្បាយចិត្តពេញមួយថ្ងៃ។"
  ],
  [
    "Sometimes I see something funny and my first thought is, “I have to send this to LyMey.”",
    "ពេលខ្លះឃើញអីកំប្លែងបន្តិច រឿងដំបូងដែលខ្ញុំគិតគឺ «ត្រូវតែផ្ញើឲ្យ LyMey មើលហើយ»។"
  ],
  [
    "Merry Christmas, LyMey 🎄",
    "រីករាយបុណ្យណូអែល LyMey 🎄"
  ],
  [
    "I hope the last few days of December are full of good food, long laughs and a little time to yourself.\nMay next year bring you new opportunities and take you a little closer to the life you want.",
    "សូមឲ្យប៉ុន្មានថ្ងៃចុងក្រោយនៃខែធ្នូនេះ មានអាហារឆ្ងាញ់ៗ សំណើចច្រើន ហើយមានពេលសម្រាប់ខ្លួនឯងខ្លះផង។\nសូមឲ្យឆ្នាំក្រោយនាំឱកាសថ្មីៗមកឲ្យអ្នក ហើយនាំអ្នកកាន់តែជិតជីវិតដែលអ្នកប្រាថ្នា។"
  ],
  [
    "Save a little Christmas cake for me?",
    "ទុកនំខេកណូអែលឲ្យខ្ញុំមួយដុំផងបានអត់?"
  ],
  [
    "One last thing, LyMey.",
    "រឿងចុងក្រោយមួយទៀតណា LyMey។"
  ],
  [
    "You don’t have to be perfect or make everyone happy. Keep the people who let you be yourself close, and be as kind to yourself as you are to them.\nI’m glad I got to know you. I could’ve sent a text, but I wanted you to have something you could keep.",
    "អ្នកមិនចាំបាច់ល្អឥតខ្ចោះ ឬផ្គាប់ចិត្តមនុស្សគ្រប់គ្នាទេ។ នៅក្បែរមនុស្សដែលឲ្យអ្នកធ្វើជាខ្លួនឯង ហើយចេះថ្នាក់ថ្នមខ្លួនឯងដូចដែលអ្នកធ្វើចំពោះគេផង។\nខ្ញុំសប្បាយចិត្តដែលបានស្គាល់ LyMey។ តាមពិតគ្រាន់តែផ្ញើសារមួយក៏បាន តែខ្ញុំចង់ឲ្យអ្នកមានកាដូមួយទុកជាអនុស្សាវរីយ៍។"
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
