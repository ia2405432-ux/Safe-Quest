const stages = [
  {
    id: 1,
    title: "الخصوصية أولًا",
    short: "احمِ معلوماتك الشخصية",
    icon: "🔐",
    color: "#6f86d7",
    lessonIcon: "🧑",
    intro: "قد يطلب منك الغرباء معلومات تبدو بسيطة، لكنها تكشف مكانك أو هويتك.",
    tips: [
      ["لا تشارك عنوانك أو رقمك", "الموقع والمفتاح والعنوان معلومات خاصة وينبغي ألا يراها الغرباء."],
      ["لا تنشر صورًا تكشف مكانك", "أوقف مشاركة الموقع وتأكد من خلفية الصورة."],
      ["اسأل شخصًا تثق به", "إذا شعرت بالحيرة، اخبر والدك أو معلمك أو شخصًا بالغًا موثوقًا."]
    ],
    action: "توقف، لا ترسل أي بيانات، وأخبر شخصًا بالغًا موثوقًا.",
    questions: [
      {
        scenario: "رسالة من شخص غريب تسأل: «أين تسكن؟ ارسل صورتك في المدرسة». ماذا تفعل؟",
        answers: ["أرسل عنواني بسرعة", "لا أرد وأبلغ شخصًا بالغًا", "أرسل صورة فقط"],
        correct: 1,
        explanation: "رائع! عنوانك ومدرستك وصورك معلومات خاصة، ولا تشاركها مع الغرباء."
      },
      {
        scenario: "لعبة جديدة تطلب اسمك الكامل وتاريخ ميلادك. ما القرار الآمن؟",
        answers: ["أدخلها كلها لتفتح اللعبة", "أكتب اسمًا مزيفًا فقط", "لا أشاركها وأسأل بالغًا موثوقًا"],
        correct: 2,
        explanation: "ممتاز. لا تشارك معلوماتك الشخصية، واطلب الإذن قبل استخدام الحسابات."
      }
    ]
  },
  {
    id: 2,
    title: "التنمر الإلكتروني",
    short: "لا ترد بالسوء وانتقل للأمان",
    icon: "🛡️",
    color: "#ef90a6",
    lessonIcon: "💬",
    intro: "التنمر الإلكتروني هو كلمات أو صور مؤذية تُرسل أو تُنشر باستمرار.",
    tips: [
      ["لا ترد بإهانة", "الرد قد يزيد المشكلة ويجعل المواقف أكبر."],
      ["احفظ دليلًا بلا نشره", "خذ لقطة شاشة واحفظ الرابط أو اسم الحساب."],
      ["احظر وأبلغ", "استخدم زر الحظر والإبلاغ وأخبر شخصًا بالغًا."]
    ],
    action: "توقف، احفظ دليلًا، احظر الحساب، وأبلغ شخصًا بالغًا تثق به.",
    questions: [
      {
        scenario: "راسل شخص زميلك رسالة قاسية وأرسلها لشخص آخر لكي يضحك الجميع. ماذا تفعل؟",
        answers: ["تشارك الرسالة مع المزيد", "تبلغ شخصًا بالغًا وتدعم زميلك", "ترد عليه بإهانة"],
        correct: 1,
        explanation: "أحسنت. إبلاغ شخص بالغ ودعم الزميل يوقف الإيذاء ولا ينشره."
      },
      {
        scenario: "شخص يرسل لك إساءات متكررة. ما أسلم تصرف؟",
        answers: ["أرد عليه بقسوة", "أحذفه وأحظر وأبلغ", "أنشر اسمه أمام الجميع"],
        correct: 1,
        explanation: "صحيح! احفظ الدليل إن أمكن، احظر الحساب، وأخبر شخصًا بالغًا."
      }
    ]
  },
  {
    id: 3,
    title: "المعلومات المضللة",
    short: "لا تصدق كل ما تقرأه",
    icon: "🔍",
    color: "#66b69c",
    lessonIcon: "📰",
    intro: "بعض الأخبار والصور مزيفة أو مضللة، حتى لو بدت مثيرة أو تشبه الواقع.",
    tips: [
      ["توقف قبل المشاركة", "لا تعتقد بأن الخبر صحيح فقط لأنه ينتشر بسرعة."],
      ["ابحث عن مصدر موثوق", "قارن بين عدة مصادر معروفة وواسع التحقق."],
      ["انتبه للعناوين المثيرة", "الصور المعدلة والعناوين المبالغ فيها قد تخدعك."]
    ],
    action: "لا تشارك الخبر فورًا؛ تحقق من المصدر واسأل شخصًا يعرف.",
    questions: [
      {
        scenario: "رأيت خبرًا خطيرًا بعنوان مثير على حساب لا تعرفه. ماذا تفعل؟",
        answers: ["أرسله لكل أصدقائي", "أتأكد من مصدر موثوق قبل مشاركته", "أعتقد أنه صحيح لأن الكل شاركه"],
        correct: 1,
        explanation: "صحيح. الانتشار لا يعني الحقيقة؛ ابحث عن مصادر موثوقة أولًا."
      },
      {
        scenario: "ظهرت صورة مذهلة لا تعرف أنها حقيقية. ما التصرف الذكي؟",
        answers: ["أشاركها مباشرة", "أفحص مصدرها وأتحقق من الخبر", "أعتقد أنها حقيقية لأن الجودة عالية"],
        correct: 1,
        explanation: "ممتاز. يمكن تعديل الصور، لذا ابحث عن المصدر والدليل."
      }
    ]
  },
  {
    id: 4,
    title: "الروابط والخداع",
    short: "تحقق قبل الضغط",
    icon: "🎣",
    color: "#7c72c9",
    lessonIcon: "🔗",
    intro: "قد يرسل المحتالون روابط تخدعك وتسحب بياناتك أو تفتح شيئًا ضارًا.",
    tips: [
      ["تأكد من اسم المرسل", "الحساب الذي تعرفه قد يكون مخترقًا، فلا تعتمد عليه وحده."],
      ["لا تدفع ولا تدخل كلمة السر", "الفوز المجاني أو المكافأة المفاجئة غالبًا خداع."],
      ["لا تضغط على الرابط المشبوه", "إذا غاب عنوان الموقع المعلوم أو طلب بيانات خاصة، توقف."]
    ],
    action: "لا تضغط ولا تكتب أي كلمة مرور؛ أغلق الصفحة وأخبر بالغًا موثوقًا.",
    questions: [
      {
        scenario: "رسالة تقول: «لقد فزت بهاتف! اضغط الآن وأرسل كلمة سر حسابك». ماذا تفعل؟",
        answers: ["أدخل كلمة السر للفوز", "أتجاهل وأبلغ شخصًا بالغًا", "أضغط وأغلق بعد الفوز"],
        correct: 1,
        explanation: "رائع. الجوائز الحقيقية لا تطلب كلمة السر أو معلوماتك الشخصية."
      },
      {
        scenario: "رابط غريب يدعي أنه من لعبة تحبها ويطلب اسم المستخدم. ما السلامة؟",
        answers: ["أدخل بياناتي لأنه من اللعبة", "لا أدخل بياناتي وأتحقق من القناة الرسمية", "أرسل اسم مستخدم صديقي"],
        correct: 1,
        explanation: "صحيح. لا تستخدم كلمات سرك خارج الموقع الرسمي الموثوق."
      }
    ]
  },
  {
    id: 5,
    title: "اختراق الحساب",
    short: "تصرف سريعًا عند الخطر",
    icon: "⚡",
    color: "#55ae91",
    lessonIcon: "🗝️",
    intro: "إذا علمت أن حسابك خطر، التصرف السريع يحمي معلوماتك وأصدقائك.",
    tips: [
      ["غيّر كلمة المرور", "اختر كلمة طويلة فريدة ولا تشاركها مع أحد."],
      ["افحص الجلسات والأجهزة", "سجل الخروج من الأجهزة التي لا تعرفها."],
      ["فعّل حماية إضافية", "استخدم التحقق بخطوتين وأبلغ القائمين على الحساب."]
    ],
    action: "غيّر كلمة المرور من جهاز آمن، سجل الخروج، وأخبر شخصًا بالغًا.",
    questions: [
      {
        scenario: "لاحظت رسائل غريبة أُرسلت من حسابك لأصدقائك. ماذا تفعل أولًا؟",
        answers: ["أتجاهل الأمر", "أغير كلمة المرور وأبلغ شخصًا بالغًا", "أنشئ حسابًا جديدًا فقط"],
        correct: 1,
        explanation: "ممتاز. غيّر كلمة المرور فورًا وأخبر شخصًا بالغًا لحماية الأصدقاء والحساب."
      },
      {
        scenario: "تلقيت إشعارًا دخول من بلد لا تعرفه. ما التصرف؟",
        answers: ["أُسجل الخروج من الأجهزة وأغير كلمة السر", "أدخل كلمة السر في رابط الإشعار", "أنشر الإشعار"],
        correct: 0,
        explanation: "صحيح. الأجهزة غير المألوفة خطر، وسجل الخروج منها وغيّر كلمة السر."
      }
    ]
  }
];

let progress = { completed: [], stars: 0 };

const allowedNames = ["Aisha", "Yousef", "Eyad"];
const uiTranslations = {
  ar: {
    navJourney: "رحلتي", navExplore: "استكشف", navHelp: "مساعدة",
    loginWelcome: "مرحبًا بك في رحلتك", loginTitle: "سجّل دخولك",
    loginDescription: "اكتب اسمك للبدء في رحلة أمان الإنترنت.", loginName: "الاسم",
    loginPlaceholder: "اكتب اسمك هنا", loginButton: "دخول",
    loginError: "هذا الاسم غير مسموح بالدخول.",
    adventureToday: "مغامرة اليوم",
    heroTitle: "رحلة آمنة في عالم <span>الإنترنت</span>",
    heroDescription: "تعلم كيف تحمي نفسك وتتخذ القرار الصحيح في مواقف أمان الإنترنت المختلفة.",
    mapEyebrow: "خريطة المغامرة", mapTitle: "خمس مراحل للفهم والأمان",
    yourProgress: "إنجازك", tipTitle: "تذكّر دائمًا",
    tipText: "إذا شعرت بالخوف أو الحيرة، توقف وأخبر شخصًا تثق به.",
    stars: "نجوم", startMyJourney: "ابدأ رحلتي", startStage: "ابدأ المرحلة",
    replay: "أعد المغامرة", done: "مكتملة", locked: "أكمل المرحلة السابقة",
    ready: "جاهزة للتعلم", stageLocked: "المرحلة مقفلة", stageStart: "ابدأ",
    lessonFrom: "من", quickUnderstanding: "فهم سريع", whatToDo: "ماذا تفعل؟",
    testUnderstanding: "اختبر فهمي", quizSafeAction: "اختر التصرف الآمن",
    scenario: "الموقف", quizStage: "اختبار المرحلة", great: "أحسنت يا بطل!",
    tryAgainTitle: "نتعلم ونحاول مجددًا", backToMap: "عودة للخريطة",
    retryQuiz: "إعادة الاختبار", completeText: "أجبت بشكل صحيح في",
    of: "من", completedText: "مواقف. أكملت مرحلة", earnedText: "وكسبت نجمتين!",
    retryText: "راجع درس المرحلة وحاول من جديد لتفهم التصرف الآمن.",
    excellent: "ممتاز!", tryRemember: "↻ حاول تذكر قاعدة الأمان:",
    logout: "تسجيل الخروج", close: "إغلاق",
    darkMode: "الوضع الليلي", lightMode: "الوضع النهاري",
    switchLanguage: "Switch to English"
  },
  en: {
    navJourney: "My Journey", navExplore: "Explore", navHelp: "Help",
    loginWelcome: "Welcome to your journey", loginTitle: "Sign in",
    loginDescription: "Enter your name to begin the internet safety journey.", loginName: "Name",
    loginPlaceholder: "Enter your name", loginButton: "Sign in",
    loginError: "This name is not allowed.",
    adventureToday: "Today's Adventure",
    heroTitle: 'A safe journey through <span>the internet</span>',
    heroDescription: "Learn how to protect yourself and make the right choices in online safety situations.",
    mapEyebrow: "Adventure Map", mapTitle: "Five stages to learn and stay safe",
    yourProgress: "Your progress", tipTitle: "Always remember",
    tipText: "If you feel afraid or confused, stop and tell someone you trust.",
    stars: "stars", startMyJourney: "Start my journey", startStage: "Start stage",
    replay: "Replay adventure", done: "Completed", locked: "Complete the previous stage",
    ready: "Ready to learn", stageLocked: "Stage locked", stageStart: "Start",
    lessonFrom: "of", quickUnderstanding: "Quick understanding", whatToDo: "What should you do?",
    testUnderstanding: "Test my understanding", quizSafeAction: "Choose the safe action",
    scenario: "Scenario", quizStage: "Stage quiz", great: "Great job, hero!",
    tryAgainTitle: "Learn and try again", backToMap: "Back to map",
    retryQuiz: "Retry quiz", completeText: "You answered correctly in",
    of: "of", completedText: "scenarios. You completed", earnedText: "and earned two stars!",
    retryText: "Review the lesson and try again to learn the safe action.",
    excellent: "Excellent!", tryRemember: "↻ Remember the safety rule:",
    logout: "Sign out", close: "Close",
    darkMode: "Dark mode", lightMode: "Light mode",
    switchLanguage: "التبديل للعربية"
  }
};

const stageTranslations = {
  ar: [
    {title:"الخصوصية أولًا",short:"احمِ معلوماتك الشخصية",intro:"قد يطلب منك الغرباء معلومات تبدو بسيطة، لكنها تكشف مكانك أو هويتك.",tips:[["لا تشارك عنوانك أو رقمك","الموقع والمفتاح والعنوان معلومات خاصة وينبغي ألا يراها الغرباء."],["لا تنشر صورًا تكشف مكانك","أوقف مشاركة الموقع وتأكد من خلفية الصورة."],["اسأل شخصًا تثق به","إذا شعرت بالحيرة، اخبر والدك أو معلمك أو شخصًا بالغًا موثوقًا."]],action:"توقف، لا ترسل أي بيانات، وأخبر شخصًا بالغًا موثوقًا.",questions:[["رسالة من شخص غريب تسأل: «أين تسكن؟ ارسل صورتك في المدرسة». ماذا تفعل؟",["أرسل عنواني بسرعة","لا أرد وأبلغ شخصًا بالغًا","أرسل صورة فقط"],1,"رائع! عنوانك ومدرستك وصورك معلومات خاصة، ولا تشاركها مع الغرباء."],["لعبة جديدة تطلب اسمك الكامل وتاريخ ميلادك. ما القرار الآمن؟",["أدخلها كلها لتفتح اللعبة","أكتب اسمًا مزيفًا فقط","لا أشاركها وأسأل بالغًا موثوقًا"],2,"ممتاز. لا تشارك معلوماتك الشخصية، واطلب الإذن قبل استخدام الحسابات."]]},
    {title:"التنمر الإلكتروني",short:"لا ترد بالسوء وانتقل للأمان",intro:"التنمر الإلكتروني هو كلمات أو صور مؤذية تُرسل أو تُنشر باستمرار.",tips:[["لا ترد بإهانة","الرد قد يزيد المشكلة ويجعل المواقف أكبر."],["احفظ دليلًا بلا نشره","خذ لقطة شاشة واحفظ الرابط أو اسم الحساب."],["احظر وأبلغ","استخدم زر الحظر والإبلاغ وأخبر شخصًا بالغًا."]],action:"توقف، احفظ دليلًا، احظر الحساب، وأبلغ شخصًا بالغًا تثق به.",questions:[["راسل شخص زميلك رسالة قاسية وأرسلها لشخص آخر لكي يضحك الجميع. ماذا تفعل؟",["تشارك الرسالة مع المزيد","تبلغ شخصًا بالغًا وتدعم زميلك","ترد عليه بإهانة"],1,"أحسنت. إبلاغ شخص بالغ ودعم الزميل يوقف الإيذاء ولا ينشره."],["شخص يرسل لك إساءات متكررة. ما أسلم تصرف؟",["أرد عليه بقسوة","أحذفه وأحظر وأبلغ","أنشر اسمه أمام الجميع"],1,"صحيح! احفظ الدليل إن أمكن، احظر الحساب، وأخبر شخصًا بالغًا."]]},
    {title:"المعلومات المضللة",short:"لا تصدق كل ما تقرأه",intro:"بعض الأخبار والصور مزيفة أو مضللة، حتى لو بدت مثيرة أو تشبه الواقع.",tips:[["توقف قبل المشاركة","لا تعتقد بأن الخبر صحيح فقط لأنه ينتشر بسرعة."],["ابحث عن مصدر موثوق","قارن بين عدة مصادر معروفة وواسع التحقق."],["انتبه للعناوين المثيرة","الصور المعدلة والعناوين المبالغ فيها قد تخدعك."]],action:"لا تشارك الخبر فورًا؛ تحقق من المصدر واسأل شخصًا يعرف.",questions:[["رأيت خبرًا خطيرًا بعنوان مثير على حساب لا تعرفه. ماذا تفعل؟",["أرسله لكل أصدقائي","أتأكد من مصدر موثوق قبل مشاركته","أعتقد أنه صحيح لأن الكل شاركه"],1,"صحيح. الانتشار لا يعني الحقيقة؛ ابحث عن مصادر موثوقة أولًا."],["ظهرت صورة مذهلة لا تعرف أنها حقيقية. ما التصرف الذكي؟",["أشاركها مباشرة","أفحص مصدرها وأتحقق من الخبر","أعتقد أنها حقيقية لأن الجودة عالية"],1,"ممتاز. يمكن تعديل الصور، لذا ابحث عن المصدر والدليل."]]},
    {title:"الروابط والخداع",short:"تحقق قبل الضغط",intro:"قد يرسل المحتالون روابط تخدعك وتسحب بياناتك أو تفتح شيئًا ضارًا.",tips:[["تأكد من اسم المرسل","الحساب الذي تعرفه قد يكون مخترقًا، فلا تعتمد عليه وحده."],["لا تدفع ولا تدخل كلمة السر","الفوز المجاني أو المكافأة المفاجئة غالبًا خداع."],["لا تضغط على الرابط المشبوه","إذا غاب عنوان الموقع المعلوم أو طلب بيانات خاصة، توقف."]],action:"لا تضغط ولا تكتب أي كلمة مرور؛ أغلق الصفحة وأخبر بالغًا موثوقًا.",questions:[["رسالة تقول: «لقد فزت بهاتف! اضغط الآن وأرسل كلمة سر حسابك». ماذا تفعل؟",["أدخل كلمة السر للفوز","أتجاهل وأبلغ شخصًا بالغًا","أضغط وأغلق بعد الفوز"],1,"رائع. الجوائز الحقيقية لا تطلب كلمة السر أو معلوماتك الشخصية."],["رابط غريب يدعي أنه من لعبة تحبها ويطلب اسم المستخدم. ما السلامة؟",["أدخل بياناتي لأنه من اللعبة","لا أدخل بياناتي وأتحقق من القناة الرسمية","أرسل اسم مستخدم صديقي"],1,"صحيح. لا تستخدم كلمات سرك خارج الموقع الرسمي الموثوق."]]},
    {title:"اختراق الحساب",short:"تصرف سريعًا عند الخطر",intro:"إذا علمت أن حسابك خطر، التصرف السريع يحمي معلوماتك وأصدقائك.",tips:[["غيّر كلمة المرور","اختر كلمة طويلة فريدة ولا تشاركها مع أحد."],["افحص الجلسات والأجهزة","سجل الخروج من الأجهزة التي لا تعرفها."],["فعّل حماية إضافية","استخدم التحقق بخطوتين وأبلغ القائمين على الحساب."]],action:"غيّر كلمة المرور من جهاز آمن، سجل الخروج، وأخبر شخصًا بالغًا.",questions:[["لاحظت رسائل غريبة أُرسلت من حسابك لأصدقائك. ماذا تفعل أولًا؟",["أتجاهل الأمر","أغير كلمة المرور وأبلغ شخصًا بالغًا","أنشئ حسابًا جديدًا فقط"],1,"ممتاز. غيّر كلمة المرور فورًا وأخبر شخصًا بالغًا لحماية الأصدقاء والحساب."],["تلقيت إشعارًا دخول من بلد لا تعرفه. ما التصرف؟",["أُسجل الخروج من الأجهزة وأغير كلمة السر","أدخل كلمة السر في رابط الإشعار","أنشر الإشعار"],0,"صحيح. الأجهزة غير المألوفة خطر، وسجل الخروج منها وغيّر كلمة السر."]]}
  ],
  en: [
    {title:"Privacy First",short:"Protect your personal information",intro:"Strangers may ask for details that seem small but can reveal your location or identity.",tips:[["Do not share your address or number","Location and address details are private and should not be shown to strangers."],["Avoid photos that reveal location","Turn off location sharing and check what is visible in the background."],["Ask someone you trust","If unsure, tell a parent, teacher, or another trusted adult."]],action:"Stop, do not send any information, and tell a trusted adult.",questions:[["A stranger asks, 'Where do you live? Send a photo at school.' What do you do?",["Send my address quickly","Do not reply and tell a trusted adult","Send a photo only"],1,"Great! Your address, school, and photos are private and should not be shared with strangers."],["A new game asks for your full name and birthday. What is the safe choice?",["Enter all of it to unlock the game","Use a fake name only","Do not share it and ask a trusted adult"],2,"Excellent. Do not share personal information and ask permission before using accounts."]]},
    {title:"Cyberbullying",short:"Do not fight back; move to safety",intro:"Cyberbullying means hurtful words or images sent or shared repeatedly.",tips:[["Do not respond with insults","Responding can make the situation bigger."],["Save evidence privately","Take a screenshot and save the link or account name."],["Block and report","Use the block and report tools, then tell a trusted adult."]],action:"Stop, save evidence, block the account, and tell a trusted adult.",questions:[["Someone sends a cruel message about a classmate and asks others to laugh. What do you do?",["Share it with more people","Tell a trusted adult and support the classmate","Reply with an insult"],1,"Well done. Telling an adult and supporting the classmate stops the harm."],["Someone keeps sending you insults. What is safest?",["Reply angrily","Ignore, block, and report","Post their name publicly"],1,"Correct! Save evidence, block the account, and tell a trusted adult."]]},
    {title:"Misinformation",short:"Do not believe everything you read",intro:"Some news and images are fake or misleading, even when they look exciting or realistic.",tips:[["Stop before sharing","A story is not true just because it spreads fast."],["Check a reliable source","Compare several known and trusted sources."],["Watch for sensational headlines","Edited images and exaggerated headlines can deceive you."]],action:"Do not share the story immediately; check the source and ask someone knowledgeable.",questions:[["You see alarming news with a shocking headline on an account you do not know. What do you do?",["Send it to all my friends","Check a trusted source before sharing","Believe it because everyone shares it"],1,"Correct. High sharing does not mean truth; look for reliable sources first."],["An amazing image appears, but you do not know if it is real. What is smart?",["Share it immediately","Check its source and verify the story","Assume it is real because the quality is high"],1,"Excellent. Images can be edited, so check the source and evidence."]]},
    {title:"Links and Scams",short:"Check before you click",intro:"Scammers send links that trick you into giving information or opening harmful content.",tips:[["Verify the sender name","An account you know may be hacked, so do not rely on it alone."],["Never pay or enter a password","A free prize or surprise reward is usually a scam."],["Do not click a suspicious link","Stop if the real website name is missing or private information is requested."]],action:"Do not click or enter a password; close the page and tell a trusted adult.",questions:[["A message says, 'You won a phone! Click now and send your account password.' What do you do?",["Enter my password to win","Ignore it and tell a trusted adult","Click and close after winning"],1,"Great. Real prizes do not ask for passwords or personal information."],["A strange link claims to be from a game you love and asks for your username. What is safe?",["Enter my data because it is the game","Do not enter data and check the official channel","Send a friend's username"],1,"Correct. Never use passwords outside the official trusted website."]]},
    {title:"Account Hacked",short:"Act quickly when there is danger",intro:"If you think your account is at risk, acting quickly protects your information and friends.",tips:[["Change your password","Choose a long, unique password and never share it."],["Check sessions and devices","Sign out of devices you do not recognize."],["Turn on extra protection","Use two-step verification and contact the account provider."]],action:"Change your password on a safe device, sign out, and tell a trusted adult.",questions:[["You notice strange messages sent from your account to friends. What do you do first?",["Ignore it","Change my password and tell a trusted adult","Only create a new account"],1,"Excellent. Change the password immediately and tell an adult to protect friends and your account."],["You receive a sign-in alert from a country you do not recognize. What should you do?",["Sign out devices and change the password","Enter the password in the alert link","Post the alert publicly"],0,"Correct. Unknown devices are dangerous; sign them out and change your password."]]}
  ]
};
const loginScreen = document.getElementById("login-screen");
const loginForm = document.getElementById("login-form");
const loginName = document.getElementById("login-name");
const loginError = document.getElementById("login-error");
let currentUser = localStorage.getItem("amanNetUser") || "";
let currentLanguage = localStorage.getItem("amanNetLanguage") || "ar";
let currentTheme = localStorage.getItem("amanNetTheme") || "light";

function applyLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("amanNetLanguage", language);
  const copy = uiTranslations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = language === "ar" ? "Safe Quest - رحلتك الآمنة على الإنترنت" : "Safe Quest - Your safe internet journey";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (copy[key]) element.textContent = copy[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    const key = element.dataset.i18nHtml;
    if (copy[key]) element.innerHTML = copy[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (copy[key]) element.placeholder = copy[key];
  });

  document.getElementById("language-label").textContent = language === "ar" ? "EN" : "ع";
  document.getElementById("language-toggle").setAttribute("aria-label", copy.switchLanguage);
  document.getElementById("stars-label").textContent = copy.stars;
  document.getElementById("profile-avatar").setAttribute("aria-label", copy.logout);
  document.getElementById("profile-avatar").title = copy.logout;
  document.querySelector(".close-dialog").setAttribute("aria-label", copy.close);
  document.querySelector(".login-screen").setAttribute("aria-label", copy.loginTitle);
  document.getElementById("main-nav").setAttribute("aria-label", language === "ar" ? "التنقل الرئيسي" : "Main navigation");
  applyTheme(currentTheme);
  updateSummary();
  renderStages();
}

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem("amanNetTheme", theme);
  document.body.dataset.theme = theme;
  const copy = uiTranslations[currentLanguage];
  const dark = theme === "dark";
  document.getElementById("theme-icon").textContent = dark ? "☀" : "☾";
  document.getElementById("theme-toggle").setAttribute("aria-label", dark ? copy.lightMode : copy.darkMode);
  document.getElementById("theme-toggle").title = dark ? copy.lightMode : copy.darkMode;
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0b1832" : "#edf4ff";
}

function showLogin() {
  localStorage.removeItem("amanNetUser");
  document.body.classList.add("logged-out");
  loginScreen.classList.remove("hidden");
  loginName.value = "";
  loginError.textContent = "";
  loginName.classList.remove("invalid");
  setTimeout(() => loginName.focus(), 50);
}

function enterApp(name) {
  currentUser = name;
  localStorage.setItem("amanNetUser", name);
  const saved = JSON.parse(localStorage.getItem(`amanNetProgress_${name}`) || "{}");
  progress = {
    completed: saved.completed || [],
    stars: saved.stars || 0
  };
  document.getElementById("profile-name").textContent = name;
  document.body.classList.remove("logged-out");
  loginScreen.classList.add("hidden");
  updateSummary();
  renderStages();
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = loginName.value.trim();
  const isAllowed = allowedNames.some(
    allowedName => allowedName.toLowerCase() === name.toLowerCase()
  );

  if (!isAllowed) {
    loginName.classList.add("invalid");
    loginError.textContent = uiTranslations[currentLanguage].loginError;
    loginName.focus();
    return;
  }

  const canonicalName = allowedNames.find(
    allowedName => allowedName.toLowerCase() === name.toLowerCase()
  );
  enterApp(canonicalName);
});

document.getElementById("profile-avatar").addEventListener("click", showLogin);

if (allowedNames.includes(currentUser)) {
  enterApp(currentUser);
} else {
  showLogin();
}

const grid = document.getElementById("stage-grid");
const dialog = document.getElementById("lesson-dialog");
const lessonContent = document.getElementById("lesson-content");

function saveProgress() {
  localStorage.setItem(`amanNetProgress_${currentUser}`, JSON.stringify(progress));
}

function updateSummary() {
  const copy = uiTranslations[currentLanguage];
  const percent = Math.round((progress.completed.length / stages.length) * 100);
  document.getElementById("progress-percent").textContent = `${percent}%`;
  document.getElementById("progress-fill").style.width = `${percent}%`;
  document.getElementById("stars-count").textContent = progress.stars;
  const next = stages.find(stage => !progress.completed.includes(stage.id));
  document.getElementById("continue-label").textContent = next
    ? `${copy.startStage} ${next.id}`
    : copy.replay;
}

function renderStages() {
  const copy = uiTranslations[currentLanguage];
  grid.innerHTML = stages.map(stage => {
    const done = progress.completed.includes(stage.id);
    const previousDone = stage.id === 1 || progress.completed.includes(stage.id - 1);
    const locked = !previousDone;
    const translated = stageTranslations[currentLanguage][stage.id - 1];
    return `
      <article class="stage-card ${done ? "done" : ""} ${locked ? "locked" : ""}">
        <div class="stage-top">
          <span class="stage-number">${done ? "✓" : stage.id}</span>
          <span class="stage-icon" style="background:${stage.color}18; color:${stage.color}">${stage.icon}</span>
        </div>
        <h3>${translated.title}</h3>
        <p>${translated.short}</p>
        <span class="stage-status">${done ? copy.done : locked ? copy.locked : copy.ready}</span>
        <button type="button" data-stage="${stage.id}" ${locked ? `aria-label="${copy.stageLocked}"` : `aria-label="${copy.stageStart} ${translated.title}"`}></button>
      </article>
    `;
  }).join("");
}

function openLesson(stageId) {
  const stage = stages.find(item => item.id === stageId);
  if (!stage) return;
  const copy = uiTranslations[currentLanguage];
  const translated = stageTranslations[currentLanguage][stageId - 1];
  lessonContent.innerHTML = `
    <div class="lesson-header" style="background:${stage.color}">
      <p>${currentLanguage === "ar" ? "المرحلة" : "Stage"} ${stage.id} ${copy.lessonFrom} ${stages.length}</p>
      <h2>${translated.title}</h2>
      <p>${translated.short}</p>
    </div>
    <div class="lesson-body">
      <div class="lesson-card">
        <div class="lesson-illustration">${stage.lessonIcon}</div>
        <div>
          <h3>${copy.quickUnderstanding}</h3>
          <p>${translated.intro}</p>
        </div>
      </div>
      ${translated.tips.map(([title, text]) => `
        <div class="lesson-card">
          <div class="lesson-illustration" style="font-size:24px">✓</div>
          <div>
            <h3>${title}</h3>
            <p>${text}</p>
          </div>
        </div>
      `).join("")}
      <div class="action-box">
        <strong>${copy.whatToDo}</strong>
        <span>${translated.action}</span>
      </div>
      <div class="lesson-actions">
        <button class="primary-button" type="button" id="start-quiz">${copy.testUnderstanding} <span class="button-arrow">→</span></button>
      </div>
    </div>
  `;
  dialog.showModal();
  document.getElementById("start-quiz").addEventListener("click", () => startQuiz(stage));
}

function startQuiz(stage) {
  let index = 0;
  let score = 0;
  const copy = uiTranslations[currentLanguage];
  const translated = stageTranslations[currentLanguage][stage.id - 1];

  function renderQuestion() {
    const question = translated.questions[index];
    const [scenario, answers, correct, explanation] = question;
    lessonContent.innerHTML = `
      <div class="lesson-header" style="background:${stage.color}; min-height:115px">
        <p>${copy.quizStage} ${stage.id}</p>
        <h2>${copy.quizSafeAction}</h2>
      </div>
      <div class="lesson-body quiz-step">
        <div class="quiz-progress">
          ${stage.questions.map((_, i) => `<span class="${i <= index ? "active" : ""}"></span>`).join("")}
        </div>
        <div class="scenario-box">
          <span class="scenario-label">${copy.scenario} ${index + 1}</span>
          <h3>${scenario}</h3>
          <div class="answers">
            ${answers.map((answer, i) => `<button class="answer" type="button" data-answer="${i}">${answer}</button>`).join("")}
          </div>
          <div class="feedback" id="feedback"></div>
        </div>
      </div>
    `;

    document.querySelectorAll(".answer").forEach(button => {
      button.addEventListener("click", () => {
        if (button.classList.contains("correct") || button.classList.contains("wrong")) return;
        const answer = Number(button.dataset.answer);
        const feedback = document.getElementById("feedback");
        document.querySelectorAll(".answer").forEach((item, i) => {
          item.disabled = true;
          if (i === correct) item.classList.add("correct");
        });

        if (answer === question.correct) {
          score++;
          feedback.textContent = `✓ ${explanation}`;
          feedback.className = "feedback good";
        } else {
          button.classList.add("wrong");
          feedback.textContent = `${copy.tryRemember} ${explanation}`;
          feedback.className = "feedback bad";
        }

        setTimeout(() => {
          index++;
          if (index < stage.questions.length) renderQuestion();
          else showComplete(stage, score);
        }, 1700);
      });
    });
  }

  renderQuestion();
}

function showComplete(stage, score) {
  const copy = uiTranslations[currentLanguage];
  const translated = stageTranslations[currentLanguage][stage.id - 1];
  const passed = score >= 1;
  if (passed && !progress.completed.includes(stage.id)) {
    progress.completed.push(stage.id);
    progress.stars += 2;
    saveProgress();
    updateSummary();
    renderStages();
  }

  lessonContent.innerHTML = `
    <div class="complete-view">
      <div class="complete-badge">${passed ? "🏆" : "🌱"}</div>
      <h2>${passed ? copy.great : copy.tryAgainTitle}</h2>
      <p>${passed
        ? `${copy.completeText} ${score} ${copy.of} ${stage.questions.length} ${copy.completedText} ${translated.title} ${copy.earnedText}`
        : copy.retryText}</p>
      <button class="primary-button" type="button" id="finish-stage">${passed ? copy.backToMap : copy.retryQuiz} <span class="button-arrow">→</span></button>
    </div>
  `;
  document.getElementById("finish-stage").addEventListener("click", () => {
    if (!passed) startQuiz(stage);
    else dialog.close();
  });
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-stage]");
  if (!button) return;
  const stageId = Number(button.dataset.stage);
  const stage = stages.find(item => item.id === stageId);
  if (!stage) return;
  const unlocked = stageId === 1 || progress.completed.includes(stageId - 1);
  if (unlocked) openLesson(stageId);
  else {
    const previous = stages.find(item => item.id === stageId - 1);
    button.parentElement.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }],
      { duration: 300 }
    );
  }
});

document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.getElementById("continue-button").addEventListener("click", () => {
  const next = stages.find(stage => !progress.completed.includes(stage.id)) || stages[0];
  openLesson(next.id);
});

document.getElementById("language-toggle").addEventListener("click", () => {
  applyLanguage(currentLanguage === "ar" ? "en" : "ar");
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

applyLanguage(currentLanguage);
renderStages();
updateSummary();
