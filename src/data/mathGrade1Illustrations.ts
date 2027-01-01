/**
 * HIGH-FIDELITY 3D VECTOR SVG ILLUSTRATIONS FOR GRADE 1 MATH:
 * "Làm quen với hình vuông, hình tròn, hình tam giác, hình chữ nhật"
 * 
 * Strict Pedagogical Standards:
 * 1. Visual knowledge first: Real geometric shapes and corresponding real-world objects.
 * 2. 3D Cute animals (Bee, Bear, Rabbit, Cat) serve as friendly guides/assistants, NEVER replacing the educational content.
 * 3. NO baked text or random watermarks inside generated SVG; all texts and options are separate editable PPTX objects.
 * 4. Beautiful soft 3D lighting, rounded corners, vivid contrasting colors, clean vector geometry.
 */

// ============================================================================
// SLIDE 1: 3D CLASSROOM SCENE WITH BLACKBOARD SHAPES & CUTE BEE HOLDING PENCIL
// ============================================================================
export function getSlide1ClassroomSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 480" width="700" height="480">
  <defs>
    <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="boardFrame" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#78350F"/>
    </linearGradient>
    <linearGradient id="boardSurface" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#065F46"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#0F172A" flood-opacity="0.25"/>
    </filter>
    <radialGradient id="sunRay" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#FEF08A" stop-opacity="0"/>
    </radialGradient>
    <!-- Bee Gradients -->
    <radialGradient id="beeBody" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="60%" stop-color="#EAB308"/>
      <stop offset="100%" stop-color="#CA8A04"/>
    </radialGradient>
    <radialGradient id="wingGrad" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="80%" stop-color="#93C5FD" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#60A5FA" stop-opacity="0.4"/>
    </radialGradient>
    <linearGradient id="pencilGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#EF4444"/>
      <stop offset="50%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
  </defs>

  <!-- Background Classroom Wall & Floor -->
  <rect x="0" y="0" width="700" height="340" fill="url(#wallGrad)"/>
  <rect x="0" y="340" width="700" height="140" fill="url(#floorGrad)"/>
  <line x1="0" y1="340" x2="700" y2="340" stroke="#D97706" stroke-width="4"/>

  <!-- Classroom Floor Planks -->
  <line x1="120" y1="340" x2="60" y2="480" stroke="#D97706" stroke-width="2" opacity="0.4"/>
  <line x1="280" y1="340" x2="240" y2="480" stroke="#D97706" stroke-width="2" opacity="0.4"/>
  <line x1="440" y1="340" x2="420" y2="480" stroke="#D97706" stroke-width="2" opacity="0.4"/>
  <line x1="600" y1="340" x2="620" y2="480" stroke="#D97706" stroke-width="2" opacity="0.4"/>

  <!-- Colorful Classroom Garland / Bunting -->
  <path d="M 20 20 Q 180 60 350 20 Q 520 60 680 20" fill="none" stroke="#64748B" stroke-width="2"/>
  <polygon points="50,28 75,65 100,29" fill="#EC4899"/>
  <polygon points="120,33 145,72 170,36" fill="#F59E0B"/>
  <polygon points="190,38 215,75 240,38" fill="#10B981"/>
  <polygon points="260,35 285,72 310,32" fill="#3B82F6"/>
  <polygon points="380,31 405,68 430,35" fill="#8B5CF6"/>
  <polygon points="460,37 485,75 510,38" fill="#EF4444"/>
  <polygon points="540,34 565,70 590,30" fill="#14B8A6"/>
  <polygon points="620,27 645,63 670,22" fill="#F97316"/>

  <!-- Big Green Classroom Chalkboard -->
  <g filter="url(#softGlow)">
    <rect x="50" y="60" width="450" height="250" rx="16" fill="url(#boardFrame)"/>
    <rect x="62" y="72" width="426" height="226" rx="10" fill="url(#boardSurface)"/>
  </g>

  <!-- 4 Vivid 3D Geometric Shapes on Blackboard -->
  <!-- 1. Red 3D Circle -->
  <g transform="translate(120, 140)">
    <circle cx="0" cy="0" r="38" fill="#EF4444" filter="url(#softGlow)"/>
    <circle cx="-10" cy="-12" r="14" fill="#FCA5A5" opacity="0.8"/>
    <ellipse cx="0" cy="46" rx="26" ry="6" fill="#000000" opacity="0.25"/>
  </g>

  <!-- 2. Blue 3D Square -->
  <g transform="translate(230, 140)">
    <rect x="-35" y="-35" width="70" height="70" rx="8" fill="#2563EB" filter="url(#softGlow)"/>
    <rect x="-31" y="-31" width="62" height="6" rx="3" fill="#93C5FD" opacity="0.8"/>
    <ellipse cx="0" cy="46" rx="28" ry="6" fill="#000000" opacity="0.25"/>
  </g>

  <!-- 3. Yellow 3D Triangle -->
  <g transform="translate(340, 140)">
    <polygon points="0,-40 38,32 -38,32" fill="#EAB308" filter="url(#softGlow)"/>
    <polygon points="0,-32 8,24 -28,24" fill="#FEF08A" opacity="0.6"/>
    <ellipse cx="0" cy="46" rx="28" ry="6" fill="#000000" opacity="0.25"/>
  </g>

  <!-- 4. Orange 3D Rectangle -->
  <g transform="translate(435, 140)">
    <rect x="-42" y="-26" width="84" height="52" rx="8" fill="#F97316" filter="url(#softGlow)"/>
    <rect x="-38" y="-22" width="76" height="5" rx="2.5" fill="#FED7AA" opacity="0.8"/>
    <ellipse cx="0" cy="46" rx="32" ry="6" fill="#000000" opacity="0.25"/>
  </g>

  <!-- Chalk Tray & Colorful Chalk Pieces -->
  <rect x="180" y="292" width="180" height="10" rx="4" fill="#D97706"/>
  <rect x="200" y="286" width="22" height="6" rx="2" fill="#FFFFFF"/>
  <rect x="230" y="286" width="22" height="6" rx="2" fill="#EF4444"/>
  <rect x="260" y="286" width="22" height="6" rx="2" fill="#3B82F6"/>
  <rect x="290" y="286" width="22" height="6" rx="2" fill="#EAB308"/>

  <!-- Teacher's Desk on the Left Floor -->
  <g transform="translate(60, 310)">
    <!-- Desk Tabletop 3D -->
    <polygon points="0,35 180,35 150,65 -30,65" fill="#B45309"/>
    <polygon points="-30,65 150,65 150,75 -30,75" fill="#78350F"/>
    <!-- Desk Legs -->
    <rect x="-25" y="75" width="14" height="65" fill="#92400E"/>
    <rect x="130" y="75" width="14" height="65" fill="#92400E"/>
    <!-- Stack of Colorful Books -->
    <rect x="10" y="30" width="60" height="12" rx="3" fill="#3B82F6"/>
    <rect x="8" y="20" width="62" height="12" rx="3" fill="#10B981"/>
    <rect x="12" y="10" width="56" height="12" rx="3" fill="#EC4899"/>
    <!-- Red Apple on Books -->
    <circle cx="40" cy="4" r="9" fill="#EF4444"/>
    <path d="M 40 -4 Q 45 -9 47 -10" stroke="#78350F" stroke-width="2" fill="none"/>
    <ellipse cx="45" cy="-7" rx="4" ry="2" fill="#22C55E"/>
    <!-- Pencil Pot with Set Square -->
    <rect x="90" y="15" width="30" height="35" rx="5" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
    <polygon points="98,15 115,-10 115,15" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5" opacity="0.9"/>
  </g>

  <!-- CUTE 3D YELLOW BEE WELCOMING STUDENTS (RIGHT SIDE) -->
  <g transform="translate(560, 260)" filter="url(#softGlow)">
    <!-- Wings with soft glow -->
    <ellipse cx="-45" cy="-80" rx="35" ry="55" fill="url(#wingGrad)" transform="rotate(-30 -45 -80)"/>
    <ellipse cx="45" cy="-80" rx="35" ry="55" fill="url(#wingGrad)" transform="rotate(30 45 -80)"/>

    <!-- Antennas with 3D orange bulbs -->
    <path d="M -20 -70 Q -45 -125 -35 -135" stroke="#78350F" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="-35" cy="-135" r="9" fill="#F59E0B"/>
    <path d="M 20 -70 Q 45 -125 35 -135" stroke="#78350F" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="35" cy="-135" r="9" fill="#F59E0B"/>

    <!-- Bee Chubby Body -->
    <ellipse cx="0" cy="0" rx="75" ry="70" fill="url(#beeBody)"/>
    <!-- 3D Curved Stripes -->
    <path d="M -60 -10 Q 0 15 60 -10 Q 64 8 58 18 Q 0 45 -58 18 Z" fill="#78350F" opacity="0.9"/>
    <path d="M -50 25 Q 0 48 50 25 Q 52 40 44 48 Q 0 70 -44 48 Z" fill="#78350F" opacity="0.9"/>

    <!-- Cheerful 3D Face -->
    <circle cx="-42" cy="12" r="14" fill="#FB7185" opacity="0.75"/>
    <circle cx="42" cy="12" r="14" fill="#FB7185" opacity="0.75"/>

    <!-- Big Sparkling Cute Eyes -->
    <ellipse cx="-24" cy="-12" rx="16" ry="18" fill="#111827"/>
    <circle cx="-19" cy="-18" r="6" fill="#FFFFFF"/>
    <circle cx="-28" cy="-8" r="2.5" fill="#FFFFFF"/>

    <ellipse cx="24" cy="-12" rx="16" ry="18" fill="#111827"/>
    <circle cx="29" cy="-18" r="6" fill="#FFFFFF"/>
    <circle cx="20" cy="-8" r="2.5" fill="#FFFFFF"/>

    <!-- Happy Smiling Mouth with Red Tongue -->
    <path d="M -16 16 Q 0 36 16 16" stroke="#78350F" stroke-width="4.5" stroke-linecap="round" fill="#DC2626"/>

    <!-- Bee Holding a Giant 3D Red Pencil -->
    <g transform="translate(-70, -20) rotate(-45)">
      <!-- Pencil Body -->
      <rect x="0" y="0" width="22" height="110" rx="4" fill="url(#pencilGrad)"/>
      <rect x="3" y="0" width="6" height="110" fill="#FECACA" opacity="0.6"/>
      <!-- Wooden Tip & Graphite -->
      <polygon points="0,0 22,0 11,-24" fill="#FDE68A"/>
      <polygon points="8,-18 14,-18 11,-24" fill="#1E293B"/>
      <!-- Eraser & Metal Collar -->
      <rect x="-1" y="96" width="24" height="10" fill="#94A3B8"/>
      <rect x="0" y="106" width="22" height="16" rx="4" fill="#F472B6"/>
    </g>

    <!-- Bee Little Hands gripping pencil -->
    <ellipse cx="-45" cy="15" rx="12" ry="10" fill="#F59E0B" transform="rotate(20 -45 15)"/>
    <ellipse cx="48" cy="20" rx="12" ry="10" fill="#F59E0B" transform="rotate(-20 48 20)"/>
  </g>
</svg>`;
}

// ============================================================================
// SLIDE 2: HÌNH TRÒN & HÌNH VUÔNG + ĐỒ VẬT THẬT (ĐỒNG HỒ, ĐĨA, KHUNG ẢNH, GẠCH)
// ============================================================================
export function getSlide2CircleSquareSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 480" width="700" height="480">
  <defs>
    <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="50%" stop-color="#DBEAFE"/>
      <stop offset="100%" stop-color="#E0E7FF"/>
    </linearGradient>
    <filter id="shadow2" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#1E293B" flood-opacity="0.2"/>
    </filter>
    <radialGradient id="sphereRed" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FCA5A5"/>
      <stop offset="35%" stop-color="#EF4444"/>
      <stop offset="85%" stop-color="#B91C1C"/>
      <stop offset="100%" stop-color="#7F1D1D"/>
    </radialGradient>
    <linearGradient id="squareBlue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="45%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <radialGradient id="bearFur" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="65%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#78350F"/>
    </radialGradient>
    <radialGradient id="bearMuzzle" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </radialGradient>
  </defs>

  <rect x="0" y="0" width="700" height="480" rx="24" fill="url(#bgGrad2)"/>

  <!-- LEFT SECTION: HÌNH TRÒN (CIRCLE) -->
  <g transform="translate(180, 220)">
    <rect x="-150" y="-180" width="300" height="380" rx="20" fill="#FFFFFF" filter="url(#shadow2)"/>
    <rect x="-150" y="-180" width="300" height="42" rx="20" fill="#FEE2E2"/>
    <rect x="-150" y="-150" width="300" height="12" fill="#FEE2E2"/>
    <text x="0" y="-153" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#991B1B">HÌNH TRÒN</text>

    <!-- 1. Pure 3D Circle -->
    <g transform="translate(-65, -70)">
      <circle cx="0" cy="0" r="46" fill="url(#sphereRed)" filter="url(#shadow2)"/>
      <ellipse cx="-15" cy="-18" rx="14" ry="9" fill="#FFFFFF" opacity="0.55"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#7F1D1D">Hình tròn 3D</text>
    </g>

    <!-- 2. Real Object 1: Wall Clock -->
    <g transform="translate(65, -70)" filter="url(#shadow2)">
      <circle cx="0" cy="0" r="46" fill="#F59E0B" stroke="#B45309" stroke-width="4"/>
      <circle cx="0" cy="0" r="38" fill="#FFFFFF"/>
      <circle cx="0" cy="-28" r="2.5" fill="#1E293B"/>
      <circle cx="28" cy="0" r="2.5" fill="#1E293B"/>
      <circle cx="0" cy="28" r="2.5" fill="#1E293B"/>
      <circle cx="-28" cy="0" r="2.5" fill="#1E293B"/>
      <line x1="0" y1="0" x2="-14" y2="-16" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="18" y2="-12" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3" fill="#B45309"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#78350F">Đồng hồ treo tường</text>
    </g>

    <!-- 3. Real Object 2: Round Ceramic Plate & Cookie -->
    <g transform="translate(0, 105)" filter="url(#shadow2)">
      <circle cx="0" cy="0" r="46" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/>
      <circle cx="0" cy="0" r="34" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4,4"/>
      <circle cx="0" cy="0" r="24" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
      <circle cx="-8" cy="-8" r="2.5" fill="#78350F"/>
      <circle cx="6" cy="-4" r="2" fill="#78350F"/>
      <circle cx="-4" cy="6" r="2.5" fill="#78350F"/>
      <circle cx="8" cy="7" r="2" fill="#78350F"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#0369A1">Chiếc đĩa tròn</text>
    </g>
  </g>

  <!-- RIGHT SECTION: HÌNH VUÔNG (SQUARE) -->
  <g transform="translate(480, 220)">
    <rect x="-150" y="-180" width="300" height="380" rx="20" fill="#FFFFFF" filter="url(#shadow2)"/>
    <rect x="-150" y="-180" width="300" height="42" rx="20" fill="#DBEAFE"/>
    <rect x="-150" y="-150" width="300" height="12" fill="#DBEAFE"/>
    <text x="0" y="-153" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#1E40AF">HÌNH VUÔNG</text>

    <!-- 1. Pure 3D Square -->
    <g transform="translate(-65, -70)">
      <rect x="-42" y="-42" width="84" height="84" rx="10" fill="url(#squareBlue)" filter="url(#shadow2)"/>
      <rect x="-38" y="-38" width="76" height="8" rx="4" fill="#BFDBFE" opacity="0.6"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#1E3A8A">Hình vuông 3D</text>
    </g>

    <!-- 2. Real Object 1: Square Photo Frame -->
    <g transform="translate(65, -70)" filter="url(#shadow2)">
      <rect x="-42" y="-42" width="84" height="84" rx="8" fill="#B45309" stroke="#78350F" stroke-width="3"/>
      <rect x="-32" y="-32" width="64" height="64" fill="#FEF3C7"/>
      <rect x="-26" y="-26" width="52" height="52" fill="#BAE6FD"/>
      <circle cx="-12" cy="-14" r="6" fill="#F59E0B"/>
      <polygon points="-26,26 -2,2 18,26" fill="#10B981"/>
      <polygon points="2,26 16,8 26,26" fill="#059669"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#78350F">Khung ảnh vuông</text>
    </g>

    <!-- 3. Real Object 2: Square Ceramic Tile -->
    <g transform="translate(0, 105)" filter="url(#shadow2)">
      <rect x="-42" y="-42" width="84" height="84" rx="6" fill="#ECFDF5" stroke="#059669" stroke-width="4"/>
      <circle cx="0" cy="0" r="16" fill="#10B981"/>
      <circle cx="0" cy="0" r="8" fill="#FDE047"/>
      <polygon points="-36,-36 -24,-36 -36,-24" fill="#047857"/>
      <polygon points="36,-36 24,-36 36,-24" fill="#047857"/>
      <polygon points="-36,36 -24,36 -36,24" fill="#047857"/>
      <polygon points="36,36 24,36 36,24" fill="#047857"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#065F46">Viên gạch hoa vuông</text>
    </g>
  </g>

  <!-- CUTE 3D BEAR GUIDE IN CORNER -->
  <g transform="translate(635, 410)" filter="url(#shadow2)">
    <circle cx="-25" cy="-60" r="16" fill="url(#bearFur)"/>
    <circle cx="-25" cy="-60" r="8" fill="#FDE68A"/>
    <circle cx="25" cy="-60" r="16" fill="url(#bearFur)"/>
    <circle cx="25" cy="-60" r="8" fill="#FDE68A"/>
    <ellipse cx="0" cy="-35" rx="42" ry="36" fill="url(#bearFur)"/>
    <ellipse cx="0" cy="-24" rx="20" ry="14" fill="url(#bearMuzzle)"/>
    <ellipse cx="0" cy="-28" rx="8" ry="5" fill="#1E293B"/>
    <path d="M 0 -23 L 0 -18 M -5 -18 Q 0 -14 5 -18" stroke="#1E293B" stroke-width="2" fill="none"/>
    <circle cx="-26" cy="-26" r="6" fill="#FB7185" opacity="0.7"/>
    <circle cx="26" cy="-26" r="6" fill="#FB7185" opacity="0.7"/>
    <circle cx="-15" cy="-40" r="5" fill="#1E293B"/>
    <circle cx="-13" cy="-42" r="2" fill="#FFFFFF"/>
    <circle cx="15" cy="-40" r="5" fill="#1E293B"/>
    <circle cx="17" cy="-42" r="2" fill="#FFFFFF"/>
    <g transform="translate(-32, -15) rotate(-35)">
      <rect x="-8" y="-4" width="22" height="12" rx="6" fill="#B45309"/>
    </g>
  </g>
</svg>`;
}

// ============================================================================
// SLIDE 3: HÌNH TAM GIÁC & HÌNH CHỮ NHẬT + ĐỒ VẬT THẬT
// ============================================================================
export function getSlide3TriangleRectangleSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 480" width="700" height="480">
  <defs>
    <linearGradient id="bgGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEFCE8"/>
      <stop offset="50%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <filter id="shadow3" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#1E293B" flood-opacity="0.2"/>
    </filter>
    <linearGradient id="triangleYellow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="50%" stop-color="#EAB308"/>
      <stop offset="100%" stop-color="#CA8A04"/>
    </linearGradient>
    <linearGradient id="rectOrange" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="50%" stop-color="#EA580C"/>
      <stop offset="100%" stop-color="#C2410C"/>
    </linearGradient>
    <radialGradient id="rabbitWhite" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="70%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </radialGradient>
  </defs>

  <rect x="0" y="0" width="700" height="480" rx="24" fill="url(#bgGrad3)"/>

  <!-- LEFT SECTION: HÌNH TAM GIÁC (TRIANGLE) -->
  <g transform="translate(180, 220)">
    <rect x="-150" y="-180" width="300" height="380" rx="20" fill="#FFFFFF" filter="url(#shadow3)"/>
    <rect x="-150" y="-180" width="300" height="42" rx="20" fill="#FEF08A"/>
    <rect x="-150" y="-150" width="300" height="12" fill="#FEF08A"/>
    <text x="0" y="-153" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#854D0E">HÌNH TAM GIÁC</text>

    <!-- 1. Pure 3D Triangle -->
    <g transform="translate(-65, -70)">
      <polygon points="0,-45 45,36 -45,36" fill="url(#triangleYellow)" filter="url(#shadow3)"/>
      <polygon points="0,-36 34,28 -34,28" fill="#FEF9C3" opacity="0.6"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#854D0E">Hình tam giác 3D</text>
    </g>

    <!-- 2. Real Object 1: House Roof -->
    <g transform="translate(65, -70)" filter="url(#shadow3)">
      <polygon points="0,-45 48,36 -48,36" fill="#DC2626" stroke="#991B1B" stroke-width="3"/>
      <line x1="-20" y1="-10" x2="20" y2="-10" stroke="#EF4444" stroke-width="2.5"/>
      <line x1="-32" y1="12" x2="32" y2="12" stroke="#EF4444" stroke-width="2.5"/>
      <rect x="18" y="-35" width="10" height="20" fill="#B45309"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#991B1B">Mái nhà ngói đỏ</text>
    </g>

    <!-- 3. Real Object 2: Traffic Sign -->
    <g transform="translate(0, 105)" filter="url(#shadow3)">
      <polygon points="0,-42 46,36 -46,36" fill="#FACC15" stroke="#DC2626" stroke-width="6"/>
      <rect x="-3" y="-18" width="6" height="26" rx="3" fill="#1E293B"/>
      <circle cx="0" cy="18" r="3.5" fill="#1E293B"/>
      <rect x="-4" y="36" width="8" height="15" fill="#64748B"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#B45309">Biển báo giao thông</text>
    </g>
  </g>

  <!-- RIGHT SECTION: HÌNH CHỮ NHẬT (RECTANGLE) -->
  <g transform="translate(480, 220)">
    <rect x="-150" y="-180" width="300" height="380" rx="20" fill="#FFFFFF" filter="url(#shadow3)"/>
    <rect x="-150" y="-180" width="300" height="42" rx="20" fill="#FFEDD5"/>
    <rect x="-150" y="-150" width="300" height="12" fill="#FFEDD5"/>
    <text x="0" y="-153" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#9A3412">HÌNH CHỮ NHẬT</text>

    <!-- 1. Pure 3D Rectangle -->
    <g transform="translate(-65, -70)">
      <rect x="-52" y="-32" width="104" height="64" rx="8" fill="url(#rectOrange)" filter="url(#shadow3)"/>
      <rect x="-48" y="-28" width="96" height="7" rx="3.5" fill="#FED7AA" opacity="0.7"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#9A3412">Hình chữ nhật 3D</text>
    </g>

    <!-- 2. Real Object 1: Blackboard -->
    <g transform="translate(65, -70)" filter="url(#shadow3)">
      <rect x="-52" y="-32" width="104" height="64" rx="6" fill="#B45309" stroke="#78350F" stroke-width="2.5"/>
      <rect x="-46" y="-26" width="92" height="52" rx="4" fill="#047857"/>
      <line x1="-36" y1="-10" x2="36" y2="-10" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,4"/>
      <line x1="-36" y1="8" x2="36" y2="8" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,4"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#047857">Chiếc bảng lớp</text>
    </g>

    <!-- 3. Real Object 2: Math Textbook -->
    <g transform="translate(0, 105)" filter="url(#shadow3)">
      <rect x="-30" y="-45" width="60" height="90" rx="5" fill="#2563EB" stroke="#1D4ED8" stroke-width="2.5"/>
      <rect x="-30" y="-45" width="10" height="90" rx="3" fill="#1E40AF"/>
      <rect x="-16" y="-30" width="40" height="22" rx="3" fill="#FDE047"/>
      <text x="4" y="-14" text-anchor="middle" font-family="Arial" font-size="10" font-weight="900" fill="#1E3A8A">TOÁN 1</text>
      <circle cx="-5" cy="15" r="7" fill="#EF4444"/>
      <polygon points="12,8 20,22 4,22" fill="#EAB308"/>
      <text x="0" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#1D4ED8">Quyển sách Toán 1</text>
    </g>
  </g>

  <!-- CUTE 3D RABBIT GUIDE -->
  <g transform="translate(640, 400)" filter="url(#shadow3)">
    <ellipse cx="-16" cy="-80" rx="12" ry="36" fill="url(#rabbitWhite)" transform="rotate(-10 -16 -80)"/>
    <ellipse cx="-16" cy="-78" rx="6" ry="26" fill="#FBCFE8" transform="rotate(-10 -16 -78)"/>
    <ellipse cx="16" cy="-80" rx="12" ry="36" fill="url(#rabbitWhite)" transform="rotate(10 16 -80)"/>
    <ellipse cx="16" cy="-78" rx="6" ry="26" fill="#FBCFE8" transform="rotate(10 16 -78)"/>
    <ellipse cx="0" cy="-35" rx="38" ry="32" fill="url(#rabbitWhite)"/>
    <ellipse cx="-14" cy="-38" rx="5" ry="6" fill="#0F172A"/>
    <circle cx="-12" cy="-40" r="2" fill="#FFFFFF"/>
    <ellipse cx="14" cy="-38" rx="5" ry="6" fill="#0F172A"/>
    <circle cx="16" cy="-40" r="2" fill="#FFFFFF"/>
    <polygon points="-4,-28 4,-28 0,-24" fill="#F472B6"/>
    <path d="M 0 -24 L 0 -20 M -4 -20 Q 0 -17 4 -20" stroke="#64748B" stroke-width="1.5" fill="none"/>
    <circle cx="-22" cy="-28" r="6" fill="#FDA4AF" opacity="0.8"/>
    <circle cx="22" cy="-28" r="6" fill="#FDA4AF" opacity="0.8"/>
    <ellipse cx="-18" cy="-12" rx="10" ry="7" fill="#FFFFFF"/>
    <ellipse cx="18" cy="-12" rx="10" ry="7" fill="#FFFFFF"/>
  </g>
</svg>`;
}

// ============================================================================
// SLIDE 4: CHALLENGE 1 - PEDESTRIAN TRAFFIC SIGN IDENTIFICATION
// ============================================================================
export function getSlide4TrafficSignSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 450" width="650" height="450">
  <defs>
    <linearGradient id="bgGrad4" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <filter id="shadow4" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#1E293B" flood-opacity="0.25"/>
    </filter>
  </defs>

  <rect x="0" y="0" width="650" height="450" rx="20" fill="url(#bgGrad4)"/>

  <!-- Road & Sidewalk Scene -->
  <polygon points="50,450 600,450 480,260 170,260" fill="#94A3B8"/>
  <polygon points="210,430 250,430 260,370 230,370" fill="#FFFFFF"/>
  <polygon points="280,430 320,430 315,370 285,370" fill="#FFFFFF"/>
  <polygon points="350,430 390,430 370,370 340,370" fill="#FFFFFF"/>
  <polygon points="420,430 460,430 425,370 395,370" fill="#FFFFFF"/>

  <!-- Post -->
  <rect x="180" y="190" width="16" height="230" rx="4" fill="#64748B" filter="url(#shadow4)"/>
  <rect x="184" y="190" width="4" height="230" fill="#94A3B8"/>

  <!-- TRAFFIC SIGN (TRIANGLE) -->
  <g transform="translate(188, 120)" filter="url(#shadow4)">
    <polygon points="0,-100 115,90 -115,90" fill="#EF4444"/>
    <polygon points="0,-76 92,76 -92,76" fill="#FDE047"/>
    <circle cx="0" cy="-22" r="10" fill="#1E293B"/>
    <path d="M -10 -8 L 10 -8 L 6 30 L -6 30 Z" fill="#1E293B"/>
    <path d="M -10 -4 L -25 15 M 10 -4 L 22 10" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
    <path d="M -5 30 L -18 64 M 5 30 L 16 62" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
    <line x1="-45" y1="64" x2="45" y2="64" stroke="#1E293B" stroke-width="3"/>
  </g>

  <!-- Comparison Stand on Right Side -->
  <g transform="translate(470, 240)">
    <rect x="-120" y="-120" width="240" height="240" rx="16" fill="#FFFFFF" filter="url(#shadow4)"/>
    <text x="0" y="-90" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900" fill="#1E40AF">CÁC HÌNH ĐỐI CHIẾU</text>

    <!-- Comparison Item A: Round Clock -->
    <g transform="translate(-50, -25)">
      <circle cx="0" cy="0" r="32" fill="#FCA5A5" stroke="#EF4444" stroke-width="3"/>
      <circle cx="0" cy="0" r="24" fill="#FFFFFF"/>
      <line x1="0" y1="0" x2="0" y2="-14" stroke="#1E293B" stroke-width="2"/>
      <line x1="0" y1="0" x2="10" y2="0" stroke="#EF4444" stroke-width="2"/>
      <text x="0" y="44" text-anchor="middle" font-family="Arial" font-size="11" font-weight="bold" fill="#7F1D1D">Hình tròn</text>
    </g>

    <!-- Comparison Item C: Square Frame -->
    <g transform="translate(50, -25)">
      <rect x="-28" y="-28" width="56" height="56" rx="6" fill="#93C5FD" stroke="#2563EB" stroke-width="3"/>
      <rect x="-20" y="-20" width="40" height="40" fill="#FFFFFF"/>
      <circle cx="0" cy="0" r="8" fill="#F59E0B"/>
      <text x="0" y="44" text-anchor="middle" font-family="Arial" font-size="11" font-weight="bold" fill="#1E3A8A">Hình vuông</text>
    </g>

    <rect x="-100" y="70" width="200" height="34" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="0" y="92" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#92400E">🔍 Đếm: Có 3 cạnh &amp; 3 góc nhọn</text>
  </g>
</svg>`;
}

// ============================================================================
// SLIDE 5: GEOMETRIC HOUSE FOR COUNTING (1 ROOF, 2 WINDOWS, 1 DOOR, 1 SUN)
// ============================================================================
export function getSlide5GeometricHouseSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 450" width="650" height="450">
  <defs>
    <linearGradient id="skyGrad5" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#BAE6FD"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="hillGrad5" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
    <filter id="shadow5" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0F172A" flood-opacity="0.2"/>
    </filter>
  </defs>

  <rect x="0" y="0" width="650" height="320" fill="url(#skyGrad5)"/>
  <ellipse cx="325" cy="460" rx="420" ry="180" fill="url(#hillGrad5)"/>

  <!-- SUN: EXACTLY 1 CIRCLE -->
  <g transform="translate(100, 80)" filter="url(#shadow5)">
    <circle cx="0" cy="0" r="42" fill="#FEF08A" opacity="0.5"/>
    <circle cx="0" cy="0" r="32" fill="#F59E0B" stroke="#D97706" stroke-width="3"/>
    <circle cx="-10" cy="-6" r="3.5" fill="#78350F"/>
    <circle cx="10" cy="-6" r="3.5" fill="#78350F"/>
    <path d="M -8 8 Q 0 16 8 8" stroke="#78350F" stroke-width="2.5" fill="none"/>
    <circle cx="-16" cy="4" r="4" fill="#FB7185" opacity="0.8"/>
    <circle cx="16" cy="4" r="4" fill="#FB7185" opacity="0.8"/>
    <rect x="-45" y="40" width="90" height="22" rx="6" fill="#FFFFFF" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="0" y="55" text-anchor="middle" font-family="Arial" font-size="10" font-weight="900" fill="#B45309">1 HÌNH TRÒN ☀️</text>
  </g>

  <!-- Fluffy Cloud -->
  <path d="M 480 70 Q 500 50 530 60 Q 560 50 580 70 Q 600 90 570 100 L 490 100 Q 460 90 480 70 Z" fill="#FFFFFF" opacity="0.85"/>

  <!-- GEOMETRIC HOUSE -->
  <g transform="translate(340, 260)" filter="url(#shadow5)">
    <!-- MAIN BODY: 1 YELLOW SQUARE (200 x 190) -->
    <rect x="-100" y="-80" width="200" height="190" fill="#FDE047" stroke="#CA8A04" stroke-width="5" rx="6"/>

    <!-- ROOF: 1 RED TRIANGLE -->
    <polygon points="0,-190 135,-80 -135,-80" fill="#EF4444" stroke="#B91C1C" stroke-width="5"/>
    <line x1="-70" y1="-125" x2="70" y2="-125" stroke="#FCA5A5" stroke-width="3"/>
    <line x1="-35" y1="-155" x2="35" y2="-155" stroke="#FCA5A5" stroke-width="3"/>
    <rect x="-65" y="-140" width="130" height="22" rx="6" fill="#FFFFFF" stroke="#EF4444" stroke-width="1.5"/>
    <text x="0" y="-125" text-anchor="middle" font-family="Arial" font-size="10" font-weight="900" fill="#991B1B">1 HÌNH TAM GIÁC 🔺</text>

    <!-- WINDOW 1: GREEN SQUARE -->
    <g transform="translate(-56, -20)">
      <rect x="-24" y="-24" width="48" height="48" rx="4" fill="#34D399" stroke="#059669" stroke-width="3.5"/>
      <line x1="0" y1="-24" x2="0" y2="24" stroke="#FFFFFF" stroke-width="2.5"/>
      <line x1="-24" y1="0" x2="24" y2="0" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="0" y="38" text-anchor="middle" font-family="Arial" font-size="9" font-weight="bold" fill="#047857">Cửa sổ 1</text>
    </g>

    <!-- WINDOW 2: GREEN SQUARE -->
    <g transform="translate(56, -20)">
      <rect x="-24" y="-24" width="48" height="48" rx="4" fill="#34D399" stroke="#059669" stroke-width="3.5"/>
      <line x1="0" y1="-24" x2="0" y2="24" stroke="#FFFFFF" stroke-width="2.5"/>
      <line x1="-24" y1="0" x2="24" y2="0" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="0" y="38" text-anchor="middle" font-family="Arial" font-size="9" font-weight="bold" fill="#047857">Cửa sổ 2</text>
    </g>

    <!-- DOOR: BLUE RECTANGLE -->
    <g transform="translate(0, 62)">
      <rect x="-28" y="-48" width="56" height="96" rx="4" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>
      <rect x="-20" y="-40" width="40" height="34" rx="2" fill="#60A5FA"/>
      <rect x="-20" y="2" width="40" height="38" rx="2" fill="#60A5FA"/>
      <circle cx="18" cy="4" r="4" fill="#F59E0B"/>
      <rect x="-45" y="52" width="90" height="20" rx="5" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>
      <text x="0" y="66" text-anchor="middle" font-family="Arial" font-size="9" font-weight="900" fill="#1E40AF">1 HÌNH CHỮ NHẬT 🚪</text>
    </g>
  </g>

  <!-- CUTE CAT ON LAWN -->
  <g transform="translate(560, 360)" filter="url(#shadow5)">
    <polygon points="-24,-55 -8,-25 -32,-30" fill="#FB923C"/>
    <polygon points="-22,-50 -12,-28 -28,-32" fill="#FECDD3"/>
    <polygon points="24,-55 8,-25 32,-30" fill="#FB923C"/>
    <polygon points="22,-50 12,-28 28,-32" fill="#FECDD3"/>
    <ellipse cx="0" cy="-20" rx="36" ry="30" fill="#F97316"/>
    <path d="M -18 -22 Q -12 -28 -6 -22" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M 6 -22 Q 12 -28 18 -22" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none"/>
    <polygon points="-3,-14 3,-14 0,-11" fill="#DC2626"/>
    <path d="M 0 -11 L 0 -8 M -4 -8 Q 0 -5 4 -8" stroke="#FFFFFF" stroke-width="2" fill="none"/>
    <line x1="-16" y1="-12" x2="-32" y2="-15" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="-16" y1="-8" x2="-30" y2="-6" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="16" y1="-12" x2="32" y2="-15" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="16" y1="-8" x2="30" y2="-6" stroke="#FFFFFF" stroke-width="2"/>
    <ellipse cx="-12" cy="0" rx="8" ry="6" fill="#FED7AA"/>
    <ellipse cx="12" cy="0" rx="8" ry="6" fill="#FED7AA"/>
  </g>
</svg>`;
}

// ============================================================================
// SLIDE 6: 3D FISHING LAKE WITH BEAR HOLDING ROD & 3 VIBRANT FISH (WITH SHAPE CARDS)
// ============================================================================
export function getSlide6FishingLakeSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 450" width="650" height="450">
  <defs>
    <linearGradient id="lakeWater" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="50%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>
    <linearGradient id="bankGrass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#86EFAC"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>
    <filter id="shadow6" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0F172A" flood-opacity="0.25"/>
    </filter>
  </defs>

  <rect x="0" y="0" width="650" height="150" fill="#E0F2FE"/>
  <path d="M 0 150 Q 180 80 360 140 Q 520 90 650 130 L 650 180 L 0 180 Z" fill="#BBF7D0" opacity="0.8"/>
  <rect x="0" y="150" width="650" height="300" fill="url(#lakeWater)"/>

  <!-- Water Wave Ripple Effects -->
  <path d="M 80 180 Q 160 170 240 180 T 400 180 T 560 180" stroke="#BAE6FD" stroke-width="3" fill="none" opacity="0.6"/>
  <path d="M 40 240 Q 140 230 240 240 T 440 240 T 620 240" stroke="#BAE6FD" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M 120 310 Q 220 300 320 310 T 520 310" stroke="#BAE6FD" stroke-width="3" fill="none" opacity="0.4"/>

  <!-- Lotus Flower -->
  <g transform="translate(180, 210)">
    <ellipse cx="0" cy="0" rx="28" ry="12" fill="#15803D"/>
    <ellipse cx="6" cy="-4" rx="12" ry="8" fill="#F472B6"/>
    <ellipse cx="6" cy="-7" rx="6" ry="6" fill="#FDF2F8"/>
  </g>

  <!-- Grassy Bank -->
  <path d="M 0 120 Q 120 140 160 260 Q 190 380 0 450 Z" fill="url(#bankGrass)"/>

  <!-- CUTE 3D BEAR WITH FISHING ROD -->
  <g transform="translate(110, 240)" filter="url(#shadow6)">
    <ellipse cx="0" cy="0" rx="42" ry="50" fill="#B45309"/>
    <path d="M -30 -10 L 30 -10 L 26 40 L -26 40 Z" fill="#FACC15"/>
    <rect x="-24" y="-30" width="8" height="25" fill="#EAB308"/>
    <rect x="16" y="-30" width="8" height="25" fill="#EAB308"/>

    <circle cx="-28" cy="-60" r="14" fill="#B45309"/>
    <circle cx="-28" cy="-60" r="7" fill="#FDE68A"/>
    <circle cx="28" cy="-60" r="14" fill="#B45309"/>
    <circle cx="28" cy="-60" r="7" fill="#FDE68A"/>

    <ellipse cx="0" cy="-42" rx="38" ry="32" fill="#B45309"/>
    <ellipse cx="0" cy="-34" rx="18" ry="12" fill="#FEF3C7"/>
    <ellipse cx="0" cy="-38" rx="7" ry="5" fill="#1E293B"/>

    <ellipse cx="-14" cy="-48" rx="5" ry="6" fill="#1E293B"/>
    <circle cx="-12" cy="-50" r="2" fill="#FFFFFF"/>
    <ellipse cx="14" cy="-48" rx="5" ry="6" fill="#1E293B"/>
    <circle cx="16" cy="-50" r="2" fill="#FFFFFF"/>

    <!-- Fishing Rod -->
    <path d="M -10 -10 Q 70 -80 160 -110" stroke="#78350F" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M 160 -110 Q 230 -130 260 -120" stroke="#D97706" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M 260 -120 L 410 240" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6,3"/>
    <circle cx="410" cy="240" r="8" fill="#EF4444"/>
    <circle cx="410" cy="240" r="4" fill="#FFFFFF"/>
  </g>

  <!-- 3 VIBRANT 3D FISH SWIMMING IN LAKE -->
  <!-- 1. ORANGE FISH (Carrying Circle Tag) -->
  <g transform="translate(290, 340)" filter="url(#shadow6)">
    <polygon points="-40,0 -70,-22 -70,22" fill="#FB923C"/>
    <ellipse cx="0" cy="0" rx="46" ry="26" fill="#F97316"/>
    <circle cx="24" cy="-8" r="8" fill="#FFFFFF"/>
    <circle cx="26" cy="-8" r="4" fill="#1E293B"/>
    <circle cx="28" cy="-10" r="1.5" fill="#FFFFFF"/>
    <path d="M 0 -22 Q 10 -35 24 -24 Z" fill="#FB923C"/>
    <path d="M -8 18 Q 0 32 14 20 Z" fill="#FB923C"/>

    <g transform="translate(0, -65)">
      <rect x="-42" y="-30" width="84" height="60" rx="10" fill="#FFFFFF" stroke="#F97316" stroke-width="3"/>
      <circle cx="0" cy="-2" r="18" fill="#EF4444"/>
      <text x="0" y="24" text-anchor="middle" font-family="Arial" font-size="9" font-weight="900" fill="#EA580C">CÁ 1: HÌNH TRÒN</text>
    </g>
    <line x1="0" y1="-26" x2="0" y2="-5" stroke="#FFFFFF" stroke-width="2"/>
  </g>

  <!-- 2. BLUE FISH (TARGET: Carrying Rectangle Tag) -->
  <g transform="translate(430, 240)" filter="url(#shadow6)">
    <polygon points="-40,0 -70,-22 -70,22" fill="#60A5FA"/>
    <ellipse cx="0" cy="0" rx="48" ry="28" fill="#2563EB"/>
    <circle cx="26" cy="-8" r="8" fill="#FFFFFF"/>
    <circle cx="28" cy="-8" r="4" fill="#1E293B"/>
    <circle cx="30" cy="-10" r="1.5" fill="#FFFFFF"/>
    <path d="M 0 -24 Q 10 -38 26 -26 Z" fill="#3B82F6"/>
    <circle cx="-16" cy="-2" r="4" fill="#FEF08A"/>

    <g transform="translate(0, -68)">
      <rect x="-46" y="-32" width="92" height="64" rx="10" fill="#FFFFFF" stroke="#2563EB" stroke-width="3.5"/>
      <rect x="-24" y="-14" width="48" height="24" rx="4" fill="#F97316"/>
      <text x="0" y="24" text-anchor="middle" font-family="Arial" font-size="9" font-weight="900" fill="#1E40AF">CÁ 2: HÌNH CHỮ NHẬT ✓</text>
    </g>
    <line x1="0" y1="-28" x2="0" y2="-4" stroke="#FFFFFF" stroke-width="2"/>
  </g>

  <!-- 3. GOLDEN YELLOW FISH (Carrying Triangle Tag) -->
  <g transform="translate(540, 360)" filter="url(#shadow6)">
    <polygon points="-38,0 -65,-20 -65,20" fill="#FDE047"/>
    <ellipse cx="0" cy="0" rx="44" ry="24" fill="#EAB308"/>
    <circle cx="22" cy="-6" r="8" fill="#FFFFFF"/>
    <circle cx="24" cy="-6" r="4" fill="#1E293B"/>
    <circle cx="26" cy="-8" r="1.5" fill="#FFFFFF"/>
    <path d="M 0 -20 Q 8 -32 20 -22 Z" fill="#FACC15"/>

    <g transform="translate(0, -65)">
      <rect x="-42" y="-30" width="84" height="60" rx="10" fill="#FFFFFF" stroke="#EAB308" stroke-width="3"/>
      <polygon points="0,-18 18,12 -18,12" fill="#EAB308"/>
      <text x="0" y="24" text-anchor="middle" font-family="Arial" font-size="9" font-weight="900" fill="#A16207">CÁ 3: HÌNH TAM GIÁC</text>
    </g>
    <line x1="0" y1="-24" x2="0" y2="-4" stroke="#FFFFFF" stroke-width="2"/>
  </g>
</svg>`;
}

// ============================================================================
// SLIDE 7: CELEBRATION RAINBOW, FLOWER GARDEN & 4 GEOMETRIC TROPHIES
// ============================================================================
export function getSlide7RainbowGardenSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 480" width="700" height="480">
  <defs>
    <linearGradient id="skyGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="60%" stop-color="#BAE6FD"/>
      <stop offset="100%" stop-color="#F0FDF4"/>
    </linearGradient>
    <linearGradient id="hillGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <filter id="shadow7" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0F172A" flood-opacity="0.2"/>
    </filter>
  </defs>

  <rect x="0" y="0" width="700" height="480" fill="url(#skyGrad7)"/>

  <!-- RAINBOW ARCH -->
  <g transform="translate(350, 240)">
    <circle cx="0" cy="0" r="230" fill="none" stroke="#EF4444" stroke-width="12" opacity="0.85"/>
    <circle cx="0" cy="0" r="218" fill="none" stroke="#F97316" stroke-width="12" opacity="0.85"/>
    <circle cx="0" cy="0" r="206" fill="none" stroke="#FACC15" stroke-width="12" opacity="0.85"/>
    <circle cx="0" cy="0" r="194" fill="none" stroke="#22C55E" stroke-width="12" opacity="0.85"/>
    <circle cx="0" cy="0" r="182" fill="none" stroke="#06B6D4" stroke-width="12" opacity="0.85"/>
    <circle cx="0" cy="0" r="170" fill="none" stroke="#3B82F6" stroke-width="12" opacity="0.85"/>
    <circle cx="0" cy="0" r="158" fill="none" stroke="#8B5CF6" stroke-width="12" opacity="0.85"/>
  </g>

  <!-- Rolling Meadow Hills -->
  <path d="M -50 330 Q 180 250 400 320 Q 580 270 750 310 L 750 480 L -50 480 Z" fill="url(#hillGrad7)"/>

  <!-- Wildflowers -->
  <circle cx="80" cy="380" r="8" fill="#F43F5E"/>
  <circle cx="80" cy="380" r="3" fill="#FEF08A"/>
  <circle cx="160" cy="420" r="8" fill="#A855F7"/>
  <circle cx="160" cy="420" r="3" fill="#FEF08A"/>
  <circle cx="560" cy="390" r="8" fill="#EC4899"/>
  <circle cx="560" cy="390" r="3" fill="#FEF08A"/>
  <circle cx="640" cy="420" r="8" fill="#FBBF24"/>
  <circle cx="640" cy="420" r="3" fill="#EA580C"/>

  <!-- CENTRAL DISPLAY: THE 4 MASTERED 3D SHAPES -->
  <g transform="translate(350, 160)" filter="url(#shadow7)">
    <rect x="-240" y="-70" width="480" height="130" rx="20" fill="#FFFFFF" stroke="#FCD34D" stroke-width="4"/>
    <text x="0" y="-45" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900" fill="#B45309">🎉 4 HÌNH HỌC KÌ THÚ EM ĐÃ CHINH PHỤC HÔM NAY 🎉</text>

    <!-- 1. Red Circle -->
    <g transform="translate(-160, 5)">
      <circle cx="0" cy="0" r="28" fill="#EF4444"/>
      <ellipse cx="-8" cy="-8" rx="8" ry="5" fill="#FCA5A5" opacity="0.8"/>
      <text x="0" y="42" text-anchor="middle" font-family="Arial" font-size="11" font-weight="900" fill="#991B1B">Hình tròn</text>
    </g>

    <!-- 2. Blue Square -->
    <g transform="translate(-55, 5)">
      <rect x="-25" y="-25" width="50" height="50" rx="6" fill="#2563EB"/>
      <rect x="-22" y="-22" width="44" height="6" rx="3" fill="#BFDBFE" opacity="0.7"/>
      <text x="0" y="42" text-anchor="middle" font-family="Arial" font-size="11" font-weight="900" fill="#1E40AF">Hình vuông</text>
    </g>

    <!-- 3. Yellow Triangle -->
    <g transform="translate(55, 5)">
      <polygon points="0,-28 28,24 -28,24" fill="#EAB308"/>
      <polygon points="0,-22 20,18 -20,18" fill="#FEF08A" opacity="0.6"/>
      <text x="0" y="42" text-anchor="middle" font-family="Arial" font-size="11" font-weight="900" fill="#854D0E">Hình tam giác</text>
    </g>

    <!-- 4. Orange Rectangle -->
    <g transform="translate(160, 5)">
      <rect x="-32" y="-20" width="64" height="40" rx="6" fill="#F97316"/>
      <rect x="-28" y="-17" width="56" height="5" rx="2.5" fill="#FED7AA" opacity="0.7"/>
      <text x="0" y="42" text-anchor="middle" font-family="Arial" font-size="11" font-weight="900" fill="#9A3412">Hình chữ nhật</text>
    </g>
  </g>

  <!-- 4 CUTE FRIENDS CELEBRATING -->
  <!-- 1. Little Bee Flying -->
  <g transform="translate(100, 260)" filter="url(#shadow7)">
    <ellipse cx="0" cy="0" rx="30" ry="26" fill="#FACC15"/>
    <ellipse cx="-16" cy="-28" rx="14" ry="24" fill="#BAE6FD" opacity="0.8" transform="rotate(-30 -16 -28)"/>
    <circle cx="-8" cy="-6" r="4" fill="#1E293B"/>
    <circle cx="8" cy="-6" r="4" fill="#1E293B"/>
    <circle cx="16" cy="2" r="5" fill="#FB7185" opacity="0.8"/>
  </g>

  <!-- 2. Little Bear Waving -->
  <g transform="translate(240, 360)" filter="url(#shadow7)">
    <ellipse cx="0" cy="0" rx="36" ry="40" fill="#B45309"/>
    <circle cx="-22" cy="-45" r="12" fill="#B45309"/>
    <circle cx="22" cy="-45" r="12" fill="#B45309"/>
    <ellipse cx="0" cy="-28" rx="30" ry="24" fill="#B45309"/>
    <ellipse cx="0" cy="-22" rx="14" ry="10" fill="#FEF3C7"/>
    <path d="M 24 -15 Q 40 -35 48 -25" stroke="#B45309" stroke-width="12" stroke-linecap="round"/>
  </g>

  <!-- 3. Little Rabbit with Balloon -->
  <g transform="translate(460, 350)" filter="url(#shadow7)">
    <ellipse cx="0" cy="0" rx="32" ry="36" fill="#F1F5F9"/>
    <ellipse cx="-12" cy="-65" rx="8" ry="28" fill="#F1F5F9"/>
    <ellipse cx="12" cy="-65" rx="8" ry="28" fill="#F1F5F9"/>
    <ellipse cx="0" cy="-26" rx="26" ry="22" fill="#F1F5F9"/>
    <circle cx="-16" cy="-18" r="5" fill="#FDA4AF"/>
    <circle cx="16" cy="-18" r="5" fill="#FDA4AF"/>
    <line x1="22" y1="-10" x2="35" y2="-90" stroke="#94A3B8" stroke-width="1.5"/>
    <circle cx="38" cy="-105" r="18" fill="#EF4444"/>
  </g>

  <!-- 4. Cute Cat Smiling -->
  <g transform="translate(600, 360)" filter="url(#shadow7)">
    <ellipse cx="0" cy="0" rx="32" ry="34" fill="#FB923C"/>
    <polygon points="-20,-48 -6,-22 -28,-26" fill="#F97316"/>
    <polygon points="20,-48 6,-22 28,-26" fill="#F97316"/>
    <ellipse cx="0" cy="-24" rx="28" ry="22" fill="#F97316"/>
    <path d="M -12 -26 Q -8 -30 -4 -26" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
    <path d="M 4 -26 Q 8 -30 12 -26" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
  </g>
</svg>`;
}

// ============================================================================
// ILLUSTRATION ROUTER FOR MATH GRADE 1 SHAPES LESSON
// ============================================================================
export function getMathGrade1ShapesIllustrationSvg(slideNumber: number): string {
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
