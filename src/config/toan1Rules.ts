/**
 * EDUNLS AI - BỘ QUY TẮC SOẠN BÀI TOÁN LỚP 1 (KNTT)
 * MÃ QUY TẮC: TOAN1_KNTT_KHBD
 * 
 * Căn cứ pháp lý & hướng dẫn chuyên môn:
 * 1. Chương trình Giáo dục phổ thông 2018 Tổng thể (Thông tư 32/2018/TT-BGDĐT, TT 13/2022/TT-BGDĐT):
 *    - Thời lượng môn Toán Lớp 1: 105 tiết/năm (3 tiết/tuần).
 * 2. Công văn số 2345/BGDĐT-GDTH của Bộ GD&ĐT: Hướng dẫn xây dựng kế hoạch bài dạy cấp Tiểu học.
 * 3. Quyết định số 3439/QĐ-BGDĐT ngày 15/12/2025 của Bộ GD&ĐT ban hành Khung giáo dục trí tuệ nhân tạo (AI) cho học sinh phổ thông.
 * 4. Kế hoạch lồng ghép GD Trí tuệ nhân tạo (AI) học kì II Khối 1 năm học 2025 - 2026 của Trường TH Tân Phong 1 (Tân Triều, Đồng Nai, ngày 16/3/2026).
 * 5. Thông tư số 08/2024/TT-BGDĐT ngày 15/5/2024 của Bộ GD&ĐT hướng dẫn lồng ghép Quốc phòng và an ninh (GDQPAN) trong trường tiểu học.
 * 6. Thông tư số 02/2025/TT-BGDĐT & Thông tư số 18/2026/TT-BGDĐT về Khung năng lực số cho người học và giáo viên.
 * 7. Đề cương tài liệu Giáo dục địa phương (GDĐP) tỉnh/thành phố Đồng Nai (5 chủ đề Lớp 1).
 */

export const RULE_SET_TOAN1_KNTT = 'TOAN1_KNTT_KHBD';

export type MathLessonTypeGrade1 = 
  | 'hinh_thanh_kien_thuc'  // Bài học mới (khám phá số, phép tính, hình học, đo lường)
  | 'luyen_tap'             // Tiết luyện tập / thực hành
  | 'luyen_tap_chung'       // Tiết luyện tập chung
  | 'em_lam_duoc_nhung_gi'  // Bài "Em làm được những gì?" (tổng hợp năng lực)
  | 'thuc_hanh_trai_nghiem' // Bài thực hành và trải nghiệm
  | 'on_tap_cuoi_nam';      // Ôn tập cuối học kì / cuối năm

export interface Toan1RuleConfig {
  ruleId: string;
  ruleName: string;
  grade: number;
  subject: string;
  textbook: string;
  totalPeriodsPerYear: number;
  periodsPerWeek: number;
  description: string;
}

export const TOAN1_RULE_CONFIG: Toan1RuleConfig = {
  ruleId: RULE_SET_TOAN1_KNTT,
  ruleName: 'Bộ quy tắc Kế hoạch bài dạy Toán Lớp 1 (KNTT)',
  grade: 1,
  subject: 'Toán',
  textbook: 'Kết nối tri thức với cuộc sống',
  totalPeriodsPerYear: 105,
  periodsPerWeek: 3,
  description:
    'Áp dụng cho Toán Lớp 1 CT GDPT 2018 (105 tiết/năm, 3 tiết/tuần). Chuẩn Công văn 2345/BGDĐT-GDTH: 4 hoạt động trực quan rõ ràng, thao tác que tính/khối lập phương/thẻ số, lời thoại - GV: và + HS: chi tiết xuống dòng riêng biệt, không để Dự kiến sản phẩm, cuối buổi có IV. NỘI DUNG TÍCH HỢP (AI QĐ 3439, GDQPAN TT 08/2024, NLS TT 02/2025, GDĐP Đồng Nai) và V. ĐIỀU CHỈNH SAU BÀI DẠY kèm 2 hàng dấu chấm dài.',
};

/**
 * Kiểm tra bộ quy tắc TOAN1_KNTT_KHBD có tự động kích hoạt hay không
 */
export function isToan1RuleActive(
  grade: number | string,
  subject: string,
  textbook?: string
): boolean {
  const g = Number(grade);
  const isGrade1 = g === 1;
  const isMath = String(subject || '').trim().toLowerCase().includes('toán');
  const isKntt =
    !textbook ||
    String(textbook).toLowerCase().includes('kết nối') ||
    String(textbook).toLowerCase().includes('kntt');

  return isGrade1 && isMath && isKntt;
}

/**
 * Nhận diện dạng bài Toán Lớp 1
 */
export function detectToan1LessonType(meta: {
  title?: string;
  topic?: string;
  lessonPhase?: string;
}): { lessonType: MathLessonTypeGrade1; confidence: 'high' | 'medium' | 'low'; reason: string } {
  const text = `${meta.title || ''} ${meta.topic || ''}`.toLowerCase();

  if (meta.lessonPhase === 'kham_pha_hoat_dong') {
    return {
      lessonType: 'hinh_thanh_kien_thuc',
      confidence: 'high',
      reason: 'Tiết có mục Khám phá kiến thức mới + Hoạt động theo SGK/SGV Toán 1.',
    };
  }

  if (text.includes('ôn tập cuối năm') || text.includes('ôn tập học kì')) {
    return {
      lessonType: 'on_tap_cuoi_nam',
      confidence: 'high',
      reason: 'Tiết Ôn tập cuối năm / cuối học kì.',
    };
  }

  if (text.includes('thực hành và trải nghiệm') || text.includes('em và các bạn')) {
    return {
      lessonType: 'thuc_hanh_trai_nghiem',
      confidence: 'high',
      reason: 'Tiết Thực hành và trải nghiệm toán học.',
    };
  }

  if (text.includes('em làm được những gì')) {
    return {
      lessonType: 'em_lam_duoc_nhung_gi',
      confidence: 'high',
      reason: 'Bài Em làm được những gì (tổng hợp rèn luyện năng lực).',
    };
  }

  if (text.includes('luyện tập chung')) {
    return {
      lessonType: 'luyen_tap_chung',
      confidence: 'high',
      reason: 'Tiết Luyện tập chung.',
    };
  }

  if (meta.lessonPhase === 'luyen_tap' || meta.lessonPhase === 'on_tap' || text.includes('luyện tập') || text.includes('tiết 2') || text.includes('tiết 3')) {
    return {
      lessonType: 'luyen_tap',
      confidence: 'high',
      reason: 'Tiết Luyện tập / Thực hành rèn kỹ năng theo SGK/SGV.',
    };
  }

  return {
    lessonType: 'hinh_thanh_kien_thuc',
    confidence: 'high',
    reason: 'Bài Hình thành kiến thức mới (Khám phá khái niệm số, phép tính, hình khối, đo lường).',
  };
}

/**
 * Danh mục lồng ghép AI trong Toán 1 học kì II theo Quyết định 3439/QĐ-BGDĐT
 * & Kế hoạch Trường TH Tân Phong 1 (Đồng Nai)
 */
export const TOAN1_AI_INTEGRATION_MATRIX: Record<number, {
  lessonTitle: string;
  period: string;
  aiTopic: string;
  aiActivity: string;
  equipment: string;
}> = {
  26: {
    lessonTitle: 'Bảng các số từ 1 đến 100',
    period: 'Tiết 3',
    aiTopic: 'Chức năng và công cụ AI: Nhận biết thiết bị AI có các bộ phận giống con người (camera là mắt, micro là tai)',
    aiActivity: 'AI tạo trò chơi đố vui toán học về thứ tự số trong bảng 1-100; học sinh nhận biết máy tính/robot có thể giao tiếp qua camera và micro.',
    equipment: 'SGK Toán 1, trò chơi học tập số, máy tính/ti vi thông minh.',
  },
  27: {
    lessonTitle: 'Các phép tính dạng 34 + 23, 57 - 23',
    period: 'Tiết 1',
    aiTopic: 'Công nghệ AI: AI có khả năng hiểu các mệnh lệnh đơn giản của con người, trò chuyện theo kịch bản định sẵn',
    aiActivity: 'Học sinh dùng AI tạo tình huống thêm bớt đồ vật (34 que tính thêm 23 que tính); quan sát trợ lý ảo phản hồi kết quả.',
    equipment: 'SGK Toán 1, que tính, video minh họa thao tác AI.',
  },
  28: {
    lessonTitle: 'Em làm được những gì ?',
    period: 'Tiết 2',
    aiTopic: 'Ứng dụng AI trong học tập: AI hỗ trợ tạo bài tập luyện tập cá nhân hóa',
    aiActivity: 'AI tạo thêm bài tập phân hóa theo mức độ (nhận biết, thông hiểu, vận dụng số học) để học sinh lựa chọn thử sức.',
    equipment: 'SGK Toán 1, thẻ số, phiếu bài tập tương tác do AI tạo.',
  },
  29: {
    lessonTitle: 'Thực hành và trải nghiệm: Em và các bạn',
    period: 'Tiết 1 + 2',
    aiTopic: 'Công nghệ AI & Dữ liệu: AI có khả năng xử lý hình ảnh nhận được để nhận diện đồ vật',
    aiActivity: 'Học sinh đặt câu hỏi cho AI để tạo bài toán đếm số bạn, đo chiều cao; AI nhận diện hình ảnh đồ vật trong lớp học.',
    equipment: 'SGK Toán 1, tranh ảnh minh họa, máy tính bảng nhận diện hình ảnh.',
  },
  30: {
    lessonTitle: 'Độ dài',
    period: 'Tiết 1',
    aiTopic: 'Kĩ thuật và thuật toán AI: Mô phỏng so sánh trực quan',
    aiActivity: 'AI tạo nhiều dạng bài toán đố về so sánh độ dài (dài hơn - ngắn hơn, cao hơn - thấp hơn); học sinh tương tác chọn đáp án đúng.',
    equipment: 'SGK Toán 1, băng giấy, trò chơi PowerPoint tương tác AI.',
  },
  31: {
    lessonTitle: 'Xăng-ti-mét - Đơn vị đo độ dài',
    period: 'Tiết 1',
    aiTopic: 'Ứng dụng AI trong đo lường & mô hình 3D',
    aiActivity: 'Học sinh dùng AI tạo hình ảnh đồ vật dạng khối với các kích thước khác nhau; học sinh dùng thước kẻ cm đo chiều dài vật thể thật và đối chiếu.',
    equipment: 'SGK Toán 1, thước có vạch chia xăng-ti-mét, đồ vật thật (bút chì, cục tẩy, hộp bút).',
  },
  32: {
    lessonTitle: 'Em làm được những gì ?',
    period: 'Tiết 3',
    aiTopic: 'AI tạo nội dung: Tranh ảnh hoạt động theo thời gian',
    aiActivity: 'AI tạo tranh hoạt động theo các mốc thời gian trong ngày (7 giờ sáng đi học, 11 giờ trưa ăn cơm, 8 giờ tối học bài); học sinh chỉnh kim đồng hồ tương ứng.',
    equipment: 'SGK Toán 1, mô hình đồng hồ có kim giờ và kim phút.',
  },
  33: {
    lessonTitle: 'Ôn tập cuối năm',
    period: 'Các tiết ôn tập',
    aiTopic: 'Trợ lý AI tổng hợp kiến thức (Gemini, Grok)',
    aiActivity: 'Giáo viên sử dụng AI tạo đề luyện tập tổng hợp đa dạng (số học, hình học, đo lường, xem giờ) phù hợp với năng lực từng nhóm học sinh.',
    equipment: 'SGK Toán 1, phiếu ôn tập số hóa qua Gemini/Grok.',
  },
};

export interface Toan1PeriodPromptDetail {
  periodTitle?: string;
  lessonPhase?: string;
  sgkPrintedPages?: [number, number];
  sgkContent?: string;
  exercises?: string[];
  sgvGuidance?: string;
  periodPPCT?: number;
  sgvPrintedPage?: number;
}

/**
 * Tạo prompt sư phạm chuẩn chỉ cho môn Toán Lớp 1 (KNTT)
 * Tuân thủ Thông tư 27/2020/TT-BGDĐT, Công văn 2345/BGDĐT-GDTH, SGK & SGV Toán 1 KNTT.
 */
export function getToan1PromptGuidance(
  lessonType: MathLessonTypeGrade1,
  totalPeriods: number = 1,
  topicTitle: string = 'Các số 0, 1, 2, 3, 4, 5',
  weekNumber: number = 1,
  periodInLesson: number = 1,
  periodDetail?: Toan1PeriodPromptDetail
): string {
  const isMultiPeriod = totalPeriods > 1;
  const aiInfo = weekNumber && TOAN1_AI_INTEGRATION_MATRIX[weekNumber]
    ? TOAN1_AI_INTEGRATION_MATRIX[weekNumber]
    : null;
  const isPracticeOnly =
    periodDetail?.lessonPhase === 'luyen_tap' ||
    periodDetail?.lessonPhase === 'on_tap' ||
    lessonType === 'luyen_tap' ||
    lessonType === 'luyen_tap_chung' ||
    lessonType === 'em_lam_duoc_nhung_gi';

  const periodExercises = periodDetail?.exercises || [];
  const exCount = periodExercises.length;
  const exLabels = periodExercises.map((ex, i) => {
    const m = ex.match(/^(Bài\s*\d+|Trò chơi(?:\s*"[^"]+")?)/i);
    return m ? m[1] : `Mục ${i + 1}`;
  });

  const periodScopeBlock = periodDetail
    ? `
[PHẠM VI ĐỐI CHIẾU CHÍNH XÁC SGK & SGV CHO TIẾT ${periodInLesson}/${totalPeriods}]:
- Tên tiết: ${periodDetail.periodTitle || `Tiết ${periodInLesson}/${totalPeriods}`}
- Tiết PPCT: ${periodDetail.periodPPCT ?? 'Theo PPCT'} • Tuần: ${weekNumber}
- Trang SGK Toán 1 KNTT: trang in ${periodDetail.sgkPrintedPages ? `${periodDetail.sgkPrintedPages[0]}–${periodDetail.sgkPrintedPages[1]}` : 'theo mục lục'}
- Trang SGV Toán 1 KNTT: trang in ${periodDetail.sgvPrintedPage ?? 'theo mục lục'}
- Phân loại tiết: ${periodDetail.lessonPhase === 'kham_pha_hoat_dong' ? 'TIẾT CÓ KHÁM PHÁ KIẾN THỨC MỚI + HOẠT ĐỘNG' : 'TIẾT LUYỆN TẬP / ÔN TẬP (KHÔNG CÓ MỤC KHÁM PHÁ KIẾN THỨC MỚI)'}
- Nội dung trọng tâm SGK: ${periodDetail.sgkContent || topicTitle}
- Danh sách TOÀN BỘ ${exCount > 0 ? exCount : ''} BÀI TẬP & TRÒ CHƠI CHÍNH XÁC của riêng Tiết ${periodInLesson} (BẮT BUỘC ĐỦ 100%, KHÔNG ĐƯỢC THIẾU BẤT KỲ MỤC NÀO):
${periodExercises.map((ex, i) => `  ${i + 1}. ${ex}`).join('\n') || '  (Theo SGK trang tương ứng)'}
- Hướng dẫn tổ chức dạy học trong SGV: ${periodDetail.sgvGuidance || 'Theo SGV Toán 1 KNTT'}
${exCount > 0 ? `⚠️ KIỂM ĐẾM BẮT BUỘC ${exCount}/${exCount} HOẠT ĐỘNG TRONG "practiceProcedure": Trong Hoạt động Luyện tập, thực hành, BẮT BUỘC triển khai ĐỦ TẤT CẢ ${exCount} mục theo đúng thứ tự (${exLabels.join(' -> ')}). TUYỆT ĐỐI KHÔNG BỎ SÓT Bài 1 (dù là bài làm mẫu/nhẩm đầu trang) VÀ KHÔNG BỎ SÓT mục "Trò chơi" ở trang bên cạnh.` : ''}
${isPracticeOnly ? '⚠️ LƯU Ý BẮT BUỘC VỀ CẤU TRÚC TIẾT LUYỆN TẬP: Tiết này CHỈ CÓ 3 HOẠT ĐỘNG: 1. Hoạt động Mở đầu -> 2. Hoạt động Luyện tập, thực hành -> 3. Hoạt động Vận dụng, trải nghiệm. Tuyệt đối KHÔNG tạo "Hoạt động Hình thành kiến thức mới". Để trống hoàn toàn ("") các trường explorationGoal, explorationTime, explorationProcedure, explorationTeacherActions, explorationStudentActions, explorationQA, explorationAssessment; đi thẳng từ Hoạt động Mở đầu sang triển khai TỪNG BÀI TẬP & TRÒ CHƠI RIÊNG BIỆT (* Bài 1..., * Bài 2..., * Trò chơi...) ở "practiceProcedure", ghi rõ cách tổ chức dạy từng bài và thay đổi linh hoạt hình thức dạy học (cá nhân, nhóm đôi, bảng nhóm, trò chơi).' : '⚠️ LƯU Ý BẮT BUỘC VỀ CẤU TRÚC TIẾT KHÁM PHÁ: 1) Mục "Khám phá" SGK (tranh tình huống trang ' + (periodDetail.sgkPrintedPages?.[0] ?? '') + ') triển khai ở Hoạt động 2 (Hình thành kiến thức mới) và PHẢI có câu "- GV chốt: ..." nêu đúng kết luận kiến thức cốt lõi của tiết học ngay trong Hoạt động 2 (KHÔNG đẩy sang Hoạt động 3 mới rút ra quy tắc). 2) Toàn bộ bài tập & trò chơi mục "Hoạt động" của Tiết ' + periodInLesson + ' triển khai ở Hoạt động 3 (Luyện tập, thực hành): ghi TỪNG BÀI TẬP & TRÒ CHƠI RIÊNG BIỆT (* Bài 1..., * Bài 2..., * Trò chơi...), nêu chi tiết cách tổ chức dạy từng bài và thay đổi xen kẽ hình thức dạy học phù hợp (cá nhân, nhóm đôi, bảng nhóm, trò chơi). CẤM gộp tắt 1-2 dòng hoặc trộn bài tập tiết khác!'}
`
    : '';

  return `
=== [HỆ THỐNG SOẠN KẾ HOẠCH BÀI DẠY TOÁN LỚP 1 - KẾT NỐI TRI THỨC VỚI CUỘC SỐNG] ===
Căn cứ pháp lý & chuyên môn:
1. Công văn 2345/BGDĐT-GDTH: Hướng dẫn xây dựng Kế hoạch bài dạy cấp Tiểu học (định dạng 1 cột, không bảng 2 cột, không Dự kiến sản phẩm).
2. Thông tư 27/2020/TT-BGDĐT: Đánh giá thường xuyên bằng nhận xét, chỉ ra lỗi thực tế và thao tác hỗ trợ HS tự sửa ngay trong hoạt động.
3. Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT) & SGK, SGV Toán 1 KNTT (NXB Giáo dục Việt Nam).
4. Khung tích hợp: AI (QĐ 3439/QĐ-BGDĐT), Năng lực số (TT 02/2025/TT-BGDĐT), GDQPAN (TT 08/2024/TT-BGDĐT), GDĐP Đồng Nai.
${periodScopeBlock}
QUY CÁCH TIÊU ĐỀ (Trường JSON "title" chỉ ghi gọn tên bài: "${topicTitle}", KHÔNG lặp lại chữ "TOÁN" hay "KẾ HOẠCH BÀI DẠY" và KHÔNG xuống dòng).

I. YÊU CẦU CẦN ĐẠT
1. Năng lực đặc thù (Năng lực toán học):
   - Năng lực tư duy và lập luận toán học: Dùng động từ quan sát được (đếm, đọc, viết, ghép, so sánh, sắp xếp, nhận biết); thực hiện thao tác tư duy đơn giản trên tranh ảnh và đồ vật.
   - Năng lực mô hình hóa toán học: Sử dụng que tính, khối lập phương, chấm tròn, thẻ số để biểu diễn số lượng, phép tính hoặc hình khối.
   - Năng lực giải quyết vấn đề toán học: Biết quan sát tranh, phát hiện vấn đề toán học đơn giản và tìm cách giải quyết bằng thao tác đếm, tính nhẩm, so sánh.
   - Năng lực giao tiếp toán học: Trình bày được cách làm, cách đếm; biết lắng nghe và đối thoại toán học với bạn bằng ngôn ngữ học sinh lớp 1.
   - Năng lực sử dụng công cụ và phương tiện học toán: Sử dụng thành thạo que tính, thẻ số, bảng con, thước đo xăng-ti-mét, mô hình đồng hồ.
2. Năng lực chung:
   - Tự chủ và tự học: Tự giác thao tác với đồ dùng cá nhân, chủ động hoàn thành bài tập vào vở/bảng con.
   - Giao tiếp và hợp tác: Trao đổi cặp đôi, cùng bạn thực hành thao tác đếm, so sánh và kiểm tra chéo kết quả.
   - Giải quyết vấn đề và sáng tạo: Tìm ra cách đếm thuận tiện, sáng tạo trong cách sắp xếp hoặc ghép hình.
3. Phẩm chất:
   - Chăm chỉ: Kiên trì đếm, viết chữ số cẩn thận, hoàn thành các nhiệm vụ học tập.
   - Trung thực: Thật thà báo cáo kết quả làm bài, không nhìn bài của bạn.
   - Trách nhiệm: Giữ gìn cẩn thận bộ đồ dùng học toán, cất gọn gàng sau khi học xong.

II. ĐỒ DÙNG DẠY HỌC
- Giáo viên: SGK Toán 1, SGV Toán 1, bộ đồ dùng dạy toán lớp 1 (que tính, thẻ số, mô hình), bảng phụ, máy chiếu/ti vi (nếu có).
- Học sinh: SGK Toán 1, Vở bài tập Toán 1, bộ đồ dùng học toán 1 của học sinh (que tính, khối lập phương, thẻ số, thước cm, đồng hồ), bảng con, phấn, bút chì.

III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU (Tổng thời lượng: 35 phút)
QUY CÁCH TRÌNH BÀY:
- Đầu tiết chỉ ghi gọn đúng: "TIẾT ${periodInLesson}" (không kèm tiêu đề phụ dài, không ghi Tiết PPCT).
- Trình bày một cột, từ trên xuống. Tuyệt đối KHÔNG chia bảng 2 cột.
- KHÔNG có mục "- Dự kiến sản phẩm:".
- Mỗi lời thoại, mỗi bước tiến hành xuống dòng riêng biệt với gạch đầu dòng (- GV: và + HS:).
- Đánh giá thường xuyên theo Thông tư 27 ngay trong quá trình học sinh thực hiện: nêu rõ dấu hiệu hoàn thành, lỗi dễ gặp và hướng dẫn khắc phục cụ thể.
- TUYỆT ĐỐI KHÔNG đưa nội dung hay mục tiêu môn Tiếng Việt (âm/vần, tiếng khóa, luyện đọc toàn bài, học vần, tập viết) vào giáo án Toán.

1. Hoạt động Mở đầu (Khoảng 5 phút)
- Mục tiêu: Tạo tâm thế vui tươi, huy động kiến thức toán học đã học hoặc tạo tình huống dẫn dắt vào tiết học.
- Cách tiến hành:
  - GV tổ chức trò chơi hoặc khởi động toán học (nêu rõ tên trò chơi, luật chơi, cách tham gia đồng loạt bằng giơ thẻ/bảng con).
  - HS tích cực tham gia, trả lời nhanh câu hỏi khởi động.
  - GV nhận xét, kết nối vào tiết học: "${periodDetail?.periodTitle || topicTitle}". HS nhắc lại tên bài.

${isPracticeOnly
  ? `(CHÚ Ý: ĐÂY LÀ TIẾT LUYỆN TẬP — BỎ QUA HOÀN TOÀN MỤC "Hoạt động Hình thành kiến thức mới", để trống "" tất cả trường exploration*, đánh số tiếp 2 và 3 bên dưới)

2. Hoạt động Luyện tập, thực hành (Khoảng 25 phút)
- Mục tiêu: Củng cố và rèn luyện kỹ năng thực hành (đếm, tính toán, so sánh, đo độ dài hoặc nhận dạng hình học) thông qua lần lượt từng bài tập SGK của riêng Tiết ${periodInLesson}.
- Cách tiến hành (BẮT BUỘC trình bày TỪNG BÀI TẬP RIÊNG BIỆT, KHÔNG viết gộp hoặc tóm tắt 1-2 dòng; tuyệt đối KHÔNG lấy tên trò chơi nhỏ ở 1 bài tập làm tên của cả Hoạt động Luyện tập, thực hành):
  * Với MỖI bài tập (* Bài 1 (tr. ...): ..., * Bài 2 (tr. ...): ..., ...) phải ghi đủ 4 ý sau:
    1. Phân bổ hình thức tổ chức linh hoạt theo độ khó: Bài dễ làm việc cá nhân (nhẩm, viết bảng con/VBT); bài trung bình thảo luận nhóm đôi, kiểm tra chéo; bài khó/tổng hợp làm nhóm 4 (bảng nhóm) hoặc lồng trò chơi học tập nhỏ (như Bắn tên, Truyền điện, Tiếp sức...) NẰM TRONG chính bài tập đó.
    2. Cách GV giao nhiệm vụ & tổ chức thực hiện (- GV: ...), hoạt động cụ thể của HS kèm đáp án từng ý a, b, c (+ HS: ...), đối thoại giải thích cách làm (- GV hỏi: ... / + HS trả lời: ...).
    3. Đánh giá thường xuyên theo Thông tư 27 (- GV nhận xét: khen ngợi, chỉ lỗi dễ gặp và hướng dẫn HS sửa ngay).
    4. KẾT LUẬN CỤ THỂ CUỐI MỖI BÀI TẬP (- GV chốt: "..."): Bắt buộc có 1 câu chốt ngắn gọn, cụ thể, đúng nội dung bài toán đó và dễ hiểu với HS Lớp 1 (TUYỆT ĐỐI KHÔNG kết thúc bằng lời khen chung chung; TUYỆT ĐỐI KHÔNG dùng thuật ngữ lớp trên như "tổng", "hiệu", "số hạng", "số bị trừ", "số trừ" — hãy dùng ngôn ngữ Lớp 1 như "số có tất cả", "số ban đầu", "phần đã biết", "phần còn lại").

3. Hoạt động Vận dụng, trải nghiệm (Khoảng 5 phút)`
  : `2. Hoạt động Hình thành kiến thức mới (Khoảng 12 - 15 phút):
- Mục tiêu: Chiếm lĩnh kiến thức toán học trọng tâm từ mục "Khám phá" SGK trang ${periodDetail?.sgkPrintedPages?.[0] ?? ''} thông qua quan sát tranh tình huống và thao tác trực quan.
- Cách tiến hành (Khai thác đầy đủ các tình huống trong mục "Khám phá" SGK/SGV):
  - GV hướng dẫn HS quan sát lần lượt từng tranh tình huống mục Khám phá SGK trang in ${periodDetail?.sgkPrintedPages?.[0] ?? ''} (nêu rõ nhân vật, sự vật, số lượng trong từng ý a, b nếu có):
    - GV hỏi: [Câu hỏi gợi mở sát tranh tình huống]
    + HS trả lời: [Câu trả lời quan sát thực tế và nêu phép tính/kết quả]
  - GV yêu cầu HS lấy bộ đồ dùng và thực hiện thao tác mô hình hóa (lấy que tính, đặt chấm tròn/khối lập phương, cài thẻ số/dấu phép tính):
    - GV làm mẫu và hướng dẫn: [Thao tác chi tiết gắn với phép tính/khái niệm]
    + HS thực hiện thao tác trên bàn, trao đổi với bạn bên cạnh để kiểm tra chéo.
  - GV chốt kiến thức trọng tâm ngay tại hoạt động này:
    - GV chốt: "[Câu kết luận quy tắc chuẩn xác của SGK/SGV bằng ngôn ngữ Lớp 1 — ví dụ: Muốn tìm phần còn lại sau khi tách ra, ta lấy số có tất cả trừ đi phần đã biết; KHÔNG dùng từ tổng/hiệu ở Lớp 1.]"
    + HS nhắc lại kết luận đồng thanh và cá nhân (2–3 HS).

3. Hoạt động Luyện tập, thực hành (Khoảng 12 - 15 phút)
- Mục tiêu: Củng cố kiến thức vừa hình thành ở Hoạt động 2 và rèn kỹ năng giải từng bài tập mục "Hoạt động" SGK của riêng Tiết ${periodInLesson} (KHÔNG viết mục tiêu khám phá mới hay lặp lại việc tìm ra quy tắc ở đây).
- Cách tiến hành (BẮT BUỘC trình bày TỪNG BÀI TẬP RIÊNG BIỆT, KHÔNG viết tắt 1-2 dòng cho một bài; tuyệt đối KHÔNG lấy tên một bài tập hay trò chơi nhỏ như "Trò chơi Bắn tên (Bài tập 4)" làm tên Hoạt động 3):
  * Với MỖI bài tập (* Bài 1 (tr. ...): ..., * Bài 2 (tr. ...): ..., ...) phải ghi đủ 4 ý sau:
    1. Phân bổ hình thức tổ chức theo độ khó: Bài dễ làm việc cá nhân (nhẩm/bảng con); bài trung bình thảo luận nhóm đôi hoặc kiểm tra chéo; bài khó/nâng cao làm nhóm 4 (bảng nhóm) hoặc tổ chức trò chơi học tập nhỏ (như Trò chơi Bắn tên, Truyền điện, Tiếp sức...) NẰM TRONG bài tập đó.
    2. Cách GV giao nhiệm vụ & tổ chức thực hiện theo hình thức đã chọn (- GV: ...), hoạt động của HS kèm đáp án cụ thể từng ý a, b, c (+ HS: ...), đối thoại củng cố (- GV hỏi: ... / + HS trả lời: ...).
    3. Đánh giá thường xuyên theo Thông tư 27 (- GV nhận xét: tuyên dương HS làm tốt, hướng dẫn HS còn nhầm lẫn kiểm tra lại bằng đồ dùng trực quan).
    4. KẾT LUẬN CỤ THỂ CUỐI MỖI BÀI TẬP (- GV chốt: "..."): Cuối MỖI bài tập PHẢI có đúng 1 câu kết luận cụ thể, ngắn gọn, dễ hiểu cho HS Lớp 1 (TUYỆT ĐỐI KHÔNG dùng từ "tổng", "hiệu", "số hạng", "số bị trừ", "số trừ"). Ví dụ chuẩn cho bài tách số:
       + Bài tìm số sóc bông: - GV chốt: "Muốn tìm số sóc bông, ta lấy số gấu bông và sóc bông có tất cả trừ đi số gấu bông."
       + Bài tìm số thỏ ở chuồng B: - GV chốt: "Muốn tìm số thỏ ở chuồng B, ta lấy số thỏ có tất cả trừ đi số thỏ ở chuồng A."
       + Bài tách một số thành hai phần: - GV chốt: "Khi một số được tách thành hai phần, muốn tìm phần chưa biết, ta lấy số ban đầu trừ đi phần đã biết."

4. Hoạt động Vận dụng, trải nghiệm (Khoảng 3 - 5 phút)`}
- Mục tiêu: Vận dụng kiến thức toán học vào tình huống thực tiễn gần gũi.
- Cách tiến hành:
  - GV nêu nhiệm vụ gắn với thực tế lớp học hoặc gia đình (hoặc Trò chơi cuối tiết trong SGK nếu có).
    - GV hỏi: [Câu hỏi vận dụng]
    + HS trả lời: [Câu trả lời sáng tạo của HS]
  - GV nhận xét, biểu dương.
  * Củng cố – kết nối:
    - GV đặt 1 câu hỏi nhanh kiểm tra trọng tâm tiết học.
    - HS đồng thanh trả lời.
    - GV dặn dò HS về nhà quan sát đồ vật ở nhà và chuẩn bị bài sau.

${aiInfo ? `IV. NỘI DUNG TÍCH HỢP GIÁO DỤC
- Tích hợp Trí tuệ nhân tạo (AI) (QĐ 3439/QĐ-BGDĐT): ${aiInfo.aiTopic}
- Tích hợp Năng lực số (TT 02/2025/TT-BGDĐT): Học sinh thao tác trò chơi tương tác số.
- Tích hợp GDQPAN (TT 08/2024/TT-BGDĐT) & GDĐP Đồng Nai: Giáo dục tinh thần nề nếp kỷ luật và lòng yêu quê hương.` : `IV. NỘI DUNG TÍCH HỢP GIÁO DỤC (Nếu có theo yêu cầu của GV)
- Tích hợp Năng lực số (TT 02/2025/TT-BGDĐT): Khai thác trò chơi học tập số, tương tác bảng số.
- Tích hợp AI (QĐ 3439/QĐ-BGDĐT): Nhận diện hình ảnh và mệnh lệnh đơn giản qua máy tính/ti vi thông minh.
- Tích hợp GDQPAN (TT 08/2024/TT-BGDĐT) & GDĐP Đồng Nai: Lồng ghép nề nếp xếp hàng, hình ảnh chú bộ đội, danh lam thắng cảnh địa phương.`}

V. ĐIỀU CHỈNH SAU BÀI DẠY:
…………………………………………………………………………………………
…………………………………………………………………………………………
`;
}

