import {
  Cute3DCharacter,
  SlideThemeBackground,
  EducationalGameType,
  SlideItem,
  SlideDocument,
  SlideLayoutType,
} from '../types';
import {
  getSlide1ClassroomSvg,
  getSlide2CircleSquareSvg,
  getSlide3TriangleRectangleSvg,
  getSlide4TrafficSignSvg,
  getSlide5GeometricHouseSvg,
  getSlide6FishingLakeSvg,
  getSlide7RainbowGardenSvg,
  getMathGrade1ShapesIllustrationSvg,
} from './mathGrade1Illustrations';
import {
  getVietnamese2CoverSvg,
  getVietnamese2WarmupSvg,
  getVietnamese2ReadingPoemSvg,
  getVietnamese2VocabularySvg,
  getVietnamese2QuizSvg,
  getVietnamese2GameSvg,
  getVietnamese2FarewellSvg,
  getScience4CoverSvg,
  getScience4WarmupSvg,
  getScience4Experiment1Svg,
  getScience4Experiment2Svg,
  getScience4WaterCycleSvg,
  getScience4QuizSvg,
  getScience4GameSvg,
  resolvePedagogicalSvg,
} from './pedagogicalIllustrations';

export interface ThemeConfig {
  id: SlideThemeBackground;
  name: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  cardBg: string;
  textHeadingColor: string;
  bodyTextColor: string;
  gradientCss: string;
  pptxBgColor: string;
  decorIcon: string;
  suitableSubjects: string[];
}

export const SLIDE_THEMES: Record<SlideThemeBackground, ThemeConfig> = {
  school_supplies: {
    id: 'school_supplies',
    name: 'Trường học & Đồ dùng học tập',
    description: 'Bảng đen, sách vở, bút chì màu, thước kẻ và lớp học rực rỡ',
    primaryColor: '#1E40AF', // Blue 800
    secondaryColor: '#3B82F6', // Blue 500
    accentColor: '#F59E0B', // Amber 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#1E3A8A',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-blue-600 via-sky-500 to-indigo-600',
    pptxBgColor: 'EBF5FF',
    decorIcon: '🎒',
    suitableSubjects: ['Toán', 'Tiếng Việt', 'Tất cả'],
  },
  flower_rainbow: {
    id: 'flower_rainbow',
    name: 'Vườn hoa & Cầu vồng',
    description: 'Đồng cỏ xanh ngát, hoa khoe sắc và cầu vồng bảy sắc tươi vui',
    primaryColor: '#047857', // Emerald 700
    secondaryColor: '#10B981', // Emerald 500
    accentColor: '#EC4899', // Pink 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#065F46',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-emerald-500 via-teal-500 to-sky-400',
    pptxBgColor: 'F0FDF4',
    decorIcon: '🌈',
    suitableSubjects: ['Tiếng Việt', 'Tự nhiên và Xã hội', 'Âm nhạc', 'Mĩ thuật'],
  },
  green_forest: {
    id: 'green_forest',
    name: 'Rừng xanh & Động vật 3D',
    description: 'Cây cối xanh mướt, tiếng chim hót và các bạn động vật dễ thương',
    primaryColor: '#15803D', // Green 700
    secondaryColor: '#22C55E', // Green 500
    accentColor: '#EAB308', // Yellow 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#166534',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-green-600 via-emerald-600 to-lime-500',
    pptxBgColor: 'F0FDF4',
    decorIcon: '🌳',
    suitableSubjects: ['Tự nhiên và Xã hội', 'Khoa học', 'Hoạt động trải nghiệm'],
  },
  countryside: {
    id: 'countryside',
    name: 'Đồng quê & Thiên nhiên',
    description: 'Cánh đồng lúa vàng, dòng sông uốn lượn và đàn trâu thong thả',
    primaryColor: '#B45309', // Amber 700
    secondaryColor: '#F59E0B', // Amber 500
    accentColor: '#10B981',
    cardBg: '#FFFFFF',
    textHeadingColor: '#92400E',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-amber-500 via-yellow-400 to-emerald-500',
    pptxBgColor: 'FEF3C7',
    decorIcon: '🌾',
    suitableSubjects: ['Tiếng Việt', 'Lịch sử và Địa lí', 'Đạo đức'],
  },
  ocean: {
    id: 'ocean',
    name: 'Biển xanh & Đại dương kì thú',
    description: 'Sóng biển rì rào, san hô rực rỡ và các chú cá nhỏ tung tăng bơi lội',
    primaryColor: '#0369A1', // Sky 700
    secondaryColor: '#0EA5E9', // Sky 500
    accentColor: '#F97316', // Orange 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#075985',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-sky-600 via-cyan-500 to-blue-700',
    pptxBgColor: 'E0F2FE',
    decorIcon: '🐬',
    suitableSubjects: ['Khoa học', 'Toán', 'Tiếng Việt'],
  },
  sky_space: {
    id: 'sky_space',
    name: 'Bầu trời & Vũ trụ bao la',
    description: 'Mây trắng bồng bềnh, mặt trời ấm áp và các vì sao lấp lánh',
    primaryColor: '#4338CA', // Indigo 700
    secondaryColor: '#6366F1', // Indigo 500
    accentColor: '#FBBF24', // Amber 400
    cardBg: '#FFFFFF',
    textHeadingColor: '#3730A3',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-indigo-700 via-purple-600 to-sky-500',
    pptxBgColor: 'EEF2FF',
    decorIcon: '✨',
    suitableSubjects: ['Toán', 'Khoa học', 'Tin học và Công nghệ'],
  },
  family_home: {
    id: 'family_home',
    name: 'Gia đình & Ngôi nhà yêu thương',
    description: 'Mái nhà ngói đỏ, gian bếp ấm cúng và tình cảm gia đình sum vầy',
    primaryColor: '#BE185D', // Pink 700
    secondaryColor: '#EC4899', // Pink 500
    accentColor: '#F59E0B',
    cardBg: '#FFFFFF',
    textHeadingColor: '#9D174D',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-rose-500 via-pink-500 to-amber-400',
    pptxBgColor: 'FDF2F8',
    decorIcon: '🏡',
    suitableSubjects: ['Đạo đức', 'Tự nhiên và Xã hội', 'Tiếng Việt'],
  },
  math_world: {
    id: 'math_world',
    name: 'Thế giới Toán học trực quan',
    description: 'Các hình khối 3D, phép tính vui nhộn, que tính và xúc xắc nhiều màu',
    primaryColor: '#1D4ED8', // Blue 700
    secondaryColor: '#3B82F6', // Blue 500
    accentColor: '#10B981', // Emerald 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#1E40AF',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-blue-700 via-indigo-600 to-cyan-500',
    pptxBgColor: 'EFF6FF',
    decorIcon: '🔢',
    suitableSubjects: ['Toán'],
  },
  letters_world: {
    id: 'letters_world',
    name: 'Thế giới Chữ cái & Vần điệu',
    description: 'Bảng chữ cái ngộ nghĩnh, quyển sách mở rộng và trang vở trắng tinh',
    primaryColor: '#7C3AED', // Violet 600
    secondaryColor: '#8B5CF6', // Violet 500
    accentColor: '#F43F5E', // Rose 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#6D28D9',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-purple-600 via-violet-500 to-pink-500',
    pptxBgColor: 'F5F3FF',
    decorIcon: '📖',
    suitableSubjects: ['Tiếng Việt'],
  },
  nature: {
    id: 'nature',
    name: 'Môi trường & Trái đất xanh',
    description: 'Cây xanh quanh ta, không khí trong lành và bảo vệ hành tinh xanh',
    primaryColor: '#0F766E', // Teal 700
    secondaryColor: '#14B8A6', // Teal 500
    accentColor: '#F59E0B',
    cardBg: '#FFFFFF',
    textHeadingColor: '#115E59',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-teal-600 via-emerald-500 to-green-500',
    pptxBgColor: 'F0FDFA',
    decorIcon: '🌱',
    suitableSubjects: ['Khoa học', 'Tự nhiên và Xã hội', 'Đạo đức'],
  },
  festival: {
    id: 'festival',
    name: 'Lễ hội & Ngày hội vui tươi',
    description: 'Cờ hoa rực rỡ, bóng bay nhiều màu và âm nhạc tưng bừng',
    primaryColor: '#C2410C', // Orange 700
    secondaryColor: '#EA580C', // Orange 600
    accentColor: '#EAB308', // Yellow 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#9A3412',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-orange-500 via-amber-500 to-red-500',
    pptxBgColor: 'FFF7ED',
    decorIcon: '🎉',
    suitableSubjects: ['Hoạt động trải nghiệm', 'Âm nhạc', 'Tiếng Việt'],
  },
  tech_robot: {
    id: 'tech_robot',
    name: 'Công nghệ, Robot & AI',
    description: 'Bạn Robot 3D thân thiện, mạch điện tử sắc màu và màn hình tương tác thông minh',
    primaryColor: '#0284C7', // Sky 600
    secondaryColor: '#38BDF8', // Sky 400
    accentColor: '#8B5CF6', // Purple 500
    cardBg: '#FFFFFF',
    textHeadingColor: '#0369A1',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-cyan-600 via-blue-600 to-indigo-700',
    pptxBgColor: 'F0F9FF',
    decorIcon: '🤖',
    suitableSubjects: ['Tin học và Công nghệ', 'Toán'],
  },
  animals: {
    id: 'animals',
    name: 'Động vật 3D ngộ nghĩnh',
    description: 'Các bạn thú cưng dễ thương: Gấu, Thỏ, Mèo, Cún con trong đồng cỏ xanh rực rỡ',
    primaryColor: '#D97706',
    secondaryColor: '#F59E0B',
    accentColor: '#10B981',
    cardBg: '#FFFFFF',
    textHeadingColor: '#92400E',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-amber-500 via-orange-400 to-yellow-400',
    pptxBgColor: 'FEF3C7',
    decorIcon: '🐾',
    suitableSubjects: ['Tự nhiên và Xã hội', 'Tiếng Việt', 'Đạo đức'],
  },
  science: {
    id: 'science',
    name: 'Khoa học & Vũ trụ bao la',
    description: 'Phòng thí nghiệm, kính hiển vi, giọt nước pha lê và vũ trụ diệu kì',
    primaryColor: '#0284C7',
    secondaryColor: '#38BDF8',
    accentColor: '#FBBF24',
    cardBg: '#FFFFFF',
    textHeadingColor: '#0369A1',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-sky-700 via-cyan-600 to-indigo-600',
    pptxBgColor: 'E0F2FE',
    decorIcon: '🔬',
    suitableSubjects: ['Khoa học', 'Tin học và Công nghệ'],
  },
  environment: {
    id: 'environment',
    name: 'Môi trường & Trái đất xanh',
    description: 'Cây xanh quanh ta, nguồn nước mát lành và bảo vệ hành tinh xanh',
    primaryColor: '#0F766E',
    secondaryColor: '#14B8A6',
    accentColor: '#F59E0B',
    cardBg: '#FFFFFF',
    textHeadingColor: '#115E59',
    bodyTextColor: '#1F2937',
    gradientCss: 'from-teal-600 via-emerald-500 to-green-500',
    pptxBgColor: 'F0FDFA',
    decorIcon: '🌱',
    suitableSubjects: ['Khoa học', 'Tự nhiên và Xã hội'],
  },
};

// ============================================================================
// ADORABLE 3D CUTE CARTOON CHARACTERS (SVG DATA URIS)
// Soft studio lighting, rounded friendly shapes, expressive big eyes, NO TEXT
// ============================================================================

export function getCute3DCharacterSvg(character: Cute3DCharacter): string {
  switch (character) {
    case 'Ong 3D':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <radialGradient id="beeBody" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFE066"/>
      <stop offset="60%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#D97706"/>
    </radialGradient>
    <radialGradient id="wingGlow" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="70%" stop-color="#BAE6FD" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.4"/>
    </radialGradient>
    <radialGradient id="cheekGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FB7185" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="eyeGlow" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#374151"/>
      <stop offset="85%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#000000"/>
    </radialGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#1E293B" flood-opacity="0.25"/>
    </filter>
  </defs>
  <!-- Wings -->
  <ellipse cx="140" cy="110" rx="65" ry="95" fill="url(#wingGlow)" transform="rotate(-30 140 110)" filter="url(#softShadow)"/>
  <ellipse cx="260" cy="110" rx="65" ry="95" fill="url(#wingGlow)" transform="rotate(30 260 110)" filter="url(#softShadow)"/>
  <!-- Antennas -->
  <path d="M 160 140 Q 130 70 120 75" stroke="#78350F" stroke-width="8" stroke-linecap="round" fill="none"/>
  <circle cx="120" cy="75" r="14" fill="#D97706"/>
  <path d="M 240 140 Q 270 70 280 75" stroke="#78350F" stroke-width="8" stroke-linecap="round" fill="none"/>
  <circle cx="280" cy="75" r="14" fill="#D97706"/>
  <!-- Bee Body 3D -->
  <ellipse cx="200" cy="230" rx="130" ry="120" fill="url(#beeBody)" filter="url(#softShadow)"/>
  <!-- Dark Stripes with 3D curve -->
  <path d="M 100 210 Q 200 240 300 210 Q 305 240 295 250 Q 200 280 105 250 Z" fill="#78350F" opacity="0.85"/>
  <path d="M 115 265 Q 200 295 285 265 Q 288 285 278 295 Q 200 325 122 295 Z" fill="#78350F" opacity="0.85"/>
  <!-- Cheeks -->
  <circle cx="130" cy="240" r="24" fill="url(#cheekGlow)"/>
  <circle cx="270" cy="240" r="24" fill="url(#cheekGlow)"/>
  <!-- Big Cute 3D Eyes -->
  <circle cx="155" cy="200" r="28" fill="url(#eyeGlow)"/>
  <circle cx="163" cy="192" r="11" fill="#FFFFFF"/>
  <circle cx="147" cy="208" r="5" fill="#FFFFFF"/>
  <circle cx="245" cy="200" r="28" fill="url(#eyeGlow)"/>
  <circle cx="253" cy="192" r="11" fill="#FFFFFF"/>
  <circle cx="237" cy="208" r="5" fill="#FFFFFF"/>
  <!-- Cute Happy Mouth -->
  <path d="M 180 238 Q 200 262 220 238" stroke="#78350F" stroke-width="6" stroke-linecap="round" fill="none"/>
  <!-- Little 3D Hands -->
  <ellipse cx="110" cy="275" rx="20" ry="16" fill="#F59E0B" transform="rotate(-20 110 275)"/>
  <ellipse cx="290" cy="275" rx="20" ry="16" fill="#F59E0B" transform="rotate(20 290 275)"/>
</svg>`;

    case 'Thỏ 3D':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <radialGradient id="rabbitBody" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </radialGradient>
    <radialGradient id="innerEar" cx="40%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FDE2E4"/>
      <stop offset="100%" stop-color="#F472B6"/>
    </radialGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#1E293B" flood-opacity="0.2"/>
    </filter>
  </defs>
  <!-- Long Ears 3D -->
  <g filter="url(#softShadow)">
    <ellipse cx="140" cy="100" rx="36" ry="90" fill="url(#rabbitBody)" transform="rotate(-12 140 100)"/>
    <ellipse cx="140" cy="105" rx="20" ry="68" fill="url(#innerEar)" transform="rotate(-12 140 105)"/>
    <ellipse cx="260" cy="100" rx="36" ry="90" fill="url(#rabbitBody)" transform="rotate(12 260 100)"/>
    <ellipse cx="260" cy="105" rx="20" ry="68" fill="url(#innerEar)" transform="rotate(12 260 105)"/>
  </g>
  <!-- Head & Body -->
  <ellipse cx="200" cy="235" rx="125" ry="115" fill="url(#rabbitBody)" filter="url(#softShadow)"/>
  <!-- Rosy Cheeks -->
  <circle cx="130" cy="250" r="22" fill="#FDA4AF" opacity="0.6"/>
  <circle cx="270" cy="250" r="22" fill="#FDA4AF" opacity="0.6"/>
  <!-- Eyes -->
  <circle cx="155" cy="210" r="24" fill="#0F172A"/>
  <circle cx="162" cy="202" r="9" fill="#FFFFFF"/>
  <circle cx="149" cy="218" r="4" fill="#FFFFFF"/>
  <circle cx="245" cy="210" r="24" fill="#0F172A"/>
  <circle cx="252" cy="202" r="9" fill="#FFFFFF"/>
  <circle cx="239" cy="218" r="4" fill="#FFFFFF"/>
  <!-- Cute Pink Nose -->
  <ellipse cx="200" cy="242" rx="12" ry="9" fill="#F43F5E"/>
  <path d="M 190 255 Q 200 268 210 255" stroke="#334155" stroke-width="4.5" stroke-linecap="round" fill="none"/>
  <!-- Paws holding carrot -->
  <ellipse cx="160" cy="295" rx="20" ry="16" fill="#F8FAFC" filter="url(#softShadow)"/>
  <ellipse cx="240" cy="295" rx="20" ry="16" fill="#F8FAFC" filter="url(#softShadow)"/>
</svg>`;

    case 'Gấu 3D':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <radialGradient id="bearBody" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="70%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#78350F"/>
    </radialGradient>
    <radialGradient id="snoutGlow" cx="40%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </radialGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#1E293B" flood-opacity="0.25"/>
    </filter>
  </defs>
  <!-- Round Ears -->
  <circle cx="115" cy="140" r="42" fill="url(#bearBody)" filter="url(#softShadow)"/>
  <circle cx="115" cy="140" r="22" fill="#FDE68A"/>
  <circle cx="285" cy="140" r="42" fill="url(#bearBody)" filter="url(#softShadow)"/>
  <circle cx="285" cy="140" r="22" fill="#FDE68A"/>
  <!-- Bear Head -->
  <circle cx="200" cy="225" r="120" fill="url(#bearBody)" filter="url(#softShadow)"/>
  <!-- Snout -->
  <ellipse cx="200" cy="250" rx="55" ry="42" fill="url(#snoutGlow)"/>
  <ellipse cx="200" cy="235" rx="22" ry="15" fill="#1E293B"/>
  <path d="M 188 260 Q 200 274 212 260" stroke="#78350F" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- Cheeks -->
  <circle cx="125" cy="245" r="20" fill="#F87171" opacity="0.5"/>
  <circle cx="275" cy="245" r="20" fill="#F87171" opacity="0.5"/>
  <!-- Eyes -->
  <circle cx="155" cy="195" r="18" fill="#0F172A"/>
  <circle cx="160" cy="189" r="7" fill="#FFFFFF"/>
  <circle cx="245" cy="195" r="18" fill="#0F172A"/>
  <circle cx="250" cy="189" r="7" fill="#FFFFFF"/>
</svg>`;

    case 'Mèo 3D':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <radialGradient id="catBody" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="70%" stop-color="#EA580C"/>
      <stop offset="100%" stop-color="#C2410C"/>
    </radialGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#1E293B" flood-opacity="0.25"/>
    </filter>
  </defs>
  <!-- Pointy Ears -->
  <polygon points="105,170 125,80 185,140" fill="url(#catBody)" filter="url(#softShadow)"/>
  <polygon points="120,155 130,98 175,135" fill="#FBCFE8"/>
  <polygon points="295,170 275,80 215,140" fill="url(#catBody)" filter="url(#softShadow)"/>
  <polygon points="280,155 270,98 225,135" fill="#FBCFE8"/>
  <!-- Head -->
  <ellipse cx="200" cy="225" rx="122" ry="110" fill="url(#catBody)" filter="url(#softShadow)"/>
  <!-- Big Shiny Green Eyes -->
  <circle cx="155" cy="200" r="26" fill="#10B981"/>
  <circle cx="155" cy="200" r="16" fill="#064E3B"/>
  <circle cx="162" cy="192" r="9" fill="#FFFFFF"/>
  <circle cx="245" cy="200" r="26" fill="#10B981"/>
  <circle cx="245" cy="200" r="16" fill="#064E3B"/>
  <circle cx="252" cy="192" r="9" fill="#FFFFFF"/>
  <!-- Little Nose & Mouth -->
  <polygon points="194,235 206,235 200,244" fill="#FDA4AF"/>
  <path d="M 188 250 Q 200 262 212 250" stroke="#7C2D12" stroke-width="4.5" stroke-linecap="round" fill="none"/>
  <!-- Whiskers -->
  <line x1="105" y1="230" x2="140" y2="236" stroke="#FED7AA" stroke-width="4" stroke-linecap="round"/>
  <line x1="100" y1="248" x2="138" y2="246" stroke="#FED7AA" stroke-width="4" stroke-linecap="round"/>
  <line x1="295" y1="230" x2="260" y2="236" stroke="#FED7AA" stroke-width="4" stroke-linecap="round"/>
  <line x1="300" y1="248" x2="262" y2="246" stroke="#FED7AA" stroke-width="4" stroke-linecap="round"/>
</svg>`;

    case 'Gà con 3D':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <radialGradient id="chickBody" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="60%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#CA8A04"/>
    </radialGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#1E293B" flood-opacity="0.25"/>
    </filter>
  </defs>
  <!-- Fluffy Body -->
  <circle cx="200" cy="225" r="115" fill="url(#chickBody)" filter="url(#softShadow)"/>
  <!-- Little Feathers on head -->
  <path d="M 195 112 Q 185 85 200 80 Q 215 85 205 112" fill="#FACC15"/>
  <!-- Little Wings -->
  <ellipse cx="95" cy="245" rx="25" ry="40" fill="#EAB308" transform="rotate(20 95 245)"/>
  <ellipse cx="305" cy="245" rx="25" ry="40" fill="#EAB308" transform="rotate(-20 305 245)"/>
  <!-- Eyes -->
  <circle cx="155" cy="195" r="22" fill="#1E293B"/>
  <circle cx="162" cy="188" r="8" fill="#FFFFFF"/>
  <circle cx="245" cy="195" r="22" fill="#1E293B"/>
  <circle cx="252" cy="188" r="8" fill="#FFFFFF"/>
  <!-- Cheeks -->
  <circle cx="130" cy="235" r="18" fill="#FB7185" opacity="0.6"/>
  <circle cx="270" cy="235" r="18" fill="#FB7185" opacity="0.6"/>
  <!-- Cute Orange Beak 3D -->
  <polygon points="185,225 215,225 200,248" fill="#F97316"/>
  <polygon points="190,225 210,225 200,215" fill="#FB923C"/>
</svg>`;

    default: // Chó 3D or other
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <radialGradient id="dogBody" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FED7AA"/>
      <stop offset="60%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#C2410C"/>
    </radialGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#1E293B" flood-opacity="0.25"/>
    </filter>
  </defs>
  <!-- Floppy Ears -->
  <ellipse cx="105" cy="180" rx="36" ry="70" fill="#9A3412" transform="rotate(-20 105 180)" filter="url(#softShadow)"/>
  <ellipse cx="295" cy="180" rx="36" ry="70" fill="#9A3412" transform="rotate(20 295 180)" filter="url(#softShadow)"/>
  <!-- Head -->
  <circle cx="200" cy="225" r="115" fill="url(#dogBody)" filter="url(#softShadow)"/>
  <!-- Snout -->
  <ellipse cx="200" cy="255" rx="50" ry="38" fill="#FFF7ED"/>
  <ellipse cx="200" cy="238" rx="20" ry="14" fill="#1E293B"/>
  <path d="M 188 265 Q 200 278 212 265" stroke="#7C2D12" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- Big Eyes -->
  <circle cx="155" cy="195" r="22" fill="#0F172A"/>
  <circle cx="162" cy="188" r="8" fill="#FFFFFF"/>
  <circle cx="245" cy="195" r="22" fill="#0F172A"/>
  <circle cx="252" cy="188" r="8" fill="#FFFFFF"/>
  <!-- Tongue -->
  <ellipse cx="200" cy="282" rx="14" ry="16" fill="#F43F5E"/>
</svg>`;
  }
}

export function getCharacterDataUri(character: Cute3DCharacter): string {
  const svg = getCute3DCharacterSvg(character);
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CUTE_3D_CHARACTERS: { id: Cute3DCharacter; name: string; role: string }[] = [
  { id: 'Ong 3D', name: 'Ong Vàng 3D', role: 'Chăm chỉ, cần mẫn' },
  { id: 'Gấu 3D', name: 'Gấu Nâu 3D', role: 'Khỏe khoắn, thân thiện' },
  { id: 'Thỏ 3D', name: 'Thỏ Trắng 3D', role: 'Nhanh nhẹn, đáng yêu' },
  { id: 'Mèo 3D', name: 'Mèo Con 3D', role: 'Dễ thương, thông minh' },
  { id: 'Chó 3D', name: 'Cún Cưng 3D', role: 'Trung thành, vui vẻ' },
  { id: 'Voi 3D', name: 'Voi Nhí 3D', role: 'Vui tươi, hòa đồng' },
  { id: 'Gà con 3D', name: 'Gà Con 3D', role: 'Tinh nghịch, đáng yêu' },
  { id: 'Chim cánh cụt 3D', name: 'Cánh Cụt 3D', role: 'Lém lỉnh, đoàn kết' },
];

// ============================================================================
// 10 EDUCATIONAL GAMES SPECIFICATION & CONFIGURATION
// ============================================================================

export interface GameDefinition {
  type: EducationalGameType;
  name: string;
  badge: string;
  description: string;
  howToPlay: string;
  defaultPrompt: string;
  suitableGrades: number[];
  icon: string;
}

export const EDUCATIONAL_GAMES_CATALOG: Record<EducationalGameType, GameDefinition> = {
  cau_ca: {
    type: 'cau_ca',
    name: 'Câu cá thông minh',
    badge: 'Được yêu thích nhất',
    description: 'Mỗi con cá 3D mang một câu hỏi hoặc đáp án. Học sinh trả lời đúng sẽ câu được chú cá ghi điểm cho đội.',
    howToPlay: 'Giáo viên nhấp vào cần câu hoặc chú cá đang bơi. Câu hỏi hiện lên, học sinh chọn đáp án đúng để đưa cá vào giỏ.',
    defaultPrompt: 'Các bạn nhỏ hãy giúp bạn Gấu câu những chú cá thông minh bằng cách trả lời đúng các câu hỏi nhé!',
    suitableGrades: [1, 2, 3, 4, 5],
    icon: '🎣',
  },
  tho_ve_nha: {
    type: 'tho_ve_nha',
    name: 'Thỏ về nhà',
    badge: 'Vui nhộn',
    description: 'Chú thỏ trắng 3D cần vượt qua các bậc thang câu hỏi để về tới ngôi nhà ấm áp và vườn cà rốt.',
    howToPlay: 'Mỗi câu trả lời đúng đưa chú thỏ tiến một bước. Trả lời đủ các câu sẽ giúp thỏ về đích thành công.',
    defaultPrompt: 'Hãy cùng giúp bạn Thỏ trắng vượt qua các thử thách để về đến ngôi nhà thân yêu nào!',
    suitableGrades: [1, 2, 3],
    icon: '🐰',
  },
  ong_tim_hoa: {
    type: 'ong_tim_hoa',
    name: 'Ong tìm hoa',
    badge: 'Tương tác ghép đôi',
    description: 'Chú ong vàng chăm chỉ bay đi hút mật. Học sinh ghép đúng câu hỏi trên mình ong với bông hoa có đáp án chính xác.',
    howToPlay: 'Chọn chú ong, sau đó nhấp vào bông hoa có đáp án tương ứng để ong đậu hút mật.',
    defaultPrompt: 'Bạn Ong vàng đang tìm những bông hoa thơm nhất. Hãy giúp bạn ghép đúng câu hỏi và đáp án!',
    suitableGrades: [1, 2, 3, 4],
    icon: '🐝',
  },
  hai_tao: {
    type: 'hai_tao',
    name: 'Hái táo ngọt',
    badge: 'Hào hứng',
    description: 'Cây táo sai trĩu quả chín mọng. Chọn từng quả táo để mở câu hỏi ôn tập, trả lời đúng táo sẽ rơi vào giỏ.',
    howToPlay: 'Học sinh chọn quả táo số 1, 2, 3... Câu hỏi mở ra, học sinh xung phong trả lời.',
    defaultPrompt: 'Mỗi quả táo chín giấu một điều bất ngờ. Các con hãy cùng nhau hái thật nhiều táo nhé!',
    suitableGrades: [1, 2, 3, 4, 5],
    icon: '🍎',
  },
  lat_o: {
    type: 'lat_o',
    name: 'Lật ô bí mật',
    badge: 'Hồi hộp, kịch tính',
    description: 'Phía sau các ô số là bức tranh bí ẩn của bài học. Trả lời đúng từng ô để mở dần mảnh ghép.',
    howToPlay: 'Lật từng ô 1 đến 4. Học sinh đoán bức tranh tổng thể sau khi mở ít nhất 2 ô.',
    defaultPrompt: 'Bức tranh bí mật phía sau các ô số là gì? Cùng nhau mở khóa từng ô nào!',
    suitableGrades: [1, 2, 3, 4, 5],
    icon: '🧩',
  },
  vong_quay: {
    type: 'vong_quay',
    name: 'Vòng quay may mắn',
    badge: 'Hấp dẫn',
    description: 'Vòng quay quay tít và dừng ở điểm thưởng, câu hỏi hoặc thử thách vui nhộn dành cho học sinh.',
    howToPlay: 'Bấm nút "QUAY", vòng quay dừng ngẫu nhiên ở tên học sinh hoặc số câu hỏi.',
    defaultPrompt: 'Vòng quay diệu kì sẽ gọi tên bạn nhỏ nào hôm nay? Hãy cùng thử vận may!',
    suitableGrades: [2, 3, 4, 5],
    icon: '🎡',
  },
  ai_nhanh_hon: {
    type: 'ai_nhanh_hon',
    name: 'Ai nhanh hơn',
    badge: 'Thi đua sôi nổi',
    description: 'Trò chơi trắc nghiệm bấm giờ 15 giây. Học sinh thi đua giơ bảng con chọn đáp án A, B, C hoặc D.',
    howToPlay: 'Chiếu câu hỏi kèm đồng hồ đếm ngược. Hết giờ tất cả học sinh đồng loạt giơ bảng con.',
    defaultPrompt: 'Đồng hồ đếm ngược 15 giây bắt đầu! Ai sẽ là người giơ bảng nhanh và chính xác nhất?',
    suitableGrades: [1, 2, 3, 4, 5],
    icon: '⚡',
  },
  ghep_tranh_chu: {
    type: 'ghep_tranh_chu',
    name: 'Ghép tranh và chữ',
    badge: 'Đặc thù Tiếng Việt lớp 1',
    description: 'Ghép hình ảnh minh họa sống động với âm, vần, tiếng hoặc từ ngữ tương ứng.',
    howToPlay: 'Quan sát tranh (con gà, quả na, ca nước...), nối với thẻ chữ ghi âm/tiếng đúng.',
    defaultPrompt: 'Các con hãy quan sát thật kĩ tranh và tìm tấm thẻ chữ phù hợp nhất nhé!',
    suitableGrades: [1, 2],
    icon: '🖼️',
  },
  vuot_chuong_ngai_vat: {
    type: 'vuot_chuong_ngai_vat',
    name: 'Vượt chướng ngại vật',
    badge: 'Thử thách',
    description: 'Hành trình vượt qua 4 chướng ngại vật (Đá tảng, Cầu khỉ, Thác nước, Cổng thành) để chạm tới cúp vô địch.',
    howToPlay: 'Giải quyết lần lượt từ câu hỏi dễ đến nâng cao để mở đường cho cả lớp về đích.',
    defaultPrompt: 'Cùng nhau đoàn kết vượt qua mọi chướng ngại vật để giành cúp chiến thắng nào!',
    suitableGrades: [3, 4, 5],
    icon: '🏆',
  },
  tim_ngoi_nha: {
    type: 'tim_ngoi_nha',
    name: 'Tìm ngôi nhà đúng',
    badge: 'Phân loại kiến thức',
    description: 'Đưa các con vật, số chẵn/số lẻ, từ chỉ sự vật/hoạt động về đúng ngôi nhà của mình.',
    howToPlay: 'Kéo thả hoặc nhấp chọn đưa đối tượng vào đúng phân nhóm quy định.',
    defaultPrompt: 'Trời sắp tối rồi, các con hãy giúp các bạn nhỏ tìm về đúng ngôi nhà ấm áp của mình nhé!',
    suitableGrades: [1, 2, 3, 4],
    icon: '🏠',
  },
};

// ============================================================================
// AUTHENTIC 7-SLIDE GRADE 1 LESSON (MATH - HÌNH VUÔNG, TRÒN, TAM GIÁC, CHỮ NHẬT)
// ============================================================================

export const SAMPLE_7SLIDE_MATH_GRADE1: SlideDocument = {
  id: 'doc-math1-shapes-7slides',
  title: 'Làm quen với hình vuông, hình tròn, hình tam giác, hình chữ nhật – Toán lớp 1',
  grade: 1,
  subject: 'Toán',
  lessonTopic: 'Làm quen với hình vuông, hình tròn, hình tam giác, hình chữ nhật',
  lessonPeriod: 'Tiết 1 (35 phút)',
  textbook: 'Kết nối tri thức với cuộc sống',
  schoolYear: '2024-2025',
  totalSlides: 7,
  themeBackground: 'math_world',
  character3D: 'Ong 3D',
  activeGameType: 'cau_ca',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  slides: [
    {
      id: 'slide-1',
      slideNumber: 1,
      stage: 'Khởi động',
      part: 'part1_review',
      title: 'CHÀO MỪNG CÁC CON ĐẾN VỚI TIẾT TOÁN!',
      subtitle: 'Khởi động vui vẻ • Khám phá thế giới hình khối kì thú',
      bullets: [
        'Khám phá thế giới hình khối kì thú quanh em',
        'Làm quen: Hình vuông • Hình tròn • Hình tam giác • Hình chữ nhật',
        'Cùng bạn Ong vàng chăm chỉ sẵn sàng đồ dùng học tập!'
      ],
      illustrationSvg: getSlide1ClassroomSvg(),
      visualPrompt: 'Lớp học 3D tươi sáng với bảng xanh vẽ 4 hình học rực rỡ, đồ dùng học tập và bạn Ong vàng 3D cầm bút chì lớn tươi cười chào đón.',
      teacherScript: 'Thầy chào tất cả các con! Hôm nay bạn Ong vàng chăm chỉ sẽ cùng chúng mình bước vào bài học vô cùng thú vị: "Làm quen với hình vuông, hình tròn, hình tam giác, hình chữ nhật". Các con hãy để sách vở, bảng con ngay ngắn trên bàn và cùng bắt đầu nào!',
      interactiveActivity: 'Cả lớp đứng dậy làm động tác vẽ hình tròn trên không trung theo nhạc điệu vui nhộn.',
      character3D: 'Ong 3D',
      themeBackground: 'math_world',
      layout: 'hero',
    },
    {
      id: 'slide-2',
      slideNumber: 2,
      stage: 'Khám phá',
      part: 'part2_content',
      title: 'HÌNH TRÒN VÀ HÌNH VUÔNG',
      subtitle: 'Quan sát và nhận biết đồ vật thật quanh em',
      bullets: [
        'HÌNH TRÒN: Đường cong tròn kín, lăn được (Mặt đồng hồ, chiếc đĩa)',
        'HÌNH VUÔNG: Có 4 cạnh bằng nhau (Khung ảnh, viên gạch hoa)',
        'Thử thách: Tìm ngay 1 đồ vật hình tròn và 1 đồ vật hình vuông trong lớp!'
      ],
      illustrationSvg: getSlide2CircleSquareSvg(),
      visualPrompt: 'Hình tròn đỏ 3D bóng bẩy cạnh mặt đồng hồ và chiếc đĩa; Hình vuông xanh dương cạnh khung ảnh và viên gạch hoa; Bạn Gấu 3D chỉ tay hướng dẫn.',
      teacherScript: 'Các con nhìn sang bên trái nào: Đây là hình tròn màu đỏ! Mặt chiếc đồng hồ treo tường và chiếc đĩa hoa quả ở nhà cũng có dạng hình tròn. Còn bên phải là hình vuông màu xanh dương: Có 4 cạnh bằng nhau, giống như chiếc khung ảnh và viên gạch hoa lát nền lớp mình đấy!',
      interactiveActivity: 'Học sinh lấy trong hộp đồ dùng 1 hình tròn màu đỏ và 1 hình vuông màu xanh giơ lên.',
      character3D: 'Gấu 3D',
      themeBackground: 'math_world',
      layout: 'split_right_image',
    },
    {
      id: 'slide-3',
      slideNumber: 3,
      stage: 'Khám phá',
      part: 'part2_content',
      title: 'HÌNH TAM GIÁC VÀ HÌNH CHỮ NHẬT',
      subtitle: 'Quan sát và nhận biết đồ vật thật quanh em',
      bullets: [
        'HÌNH TAM GIÁC: Có 3 cạnh và 3 góc nhọn (Mái nhà, biển báo giao thông)',
        'HÌNH CHỮ NHẬT: Có 2 cạnh dài và 2 cạnh ngắn (Bảng lớp, sách Toán 1)',
        'So sánh: Hình chữ nhật dài hơn hình vuông; Hình tam giác có 3 cạnh'
      ],
      illustrationSvg: getSlide3TriangleRectangleSvg(),
      visualPrompt: 'Hình tam giác vàng tươi cạnh mái nhà ngói đỏ, biển báo giao thông; Hình chữ nhật cam cạnh bảng lớp, sách Toán 1; Bạn Thỏ 3D hướng dẫn.',
      teacherScript: 'Bây giờ chúng mình cùng làm quen với hai hình tiếp theo nhé! Hình tam giác màu vàng có 3 cạnh và 3 góc nhọn như mái nhà ngói đỏ hay biển báo giao thông. Còn hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn, giống như chiếc bảng lớp hay quyển sách Toán 1 mà các con đang cầm trên tay!',
      interactiveActivity: 'Giáo viên giơ bìa sách Toán, học sinh đồng thanh gọi tên: Hình chữ nhật!',
      character3D: 'Thỏ 3D',
      themeBackground: 'math_world',
      layout: 'split_left_image',
    },
    {
      id: 'slide-4',
      slideNumber: 4,
      stage: 'Luyện tập',
      part: 'part2_content',
      title: 'THỬ THÁCH 1: ĐỐ BẠN HÌNH GÌ?',
      subtitle: 'Quan sát biển báo giao thông & Chọn đáp án chính xác',
      bullets: [
        'Quan sát kĩ biển báo giao thông người đi bộ trên đường',
        'Đếm số cạnh và số góc nhọn của biển báo',
        'Chọn đáp án đúng: A, B hay C?'
      ],
      illustrationSvg: getSlide4TrafficSignSvg(),
      visualPrompt: 'Biển báo giao thông người đi bộ hình tam giác viền đỏ nền vàng nổi bật bên đường phố cùng các hình so sánh.',
      teacherScript: 'Bây giờ chúng ta cùng đến với Thử thách 1! Các con hãy nhìn biển báo giao thông người đi bộ trên màn hình. Biển báo này có 3 cạnh và 3 góc nhọn. Vậy biển báo này có dạng hình gì nào? Thầy mời cả lớp giơ bảng con chọn A, B hoặc C!',
      question: {
        questionText: 'Biển báo giao thông người đi bộ có hình dạng là hình gì?',
        options: [
          'A. Hình tròn',
          'B. Hình tam giác (ĐÁP ÁN ĐÚNG ✓)',
          'C. Hình vuông'
        ],
        correctAnswer: 'B. Hình tam giác',
        explanation: 'Biển báo giao thông có 3 cạnh và 3 góc nhọn, chính là hình tam giác.',
        showAnswer: false,
      },
      character3D: 'Ong 3D',
      themeBackground: 'school_supplies',
      layout: 'question_card',
    },
    {
      id: 'slide-5',
      slideNumber: 5,
      stage: 'Luyện tập',
      part: 'part2_content',
      title: 'THỬ THÁCH 2: ĐẾM HÌNH TRONG NGÔI NHÀ',
      subtitle: 'Tập đếm & Phân loại hình học chính xác',
      bullets: [
        '🔺 Mái nhà: 1 hình tam giác màu đỏ',
        '🟩 Cửa sổ: 2 hình vuông màu xanh lá',
        '🚪 Cửa ra vào: 1 hình chữ nhật màu xanh dương',
        '☀️ Ông mặt trời: 1 hình tròn màu vàng'
      ],
      illustrationSvg: getSlide5GeometricHouseSvg(),
      visualPrompt: 'Ngôi nhà 3D đẹp đẽ ghép từ đúng 1 mái nhà tam giác, 1 thân nhà vuông, 2 cửa sổ vuông, 1 cửa ra vào chữ nhật và 1 ông mặt trời tròn; Bạn Mèo 3D ngồi cổ vũ.',
      teacherScript: 'Các con nhìn xem, ngôi nhà của chúng mình thật đẹp! Mái nhà màu đỏ là hình tam giác, cửa ra vào màu xanh dương là hình chữ nhật, ông mặt trời là hình tròn. Vậy có bao nhiêu hình vuông được dùng làm cửa sổ nào? Hãy đếm thật to cùng thầy: Một, Hai! Có đúng 2 hình vuông nhé!',
      question: {
        questionText: 'Trong bức tranh ngôi nhà, có bao nhiêu hình vuông được dùng làm cửa sổ?',
        options: [
          'A. 1 hình vuông',
          'B. 2 hình vuông (ĐÁP ÁN ĐÚNG ✓)',
          'C. 3 hình vuông'
        ],
        correctAnswer: 'B. 2 hình vuông',
        explanation: 'Có đúng 2 cửa sổ màu xanh lá cây đối xứng có dạng hình vuông.',
        showAnswer: false,
      },
      character3D: 'Mèo 3D',
      themeBackground: 'flower_rainbow',
      layout: 'question_card',
    },
    {
      id: 'slide-6',
      slideNumber: 6,
      stage: 'Trò chơi',
      part: 'part3_consolidation',
      title: 'TRÒ CHƠI HỌC TẬP: GẤU CÂU CÁ THÔNG MINH',
      subtitle: 'Củng cố kiến thức • Giúp bạn Gấu câu đúng chú cá',
      bullets: [
        'Nhiệm vụ: Giúp bạn Gấu câu chú cá mang HÌNH CHỮ NHẬT',
        'Quan sát 3 chú cá đang bơi lội với các thẻ hình học',
        'Chọn đúng chú cá mang hình chữ nhật để ghi 10 điểm!'
      ],
      illustrationSvg: getSlide6FishingLakeSvg(),
      visualPrompt: 'Hồ câu cá 3D trong xanh với chú Gấu nâu đứng cầm cần câu và 3 chú cá bơi lội mang thẻ: Cá Cam (Hình tròn), Cá Xanh (Hình chữ nhật), Cá Vàng (Hình tam giác).',
      teacherScript: 'Đã đến giờ chơi trò chơi rồi! Bạn Gấu đang câu cá ở hồ nước trong xanh. Dưới hồ có 3 chú cá: Cá Cam mang hình tròn, Cá Xanh mang hình chữ nhật, Cá Vàng mang hình tam giác. Bạn Gấu muốn câu chú cá mang HÌNH CHỮ NHẬT. Cả lớp hãy giúp bạn Gấu chọn đúng chú cá màu xanh nhé!',
      interactiveActivity: 'Gọi đại diện học sinh lên bảng nhấp chọn chú cá đúng để nhận điểm thưởng.',
      game: {
        type: 'cau_ca',
        name: 'Gấu câu cá thông minh',
        rules: 'Chọn đúng chú cá mang tấm thẻ hình chữ nhật để giúp bạn Gấu ghi 10 điểm chiến thắng.',
        taskPrompt: 'Em hãy giúp bạn Gấu câu chú cá mang HÌNH CHỮ NHẬT!',
        items: [
          { id: 'fish-1', label: 'Cá 1 - Màu cam: Mang HÌNH TRÒN', isCorrect: false, feedback: 'Ồ, đây là hình tròn rồi, thử lại nhé!' },
          { id: 'fish-2', label: 'Cá 2 - Màu xanh: Mang HÌNH CHỮ NHẬT', isCorrect: true, feedback: 'CHÍNH XÁC! Bạn Gấu đã câu được chú cá mang hình chữ nhật rồi!' },
          { id: 'fish-3', label: 'Cá 3 - Màu vàng: Mang HÌNH TAM GIÁC', isCorrect: false, feedback: 'Đây là hình tam giác nhé!' },
        ],
        completed: false,
      },
      onlineGameLink: {
        url: 'https://wordwall.net/resource/math-grade1-shapes',
        title: 'Trò chơi trực tuyến Wordwall: Phân loại hình vuông, hình tròn, tam giác, chữ nhật',
        platform: 'Wordwall',
      },
      character3D: 'Gấu 3D',
      themeBackground: 'ocean',
      layout: 'game_board',
    },
    {
      id: 'slide-7',
      slideNumber: 7,
      stage: 'Tổng kết',
      part: 'part3_consolidation',
      title: 'VẬN DỤNG & DẶN DÒ VỀ NHÀ',
      subtitle: 'Khắc sâu bài học • Chúc mừng cả lớp học tập xuất sắc',
      bullets: [
        'Hôm nay em đã biết: Hình vuông • Hình tròn • Hình tam giác • Hình chữ nhật',
        'Về nhà: Tìm 2 đồ vật hình tròn và 2 đồ vật hình chữ nhật để kể cho bố mẹ nghe',
        'Tuyên dương cả lớp học tập tích cực, sôi nổi và chăm ngoan! 🌟'
      ],
      illustrationSvg: getSlide7RainbowGardenSvg(),
      visualPrompt: 'Vườn hoa cầu vồng 3D rực rỡ, các bạn nhỏ động vật Ong, Thỏ, Gấu, Mèo cùng vẫy tay chào tạm biệt và 4 cúp biểu tượng hình học tỏa sáng.',
      teacherScript: 'Hôm nay các con học rất giỏi và xuất sắc! Cả lớp đã nhận diện thành thạo 4 hình học: hình vuông, hình tròn, hình tam giác và hình chữ nhật. Về nhà các con nhớ tìm những đồ vật quanh mình có 4 hình này và chia sẻ với bố mẹ nhé. Thầy khen ngợi tất cả các con! Tiết học kết thúc, chúc các con luôn chăm ngoan!',
      interactiveActivity: 'Cả lớp cùng vỗ tay khen ngợi chính mình theo nhịp 1-2-3!',
      character3D: 'Gà con 3D',
      themeBackground: 'flower_rainbow',
      layout: 'celebration',
    },
  ],
};


// ============================================================================
// THƯ VIỆN BỐ CỤC SLIDE CHUẨN SƯ PHẠM TIỂU HỌC (11 BỐ CỤC)
// ============================================================================

export interface SlideLayoutMeta {
  id: SlideLayoutType;
  name: string;
  stageName: string;
  description: string;
  icon: string;
  badgeColor: string;
}

export const SLIDE_LAYOUT_CATALOG: Record<string, SlideLayoutMeta> = {
  cover: {
    id: 'cover',
    name: 'Trang bìa',
    stageName: 'Khởi động',
    description: 'Tiêu đề nghệ thuật lớn, môn học, khối lớp, tên giáo viên và tranh mở đầu',
    icon: '🏷️',
    badgeColor: 'bg-blue-600',
  },
  review_old: {
    id: 'review_old',
    name: 'Kiểm tra kiến thức cũ',
    stageName: 'Khởi động',
    description: 'Thẻ câu hỏi gợi nhớ kiến thức bài trước, đố vui nhanh',
    icon: '🔄',
    badgeColor: 'bg-indigo-600',
  },
  warmup: {
    id: 'warmup',
    name: 'Khởi động',
    stageName: 'Khởi động',
    description: 'Bài hát, vận động hoặc câu hỏi kết nối vào bài mới',
    icon: '⚡',
    badgeColor: 'bg-amber-600',
  },
  explore: {
    id: 'explore',
    name: 'Khám phá',
    stageName: 'Khám phá',
    description: 'Giới thiệu khái niệm mới, tranh đồ vật thật kèm đặc điểm nhận biết',
    icon: '🔍',
    badgeColor: 'bg-emerald-600',
  },
  image_observation: {
    id: 'image_observation',
    name: 'Quan sát tranh',
    stageName: 'Khám phá',
    description: 'Tranh lớn trung tâm để học sinh quan sát, thảo luận nhóm',
    icon: '🖼️',
    badgeColor: 'bg-purple-600',
  },
  exercise: {
    id: 'exercise',
    name: 'Bài tập',
    stageName: 'Luyện tập',
    description: 'Nhiệm vụ thực hành, các bước giải hoặc bài tập mẫu rõ ràng',
    icon: '📝',
    badgeColor: 'bg-sky-600',
  },
  quiz_card: {
    id: 'quiz_card',
    name: 'Câu hỏi trắc nghiệm',
    stageName: 'Luyện tập',
    description: 'Tranh thực tế bên trái, câu hỏi và 3 thẻ đáp án A, B, C độc lập bên phải',
    icon: '❓',
    badgeColor: 'bg-rose-600',
  },
  game_board: {
    id: 'game_board',
    name: 'Trò chơi học tập',
    stageName: 'Trò chơi',
    description: 'Bàn cờ trò chơi tương tác, lựa chọn thẻ điểm thưởng và liên kết online',
    icon: '🎮',
    badgeColor: 'bg-violet-600',
  },
  consolidation: {
    id: 'consolidation',
    name: 'Củng cố',
    stageName: 'Củng cố',
    description: 'Khắc sâu kiến thức trọng tâm, sơ đồ tóm tắt ngắn gọn',
    icon: '💡',
    badgeColor: 'bg-teal-600',
  },
  application: {
    id: 'application',
    name: 'Vận dụng',
    stageName: 'Vận dụng',
    description: 'Liên hệ thực tế đời sống, tìm đồ vật trong gia đình hoặc trường học',
    icon: '🌱',
    badgeColor: 'bg-green-600',
  },
  farewell: {
    id: 'farewell',
    name: 'Kết thúc',
    stageName: 'Tổng kết',
    description: 'Cầu vồng chúc mừng, linh vật vẫy tay chào và dặn dò về nhà',
    icon: '🌟',
    badgeColor: 'bg-pink-600',
  },
};

// ============================================================================
// BÀI MẪU CHUẨN 2: TIẾNG VIỆT LỚP 2 - BÀI ĐỌC: "EM HỌC VẼ" (7 SLIDES)
// ============================================================================

export const SAMPLE_7SLIDE_VIETNAMESE_GRADE2: SlideDocument = {
  id: 'doc-viet2-em-hoc-ve-7slides',
  title: 'Bài đọc: Em học vẽ – Tiếng Việt lớp 2',
  grade: 2,
  subject: 'Tiếng Việt',
  lessonTopic: 'Bài đọc: Em học vẽ (Chủ điểm: Em là học sinh)',
  lessonPeriod: 'Tiết 1 (35 phút)',
  textbook: 'Cánh Diều',
  schoolYear: '2024-2025',
  totalSlides: 7,
  themeBackground: 'letters_world',
  character3D: 'Thỏ 3D',
  activeGameType: 'hai_tao',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  slides: [
    {
      id: 'v2-slide-1',
      slideNumber: 1,
      stage: 'Khởi động',
      part: 'part1_review',
      title: 'CHÀO MỪNG CÁC EM ĐẾN VỚI TIẾT TIẾNG VIỆT!',
      subtitle: 'Chủ điểm: Em là học sinh • Bài đọc: Em học vẽ',
      bullets: [
        'Luyện đọc đúng, đọc diễn cảm bài thơ "Em học vẽ"',
        'Tìm hiểu các từ ngữ chỉ màu sắc và vẻ đẹp thiên nhiên quanh em',
        'Cùng bạn Thỏ hồng 3D chuẩn bị sách Tiếng Việt 2 và bút viết sẵn sàng!'
      ],
      illustrationSvg: getVietnamese2CoverSvg(),
      visualPrompt: 'Cảnh lớp học mĩ thuật tươi sáng, giá vẽ gỗ 3D với bức tranh thiên nhiên, hộp màu nước, bảng màu pha và bạn Thỏ hồng 3D cầm bút cọ tươi cười đón chào.',
      teacherScript: 'Cô chào cả lớp thân yêu! Hôm nay cô trò mình cùng bước vào bài thơ rất đáng yêu mang tên: "Em học vẽ". Các con hãy mở sách giáo khoa Tiếng Việt 2, để mắt dõi theo và lắng nghe cô đọc mẫu nhé!',
      interactiveActivity: 'Học sinh giơ hộp bút màu lên và gọi tên màu sắc yêu thích nhất.',
      character3D: 'Thỏ 3D',
      themeBackground: 'letters_world',
      layout: 'cover',
    },
    {
      id: 'v2-slide-2',
      slideNumber: 2,
      stage: 'Khởi động',
      part: 'part1_review',
      title: 'KHỞI ĐỘNG: GÓC TRIỂN LÃM HỌA SĨ NHÍ',
      subtitle: 'Quan sát tranh & Trao đổi sôi nổi',
      bullets: [
        'Quan sát 3 bức tranh của các bạn nhỏ: Trường em • Cánh đồng • Vườn hoa',
        'Nêu những màu sắc rực rỡ xuất hiện trong từng bức tranh',
        'Bày tỏ cảm xúc: Em thích bức tranh nào nhất và vì sao?'
      ],
      illustrationSvg: getVietnamese2WarmupSvg(),
      visualPrompt: 'Phòng triển lãm tranh thiếu nhi với 3 bức tranh đóng khung gỗ: Bức 1 (Trường em ngói đỏ), Bức 2 (Cánh đồng lúa vàng), Bức 3 (Vườn hoa rực rỡ); câu hỏi thảo luận bên dưới.',
      teacherScript: 'Các con hãy nhìn lên góc triển lãm trên màn hình: Có 3 bức tranh thật tuyệt vời! Ai có thể nói cho cô và các bạn biết: Bức tranh số 1 vẽ cảnh gì và có màu sắc nào nổi bật?',
      interactiveActivity: '2 học sinh xung phong trả lời, cả lớp vỗ tay tuyên dương.',
      character3D: 'Thỏ 3D',
      themeBackground: 'school_supplies',
      layout: 'warmup',
    },
    {
      id: 'v2-slide-3',
      slideNumber: 3,
      stage: 'Khám phá',
      part: 'part2_content',
      title: 'LUYỆN ĐỌC ĐOẠN THƠ 1 & 2',
      subtitle: 'Luyện đọc đúng từ ngữ khó & Ngắt nhịp thơ',
      bullets: [
        'Đọc đúng các từ khó: tập vẽ, ngôi trường, nắng hồng, rung rinh',
        'Ngắt nhịp thơ 2/3 nhịp nhàng: Hôm nay / trong lớp học // Em hào hứng / tập vẽ //',
        'Cảm nhận niềm vui thích của bạn nhỏ khi vẽ bức tranh đầu tiên'
      ],
      illustrationSvg: getVietnamese2ReadingPoemSvg(),
      visualPrompt: 'Trang sách thơ uốn lượn bên trái in rõ khổ thơ 1 và 2 với các từ in đỏ nổi bật; bên phải là tranh ngôi trường mái ngói đỏ tươi tắn dưới nắng hồng rực rỡ.',
      teacherScript: 'Các con chú ý lắng nghe cô phát âm các từ: "tập vẽ", "ngôi trường", "nắng hồng", "rung rinh". Khi đọc thơ, chúng mình ngắt hơi sau mỗi dòng thơ và nghỉ dài hơn một chút ở dấu chấm cuối khổ nhé. Cô mời tổ 1 đọc nối tiếp!',
      interactiveActivity: 'Luyện đọc theo cặp đôi: Một bạn đọc khổ 1, một bạn đọc khổ 2.',
      character3D: 'Thỏ 3D',
      themeBackground: 'letters_world',
      layout: 'explore',
    },
    {
      id: 'v2-slide-4',
      slideNumber: 4,
      stage: 'Khám phá',
      part: 'part2_content',
      title: 'MỞ RỘNG VỐN TỪ: MÀU SẮC & SỰ VẬT',
      subtitle: 'Ghép đúng từ ngữ chỉ màu sắc với sự vật trong bài',
      bullets: [
        'Mái ngói ➔ đỏ tươi (đỏ rực, đỏ thắm)',
        'Cánh đồng ➔ vàng ươm (vàng xuộm, vàng tươi)',
        'Bầu trời ➔ xanh biếc (xanh ngắt, xanh trong)',
        'Tán cây ➔ xanh mướt (xanh um, xanh non)'
      ],
      illustrationSvg: getVietnamese2VocabularySvg(),
      visualPrompt: '4 thẻ từ ngữ - hình ảnh trực quan đối xứng: Mái ngói đỏ tươi, Cánh đồng lúa vàng ươm, Bầu trời xanh biếc, Tán lá cây xanh mướt kèm các từ mở rộng.',
      teacherScript: 'Trong bài thơ có rất nhiều từ ngữ chỉ màu sắc tuyệt đẹp! Bạn nhỏ vẽ mái ngói thì dùng màu "đỏ tươi", vẽ cánh đồng thì dùng màu "vàng ươm", vẽ bầu trời thì chọn "xanh biếc". Các con hãy nhớ những từ này để vận dụng vào bài tập làm văn nhé!',
      interactiveActivity: 'Trò chơi nhanh: Giáo viên hô "Bầu trời", học sinh hô to "Xanh biếc!".',
      character3D: 'Mèo 3D',
      themeBackground: 'flower_rainbow',
      layout: 'image_observation',
    },
    {
      id: 'v2-slide-5',
      slideNumber: 5,
      stage: 'Luyện tập',
      part: 'part2_content',
      title: 'THỬ THÁCH ĐỌC HIỂU: BỨC TRANH ĐẦU TIÊN',
      subtitle: 'Chọn đáp án chính xác nhất: A, B hay C?',
      bullets: [
        'Nhớ lại nội dung khổ thơ 1 bạn vừa đọc',
        'Bức tranh đầu tiên bạn nhỏ vẽ là hình ảnh gì?',
        'Chọn đáp án đúng và giơ bảng con: A, B hay C'
      ],
      illustrationSvg: getVietnamese2QuizSvg(),
      visualPrompt: 'Tranh minh họa ngôi trường mái ngói đỏ bên cột cờ Tổ quốc phấp phới; bên phải là khung câu hỏi và 3 lựa chọn A, B, C rõ ràng.',
      teacherScript: 'Bây giờ là Thử thách đọc hiểu dành cho các con! Cô đọc câu hỏi: "Bức tranh đầu tiên bạn nhỏ tập vẽ trong bài thơ là hình ảnh gì?". Các con có 10 giây suy nghĩ và chọn A, B hoặc C. Hết giờ, mời cả lớp giơ bảng!',
      question: {
        questionText: 'Bức tranh đầu tiên bạn nhỏ tập vẽ trong bài thơ là hình ảnh gì?',
        options: [
          'A. Đoàn tàu hỏa dài',
          'B. Ngôi trường của em (ĐÁP ÁN ĐÚNG ✓)',
          'C. Khu chợ đông vui'
        ],
        correctAnswer: 'B. Ngôi trường của em',
        explanation: 'Khổ thơ 1 nêu rõ: "Bức tranh đầu tiên nhé: / Là ngôi trường của em."',
        showAnswer: false,
      },
      character3D: 'Thỏ 3D',
      themeBackground: 'school_supplies',
      layout: 'quiz_card',
    },
    {
      id: 'v2-slide-6',
      slideNumber: 6,
      stage: 'Trò chơi',
      part: 'part3_consolidation',
      title: 'TRÒ CHƠI HỌC TẬP: HÁI TÁO GHÉP TỪ NGỮ',
      subtitle: 'Hào hứng thi đua • Tìm đúng từ ngữ chỉ màu sắc dòng sông',
      bullets: [
        'Nhiệm vụ: Tìm quả táo mang từ ngữ chỉ màu sắc của DÒNG SÔNG',
        'Quan sát 3 quả táo: 1. Đỏ rực • 2. Xanh biếc • 3. Vàng ươm',
        'Hái đúng quả táo để giúp bạn Thỏ cho vào giỏ từ ngữ!'
      ],
      illustrationSvg: getVietnamese2GameSvg(),
      visualPrompt: 'Cây táo xum xuê sai trĩu 3 quả táo mang từ ngữ; bên phải là nhiệm vụ trò chơi, 3 lựa chọn và nút mở trò chơi trực tuyến.',
      teacherScript: 'Hoan hô cả lớp! Bây giờ chúng mình cùng tham gia trò chơi: "Hái táo ghép từ ngữ". Cây táo của bạn Thỏ có 3 quả. Quả nào mang từ chỉ màu sắc của dòng sông quê hương? Cô mời bạn đứng đầu bàn 2 trả lời!',
      interactiveActivity: 'Học sinh nhấp chọn quả táo số 2 để nghe âm thanh chúc mừng chính xác.',
      game: {
        type: 'hai_tao',
        name: 'Hái táo ghép từ ngữ',
        rules: 'Chọn đúng quả táo mang từ ngữ miêu tả màu sắc dòng sông trong bài.',
        taskPrompt: 'Em hãy chọn quả táo mang từ ngữ chỉ màu sắc DÒNG SÔNG!',
        items: [
          { id: 'apple-1', label: 'Quả 1: "đỏ rực"', isCorrect: false, feedback: 'Đỏ rực thường dùng tả mặt trời hoặc hoa phượng vĩ nhé!' },
          { id: 'apple-2', label: 'Quả 2: "xanh biếc"', isCorrect: true, feedback: 'CHÍNH XÁC! Dòng sông xanh biếc uốn lượn quanh làng quê.' },
          { id: 'apple-3', label: 'Quả 3: "vàng ươm"', isCorrect: false, feedback: 'Vàng ươm dùng tả cánh đồng lúa chín vàng nhé!' },
        ],
        completed: false,
      },
      onlineGameLink: {
        url: 'https://wordwall.net/resource/tieng-viet-lop2-em-hoc-ve',
        title: 'Trò chơi trực tuyến Wordwall: Mở rộng vốn từ bài Em học vẽ',
        platform: 'Wordwall',
      },
      character3D: 'Thỏ 3D',
      themeBackground: 'ocean',
      layout: 'game_board',
    },
    {
      id: 'v2-slide-7',
      slideNumber: 7,
      stage: 'Tổng kết',
      part: 'part3_consolidation',
      title: 'TỔNG KẾT & DẶN DÒ VỀ NHÀ',
      subtitle: 'Khắc sâu bài học • Cảm ơn và tuyên dương cả lớp',
      bullets: [
        'Hôm nay em đã đọc trôi chảy bài thơ và biết thêm nhiều từ chỉ màu sắc',
        'Yêu quý trường lớp, thầy cô và cảnh đẹp quê hương đất nước',
        'Về nhà: Vẽ một bức tranh em yêu thích và đọc lại bài thơ cho người thân nghe'
      ],
      illustrationSvg: getVietnamese2FarewellSvg(),
      visualPrompt: 'Cầu vồng bảy sắc rực rỡ, bức tranh hoàn thành tỏa sáng, bạn Thỏ hồng và học sinh vẫy tay chào tạm biệt.',
      teacherScript: 'Tiết học hôm nay các con đọc rất to, rõ ràng và trả lời các câu hỏi cực kỳ thông minh. Về nhà các con hãy vẽ một bức tranh nhỏ về gia đình hoặc trường học của mình, rồi chia sẻ với ông bà, cha mẹ nhé. Cô chúc các con luôn vui tươi và chăm ngoan!',
      interactiveActivity: 'Cả lớp đứng lên làm động tác vòng tay chào cô giáo.',
      character3D: 'Thỏ 3D',
      themeBackground: 'flower_rainbow',
      layout: 'farewell',
    },
  ],
};

// ============================================================================
// BÀI MẪU CHUẨN 3: KHOA HỌC LỚP 4 - "TÍNH CHẤT & VAI TRÒ CỦA NƯỚC" (7 SLIDES)
// ============================================================================

export const SAMPLE_7SLIDE_SCIENCE_GRADE4: SlideDocument = {
  id: 'doc-science4-water-properties-7slides',
  title: 'Tính chất & Vai trò của nước – Khoa học lớp 4',
  grade: 4,
  subject: 'Khoa học',
  lessonTopic: 'Chủ đề: Chất • Bài: Nước có những tính chất gì? Vai trò của nước',
  lessonPeriod: 'Tiết 1 (35 phút)',
  textbook: 'Kết nối tri thức với cuộc sống',
  schoolYear: '2024-2025',
  totalSlides: 7,
  themeBackground: 'science',
  character3D: 'Gấu 3D',
  activeGameType: 'lat_o',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  slides: [
    {
      id: 'sc4-slide-1',
      slideNumber: 1,
      stage: 'Khởi động',
      part: 'part1_review',
      title: 'CHÀO MỪNG CÁC EM ĐẾN VỚI TIẾT KHOA HỌC 4!',
      subtitle: 'Chủ đề: Chất • Bài học: Tính chất và vai trò của nước',
      bullets: [
        'Khám phá các tính chất vật lí cơ bản của nước qua thí nghiệm thực tế',
        'Quan sát sơ đồ vòng tuần hoàn của nước trong tự nhiên',
        'Hình thành ý thức giữ gìn và bảo vệ nguồn nước sạch'
      ],
      illustrationSvg: getScience4CoverSvg(),
      visualPrompt: 'Phòng thí nghiệm khoa học tiểu học hiện đại, giọt nước 3D pha lê lấp lánh nụ cười, bộ bình tam giác, ống nghiệm đong nước tinh khiết.',
      teacherScript: 'Thầy chào tất cả các em học sinh lớp 4! Hôm nay chúng ta sẽ cùng bước vào một bài học vô cùng kì thú của thế giới tự nhiên: "Nước có những tính chất gì?". Thầy mời các em chuẩn bị vở ghi Khoa học và bộ dụng cụ thí nghiệm đã chuẩn bị từ tiết trước nhé!',
      interactiveActivity: 'Học sinh nhấp chuột thử giọt nước tương tác để kích hoạt thí nghiệm mở đầu.',
      character3D: 'Gấu 3D',
      themeBackground: 'science',
      layout: 'cover',
    },
    {
      id: 'sc4-slide-2',
      slideNumber: 2,
      stage: 'Khởi động',
      part: 'part1_review',
      title: 'KHỞI ĐỘNG: NƯỚC CÓ Ở ĐÂU QUANH TA?',
      subtitle: 'Quan sát các dạng tồn tại của nước trong thiên nhiên',
      bullets: [
        'Nước tồn tại ở sông, suối, ao hồ, biển cả và thác ghềnh',
        'Nước đọng lại thành giọt sương mai trên cành cây, ngọn cỏ',
        'Câu hỏi gợi mở: Cốc nước lọc trên bàn có màu gì, có mùi và vị gì không?'
      ],
      illustrationSvg: getScience4WarmupSvg(),
      visualPrompt: 'Hai bức tranh so sánh: Bức 1 (Dòng thác nước chảy giữa núi đá), Bức 2 (Giọt sương pha lê đọng trên lá sen xanh ngắt); câu hỏi định hướng ở dưới.',
      teacherScript: 'Các em hãy quan sát hai hình ảnh trên bảng: Nước có mặt ở khắp mọi nơi quanh chúng ta, từ dòng thác cuồn cuộn chảy đến những giọt sương mai bé nhỏ. Vậy bản thân nước nguyên chất có những đặc điểm gì? Hãy cùng bắt tay vào Thí nghiệm 1!',
      interactiveActivity: 'Gọi 1 học sinh nếm thử một ngụm nước lọc đã đun sôi để nguội và nêu cảm nhận.',
      character3D: 'Gấu 3D',
      themeBackground: 'ocean',
      layout: 'warmup',
    },
    {
      id: 'sc4-slide-3',
      slideNumber: 3,
      stage: 'Khám phá',
      part: 'part2_content',
      title: 'THÍ NGHIỆM 1: TÍNH CHẤT CẢM QUAN CỦA NƯỚC',
      subtitle: 'Thí nghiệm đối chứng giữa Nước lọc • Sữa tươi • Nước cam',
      bullets: [
        'Cốc 1 (Nước lọc): Trong suốt, không màu, không mùi, không vị',
        'Cốc 2 (Sữa tươi): Có màu trắng đục, có mùi sữa thơm và vị ngọt béo',
        'Cốc 3 (Nước cam): Có màu cam, có mùi thơm đặc trưng và vị chua ngọt',
        '⭐ KẾT LUẬN: Nước là chất lỏng trong suốt, không màu, không mùi, không vị!'
      ],
      illustrationSvg: getScience4Experiment1Svg(),
      visualPrompt: 'Bộ 3 cốc thủy tinh thí nghiệm đặt cạnh nhau: Cốc nước lọc trong suốt không màu, cốc sữa màu trắng đục, cốc nước cam màu cam; bảng kết luận khoa học bên dưới.',
      teacherScript: 'Các em nhìn vào 3 cốc thí nghiệm của nhóm mình: Cốc sữa có màu trắng đục, cốc nước cam có màu cam và mùi thơm. Nhưng cốc nước lọc của chúng ta thì hoàn toàn trong suốt, không có màu, khi ngửi không có mùi và khi nếm không có vị. Đó chính là tính chất cảm quan đầu tiên của nước!',
      interactiveActivity: 'Các nhóm điền kết quả quan sát vào Phiếu học tập số 1.',
      character3D: 'Gấu 3D',
      themeBackground: 'science',
      layout: 'explore',
    },
    {
      id: 'sc4-slide-4',
      slideNumber: 4,
      stage: 'Khám phá',
      part: 'part2_content',
      title: 'THÍ NGHIỆM 2: QUY LUẬT NƯỚC CHẢY & HÒA TAN',
      subtitle: 'Quan sát nước chảy trên khay dốc & Khả năng hòa tan các chất',
      bullets: [
        'Quy luật nước chảy: Nước chảy từ trên cao xuống nơi thấp, lan ra mọi phía',
        'Hình dạng: Nước không có hình dạng nhất định (mang hình dạng của vật chứa)',
        'Tính hòa tan: Nước hòa tan đường, muối ăn; nhưng KHÔNG tan cát, sỏi, dầu ăn'
      ],
      illustrationSvg: getScience4Experiment2Svg(),
      visualPrompt: 'Mặt phẳng nghiêng có dòng nước chảy từ cao xuống thấp bên trái; bên phải là thí nghiệm khuấy tan thìa đường trong nước đối chiếu thìa cát đọng đáy cốc.',
      teacherScript: 'Khi thầy nghiêng chiếc khay, các em thấy nước chảy về hướng nào? Đúng rồi, nước luôn chảy từ nơi cao xuống nơi thấp và tràn ra xung quanh. Tiếp theo, khi khuấy thìa đường vào nước, hạt đường biến đi đâu? Đường đã hòa tan hoàn toàn trong nước. Nhưng nếu khuấy cát thì cát vẫn chìm xuống đáy cốc!',
      interactiveActivity: 'Đại diện nhóm 2 lên thực hiện thao tác khuấy muối và cát vào 2 cốc nước.',
      character3D: 'Gấu 3D',
      themeBackground: 'nature',
      layout: 'exercise',
    },
    {
      id: 'sc4-slide-5',
      slideNumber: 5,
      stage: 'Khám phá',
      part: 'part2_content',
      title: 'SƠ ĐỒ VÒNG TUẦN HOÀN CỦA NƯỚC',
      subtitle: 'Sự chuyển thể của nước trong tự nhiên',
      bullets: [
        '1. Bốc hơi: Ánh nắng mặt trời làm nước ao hồ, sông biển bốc hơi thành hơi nước',
        '2. Ngưng tụ: Hơi nước bay lên cao gặp lạnh ngưng tụ tạo thành những đám mây',
        '3. Mưa rơi: Các hạt nước nhỏ trong mây kết hợp lại thành hạt mưa rơi xuống đất',
        '4. Tuần hoàn: Nước mưa lại chảy về sông suối, ngấm vào đất và tiếp tục chu trình'
      ],
      illustrationSvg: getScience4WaterCycleSvg(),
      visualPrompt: 'Sơ đồ khoa học 4 bước chuẩn SGK: Mặt trời chiếu sáng, mũi tên bốc hơi đỏ, đám mây ngưng tụ trắng, mưa rơi xanh biếc và dòng sông chảy về đại dương.',
      teacherScript: 'Nước không bao giờ đứng yên một chỗ mà liên tục chuyển động theo một vòng tuần hoàn kỳ diệu. Dưới ánh nắng, nước bốc hơi lên cao, ngưng tụ thành mây. Khi mây nặng hạt sẽ tạo thành mưa, tưới mát cho cây cối và chảy về sông biển, rồi lại tiếp tục bốc hơi. Đó là vòng tuần hoàn của nước!',
      interactiveActivity: 'Học sinh chỉ tay lên màn hình và đọc to tên 4 bước của vòng tuần hoàn.',
      character3D: 'Gấu 3D',
      themeBackground: 'sky_space',
      layout: 'image_observation',
    },
    {
      id: 'sc4-slide-6',
      slideNumber: 6,
      stage: 'Luyện tập',
      part: 'part2_content',
      title: 'CÂU HỎI TRẮC NGHIỆM: CHẤT NÀO KHÔNG TAN?',
      subtitle: 'Vận dụng kiến thức thí nghiệm & Lựa chọn đáp án chính xác',
      bullets: [
        'Nhớ lại kết quả Thí nghiệm 2 về tính hòa tan',
        'Chất nào sau đây KHÔNG TAN trong nước?',
        'Chọn đáp án A, B hoặc C và giải thích vì sao'
      ],
      illustrationSvg: getScience4QuizSvg(),
      visualPrompt: 'Cốc nước thí nghiệm có cát mịn lắng đọng ở đáy; bên phải là khung câu hỏi trắc nghiệm khoa học và 3 đáp án A, B, C.',
      teacherScript: 'Bây giờ chúng ta cùng đến với câu hỏi kiểm tra độ nhanh nhạy của các nhà khoa học nhí: "Chất nào sau đây KHÔNG TAN trong nước?". Các em có 15 giây suy nghĩ và chọn đáp án!',
      question: {
        questionText: 'Chất nào sau đây KHÔNG TAN trong nước?',
        options: [
          'A. Đường ăn (tan hoàn toàn)',
          'B. Cát mịn (ĐÁP ÁN ĐÚNG ✓)',
          'C. Muối ăn (tan hoàn toàn)'
        ],
        correctAnswer: 'B. Cát mịn',
        explanation: 'Cát mịn, dầu ăn, sỏi đá là những chất không tan trong nước và sẽ lắng xuống đáy hoặc nổi lên trên.',
        showAnswer: false,
      },
      character3D: 'Gấu 3D',
      themeBackground: 'science',
      layout: 'quiz_card',
    },
    {
      id: 'sc4-slide-7',
      slideNumber: 7,
      stage: 'Trò chơi',
      part: 'part3_consolidation',
      title: 'TRÒ CHƠI: HIỆP SĨ BẢO VỆ NGUỒN NƯỚC',
      subtitle: 'Củng cố kiến thức • Hành động thiết thực bảo vệ môi trường',
      bullets: [
        'Nhiệm vụ: Chọn hành động ĐÚNG để bảo vệ và tiết kiệm nguồn nước sạch',
        'Hành động 1: Khóa vòi nước khi đánh răng (Chính xác ✓)',
        'Hành động 2: Để nước chảy tràn lan (Sai)',
        'Hành động 3: Vứt chai nhựa xuống ao hồ (Sai)'
      ],
      illustrationSvg: getScience4GameSvg(),
      visualPrompt: 'Dòng sông trong xanh uốn lượn, biển báo giữ sạch nguồn nước, 3 thẻ lựa chọn hành động và nút mở trò chơi trực tuyến.',
      teacherScript: 'Nước vô cùng quý giá đối với sự sống của con người, động vật và thực vật. Để luôn có nguồn nước sạch sử dụng, mỗi chúng ta cần là một hiệp sĩ bảo vệ nguồn nước. Trong 3 hành động trên bảng, hành động nào là đúng đắn nhất?',
      interactiveActivity: 'Học sinh nhấp chọn Hành động 1 để ghi điểm hiệp sĩ xanh.',
      game: {
        type: 'lat_o',
        name: 'Hiệp sĩ bảo vệ nguồn nước',
        rules: 'Chọn hành động bảo vệ và sử dụng tiết kiệm nguồn nước trong gia đình và trường học.',
        taskPrompt: 'Em hãy chọn hành động ĐÚNG để giữ sạch và tiết kiệm nước:',
        items: [
          { id: 'act-1', label: 'Khóa vòi nước khi đánh răng và rửa tay', isCorrect: true, feedback: 'RẤT ĐÚNG! Khóa vòi giúp tiết kiệm hàng chục lít nước sạch mỗi ngày.' },
          { id: 'act-2', label: 'Để vòi nước chảy tràn bồn tắm khi đi chơi', isCorrect: false, feedback: 'Hành động này gây lãng phí nguồn nước sạch nghiêm trọng!' },
          { id: 'act-3', label: 'Vứt túi nilông và rác thải xuống cống rãnh', isCorrect: false, feedback: 'Rác thải sẽ làm ô nhiễm và tắc nghẽn nguồn nước đấy!' },
        ],
        completed: false,
      },
      onlineGameLink: {
        url: 'https://wordwall.net/resource/khoa-hoc-lop4-tinh-chat-cua-nuoc',
        title: 'Trò chơi trực tuyến Wordwall: Tính chất và vai trò của nước Lớp 4',
        platform: 'Wordwall',
      },
      character3D: 'Gấu 3D',
      themeBackground: 'nature',
      layout: 'game_board',
    },
  ],
};

/**
 * Resolves the appropriate educational illustration SVG for any slide.
 * Defaults to the authentic Math Grade 1 Shapes SVGs when presenting that lesson,
 * uses the dedicated Vietnamese Grade 2 or Science Grade 4 SVGs,
 * or allows any slide to specify its own custom illustrationSvg.
 */
export function getSlideIllustrationSvg(slide: SlideItem, doc?: SlideDocument): string {
  if (slide.illustrationSvg) {
    return slide.illustrationSvg;
  }
  return resolvePedagogicalSvg(slide.slideNumber, doc?.subject || 'Toán', doc?.grade || 1);
}


