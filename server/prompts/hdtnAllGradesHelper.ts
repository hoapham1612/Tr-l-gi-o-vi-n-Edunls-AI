import {
  HDTN_MASTER_SYSTEM_PROMPT,
  buildAuthenticHdtnShdcPlan,
} from './hdtnMasterSystemPrompt';
import {
  HDTN_GRADE1_SGK_ID,
  HDTN_GRADE1_SGK_URL,
  HDTN_GRADE1_SGV_ID,
  HDTN_GRADE1_SGV_URL,
  buildGrade1HdtnFallbackPlan,
  normalizeHdtnSelectedType,
} from './hdtnGrade1SgvPrompt';
import {
  HDTN_GRADE1_SHL_MASTER_SYSTEM_PROMPT,
  Grade1ShlApprovedDbRecord,
  isGrade1ShlRequest,
  buildGrade1ShlPromptContext,
  buildGrade1ShlRewritePrompt,
  sanitizeGrade1ShlProcedureText,
  buildGrade1ShlFallbackPlan,
  verifyAndEnforceGrade1ShlPlan,
} from './hdtnGrade1ShlPrompt';
import {
  buildGrade1Bai2NhungViecNenLamPlan,
  isGrade1Bai2NhungViecNenLam,
  verifyAndEnforceHdtnShcdPlan,
} from './hdtnSinhHoatChuDePrompt';

export interface HdtnOfficialBookInfo {
  grade: number;
  sgkId: string;
  sgkUrl: string;
  sgvId: string;
  sgvUrl: string;
  platformLabel: string;
  textbookTitle: string;
  sgvTitle: string;
}

export const HDTN_KNTT_OFFICIAL_BOOKS_BY_GRADE: Record<number, HdtnOfficialBookInfo> = {
  1: {
    grade: 1,
    sgkId: HDTN_GRADE1_SGK_ID,
    sgkUrl: HDTN_GRADE1_SGK_URL,
    sgvId: HDTN_GRADE1_SGV_ID,
    sgvUrl: HDTN_GRADE1_SGV_URL,
    platformLabel: 'Tập huấn NXBGDVN',
    textbookTitle: 'SGK Hoạt động trải nghiệm 1 (Kết nối tri thức với cuộc sống)',
    sgvTitle: 'SGV Hoạt động trải nghiệm 1 (Kết nối tri thức với cuộc sống)',
  },
  2: {
    grade: 2,
    sgkId: '4698673621',
    sgkUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-hoat-dong-trai-nghiem-2.4698673621',
    sgvId: '4906460332',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-hoat-dong-trai-nghiem-2.4906460332#page=0',
    platformLabel: 'Tập huấn NXBGDVN',
    textbookTitle: 'SGK Hoạt động trải nghiệm 2 (Kết nối tri thức với cuộc sống)',
    sgvTitle: 'SGV Hoạt động trải nghiệm 2 (Kết nối tri thức với cuộc sống)',
  },
  3: {
    grade: 3,
    sgkId: '10975',
    sgkUrl: 'https://hanhtrangso.nxbgd.vn/ebook/read/hoat-dong-trai-nghiem-3-10975',
    sgvId: '11247',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/hoat-dong-trai-nghiem-3-sach-giao-vien-11247',
    platformLabel: 'Hành Trang Số NXBGDVN',
    textbookTitle: 'SGK Hoạt động trải nghiệm 3 (Kết nối tri thức với cuộc sống)',
    sgvTitle: 'SGV Hoạt động trải nghiệm 3 (Kết nối tri thức với cuộc sống)',
  },
  4: {
    grade: 4,
    sgkId: '11393',
    sgkUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/hoat-dong-va-trai-nghiem-4-11393',
    sgvId: '11612',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/hoat-dong-trai-nghiem-4-sach-giao-vien-11612',
    platformLabel: 'Hành Trang Số NXBGDVN',
    textbookTitle: 'SGK Hoạt động trải nghiệm 4 (Kết nối tri thức với cuộc sống)',
    sgvTitle: 'SGV Hoạt động trải nghiệm 4 (Kết nối tri thức với cuộc sống)',
  },
  5: {
    grade: 5,
    sgkId: '4699823204',
    sgkUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-hoat-dong-trai-nghiem-5.4699823204#page=0',
    sgvId: '4915591780',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-hoat-dong-trai-nghiem-5.4915591780#page=0',
    platformLabel: 'Tập huấn NXBGDVN',
    textbookTitle: 'SGK Hoạt động trải nghiệm 5 (Kết nối tri thức với cuộc sống)',
    sgvTitle: 'SGV Hoạt động trải nghiệm 5 (Kết nối tri thức với cuộc sống)',
  },
};

export function isHdtnSubject(subject?: string): boolean {
  const s = String(subject || '').toLowerCase().trim();
  return (
    s.includes('hoạt động trải nghiệm') ||
    s.includes('hoat dong trai nghiem') ||
    s.includes('hđtn') ||
    s === 'hdtn'
  );
}

export function clampHdtnGrade(grade?: number | string): number {
  const g = Number(grade);
  if (!Number.isFinite(g) || g < 1) return 1;
  if (g > 5) return 5;
  return Math.round(g);
}

export function getHdtnOfficialBookInfo(grade?: number | string): HdtnOfficialBookInfo {
  return HDTN_KNTT_OFFICIAL_BOOKS_BY_GRADE[clampHdtnGrade(grade)] || HDTN_KNTT_OFFICIAL_BOOKS_BY_GRADE[1];
}

export interface HdtnGradePedagogyProfile {
  grade: number;
  ageRange: string;
  studentRoleLabel: string;
  pronounForStudent: string;
  autonomyGuidance: string;
  shdcRoleGuidance: string;
  shlRoleGuidance: string;
  closingSlogan: string;
}

export function getHdtnGradePedagogyProfile(gradeInput?: number | string): HdtnGradePedagogyProfile {
  const grade = clampHdtnGrade(gradeInput);
  switch (grade) {
    case 1:
      return {
        grade: 1,
        ageRange: '6–7 tuổi',
        studentRoleLabel: 'học sinh lớp 1 (Nhi đồng)',
        pronounForStudent: 'các con',
        autonomyGuidance:
          'Câu hỏi ngắn gọn, câu đơn dễ hiểu, trực quan bằng tranh/đồ dùng thật; GV làm mẫu và khích lệ từng bước.',
        shdcRoleGuidance:
          'GV hướng dẫn xếp hàng, ổn định đội hình và nhắc nhẹ từng nghi thức; HS tham gia vui tươi, tự tin.',
        shlRoleGuidance:
          'Tuần đầu năm học GV làm mẫu, hỗ trợ HS báo cáo ngắn gọn; hình thành thói quen nề nếp, vệ sinh và thân thiện.',
        closingSlogan: 'Lớp Một chăm ngoan – Vui học mỗi ngày!',
      };
    case 2:
      return {
        grade: 2,
        ageRange: '7–8 tuổi',
        studentRoleLabel: 'học sinh lớp 2 (Sao Nhi đồng)',
        pronounForStudent: 'các con',
        autonomyGuidance:
          'HS đã quen nề nếp trường tiểu học; khuyến khích làm việc cặp đôi, nhóm 4, tự kể việc làm và nêu cảm nhận ngắn gọn.',
        shdcRoleGuidance:
          'HS lớp 2 tự giác xếp hàng theo tổ/Sao Nhi đồng, biết chào đón các em lớp 1 và hưởng ứng tiết mục văn nghệ, giao lưu sân trường.',
        shlRoleGuidance:
          'Tổ trưởng/Sao trưởng bước đầu điều hành báo cáo sơ kết đơn giản dưới sự hướng dẫn nhẹ của GV; phát triển kĩ năng hợp tác và tự phục vụ.',
        closingSlogan: 'Lớp Hai đoàn kết – Chủ động rèn luyện!',
      };
    case 3:
      return {
        grade: 3,
        ageRange: '8–9 tuổi',
        studentRoleLabel: 'học sinh lớp 3 (Nhi đồng / Đội viên mới)',
        pronounForStudent: 'các em',
        autonomyGuidance:
          'Phát huy năng lực hợp tác nhóm, thảo luận tình huống gần gũi, biết nhận xét bạn lịch sự và tự điều chỉnh hành vi.',
        shdcRoleGuidance:
          'HS lớp 3 thực hiện nghiêm túc nghi lễ chào cờ, tích cực tham gia biểu diễn hoặc trả lời câu hỏi chủ đề toàn trường.',
        shlRoleGuidance:
          'Ban cán sự lớp và tổ trưởng chủ động sơ kết tuần, thảo luận kế hoạch tuần mới và góp ý xây dựng cho nhau dưới sự cố vấn của GV.',
        closingSlogan: 'Lớp Ba chăm chỉ – Tự tin tỏa sáng!',
      };
    case 4:
      return {
        grade: 4,
        ageRange: '9–10 tuổi',
        studentRoleLabel: 'học sinh lớp 4 (Đội viên TNTP Hồ Chí Minh)',
        pronounForStudent: 'các em',
        autonomyGuidance:
          'Tăng cường tự quản, phân tích tình huống đa chiều, tranh luận nhẹ nhàng, lập kế hoạch cá nhân/nhóm và tự đánh giá khách quan.',
        shdcRoleGuidance:
          'Đội viên lớp 4 chấp hành nghiêm nghi thức Đội khi chào cờ, gương mẫu với các em nhỏ và chủ động chia sẻ thông điệp chủ đề.',
        shlRoleGuidance:
          'Chi đội trưởng/Lớp trưởng điều hành phần sơ kết tuần và thảo luận kế hoạch tuần sau; GV đóng vai trò cố vấn, tổng kết và định hướng giá trị.',
        closingSlogan: 'Chi đội Lớp Bốn – Tự quản, sáng tạo!',
      };
    default:
      return {
        grade: 5,
        ageRange: '10–11 tuổi',
        studentRoleLabel: 'học sinh lớp 5 (Đội viên lớn / Chỉ huy Chi đội)',
        pronounForStudent: 'các em',
        autonomyGuidance:
          'HS lớp 5 là anh chị cả ở trường tiểu học; giao quyền chủ động điều hành, phản biện tích cực, giải quyết vấn đề thực tiễn và tự đánh giá sâu sắc.',
        shdcRoleGuidance:
          'Đội viên lớp 5 gương mẫu trong nghi thức Đội, hỗ trợ các em lớp dưới ổn định đội hình và tích cực tham gia/dẫn dắt hoạt động chủ đề toàn trường.',
        shlRoleGuidance:
          'Ban chỉ huy Chi đội/Ban cán sự lớp chủ động điều hành sơ kết, đề xuất giải pháp khắc phục tồn tại và thiết kế kế hoạch hành động tuần mới thiết thực.',
        closingSlogan: 'Chi đội Lớp Năm – Gương mẫu, trách nhiệm!',
      };
  }
}

function cleanHdtnTitle(rawTopic: string, fallback: string): string {
  let cleaned = String(rawTopic || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n+/g, ' ')
    .trim();

  let prev = '';
  while (cleaned && cleaned !== prev) {
    prev = cleaned;
    cleaned = cleaned
      .replace(/^[\s\-–:,•*]+/, '')
      .replace(/^(?:thứ\s*(?:hai|ba|tư|năm|sáu|bảy|[2-7])|chủ\s*nhật)\s*(?:,\s*)?(?:ngày[\s.\d/_…-]*tháng[\s.\d/_…-]*năm[\s.\d/_…-]*)?[,:\s\-–]*/iu, '')
      .replace(/^ngày[\s.\d/_…-]+tháng[\s.\d/_…-]+năm[\s.\d/_…-]*[,:\s\-–]*/iu, '')
      .replace(/^kế\s*hoạch\s*bài\s*dạy\s*[:\-–]*\s*/iu, '')
      .replace(/^tuần\s*\d+\s*[:\-–]*\s*/iu, '')
      .replace(/^(?:môn(?:\s+học)?\s*[:\-–]?\s*)?hoạt\s*động\s*trải\s*nghiệm(?:\s*\([^)]*\))?(?:\s*[-–]\s*lớp\s*\d+)?\s*[:\-–]*\s*/iu, '')
      .replace(/^(?:tiết\s*\d+\s*[:\-–]?\s*)?(?:sinh\s*hoạt\s*dưới\s*cờ|sinh\s*hoạt\s*lớp|sinh\s*hoạt\s*(?:theo\s*)?chủ\s*đề|hoạt\s*động\s*giáo\s*dục\s*theo\s*chủ\s*đề|hđgd\s*theo\s*chủ\s*đề|\(?\s*(?:shdc|shl|hđgdtcđ|shcd)\s*\)?)\s*[:\-–]*\s*/iu, '')
      .replace(/^bài\s*[:\-–]\s*/iu, '')
      .trim();
  }

  if (!cleaned || /^(?:tuần\s*\d+|sinh\s*hoạt\s*dưới\s*cờ|sinh\s*hoạt\s*lớp|sinh\s*hoạt\s*chủ\s*đề|hđgd\s*theo\s*chủ\s*đề)$/iu.test(cleaned)) {
    return fallback;
  }
  return cleaned;
}

/**
 * Xây dựng Kế hoạch bài dạy SINH HOẠT DƯỚI CỜ cho toàn bộ Lớp 1–5.
 * - Lớp 1: giữ nguyên 100% logic của file khóa hdtnMasterSystemPrompt.ts (bảo toàn Lễ đón HS lớp 1 & SGV 1).
 * - Lớp 2–5: điều chỉnh phù hợp lứa tuổi (đặc biệt Tuần 1 Khai giảng là anh chị lớp trên chào đón HS lớp 1 và bước vào năm học mới lớp 2–5).
 */
export function buildAuthenticHdtnShdcPlanAllGrades(params: {
  grade?: number | string;
  week?: number | string;
  topic?: string;
  textbook?: string;
  schoolName?: string;
  schoolYear?: string;
  includeHskt?: boolean;
}) {
  const grade = clampHdtnGrade(params.grade);
  const week = Math.max(1, Math.min(35, Number(params.week) || 1));
  const includeHskt = Boolean(params.includeHskt);
  const cleanParamTopic = cleanHdtnTitle(
    String(params.topic || ''),
    week === 1 ? (grade === 1 ? 'Lễ đón học sinh lớp 1' : 'Lễ khai giảng') : `Chủ đề tuần ${week}`
  );

  const basePlan = buildAuthenticHdtnShdcPlan({
    grade,
    week,
    topic: cleanParamTopic,
    textbook: params.textbook,
    schoolName: params.schoolName,
    schoolYear: params.schoolYear,
    includeHskt,
  });

  if (grade === 1) {
    const cleanG1Topic = cleanHdtnTitle(
      String(basePlan.title || cleanParamTopic || ''),
      week === 1 ? 'LỄ ĐÓN HỌC SINH LỚP 1' : `CHỦ ĐỀ TUẦN ${week}`
    );
    const displayG1Title = `HOẠT ĐỘNG TRẢI NGHIỆM (SHDC): ${cleanG1Topic.toUpperCase()}`;
    return {
      ...basePlan,
      title: displayG1Title,
      periods: Array.isArray(basePlan.periods)
        ? basePlan.periods.map((p: any, i: number) =>
            i === 0 ? { ...p, periodTitle: displayG1Title } : p
          )
        : basePlan.periods,
    };
  }

  const profile = getHdtnGradePedagogyProfile(grade);
  const book = getHdtnOfficialBookInfo(grade);
  const isKhaiGiang = week === 1 || /khai\s*giảng/i.test(cleanParamTopic);
  const cleanTopic = cleanHdtnTitle(cleanParamTopic, isKhaiGiang ? 'LỄ KHAI GIẢNG' : `CHỦ ĐỀ TUẦN ${week}`);
  const displayTitle = `HOẠT ĐỘNG TRẢI NGHIỆM (SHDC): ${cleanTopic.toUpperCase()}`;

  const filterProc = (lines: string[]) => {
    if (includeHskt) return lines.join('\n');
    return lines.filter((l) => !/^[-–•*+]?\s*(?:HSKT\b|Học sinh khuyết tật\b)/i.test(l.trim())).join('\n');
  };

  if (isKhaiGiang) {
    const act1 = {
      name: '1. Hoạt động 1: Chào đón học sinh lớp 1 và ổn định đội hình khai giảng (7 phút)',
      time: '7 phút',
      goal: `HS lớp ${grade} thể hiện tinh thần thân thiện, gương mẫu chào đón các em học sinh lớp 1; giữ nề nếp, trật tự khi tham gia lễ khai giảng toàn trường.`,
      procedure: filterProc([
        `– GV: Hướng dẫn HS lớp ${grade} tập trung đúng vị trí quy định của lớp trên sân trường, kiểm tra đồng phục (và khăn quàng đỏ đối với lớp 4–5/Đội viên), sắp xếp hàng ngũ ngay ngắn.`,
        `+ HS: Xếp hàng ngay ngắn, giữ trật tự và chuẩn bị cờ, hoa chào mừng theo hướng dẫn của GV.`,
        `– GV: Nhắc nhở các em thể hiện vai trò anh chị lớp ${grade} thân thiện, vui tươi, vỗ tay nồng nhiệt khi đón các em học sinh lớp 1 tiến vào sân trường.`,
        '– Người dẫn chương trình: Tổ chức lễ đón học sinh lớp 1 bước vào năm học mới trong tiếng nhạc chào mừng.',
        `+ HS: Cầm cờ, hoa vẫy chào và vỗ tay rộn ràng chào đón các em học sinh lớp 1.`,
        `– GV hỏi: Khi chào đón các em học sinh lớp 1 và bắt đầu năm học mới ở lớp ${grade}, các em cảm thấy thế nào?`,
        `+ HS: Em rất vui và tự hào vì được làm anh/chị lớp ${grade}; em hào hứng bước vào năm học mới cùng thầy cô và bạn bè ạ.`,
        `– GV chốt: Hôm nay, thầy cô và các em lớp ${grade} cùng hân hoan chào đón các em học sinh lớp 1, chính thức mở đầu năm học mới đầy niềm vui và quyết tâm.`,
        ...(includeHskt
          ? ['– HSKT: Cầm cờ, vỗ tay chào đón cùng các bạn dưới sự hỗ trợ nhẹ nhàng của GV và bạn cùng tổ.']
          : []),
      ]),
    };

    const act2 = {
      name: '2. Hoạt động 2: Phần lễ (15 phút)',
      time: '15 phút',
      goal: `HS lớp ${grade} nhận biết ý nghĩa ngày khai giảng; thực hiện nghiêm túc nghi lễ chào cờ theo nghi thức Đội/nhà trường và chú ý lắng nghe các nội dung phần lễ.`,
      procedure: filterProc([
        'Thực hiện nghi lễ chào cờ',
        '– Tổng phụ trách Đội: Điều hành nghi lễ chào cờ đầu năm học mới theo nghi thức quy định.',
        `– GV: Nhắc nhở HS lớp ${grade} đứng nghiêm trang, hướng về Quốc kì, hát Quốc ca (và Đội ca đối với Đội viên) rõ ràng, trang nghiêm.`,
        '+ HS: Đứng nghiêm, hướng về Quốc kì, thực hiện nghi lễ chào cờ trang trọng.',
        'Tham dự lễ khai giảng',
        '– Người dẫn chương trình: Tuyên bố lí do, giới thiệu đại biểu tham dự lễ khai giảng.',
        '+ HS: Lắng nghe, vỗ tay chào mừng đại biểu.',
        '– Đại diện nhà trường: Đọc thư chúc mừng năm học mới.',
        '+ HS: Chú ý lắng nghe.',
        '– Hiệu trưởng: Đọc diễn văn khai giảng và đánh trống khai trường.',
        '+ HS: Lắng nghe, vỗ tay hưởng ứng khi tiếng trống khai trường vang lên.',
        '– Đại diện GV và HS: Phát biểu hưởng ứng thi đua năm học mới.',
        `+ HS: Lắng nghe, thể hiện tinh thần quyết tâm rèn luyện và học tập tốt ở lớp ${grade}.`,
        `– GV chốt: Lễ khai giảng mở đầu năm học mới ở lớp ${grade}, các em hãy phát huy tinh thần tự giác, chăm học và gương mẫu với các em lớp dưới.`,
        ...(includeHskt ? ['– HSKT: Nhận biết Quốc kì, đứng chào cờ và vỗ tay cùng các bạn.'] : []),
      ]),
    };

    const act3 = {
      name: '3. Hoạt động 3: Phần hội (10 phút)',
      time: '10 phút',
      goal: `Tạo khí thế phấn khởi đầu năm học; HS lớp ${grade} mạnh dạn hưởng ứng văn nghệ, trò chơi tập thể và giao lưu cùng các bạn.`,
      procedure: filterProc([
        'Tham gia văn nghệ chào mừng',
        '– Người dẫn chương trình: Giới thiệu các tiết mục văn nghệ chào mừng năm học mới của thầy và trò.',
        '+ HS: Thưởng thức, cổ vũ nhiệt tình và hát/vận động hưởng ứng phù hợp.',
        'Trò chơi tập thể: Làm theo hiệu lệnh / Truyền tin đầu năm',
        `– Tổng phụ trách Đội hoặc GV: Tổ chức trò chơi tập thể tại chỗ phù hợp HS lớp ${grade} để gắn kết toàn trường.`,
        '+ HS: Lắng nghe luật chơi và phối hợp thực hiện nhịp nhàng cùng cả lớp.',
        '– GV: Nhận xét, khen ngợi tinh thần sôi nổi, đoàn kết của lớp.',
        '– GV chốt: Không khí vui tươi của phần hội giúp các em thêm gắn bó với mái trường, thầy cô và bạn bè.',
        ...(includeHskt ? ['– HSKT: Vỗ tay, giơ tay hoặc tham gia động tác đơn giản cùng bạn.'] : []),
      ]),
    };

    const act4 = {
      name: '4. Hoạt động 4: Bế mạc lễ khai giảng (3 phút)',
      time: '3 phút',
      goal: `HS lớp ${grade} thực hiện nề nếp, giữ gìn vệ sinh sân trường và di chuyển về lớp an toàn khi kết thúc buổi lễ.`,
      procedure: filterProc([
        '– Đại diện Ban giám hiệu: Tuyên bố bế mạc lễ khai giảng và dặn dò HS toàn trường.',
        '+ HS: Lắng nghe, vỗ tay.',
        `– GV: Nhận xét thái độ tham gia của HS lớp ${grade}; nhắc HS thu dọn ghế, cờ hoa và giữ vệ sinh quanh khu vực ngồi.`,
        '+ HS: Thu dọn đồ dùng, giữ gìn sân trường sạch sẽ.',
        '– GV: Điều hành HS xếp hàng di chuyển về lớp trật tự, an toàn.',
        '+ HS: Xếp hàng ngay ngắn, di chuyển trật tự theo lớp.',
        `– GV chốt: Các em hãy giữ trọn niềm vui ngày khai giảng để bước vào tuần học đầu tiên của lớp ${grade} thật tự tin và hiệu quả.`,
        ...(includeHskt ? ['– HSKT: Xếp hàng và di chuyển cùng các bạn dưới sự hỗ trợ của GV.'] : []),
      ]),
    };

    const orderedActivities = [act1, act2, act3, act4];
    return {
      ...basePlan,
      title: displayTitle,
      subject: 'Hoạt động trải nghiệm',
      grade,
      week,
      duration: '1 tiết (35 phút)',
      location: 'Sân trường',
      hdtnType: 'SHDC',
      activityTypeName: 'Sinh hoạt dưới cờ',
      specializedCompetence: [
        `Nhận biết được ý nghĩa của lễ khai giảng và vai trò gương mẫu của học sinh lớp ${grade} trong ngày đầu năm học mới.`,
        `Tích cực, tự tin tham gia các hoạt động chào đón học sinh lớp 1, văn nghệ và trò chơi tập thể.`,
        'Thực hiện đúng nghi thức, nề nếp và giữ gìn vệ sinh chung trong hoạt động tập thể quy mô toàn trường.',
        `Biết chia sẻ cảm xúc hào hứng, quyết tâm rèn luyện khi bước vào năm học mới ở lớp ${grade}.`,
      ],
      equipmentTeacher: [
        `SGK (${book.sgkId}) & SGV (${book.sgvId}) Hoạt động trải nghiệm ${grade} – Kết nối tri thức với cuộc sống.`,
        `Nắm rõ kịch bản lễ khai giảng và vị trí tập trung của lớp ${grade}; chuẩn bị cờ/hoa hoặc biển lớp.`,
        ...(includeHskt ? ['Chuẩn bị phần hỗ trợ riêng cho học sinh khuyết tật (nếu có).'] : []),
      ],
      equipmentStudents: [
        `Trang phục chỉnh tề, đúng quy định của nhà trường${grade >= 4 ? ' (đeo khăn quàng đỏ đối với Đội viên)' : ''}.`,
        'Cờ, hoa cầm tay và tâm thế hào hứng tham gia ngày hội khai trường.',
      ],
      orderedActivities,
      warmup: act1,
      exploration: act2,
      practice: act3,
      application: act4,
      periods: [
        {
          periodIndex: 1,
          periodTitle: displayTitle,
          duration: '35 phút',
          orderedActivities,
          activities: {
            warmup: act1,
            exploration: act2,
            practice: act3,
            application: act4,
          },
        },
      ],
    };
  }

  // Tuần 2 trở đi cho Lớp 2–5
  const act1 = {
    name: '1. Hoạt động 1: Nghi lễ chào cờ (5 phút)',
    time: '5 phút',
    goal: `HS lớp ${grade} thực hiện nghiêm túc nghi lễ chào cờ đầu tuần theo nghi thức quy định và giữ trật tự toàn trường.`,
    procedure: filterProc([
      `– GV: Hướng dẫn HS lớp ${grade} tập trung đúng vị trí, chỉnh đốn hàng ngũ và trang phục.`,
      '+ HS: Xếp hàng ngay ngắn theo tổ/chi đội.',
      '– Tổng phụ trách Đội: Điều hành nghi lễ chào cờ đầu tuần.',
      `+ HS: Đứng nghiêm trang, hướng về Quốc kì, hát Quốc ca${grade >= 4 ? ' và Đội ca' : ''} rõ ràng, trang nghiêm.`,
      ...(includeHskt ? ['– HSKT: Đứng nghiêm trang, hướng về Quốc kì cùng các bạn với sự hướng dẫn của GV.'] : []),
    ]),
  };

  const act2 = {
    name: '2. Hoạt động 2: Nhận xét tuần qua và triển khai nhiệm vụ tuần mới (10 phút)',
    time: '10 phút',
    goal: `HS lớp ${grade} nắm bắt kết quả thi đua tuần qua, rút kinh nghiệm nề nếp và tiếp nhận nhiệm vụ trọng tâm của tuần mới.`,
    procedure: filterProc([
      '– Tổng phụ trách Đội hoặc đại diện Ban giám hiệu: Nhận xét tình hình học tập, nề nếp, vệ sinh, phong trào Đội/Sao Nhi đồng tuần qua; tuyên dương tập thể, cá nhân tiêu biểu và phổ biến kế hoạch tuần mới.',
      `– GV: Nhắc nhở HS lớp ${grade} ghi nhớ nhận xét và mục tiêu thi đua của lớp trong tuần mới.`,
      '+ HS: Lắng nghe chăm chú, ghi nhớ nhiệm vụ trọng tâm cần thực hiện.',
    ]),
  };

  const act3 = {
    name: '3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút)',
    time: '17 phút',
    goal: `HS lớp ${grade} tích cực tham gia hoạt động tập thể ngoài sân trường gắn với chủ đề "${cleanTopic}" theo định hướng SGV Hoạt động trải nghiệm ${grade} (KNTT).`,
    procedure: filterProc([
      `– Tổng phụ trách Đội hoặc người dẫn chương trình: Giới thiệu nội dung sinh hoạt dưới cờ tuần ${week} gắn với chủ đề "${cleanTopic}".`,
      `– Người dẫn chương trình & GV: Tổ chức các hoạt động phù hợp lứa tuổi ${profile.studentRoleLabel} (${profile.ageRange}) như: tiểu phẩm/giao lưu, hỏi – đáp tương tác hoặc trò chơi tập thể sân trường liên quan đến "${cleanTopic}".`,
      '+ HS: Lắng nghe, tích cực giơ tay phát biểu ý kiến, tham gia trò chơi/biểu diễn và cổ vũ bạn bè.',
      `– GV hỏi (tại khu vực lớp): Từ hoạt động vừa theo dõi, các em học được điều gì để áp dụng cho lớp ${grade} mình trong tuần này?`,
      '+ HS: Mạnh dạn nêu 1–2 việc làm cụ thể gắn với chủ đề tuần.',
      `– GV chốt: Các em lớp ${grade} hãy ghi nhớ thông điệp của chủ đề "${cleanTopic}" và thể hiện bằng những việc làm thiết thực hằng ngày ở trường và ở nhà.`,
      ...(includeHskt ? ['– HSKT: Theo dõi, vỗ tay cổ vũ và tham gia động tác đơn giản cùng tổ với sự hỗ trợ của bạn/GV.'] : []),
    ]),
  };

  const act4 = {
    name: '4. Hoạt động 4: Tổng kết và tiếp nối (3 phút)',
    time: '3 phút',
    goal: `Đánh giá thái độ tham gia của HS lớp ${grade} và hướng dẫn di chuyển về lớp học an toàn, giữ gìn vệ sinh sân trường.`,
    procedure: filterProc([
      `– GV: Nhận xét tinh thần, ý thức tham gia của HS lớp ${grade}; khen ngợi những tổ/cá nhân thực hiện nghiêm túc, tích cực.`,
      '– GV: Nhắc HS thu dọn ghế, kiểm tra vệ sinh khu vực ngồi của lớp.',
      '+ HS: Thu dọn ghế, nhặt rác xung quanh (nếu có) giữ sân trường sạch đẹp.',
      '– GV: Điều hành HS xếp hàng di chuyển về lớp học tập theo kế hoạch.',
      '+ HS: Xếp hàng ngay ngắn, di chuyển trật tự, an toàn.',
      `– GV chốt: Các em hãy phát huy tinh thần tích cực vừa rồi để học tập và rèn luyện thật tốt trong suốt tuần ${week} nhé!`,
      ...(includeHskt ? ['– HSKT: Xếp hàng và di chuyển về lớp cùng các bạn dưới sự hướng dẫn của GV.'] : []),
    ]),
  };

  const orderedActivities = [act1, act2, act3, act4];
  return {
    ...basePlan,
    title: displayTitle,
    subject: 'Hoạt động trải nghiệm',
    grade,
    week,
    duration: '1 tiết (35 phút)',
    location: 'Sân trường',
    hdtnType: 'SHDC',
    activityTypeName: 'Sinh hoạt dưới cờ',
    specializedCompetence: [
      `Tích cực, tự giác tham gia hoạt động sinh hoạt dưới cờ lớp ${grade} gắn với chủ đề "${cleanTopic}".`,
      `Rèn luyện kĩ năng giao tiếp, hợp tác, trình bày ý kiến và tuân thủ nề nếp sinh hoạt tập thể quy mô toàn trường.`,
      'Biết rút ra thông điệp và việc làm thiết thực để thực hiện trong tuần mới.',
    ],
    equipmentTeacher: [
      `SGK (${book.sgkId}) & SGV (${book.sgvId}) Hoạt động trải nghiệm ${grade} – Kết nối tri thức với cuộc sống.`,
      `Nắm rõ nội dung sinh hoạt dưới cờ tuần ${week} và vị trí tập trung của lớp ${grade} tại sân trường.`,
      'Chuẩn bị câu hỏi tương tác nhanh hoặc phần khích lệ cho học sinh lớp mình.',
    ],
    equipmentStudents: [
      `Trang phục chỉnh tề theo quy định${grade >= 4 ? ' (đồng phục, khăn quàng đỏ)' : ''}.`,
      'Ghế ngồi cá nhân/tổ và đạo cụ theo phân công của nhà trường (nếu có).',
    ],
    orderedActivities,
    warmup: act1,
    exploration: act2,
    practice: act3,
    application: act4,
    periods: [
      {
        periodIndex: 1,
        periodTitle: displayTitle,
        duration: '35 phút',
        orderedActivities,
        activities: {
          warmup: act1,
          exploration: act2,
          practice: act3,
          application: act4,
        },
      },
    ],
  };
}

export function buildHdtnShdcPromptContext(params: {
  grade?: number | string;
  week?: number | string;
  topic?: string;
  message?: string;
  periodIndex?: number;
  totalPeriods?: number;
  hasUploadedImages?: boolean;
}): string {
  const grade = clampHdtnGrade(params.grade);
  const week = Math.max(1, Math.min(35, Number(params.week) || 1));
  const book = getHdtnOfficialBookInfo(grade);
  const profile = getHdtnGradePedagogyProfile(grade);

  return `${HDTN_MASTER_SYSTEM_PROMPT}

================================================================================
ĐỐI CHIẾU CHƯƠNG TRÌNH HOẠT ĐỘNG TRẢI NGHIỆM LỚP ${grade} – SINH HOẠT DƯỚI CỜ (KNTT):
================================================================================
- Nguồn chính thức (${book.platformLabel}):
  + ${book.textbookTitle}: ${book.sgkUrl} (Mã ${book.sgkId})
  + ${book.sgvTitle}: ${book.sgvUrl} (Mã ${book.sgvId})
- Đối tượng học sinh: ${profile.studentRoleLabel} (${profile.ageRange}).
- Đặc thù tổ chức Lớp ${grade}: ${profile.shdcRoleGuidance}
- Tuần ${week} | Chủ đề hiện tại: ${params.topic || `Tuần ${week}`} | Tiết ${params.periodIndex || 1}/${params.totalPeriods || 1} (35 phút – Sân trường).
${params.hasUploadedImages ? '- GIÁO VIÊN ĐÃ ĐÍNH KÈM ẢNH/TÀI LIỆU SGK/SGV: Bắt buộc đọc trực tiếp từng dòng tài liệu đính kèm để lấy đúng tên chủ đề và hoạt động tương ứng.' : '- MỤC B.5 (TRUNG THỰC VỀ NGUỒN): Không tự bịa nguyên văn nội dung in trang SGV nếu chưa có ảnh trang sách đính kèm; dùng đúng cấu trúc 4 hoạt động SHDC đặc thù (1. Nghi lễ chào cờ 5p / 2. Nhận xét tuần qua & triển khai tuần mới 10p / 3. Sinh hoạt theo chủ đề 17p / 4. Tổng kết và tiếp nối 3p — riêng Tuần 1 Lễ khai giảng chia 7p-15p-10p-3p và với Lớp 2–5 là vai trò anh chị lớp trên chào đón HS lớp 1).'}`;
}

export function buildHdtnShdcRewritePrompt(params: {
  grade?: number | string;
  week?: number | string;
  topic: string;
  activityName: string;
  currentGoal: string;
  currentProcedure: string;
  userPrompt: string;
  targetTime?: string;
  siblingActivitiesSummary?: string;
  includeHskt?: boolean;
}): string {
  const grade = clampHdtnGrade(params.grade);
  const week = Math.max(1, Math.min(35, Number(params.week) || 1));
  const book = getHdtnOfficialBookInfo(grade);
  const profile = getHdtnGradePedagogyProfile(grade);
  const safeTargetTime = String(params.targetTime || '10 phút').trim() || '10 phút';

  return `Hãy viết lại DUY NHẤT 1 hoạt động trong Kế hoạch bài dạy Hoạt động trải nghiệm Lớp ${grade} – SINH HOẠT DƯỚI CỜ (${book.textbookTitle}, Mã SGK ${book.sgkId} / SGV ${book.sgvId}) theo yêu cầu của giáo viên:
- Tuần ${week} | Chủ đề: ${params.topic} | Đối tượng: ${profile.studentRoleLabel} (${profile.ageRange})
- Hoạt động cần viết lại: ${params.activityName} (Thời lượng giữ nguyên: ${safeTargetTime})
- Mục tiêu hiện tại: ${params.currentGoal}
- Nội dung hiện tại:\n${params.currentProcedure}
${params.siblingActivitiesSummary ? `- Các hoạt động khác trong cùng tiết (giữ đồng bộ, không trùng lặp): ${params.siblingActivitiesSummary}` : ''}
- Yêu cầu chỉnh sửa của giáo viên: "${params.userPrompt || `Viết sinh động, thực tế ở sân trường, phù hợp ${profile.studentRoleLabel}.`}"

QUY CHUẨN BẮT BUỘC:
1. Tổ chức ngoài sân trường, tách rõ vai trò Tổng phụ trách Đội / Người dẫn chương trình / GV chủ nhiệm / + HS, định dạng 1 cột nối tiếp (– GV:, – GV hỏi:, + HS:, – GV chốt:).
2. Cấm: bảng 2 cột, "HS dự kiến:", "- Dự kiến sản phẩm:", "Nhóm A/B/C", "HS yếu/kém", emoji, và câu chốt sáo rỗng.
3. ${params.includeHskt ? 'Có thể thêm 1 dòng ngắn "– HSKT:" phù hợp.' : 'TUYỆT ĐỐI KHÔNG thêm dòng HSKT.'}
4. Trả về JSON đúng schema { name, time, goal, procedure, expectedOutput }.`;
}

/**
 * Nhận diện yêu cầu SINH HOẠT LỚP cho TOÀN BỘ Lớp 1–5 (Hoạt động trải nghiệm – KNTT).
 * Lưu ý: isGrade1ShlRequest ở hdtnGrade1ShlPrompt.ts vẫn giữ nguyên cho riêng Lớp 1.
 */
export function isHdtnShlRequest(params: {
  grade?: number | string;
  subject?: string;
  topic?: string;
  message?: string;
  hdtnType?: string;
}): boolean {
  const gradeNum = Number(params.grade || 1);
  if (gradeNum < 1 || gradeNum > 5) return false;
  if (!isHdtnSubject(params.subject)) return false;

  const kind = String(params.hdtnType || '').toLowerCase().trim();
  if (kind === 'shdc' || kind === 'hdgdtcd' || kind === 'hđgdtcđ' || kind === 'all') {
    return false;
  }
  if (kind === 'shl') {
    return true;
  }

  const combined = `${params.topic || ''} ${params.message || ''}`.toLowerCase();
  if (/sinh\s*hoạt\s*dưới\s*cờ|\bshdc\b|hđgd\s*theo\s*chủ\s*đề|sinh\s*hoạt\s*chủ\s*đề|\bhđgdtcđ\b|cả\s*3\s*loại/i.test(combined)) {
    return false;
  }
  return /sinh\s*hoạt\s*lớp|\bshl\b/i.test(combined);
}

/**
 * Xây dựng Prompt ngữ cảnh SINH HOẠT LỚP cho Lớp 1–5.
 * - Lớp 1: ủy quyền nguyên vẹn cho buildGrade1ShlPromptContext (giữ Tuần 9 tr.60-61 & Tuần 10 tr.65-67).
 * - Lớp 2–5: dùng khung sư phạm 4 phần 35 phút chuẩn, thích ứng lứa tuổi từng khối lớp 2, 3, 4, 5 & tuân thủ nguyên tắc B.5.
 */
export function buildHdtnShlPromptContext(options: {
  grade?: number | string;
  week?: number | string;
  topic?: string;
  message?: string;
  hasUploadedImages?: boolean;
  includeHskt?: boolean;
  includeIntegration?: boolean;
  approvedDbRecord?: Grade1ShlApprovedDbRecord | null;
}): string {
  const grade = clampHdtnGrade(options.grade);
  if (grade === 1) {
    return buildGrade1ShlPromptContext(options);
  }

  const week = Math.max(1, Math.min(35, Number(options.week) || 1));
  const book = getHdtnOfficialBookInfo(grade);
  const profile = getHdtnGradePedagogyProfile(grade);
  const cleanTopic = cleanHdtnTitle(String(options.topic || ''), `Sinh hoạt theo chủ đề tuần ${week}`);
  const validDbRecord =
    options.approvedDbRecord &&
    !String(options.approvedDbRecord.id || '').endsWith('-initial') &&
    !String(options.approvedDbRecord.fileHash || '').endsWith('-initial') &&
    (options.approvedDbRecord.status === 'approved' ||
      options.approvedDbRecord.approvalStatus === 'approved' ||
      Boolean(options.approvedDbRecord.activityContent || options.approvedDbRecord.stepsProcedure))
      ? options.approvedDbRecord
      : null;

  const masterForGrade = HDTN_GRADE1_SHL_MASTER_SYSTEM_PROMPT
    .replace(/GIẢNG DẠY LỚP 1/gi, `GIẢNG DẠY LỚP ${grade}`)
    .replace(/HỌC SINH 6–7 TUỔI/gi, `HỌC SINH ${profile.ageRange.toUpperCase()}`)
    .replace(/HOẠT ĐỘNG TRẢI NGHIỆM LỚP 1/gi, `HOẠT ĐỘNG TRẢI NGHIỆM LỚP ${grade}`)
    .replace(/trẻ 6–7 tuổi/gi, `${profile.studentRoleLabel} (${profile.ageRange})`)
    .replace(/học sinh 6–7 tuổi/gi, `${profile.studentRoleLabel} (${profile.ageRange})`)
    .replace(/học sinh lớp 1/gi, profile.studentRoleLabel)
    .replace(/Hoạt động trải nghiệm 1/gi, `Hoạt động trải nghiệm ${grade}`)
    .replace(/SGK \(4698574271\) và SGV \(4906423147\)/g, `SGK (${book.sgkId}) và SGV (${book.sgvId})`)
    .replace(/SGV 1 KNTT/gi, `SGV ${grade} KNTT`);

  const sourceBlock = options.hasUploadedImages
    ? 'GIÁO VIÊN ĐÃ ĐÍNH KÈM ẢNH / TÀI LIỆU SGV TRỰC TIẾP (ƯU TIÊN TUYỆT ĐỐI 100% THEO TÀI LIỆU ĐÍNH KÈM):'
    : validDbRecord
    ? `NGUỒN SGV ĐÃ ĐỐI CHIẾU TỪ HỒ SƠ GIÁO VIÊN DUYỆT (LỚP ${grade} – TUẦN ${week}):`
    : `THÔNG TIN CHƯƠNG TRÌNH ĐÃ XÁC THỰC LỚP ${grade} – TUẦN ${week} (CHƯA CÓ TRANG SGV IN TRONG KHO NỘI BỘ):`;

  const verificationInstruction = options.hasUploadedImages
    ? `- BẮT BUỘC ĐỌC TRỰC TIẾP TỪNG DÒNG trên ảnh/PDF SGV Lớp ${grade} giáo viên vừa đính kèm (tên mục a, b, bảng kiểm nếu có, Nhận xét dặn dò, ĐÁNH GIÁ 3 mức Tốt – Đạt – Cần cố gắng, Lưu ý). TUYỆT ĐỐI bám 100% tài liệu đính kèm.`
    : validDbRecord
    ? `- ĐÃ CÓ DỮ LIỆU DUYỆT CỦA GIÁO VIÊN CHO LỚP ${grade} TUẦN ${week}:
  + Tiêu đề hoạt động: ${validDbRecord.activityTitle || cleanTopic}
  + Nội dung / các bước: ${validDbRecord.activityContent || ''} ${validDbRecord.stepsProcedure || ''}`
    : `- NGUYÊN TẮC BẮT BUỘC VỀ NGUỒN (MỤC B.5): Kho nội bộ chưa lưu bản chụp từng trang SGV Lớp ${grade} Tuần ${week}. Dựa vào ${book.sgvTitle} (${book.sgvUrl}) và chủ đề "${cleanTopic}", hãy soạn chi tiết 4 hoạt động sinh hoạt lớp đúng chuẩn sư phạm Lớp ${grade}. TUYỆT ĐỐI KHÔNG tự bịa tên bài hát/bảng kiểm/tranh/tình huống chi tiết rồi khẳng định đó là nguyên văn trang in SGV nếu chưa đối chiếu trang in. Trong "reply", thông báo nhẹ nhàng cho giáo viên biết nếu cần khóa nguyên văn 100% từng câu chữ theo trang in SGV Lớp ${grade} Tuần ${week}, giáo viên có thể tải ảnh trang SGV tương ứng.`;

  return `
${masterForGrade}

================================================================================
${sourceBlock}
================================================================================
- Môn: Hoạt động trải nghiệm | Lớp ${grade} (${profile.ageRange}) | Bộ: Kết nối tri thức với cuộc sống (SGK ${book.sgkId}: ${book.sgkUrl} / SGV ${book.sgvId}: ${book.sgvUrl})
- Loại hình tiết: SINH HOẠT LỚP (Tiết 3 – 35 phút)
- Tuần học: Tuần ${week} | Nội dung/Chủ đề: ${cleanTopic}
- Đặc điểm phát triển & tự quản Lớp ${grade}: ${profile.shlRoleGuidance} ${profile.autonomyGuidance}
${verificationInstruction}
- Quy định HSKT: ${options.includeHskt ? 'Giáo viên CÓ yêu cầu HSKT -> bổ sung nội dung hỗ trợ ngắn gọn, thực tế.' : 'Giáo viên KHÔNG yêu cầu HSKT -> TUYỆT ĐỐI KHÔNG đưa mục "4. Học sinh khuyết tật" hay dòng "– HSKT:".'}
- Quy định Tích hợp: ${options.includeIntegration ? 'Lồng ghép tự nhiên nội dung tích hợp giáo viên đã chọn.' : 'KHÔNG tự ý chèn mục IV Nội dung tích hợp / NLS.'}

ĐỊNH DẠNG MẢNG orderedActivities TRONG JSON PHẢI ĐÚNG CẤU TRÚC SAU (tổng thời gian các hoạt động có nội dung = ĐÚNG 35 PHÚT):
1. { name: "1. Hoạt động 1: Mở đầu", time: "4 phút", goal: "...", procedure: "... (có – GV hỏi:, + HS:, – GV chốt:)" }
2. { name: "2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau (9 phút)", time: "", goal: "", procedure: "" } (mục tiêu đề lớn)
3. { name: "2.1. Sơ kết các hoạt động trong tuần", time: "5 phút", goal: "...", procedure: "... (Ban cán sự/Tổ trưởng báo cáo phù hợp Lớp ${grade}, không bịa tên HS hay số liệu thi đua, có – GV chốt:)" }
4. { name: "2.2. Thảo luận và xây dựng kế hoạch tuần sau", time: "4 phút", goal: "...", procedure: "... (HS thảo luận mục tiêu tuần mới + – GV chốt:)" }
5. { name: "3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút)", time: "", goal: "", procedure: "" } (mục tiêu đề lớn)
6..n. Các tiểu hoạt động 3.1. Hoạt động 1: ... (và 3.2. Hoạt động 2: ... nếu có), mỗi tiểu hoạt động có đủ 4 dòng tiêu đề bước: "Bước 1. Khơi gợi và giao nhiệm vụ", "Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ", "Bước 3. Chia sẻ và báo cáo kết quả", "Bước 4. Nhận xét và kết nối thực tế" và kết thúc bằng "– GV chốt:".
Cuối cùng. { name: "4. Hoạt động 4: Đánh giá – Vận dụng", time: "5 phút", goal: "...", procedure: "gồm 4.1. Cá nhân tự đánh giá, 4.2. Đánh giá theo tổ, nhóm, 4.3. Đánh giá chung của giáo viên, 4.4. Vận dụng, – GV chốt:, và * Củng cố – kết nối" }`;
}

export function buildHdtnShlRewritePrompt(params: {
  grade?: number | string;
  topic: string;
  week?: number | string;
  activityName: string;
  currentGoal: string;
  currentProcedure: string;
  userPrompt: string;
  targetTime?: string;
  siblingActivitiesSummary?: string;
  includeHskt?: boolean;
  approvedDbRecord?: Grade1ShlApprovedDbRecord | null;
}): string {
  const grade = clampHdtnGrade(params.grade);
  if (grade === 1) {
    return buildGrade1ShlRewritePrompt(params);
  }
  const week = Math.max(1, Math.min(35, Number(params.week) || 1));
  const book = getHdtnOfficialBookInfo(grade);
  const profile = getHdtnGradePedagogyProfile(grade);
  const safeTargetTime = String(params.targetTime || '5 phút').trim() || '5 phút';
  const isAct3Sub = /^3\.\d+\.|sinh\s*hoạt\s*theo\s*chủ\s*đề/i.test(params.activityName);
  const isAct4 = /^4\.|đánh\s*giá|vận\s*dụng/i.test(params.activityName);
  const cleanTopic = cleanHdtnTitle(params.topic, `Sinh hoạt theo chủ đề tuần ${week}`);

  return `Hãy viết lại DUY NHẤT 1 hoạt động trong Kế hoạch bài dạy Hoạt động trải nghiệm Lớp ${grade} – SINH HOẠT LỚP (${book.textbookTitle}, SGK ${book.sgkId} / SGV ${book.sgvId}) theo yêu cầu của giáo viên:
- Tuần ${week} | Chủ đề: ${cleanTopic} | Đối tượng: ${profile.studentRoleLabel} (${profile.ageRange})
- Tên hoạt động cần viết lại: ${params.activityName}
- Thời gian giữ nguyên: ${safeTargetTime}
- Mục tiêu hiện tại: ${params.currentGoal}
- Nội dung hiện tại:\n${params.currentProcedure}
${params.siblingActivitiesSummary ? `- Các hoạt động khác trong cùng tiết (giữ đồng bộ, không trùng lặp nội dung): ${params.siblingActivitiesSummary}` : ''}
- Yêu cầu chỉnh sửa của giáo viên: "${params.userPrompt || `Viết sinh động, phát huy tính tự quản của ${profile.studentRoleLabel}.`}"

QUY CHUẨN BẮT BUỘC:
1. Ngôn ngữ sư phạm phù hợp ${profile.studentRoleLabel} (${profile.ageRange}), trình bày 1 cột nối tiếp (– GV:, – GV hỏi:, + HS:, – GV chốt:).
2. Cấm: bảng 2 cột, "HS dự kiến:", "- Dự kiến sản phẩm:", "Nhóm A/B/C", "HS yếu/kém", emoji, tự bịa tên HS/số liệu thi đua, và câu chốt sáo rỗng.
3. Phân hóa năng lực lồng ghép tự nhiên vào câu hỏi/gợi ý. ${params.includeHskt ? 'Có thể thêm 1 dòng ngắn "– HSKT:" phù hợp.' : 'TUYỆT ĐỐI KHÔNG thêm nội dung HSKT.'}
${isAct3Sub ? '4. Hoạt động 3 phải tổ chức đủ 4 bước rõ ràng: Bước 1. Khơi gợi và giao nhiệm vụ | Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ | Bước 3. Chia sẻ và báo cáo kết quả | Bước 4. Nhận xét và kết nối thực tế + – GV chốt:.' : ''}
${isAct4 ? '4. Hoạt động 4 phải giữ đủ 4.1. Cá nhân tự đánh giá | 4.2. Đánh giá theo tổ, nhóm | 4.3. Đánh giá chung của giáo viên | 4.4. Vận dụng | – GV chốt: | * Củng cố – kết nối (một dấu hoa thị *).' : ''}
5. Trả về JSON đúng schema { name, time, goal, procedure, expectedOutput }.`;
}

function buildCanonicalAllGradesShlPeriod(params: {
  grade: number;
  week: number;
  topicCleanTitle: string;
  periodIndex?: number;
  periodPPCT?: number | string;
  includeHskt?: boolean;
  approvedDbRecord?: Grade1ShlApprovedDbRecord | null;
}) {
  const { grade, week, topicCleanTitle, includeHskt } = params;
  const profile = getHdtnGradePedagogyProfile(grade);
  const pIndex = params.periodIndex || 1;
  const ppct = params.periodPPCT || (week - 1) * 3 + 3;
  const reflection2Lines = `${'.'.repeat(105)}\n${'.'.repeat(105)}`;

  const warmupsByGrade: Record<number, { title: string; script: string }> = {
    2: {
      title: 'Trò chơi "Truyền điện khen bạn"',
      script:
        '– GV: Nêu luật chơi ngắn gọn: HS ngồi theo vòng tròn tổ hoặc tại bàn, bạn đầu tiên nêu nhanh 1 việc làm tốt tuần qua rồi chỉ nhẹ sang bạn tiếp theo nối tiếp không trùng ý.\n' +
        '+ HS: Tham gia sôi nổi, nói nhanh những việc tốt như đi học đúng giờ, giúp đỡ bạn, giữ góc học tập gọn gàng.',
    },
    3: {
      title: 'Hoạt động "Mỗi tuần một câu chuyện đẹp"',
      script:
        '– GV: Mời 2–3 HS xung phong chia sẻ nhanh một việc làm ý nghĩa hoặc điều khiến em thấy vui nhất trong tuần học vừa qua.\n' +
        '+ HS: Lắng nghe bạn chia sẻ, vỗ tay cổ vũ và nêu cảm nhận ngắn gọn.',
    },
    4: {
      title: 'Trò chơi "Vòng tròn kết nối"',
      script:
        '– GV & Chi đội trưởng: Bắt nhịp cho cả lớp vỗ tay theo tiết tấu 1–2–3 và mời ngẫu nhiên 3 bạn nêu nhanh 1 điểm mạnh tuần qua của tổ mình.\n' +
        '+ HS: Phản xạ nhanh, chia sẻ tự tin, tạo không khí gắn kết trước khi vào sơ kết tuần.',
    },
    5: {
      title: 'Khởi động "Điểm tin Chi đội tuần qua"',
      script:
        '– GV & Ban chỉ huy Chi đội: Tổ chức điểm nhanh 3 tin vui/việc tốt nổi bật trong tuần của lớp dưới hình thức phát thanh mini 2 phút.\n' +
        '+ HS: Lắng nghe, hưởng ứng tích cực và bày tỏ mong muốn cho tiết sinh hoạt.',
    },
  };

  const warmupInfo = warmupsByGrade[grade] || warmupsByGrade[3];
  const act1 = {
    name: '1. Hoạt động 1: Mở đầu',
    time: '4 phút',
    goal: `Tạo tâm thế vui tươi, gắn kết cho ${profile.studentRoleLabel} trước khi bước vào giờ Sinh hoạt lớp tuần ${week}.`,
    procedure: sanitizeGrade1ShlProcedureText(
      `– GV: Giới thiệu hoạt động khởi động "${warmupInfo.title}" để mở đầu tiết Sinh hoạt lớp tuần ${week}.\n` +
        `${warmupInfo.script}\n` +
        '– GV hỏi: Cảm xúc của các em lúc này thế nào? Các em mong đợi điều gì nhất trong tiết Sinh hoạt lớp hôm nay?\n' +
        `+ HS: Thưa cô/thầy, em cảm thấy rất hào hứng và mong muốn cùng lớp sơ kết tuần ${week} và trao đổi về chủ đề "${topicCleanTitle}" ạ.\n` +
        `– GV chốt: Tinh thần vui tươi, tự tin của các em là khởi đầu rất tốt cho tiết Sinh hoạt lớp lớp ${grade} hôm nay.`,
      includeHskt
    ),
  };

  const act2Header = {
    name: '2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau (9 phút)',
    time: '',
    goal: '',
    procedure: '',
  };

  const selfManageActor = grade >= 4 ? 'Chi đội trưởng và các tổ trưởng' : grade === 3 ? 'Lớp trưởng và các tổ trưởng' : 'Các tổ trưởng (với sự hỗ trợ của GV)';
  const act21 = {
    name: '2.1. Sơ kết các hoạt động trong tuần',
    time: '5 phút',
    goal: `HS lớp ${grade} nắm được ưu điểm, những nội dung cần cố gắng trong tuần ${week} về nề nếp, học tập và phong trào.`,
    procedure: sanitizeGrade1ShlProcedureText(
      `– GV: Mời ${selfManageActor} báo cáo nhanh kết quả rèn luyện tuần ${week} theo các mặt: chuyên cần, học tập, giữ gìn vệ sinh và thực hiện nội quy lớp.\n` +
        '+ HS: Đại diện các tổ trình bày ngắn gọn, trung thực ưu điểm và điểm cần khắc phục của tổ mình; các bạn lắng nghe và giơ tay bổ sung.\n' +
        '– GV: Lắng nghe báo cáo, ghi nhận tinh thần trung thực, khích lệ những tiến bộ của từng tổ và nhắc nhở nhẹ nhàng những việc cần sửa.\n' +
        `– GV chốt: Tuần ${week}, cả lớp đã có nhiều cố gắng đáng ghi nhận; các em cần tiếp tục phát huy ưu điểm và cùng nhau khắc phục những điểm còn hạn chế.`,
      includeHskt
    ),
  };

  const act22 = {
    name: '2.2. Thảo luận và xây dựng kế hoạch tuần sau',
    time: '4 phút',
    goal: `HS lớp ${grade} cùng thảo luận, đề xuất giải pháp cụ thể để thực hiện tốt kế hoạch tuần ${Math.min(35, week + 1)}.`,
    procedure: sanitizeGrade1ShlProcedureText(
      `– GV: Nêu định hướng nhiệm vụ trọng tâm của trường, lớp trong tuần ${Math.min(35, week + 1)} và mời các tổ thảo luận nhanh 1–2 việc làm cụ thể.\n` +
        `+ HS: Trao đổi theo tổ trong 2 phút, thống nhất chỉ tiêu phấn đấu phù hợp cho lớp ${grade} (nề nếp học tập, giữ gìn lớp xanh – sạch – đẹp, giúp đỡ bạn).\n` +
        '– GV: Mời đại diện 2 tổ nêu cam kết thực hiện trước lớp và lấy biểu quyết đồng thuận của cả lớp.\n' +
        '+ HS: Cả lớp giơ tay biểu quyết nhất trí thực hiện kế hoạch tuần mới.\n' +
        `– GV chốt: Các em đã cùng nhau xây dựng được kế hoạch tuần ${Math.min(35, week + 1)} rất cụ thể, chúc các tổ thực hiện tốt cam kết của mình.`,
      includeHskt
    ),
  };

  const act3Header = {
    name: '3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút)',
    time: '',
    goal: '',
    procedure: '',
  };

  const approvedContentNote = params.approvedDbRecord?.activityContent
    ? ` (bám sát nội dung đã duyệt: ${params.approvedDbRecord.activityContent.slice(0, 180)})`
    : '';
  const act31 = {
    name: `3.1. Hoạt động 1: Trao đổi và thực hành theo chủ đề "${topicCleanTitle}"`,
    time: '10 phút',
    goal: `HS lớp ${grade} hiểu rõ ý nghĩa chủ đề "${topicCleanTitle}" và thực hành kĩ năng giao tiếp, xử lí tình huống phù hợp lứa tuổi ${profile.ageRange}.`,
    procedure: sanitizeGrade1ShlProcedureText(
      `Bước 1. Khơi gợi và giao nhiệm vụ\n` +
        `– GV: Giới thiệu trọng tâm sinh hoạt theo chủ đề Tuần ${week}: "${topicCleanTitle}"${approvedContentNote} và giao nhiệm vụ cho các nhóm 4 HS.\n` +
        'Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ\n' +
        `– GV: Hướng dẫn các nhóm thảo luận câu hỏi trọng tâm gắn với chủ đề "${topicCleanTitle}" và thực hành giải quyết tình huống thực tế của ${profile.studentRoleLabel}.\n` +
        '+ HS: Phân công nhóm trưởng, thư kí; trao đổi sôi nổi, ghi nhanh ý kiến ra bảng nhóm/nháp.\n' +
        'Bước 3. Chia sẻ và báo cáo kết quả\n' +
        '– GV: Mời đại diện 2–3 nhóm trình bày kết quả thảo luận hoặc sắm vai xử lí tình huống trước lớp; khuyến khích các nhóm khác đặt câu hỏi nhận xét.\n' +
        '+ HS: Trình bày rõ ràng, tự tin; lắng nghe và góp ý mang tính xây dựng cho nhóm bạn.\n' +
        'Bước 4. Nhận xét và kết nối thực tế\n' +
        '– GV: Nhận xét nội dung chia sẻ, khen ngợi những cách xử lí tinh tế, sáng tạo và liên hệ trực tiếp với nếp sống hằng ngày của lớp.\n' +
        `– GV chốt: Qua trao đổi và thực hành, các em đã hiểu rõ hơn cách vận dụng chủ đề "${topicCleanTitle}" vào cuộc sống hằng ngày.` +
        (includeHskt
          ? '\n– HSKT: Tham gia cùng nhóm với nhiệm vụ vừa sức (chỉ tranh, nêu 1 ý ngắn hoặc thực hiện động tác đồng hành cùng bạn).'
          : ''),
      includeHskt
    ),
  };

  const act32 = {
    name: `3.2. Hoạt động 2: Rèn luyện và cam kết hành động gắn với "${topicCleanTitle}"`,
    time: '7 phút',
    goal: `Củng cố kĩ năng thực hành và giúp HS lớp ${grade} tự xác định việc làm cụ thể ngay tại lớp học và gia đình.`,
    procedure: sanitizeGrade1ShlProcedureText(
      'Bước 1. Khơi gợi và giao nhiệm vụ\n' +
        `– GV: Giao nhiệm vụ cá nhân/cặp đôi: mỗi HS viết hoặc chia sẻ nhanh 1 việc làm thiết thực bản thân sẽ thực hiện liên quan đến "${topicCleanTitle}".\n` +
        'Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ\n' +
        '+ HS: Suy nghĩ, ghi nhanh vào thẻ nhắc việc/giấy nháp hoặc trao đổi với bạn cùng bàn trong 2 phút.\n' +
        'Bước 3. Chia sẻ và báo cáo kết quả\n' +
        '– GV: Mời 3–4 HS đại diện đọc to việc làm mình chọn và dán/gắn lên góc thi đua của lớp.\n' +
        '+ HS: Đọc rõ việc làm cam kết của mình; cả lớp lắng nghe và cổ vũ.\n' +
        'Bước 4. Nhận xét và kết nối thực tế\n' +
        '– GV: Khích lệ tinh thần tự giác, nhấn mạnh việc biến cam kết thành hành động nhỏ mỗi ngày.\n' +
        `– GV chốt: Mỗi việc làm tốt của từng cá nhân sẽ góp phần xây dựng tập thể lớp ${grade} ngày càng tiến bộ và thân thiện.`,
      includeHskt
    ),
  };

  const act4 = {
    name: '4. Hoạt động 4: Đánh giá – Vận dụng',
    time: '5 phút',
    goal: `HS lớp ${grade} tự đánh giá, đánh giá đồng đẳng trong tổ theo Thông tư 27 và xác định việc vận dụng ở nhà, ở trường.`,
    procedure: sanitizeGrade1ShlProcedureText(
      '4.1. Cá nhân tự đánh giá\n' +
        `– GV: Hướng dẫn HS lớp ${grade} tự đánh giá mức độ tham gia và thực hiện yêu cầu của chủ đề "${topicCleanTitle}" theo 3 mức:\n` +
        '  + Tốt: Thực hiện đầy đủ, tự giác và chia sẻ tích cực các yêu cầu của bài.\n' +
        '  + Đạt: Thực hiện được các yêu cầu chính nhưng cần duy trì đều đặn hơn.\n' +
        '  + Cần cố gắng: Cần chủ động hơn trong thực hành và nhờ thầy cô, bạn bè hỗ trợ khi cần.\n' +
        '+ HS: Tự đối chiếu hành vi của bản thân và giơ thẻ/biểu quyết mức đánh giá phù hợp.\n' +
        '4.2. Đánh giá theo tổ, nhóm\n' +
        '– GV: Hướng dẫn các tổ trưởng điều hành thành viên trong tổ nhận xét nhanh mức độ hợp tác, tinh thần trách nhiệm của nhau.\n' +
        '+ HS: Nhận xét bạn nhẹ nhàng, trung thực và mang tính khích lệ.\n' +
        '4.3. Đánh giá chung của giáo viên\n' +
        '– GV: Tổng hợp kết quả tự đánh giá và đánh giá theo tổ; khen ngợi tinh thần tự quản, ý thức trách nhiệm của cả lớp trong giờ sinh hoạt.\n' +
        '4.4. Vận dụng\n' +
        `– GV: Dặn dò HS tiếp tục thực hành các nội dung gắn với "${topicCleanTitle}" ở nhà và ở trường, tuần sau chia sẻ lại kết quả với lớp.\n` +
        '+ HS: Lắng nghe và ghi nhớ nhiệm vụ vận dụng.\n' +
        '– GV chốt: Các em hãy kiên trì rèn luyện những thói quen tốt đã thống nhất hôm nay để mỗi ngày đến lớp đều thật ý nghĩa.\n' +
        '* Củng cố – kết nối\n' +
        '– GV hỏi: "Điều tâm đắc nhất các em mang về sau giờ Sinh hoạt lớp hôm nay là gì?"\n' +
        `+ HS: "Em nhớ nhất nội dung '${topicCleanTitle}' và sẽ thực hiện tốt kế hoạch tuần mới của lớp ạ!"\n` +
        `– GV: Cả lớp cùng nhắc khẩu hiệu thi đua: "${profile.closingSlogan}" và dọn gọn góc học tập.`,
      includeHskt
    ),
  };

  const orderedActivities = [act1, act2Header, act21, act22, act3Header, act31, act32, act4];
  const act2Merged = {
    name: '2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau',
    time: '9 phút',
    goal: `${act21.goal} ${act22.goal}`,
    procedure: `${act21.name} (${act21.time})\n${act21.procedure}\n\n${act22.name} (${act22.time})\n${act22.procedure}`,
  };
  const act3Merged = {
    name: '3. Hoạt động 3: Sinh hoạt theo chủ đề',
    time: '17 phút',
    goal: `${act31.goal} ${act32.goal}`,
    procedure: `${act31.name} (${act31.time})\n${act31.procedure}\n\n${act32.name} (${act32.time})\n${act32.procedure}`,
  };

  return {
    periodIndex: pIndex,
    periodPPCT: ppct,
    periodTitle: `Tiết ${pIndex} – Sinh hoạt lớp: ${topicCleanTitle}`,
    duration: '35 phút',
    orderedActivities,
    warmupGoal: act1.goal,
    warmupTime: act1.time,
    warmupProcedure: act1.procedure,
    explorationGoal: act2Merged.goal,
    explorationTime: act2Merged.time,
    explorationProcedure: act2Merged.procedure,
    practiceGoal: act3Merged.goal,
    practiceTime: act3Merged.time,
    practiceProcedure: act3Merged.procedure,
    applicationGoal: act4.goal,
    applicationTime: act4.time,
    applicationProcedure: act4.procedure,
    activities: {
      warmup: act1,
      exploration: act2Merged,
      practice: act3Merged,
      application: act4,
    },
    reflection: reflection2Lines,
  };
}

export function buildHdtnShlFallbackPlan(params: {
  grade?: number | string;
  week?: number | string;
  topic?: string;
  message?: string;
  includeHskt?: boolean;
  schoolName?: string;
  schoolYear?: string;
  periodPPCT?: number | string;
  approvedDbRecord?: Grade1ShlApprovedDbRecord | null;
}) {
  const grade = clampHdtnGrade(params.grade);
  if (grade === 1) {
    return buildGrade1ShlFallbackPlan(params);
  }

  const week = Math.max(1, Math.min(35, Number(params.week) || 1));
  const includeHskt = Boolean(params.includeHskt);
  const book = getHdtnOfficialBookInfo(grade);
  const profile = getHdtnGradePedagogyProfile(grade);
  const topicCleanTitle = cleanHdtnTitle(
    String(params.approvedDbRecord?.activityTitle || params.topic || ''),
    `Sinh hoạt theo chủ đề tuần ${week}`
  );
  const period = buildCanonicalAllGradesShlPeriod({
    grade,
    week,
    topicCleanTitle,
    periodIndex: 1,
    periodPPCT: params.periodPPCT,
    includeHskt,
    approvedDbRecord: params.approvedDbRecord,
  });

  const specializedCompetence = [
    `Tự đánh giá được kết quả rèn luyện, học tập của bản thân và tham gia xây dựng kế hoạch tuần mới phù hợp năng lực ${profile.studentRoleLabel}.`,
    `Thực hiện được các hoạt động trao đổi, thực hành kĩ năng gắn với chủ đề "${topicCleanTitle}" trong tiết Sinh hoạt lớp tuần ${week}.`,
    'Chủ động vận dụng những điều đã trao đổi vào sinh hoạt hằng ngày tại lớp, tại trường và gia đình.',
  ];
  const generalCompetence = [
    `Tự chủ và tự học: Tự giác tự đánh giá bản thân, biết nhận lỗi/sửa lỗi và chủ động chuẩn bị cho tuần học mới.`,
    `Giao tiếp và hợp tác: Mạnh dạn báo cáo, lắng nghe bạn góp ý lịch sự và phối hợp nhịp nhàng khi làm việc nhóm.`,
    `Giải quyết vấn đề và sáng tạo: Đề xuất được giải pháp thiết thực cho nề nếp tổ, lớp và các tình huống gắn với chủ đề tuần.`,
  ];
  const qualities = [
    'Trách nhiệm: Có ý thức giữ gìn nề nếp tập thể, hoàn thành nhiệm vụ được phân công.',
    'Trung thực: Thẳng thắn, khách quan khi tự đánh giá và nhận xét bạn.',
    'Nhân ái: Tôn trọng, khích lệ và sẵn sàng giúp đỡ bạn bè cùng tiến bộ.',
    'Chăm chỉ: Tích cực tham gia thảo luận và rèn luyện theo kế hoạch tuần mới.',
  ];

  const equipmentTeacher = [
    `SGK (${book.sgkId}) & SGV (${book.sgvId}) Hoạt động trải nghiệm ${grade} – Kết nối tri thức với cuộc sống (Tuần ${week}).`,
    'Sổ theo dõi thi đua của lớp, phiếu/thẻ thảo luận nhóm hoặc bảng phụ ghi kế hoạch tuần.',
    ...(includeHskt ? ['Thẻ gợi ý trực quan hỗ trợ học sinh khuyết tật tham gia cùng nhóm.'] : []),
  ];
  const equipmentStudents = [
    `SGK Hoạt động trải nghiệm ${grade} (Kết nối tri thức với cuộc sống), vở/nháp hoặc thẻ tự đánh giá.`,
    `Trang phục gọn gàng theo quy định${grade >= 4 ? ' (khăn quàng đỏ đối với Đội viên)' : ''}.`,
  ];

  const reflection2Lines = `${'.'.repeat(105)}\n${'.'.repeat(105)}`;
  const fullPlan: any = {
    title: `Sinh hoạt lớp: ${topicCleanTitle}`,
    subject: 'Hoạt động trải nghiệm',
    grade,
    textbook: 'Kết nối tri thức với cuộc sống',
    schoolName: params.schoolName || '',
    schoolYear: params.schoolYear || '2026-2027',
    week,
    periodPPCT: period.periodPPCT,
    duration: '1 tiết (35 phút)',
    totalPeriods: 1,
    currentPeriodIndex: 1,
    hdtnType: 'SHL',
    activityTypeName: 'Sinh hoạt lớp',
    specializedCompetence,
    generalCompetence,
    qualities,
    ...(includeHskt
      ? {
          hasHsktRequest: true,
          disabledStudents: [
            'Tham gia hoạt động nhóm cùng bạn với nhiệm vụ ngắn gọn, phù hợp khả năng dưới sự khích lệ trực tiếp của GV.',
          ],
        }
      : {}),
    objectives: {
      specializedCompetence,
      generalCompetence,
      qualities,
      ...(includeHskt
        ? {
            disabledStudents: [
              'Tham gia hoạt động nhóm cùng bạn với nhiệm vụ ngắn gọn, phù hợp khả năng dưới sự khích lệ trực tiếp của GV.',
            ],
          }
        : {}),
    },
    equipmentTeacher,
    equipmentStudents,
    teacherEquipment: equipmentTeacher,
    studentEquipment: equipmentStudents,
    teachingEquipment: {
      teacher: equipmentTeacher,
      students: equipmentStudents,
    },
    orderedActivities: period.orderedActivities,
    warmupGoal: period.warmupGoal,
    warmupTime: period.warmupTime,
    warmupProcedure: period.warmupProcedure,
    explorationGoal: period.explorationGoal,
    explorationTime: period.explorationTime,
    explorationProcedure: period.explorationProcedure,
    practiceGoal: period.practiceGoal,
    practiceTime: period.practiceTime,
    practiceProcedure: period.practiceProcedure,
    applicationGoal: period.applicationGoal,
    applicationTime: period.applicationTime,
    applicationProcedure: period.applicationProcedure,
    activities: period.activities,
    periods: [period],
    reflection: reflection2Lines,
    postLessonReflection: reflection2Lines,
  };

  return {
    reply:
      `Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp ${grade} – Sinh hoạt lớp Tuần ${week} (${topicCleanTitle}) bám sát ${book.textbookTitle} và định hướng SGV ${grade} (${book.sgvId}).` +
      (!params.approvedDbRecord
        ? ` (Lưu ý theo quy định nguồn: kho nội bộ chưa lưu bản chụp từng trang SGV in Lớp ${grade} Tuần ${week}; nếu cần đối chiếu nguyên văn từng chữ trên trang SGV, thầy/cô có thể tải ảnh trang SGV Tuần ${week} lên hệ thống.)`
        : ''),
    actionMode: 'create_full_plan',
    summaryLabel: `KHBD HĐTN ${grade} – Sinh hoạt lớp Tuần ${week}`,
    integrationSummaryTag: null,
    fullPlan,
    operations: [],
  };
}

export function verifyAndEnforceHdtnShlPlan(
  plan: any,
  options: {
    grade?: number | string;
    week?: number | string;
    topic?: string;
    message?: string;
    hdtnType?: string;
    includeHskt?: boolean;
    includeIntegration?: boolean;
    hasUploadedImages?: boolean;
    approvedDbRecord?: Grade1ShlApprovedDbRecord | null;
  }
): any {
  if (!plan || typeof plan !== 'object') return plan;
  const grade = clampHdtnGrade(options.grade ?? plan.grade ?? 1);
  if (grade === 1) {
    return verifyAndEnforceGrade1ShlPlan(plan, { ...options, grade: 1 });
  }

  const week = Math.max(1, Math.min(35, Number(options.week ?? plan.week ?? 1) || 1));
  const includeHskt = Boolean(options.includeHskt);
  const reflection2Lines = `${'.'.repeat(105)}\n${'.'.repeat(105)}`;
  const book = getHdtnOfficialBookInfo(grade);
  const topicCleanTitle = cleanHdtnTitle(
    String(options.topic || plan.title || ''),
    `Sinh hoạt theo chủ đề tuần ${week}`
  );
  const fb = buildHdtnShlFallbackPlan({
    grade,
    week,
    topic: topicCleanTitle,
    message: options.message,
    includeHskt,
    schoolName: plan.schoolName,
    schoolYear: plan.schoolYear,
    periodPPCT: plan.periodPPCT,
    approvedDbRecord: options.approvedDbRecord,
  }).fullPlan;

  const sanitizePeriod = (rawPeriod: any, pIndex: number) => {
    const canonical = buildCanonicalAllGradesShlPeriod({
      grade,
      week,
      topicCleanTitle,
      periodIndex: pIndex,
      periodPPCT: rawPeriod?.periodPPCT || plan.periodPPCT || (week - 1) * 3 + 3,
      includeHskt,
      approvedDbRecord: options.approvedDbRecord,
    });
    const rawOrd: any[] = Array.isArray(rawPeriod?.orderedActivities) ? rawPeriod.orderedActivities : [];
    const hasValidCore =
      rawOrd.some((a) => /^1\./.test(String(a?.name || '')) && String(a?.procedure || '').trim().length >= 80) &&
      rawOrd.some((a) => /^2\.1/.test(String(a?.name || '')) && String(a?.procedure || '').trim().length >= 80) &&
      rawOrd.some((a) => /^3\.1/.test(String(a?.name || '')) && /Bước\s*1[\s\S]*Bước\s*2[\s\S]*Bước\s*3[\s\S]*Bước\s*4/i.test(String(a?.procedure || ''))) &&
      rawOrd.some((a) => /^4\./.test(String(a?.name || '')) && /4\.1[\s\S]*4\.2[\s\S]*4\.3[\s\S]*4\.4/i.test(String(a?.procedure || '')));

    if (!hasValidCore) {
      return canonical;
    }

    const cleanedOrd = rawOrd.map((act) => {
      const name = String(act?.name || '').replace(/\*\*/g, '').trim();
      const proc = sanitizeGrade1ShlProcedureText(String(act?.procedure || ''), includeHskt);
      const isHeadingOnly =
        (/^2\.\s*Hoạt động 2/i.test(name) || /^3\.\s*Hoạt động 3/i.test(name)) &&
        !proc;
      if (isHeadingOnly) {
        return { name, time: '', goal: '', procedure: '' };
      }
      let finalProc = proc;
      if (/^4\./.test(name) && !finalProc.includes('* Củng cố – kết nối')) {
        const profile = getHdtnGradePedagogyProfile(grade);
        finalProc +=
          `\n* Củng cố – kết nối\n` +
          `– GV hỏi: "Điều tâm đắc nhất các em nhớ sau giờ Sinh hoạt lớp hôm nay là gì?"\n` +
          `+ HS: "Thưa cô/thầy là nội dung '${topicCleanTitle}' và kế hoạch tuần mới của lớp ạ!"\n` +
          `– GV: Cả lớp cùng nhắc khẩu hiệu thi đua: "${profile.closingSlogan}" và thu dọn gọn đồ dùng.`;
      }
      if (finalProc && !/–\s*GV\s*chốt\s*:/i.test(finalProc)) {
        finalProc += `\n– GV chốt: Các em hãy ghi nhớ và thực hiện tốt nội dung "${topicCleanTitle}" trong tuần mới nhé.`;
      }
      return {
        name,
        time: String(act?.time || '5 phút').trim(),
        goal: String(act?.goal || '').replace(/^(?:a\.\s*)?Mục tiêu\s*:\s*/i, '').trim(),
        procedure: finalProc,
        expectedOutput: act?.expectedOutput,
      };
    });

    const act1 = cleanedOrd.find((a) => /^1\./.test(a.name)) || canonical.activities.warmup;
    const act21 = cleanedOrd.find((a) => /^2\.1/.test(a.name));
    const act22 = cleanedOrd.find((a) => /^2\.2/.test(a.name));
    const act3Subs = cleanedOrd.filter((a) => /^3\.\d+/.test(a.name));
    const act4 = cleanedOrd.find((a) => /^4\./.test(a.name)) || canonical.activities.application;
    const act2Merged = {
      name: '2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau',
      time: '9 phút',
      goal: [act21?.goal, act22?.goal].filter(Boolean).join(' ') || canonical.explorationGoal,
      procedure: [act21, act22].filter(Boolean).map((a) => `${a!.name} (${a!.time})\n${a!.procedure}`).join('\n\n') || canonical.explorationProcedure,
    };
    const act3Merged = {
      name: '3. Hoạt động 3: Sinh hoạt theo chủ đề',
      time: '17 phút',
      goal: act3Subs.map((a) => a.goal).filter(Boolean).join(' ') || canonical.practiceGoal,
      procedure: act3Subs.map((a) => `${a.name} (${a.time})\n${a.procedure}`).join('\n\n') || canonical.practiceProcedure,
    };

    return {
      ...rawPeriod,
      periodIndex: pIndex,
      periodPPCT: rawPeriod?.periodPPCT || canonical.periodPPCT,
      periodTitle: `Tiết ${pIndex} – Sinh hoạt lớp: ${topicCleanTitle}`,
      duration: '35 phút',
      orderedActivities: cleanedOrd,
      warmupGoal: act1.goal,
      warmupTime: act1.time,
      warmupProcedure: act1.procedure,
      explorationGoal: act2Merged.goal,
      explorationTime: act2Merged.time,
      explorationProcedure: act2Merged.procedure,
      practiceGoal: act3Merged.goal,
      practiceTime: act3Merged.time,
      practiceProcedure: act3Merged.procedure,
      applicationGoal: act4.goal,
      applicationTime: act4.time,
      applicationProcedure: act4.procedure,
      activities: {
        warmup: act1,
        exploration: act2Merged,
        practice: act3Merged,
        application: act4,
      },
      reflection: reflection2Lines,
    };
  };

  const isAll3Mode =
    String(options.hdtnType || plan.hdtnType || '').toLowerCase() === 'all' ||
    (Array.isArray(plan.periods) && plan.periods.length >= 3);

  if (isAll3Mode) {
    const rawPeriods: any[] = Array.isArray(plan.periods) ? plan.periods : [];
    const fallbackAll =
      rawPeriods.length < 3
        ? buildAllGradesHdtnFallbackPlan({
            grade,
            week,
            topic: options.topic || plan.title,
            message: options.message,
            hdtnType: 'all',
            includeHskt,
            includeIntegration: options.includeIntegration,
            schoolName: plan.schoolName,
            schoolYear: plan.schoolYear,
            periodPPCT: plan.periodPPCT,
            approvedShlDbRecord: options.approvedDbRecord,
          }).fullPlan
        : null;

    let basePeriods: any[];
    if (rawPeriods.length >= 3) {
      basePeriods = rawPeriods;
    } else {
      const fbPeriods: any[] = Array.isArray(fallbackAll?.periods) ? fallbackAll.periods : [];
      const existingP1 = rawPeriods.find((p) => Number(p?.periodIndex) === 1);
      const existingP2 = rawPeriods.find((p) => Number(p?.periodIndex) === 2);
      const existingP3 = rawPeriods.find((p) => Number(p?.periodIndex) === 3);
      const p1LookShl = existingP1 && /sinh\s*hoạt\s*lớp|sơ\s*kết\s*tuần/i.test(`${existingP1.periodTitle || ''} ${JSON.stringify(existingP1.orderedActivities || [])}`);
      const p1LookShdc = existingP1 && /chào\s*cờ|dưới\s*cờ|khai\s*giảng/i.test(`${existingP1.periodTitle || ''} ${JSON.stringify(existingP1.orderedActivities || [])}`);
      basePeriods = [
        p1LookShdc ? existingP1 : (fbPeriods[0] || existingP1),
        existingP2 || (!p1LookShl && !p1LookShdc && existingP1 ? { ...existingP1, periodIndex: 2 } : fbPeriods[1]),
        existingP3 || (p1LookShl ? { ...existingP1, periodIndex: 3 } : fbPeriods[2]),
      ].filter(Boolean);
    }

    const updatedPeriods = basePeriods.map((p: any, idx: number) =>
      idx === 2 || Number(p?.periodIndex) === 3 ? sanitizePeriod(p, 3) : p
    );

    const outAll: any = {
      ...plan,
      grade,
      week,
      hdtnType: 'ALL',
      activityTypeName: 'Cả 3 loại hình (3 tiết)',
      totalPeriods: 3,
      totalLessonPeriods: 3,
      duration: '3 tiết (105 phút)',
      periods: updatedPeriods,
      reflection: reflection2Lines,
      postLessonReflection: reflection2Lines,
    };
    if (!includeHskt) {
      delete outAll.disabledStudents;
      delete outAll.hasHsktRequest;
      if (outAll.objectives) delete outAll.objectives.disabledStudents;
    }
    if (!options.includeIntegration) {
      outAll.digitalIntegration = '';
      outAll.digitalIntegrationNotes = '';
    }
    return outAll;
  }

  if (!includeHskt) {
    delete plan.disabledStudents;
    delete plan.hasHsktRequest;
    if (plan.objectives) delete plan.objectives.disabledStudents;
  } else {
    plan.hasHsktRequest = true;
    if (!Array.isArray(plan.disabledStudents) || plan.disabledStudents.length === 0) {
      plan.disabledStudents = fb.disabledStudents;
    }
  }
  if (!options.includeIntegration) {
    plan.digitalIntegration = '';
    plan.digitalIntegrationNotes = '';
  }
  delete plan.realLifeConnection;

  const targetP = Array.isArray(plan.periods) && plan.periods.length > 0 ? plan.periods[0] : plan;
  const sanitizedPeriod = sanitizePeriod(targetP, 1);

  const cleanList = (arr: any, fallback: string[]) => {
    const cleaned = Array.isArray(arr)
      ? arr
          .map((x: any) => sanitizeGrade1ShlProcedureText(String(x || ''), includeHskt))
          .filter((x: string) => Boolean(x) && x !== '.' && !/hoạt động trải nghiệm 1/i.test(x))
      : [];
    return cleaned.length > 0 ? cleaned : fallback;
  };

  const specializedCompetence = cleanList(plan.specializedCompetence || plan.objectives?.specializedCompetence, fb.specializedCompetence);
  const generalCompetence = cleanList(plan.generalCompetence || plan.objectives?.generalCompetence, fb.generalCompetence);
  const qualities = cleanList(plan.qualities || plan.objectives?.qualities, fb.qualities);
  let equipmentTeacher = cleanList(plan.teacherEquipment || plan.equipmentTeacher || plan.teachingEquipment?.teacher, fb.equipmentTeacher);
  if (!includeHskt) {
    equipmentTeacher = equipmentTeacher.filter((item: string) => !/khuyết tật|hskt/i.test(item));
  }
  const equipmentStudents = cleanList(plan.studentEquipment || plan.equipmentStudents || plan.teachingEquipment?.students, fb.equipmentStudents);

  if (!equipmentTeacher.some((item: string) => item.includes(book.sgkId) || item.includes(book.sgvId))) {
    equipmentTeacher = [fb.equipmentTeacher[0], ...equipmentTeacher.slice(1)];
  }

  return {
    ...plan,
    title: `Sinh hoạt lớp: ${topicCleanTitle}`,
    subject: 'Hoạt động trải nghiệm',
    grade,
    textbook: 'Kết nối tri thức với cuộc sống',
    week,
    duration: '1 tiết (35 phút)',
    totalPeriods: 1,
    currentPeriodIndex: 1,
    hdtnType: 'SHL',
    activityTypeName: 'Sinh hoạt lớp',
    specializedCompetence,
    generalCompetence,
    qualities,
    objectives: {
      specializedCompetence,
      generalCompetence,
      qualities,
      ...(includeHskt ? { disabledStudents: plan.disabledStudents } : {}),
    },
    equipmentTeacher,
    equipmentStudents,
    teacherEquipment: equipmentTeacher,
    studentEquipment: equipmentStudents,
    teachingEquipment: {
      teacher: equipmentTeacher,
      students: equipmentStudents,
    },
    orderedActivities: sanitizedPeriod.orderedActivities,
    warmupGoal: sanitizedPeriod.warmupGoal,
    warmupTime: sanitizedPeriod.warmupTime,
    warmupProcedure: sanitizedPeriod.warmupProcedure,
    explorationGoal: sanitizedPeriod.explorationGoal,
    explorationTime: sanitizedPeriod.explorationTime,
    explorationProcedure: sanitizedPeriod.explorationProcedure,
    practiceGoal: sanitizedPeriod.practiceGoal,
    practiceTime: sanitizedPeriod.practiceTime,
    practiceProcedure: sanitizedPeriod.practiceProcedure,
    applicationGoal: sanitizedPeriod.applicationGoal,
    applicationTime: sanitizedPeriod.applicationTime,
    applicationProcedure: sanitizedPeriod.applicationProcedure,
    activities: sanitizedPeriod.activities,
    periods: [sanitizedPeriod],
    reflection: reflection2Lines,
    postLessonReflection: reflection2Lines,
  };
}

/**
 * Fallback tổng hợp Hoạt động trải nghiệm cho TẤT CẢ Lớp 1–5 và cả 4 chế độ (shdc | hdgdtcd | shl | all).
 * - Lớp 1: giữ nguyên 100% logic đã duyệt của Lớp 1.
 * - Lớp 2–5: tạo cấu trúc chuẩn từng loại hình tiết (và gộp 3 tiết khi chọn 'all').
 */
export function buildAllGradesHdtnFallbackPlan(params: {
  grade?: number | string;
  week?: number | string;
  topic?: string;
  message?: string;
  hdtnType?: string;
  totalPeriods?: number;
  includeHskt?: boolean;
  includeIntegration?: boolean;
  schoolName?: string;
  schoolYear?: string;
  periodPPCT?: number | string;
  approvedShlDbRecord?: Grade1ShlApprovedDbRecord | null;
}) {
  const grade = clampHdtnGrade(params.grade);
  const week = Math.max(1, Math.min(35, Number(params.week) || 1));
  const includeHskt = Boolean(params.includeHskt);
  const includeIntegration = Boolean(params.includeIntegration);
  const kind = normalizeHdtnSelectedType(params.hdtnType, params.topic, params.message);

  if (grade === 1) {
    if (kind === 'shdc') {
      const shdcPlan = buildAuthenticHdtnShdcPlanAllGrades({
        grade: 1,
        week,
        topic: params.topic,
        textbook: 'Kết nối tri thức với cuộc sống',
        schoolName: params.schoolName,
        schoolYear: params.schoolYear,
        includeHskt,
      });
      return {
        reply: `Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 – Sinh hoạt dưới cờ Tuần ${week} theo đúng Sách giáo viên Hoạt động trải nghiệm 1 (KNTT).`,
        actionMode: 'create_full_plan',
        summaryLabel: `KHBD HĐTN 1 – Sinh hoạt dưới cờ Tuần ${week}`,
        integrationSummaryTag: null,
        fullPlan: shdcPlan,
        operations: [],
      };
    }
    if (kind === 'shl') {
      return buildGrade1ShlFallbackPlan({
        week,
        topic: params.topic,
        message: params.message,
        includeHskt,
        schoolName: params.schoolName,
        schoolYear: params.schoolYear,
        periodPPCT: params.periodPPCT,
        approvedDbRecord: params.approvedShlDbRecord,
      });
    }
    if (
      kind === 'hdgdtcd' &&
      isGrade1Bai2NhungViecNenLam({
        grade: 1,
        subject: 'Hoạt động trải nghiệm',
        week,
        topic: params.topic,
        message: params.message,
        hdtnType: params.hdtnType,
      })
    ) {
      const bai2Plan = buildGrade1Bai2NhungViecNenLamPlan({
        includeHskt,
        integrationNotes: '',
        schoolName: params.schoolName,
        schoolYear: params.schoolYear,
        periodPPCT: params.periodPPCT,
      });
      return {
        reply:
          'Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 – Sinh hoạt chủ đề: Bài 2: Những việc nên làm trong giờ học, giờ chơi (SGK trang 9 – Kết nối tri thức với cuộc sống) theo đúng chuẩn Công văn 2345.',
        actionMode: 'create_full_plan',
        summaryLabel: 'Hoàn thiện KHBD HĐTN 1 – Bài 2 (SGK trang 9)',
        integrationSummaryTag: null,
        fullPlan: bai2Plan,
        operations: [],
      };
    }
    const g1Fallback = buildGrade1HdtnFallbackPlan({
      week,
      topic: params.topic,
      message: params.message,
      hdtnType: params.hdtnType,
      totalPeriods: params.totalPeriods,
      includeHskt,
    });
    if (kind === 'hdgdtcd' && g1Fallback?.fullPlan) {
      g1Fallback.fullPlan = verifyAndEnforceHdtnShcdPlan(g1Fallback.fullPlan, {
        grade: 1,
        week,
        topic: params.topic,
        message: params.message,
        hdtnType: params.hdtnType,
        includeHskt,
        includeIntegration,
      });
    }
    if (kind === 'all' && g1Fallback?.fullPlan) {
      g1Fallback.fullPlan = verifyAndEnforceHdtnShcdPlan(g1Fallback.fullPlan, {
        grade: 1,
        week,
        topic: params.topic,
        message: params.message,
        hdtnType: 'all',
        includeHskt,
        includeIntegration,
      });
      g1Fallback.fullPlan = verifyAndEnforceGrade1ShlPlan(g1Fallback.fullPlan, {
        grade: 1,
        week,
        topic: params.topic,
        message: params.message,
        hdtnType: 'all',
        includeHskt,
        includeIntegration,
        approvedDbRecord: params.approvedShlDbRecord,
      });
    }
    return g1Fallback;
  }

  // Lớp 2–5
  const book = getHdtnOfficialBookInfo(grade);
  const profile = getHdtnGradePedagogyProfile(grade);
  const cleanTopic = cleanHdtnTitle(String(params.topic || ''), `Chủ đề tuần ${week}`);

  if (kind === 'shdc') {
    const shdcPlan = buildAuthenticHdtnShdcPlanAllGrades({
      grade,
      week,
      topic: params.topic,
      textbook: 'Kết nối tri thức với cuộc sống',
      schoolName: params.schoolName,
      schoolYear: params.schoolYear,
      includeHskt,
    });
    return {
      reply: `Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp ${grade} – Sinh hoạt dưới cờ Tuần ${week} theo ${book.textbookTitle} (${book.sgkId} / ${book.sgvId}).`,
      actionMode: 'create_full_plan',
      summaryLabel: `KHBD HĐTN ${grade} – Sinh hoạt dưới cờ Tuần ${week}`,
      integrationSummaryTag: null,
      fullPlan: shdcPlan,
      operations: [],
    };
  }

  if (kind === 'shl') {
    return buildHdtnShlFallbackPlan({
      grade,
      week,
      topic: params.topic,
      message: params.message,
      includeHskt,
      schoolName: params.schoolName,
      schoolYear: params.schoolYear,
      periodPPCT: params.periodPPCT,
      approvedDbRecord: params.approvedShlDbRecord,
    });
  }

  // Tạo tiết 2 HĐGD theo chủ đề cho Lớp 2–5
  const act1 = {
    name: '1. Hoạt động Mở đầu',
    time: '4 phút',
    goal: `Tạo hứng thú và kết nối kinh nghiệm thực tế của ${profile.studentRoleLabel} vào chủ đề "${cleanTopic}".`,
    procedure:
      `– GV: Tổ chức trò chơi khởi động nhanh hoặc đặt câu hỏi gợi mở gắn với trải nghiệm thực tế của HS lớp ${grade} về "${cleanTopic}".\n` +
      '+ HS: Tham gia sôi nổi, chia sẻ hiểu biết hoặc trải nghiệm ngắn gọn của bản thân trước lớp.\n' +
      `– GV chốt: Các em đã có những chia sẻ rất thực tế; hôm nay lớp mình cùng tìm hiểu và thực hành chủ đề "${cleanTopic}".`,
  };
  const act2 = {
    name: '2. Hoạt động Hình thành kiến thức mới',
    time: '10 phút',
    goal: `HS lớp ${grade} khám phá nội dung trọng tâm của chủ đề "${cleanTopic}" thông qua quan sát học liệu SGK và thảo luận nhóm.`,
    procedure:
      `– GV: Giao nhiệm vụ cho các nhóm 4 HS quan sát tranh/tình huống trong ${book.textbookTitle} (Tuần ${week}) và trả lời câu hỏi gợi mở.\n` +
      `+ HS: Thảo luận nhóm, xác định các biểu hiện/cách làm phù hợp theo yêu cầu của chủ đề "${cleanTopic}".\n` +
      '– GV: Mời đại diện 2–3 nhóm trình bày kết quả thảo luận; hướng dẫn các nhóm nhận xét, bổ sung cho nhau.\n' +
      '+ HS: Trình bày rõ ràng, lắng nghe và góp ý cho bạn.\n' +
      `– GV chốt: Qua hoạt động khám phá, các em đã nắm được những việc cần làm và thái độ phù hợp với chủ đề "${cleanTopic}".`,
  };
  const act3 = {
    name: '3. Hoạt động Luyện tập, thực hành',
    time: '16 phút',
    goal: `HS lớp ${grade} thực hành xử lí tình huống, chia sẻ kinh nghiệm và rèn kĩ năng gắn với chủ đề "${cleanTopic}".`,
    procedure:
      'a) Chia sẻ và thực hành xử lí tình huống theo nhóm (9 phút)\n' +
      `– GV: Nêu tình huống thực tế gần gũi với ${profile.studentRoleLabel} liên quan đến "${cleanTopic}" và yêu cầu các nhóm thảo luận phương án ứng xử/giải quyết.\n` +
      '+ HS: Thảo luận trong nhóm, phân vai thực hành đóng vai xử lí tình huống.\n' +
      '– GV: Mời 2 nhóm thể hiện trước lớp và đặt câu hỏi để cả lớp nhận xét tính hợp lí của từng cách giải quyết.\n' +
      '+ HS: Quan sát bạn đóng vai, nêu ý kiến nhận xét và đề xuất thêm phương án phù hợp.\n' +
      `– GV chốt: Trước mỗi tình huống thực tế, các em cần bình tĩnh suy xét và chọn cách ứng xử an toàn, thân thiện và có trách nhiệm.\n` +
      'b) Thực hành xây dựng sản phẩm/cam kết nhóm (7 phút)\n' +
      `– GV: Hướng dẫn các tổ/nhóm tóm tắt 3 việc làm thiết thực nhất cho chủ đề "${cleanTopic}" ra bảng nhóm hoặc sơ đồ tư duy đơn giản.\n` +
      '+ HS: Hợp tác hoàn thành sản phẩm nhóm và trưng bày nhanh.\n' +
      '– GV chốt: Những việc làm cụ thể các em vừa thống nhất sẽ giúp mình thực hành chủ đề dễ dàng và hiệu quả hơn.',
  };
  const act4 = {
    name: '4. Hoạt động Vận dụng, trải nghiệm',
    time: '5 phút',
    goal: `HS lớp ${grade} vận dụng kiến thức, kĩ năng chủ đề "${cleanTopic}" vào thực tế ở trường, ở nhà và tự đánh giá sau tiết học.`,
    procedure:
      `– GV: Giao nhiệm vụ cho HS thực hành 1–2 việc làm cụ thể về "${cleanTopic}" trong tuần và chuẩn bị chia sẻ lại ở tiết Sinh hoạt lớp.\n` +
      '+ HS: Chia sẻ nhanh với bạn cùng bàn việc mình chọn thực hiện ngay sau tiết học.\n' +
      '– GV: Hướng dẫn HS tự đánh giá mức độ tham gia theo 3 mức (Tốt – Đạt – Cần cố gắng) và nhận xét chung cả lớp.\n' +
      '+ HS: Tự đánh giá trung thực.\n' +
      `– GV chốt: Các em hãy duy trì việc rèn luyện hằng ngày để biến kiến thức bài "${cleanTopic}" thành thói quen tốt của bản thân.`,
  };

  const shcdPeriod = {
    periodIndex: kind === 'all' ? 2 : 1,
    periodPPCT: Number(params.periodPPCT) || (week - 1) * 3 + 2,
    periodTitle: `Tiết ${kind === 'all' ? 2 : 1}: HĐGD theo chủ đề – ${cleanTopic}`,
    duration: '35 phút',
    orderedActivities: [act1, act2, act3, act4],
    warmupGoal: act1.goal,
    warmupTime: act1.time,
    warmupProcedure: act1.procedure,
    explorationGoal: act2.goal,
    explorationTime: act2.time,
    explorationProcedure: act2.procedure,
    practiceGoal: act3.goal,
    practiceTime: act3.time,
    practiceProcedure: act3.procedure,
    applicationGoal: act4.goal,
    applicationTime: act4.time,
    applicationProcedure: act4.procedure,
    activities: {
      warmup: act1,
      exploration: act2,
      practice: act3,
      application: act4,
    },
    reflection: `${'.'.repeat(105)}\n${'.'.repeat(105)}`,
  };

  if (kind === 'all') {
    const shdcPlan = buildAuthenticHdtnShdcPlanAllGrades({
      grade,
      week,
      topic: params.topic,
      textbook: 'Kết nối tri thức với cuộc sống',
      schoolName: params.schoolName,
      schoolYear: params.schoolYear,
      includeHskt,
    });
    const shlRes = buildHdtnShlFallbackPlan({
      grade,
      week,
      topic: params.topic,
      message: params.message,
      includeHskt,
      schoolName: params.schoolName,
      schoolYear: params.schoolYear,
      periodPPCT: (week - 1) * 3 + 3,
      approvedDbRecord: params.approvedShlDbRecord,
    });
    const shdcPeriod = shdcPlan.periods[0];
    const shlPeriod = {
      ...shlRes.fullPlan.periods[0],
      periodIndex: 3,
      periodPPCT: (week - 1) * 3 + 3,
    };

    const allPlan: any = {
      title: `Tuần ${week}: ${cleanTopic}`,
      subject: 'Hoạt động trải nghiệm',
      grade,
      textbook: 'Kết nối tri thức với cuộc sống',
      schoolName: params.schoolName || '',
      schoolYear: params.schoolYear || '2026-2027',
      week,
      duration: '3 tiết (105 phút)',
      totalPeriods: 3,
      currentPeriodIndex: 1,
      hdtnType: 'ALL',
      activityTypeName: 'Cả 3 loại hình (3 tiết)',
      specializedCompetence: [
        `Tham gia đầy đủ, tích cực cả 3 loại hình Hoạt động trải nghiệm Lớp ${grade} Tuần ${week} gắn với chủ đề "${cleanTopic}".`,
        `Biết hợp tác, thảo luận, xử lí tình huống và tự đánh giá kết quả rèn luyện phù hợp ${profile.studentRoleLabel}.`,
        'Vận dụng được nội dung chủ đề vào nếp sống hằng ngày tại trường và gia đình.',
      ],
      generalCompetence: shlRes.fullPlan.generalCompetence,
      qualities: shlRes.fullPlan.qualities,
      ...(includeHskt ? { hasHsktRequest: true, disabledStudents: shlRes.fullPlan.disabledStudents } : {}),
      equipmentTeacher: [
        `SGK (${book.sgkId}) & SGV (${book.sgvId}) Hoạt động trải nghiệm ${grade} – Kết nối tri thức với cuộc sống.`,
        'Tranh ảnh/học liệu SGK theo chủ đề tuần, phiếu thảo luận nhóm và sổ theo dõi thi đua lớp.',
      ],
      equipmentStudents: [
        `SGK Hoạt động trải nghiệm ${grade} (Kết nối tri thức với cuộc sống), đồ dùng học tập và trang phục đúng quy định.`,
      ],
      periods: [
        { ...shdcPeriod, periodIndex: 1, periodPPCT: (week - 1) * 3 + 1 },
        shcdPeriod,
        shlPeriod,
      ],
      orderedActivities: shdcPeriod.orderedActivities,
      reflection: `${'.'.repeat(105)}\n${'.'.repeat(105)}`,
    };

    const enforced2 = verifyAndEnforceHdtnShcdPlan(allPlan, {
      grade,
      week,
      topic: params.topic,
      message: params.message,
      hdtnType: 'all',
      includeHskt,
      includeIntegration,
    });
    const enforced3 = verifyAndEnforceHdtnShlPlan(enforced2, {
      grade,
      week,
      topic: params.topic,
      message: params.message,
      hdtnType: 'all',
      includeHskt,
      includeIntegration,
      approvedDbRecord: params.approvedShlDbRecord,
    });

    return {
      reply: `Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp ${grade} – Tuần ${week} đủ 3 tiết (Tiết 1: Sinh hoạt dưới cờ, Tiết 2: Sinh hoạt chủ đề, Tiết 3: Sinh hoạt lớp) theo ${book.textbookTitle} (${book.sgkId} / ${book.sgvId}).`,
      actionMode: 'create_full_plan',
      summaryLabel: `KHBD HĐTN ${grade} – Cả 3 loại hình Tuần ${week}`,
      integrationSummaryTag: null,
      fullPlan: enforced3,
      operations: [],
    };
  }

  // Đơn tiết Sinh hoạt chủ đề Lớp 2–5
  const shcdPlanRaw: any = {
    title: `Sinh hoạt chủ đề: ${cleanTopic}`,
    subject: 'Hoạt động trải nghiệm',
    grade,
    textbook: 'Kết nối tri thức với cuộc sống',
    schoolName: params.schoolName || '',
    schoolYear: params.schoolYear || '2026-2027',
    week,
    periodPPCT: shcdPeriod.periodPPCT,
    duration: '1 tiết (35 phút)',
    totalPeriods: 1,
    currentPeriodIndex: 1,
    hdtnType: 'HĐGDTCĐ',
    activityTypeName: 'Hoạt động giáo dục theo chủ đề',
    specializedCompetence: [
      `Nhận biết và thực hiện được các yêu cầu cốt lõi của chủ đề "${cleanTopic}" theo Chương trình Hoạt động trải nghiệm Lớp ${grade}.`,
      `Chủ động tham gia thảo luận, sắm vai xử lí tình huống và chia sẻ kinh nghiệm cá nhân phù hợp ${profile.studentRoleLabel}.`,
    ],
    generalCompetence: shlResGeneralFallback(grade),
    qualities: [
      'Chăm chỉ: Tích cực quan sát, tham gia thực hành và hoàn thành nhiệm vụ trải nghiệm.',
      'Trách nhiệm: Có ý thức rèn luyện thói quen tốt và thực hiện cam kết sau bài học.',
      'Nhân ái: Biết lắng nghe, tôn trọng và hợp tác thân thiện với bạn bè.',
    ],
    equipmentTeacher: [
      `SGK (${book.sgkId}) & SGV (${book.sgvId}) Hoạt động trải nghiệm ${grade} – Kết nối tri thức với cuộc sống (Tuần ${week}).`,
      'Tranh minh họa, thẻ tình huống thảo luận nhóm và phiếu tự đánh giá.',
    ],
    equipmentStudents: [
      `SGK Hoạt động trải nghiệm ${grade} (Kết nối tri thức với cuộc sống), vở/nháp và đồ dùng cá nhân theo yêu cầu bài học.`,
    ],
    orderedActivities: shcdPeriod.orderedActivities,
    periods: [shcdPeriod],
    reflection: `${'.'.repeat(105)}\n${'.'.repeat(105)}`,
  };

  const enforcedShcd = verifyAndEnforceHdtnShcdPlan(shcdPlanRaw, {
    grade,
    week,
    topic: cleanTopic,
    message: params.message,
    hdtnType: 'hdgdtcd',
    includeHskt,
    includeIntegration,
  });

  return {
    reply: `Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp ${grade} – Sinh hoạt chủ đề "${cleanTopic}" bám sát ${book.textbookTitle} (${book.sgkId} / ${book.sgvId}) theo đúng Công văn 2345 & Thông tư 27. (Kho nội bộ chưa lưu bản chụp từng trang in SGK/SGV Lớp ${grade} Tuần ${week}; nếu cần đối chiếu nguyên văn từng bức tranh/câu hỏi trong trang sách, thầy/cô có thể đính kèm ảnh trang SGK/SGV tương ứng.)`,
    actionMode: 'create_full_plan',
    summaryLabel: `KHBD HĐTN ${grade} – Sinh hoạt chủ đề: ${cleanTopic}`,
    integrationSummaryTag: null,
    fullPlan: enforcedShcd,
    operations: [],
  };
}

function shlResGeneralFallback(grade: number): string[] {
  const profile = getHdtnGradePedagogyProfile(grade);
  return [
    `Tự chủ và tự học: Tự giác thực hiện nhiệm vụ học tập, rèn luyện và tự đánh giá phù hợp ${profile.studentRoleLabel}.`,
    'Giao tiếp và hợp tác: Trao đổi nhóm tích cực, lắng nghe và tôn trọng ý kiến của bạn bè.',
    'Giải quyết vấn đề và sáng tạo: Vận dụng được kiến thức chủ đề để giải quyết tình huống thực tiễn gần gũi.',
  ];
}

export {
  HDTN_GRADE1_SGK_ID,
  HDTN_GRADE1_SGK_URL,
  HDTN_GRADE1_SGV_ID,
  HDTN_GRADE1_SGV_URL,
  isGrade1ShlRequest,
  normalizeHdtnSelectedType,
  sanitizeGrade1ShlProcedureText,
  verifyAndEnforceGrade1ShlPlan,
  verifyAndEnforceHdtnShcdPlan,
};
export type { Grade1ShlApprovedDbRecord };
