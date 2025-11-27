import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageCircle, X, Bot, Users, Mail, Menu, Home, User, Dumbbell, Star } from 'lucide-react';

const CosmicBodybuildingSite = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showChatbot, setShowChatbot] = useState(false);
  const [showLiveChat, setShowLiveChat] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [showGame, setShowGame] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [liveChatMessages, setLiveChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [liveInputMessage, setLiveInputMessage] = useState('');
  const [username, setUsername] = useState('');
  const [hasSetUsername, setHasSetUsername] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [language, setLanguage] = useState('en');
  
  // Game State
  const [gameStarted, setGameStarted] = useState(false);
  const [playerStats, setPlayerStats] = useState({
    strength: 10,
    size: 10,
    stamina: 10,
    level: 1,
    experience: 0,
    coins: 100
  });
  const [currentExercise, setCurrentExercise] = useState(null);
  const [repsCompleted, setRepsCompleted] = useState(0);
  const [gameMessage, setGameMessage] = useState('');
  
  const chatEndRef = useRef(null);
  const liveChatEndRef = useRef(null);

  const translations = {
    en: {
      home: 'Home',
      athletes: 'Athletes',
      about: 'About',
      game: 'Game',
      exercises: 'Exercises',
      programs: 'Programs',
      forgeYourLegacy: 'FORGE YOUR LEGACY',
      tagline: 'Join the elite. Train with champions. Transform your physique in the cosmic arena of bodybuilding excellence.',
      startJourney: 'START YOUR JOURNEY',
      eliteTraining: 'Elite Training',
      eliteTrainingDesc: 'Learn from champions with proven methodologies',
      community: 'Community',
      communityDesc: 'Connect with passionate athletes worldwide',
      transform: 'Transform',
      transformDesc: 'Achieve your ultimate physique potential',
      legendaryAthletes: 'LEGENDARY ATHLETES',
      contests: 'Contests',
      wins: 'Wins',
      weight: 'Weight',
      aboutTitle: 'ABOUT AWS ALHASI',
      aboutP1: 'Welcome to the future of bodybuilding. AWS Alhasi represents the pinnacle of athletic excellence, combining cutting-edge training methodologies with the timeless pursuit of physical perfection.',
      aboutP2: 'Our platform connects aspiring athletes with world-class champions, providing unparalleled access to training wisdom, nutritional guidance, and the motivation needed to transform your physique.',
      ourMission: 'Our Mission',
      missionText: 'To elevate bodybuilding culture by fostering a global community of dedicated athletes committed to excellence, discipline, and continuous improvement.',
      ourVision: 'Our Vision',
      visionText: 'Creating the ultimate digital sanctuary where champions are forged, knowledge is shared, and the bodybuilding legacy continues to inspire future generations.',
      aiCoach: 'AI Nutrition & Training Coach',
      aiPrompt: 'Ask me anything about training, nutrition, meal plans, supplements, or workout programs!',
      askAbout: 'Ask about training, nutrition, meal plans...',
      liveCommunityChat: 'Live Community Chat',
      enterYourName: 'Enter Your Name',
      yourName: 'Your name...',
      joinChat: 'Join Chat',
      messageTheCommunity: 'Message the community...',
      contactUs: 'Contact Us',
      yourNamePlaceholder: 'Your Name',
      yourEmail: 'Your Email',
      yourMessage: 'Your Message',
      sendMessage: 'Send Message',
      bodybuilderGame: 'BODYBUILDER GAME',
      startGame: 'START GAME',
      strength: 'Strength',
      size: 'Size',
      stamina: 'Stamina',
      level: 'Level',
      experience: 'Experience',
      coins: 'Coins',
      selectExercise: 'Select Exercise',
      benchPress: 'Bench Press',
      squat: 'Squat',
      deadlift: 'Deadlift',
      bicepCurl: 'Bicep Curl',
      shoulderPress: 'Shoulder Press',
      doRep: 'DO REP',
      rest: 'REST',
      allExercises: 'ALL EXERCISES',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      chest: 'Chest',
      back: 'Back',
      legs: 'Legs',
      shoulders: 'Shoulders',
      arms: 'Arms',
      abs: 'Abs',
      sets: 'Sets',
      reps: 'Reps',
      restTime: 'Rest',
      howToPerform: 'How to Perform',
      trainingPrograms: 'TRAINING PROGRAMS',
      beginnerProgram: 'Beginner Program',
      intermediateProgram: 'Intermediate Program',
      advancedProgram: 'Advanced Program',
      fullBodyWorkout: 'Full Body Workout',
      pushPullLegs: 'Push/Pull/Legs Split',
      bodyPartSplit: 'Body Part Split',
      workoutPlan: 'Workout Plan',
      nutritionTips: 'Nutrition Tips'
    },
    ar: {
      home: 'الرئيسية',
      athletes: 'الرياضيون',
      about: 'من نحن',
      game: 'اللعبة',
      exercises: 'التمارين',
      programs: 'البرامج',
      forgeYourLegacy: 'اصنع إرثك',
      tagline: 'انضم إلى النخبة. تدرب مع الأبطال. حول جسدك في الساحة الكونية لتميز كمال الأجسام.',
      startJourney: 'ابدأ رحلتك',
      eliteTraining: 'تدريب نخبوي',
      eliteTrainingDesc: 'تعلم من الأبطال بمنهجيات مثبتة',
      community: 'المجتمع',
      communityDesc: 'تواصل مع رياضيين شغوفين حول العالم',
      transform: 'التحول',
      transformDesc: 'حقق إمكاناتك الجسدية القصوى',
      legendaryAthletes: 'الرياضيون الأسطوريون',
      contests: 'المسابقات',
      wins: 'الانتصارات',
      weight: 'الوزن',
      aboutTitle: 'عن AWS ALHASI',
      aboutP1: 'مرحباً بك في مستقبل كمال الأجسام. AWS Alhasi يمثل قمة التميز الرياضي، يجمع بين منهجيات التدريب الحديثة والسعي الأبدي للكمال الجسدي.',
      aboutP2: 'منصتنا تربط الرياضيين الطموحين بأبطال عالميين، وتوفر وصولاً لا مثيل له إلى حكمة التدريب والإرشاد الغذائي والتحفيز اللازم لتحويل جسدك.',
      ourMission: 'مهمتنا',
      missionText: 'الارتقاء بثقافة كمال الأجسام من خلال تعزيز مجتمع عالمي من الرياضيين المكرسين الملتزمين بالتميز والانضباط والتحسين المستمر.',
      ourVision: 'رؤيتنا',
      visionText: 'إنشاء الملاذ الرقمي النهائي حيث يتم تشكيل الأبطال، وتبادل المعرفة، واستمرار إرث كمال الأجسام في إلهام الأجيال القادمة.',
      aiCoach: 'مدرب ذكي للتغذية والتدريب',
      aiPrompt: 'اسألني أي شيء عن التدريب، التغذية، خطط الوجبات، المكملات، أو برامج التمارين!',
      askAbout: 'اسأل عن التدريب، التغذية، خطط الوجبات...',
      liveCommunityChat: 'محادثة المجتمع المباشرة',
      enterYourName: 'أدخل اسمك',
      yourName: 'اسمك...',
      joinChat: 'انضم للمحادثة',
      messageTheCommunity: 'راسل المجتمع...',
      contactUs: 'اتصل بنا',
      yourNamePlaceholder: 'اسمك',
      yourEmail: 'بريدك الإلكتروني',
      yourMessage: 'رسالتك',
      sendMessage: 'إرسال الرسالة',
      bodybuilderGame: 'لعبة كمال الأجسام',
      startGame: 'ابدأ اللعبة',
      strength: 'القوة',
      size: 'الحجم',
      stamina: 'التحمل',
      level: 'المستوى',
      experience: 'الخبرة',
      coins: 'العملات',
      selectExercise: 'اختر التمرين',
      benchPress: 'ضغط البنش',
      squat: 'سكوات',
      deadlift: 'ديدليفت',
      bicepCurl: 'عضلة البايسبس',
      shoulderPress: 'ضغط الكتف',
      doRep: 'مارس',
      rest: 'استرح',
      allExercises: 'جميع التمارين',
      beginner: 'مبتدئ',
      intermediate: 'متوسط',
      advanced: 'متقدم',
      chest: 'الصدر',
      back: 'الظهر',
      legs: 'الأرجل',
      shoulders: 'الأكتاف',
      arms: 'الذراعين',
      abs: 'البطن',
      sets: 'مجموعات',
      reps: 'عدات',
      restTime: 'راحة',
      howToPerform: 'طريقة الأداء',
      trainingPrograms: 'برامج التدريب',
      beginnerProgram: 'برنامج المبتدئين',
      intermediateProgram: 'برنامج المتوسطين',
      advancedProgram: 'برنامج المتقدمين',
      fullBodyWorkout: 'تمرين الجسم كامل',
      pushPullLegs: 'نظام دفع/سحب/أرجل',
      bodyPartSplit: 'تقسيم العضلات',
      workoutPlan: 'خطة التمرين',
      nutritionTips: 'نصائح تغذية'
    }
  };

  const t = translations[language];

  const allExercisesData = [
    {
      id: 1,
      name: { en: 'Bench Press', ar: 'ضغط البنش' },
      muscle: { en: 'Chest', ar: 'الصدر' },
      level: 'beginner',
      sets: { beginner: '3x10', intermediate: '4x8', advanced: '5x5' },
      rest: '90s',
      description: {
        en: '1. Lie on bench with feet flat\n2. Grip bar slightly wider than shoulders\n3. Lower bar to mid-chest\n4. Press up explosively\n5. Keep core tight throughout',
        ar: '1. استلقِ على البنش والقدمين مسطحتين\n2. أمسك البار بعرض أوسع من الكتفين\n3. أنزل البار إلى منتصف الصدر\n4. ادفع للأعلى بقوة\n5. حافظ على شد البطن طوال التمرين'
      },
      icon: '💪',
      animation: 'animate-bounce'
    },
    {
      id: 2,
      name: { en: 'Squat', ar: 'سكوات' },
      muscle: { en: 'Legs', ar: 'الأرجل' },
      level: 'beginner',
      sets: { beginner: '3x12', intermediate: '4x10', advanced: '5x8' },
      rest: '120s',
      description: {
        en: '1. Stand with feet shoulder-width\n2. Bar on upper back\n3. Bend knees and hips simultaneously\n4. Go down until thighs parallel\n5. Drive through heels to stand',
        ar: '1. قف والقدمين بعرض الكتفين\n2. البار على أعلى الظهر\n3. اثنِ الركبتين والوركين معاً\n4. انزل حتى تصبح الفخذين موازية للأرض\n5. ادفع من الكعبين للوقوف'
      },
      icon: '🦵',
      animation: 'animate-pulse'
    },
    {
      id: 3,
      name: { en: 'Deadlift', ar: 'ديدليفت' },
      muscle: { en: 'Back', ar: 'الظهر' },
      level: 'intermediate',
      sets: { beginner: '3x8', intermediate: '4x6', advanced: '5x3' },
      rest: '180s',
      description: {
        en: '1. Stand with bar over mid-foot\n2. Bend down and grip bar\n3. Keep back straight, chest up\n4. Drive through heels\n5. Stand fully, squeeze glutes',
        ar: '1. قف والبار فوق منتصف القدم\n2. انحنِ وأمسك البار\n3. حافظ على ظهر مستقيم وصدر مرفوع\n4. ادفع من الكعبين\n5. قف بشكل كامل واضغط المؤخرة'
      },
      icon: '🏋️',
      animation: 'animate-bounce'
    },
    {
      id: 4,
      name: { en: 'Pull-ups', ar: 'عقلة' },
      muscle: { en: 'Back', ar: 'الظهر' },
      level: 'intermediate',
      sets: { beginner: '3x5', intermediate: '4x8', advanced: '5x12' },
      rest: '90s',
      description: {
        en: '1. Hang from bar, hands shoulder-width\n2. Pull yourself up\n3. Chin over bar\n4. Lower with control\n5. Full extension at bottom',
        ar: '1. تعلق من البار، اليدين بعرض الكتفين\n2. اسحب نفسك للأعلى\n3. الذقن فوق البار\n4. انزل بتحكم\n5. امتداد كامل في الأسفل'
      },
      icon: '💪',
      animation: 'animate-pulse'
    },
    {
      id: 5,
      name: { en: 'Shoulder Press', ar: 'ضغط الكتف' },
      muscle: { en: 'Shoulders', ar: 'الأكتاف' },
      level: 'beginner',
      sets: { beginner: '3x10', intermediate: '4x8', advanced: '5x6' },
      rest: '90s',
      description: {
        en: '1. Sit or stand with dumbbells\n2. Start at shoulder height\n3. Press overhead\n4. Full extension at top\n5. Lower with control',
        ar: '1. اجلس أو قف مع الدامبلز\n2. ابدأ من مستوى الكتف\n3. اضغط للأعلى\n4. امتداد كامل في الأعلى\n5. انزل بتحكم'
      },
      icon: '🔥',
      animation: 'animate-bounce'
    },
    {
      id: 6,
      name: { en: 'Bicep Curl', ar: 'بايسبس' },
      muscle: { en: 'Arms', ar: 'الذراعين' },
      level: 'beginner',
      sets: { beginner: '3x12', intermediate: '4x10', advanced: '5x8' },
      rest: '60s',
      description: {
        en: '1. Stand with dumbbells at sides\n2. Keep elbows stationary\n3. Curl weights up\n4. Squeeze biceps at top\n5. Lower slowly',
        ar: '1. قف والدامبلز على الجانبين\n2. حافظ على المرفقين ثابتين\n3. ارفع الأوزان للأعلى\n4. اضغط البايسبس في الأعلى\n5. أنزل ببطء'
      },
      icon: '💪',
      animation: 'animate-pulse'
    },
    {
      id: 7,
      name: { en: 'Tricep Dips', ar: 'ترايسبس ديبس' },
      muscle: { en: 'Arms', ar: 'الذراعين' },
      level: 'intermediate',
      sets: { beginner: '3x8', intermediate: '4x10', advanced: '5x15' },
      rest: '60s',
      description: {
        en: '1. Support body on parallel bars\n2. Lower body by bending elbows\n3. Go down until 90 degrees\n4. Push back up\n5. Keep body upright',
        ar: '1. احمل جسمك على البارات المتوازية\n2. أنزل الجسم بثني المرفقين\n3. انزل حتى 90 درجة\n4. ادفع للأعلى\n5. حافظ على الجسم مستقيماً'
      },
      icon: '🔥',
      animation: 'animate-bounce'
    },
    {
      id: 8,
      name: { en: 'Plank', ar: 'بلانك' },
      muscle: { en: 'Abs', ar: 'البطن' },
      level: 'beginner',
      sets: { beginner: '3x30s', intermediate: '3x60s', advanced: '3x90s' },
      rest: '60s',
      description: {
        en: '1. Forearms on ground\n2. Body in straight line\n3. Engage core tight\n4. Hold position\n5. Breathe steadily',
        ar: '1. الساعدين على الأرض\n2. الجسم في خط مستقيم\n3. شد عضلات البطن\n4. حافظ على الوضعية\n5. تنفس بانتظام'
      },
      icon: '⚡',
      animation: 'animate-pulse'
    },
    {
      id: 9,
      name: { en: 'Leg Press', ar: 'ليج بريس' },
      muscle: { en: 'Legs', ar: 'الأرجل' },
      level: 'beginner',
      sets: { beginner: '3x12', intermediate: '4x10', advanced: '5x8' },
      rest: '90s',
      description: {
        en: '1. Sit on machine, feet on platform\n2. Push platform away\n3. Extend legs fully\n4. Lower with control\n5. Don\'t lock knees at top',
        ar: '1. اجلس على الجهاز، القدمين على المنصة\n2. ادفع المنصة بعيداً\n3. مد الساقين بالكامل\n4. أنزل بتحكم\n5. لا تقفل الركبتين في الأعلى'
      },
      icon: '🦵',
      animation: 'animate-bounce'
    },
    {
      id: 10,
      name: { en: 'Lat Pulldown', ar: 'سحب عالي' },
      muscle: { en: 'Back', ar: 'الظهر' },
      level: 'beginner',
      sets: { beginner: '3x12', intermediate: '4x10', advanced: '5x8' },
      rest: '90s',
      description: {
        en: '1. Sit at machine, grip bar wide\n2. Pull bar to upper chest\n3. Squeeze shoulder blades\n4. Return with control\n5. Keep chest up',
        ar: '1. اجلس على الجهاز، أمسك البار بعرض واسع\n2. اسحب البار لأعلى الصدر\n3. اضغط لوحي الكتف\n4. ارجع بتحكم\n5. حافظ على الصدر مرفوعاً'
      },
      icon: '💪',
      animation: 'animate-pulse'
    }
  ];

  const trainingPrograms = [
    {
      id: 1,
      name: { en: 'Beginner Full Body', ar: 'برنامج مبتدئ للجسم كامل' },
      level: 'beginner',
      duration: { en: '8 weeks', ar: '8 أسابيع' },
      frequency: { en: '3 days/week', ar: '3 أيام/أسبوع' },
      description: {
        en: 'Perfect for beginners. Full body workout 3x per week with compound movements.',
        ar: 'مثالي للمبتدئين. تمرين الجسم كامل 3 مرات بالأسبوع مع التمارين المركبة.'
      },
      workouts: [
        { day: 'Day 1', exercises: ['Squat', 'Bench Press', 'Lat Pulldown', 'Shoulder Press', 'Plank'] },
        { day: 'Day 2', exercises: ['Deadlift', 'Pull-ups', 'Leg Press', 'Bicep Curl', 'Plank'] },
        { day: 'Day 3', exercises: ['Bench Press', 'Squat', 'Shoulder Press', 'Tricep Dips', 'Plank'] }
      ],
      nutrition: {
        en: 'Eat 0.8g protein per lb bodyweight. 5-6 meals daily. Drink 1 gallon water.',
        ar: 'تناول 0.8 جرام بروتين لكل رطل من وزن الجسم. 5-6 وجبات يومياً. اشرب 1 جالون ماء.'
      }
    },
    {
      id: 2,
      name: { en: 'Intermediate Push/Pull/Legs', ar: 'برنامج متوسط دفع/سحب/أرجل' },
      level: 'intermediate',
      duration: { en: '12 weeks', ar: '12 أسبوع' },
      frequency: { en: '6 days/week', ar: '6 أيام/أسبوع' },
      description: {
        en: 'Advanced split for muscle growth. Train each muscle group 2x per week.',
        ar: 'تقسيم متقدم لنمو العضلات. درب كل مجموعة عضلية مرتين بالأسبوع.'
      },
      workouts: [
        { day: 'Push', exercises: ['Bench Press', 'Shoulder Press', 'Tricep Dips'] },
        { day: 'Pull', exercises: ['Deadlift', 'Pull-ups', 'Lat Pulldown', 'Bicep Curl'] },
        { day: 'Legs', exercises: ['Squat', 'Leg Press', 'Plank'] }
      ],
      nutrition: {
        en: 'Eat 1g protein per lb bodyweight. 250-500 calorie surplus. Track macros daily.',
        ar: 'تناول 1 جرام بروتين لكل رطل. زيادة 250-500 سعرة. تتبع الماكروز يومياً.'
      }
    },
    {
      id: 3,
      name: { en: 'Advanced Body Part Split', ar: 'برنامج متقدم تقسيم العضلات' },
      level: 'advanced',
      duration: { en: '16 weeks', ar: '16 أسبوع' },
      frequency: { en: '5-6 days/week', ar: '5-6 أيام/أسبوع' },
      description: {
        en: 'For experienced lifters. High volume training focused on muscle detail.',
        ar: 'للرياضيين المتمرسين. تدريب عالي الحجم يركز على تفاصيل العضلات.'
      },
      workouts: [
        { day: 'Chest', exercises: ['Bench Press'] },
        { day: 'Back', exercises: ['Deadlift', 'Pull-ups', 'Lat Pulldown'] },
        { day: 'Shoulders', exercises: ['Shoulder Press'] },
        { day: 'Arms', exercises: ['Bicep Curl', 'Tricep Dips'] },
        { day: 'Legs', exercises: ['Squat', 'Leg Press'] }
      ],
      nutrition: {
        en: 'Eat 1.2g protein per lb. Meal timing crucial. Consider supplements: creatine, BCAA.',
        ar: 'تناول 1.2 جرام بروتين لكل رطل. توقيت الوجبات مهم. فكر بالمكملات: كرياتين، BCAA.'
      }
    }
  ];

  const exercises = [
    { name: t.benchPress, type: 'strength', gain: { strength: 3, size: 2, stamina: 1 }, exp: 20, icon: '💪' },
    { name: t.squat, type: 'size', gain: { strength: 2, size: 3, stamina: 2 }, exp: 25, icon: '🦵' },
    { name: t.deadlift, type: 'strength', gain: { strength: 4, size: 2, stamina: 1 }, exp: 30, icon: '🏋️' },
    { name: t.bicepCurl, type: 'size', gain: { strength: 1, size: 3, stamina: 1 }, exp: 15, icon: '💪' },
    { name: t.shoulderPress, type: 'strength', gain: { strength: 3, size: 2, stamina: 1 }, exp: 20, icon: '🔥' }
  ];

  const startNewGame = () => {
    setGameStarted(true);
    setPlayerStats({
      strength: 10,
      size: 10,
      stamina: 10,
      level: 1,
      experience: 0,
      coins: 100
    });
    setCurrentExercise(null);
    setRepsCompleted(0);
    setGameMessage(language === 'en' ? 'Welcome to the Gym! Select an exercise to begin training.' : 'مرحباً في الجيم! اختر تمرين لتبدأ التدريب.');
  };

  const selectExercise = (exercise) => {
    setCurrentExercise(exercise);
    setRepsCompleted(0);
    setGameMessage(language === 'en' ? `You selected ${exercise.name}! Click DO REP to train.` : `اخترت ${exercise.name}! اضغط مارس للتدريب.`);
  };

  const doRep = () => {
    if (!currentExercise) return;
    
    const newReps = repsCompleted + 1;
    setRepsCompleted(newReps);
    
    if (newReps >= 10) {
      const newStats = {
        ...playerStats,
        strength: playerStats.strength + currentExercise.gain.strength,
        size: playerStats.size + currentExercise.gain.size,
        stamina: playerStats.stamina + currentExercise.gain.stamina,
        experience: playerStats.experience + currentExercise.exp,
        coins: playerStats.coins + 10
      };
      
      if (newStats.experience >= playerStats.level * 100) {
        newStats.level = playerStats.level + 1;
        newStats.experience = 0;
        setGameMessage(language === 'en' ? `🎉 LEVEL UP! You're now level ${newStats.level}!` : `🎉 مستوى جديد! أنت الآن في المستوى ${newStats.level}!`);
      } else {
        setGameMessage(language === 'en' ? `💪 Set Complete! +${currentExercise.gain.strength} Strength, +${currentExercise.gain.size} Size, +${currentExercise.gain.stamina} Stamina` : `💪 أكملت المجموعة! +${currentExercise.gain.strength} قوة، +${currentExercise.gain.size} حجم، +${currentExercise.gain.stamina} تحمل`);
      }
      
      setPlayerStats(newStats);
      setCurrentExercise(null);
      setRepsCompleted(0);
    } else {
      setGameMessage(language === 'en' ? `Rep ${newReps}/10 - Keep going!` : `عدة ${newReps}/10 - استمر!`);
    }
  };

  const athletes = [
    {
      id: 1,
      name: "Chris Bumstead",
      title: "5x Mr. Olympia Classic Physique",
      speciality: "Classic Physique",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=500&fit=crop",
      stats: { competitions: 25, wins: 18, weight: "235 lbs" }
    }
  ];

  const botResponses = {
    greetings: [
      { en: "Hello! I'm your AI nutrition and training coach. How can I help you today?", ar: "مرحباً! أنا مدربك الذكي للتغذية والتدريب. كيف يمكنني مساعدتك اليوم؟" },
      { en: "Hey there! Ready to discuss training, nutrition, or meal plans?", ar: "أهلاً! مستعد لمناقشة التدريب، التغذية، أو خطط الوجبات؟" },
      { en: "Welcome! Ask me anything about bodybuilding, nutrition, or supplements!", ar: "مرحباً! اسألني أي شيء عن كمال الأجسام، التغذية، أو المكملات!" }
    ],
    training: [
      { en: "For optimal muscle growth, focus on progressive overload with compound movements. Train each muscle group 2x per week with 48-72 hours rest between sessions.", ar: "للنمو العضلي الأمثل، ركز على الزيادة التدريجية مع التمارين المركبة. درب كل مجموعة عضلية مرتين بالأسبوع مع راحة 48-72 ساعة بين الجلسات." },
      { en: "Consider a push/pull/legs split for balanced development. Prioritize form over weight and track your progress consistently.", ar: "فكر في نظام دفع/سحب/أرجل للتطور المتوازن. أعط الأولوية للشكل على الوزن وتتبع تقدمك باستمرار." }
    ],
    nutrition: [
      { en: "Aim for 1g protein per lb of bodyweight. Complex carbs pre-workout, fast-digesting post-workout. Don't neglect healthy fats for hormone production.", ar: "استهدف 1 جرام بروتين لكل رطل من وزن الجسم. كربوهيدرات معقدة قبل التمرين، سريعة الهضم بعده. لا تهمل الدهون الصحية لإنتاج الهرمونات." },
      { en: "Meal timing matters! Eat 5-6 smaller meals throughout the day to maintain anabolic state. Stay hydrated with at least 1 gallon of water daily.", ar: "توقيت الوجبات مهم! تناول 5-6 وجبات صغيرة يومياً للحفاظ على الحالة البنائية. ابقَ رطباً مع جالون ماء يومياً على الأقل." },
      { en: "Sample daily meal plan: Breakfast - 4 eggs + oatmeal, Snack - protein shake, Lunch - chicken breast + rice + veggies, Snack - Greek yogurt + nuts, Dinner - salmon + sweet potato + salad, Before bed - casein protein shake.", ar: "خطة وجبات يومية نموذجية: الإفطار - 4 بيضات + شوفان، وجبة خفيفة - مخفوق بروتين، الغداء - صدر دجاج + أرز + خضار، وجبة خفيفة - زبادي يوناني + مكسرات، العشاء - سلمون + بطاطا حلوة + سلطة، قبل النوم - مخفوق كازين." }
    ],
    supplements: [
      { en: "Essential supplements: Whey protein, creatine monohydrate, omega-3s, vitamin D, and a quality multivitamin. Remember, supplements enhance a solid diet, they don't replace it.", ar: "المكملات الأساسية: واي بروتين، كرياتين مونوهيدرات، أوميغا 3، فيتامين د، ومالتي فيتامين جيد. تذكر، المكملات تعزز النظام الغذائي الجيد، لا تستبدله." },
      { en: "Creatine is one of the most researched supplements with proven benefits for strength and muscle gain. Load with 20g daily for 5 days, then maintain with 5g daily.", ar: "الكرياتين من أكثر المكملات المدروسة مع فوائد مثبتة للقوة والنمو العضلي. ابدأ بـ 20 جرام يومياً لمدة 5 أيام، ثم حافظ على 5 جرام يومياً." },
      { en: "Pre-workout supplements: Consider caffeine (200-300mg), beta-alanine, and citrulline malate for enhanced performance and pump.", ar: "مكملات قبل التمرين: فكر بالكافيين (200-300 مجم)، بيتا ألانين، وسيترولين مالات لأداء أفضل وضخ دم أقوى." }
    ],
    recovery: [
      { en: "Sleep is crucial - aim for 7-9 hours per night. Growth hormone peaks during deep sleep. Active recovery like light cardio and stretching helps nutrient delivery.", ar: "النوم حاسم - استهدف 7-9 ساعات ليلياً. هرمون النمو يبلغ ذروته خلال النوم العميق. التعافي النشط مثل الكارديو الخفيف والتمدد يساعد في توصيل المغذيات." },
      { en: "Listen to your body. Overtraining leads to injury and stalled progress. Deload every 4-6 weeks and prioritize mobility work.", ar: "استمع لجسمك. الإفراط في التدريب يؤدي للإصابة وتوقف التقدم. خفف الأحمال كل 4-6 أسابيع وأعط الأولوية لتمارين الحركة." }
    ],
    competitions: [
      { en: "Competition prep typically starts 12-16 weeks out. Gradually reduce calories while maintaining protein high. Practice posing daily - it's an art form!", ar: "التحضير للمسابقات يبدأ عادة قبل 12-16 أسبوعاً. قلل السعرات تدريجياً مع الحفاظ على البروتين عالياً. تدرب على الوقفات يومياً - إنه فن!" },
      { en: "Peak week is critical: manipulate water, sodium, and carbs to achieve that dry, full look on stage. Work with an experienced coach for best results.", ar: "أسبوع الذروة حاسم: تلاعب بالماء، الصوديوم، والكربوهيدرات لتحقيق المظهر الجاف والممتلئ على المسرح. اعمل مع مدرب محترف لأفضل النتائج." }
    ],
    mealplan: [
      { en: "Here's a bulking meal plan (3000 cal):\nMeal 1: 4 whole eggs, 1 cup oatmeal, banana\nMeal 2: Protein shake with milk\nMeal 3: 8oz chicken, 2 cups rice, veggies\nMeal 4: Greek yogurt, almonds, apple\nMeal 5: 8oz salmon, sweet potato, salad\nMeal 6: Casein shake before bed", ar: "خطة وجبات للتضخيم (3000 سعرة):\nوجبة 1: 4 بيضات كاملة، كوب شوفان، موزة\nوجبة 2: مخفوق بروتين بالحليب\nوجبة 3: 8 أونصة دجاج، كوبين أرز، خضار\nوجبة 4: زبادي يوناني، لوز، تفاحة\nوجبة 5: 8 أونصة سلمون، بطاطا حلوة، سلطة\nوجبة 6: مخفوق كازين قبل النوم" },
      { en: "Cutting meal plan (2000 cal):\nMeal 1: 4 egg whites, 1/2 cup oatmeal\nMeal 2: Whey protein shake\nMeal 3: 6oz chicken breast, 1 cup rice, greens\nMeal 4: Tuna, rice cakes\nMeal 5: 6oz tilapia, asparagus, small salad\nMeal 6: Casein shake", ar: "خطة وجبات للتنشيف (2000 سعرة):\nوجبة 1: 4 بياض بيض، نصف كوب شوفان\nوجبة 2: مخفوق واي بروتين\nوجبة 3: 6 أونصة صدر دجاج، كوب أرز، خضار\nوجبة 4: تونة، كعك أرز\nوجبة 5: 6 أونصة سمك بلطي، هليون، سلطة صغيرة\nوجبة 6: مخفوق كازين" }
    ],
    default: [
      { en: "That's a great question! I can help with training programs, nutrition plans, meal timing, supplements, or competition prep. What would you like to know?", ar: "سؤال رائع! يمكنني المساعدة ببرامج التدريب، خطط التغذية، توقيت الوجبات، المكملات، أو التحضير للمسابقات. ماذا تريد أن تعرف؟" }
    ]
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    liveChatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [liveChatMessages]);

  const getBotResponse = (message) => {
    const lowerMsg = message.toLowerCase();
    const lang = language;
    
    if (lowerMsg.match(/hello|hi|hey|greet|مرحبا|أهلا|السلام/)) {
      const responses = botResponses.greetings;
      return responses[Math.floor(Math.random() * responses.length)][lang];
    }
    if (lowerMsg.match(/train|workout|exercise|lift|routine|program|تمرين|تدريب|برنامج/)) {
      const responses = botResponses.training;
      return responses[Math.floor(Math.random() * responses.length)][lang];
    }
    if (lowerMsg.match(/nutrition|diet|food|eat|meal|calorie|تغذية|طعام|أكل|وجبة|سعرة/)) {
      const responses = botResponses.nutrition;
      return responses[Math.floor(Math.random() * responses.length)][lang];
    }
    if (lowerMsg.match(/supplement|protein|creatine|vitamin|مكمل|بروتين|كرياتين|فيتامين/)) {
      const responses = botResponses.supplements;
      return responses[Math.floor(Math.random() * responses.length)][lang];
    }
    if (lowerMsg.match(/recovery|rest|sleep|overtraining|استشفاء|راحة|نوم/)) {
      const responses = botResponses.recovery;
      return responses[Math.floor(Math.random() * responses.length)][lang];
    }
    if (lowerMsg.match(/competition|contest|stage|prep|posing|مسابقة|بطولة|تحضير/)) {
      const responses = botResponses.competitions;
      return responses[Math.floor(Math.random() * responses.length)][lang];
    }
    if (lowerMsg.match(/meal plan|خطة وجبات|وجبات يومية/)) {
      const responses = botResponses.mealplan;
      return responses[Math.floor(Math.random() * responses.length)][lang];
    }
    
    return botResponses.default[0][lang];
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = { text: inputMessage, sender: 'user', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    setChatMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    setTimeout(() => {
      const botMsg = { text: getBotResponse(inputMessage), sender: 'bot', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
      setChatMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  const handleLiveChatSubmit = (e) => {
    e.preventDefault();
    if (!liveInputMessage.trim()) return;

    const msg = { 
      text: liveInputMessage, 
      sender: username, 
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      isCurrentUser: true
    };
    setLiveChatMessages(prev => [...prev, msg]);
    setLiveInputMessage('');

    // Simulate other users responding
    if (Math.random() > 0.5) {
      setTimeout(() => {
        const responses = [
          "Great point! I've been following a similar approach.",
          "That's interesting. What's your current split?",
          "Have you tried incorporating more volume?",
          "Check out our featured athletes for more tips!",
          "I recommend progressive overload for best results."
        ];
        const randomUser = ["Alex", "Jordan", "Sam", "Chris", "Taylor"][Math.floor(Math.random() * 5)];
        const reply = { 
          text: responses[Math.floor(Math.random() * responses.length)], 
          sender: randomUser, 
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
          isCurrentUser: false
        };
        setLiveChatMessages(prev => [...prev, reply]);
      }, 2000);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    
    // Create mailto link
    const mailtoLink = `mailto:alhasi.awos@gmail.com?subject=Message from ${encodeURIComponent(contactForm.name)}&body=${encodeURIComponent(`Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`)}`;
    window.location.href = mailtoLink;
    
    // Reset form
    setContactForm({ name: '', email: '', message: '' });
    setShowContactForm(false);
    alert('Your email client will open to send the message!');
  };

  const StarField = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {[...Array(100)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            width: Math.random() * 3 + 'px',
            height: Math.random() * 3 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animationDelay: Math.random() * 3 + 's',
            animationDuration: Math.random() * 3 + 2 + 's'
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden">
      <StarField />
      
      {/* Cosmic Background Effect */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-600 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 backdrop-blur-md bg-black/40 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Dumbbell className="w-8 h-8 text-cyan-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                AWS ALHASI
              </span>
            </div>
            <div className="flex space-x-6 items-center">
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-300 text-sm font-semibold"
              >
                {language === 'en' ? 'العربية' : 'English'}
              </button>
              {['home', 'athletes', 'exercises', 'programs', 'game', 'about'].map(section => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === section
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-600 shadow-lg shadow-cyan-500/50'
                      : 'hover:bg-gray-800'
                  }`}
                >
                  {t[section]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {activeSection === 'home' && (
          <div className="space-y-16 animate-fadeIn">
            <div className="text-center space-y-6">
              <h1 className="text-7xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-600 bg-clip-text text-transparent animate-pulse">
                {t.forgeYourLegacy}
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                {t.tagline}
              </p>
              <button 
                onClick={() => setShowContactForm(true)}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
              >
                {t.startJourney}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Star, title: t.eliteTraining, desc: t.eliteTrainingDesc },
                { icon: Users, title: t.community, desc: t.communityDesc },
                { icon: Dumbbell, title: t.transform, desc: t.transformDesc }
              ].map((feature, idx) => (
                <div key={idx} className="p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105">
                  <feature.icon className="w-12 h-12 text-cyan-400 mb-4" />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'athletes' && (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-12">
              {t.legendaryAthletes}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-8 max-w-md mx-auto">
              {athletes.map((athlete) => (
                <div key={athlete.id} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-cyan-500 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={athlete.image} 
                      alt={athlete.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-yellow-400" />
                      <span className="text-sm text-cyan-400 font-semibold">{athlete.title}</span>
                    </div>
                    <h3 className="text-2xl font-bold">{athlete.name}</h3>
                    <p className="text-gray-300 text-sm">{athlete.speciality}</p>
                    <div className="pt-4 border-t border-gray-700 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <p className="text-gray-400">{t.contests}</p>
                        <p className="font-bold text-cyan-400">{athlete.stats.competitions}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">{t.wins}</p>
                        <p className="font-bold text-cyan-400">{athlete.stats.wins}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">{t.weight}</p>
                        <p className="font-bold text-cyan-400">{athlete.stats.weight}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'exercises' && (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-12">
              {t.allExercises}
            </h2>
            
            {/* Filter Tabs */}
            <div className="flex justify-center gap-4 mb-8">
              {['beginner', 'intermediate', 'advanced'].map(level => (
                <button
                  key={level}
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 font-bold hover:shadow-lg transition-all"
                >
                  {t[level]}
                </button>
              ))}
            </div>

            {/* Exercises Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allExercisesData.map((exercise) => (
                <div key={exercise.id} className={`p-6 rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105 ${exercise.animation}`}>
                  <div className="text-center mb-4">
                    <div className="text-6xl mb-3">{exercise.icon}</div>
                    <h3 className="text-2xl font-bold text-cyan-400 mb-1">{exercise.name[language]}</h3>
                    <p className="text-sm text-purple-400">{exercise.muscle[language]}</p>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">{t.beginner}:</span>
                      <span className="font-bold text-green-400">{exercise.sets.beginner}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">{t.intermediate}:</span>
                      <span className="font-bold text-yellow-400">{exercise.sets.intermediate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">{t.advanced}:</span>
                      <span className="font-bold text-red-400">{exercise.sets.advanced}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">{t.restTime}:</span>
                      <span className="font-bold text-cyan-400">{exercise.rest}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-700">
                    <h4 className="text-sm font-bold text-purple-400 mb-2">{t.howToPerform}</h4>
                    <p className="text-xs text-gray-300 whitespace-pre-line leading-relaxed">
                      {exercise.description[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'programs' && (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-12">
              {t.trainingPrograms}
            </h2>

            <div className="space-y-8">
              {trainingPrograms.map((program) => (
                <div key={program.id} className="p-8 rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border-2 border-cyan-500/50 hover:border-cyan-500 transition-all duration-300">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-3xl font-bold text-cyan-400 mb-2">{program.name[language]}</h3>
                      <p className="text-gray-300">{program.description[language]}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-lg font-bold ${
                      program.level === 'beginner' ? 'bg-green-500' :
                      program.level === 'intermediate' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}>
                      {t[program.level]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="p-4 rounded-xl bg-gray-800/50">
                      <p className="text-sm text-gray-400 mb-1">{language === 'en' ? 'Duration' : 'المدة'}</p>
                      <p className="text-xl font-bold text-cyan-400">{program.duration[language]}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-gray-800/50">
                      <p className="text-sm text-gray-400 mb-1">{language === 'en' ? 'Frequency' : 'التكرار'}</p>
                      <p className="text-xl font-bold text-purple-400">{program.frequency[language]}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-xl font-bold text-purple-400 mb-4">{t.workoutPlan}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {program.workouts.map((workout, idx) => (
                        <div key={idx} className="p-4 rounded-xl bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-purple-500/30">
                          <h5 className="font-bold text-cyan-400 mb-2">{workout.day}</h5>
                          <ul className="text-sm text-gray-300 space-y-1">
                            {workout.exercises.map((ex, i) => (
                              <li key={i}>• {ex}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-gradient-to-r from-green-900/30 to-cyan-900/30 border border-green-500/30">
                    <h4 className="text-lg font-bold text-green-400 mb-2">{t.nutritionTips}</h4>
                    <p className="text-gray-300">{program.nutrition[language]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'game' && (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-12">
              {t.bodybuilderGame}
            </h2>
            
            {!gameStarted ? (
              <div className="max-w-2xl mx-auto text-center space-y-8">
                <div className="p-12 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500">
                  <Dumbbell className="w-24 h-24 mx-auto mb-6 text-cyan-400 animate-pulse" />
                  <h3 className="text-3xl font-bold mb-4">{language === 'en' ? 'Build Your Champion!' : 'ابنِ بطلك!'}</h3>
                  <p className="text-gray-300 text-lg mb-8">
                    {language === 'en' ? 'Train hard, gain stats, and become a bodybuilding legend!' : 'تدرب بجد، اكسب النقاط، وكن أسطورة كمال أجسام!'}
                  </p>
                  <button
                    onClick={startNewGame}
                    className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
                  >
                    {t.startGame}
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-6xl mx-auto space-y-6">
                {/* Player Stats */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  {[
                    { label: t.level, value: playerStats.level, color: 'from-yellow-500 to-orange-500', icon: '⭐' },
                    { label: t.strength, value: playerStats.strength, color: 'from-red-500 to-pink-500', icon: '💪' },
                    { label: t.size, value: playerStats.size, color: 'from-purple-500 to-blue-500', icon: '🔥' },
                    { label: t.stamina, value: playerStats.stamina, color: 'from-green-500 to-cyan-500', icon: '⚡' },
                    { label: t.experience, value: `${playerStats.experience}/${playerStats.level * 100}`, color: 'from-cyan-500 to-blue-500', icon: '📈' },
                    { label: t.coins, value: playerStats.coins, color: 'from-yellow-500 to-yellow-600', icon: '🪙' }
                  ].map((stat, idx) => (
                    <div key={idx} className={`p-4 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                      <div className="text-2xl mb-1">{stat.icon}</div>
                      <div className="text-xs opacity-90">{stat.label}</div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                    </div>
                  ))}
                </div>

                {/* Game Message */}
                {gameMessage && (
                  <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/50 text-center text-lg font-semibold animate-pulse">
                    {gameMessage}
                  </div>
                )}

                {/* Exercise Selection */}
                <div className="p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700">
                  <h3 className="text-2xl font-bold mb-4 text-cyan-400">{t.selectExercise}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {exercises.map((exercise, idx) => (
                      <button
                        key={idx}
                        onClick={() => selectExercise(exercise)}
                        className={`p-4 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                          currentExercise?.name === exercise.name
                            ? 'bg-gradient-to-br from-cyan-500 to-purple-600 shadow-lg shadow-cyan-500/50'
                            : 'bg-gray-800 hover:bg-gray-700'
                        }`}
                      >
                        <div className="text-4xl mb-2">{exercise.icon}</div>
                        <div className="font-bold text-sm">{exercise.name}</div>
                        <div className="text-xs text-gray-400 mt-2">
                          +{exercise.gain.strength}/{exercise.gain.size}/{exercise.gain.stamina}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Training Controls */}
                {currentExercise && (
                  <div className="p-8 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-cyan-500 text-center space-y-6">
                    <div className="text-5xl mb-4">{currentExercise.icon}</div>
                    <h3 className="text-3xl font-bold text-cyan-400">{currentExercise.name}</h3>
                    <div className="text-6xl font-bold text-white mb-4">
                      {repsCompleted} / 10
                    </div>
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={doRep}
                        className="px-12 py-6 bg-gradient-to-r from-green-500 to-cyan-500 rounded-xl font-bold text-2xl hover:shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        {t.doRep} 💪
                      </button>
                      <button
                        onClick={() => {
                          setCurrentExercise(null);
                          setRepsCompleted(0);
                          setGameMessage(language === 'en' ? 'Select another exercise!' : 'اختر تمرين آخر!');
                        }}
                        className="px-8 py-6 bg-gradient-to-r from-gray-600 to-gray-700 rounded-xl font-bold text-xl hover:shadow-lg transition-all duration-300"
                      >
                        {t.rest} 😴
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeSection === 'about' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-8">
              {t.aboutTitle}
            </h2>
            <div className="prose prose-invert prose-lg max-w-none space-y-6 text-gray-300">
              <p className="text-xl leading-relaxed">
                {t.aboutP1}
              </p>
              <p className="text-lg leading-relaxed">
                {t.aboutP2}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
                <div className="p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-4">{t.ourMission}</h3>
                  <p>{t.missionText}</p>
                </div>
                <div className="p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700">
                  <h3 className="text-2xl font-bold text-purple-400 mb-4">{t.ourVision}</h3>
                  <p>{t.visionText}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* AI Chatbot */}
      {showChatbot && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/50 z-50 flex flex-col animate-slideUp">
          <div className="p-4 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="w-6 h-6" />
              <span className="font-bold">{t.aiCoach}</span>
            </div>
            <button onClick={() => setShowChatbot(false)} className="hover:bg-white/20 rounded-lg p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.length === 0 && (
              <div className="text-center text-gray-400 mt-8">
                <Bot className="w-16 h-16 mx-auto mb-4 text-cyan-400" />
                <p>{t.aiPrompt}</p>
              </div>
            )}
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.sender === 'user' 
                    ? 'bg-gradient-to-r from-cyan-600 to-purple-600' 
                    : 'bg-gray-800'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                  <span className="text-xs text-gray-400 mt-1 block">{msg.time}</span>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="p-4 border-t border-gray-800">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit(e)}
                placeholder={t.askAbout}
                className="flex-1 bg-gray-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <button onClick={handleChatSubmit} className="bg-gradient-to-r from-cyan-600 to-purple-600 p-2 rounded-lg hover:shadow-lg transition-all">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Chat */}
      {showLiveChat && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-purple-500/50 z-50 flex flex-col animate-slideUp">
          <div className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="w-6 h-6" />
              <span className="font-bold">{t.liveCommunityChat}</span>
            </div>
            <button onClick={() => setShowLiveChat(false)} className="hover:bg-white/20 rounded-lg p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {!hasSetUsername ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="w-full space-y-4">
                <h3 className="text-xl font-bold text-center">{t.enterYourName}</h3>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={t.yourName}
                  className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && username.trim()) {
                      setHasSetUsername(true);
                    }
                  }}
                />
                <button
                  onClick={() => username.trim() && setHasSetUsername(true)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-lg font-bold hover:shadow-lg transition-all"
                >
                  {t.joinChat}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {liveChatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] space-y-1`}>
                      <span className="text-xs text-gray-400 px-2">{msg.sender}</span>
                      <div className={`p-3 rounded-lg ${
                        msg.isCurrentUser 
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                          : 'bg-gray-800'
                      }`}>
                        <p className="text-sm">{msg.text}</p>
                        <span className="text-xs text-gray-400 mt-1 block">{msg.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={liveChatEndRef} />
              </div>
              <div className="p-4 border-t border-gray-800">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={liveInputMessage}
                    onChange={(e) => setLiveInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleLiveChatSubmit(e)}
                    placeholder={t.messageTheCommunity}
                    className="flex-1 bg-gray-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button onClick={handleLiveChatSubmit} className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg hover:shadow-lg transition-all">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-gray-900 rounded-2xl border border-cyan-500/50 max-w-md w-full p-8 relative">
            <button onClick={() => setShowContactForm(false)} className="absolute top-4 right-4 hover:bg-gray-800 rounded-lg p-2">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">{t.contactUs}</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder={t.yourNamePlaceholder}
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <input
                type="email"
                placeholder={t.yourEmail}
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <textarea
                placeholder={t.yourMessage}
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                rows="4"
                className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <button onClick={handleContactSubmit} className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 py-3 rounded-lg font-bold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all">
                {t.sendMessage}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-40">
        <button
          onClick={() => setShowChatbot(!showChatbot)}
          className="w-14 h-14 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-110 flex items-center justify-center"
        >
          <Bot className="w-6 h-6" />
        </button>
        <button
          onClick={() => setShowLiveChat(!showLiveChat)}
          className="w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-110 flex items-center justify-center"
        >
          <Users className="w-6 h-6" />
        </button>
        <button
          onClick={() => setShowContactForm(true)}
          className="w-14 h-14 bg-gradient-to-r from-pink-600 to-orange-600 rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all transform hover:scale-110 flex items-center justify-center"
        >
          <Mail className="w-6 h-6" />
        </button>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(100%); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default CosmicBodybuildingSite;