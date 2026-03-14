import { SlideContent, DesignConfig, ThemePreset } from './types';

// Al-Tajer Digital Color System
export const COLORS = {
  // Primary Brand Colors
  ELECTRIC_BLUE: '#2563EB',
  CHARCOAL_BLACK: '#0F172A',
  
  // Background Colors
  WHITE: '#FFFFFF',
  LIGHT_GRAY: '#F8FAFC',
  
  // Text Colors
  DARK_GRAY: '#4B5563',
  
  // Accent Colors for Tags & Highlights
  MINT_GREEN: '#10B981',
  SOFT_PURPLE: '#A855F7',
  ORANGE_ALERT: '#F97316',
  SOFT_BLUE: '#DBEAFE',
  SOFT_MINT: '#D1FAE5',
  SOFT_PURPLE_LIGHT: '#F3E8FF',
  SOFT_ORANGE: '#FFEDD5',
  
  // Gradients
  GRADIENT_BLUE: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
  GRADIENT_MINT: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  GRADIENT_PURPLE: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)',
};

export const THEMES: ThemePreset[] = [
  { 
    name: 'الأزرق الكهربائي', 
    primary: COLORS.ELECTRIC_BLUE, 
    secondary: COLORS.CHARCOAL_BLACK, 
    accent: COLORS.SOFT_BLUE, 
    text: COLORS.CHARCOAL_BLACK 
  },
  { 
    name: 'النمو الأخضر', 
    primary: COLORS.MINT_GREEN, 
    secondary: COLORS.CHARCOAL_BLACK, 
    accent: COLORS.SOFT_MINT, 
    text: COLORS.CHARCOAL_BLACK 
  },
  { 
    name: 'الإبداع البنفسجي', 
    primary: COLORS.SOFT_PURPLE, 
    secondary: COLORS.CHARCOAL_BLACK, 
    accent: COLORS.SOFT_PURPLE_LIGHT, 
    text: COLORS.CHARCOAL_BLACK 
  },
  { 
    name: 'الطاقة البرتقالية', 
    primary: COLORS.ORANGE_ALERT, 
    secondary: COLORS.CHARCOAL_BLACK, 
    accent: COLORS.SOFT_ORANGE, 
    text: COLORS.CHARCOAL_BLACK 
  },
  { 
    name: 'الوضع الداكن', 
    primary: COLORS.SOFT_BLUE, 
    secondary: COLORS.WHITE, 
    accent: COLORS.CHARCOAL_BLACK, 
    text: COLORS.WHITE 
  },
  { 
    name: 'متعدد الألوان', 
    primary: COLORS.ELECTRIC_BLUE, 
    secondary: COLORS.MINT_GREEN, 
    accent: COLORS.LIGHT_GRAY, 
    text: COLORS.CHARCOAL_BLACK 
  },
  { 
    name: 'الفخامة الذهبية', 
    primary: '#C4953B', 
    secondary: COLORS.CHARCOAL_BLACK, 
    accent: '#FFFBEB', 
    text: COLORS.CHARCOAL_BLACK 
  },
  { 
    name: 'الحداثة الزرقاء', 
    primary: '#0EA5E9', 
    secondary: '#6366F1', 
    accent: '#F0F9FF', 
    text: COLORS.CHARCOAL_BLACK 
  }
];

export const PREDEFINED_LOGOS = [
  { id: 'logo1', name: 'شعار سماوي', url: '/logos/logo1.png' },
  { id: 'logo2', name: 'شعار كحلي', url: '/logos/logo2.png' },
  { id: 'logo3', name: 'شعار أبيض', url: '/logos/logo3.png' },
  { id: 'logo4', name: 'شعار مختلط', url: '/logos/logo4.png' }
];

export const INITIAL_SLIDES: SlideContent[] = [
  {
    id: '1',
    badgeText: 'دبلوم / بكالوريوس',
    headerTitle: 'برنامج تطوير',
    mainTitle: 'حديثي التخرج',
    subTitle: 'مستقبل واعد في قطاع البيئة والمياه والزراعة',
    benefitsHeader: 'مزايا البرنامج',
    benefits: [
      'تهيئه الخريجين بالخبرة العملية والمهنية',
      'الحصول على دورات تدريبية وشهادة معتمدة',
      'توفير تجارب عملية عالية الجودة',
      'مكافأة مالية مقدمة من صندوق تنمية الموارد'
    ],
    requirementsHeader: 'التخصصات المطلوبة',
    requirements: [
      'مجالات التخصصات الزراعية والبيئية',
      'مجالات التخصصات الهندسية والقانونية',
      'التخصصات المالية والمحاسبية',
      'مجال الموارد البشرية والإدارية'
    ],
    qrLabel: 'للتفاصيل'
  },
  {
    id: '2',
    badgeText: 'انضم الآن',
    headerTitle: 'فرصة استثنائية',
    mainTitle: 'برنامج التاجر الرقمي',
    subTitle: 'انطلق في رحلة احتراف التجارة الإلكترونية والتسويق الرقمي',
    benefitsHeader: 'ماذا ستتعلم',
    benefits: [
      'أساسيات التجارة الإلكترونية من الألف للياء',
      'استراتيجيات التسويق الرقمي والإعلانات الممولة',
      'إدارة المتاجر الإلكترونية ومنصات البيع',
      'تحليل البيانات واتخاذ القرارات الذكية'
    ],
    requirementsHeader: 'لمن هذا البرنامج',
    requirements: [
      'رواد الأعمال الطموحين',
      'أصحاب المتاجر الناشئة',
      'المسوقين الرقميين',
      'الراغبين في التحول الرقمي'
    ],
    qrLabel: 'سجل الآن'
  },
  {
    id: '3',
    badgeText: 'مستوى متقدم',
    headerTitle: 'ورشة عمل',
    mainTitle: 'الذكاء الاصطناعي',
    subTitle: 'تقنيات المستقبل بين يديك - تعلم كيف تستفيد من AI في أعمالك',
    benefitsHeader: 'محاور الورشة',
    benefits: [
      'مقدمة في الذكاء الاصطناعي وتطبيقاته',
      'أدوات AI للتسويق وإنشاء المحتوى',
      'أتمتة العمليات وتحسين الإنتاجية',
      'دراسات حالة عملية ونماذج واقعية'
    ],
    requirementsHeader: 'متطلبات الحضور',
    requirements: [
      'جهاز لابتوب شخصي',
      'اتصال بالإنترنت',
      'حسابات على منصات AI',
      'رغبة في التعلم والتطبيق'
    ],
    qrLabel: 'احجز مقعدك'
  }
];

export const INITIAL_DESIGN: DesignConfig = {
  primaryColor: COLORS.ELECTRIC_BLUE,
  secondaryColor: COLORS.CHARCOAL_BLACK,
  accentColor: COLORS.LIGHT_GRAY,
  textColor: COLORS.CHARCOAL_BLACK,
  logoUrl: '/logos/logo4.png',
  showQr: true,
  qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://altajer.digital',
  customCss: ''
};
