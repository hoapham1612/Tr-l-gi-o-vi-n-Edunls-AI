import {
  getSlide1ClassroomSvg,
  getSlide2CircleSquareSvg,
  getSlide3TriangleRectangleSvg,
  getSlide4TrafficSignSvg,
  getSlide5GeometricHouseSvg,
  getSlide6FishingLakeSvg,
  getSlide7RainbowGardenSvg,
} from './mathGrade1Illustrations';

// ============================================================================
// BỘ TRANH MINH HỌA GIÁO DỤC CHUẨN SƯ PHẠM: TIẾNG VIỆT LỚP 2
// Bài đọc: "Em học vẽ" (Bộ Cánh Diều / Kết Nối Tri Thức)
// ============================================================================

/** Slide 1: Trang bìa Tiếng Việt 2 - Cảnh em học vẽ tranh với hộp màu 3D */
export function getVietnamese2CoverSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="v2Bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF5FF"/>
      <stop offset="50%" stop-color="#EDE9FE"/>
      <stop offset="100%" stop-color="#DDD6FE"/>
    </linearGradient>
    <linearGradient id="v2Sun" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="easelWood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
    <linearGradient id="paintPalette" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <filter id="v2Shadow" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="3" dy="5" stdDeviation="5" flood-color="#581C87" flood-opacity="0.2"/>
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="800" height="550" rx="28" fill="url(#v2Bg)"/>

  <!-- Classroom Art Corner Window -->
  <rect x="40" y="40" width="720" height="470" rx="20" fill="#FFFFFF" fill-opacity="0.85" stroke="#C4B5FD" stroke-width="3"/>

  <!-- Sunlight & Curtains -->
  <path d="M40 40 Q200 120 200 40 L40 40 Z" fill="#DDD6FE" opacity="0.6"/>
  <path d="M760 40 Q600 120 600 40 L760 40 Z" fill="#DDD6FE" opacity="0.6"/>

  <!-- Giant Wooden Art Easel (Giá vẽ gỗ 3D) -->
  <g filter="url(#v2Shadow)">
    <!-- Back Leg -->
    <line x1="380" y1="120" x2="380" y2="440" stroke="#78350F" stroke-width="12" stroke-linecap="round"/>
    <!-- Front Legs -->
    <line x1="280" y1="440" x2="360" y2="100" stroke="url(#easelWood)" stroke-width="14" stroke-linecap="round"/>
    <line x1="480" y1="440" x2="400" y2="100" stroke="url(#easelWood)" stroke-width="14" stroke-linecap="round"/>
    <!-- Support shelf -->
    <rect x="250" y="320" width="260" height="18" rx="6" fill="#B45309"/>

    <!-- Canvas on Easel (Bức tranh đang vẽ) -->
    <rect x="260" y="130" width="240" height="180" rx="12" fill="#FFFFFF" stroke="#9333EA" stroke-width="4"/>
    <!-- Painting content: Sun, Mountains, Green field, Little House -->
    <rect x="264" y="134" width="232" height="172" rx="8" fill="#E0F2FE"/>
    <!-- Sun -->
    <circle cx="330" cy="180" r="22" fill="url(#v2Sun)"/>
    <!-- Mountains -->
    <polygon points="264,250 330,190 380,250" fill="#86EFAC"/>
    <polygon points="340,260 410,180 496,260" fill="#4ADE80"/>
    <!-- Green field -->
    <rect x="264" y="240" width="232" height="66" rx="4" fill="#22C55E"/>
    <!-- Red roof house -->
    <polygon points="360,240 385,215 410,240" fill="#EF4444"/>
    <rect x="368" y="240" width="34" height="30" fill="#FEF08A"/>
    <rect x="380" y="250" width="10" height="20" fill="#3B82F6"/>
  </g>

  <!-- Big Artist Paint Palette (Bảng màu pha nước) -->
  <g transform="translate(100, 280)" filter="url(#v2Shadow)">
    <path d="M 60,0 C 130,0 150,60 120,110 C 100,140 30,130 10,90 C -10,50 10,0 60,0 Z" fill="url(#paintPalette)" stroke="#D97706" stroke-width="4"/>
    <!-- Thumb hole -->
    <ellipse cx="40" cy="70" rx="14" ry="10" fill="#EDE9FE"/>
    <!-- Color Blobs -->
    <circle cx="35" cy="25" r="12" fill="#EF4444"/>
    <circle cx="65" cy="18" r="12" fill="#3B82F6"/>
    <circle cx="95" cy="25" r="12" fill="#22C55E"/>
    <circle cx="115" cy="50" r="12" fill="#F59E0B"/>
    <circle cx="110" cy="80" r="12" fill="#EC4899"/>
    <!-- Paint Brushes -->
    <line x1="-10" y1="110" x2="80" y2="40" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>
    <polygon points="80,40 92,30 96,44" fill="#3B82F6"/>
  </g>

  <!-- Cute 3D Rabbit Guide holding a paint tube (Thỏ hồng 3D cầm tuýp màu) -->
  <g transform="translate(560, 240)" filter="url(#v2Shadow)">
    <!-- Ears -->
    <ellipse cx="60" cy="40" rx="16" ry="46" fill="#F472B6" transform="rotate(-15 60 40)"/>
    <ellipse cx="60" cy="40" rx="8" ry="32" fill="#FBCFE8" transform="rotate(-15 60 40)"/>
    <ellipse cx="120" cy="40" rx="16" ry="46" fill="#F472B6" transform="rotate(15 120 40)"/>
    <ellipse cx="120" cy="40" rx="8" ry="32" fill="#FBCFE8" transform="rotate(15 120 40)"/>
    <!-- Body -->
    <ellipse cx="90" cy="180" rx="58" ry="68" fill="#FDF2F8"/>
    <!-- Head -->
    <circle cx="90" cy="110" r="54" fill="#FDF2F8"/>
    <!-- Big Cute 3D Eyes -->
    <circle cx="72" cy="104" r="10" fill="#1E1B4B"/>
    <circle cx="70" cy="100" r="3.5" fill="#FFFFFF"/>
    <circle cx="108" cy="104" r="10" fill="#1E1B4B"/>
    <circle cx="106" cy="100" r="3.5" fill="#FFFFFF"/>
    <!-- Nose & Smile -->
    <polygon points="90,116 85,123 95,123" fill="#EC4899"/>
    <path d="M82 128 Q90 136 98 128" stroke="#DB2777" stroke-width="3" fill="none"/>
    <!-- Cheeks -->
    <ellipse cx="62" cy="120" rx="9" ry="6" fill="#FDA4AF" opacity="0.8"/>
    <ellipse cx="118" cy="120" rx="9" ry="6" fill="#FDA4AF" opacity="0.8"/>
    <!-- Artist Beret Hat (Mũ họa sĩ tím) -->
    <ellipse cx="90" cy="65" rx="42" ry="18" fill="#9333EA"/>
    <circle cx="90" cy="52" r="5" fill="#C084FC"/>
    <!-- Paws holding paintbrush -->
    <ellipse cx="50" cy="170" rx="14" ry="12" fill="#FBCFE8"/>
    <ellipse cx="130" cy="170" rx="14" ry="12" fill="#FBCFE8"/>
  </g>

  <!-- Educational Banner Badge -->
  <rect x="220" y="470" width="360" height="48" rx="24" fill="#7C3AED" filter="url(#v2Shadow)"/>
  <text x="400" y="501" font-family="Arial, sans-serif" font-size="20" font-weight="900" fill="#FFFFFF" text-anchor="middle">
    TIẾNG VIỆT 2 • BÀI ĐỌC: EM HỌC VẼ
  </text>
</svg>`;
}

/** Slide 2: Khởi động Tiếng Việt 2 - Tranh triển lãm thiếu nhi */
export function getVietnamese2WarmupSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="v2wBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#v2wBg)"/>

  <!-- Exhibition Gallery Wall (Phòng trưng bày tranh lớp học) -->
  <rect x="30" y="30" width="740" height="490" rx="20" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3"/>

  <!-- Banner: GÓC TRIỂN LÃM HỌA SĨ NHÍ -->
  <rect x="200" y="45" width="400" height="42" rx="21" fill="#2563EB"/>
  <text x="400" y="73" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    🎨 GÓC TRIỂN LÃM: HỌA SĨ NHÍ LỚP 2
  </text>

  <!-- Painting 1: Ngôi trường ngói đỏ bên hàng cây -->
  <g transform="translate(70, 110)">
    <rect width="190" height="240" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="4"/>
    <rect x="12" y="12" width="166" height="160" rx="8" fill="#BFDBFE"/>
    <polygon points="30,90 95,40 160,90" fill="#DC2626"/>
    <rect x="45" y="90" width="100" height="70" fill="#FEF08A"/>
    <rect x="80" y="115" width="30" height="45" fill="#2563EB"/>
    <circle cx="140" cy="55" r="16" fill="#F59E0B"/>
    <text x="95" y="200" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#B45309" text-anchor="middle">
      Bức tranh 1
    </text>
    <text x="95" y="222" font-family="Arial, sans-serif" font-size="13" fill="#6B7280" text-anchor="middle">
      Trường em ngói đỏ
    </text>
  </g>

  <!-- Painting 2: Cánh đồng lúa và đàn cò trắng -->
  <g transform="translate(305, 110)">
    <rect width="190" height="240" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="4"/>
    <rect x="12" y="12" width="166" height="160" rx="8" fill="#BAE6FD"/>
    <rect x="12" y="110" width="166" height="62" rx="4" fill="#FDE047"/>
    <!-- Stork bird flying -->
    <path d="M50 60 Q70 45 90 60 Q110 45 130 60" stroke="#FFFFFF" stroke-width="5" fill="none"/>
    <path d="M60 85 Q80 70 100 85" stroke="#FFFFFF" stroke-width="4" fill="none"/>
    <text x="95" y="200" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857" text-anchor="middle">
      Bức tranh 2
    </text>
    <text x="95" y="222" font-family="Arial, sans-serif" font-size="13" fill="#6B7280" text-anchor="middle">
      Cánh đồng lúa chín
    </text>
  </g>

  <!-- Painting 3: Vườn hoa và bướm vàng bay lượn -->
  <g transform="translate(540, 110)">
    <rect width="190" height="240" rx="14" fill="#FDF2F8" stroke="#EC4899" stroke-width="4"/>
    <rect x="12" y="12" width="166" height="160" rx="8" fill="#FCE7F3"/>
    <!-- Flowers -->
    <circle cx="50" cy="130" r="16" fill="#F43F5E"/>
    <circle cx="50" cy="130" r="7" fill="#FDE047"/>
    <circle cx="100" cy="120" r="18" fill="#8B5CF6"/>
    <circle cx="100" cy="120" r="7" fill="#FDE047"/>
    <circle cx="145" cy="135" r="16" fill="#F97316"/>
    <circle cx="145" cy="135" r="6" fill="#FEF08A"/>
    <!-- Butterfly -->
    <ellipse cx="95" cy="65" rx="12" ry="8" fill="#FBBF24"/>
    <ellipse cx="115" cy="65" rx="12" ry="8" fill="#FBBF24"/>
    <text x="95" y="200" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D" text-anchor="middle">
      Bức tranh 3
    </text>
    <text x="95" y="222" font-family="Arial, sans-serif" font-size="13" fill="#6B7280" text-anchor="middle">
      Vườn hoa khoe sắc
    </text>
  </g>

  <!-- Discussion Prompt Card -->
  <rect x="70" y="380" width="660" height="110" rx="16" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
  <text x="400" y="415" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#1E40AF" text-anchor="middle">
    💬 Quan sát và trao đổi:
  </text>
  <text x="400" y="445" font-family="Arial, sans-serif" font-size="15" fill="#1E293B" text-anchor="middle">
    Em thích bức tranh nào nhất trong ba bức tranh trên? Bức tranh đó có những màu sắc gì?
  </text>
  <text x="400" y="472" font-family="Arial, sans-serif" font-size="14" font-style="italic" fill="#64748B" text-anchor="middle">
    (Cùng bước vào bài thơ "Em học vẽ" để khám phá thêm nhiều bức tranh tuyệt đẹp nhé!)
  </text>
</svg>`;
}

/** Slide 3: Khám phá Tiếng Việt 2 - Khổ thơ và Luyện đọc diễn cảm */
export function getVietnamese2ReadingPoemSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="v2pBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#FAE8FF"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#v2pBg)"/>

  <!-- Left: Scroll Book Frame containing the poem text (Khổ thơ trang sách rộng rãi) -->
  <g transform="translate(40, 40)">
    <rect width="440" height="470" rx="18" fill="#FFFFFF" stroke="#D8B4FE" stroke-width="3"/>
    <rect x="20" y="20" width="400" height="45" rx="10" fill="#7E22CE"/>
    <text x="220" y="50" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
      📖 ĐỌC ĐOẠN THƠ 1 & 2
    </text>

    <!-- Poem lines with highlighted rhymes and vocabulary -->
    <g transform="translate(45, 95)" font-family="Georgia, serif" font-size="19" fill="#1E1B4B">
      <text y="30">Hôm nay trong lớp học,</text>
      <text y="65">Em hào hứng <tspan fill="#DC2626" font-weight="bold">tập vẽ</tspan>.</text>
      <text y="100">Bức tranh đầu tiên nhé:</text>
      <text y="135">Là <tspan fill="#2563EB" font-weight="bold">ngôi trường</tspan> của em.</text>

      <line x1="0" y1="165" x2="350" y2="165" stroke="#E9D5FF" stroke-width="2" stroke-dasharray="6,4"/>

      <text y="200">Kia là mái ngói đỏ,</text>
      <text y="235">Tươi tắn dưới <tspan fill="#D97706" font-weight="bold">nắng hồng</tspan>.</text>
      <text y="270">Cây bàng xoè bóng mát,</text>
      <text y="305">Lá biếc rung rinh cành.</text>
    </g>

    <!-- Vocabulary note at bottom -->
    <rect x="30" y="420" width="380" height="35" rx="8" fill="#F3E8FF"/>
    <text x="220" y="443" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6B21A8" text-anchor="middle">
      💡 Chú ý phát âm: tập vẽ, ngôi trường, nắng hồng, rung rinh
    </text>
  </g>

  <!-- Right: Illustrated Scene matching the poem (Ngôi trường, mái ngói đỏ, cây bàng) -->
  <g transform="translate(505, 40)">
    <rect width="255" height="470" rx="18" fill="#FFFFFF" stroke="#C084FC" stroke-width="3"/>
    <rect x="15" y="15" width="225" height="440" rx="12" fill="#E0F2FE"/>

    <!-- Sun with rays -->
    <circle cx="190" cy="65" r="24" fill="#F59E0B"/>
    <!-- Clouds -->
    <path d="M40 70 Q60 55 80 70 Q100 55 120 70 Z" fill="#FFFFFF"/>

    <!-- Red roof school building -->
    <polygon points="35,210 125,140 215,210" fill="#DC2626"/>
    <rect x="50" y="210" width="150" height="110" rx="4" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
    <!-- Windows and Doors -->
    <rect x="70" y="230" width="30" height="30" rx="4" fill="#38BDF8"/>
    <rect x="150" y="230" width="30" height="30" rx="4" fill="#38BDF8"/>
    <rect x="105" y="260" width="40" height="60" rx="3" fill="#2563EB"/>

    <!-- Big Shady Indian Almond Tree (Cây bàng bóng mát) -->
    <path d="M45 420 L45 340 L25 320 L55 340 L55 420 Z" fill="#78350F"/>
    <circle cx="45" cy="320" r="35" fill="#22C55E"/>
    <circle cx="70" cy="305" r="30" fill="#16A34A"/>

    <!-- Grass ground -->
    <rect x="15" y="380" width="225" height="75" rx="8" fill="#4ADE80"/>

    <text x="127" y="435" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46" text-anchor="middle">
      Tranh: Trường em nắng hồng
    </text>
  </g>
</svg>`;
}

/** Slide 4: Khám phá Tiếng Việt 2 - Mở rộng vốn từ màu sắc & sự vật */
export function getVietnamese2VocabularySvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="v2vBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#v2vBg)"/>

  <!-- Top Title Banner -->
  <rect x="150" y="30" width="500" height="50" rx="25" fill="#15803D"/>
  <text x="400" y="62" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    🎨 MỞ RỘNG VỐN TỪ: MÀU SẮC & SỰ VẬT
  </text>

  <!-- 4 Word & Object Matching Cards (4 thẻ từ - sự vật chuẩn xác) -->
  <!-- Card 1: Mái ngói - Đỏ tươi -->
  <g transform="translate(60, 110)">
    <rect width="320" height="170" rx="16" fill="#FFFFFF" stroke="#EF4444" stroke-width="3"/>
    <polygon points="30,75 80,35 130,75" fill="#EF4444"/>
    <rect x="45" y="75" width="70" height="40" fill="#FEF08A"/>
    <text x="150" y="60" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#991B1B">Mái ngói</text>
    <rect x="150" y="75" width="130" height="32" rx="8" fill="#FEE2E2"/>
    <text x="215" y="97" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#DC2626" text-anchor="middle">đỏ tươi</text>
    <text x="150" y="135" font-family="Arial, sans-serif" font-size="13" fill="#4B5563">Gợi ý: đỏ rực, đỏ thắm</text>
  </g>

  <!-- Card 2: Cánh đồng - Vàng ươm -->
  <g transform="translate(420, 110)">
    <rect width="320" height="170" rx="16" fill="#FFFFFF" stroke="#F59E0B" stroke-width="3"/>
    <rect x="30" y="45" width="90" height="70" rx="8" fill="#FEF08A"/>
    <!-- Rice wheat stalk -->
    <line x1="75" y1="110" x2="75" y2="55" stroke="#D97706" stroke-width="4"/>
    <circle cx="65" cy="65" r="7" fill="#F59E0B"/>
    <circle cx="85" cy="65" r="7" fill="#F59E0B"/>
    <circle cx="65" cy="80" r="7" fill="#F59E0B"/>
    <circle cx="85" cy="80" r="7" fill="#F59E0B"/>
    <text x="150" y="60" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#92400E">Cánh đồng</text>
    <rect x="150" y="75" width="130" height="32" rx="8" fill="#FEF3C7"/>
    <text x="215" y="97" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#D97706" text-anchor="middle">vàng ươm</text>
    <text x="150" y="135" font-family="Arial, sans-serif" font-size="13" fill="#4B5563">Gợi ý: vàng xuộm, vàng hoe</text>
  </g>

  <!-- Card 3: Bầu trời - Xanh biếc -->
  <g transform="translate(60, 310)">
    <rect width="320" height="170" rx="16" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
    <rect x="30" y="45" width="90" height="70" rx="8" fill="#BAE6FD"/>
    <path d="M45 80 Q60 65 75 80 Q90 65 105 80 Z" fill="#FFFFFF"/>
    <circle cx="95" cy="60" r="12" fill="#FDE047"/>
    <text x="150" y="60" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1E40AF">Bầu trời</text>
    <rect x="150" y="75" width="130" height="32" rx="8" fill="#DBEAFE"/>
    <text x="215" y="97" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#2563EB" text-anchor="middle">xanh biếc</text>
    <text x="150" y="135" font-family="Arial, sans-serif" font-size="13" fill="#4B5563">Gợi ý: xanh ngắt, xanh trong</text>
  </g>

  <!-- Card 4: Tán cây - Xanh mướt -->
  <g transform="translate(420, 310)">
    <rect width="320" height="170" rx="16" fill="#FFFFFF" stroke="#10B981" stroke-width="3"/>
    <rect x="30" y="45" width="90" height="70" rx="8" fill="#D1FAE5"/>
    <circle cx="75" cy="75" r="28" fill="#10B981"/>
    <rect x="70" y="95" width="10" height="20" fill="#78350F"/>
    <text x="150" y="60" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#065F46">Tán cây</text>
    <rect x="150" y="75" width="130" height="32" rx="8" fill="#DCFCE7"/>
    <text x="215" y="97" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#059669" text-anchor="middle">xanh mướt</text>
    <text x="150" y="135" font-family="Arial, sans-serif" font-size="13" fill="#4B5563">Gợi ý: xanh um, xanh non</text>
  </g>
</svg>`;
}

/** Slide 5: Câu hỏi trắc nghiệm Đọc hiểu Tiếng Việt 2 */
export function getVietnamese2QuizSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <rect width="800" height="550" rx="28" fill="#FEFCE8"/>

  <!-- Left: Cute Classroom Illustration (Bức tranh vẽ trường của bạn nhỏ) -->
  <g transform="translate(50, 45)">
    <rect width="320" height="460" rx="18" fill="#FFFFFF" stroke="#FACC15" stroke-width="3"/>
    <rect x="15" y="15" width="290" height="320" rx="12" fill="#E0F2FE"/>

    <!-- School scene with red roof, flagpole and children -->
    <polygon points="50,150 160,80 270,150" fill="#DC2626"/>
    <rect x="70" y="150" width="180" height="110" rx="4" fill="#FEF08A"/>
    <!-- Flagpole (Cột cờ đỏ sao vàng) -->
    <line x1="160" y1="260" x2="160" y2="70" stroke="#94A3B8" stroke-width="4"/>
    <rect x="160" y="70" width="45" height="30" fill="#DC2626"/>
    <polygon points="182,80 185,87 192,87 187,91 189,97 182,93 176,97 178,91 173,87 180,87" fill="#FDE047"/>

    <!-- Ground and flowers -->
    <rect x="15" y="260" width="290" height="75" rx="4" fill="#4ADE80"/>

    <!-- Note on illustration -->
    <rect x="25" y="355" width="270" height="85" rx="12" fill="#FEF3C7"/>
    <text x="160" y="385" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#92400E" text-anchor="middle">
      Bức tranh bạn nhỏ đã vẽ:
    </text>
    <text x="160" y="415" font-family="Arial, sans-serif" font-size="14" fill="#78350F" text-anchor="middle">
      Ngôi trường mái ngói đỏ tươi
    </text>
  </g>

  <!-- Right: Question and 3 Choice Cards (A, B, C) -->
  <g transform="translate(400, 45)">
    <!-- Question Card -->
    <rect width="350" height="120" rx="16" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
    <text x="25" y="40" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#991B1B">
      ❓ CÂU HỎI ĐỌC HIỂU:
    </text>
    <text x="25" y="75" font-family="Arial, sans-serif" font-size="16" fill="#1E293B">
      Bức tranh đầu tiên bạn nhỏ tập vẽ
    </text>
    <text x="25" y="100" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#B91C1C">
      trong bài thơ là hình ảnh gì?
    </text>

    <!-- Option A -->
    <g transform="translate(0, 140)">
      <rect width="350" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#F1F5F9"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#475569" text-anchor="middle">A</text>
      <text x="65" y="38" font-family="Arial, sans-serif" font-size="16" fill="#334155">Đoàn tàu hỏa dài</text>
    </g>

    <!-- Option B (Correct) -->
    <g transform="translate(0, 220)">
      <rect width="350" height="75" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="3"/>
      <circle cx="35" cy="37" r="16" fill="#16A34A"/>
      <text x="35" y="43" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">B</text>
      <text x="65" y="35" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#15803D">Ngôi trường của em ✓</text>
      <text x="65" y="58" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#166534">(ĐÁP ÁN ĐÚNG)</text>
    </g>

    <!-- Option C -->
    <g transform="translate(0, 310)">
      <rect width="350" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#F1F5F9"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#475569" text-anchor="middle">C</text>
      <text x="65" y="38" font-family="Arial, sans-serif" font-size="16" fill="#334155">Khu chợ đông vui</text>
    </g>

    <!-- Feedback encouragement -->
    <rect y="395" width="350" height="50" rx="12" fill="#FEF3C7"/>
    <text x="175" y="426" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309" text-anchor="middle">
      👏 Bạn trả lời rất chính xác! Hãy đọc lại khổ thơ 1 nhé.
    </text>
  </g>
</svg>`;
}

/** Slide 6: Trò chơi học tập Tiếng Việt 2 - Hái táo ghép từ ngữ */
export function getVietnamese2GameSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="v2gBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#v2gBg)"/>

  <!-- Left: Big Apple Tree with Vocabulary Apples (Cây táo sai trĩu quả mang từ ngữ) -->
  <g transform="translate(40, 40)">
    <rect width="400" height="470" rx="20" fill="#FFFFFF" stroke="#60A5FA" stroke-width="3"/>

    <!-- Tree Trunk -->
    <rect x="180" y="220" width="40" height="210" fill="#78350F" rx="8"/>
    <!-- Tree Foliage (Tán lá xanh sum suê) -->
    <circle cx="200" cy="170" r="130" fill="#22C55E"/>
    <circle cx="130" cy="160" r="85" fill="#16A34A"/>
    <circle cx="270" cy="160" r="85" fill="#16A34A"/>
    <circle cx="200" cy="100" r="80" fill="#15803D"/>

    <!-- Apple 1 (Red) -->
    <circle cx="140" cy="140" r="28" fill="#EF4444"/>
    <line x1="140" y1="112" x2="145" y2="105" stroke="#78350F" stroke-width="3"/>
    <text x="140" y="146" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">đỏ rực</text>

    <!-- Apple 2 (Yellow) -->
    <circle cx="250" cy="130" r="28" fill="#EAB308"/>
    <line x1="250" y1="102" x2="255" y2="95" stroke="#78350F" stroke-width="3"/>
    <text x="250" y="136" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#713F12" text-anchor="middle">vàng ươm</text>

    <!-- Apple 3 (Target - Blue ribbon: Xanh biếc) -->
    <circle cx="195" cy="205" r="32" fill="#3B82F6" stroke="#FFFFFF" stroke-width="3"/>
    <line x1="195" y1="173" x2="200" y2="165" stroke="#78350F" stroke-width="3"/>
    <text x="195" y="211" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">xanh biếc</text>

    <!-- Grass Basket -->
    <rect x="130" y="390" width="140" height="60" rx="10" fill="#D97706"/>
    <text x="200" y="425" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
      GIỎ TỪ NGỮ
    </text>
  </g>

  <!-- Right: Game Controls and Task -->
  <g transform="translate(460, 40)">
    <!-- Header Task Card -->
    <rect width="300" height="110" rx="16" fill="#EEF2FF" stroke="#6366F1" stroke-width="2"/>
    <text x="20" y="38" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#312E81">
      🍎 TRÒ CHƠI HỌC TẬP:
    </text>
    <text x="20" y="65" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#4338CA">
      "Hái táo ghép từ ngữ"
    </text>
    <text x="20" y="92" font-family="Arial, sans-serif" font-size="13" fill="#3730A3">
      Nhiệm vụ: Tìm từ ngữ chỉ màu sắc dòng sông
    </text>

    <!-- Choice 1: Quả táo đỏ rực -->
    <g transform="translate(0, 130)">
      <rect width="300" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#FEE2E2"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#DC2626" text-anchor="middle">1</text>
      <text x="65" y="37" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1E293B">Quả táo "đỏ rực"</text>
    </g>

    <!-- Choice 2: Quả táo xanh biếc (MỤC TIÊU) -->
    <g transform="translate(0, 210)">
      <rect width="300" height="75" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="3"/>
      <circle cx="35" cy="37" r="16" fill="#16A34A"/>
      <text x="35" y="43" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text>
      <text x="65" y="35" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#15803D">Quả táo "xanh biếc" ✓</text>
      <text x="65" y="58" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#166534">(CHÍNH XÁC: Dòng sông xanh biếc)</text>
    </g>

    <!-- Choice 3: Quả táo vàng ươm -->
    <g transform="translate(0, 300)">
      <rect width="300" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#FEF3C7"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#D97706" text-anchor="middle">3</text>
      <text x="65" y="37" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1E293B">Quả táo "vàng ươm"</text>
    </g>

    <!-- Online Game Link Banner -->
    <rect y="385" width="300" height="85" rx="14" fill="#FAF5FF" stroke="#A855F7" stroke-width="2"/>
    <text x="150" y="415" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#7E22CE" text-anchor="middle">
      🎮 MỞ TRÒ CHƠI TRỰC TUYẾN
    </text>
    <rect x="30" y="428" width="240" height="32" rx="8" fill="#9333EA"/>
    <text x="150" y="449" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
      Vào trò chơi Quizizz / Wordwall
    </text>
  </g>
</svg>`;
}

/** Slide 7: Củng cố & Vận dụng Tiếng Việt 2 - Bức tranh hoàn thành */
export function getVietnamese2FarewellSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="v2fBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEFCE8"/>
      <stop offset="100%" stop-color="#FDF2F8"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#v2fBg)"/>

  <!-- Rainbow Arc Across Top -->
  <path d="M 60,180 A 340,340 0 0,1 740,180" fill="none" stroke="#EF4444" stroke-width="12" opacity="0.8"/>
  <path d="M 72,180 A 328,328 0 0,1 728,180" fill="none" stroke="#F97316" stroke-width="12" opacity="0.8"/>
  <path d="M 84,180 A 316,316 0 0,1 716,180" fill="none" stroke="#FACC15" stroke-width="12" opacity="0.8"/>
  <path d="M 96,180 A 304,304 0 0,1 704,180" fill="none" stroke="#22C55E" stroke-width="12" opacity="0.8"/>
  <path d="M 108,180 A 292,292 0 0,1 692,180" fill="none" stroke="#3B82F6" stroke-width="12" opacity="0.8"/>

  <!-- Center Card: Bé và bạn Thỏ cùng khoe bức tranh hoàn thành -->
  <g transform="translate(180, 100)">
    <rect width="440" height="280" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="4"/>
    <text x="220" y="45" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#BE185D" text-anchor="middle">
      🎉 CHÚC MỪNG HỌA SĨ NHÍ LỚP 2!
    </text>

    <!-- Mini Completed Painting -->
    <rect x="120" y="70" width="200" height="130" rx="10" fill="#BAE6FD" stroke="#93C5FD" stroke-width="2"/>
    <circle cx="280" cy="100" r="18" fill="#F59E0B"/>
    <polygon points="135,160 190,120 245,160" fill="#DC2626"/>
    <rect x="150" y="160" width="80" height="40" fill="#FEF08A"/>
    <rect x="120" y="170" width="200" height="30" fill="#22C55E"/>

    <text x="220" y="235" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#15803D" text-anchor="middle">
      Em đã đọc đúng, hiểu hay và biết vẽ tranh đẹp!
    </text>
  </g>

  <!-- Real-life Homework Dặn dò card -->
  <rect x="100" y="410" width="600" height="95" rx="18" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="2"/>
  <text x="400" y="445" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#5B21B6" text-anchor="middle">
    🏡 DẶN DÒ VẬN DỤNG VỀ NHÀ:
  </text>
  <text x="400" y="475" font-family="Arial, sans-serif" font-size="15" fill="#3B0764" text-anchor="middle">
    Em hãy vẽ một bức tranh về cảnh vật em yêu thích nhất và nói với người thân về các màu sắc trong tranh nhé!
  </text>
</svg>`;
}

// ============================================================================
// BỘ TRANH MINH HỌA GIÁO DỤC CHUẨN SƯ PHẠM: KHOA HỌC LỚP 4
// Bài: "Nước có những tính chất gì? Vai trò của nước trong đời sống"
// ============================================================================

/** Slide 1: Trang bìa Khoa học 4 - Phòng thí nghiệm khoa học và giọt nước 3D pha lê */
export function getScience4CoverSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="scBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0FDFA"/>
      <stop offset="50%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <radialGradient id="waterDrop3D" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="25%" stop-color="#7DD3FC"/>
      <stop offset="70%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </radialGradient>
  </defs>

  <rect width="800" height="550" rx="28" fill="url(#scBg)"/>

  <!-- Science Lab Board Frame -->
  <rect x="40" y="40" width="720" height="470" rx="22" fill="#FFFFFF" fill-opacity="0.9" stroke="#38BDF8" stroke-width="3"/>

  <!-- Cute 3D Crystal Water Drop Mascot (Giọt nước 3D pha lê lấp lánh nụ cười) -->
  <g transform="translate(110, 130)">
    <!-- Main Drop Body -->
    <path d="M 120,20 C 120,20 220,170 220,240 C 220,300 175,340 120,340 C 65,340 20,300 20,240 C 20,170 120,20 120,20 Z" fill="url(#waterDrop3D)"/>
    <!-- Highlight shine -->
    <ellipse cx="85" cy="220" rx="20" ry="40" fill="#FFFFFF" opacity="0.6" transform="rotate(-20 85 220)"/>
    <circle cx="160" cy="180" r="10" fill="#FFFFFF" opacity="0.7"/>

    <!-- Happy Eyes -->
    <ellipse cx="95" cy="235" rx="8" ry="12" fill="#0C4A6E"/>
    <circle cx="92" cy="230" r="4" fill="#FFFFFF"/>
    <ellipse cx="145" cy="235" rx="8" ry="12" fill="#0C4A6E"/>
    <circle cx="142" cy="230" r="4" fill="#FFFFFF"/>

    <!-- Cheerful Smile -->
    <path d="M105 260 Q120 280 135 260" stroke="#0C4A6E" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- Pink Cheeks -->
    <circle cx="80" cy="255" r="10" fill="#F472B6" opacity="0.7"/>
    <circle cx="160" cy="255" r="10" fill="#F472B6" opacity="0.7"/>

    <!-- Little hand holding test tube -->
    <rect x="180" y="240" width="16" height="55" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="3"/>
    <rect x="182" y="265" width="12" height="26" fill="#38BDF8"/>
  </g>

  <!-- Lab Apparatus on Right (Dụng cụ thí nghiệm khoa học tiểu học) -->
  <g transform="translate(420, 120)">
    <!-- Flask (Bình tam giác chứa nước) -->
    <polygon points="120,80 100,240 240,240 220,80" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/>
    <rect x="145" y="50" width="50" height="35" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/>
    <!-- Liquid inside Flask -->
    <polygon points="108,180 102,236 238,236 232,180" fill="#38BDF8" opacity="0.7"/>
    <!-- Measurement ticks -->
    <line x1="170" y1="130" x2="190" y2="130" stroke="#0284C7" stroke-width="2"/>
    <line x1="170" y1="160" x2="195" y2="160" stroke="#0284C7" stroke-width="2"/>
    <line x1="170" y1="190" x2="190" y2="190" stroke="#0284C7" stroke-width="2"/>

    <!-- Beaker (Cốc đong có mỏ) -->
    <rect x="250" y="140" width="80" height="100" rx="6" fill="#F0FDFA" stroke="#0D9488" stroke-width="4"/>
    <rect x="253" y="180" width="74" height="57" fill="#5EEAD4" opacity="0.7"/>

    <text x="180" y="290" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0369A1" text-anchor="middle">
      Bộ thí nghiệm khám phá nước
    </text>
  </g>

  <!-- Topic Badge Banner -->
  <rect x="150" y="450" width="500" height="52" rx="26" fill="#0284C7"/>
  <text x="400" y="483" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    KHOA HỌC 4 • BÀI: TÍNH CHẤT & VAI TRÒ CỦA NƯỚC
  </text>
</svg>`;
}

/** Slide 2: Khởi động Khoa học 4 - Nước trong tự nhiên (Thác nước & Giọt sương) */
export function getScience4WarmupSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="scwBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ECFEFF"/>
      <stop offset="100%" stop-color="#CFFAFE"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#scwBg)"/>

  <!-- Top Title -->
  <rect x="180" y="30" width="440" height="46" rx="23" fill="#0891B2"/>
  <text x="400" y="60" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    🌊 KHỞI ĐỘNG: NƯỚC CÓ Ở ĐÂU QUANH TA?
  </text>

  <!-- Left Photo: Dòng thác nước trong vắt giữa rừng cây -->
  <g transform="translate(60, 100)">
    <rect width="320" height="260" rx="16" fill="#FFFFFF" stroke="#06B6D4" stroke-width="3"/>
    <rect x="12" y="12" width="296" height="190" rx="10" fill="#A5F3FC"/>
    <!-- Waterfall rocks & streaming water -->
    <rect x="12" y="12" width="90" height="190" fill="#475569"/>
    <rect x="218" y="12" width="90" height="190" fill="#475569"/>
    <!-- Cascading Water -->
    <rect x="100" y="12" width="120" height="190" fill="#E0F2FE"/>
    <line x1="120" y1="12" x2="120" y2="202" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="10,6"/>
    <line x1="145" y1="12" x2="145" y2="202" stroke="#0284C7" stroke-width="3" stroke-dasharray="12,8"/>
    <line x1="175" y1="12" x2="175" y2="202" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="10,6"/>
    <line x1="195" y1="12" x2="195" y2="202" stroke="#0284C7" stroke-width="3" stroke-dasharray="14,6"/>
    <text x="160" y="235" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0E7490" text-anchor="middle">
      1. Nước ở sông, suối, thác ghềnh
    </text>
  </g>

  <!-- Right Photo: Giọt sương mai đọng trên lá sen -->
  <g transform="translate(420, 100)">
    <rect width="320" height="260" rx="16" fill="#FFFFFF" stroke="#10B981" stroke-width="3"/>
    <rect x="12" y="12" width="296" height="190" rx="10" fill="#DCFCE7"/>
    <!-- Giant Green Lotus Leaf (Lá sen xanh mướt) -->
    <ellipse cx="160" cy="115" rx="120" ry="75" fill="#22C55E"/>
    <ellipse cx="160" cy="115" rx="80" ry="45" fill="#16A34A"/>
    <!-- Crystal Dew Drops on Leaf -->
    <circle cx="130" cy="100" r="14" fill="#FFFFFF" fill-opacity="0.8" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="180" cy="120" r="18" fill="#FFFFFF" fill-opacity="0.8" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="210" cy="90" r="10" fill="#FFFFFF" fill-opacity="0.8" stroke="#38BDF8" stroke-width="2"/>
    <text x="160" y="235" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#047857" text-anchor="middle">
      2. Nước ở giọt sương mai trên lá
    </text>
  </g>

  <!-- Guided Observation Question -->
  <rect x="60" y="390" width="680" height="105" rx="16" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
  <text x="400" y="425" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#0369A1" text-anchor="middle">
    🔍 Quan sát và trả lời:
  </text>
  <text x="400" y="455" font-family="Arial, sans-serif" font-size="16" fill="#1E293B" text-anchor="middle">
    Em hãy quan sát một cốc nước lọc trên bàn: Nước có màu gì? Có mùi và có vị gì không?
  </text>
  <text x="400" y="480" font-family="Arial, sans-serif" font-size="14" font-style="italic" fill="#64748B" text-anchor="middle">
    (Hãy cùng làm thí nghiệm so sánh để tìm ra tính chất của nước nhé!)
  </text>
</svg>`;
}

/** Slide 3: Khám phá Khoa học 4 - Thí nghiệm 1: Tính chất cảm quan của nước */
export function getScience4Experiment1Svg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="scExBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#F1F5F9"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#scExBg)"/>

  <!-- Top Title -->
  <rect x="120" y="25" width="560" height="46" rx="23" fill="#0369A1"/>
  <text x="400" y="55" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    🔬 THÍ NGHIỆM 1: TÍNH CHẤT CẢM QUAN CỦA NƯỚC
  </text>

  <!-- 3 Comparison Glasses (Bộ 3 cốc đối chứng khoa học chuẩn mực) -->
  <!-- Glass 1: Nước tinh khiết -->
  <g transform="translate(60, 95)">
    <rect width="210" height="290" rx="16" fill="#FFFFFF" stroke="#0284C7" stroke-width="4"/>
    <!-- Glass Body -->
    <rect x="40" y="40" width="130" height="150" rx="10" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/>
    <!-- Inside clear water -->
    <rect x="45" y="80" width="120" height="105" rx="6" fill="#BAE6FD" opacity="0.6"/>
    <!-- Transparent reflection -->
    <line x1="60" y1="90" x2="60" y2="175" stroke="#FFFFFF" stroke-width="3"/>

    <text x="105" y="220" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#0369A1" text-anchor="middle">
      Cốc 1: NƯỚC LỌC
    </text>
    <rect x="15" y="235" width="180" height="42" rx="8" fill="#E0F2FE"/>
    <text x="105" y="253" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0369A1" text-anchor="middle">
      • Trong suốt, không màu
    </text>
    <text x="105" y="270" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0369A1" text-anchor="middle">
      • Không mùi, không vị
    </text>
  </g>

  <!-- Glass 2: Sữa tươi -->
  <g transform="translate(295, 95)">
    <rect width="210" height="290" rx="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
    <!-- Glass Body -->
    <rect x="40" y="40" width="130" height="150" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3"/>
    <!-- Milk (White opaque) -->
    <rect x="45" y="80" width="120" height="105" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>

    <text x="105" y="220" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#475569" text-anchor="middle">
      Cốc 2: SỮA TƯƠI
    </text>
    <rect x="15" y="235" width="180" height="42" rx="8" fill="#F1F5F9"/>
    <text x="105" y="253" font-family="Arial, sans-serif" font-size="13" fill="#334155" text-anchor="middle">
      • Có màu trắng đục
    </text>
    <text x="105" y="270" font-family="Arial, sans-serif" font-size="13" fill="#334155" text-anchor="middle">
      • Có mùi thơm và vị ngậy
    </text>
  </g>

  <!-- Glass 3: Nước cam -->
  <g transform="translate(530, 95)">
    <rect width="210" height="290" rx="16" fill="#FFFFFF" stroke="#F97316" stroke-width="3"/>
    <!-- Glass Body -->
    <rect x="40" y="40" width="130" height="150" rx="10" fill="#FFF7ED" stroke="#FDBA74" stroke-width="3"/>
    <!-- Orange Juice -->
    <rect x="45" y="80" width="120" height="105" rx="6" fill="#FB923C"/>

    <text x="105" y="220" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#C2410C" text-anchor="middle">
      Cốc 3: NƯỚC CAM
    </text>
    <rect x="15" y="235" width="180" height="42" rx="8" fill="#FFEDD5"/>
    <text x="105" y="253" font-family="Arial, sans-serif" font-size="13" fill="#9A3412" text-anchor="middle">
      • Có màu cam
    </text>
    <text x="105" y="270" font-family="Arial, sans-serif" font-size="13" fill="#9A3412" text-anchor="middle">
      • Có mùi thơm, vị chua ngọt
    </text>
  </g>

  <!-- Scientific Conclusion Box -->
  <rect x="60" y="410" width="680" height="100" rx="16" fill="#DCFCE7" stroke="#16A34A" stroke-width="3"/>
  <text x="400" y="445" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#15803D" text-anchor="middle">
    ⭐ KẾT LUẬN KHOA HỌC:
  </text>
  <text x="400" y="480" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#166534" text-anchor="middle">
    Nước là chất lỏng trong suốt, không màu, không mùi, không vị.
  </text>
</svg>`;
}

/** Slide 4: Khám phá Khoa học 4 - Thí nghiệm 2: Nước chảy và tính hòa tan */
export function getScience4Experiment2Svg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <rect width="800" height="550" rx="28" fill="#F0FDF4"/>

  <!-- Top Title -->
  <rect x="100" y="25" width="600" height="46" rx="23" fill="#059669"/>
  <text x="400" y="55" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    💧 THÍ NGHIỆM 2: QUY LUẬT NƯỚC CHẢY & TÍNH HÒA TAN
  </text>

  <!-- Experiment Left: Inclined Tray (Khay nghiêng: Nước chảy từ cao xuống thấp) -->
  <g transform="translate(60, 95)">
    <rect width="320" height="290" rx="16" fill="#FFFFFF" stroke="#059669" stroke-width="3"/>
    <text x="160" y="40" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#065F46" text-anchor="middle">
      A. Nước chảy như thế nào?
    </text>

    <!-- Inclined Board Diagram (Mặt phẳng nghiêng) -->
    <polygon points="50,190 270,120 270,140 50,210" fill="#CBD5E1"/>
    <!-- Water pouring down -->
    <path d="M260,110 Q220,130 180,150 Q120,180 60,200" stroke="#0284C7" stroke-width="12" fill="none" stroke-linecap="round"/>
    <line x1="260" y1="110" x2="60" y2="200" stroke="#E0F2FE" stroke-width="4" stroke-dasharray="8,6"/>

    <!-- Catch Basin below -->
    <ellipse cx="60" cy="225" rx="35" ry="14" fill="#38BDF8"/>

    <rect x="20" y="240" width="280" height="38" rx="8" fill="#ECFDF5"/>
    <text x="160" y="265" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#047857" text-anchor="middle">
      Nước chảy từ trên cao xuống thấp
    </text>
  </g>

  <!-- Experiment Right: Soluble vs Insoluble (Tính hòa tan: Đường/Muối vs Cát) -->
  <g transform="translate(420, 95)">
    <rect width="320" height="290" rx="16" fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/>
    <text x="160" y="40" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#1E40AF" text-anchor="middle">
      B. Nước hòa tan chất nào?
    </text>

    <!-- Cup 1: Sugar dissolves -->
    <g transform="translate(30, 60)">
      <rect width="115" height="130" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
      <rect x="5" y="45" width="105" height="80" rx="4" fill="#BFDBFE" opacity="0.6"/>
      <!-- Spoon stirring -->
      <line x1="57" y1="20" x2="57" y2="80" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <text x="57" y="150" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8" text-anchor="middle">
        Đường / Muối
      </text>
      <text x="57" y="170" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#16A34A" text-anchor="middle">
        HÒA TAN ✓
      </text>
    </g>

    <!-- Cup 2: Sand does not dissolve -->
    <g transform="translate(175, 60)">
      <rect width="115" height="130" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <rect x="5" y="45" width="105" height="80" rx="4" fill="#FEF08A" opacity="0.6"/>
      <!-- Sand settling at bottom -->
      <ellipse cx="57" cy="115" rx="35" ry="8" fill="#D97706"/>
      <text x="57" y="150" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#92400E" text-anchor="middle">
        Cát mịn
      </text>
      <text x="57" y="170" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#DC2626" text-anchor="middle">
        KHÔNG TAN ✗
      </text>
    </g>

    <rect x="20" y="240" width="280" height="38" rx="8" fill="#EFF6FF"/>
    <text x="160" y="265" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1E40AF" text-anchor="middle">
      Nước hòa tan một số chất
    </text>
  </g>

  <!-- Summary Card -->
  <rect x="60" y="410" width="680" height="100" rx="16" fill="#EFF6FF" stroke="#3B82F6" stroke-width="3"/>
  <text x="400" y="445" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#1E40AF" text-anchor="middle">
    ⭐ GHI NHỚ KHOA HỌC:
  </text>
  <text x="400" y="480" font-family="Arial, sans-serif" font-size="15" fill="#1E293B" text-anchor="middle">
    Nước không có hình dạng nhất định, chảy từ cao xuống thấp, lan ra mọi phía và hòa tan được nhiều chất.
  </text>
</svg>`;
}

/** Slide 5: Quan sát tranh Khoa học 4 - Sơ đồ Vòng tuần hoàn của nước */
export function getScience4WaterCycleSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="scWcBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="60%" stop-color="#BAE6FD"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#scWcBg)"/>

  <!-- Top Title -->
  <rect x="140" y="25" width="520" height="46" rx="23" fill="#0284C7"/>
  <text x="400" y="55" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    🔄 SƠ ĐỒ VÒNG TUẦN HOÀN CỦA NƯỚC TRONG TỰ NHIÊN
  </text>

  <!-- Central Water Cycle Diagram (Sơ đồ khoa học 4 bước chuẩn SGK) -->
  <g transform="translate(50, 90)">
    <!-- Sun (Mặt trời tỏa nhiệt) -->
    <circle cx="100" cy="80" r="42" fill="#F59E0B"/>
    <circle cx="100" cy="80" r="32" fill="#FDE047"/>

    <!-- Step 1: Evaporation Arrows (Bốc hơi) -->
    <path d="M160,280 Q190,200 230,130" stroke="#EF4444" stroke-width="4" stroke-dasharray="8,6" fill="none"/>
    <polygon points="230,130 220,142 235,142" fill="#EF4444"/>
    <rect x="140" y="190" width="110" height="32" rx="6" fill="#FEE2E2"/>
    <text x="195" y="211" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B91C1C" text-anchor="middle">
      1. Bốc hơi
    </text>

    <!-- Step 2: Clouds Condensation (Ngưng tụ thành mây) -->
    <g transform="translate(300, 40)">
      <path d="M 40,70 Q 70,30 110,60 Q 150,20 180,60 Q 220,60 210,95 Q 180,120 40,110 Z" fill="#FFFFFF"/>
      <rect x="60" y="120" width="120" height="32" rx="6" fill="#EFF6FF"/>
      <text x="120" y="141" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8" text-anchor="middle">
        2. Ngưng tụ
      </text>
    </g>

    <!-- Step 3: Precipitation / Rain (Mưa rơi) -->
    <g transform="translate(500, 110)">
      <!-- Dark rain cloud -->
      <path d="M 20,40 Q 50,15 80,40 Q 110,15 140,40 Q 165,55 150,80 Q 120,95 20,80 Z" fill="#94A3B8"/>
      <!-- Rain drops -->
      <line x1="45" y1="100" x2="35" y2="135" stroke="#38BDF8" stroke-width="3" stroke-dasharray="6,4"/>
      <line x1="75" y1="100" x2="65" y2="135" stroke="#38BDF8" stroke-width="3" stroke-dasharray="6,4"/>
      <line x1="105" y1="100" x2="95" y2="135" stroke="#38BDF8" stroke-width="3" stroke-dasharray="6,4"/>
      <line x1="135" y1="100" x2="125" y2="135" stroke="#38BDF8" stroke-width="3" stroke-dasharray="6,4"/>
      <rect x="35" y="150" width="110" height="32" rx="6" fill="#E0F2FE"/>
      <text x="90" y="171" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0369A1" text-anchor="middle">
        3. Mưa rơi
      </text>
    </g>

    <!-- Mountains and River Flowing to Ocean (Núi & Dòng sông chảy ra biển) -->
    <polygon points="400,320 540,180 680,320" fill="#15803D"/>
    <polygon points="520,320 620,220 700,320" fill="#166534"/>

    <!-- Blue Ocean / River -->
    <rect x="20" y="320" width="660" height="90" rx="14" fill="#0284C7"/>
    <path d="M 20,335 Q 185,310 350,335 Q 515,360 680,335" stroke="#BAE6FD" stroke-width="4" fill="none"/>

    <!-- Step 4: Collection & Infiltration -->
    <rect x="280" y="355" width="160" height="34" rx="8" fill="#FFFFFF"/>
    <text x="360" y="378" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#075985" text-anchor="middle">
      4. Chảy về sông & biển
    </text>
  </g>

  <!-- Key Observation Prompt at bottom -->
  <rect x="80" y="480" width="640" height="42" rx="10" fill="#FFFFFF" stroke="#0369A1" stroke-width="2"/>
  <text x="400" y="507" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0369A1" text-anchor="middle">
    💡 Nước chuyển đổi liên tục giữa 3 thể: Thể lỏng (nước), Thể khí (hơi nước), Thể rắn (băng/tuyết).
  </text>
</svg>`;
}

/** Slide 6: Câu hỏi trắc nghiệm Khoa học 4 */
export function getScience4QuizSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <rect width="800" height="550" rx="28" fill="#F0F9FF"/>

  <!-- Left: Scientific Experiment Card (Tranh thí nghiệm thực tế) -->
  <g transform="translate(50, 45)">
    <rect width="320" height="460" rx="18" fill="#FFFFFF" stroke="#38BDF8" stroke-width="3"/>
    <rect x="15" y="15" width="290" height="320" rx="12" fill="#E0F2FE"/>

    <!-- Glass beaker with spoon stirring sand at bottom -->
    <rect x="80" y="80" width="130" height="170" rx="10" fill="#FFFFFF" stroke="#0284C7" stroke-width="4"/>
    <rect x="85" y="130" width="120" height="115" rx="6" fill="#BAE6FD" opacity="0.6"/>
    <!-- Sand particles settled at bottom -->
    <ellipse cx="145" cy="235" rx="45" ry="10" fill="#D97706"/>
    <!-- Spoon stirring -->
    <line x1="145" y1="50" x2="145" y2="180" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>

    <text x="145" y="280" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0C4A6E" text-anchor="middle">
      Thí nghiệm: Khuấy cát trong nước
    </text>
    <text x="145" y="305" font-family="Arial, sans-serif" font-size="13" fill="#0369A1" text-anchor="middle">
      Hạt cát lắng xuống đáy cốc
    </text>

    <!-- Lab Note -->
    <rect x="25" y="355" width="270" height="85" rx="12" fill="#FEF3C7"/>
    <text x="160" y="388" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#92400E" text-anchor="middle">
      Quan sát hiện tượng:
    </text>
    <text x="160" y="415" font-family="Arial, sans-serif" font-size="14" fill="#78350F" text-anchor="middle">
      Cát không bị biến mất như đường
    </text>
  </g>

  <!-- Right: Question & Choice Cards (A, B, C) -->
  <g transform="translate(400, 45)">
    <!-- Question Card -->
    <rect width="350" height="120" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
    <text x="25" y="40" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#78350F">
      ❓ CÂU HỎI KHOA HỌC:
    </text>
    <text x="25" y="75" font-family="Arial, sans-serif" font-size="16" fill="#1E293B">
      Chất nào sau đây
    </text>
    <text x="25" y="100" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#B45309">
      KHÔNG TAN trong nước?
    </text>

    <!-- Option A: Đường ăn -->
    <g transform="translate(0, 140)">
      <rect width="350" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#F1F5F9"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#475569" text-anchor="middle">A</text>
      <text x="65" y="38" font-family="Arial, sans-serif" font-size="16" fill="#334155">Đường ăn (tan hoàn toàn)</text>
    </g>

    <!-- Option B: Cát mịn (Correct) -->
    <g transform="translate(0, 220)">
      <rect width="350" height="75" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="3"/>
      <circle cx="35" cy="37" r="16" fill="#16A34A"/>
      <text x="35" y="43" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">B</text>
      <text x="65" y="35" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#15803D">Cát mịn (không tan) ✓</text>
      <text x="65" y="58" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#166534">(ĐÁP ÁN ĐÚNG)</text>
    </g>

    <!-- Option C: Muối ăn -->
    <g transform="translate(0, 310)">
      <rect width="350" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#F1F5F9"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#475569" text-anchor="middle">C</text>
      <text x="65" y="38" font-family="Arial, sans-serif" font-size="16" fill="#334155">Muối ăn (tan hoàn toàn)</text>
    </g>

    <!-- Feedback card -->
    <rect y="395" width="350" height="50" rx="12" fill="#EFF6FF"/>
    <text x="175" y="426" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8" text-anchor="middle">
      💡 Cát, dầu ăn, sỏi đá là những chất không tan trong nước.
    </text>
  </g>
</svg>`;
}

/** Slide 7: Trò chơi học tập Khoa học 4 - Bảo vệ nguồn nước sạch */
export function getScience4GameSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="800" height="550">
  <defs>
    <linearGradient id="scgBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ECFDF5"/>
      <stop offset="100%" stop-color="#D1FAE5"/>
    </linearGradient>
  </defs>
  <rect width="800" height="550" rx="28" fill="url(#scgBg)"/>

  <!-- Left: Clean Blue River Scene (Dòng sông xanh sạch, các biển báo bảo vệ) -->
  <g transform="translate(40, 40)">
    <rect width="400" height="470" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="3"/>
    <!-- River & Green banks -->
    <rect x="20" y="20" width="360" height="320" rx="14" fill="#6EE7B7"/>
    <!-- Meandering Blue River -->
    <path d="M 20,180 Q 120,80 200,160 Q 280,240 380,180 L 380,340 L 20,340 Z" fill="#38BDF8"/>

    <!-- Signpost on riverbank -->
    <rect x="80" y="90" width="12" height="60" fill="#78350F"/>
    <rect x="50" y="70" width="75" height="35" rx="6" fill="#047857"/>
    <text x="87" y="92" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
      GIỮ SẠCH
    </text>

    <!-- Fish swimming happily -->
    <ellipse cx="250" cy="240" rx="16" ry="8" fill="#F59E0B"/>
    <polygon points="266,240 274,232 274,248" fill="#F59E0B"/>

    <!-- Bottom Message -->
    <rect x="40" y="370" width="320" height="75" rx="12" fill="#DCFCE7"/>
    <text x="200" y="402" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#15803D" text-anchor="middle">
      BẢO VỆ NGUỒN NƯỚC QUÊ HƯƠNG
    </text>
    <text x="200" y="428" font-family="Arial, sans-serif" font-size="13" fill="#166534" text-anchor="middle">
      Vì một hành tinh xanh - sạch - đẹp
    </text>
  </g>

  <!-- Right: Game Controls and Actions -->
  <g transform="translate(460, 40)">
    <!-- Header Task -->
    <rect width="300" height="110" rx="16" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
    <text x="20" y="38" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#1E40AF">
      🎮 TRÒ CHƠI HỌC TẬP:
    </text>
    <text x="20" y="65" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#2563EB">
      "Hiệp sĩ bảo vệ nguồn nước"
    </text>
    <text x="20" y="92" font-family="Arial, sans-serif" font-size="13" fill="#1E293B">
      Chọn hành động đúng để tiết kiệm nước:
    </text>

    <!-- Action 1: Khóa vòi nước khi đánh răng (Target) -->
    <g transform="translate(0, 130)">
      <rect width="300" height="75" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="3"/>
      <circle cx="35" cy="37" r="16" fill="#16A34A"/>
      <text x="35" y="43" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
      <text x="65" y="35" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#15803D">Khóa vòi khi đánh răng ✓</text>
      <text x="65" y="58" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#166534">(HÀNH ĐỘNG ĐÚNG)</text>
    </g>

    <!-- Action 2: Để nước chảy tràn lan -->
    <g transform="translate(0, 220)">
      <rect width="300" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#FEE2E2"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#DC2626" text-anchor="middle">2</text>
      <text x="65" y="37" font-family="Arial, sans-serif" font-size="15" fill="#334155">Để nước chảy tràn bồn</text>
    </g>

    <!-- Action 3: Vứt rác xuống ao hồ -->
    <g transform="translate(0, 300)">
      <rect width="300" height="65" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="35" cy="32" r="16" fill="#FEE2E2"/>
      <text x="35" y="38" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#DC2626" text-anchor="middle">3</text>
      <text x="65" y="37" font-family="Arial, sans-serif" font-size="15" fill="#334155">Vứt chai nhựa xuống sông</text>
    </g>

    <!-- Online Game Link Banner -->
    <rect y="385" width="300" height="85" rx="14" fill="#F0FDF4" stroke="#16A34A" stroke-width="2"/>
    <text x="150" y="415" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#15803D" text-anchor="middle">
      🎮 MỞ TRÒ CHƠI TRỰC TUYẾN
    </text>
    <rect x="30" y="428" width="240" height="32" rx="8" fill="#16A34A"/>
    <text x="150" y="449" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
      Vào trò chơi Quizizz / Wordwall
    </text>
  </g>
</svg>`;
}

// ============================================================================
// ROUTER MINH HỌA GIÁO DỤC TỰ ĐỘNG THEO MÔN HỌC VÀ KHỐI LỚP (1-5)
// ============================================================================

export function resolvePedagogicalSvg(
  slideNumber: number,
  subject: string = 'Toán',
  grade: number = 1
): string {
  // 1. Tiếng Việt Lớp 2
  if (subject.toLowerCase().includes('tiếng việt') && grade === 2) {
    switch (slideNumber) {
      case 1:
        return getVietnamese2CoverSvg();
      case 2:
        return getVietnamese2WarmupSvg();
      case 3:
        return getVietnamese2ReadingPoemSvg();
      case 4:
        return getVietnamese2VocabularySvg();
      case 5:
        return getVietnamese2QuizSvg();
      case 6:
        return getVietnamese2GameSvg();
      case 7:
      default:
        return getVietnamese2FarewellSvg();
    }
  }

  // 2. Khoa học Lớp 4
  if (
    (subject.toLowerCase().includes('khoa học') || subject.toLowerCase().includes('tự nhiên')) &&
    (grade === 4 || grade === 5)
  ) {
    switch (slideNumber) {
      case 1:
        return getScience4CoverSvg();
      case 2:
        return getScience4WarmupSvg();
      case 3:
        return getScience4Experiment1Svg();
      case 4:
        return getScience4Experiment2Svg();
      case 5:
        return getScience4WaterCycleSvg();
      case 6:
        return getScience4QuizSvg();
      case 7:
      default:
        return getScience4GameSvg();
    }
  }

  // 3. Toán Lớp 1 (Mặc định)
  switch (slideNumber) {
    case 1:
      return getSlide1ClassroomSvg();
    case 2:
      return getSlide2CircleSquareSvg();
    case 3:
      return getSlide3TriangleRectangleSvg();
    case 4:
      return getSlide4TrafficSignSvg();
    case 5:
      return getSlide5GeometricHouseSvg();
    case 6:
      return getSlide6FishingLakeSvg();
    case 7:
    default:
      return getSlide7RainbowGardenSvg();
  }
}
