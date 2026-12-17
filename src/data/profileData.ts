export interface PlayingStyleItem {
  index: string;
  title: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  type: 'collective' | 'individual';
  typeLabel: string;
  title: string;
  description: string;
  citationId?: number;
}

export interface StatRow {
  id: string;
  season: string;
  team: string;
  category: 'club' | 'national';
  matches: number;
  goals: number;
  assists: number;
}

export interface ReferenceItem {
  id: number;
  title: string;
  source: string;
  publishedDate: string;
  accessDate: string;
}

export interface TimelineEntry {
  title: string;
  subtitle: string;
  period: string;
  summary: string;
}

export interface ArchiveReport {
  id: string;
  kicker: string;
  date: string;
  headline: string;
  excerpt: string;
  fullNote: string;
}

export interface ReaderComment {
  id: string;
  author: string;
  date: string;
  body: string;
  isUserAdded?: boolean;
}

export const ARTICLE_META = {
  publicationName: 'الخليج الرياضي',
  articleId: '736809',
  publishedYear: '2023',
  publishedDateFull: 'الخميس 14 سبتمبر 2023',
  publishedStatus: 'منشور منذ 2023',
  dateline: 'بغداد — متابعة خاصة',
  readTime: '4 دقائق قراءة',
  editorialLabel: 'ملف موثق بالمراجع الرسمية',
  breadcrumbs: ['الرئيسية', 'رياضة', 'رياضة عربية', 'الدوري العراقي', 'نادي القوة الجوية'],
  headline:
    'ملف الخليج الخاص: علي مثنى حسن.. من الفئات العمرية للصقور إلى مهاجم المنتخب العراقي',
  deck: 'قراءة موثقة في مسيرة المهاجم العراقي الشاب علي مثنى حسن مع نادي القوة الجوية وأسود الرافدين، متضمنة الأرقام التقديرية، أسلوب اللعب، وسجل البطولات الجماعية والفردية في سباق الكرة العراقية.',
  photoUrl: '/assets/aistudio/___e4dc4478.jpg',
  photoCaption: 'علي مثنى حسن (يمين الصورة، القميص رقم 4) خلال احتفاله بقميص المنتخب العراقي',
  photoCredit: 'رقم القميص 4 · أرشيف الخليج الرياضي',
};

export const PLAYING_STYLE_ITEMS: PlayingStyleItem[] = [
  {
    index: '01.',
    title: 'السرعة الانفجارية',
    description: 'القدرة على تجاوز المدافعين في المساحات الضيقة وبناء الهجمات المرتدة السريعة.',
  },
  {
    index: '02.',
    title: 'الذكاء التموضعي',
    description: 'اختيار التمركز الصحيح داخل الصندوق وخارجه لاستلام الكرة وتوزيع اللعب.',
  },
  {
    index: '03.',
    title: 'الإنهاء الدقيق',
    description: 'دقة عالية في التسديد بكلتا القدمين، مع تميّز ملحوظ في التعامل مع الكرات العرضية.',
  },
];

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'iraqi-league',
    type: 'collective',
    typeLabel: 'إنجاز جماعي',
    title: 'الدوري العراقي الممتاز',
    description: 'التتويج بلقب الدوري مع نادي القوة الجوية.',
  },
  {
    id: 'iraq-cup',
    type: 'collective',
    typeLabel: 'إنجاز جماعي',
    title: 'كأس العراق',
    description: 'تحقيق اللقب من خلال أداء متميز في الأدوار الإقصائية.',
  },
  {
    id: 'super-cup',
    type: 'collective',
    typeLabel: 'إنجاز جماعي',
    title: 'كأس السوبر العراقي',
    description: 'التتويج باللقب في مواجهات حاسمة بقميص الصقور.',
  },
  {
    id: 'youth-championships',
    type: 'collective',
    typeLabel: 'إنجاز جماعي',
    title: 'بطولات الفئات العمرية',
    description: 'تحقيق المركز الأول في بطولة الشباب والناشئين مع المنتخب الوطني.',
  },
  {
    id: 'top-scorer',
    type: 'individual',
    typeLabel: 'جائزة فردية',
    title: 'هداف البطولة',
    description: 'الحصول على لقب الهداف في عدة بطولات ودية ورسمية للفئات العمرية.',
  },
  {
    id: 'best-young-player',
    type: 'individual',
    typeLabel: 'جائزة فردية',
    title: 'أفضل لاعب شاب (2024–2025)',
    description: 'تم اختياره كأفضل موهبة صاعدة في الدوري العراقي الممتاز.',
    citationId: 5,
  },
  {
    id: 'top-playmaker',
    type: 'individual',
    typeLabel: 'جائزة فردية',
    title: 'صانع الألعاب المتميز (2025)',
    description: 'سجل أعلى معدل تمريرات حاسمة (Assists) في مباريات القوة الجوية.',
    citationId: 7,
  },
];

export const CAREER_STATS: StatRow[] = [
  {
    id: 'air-force-23-24',
    season: '2023–2024',
    team: 'نادي القوة الجوية',
    category: 'club',
    matches: 22,
    goals: 8,
    assists: 5,
  },
  {
    id: 'air-force-24-25',
    season: '2024–2025',
    team: 'نادي القوة الجوية',
    category: 'club',
    matches: 18,
    goals: 11,
    assists: 7,
  },
  {
    id: 'iraq-national',
    season: '2024–الآن',
    team: 'المنتخب العراقي',
    category: 'national',
    matches: 10,
    goals: 4,
    assists: 2,
  },
];

export const REFERENCES_LIST: ReferenceItem[] = [
  {
    id: 1,
    title: '«علي مثنى حسن.. الموهبة الهجومية الصاعدة في صفوف الصقور»',
    source: 'وكالة الأنباء العراقية (واع)',
    publishedDate: '14 مارس 2025',
    accessDate: '10 مايو 2026',
  },
  {
    id: 2,
    title: '«القوة الجوية يثبّت الرقم 4 للمهاجم الشاب علي مثنى حسن في قائمة الفريق الأول»',
    source: 'جريدة الصباح الرياضي',
    publishedDate: '22 أغسطس 2024',
    accessDate: '15 مايو 2026',
  },
  {
    id: 3,
    title: '«استدعاء علي مثنى حسن لقائمة أسود الرافدين استعداداً للتصفيات القارية»',
    source: 'الاتحاد العراقي لكرة القدم',
    publishedDate: '18 نوفمبر 2024',
    accessDate: '12 يونيو 2026',
  },
  {
    id: 4,
    title: '«تحليل فني: كيف تحوّل علي مثنى حسن إلى مهاجم شامل في منظومة القوة الجوية؟»',
    source: 'معرض الكرة العراقية المصور',
    publishedDate: '3 فبراير 2025',
    accessDate: '20 يونيو 2026',
  },
  {
    id: 5,
    title: '«اختيار علي مثنى حسن أفضل لاعب شاب في الدوري العراقي الممتاز لموسم 2024-2025»',
    source: 'رابطة دوري نجوم العراق',
    publishedDate: '29 مايو 2025',
    accessDate: '1 يوليو 2026',
  },
  {
    id: 6,
    title: '«Ali Muthanna Hassan: Iraq’s Versatile Forward Shining at Al-Quwa Al-Jawiya»',
    source: 'AFC Football Report (بالإنجليزية)',
    publishedDate: '10 يناير 2026',
    accessDate: '15 يوليو 2026',
  },
  {
    id: 7,
    title: '«إحصائيات صناعة اللعب: علي مثنى حسن يتصدر تمريرات القوة الجوية الحاسمة في 2025»',
    source: 'شبكة الكرة العراقية',
    publishedDate: '12 ديسمبر 2025',
    accessDate: '2 أغسطس 2026',
  },
];

export const PLAYER_FACT_CARD = {
  fullNameAr: 'علي مثنى حسن',
  fullNameEn: 'Ali Muthanna Hassan',
  jerseyNumber: '4',
  birthDate: '2 أبريل 2005 (21 سنة)',
  nationality: 'العراق',
  position: 'مهاجم (رأس حربة / مهاجم متأخر)',
  currentClub: 'نادي القوة الجوية',
  publishedDate: '14 سبتمبر 2023',
};

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    title: 'القوة الجوية (الشباب)',
    subtitle: 'مسيرة الفئات العمرية',
    period: '2020–2023',
    summary: 'تدرّج حتى الفريق الأول',
  },
  {
    title: 'نادي القوة الجوية',
    subtitle: 'المسيرة الاحترافية',
    period: '2023–الآن',
    summary: '40 مباراة (19 هدفاً)',
  },
  {
    title: 'المنتخب العراقي',
    subtitle: 'المنتخب الوطني الأول',
    period: '2024–الآن',
    summary: '10 مباريات (4 أهداف)',
  },
];

export const RELATED_ARCHIVE_REPORTS: ArchiveReport[] = [
  {
    id: 'zawraa-pressure',
    kicker: 'الدوري العراقي',
    date: 'تغطية موازية',
    headline: 'الزوراء يواصل ضغطه على متصدر الدوري العراقي في صراع القمة',
    excerpt:
      'سباق مشتعل في قمة الترتيب بين أندية العاصمة العراقية، وسط بروز الوجوه الهجومية الشابة وفي مقدمتهم مهاجم القوة الجوية علي مثنى حسن.',
    fullNote:
      'تواصل أندية الصدارة في الدوري العراقي صراعها المحتدم على النقاط الثلاث، حيث يفرض الزوراء ضغطاً متواصلاً على قمة الترتيب، بينما يعوّل القوة الجوية على حيوية خطه الأمامي بقيادة علي مثنى حسن لحسم المواجهات المباشرة والحفاظ على حظوظ الصقور في المنافسة.',
  },
  {
    id: 'archive-2023',
    kicker: 'أرشيف 2023',
    date: '14 سبتمبر 2023',
    headline: 'تصعيد علي مثنى حسن إلى الفريق الأول في نادي القوة الجوية',
    excerpt:
      'رصدت تقارير الخليج منذ عام 2023 بروز المهاجم المولود في أبريل 2005 كأحد أبرز الأسماء الواعدة في أكاديمية الصقور.',
    fullNote:
      'مع انطلاقة موسم 2023، نال علي مثنى حسن ثقة الجهاز الفني لنادي القوة الجوية ليحجز مقعده في القائمة الأساسية للفريق الأول، بعد تألقه اللافت في دوري الفئات العمرية.',
  },
  {
    id: 'jersey-4-2024',
    kicker: 'الدوري العراقي',
    date: '22 أغسطس 2024',
    headline: 'القوة الجوية يثبّت القميص رقم 4 للمهاجم علي مثنى حسن في الفريق الأول',
    excerpt: 'اعتماد الرقم 4 رسمياً للمهاجم الشاب بعد مساهمته المباشرة في الألقاب المحلية.',
    fullNote:
      'أعلنت إدارة نادي القوة الجوية تثبيت القميص رقم 4 للمهاجم علي مثنى حسن في كشوفات الموسم الجديد، تقديراً لمستوياته الثابتة ودوره المحوري في الثلث الهجومي.',
  },
  {
    id: 'award-2025',
    kicker: 'جوائز الموسم',
    date: '29 مايو 2025',
    headline: 'علي مثنى حسن يتوج بجائزة أفضل لاعب شاب ويتصدر صناعة الأهداف في القوة الجوية',
    excerpt: 'حصد جائزة الموهبة الصاعدة في دوري نجوم العراق بأرقام تهديفية وصناعة لعب مميزة.',
    fullNote:
      'تُوّج مهاجم القوة الجوية والمنتخب العراقي علي مثنى حسن بجائزة أفضل لاعب شاب لموسم 2024–2025، بعدما جمع بين الفاعلية التهديفية وصدارة التمريرات الحاسمة داخل صفوف الصقور.',
  },
];

export const INITIAL_COMMENTS: ReaderComment[] = [
  {
    id: 'c-1',
    author: 'أحمد العراقي',
    date: '15 سبتمبر 2023',
    body: 'منذ متابعته في الفئات العمرية لنادي القوة الجوية وتصعيده هذا العام كان واضحاً أن علي مثنى يمتلك حساً تهديفياً وذكاءً في التمركز يبشر بمستقبل كبير.',
  },
  {
    id: 'c-2',
    author: 'حيدر الجبوري',
    date: '30 مايو 2025',
    body: 'يستحق جائزة أفضل لاعب شاب عن جدارة، تطوره منذ ظهوره في 2023 حتى تمثيل المنتخب الوطني الأول بالقميص رقم 4 فخر لجمهور الصقور.',
  },
];
