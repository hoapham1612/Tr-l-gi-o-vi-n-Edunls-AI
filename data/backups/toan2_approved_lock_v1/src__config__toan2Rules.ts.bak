/**
 * EDUNLS AI - BỘ QUY TẮC SOẠN BÀI TOÁN LỚP 2 (KNTT)
 * MÃ QUY TẮC: TOAN2_KNTT_KHBD
 *
 * Căn cứ:
 * - Chương trình Giáo dục phổ thông 2018 (Thông tư 32/2018/TT-BGDĐT, TT 13/2022/TT-BGDĐT)
 * - Công văn số 2345/BGDĐT-GDTH về Hướng dẫn xây dựng kế hoạch bài dạy cấp Tiểu học
 * - Thông tư số 27/2020/TT-BGDĐT về Đánh giá học sinh tiểu học
 * - SGK Toán 2 Tập 1 (10727), Tập 2 (10728) & SGV Toán 2 (10850) – Bộ Kết nối tri thức với cuộc sống
 *
 * CHỈ ÁP DỤNG ĐỘC LẬP CHO TOÁN LỚP 2 (TẬP 1 & TẬP 2).
 */

export const RULE_SET_TOAN2_KNTT = 'TOAN2_KNTT_KHBD';

export type MathLessonTypeGrade2 =
  | 'hinh_thanh_kien_thuc'
  | 'luyen_tap'
  | 'luyen_tap_chung'
  | 'em_lam_duoc_nhung_gi'
  | 'thuc_hanh_trai_nghiem'
  | 'on_tap'
  | 'toan_co_loi_van'
  | 'hinh_hoc'
  | 'do_luong'
  | 'thong_ke_xac_suat';

export interface Toan2RuleConfig {
  ruleId: string;
  ruleName: string;
  grade: number;
  subject: string;
  textbook: string;
  totalPeriodsPerYear: number;
  periodsPerWeek: number;
  description: string;
}

export const TOAN2_RULE_CONFIG: Toan2RuleConfig = {
  ruleId: RULE_SET_TOAN2_KNTT,
  ruleName: 'Bộ quy tắc Kế hoạch bài dạy Toán Lớp 2 (KNTT)',
  grade: 2,
  subject: 'Toán',
  textbook: 'Kết nối tri thức với cuộc sống',
  totalPeriodsPerYear: 175,
  periodsPerWeek: 5,
  description:
    'Áp dụng riêng cho Toán Lớp 2 (Tập 1 & Tập 2 – Kết nối tri thức với cuộc sống) theo CT GDPT 2018, Công văn 2345 và Thông tư 27. Chuẩn hóa 4 hoạt động chính, mỗi bài tập SGK là một nhiệm vụ độc lập đủ quy trình và có "- GV chốt: ..." ngắn gọn dễ hiểu, kiểm soát chặt thuật ngữ theo tiến độ học (Tổng, Hiệu, Số hạng, Số bị trừ, Số trừ, Tích, Thừa số, Thương, Số bị chia, Số chia, Chu vi...).',
};

/**
 * Kiểm tra bộ quy tắc TOAN2_KNTT_KHBD có tự động kích hoạt hay không
 */
export function isToan2RuleActive(
  grade: number | string,
  subject: string,
  textbook?: string
): boolean {
  const raw = String(grade ?? '').trim();
  const digitMatch = raw.match(/\d+/);
  const g = Number(raw) || (digitMatch ? Number(digitMatch[0]) : 0);
  if (g !== 2) return false;
  const subj = String(subject || '').trim().toLowerCase();
  const isMath = subj.includes('toán') || subj === 'toan';
  if (!isMath) return false;
  const tb = String(textbook || '').trim().toLowerCase();
  if (tb && !tb.includes('kết nối') && !tb.includes('kntt')) return false;
  return true;
}

/**
 * Nhận diện dạng bài Toán Lớp 2 (Unicode-safe)
 */
export function detectToan2LessonType(meta: {
  title?: string;
  topic?: string;
  lessonPhase?: string;
}): { lessonType: MathLessonTypeGrade2; confidence: 'high' | 'medium' | 'low'; reason: string } {
  const titleLower = `${meta.title || ''}`.toLowerCase();
  const combined = `${meta.title || ''} ${meta.topic || ''}`.toLowerCase();

  if (meta.lessonPhase === 'kham_pha_hoat_dong') {
    return {
      lessonType: 'hinh_thanh_kien_thuc',
      confidence: 'high',
      reason: 'Tiết có mục Khám phá kiến thức mới + Hoạt động theo SGK/SGV Toán 2.',
    };
  }

  if (/(?:^|\s)(ôn tập|kiểm tra|đánh giá)(?=$|\s|[:.,!?])/i.test(titleLower)) {
    return {
      lessonType: 'on_tap',
      confidence: 'high',
      reason: 'Tiết Ôn tập / Đánh giá Toán lớp 2.',
    };
  }

  if (/thực hành và trải nghiệm|trải nghiệm/i.test(combined)) {
    return {
      lessonType: 'thuc_hanh_trai_nghiem',
      confidence: 'high',
      reason: 'Tiết Thực hành và trải nghiệm Toán lớp 2.',
    };
  }

  if (/em làm được những gì/i.test(combined)) {
    return {
      lessonType: 'em_lam_duoc_nhung_gi',
      confidence: 'high',
      reason: 'Tiết Em làm được những gì (tổng hợp thực hành).',
    };
  }

  if (/luyện tập chung/i.test(combined)) {
    return {
      lessonType: 'luyen_tap_chung',
      confidence: 'high',
      reason: 'Tiết Luyện tập chung Toán lớp 2.',
    };
  }

  if (/bài toán về nhiều hơn|bài toán về ít hơn|toán có lời văn|giải bài toán/i.test(combined)) {
    return {
      lessonType: 'toan_co_loi_van',
      confidence: 'high',
      reason: 'Dạng bài Toán có lời văn lớp 2.',
    };
  }

  if (
    /(?:^|\s)(thu thập|phân loại|kiểm đếm|biểu đồ tranh|chắc chắn|có thể|không thể|thống kê|xác suất)(?=$|\s|[:.,!?])/i.test(
      combined
    )
  ) {
    return {
      lessonType: 'thong_ke_xac_suat',
      confidence: 'high',
      reason: 'Mạch Thống kê và Xác suất Toán lớp 2.',
    };
  }

  if (
    /(?:^|\s)(điểm|đoạn thẳng|đường thẳng|đường cong|đường gấp khúc|ba điểm thẳng hàng|hình tứ giác|khối trụ|khối cầu|hình phẳng|hình khối|độ dài đường gấp khúc)(?=$|\s|[:.,!?])/i.test(
      combined
    )
  ) {
    return {
      lessonType: 'hinh_hoc',
      confidence: 'high',
      reason: 'Mạch Hình học Toán lớp 2.',
    };
  }

  if (
    /(?:^|\s)(ki-lô-gam|kg|lít|đề-xi-mét|dm|mét|ki-lô-mét|km|xem đồng hồ|giờ|ngày|tháng|tiền việt nam|đo độ dài|đo khối lượng|dung tích)(?=$|\s|[:.,!?])/i.test(
      combined
    )
  ) {
    return {
      lessonType: 'do_luong',
      confidence: 'high',
      reason: 'Mạch Đại lượng và Đo lường Toán lớp 2.',
    };
  }

  if (meta.lessonPhase === 'luyen_tap' || meta.lessonPhase === 'on_tap' || /luyện tập/i.test(titleLower)) {
    return {
      lessonType: 'luyen_tap',
      confidence: 'high',
      reason: 'Tiết Luyện tập Toán lớp 2 (không tự tạo Hình thành kiến thức mới).',
    };
  }

  return {
    lessonType: 'hinh_thanh_kien_thuc',
    confidence: 'high',
    reason: 'Tiết Hình thành kiến thức mới (Số, phép tính hoặc nội dung mới) theo SGK/SGV Toán 2 KNTT.',
  };
}

/**
 * Tạo hướng dẫn khung JSON & quy chuẩn sư phạm Toán Lớp 2 (KNTT)
 */
export function getToan2PromptGuidance(
  lessonType: MathLessonTypeGrade2,
  totalPeriods: number = 1,
  topicTitle: string = '',
  periodInLesson: number = 1
): string {
  const isPracticeOnly =
    lessonType === 'luyen_tap' ||
    lessonType === 'luyen_tap_chung' ||
    lessonType === 'em_lam_duoc_nhung_gi' ||
    lessonType === 'on_tap';

  const periodNote =
    totalPeriods > 1
      ? `Bài học gồm ${totalPeriods} tiết (35 phút/tiết). Khi kết thúc một tiết phải sang trang mới trong Word, đánh số hoạt động lại từ 1 ở mỗi tiết.`
      : 'Bài học gồm 1 tiết (35 phút).';

  return `
=== [BỘ QUY TẮC CHUYÊN MÔN TOÁN LỚP 2 – KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (TẬP 1 & TẬP 2)] ===
1. CẤU TRÚC CHUNG:
   KẾ HOẠCH BÀI DẠY
   MÔN: TOÁN – LỚP 2
   BÀI: ${(topicTitle || 'THEO SGK').toUpperCase()}
   (${periodNote})
   - I. YÊU CẦU CẦN ĐẠT (1. Năng lực đặc thù; 2. Năng lực chung; 3. Phẩm chất).
   - II. ĐỒ DÙNG DẠY HỌC (1. Giáo viên; 2. Học sinh).
   - III. HOẠT ĐỘNG DẠY HỌC (TIẾT 1, TIẾT 2... — 35 phút/tiết).
   - IV. ĐIỀU CHỈNH SAU BÀI DẠY (Để trống 3 dòng dấu chấm, CHỈ xuất hiện 1 lần ở cuối toàn bài).

2. CHUẨN HÓA 4 HOẠT ĐỘNG CHÍNH (ĐÁNH SỐ LIÊN TỤC TỪ 1 TRONG MỖI TIẾT):
   - Chỉ dùng 4 tên hoạt động chính chuẩn theo thứ tự:
     "Hoạt động Mở đầu" -> "Hoạt động Hình thành kiến thức mới" -> "Hoạt động Luyện tập, thực hành" -> "Hoạt động Vận dụng, trải nghiệm"
   - KHÔNG bắt buộc tiết nào cũng có đủ 4 hoạt động; chỉ hiển thị hoạt động thực sự tổ chức, không tạo hoạt động trống.
   ${
     isPracticeOnly
       ? '- ĐÂY LÀ TIẾT LUYỆN TẬP / ÔN TẬP: KHÔNG tạo "Hoạt động Hình thành kiến thức mới". Đánh số liên tục: 1. Hoạt động Mở đầu -> 2. Hoạt động Luyện tập, thực hành -> 3. Hoạt động Vận dụng, trải nghiệm (nếu phù hợp).'
       : '- Nếu tiết có kiến thức mới (mục Khám phá): 1. Hoạt động Mở đầu -> 2. Hoạt động Hình thành kiến thức mới (4 bước: Khai thác tình huống SGK -> Hướng dẫn thao tác -> Hình thành kiến thức -> Kiểm tra mức độ hiểu) -> 3. Hoạt động Luyện tập, thực hành -> 4. Hoạt động Vận dụng, trải nghiệm (khi phù hợp).'
   }

3. QUY ĐỊNH BẮT BUỘC CHO MỖI BÀI TẬP, ĐA DẠNG HÌNH THỨC TỔ CHỨC & CÂU CHỐT ("- GV chốt: ..."):
   - MỖI bài tập SGK phải trình bày thành nhiệm vụ ĐỘC LẬP (* Bài 1..., * Bài 2..., * Bài 3...), KHÔNG gộp chung nhiều bài tập.
   - ĐA DẠNG HÌNH THỨC TỔ CHỨC LÀM BÀI TÙY TỪNG BÀI TẬP (không rập khuôn một hình thức cho cả tiết):
     + Làm bài trong vở (vở ô li / Vở bài tập Toán): dùng cho bài đặt tính rồi tính, tính toán cần trình bày chi tiết, giải toán có lời văn (kết hợp đổi vở kiểm tra chéo theo cặp và chữa bài trên bảng).
     + Làm trên phiếu bài tập (phiếu học tập cá nhân / phiếu nhóm đôi / phiếu nhóm 4): dùng cho bài điền số vào ô trống/bảng biểu/sơ đồ, nối phép tính, Đúng/Sai, nhận dạng hình học, thống kê – kiểm đếm.
     + Làm trên bảng con / giơ thẻ số / thao tác bộ đồ dùng: dùng cho bài rèn kĩ năng cơ bản nhanh, viết phép tính ngắn, xem đồng hồ, đo độ dài hoặc ghép hình.
     + Tổ chức trò chơi học tập toán học (Truyền điện, Bắn tên, Tiếp sức, Hộp quà bí mật, Ai nhanh – Ai đúng...): dùng cho bài tính nhẩm, ghép cặp hoặc bài tập củng cố cuối tiết.
   - Mỗi bài tập triển khai đầy đủ: Đọc yêu cầu -> Xác định nhiệm vụ -> Hướng dẫn cách làm -> HS làm bài theo hình thức phù hợp (vở / phiếu bài tập / bảng con / nhóm / trò chơi) -> Trình bày kết quả -> Nhận xét – chữa bài & sửa lỗi cụ thể -> "- GV chốt: ..." (~1 câu ngắn gọn, đúng kiến thức vừa luyện tập, không dùng từ chưa học, không lặp nguyên văn câu trước, ưu tiên dẫn sang bài tiếp theo).
   - Sau MỖI hoạt động chính cũng PHẢI có "- GV chốt: ...".
   - TUYỆT ĐỐI KHÔNG viết: "GV chốt kiến thức.", "Các em đã hoàn thành tốt.", "Học sinh nắm được bài.", "Hoạt động giúp phát triển năng lực.", "GV nhận xét và chuyển bài.", "HS dự kiến:", "HS yếu/kém".

4. KIỂM SOÁT THUẬT NGỮ & QUY TẮC XUỐNG DÒNG GẠCH ĐẦU DÒNG:
   - MỖI GẠCH ĐẦU DÒNG BẮT BUỘC XUỐNG DÒNG RIÊNG BIỆT (ký tự "\\n"): Mỗi ý "- Bước 1: ...", "- Bước 2: ...", "- Bước 3: ...", "- Bước 4: ...", "- GV: ...", "- HS: ...", "+ HS: ...", "* Bài 1: ...", "- Hình thức tổ chức: ...", "- GV chốt: ..." PHẢI nằm trên một dòng riêng. TUYỆT ĐỐI KHÔNG viết nối tiếp nhiều gạch đầu dòng trên cùng một dòng.
   - Chỉ dùng các thuật ngữ ("tổng", "hiệu", "số hạng", "số bị trừ", "số trừ", "tích", "thừa số", "thương", "số bị chia", "số chia", "chu vi", "đơn vị đo"...) KHI học sinh đã được học hoặc đang được giới thiệu đúng theo tiến trình SGK tại bài đó.
   - Đặt tính rồi tính phải trình bày thẳng cột (hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục, hàng trăm thẳng hàng trăm nếu đã học).
   - Toán có lời văn soạn đủ 6 bước (Đọc đề -> Tìm hiểu đề -> Xác định cách giải -> Trình bày câu lời giải, phép tính, đơn vị, đáp số vào vở -> Kiểm tra -> GV chốt; đúng hình thức SGK).
   - Văn bản 1 cột, không bảng 2 cột GV–HS, không emoji, không tự thêm tích hợp khi giáo viên chưa yêu cầu. (Đang xét Tiết ${periodInLesson}/${totalPeriods}).
`;
}
