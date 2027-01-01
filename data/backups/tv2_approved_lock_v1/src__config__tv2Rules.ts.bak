/**
 * EDUNLS AI - BỘ QUY TẮC SOẠN BÀI TIẾNG VIỆT LỚP 2 (KNTT)
 * MÃ QUY TẮC: TV2_KNTT_KHBD
 * 
 * Căn cứ:
 * - Chương trình Giáo dục phổ thông 2018 Tổng thể (Thông tư 32/2018/TT-BGDĐT, TT 13/2022/TT-BGDĐT)
 * - Công văn số 2345/BGDĐT-GDTH về Hướng dẫn xây dựng kế hoạch bài dạy cấp Tiểu học
 * - Thông tư 27/2020/TT-BGDĐT về Đánh giá học sinh tiểu học
 * - Thông tư 02/2025/TT-BGDĐT về Khung năng lực số cho người học
 * 
 * Áp dụng tự động cho:
 * - Lớp: 2
 * - Môn: Tiếng Việt (350 tiết/năm, 10 tiết/tuần)
 * - Bộ sách: Kết nối tri thức với cuộc sống
 */

export const RULE_SET_TV2_KNTT = 'TV2_KNTT_KHBD';

export type LessonTypeGrade2 = 'bai_doc' | 'viet' | 'luyen_tu_va_cau' | 'noi_va_nghe' | 'on_tap' | 'doc_mo_rong';

export interface Tv2RuleConfig {
  ruleId: string;
  ruleName: string;
  grade: number;
  subject: string;
  textbook: string;
  description: string;
}

export const TV2_RULE_CONFIG: Tv2RuleConfig = {
  ruleId: RULE_SET_TV2_KNTT,
  ruleName: 'Bộ quy tắc Kế hoạch bài dạy Tiếng Việt Lớp 2 (KNTT)',
  grade: 2,
  subject: 'Tiếng Việt',
  textbook: 'Kết nối tri thức với cuộc sống',
  description:
    'Áp dụng cho Tiếng Việt Lớp 2 (Tập 1 & Tập 2 – Kết nối tri thức với cuộc sống) theo CT GDPT 2018, Công văn 2345 và Thông tư 27. Chuẩn hóa 4 hoạt động chính, khởi động linh hoạt, Tiết 2 bài đọc có tìm hiểu từng câu hỏi SGK và thi đua đọc phân vai/thể hiện cảm xúc, bắt buộc có "- GV chốt: ..." sau mỗi hoạt động và nhiệm vụ độc lập.',
};

/**
 * Kiểm tra bộ quy tắc TV2_KNTT_KHBD có tự động kích hoạt hay không
 */
export function isTv2RuleActive(
  grade: number | string,
  subject: string,
  textbook?: string
): boolean {
  const raw = String(grade ?? '').trim();
  const digitMatch = raw.match(/\d+/);
  const g = Number(raw) || (digitMatch ? Number(digitMatch[0]) : 0);
  const isGrade2 = g === 2;
  const subj = String(subject || '').trim().toLowerCase();
  const isTv = subj.includes('tiếng việt') || subj.includes('tieng viet');
  const isKntt =
    !textbook ||
    String(textbook).toLowerCase().includes('kết nối') ||
    String(textbook).toLowerCase().includes('kntt');

  return isGrade2 && isTv && isKntt;
}

/**
 * Nhận diện phân môn / dạng bài Tiếng Việt Lớp 2
 */
export function detectLessonTypeGrade2(meta: {
  title?: string;
  readingPassage?: string;
  themeTitle?: string;
}): { lessonType: LessonTypeGrade2; confidence: 'high' | 'medium' | 'low'; reason: string } {
  const title = (meta.title || '').toLowerCase().trim();

  if (/\b(ôn tập|đánh giá giữa|đánh giá cuối|kiểm tra)\b/i.test(title)) {
    return {
      lessonType: 'on_tap',
      confidence: 'high',
      reason: 'Tiêu đề chứa từ khóa Ôn tập / Đánh giá.',
    };
  }

  if (title.includes('đọc mở rộng')) {
    return {
      lessonType: 'doc_mo_rong',
      confidence: 'high',
      reason: 'Phân môn Đọc mở rộng.',
    };
  }

  if (
    title.includes('luyện từ và câu') ||
    /(?:^|\s)(mở rộng vốn từ|từ chỉ sự vật|từ chỉ hoạt động|từ chỉ đặc điểm|kiểu câu|dấu chấm|dấu phẩy|dấu chấm hỏi|dấu chấm than)(?=$|\s|[:.,!?])/i.test(
      title
    )
  ) {
    return {
      lessonType: 'luyen_tu_va_cau',
      confidence: 'high',
      reason: 'Phân môn Luyện từ và câu.',
    };
  }

  if (
    title.includes('viết:') ||
    title.includes('viết chữ hoa') ||
    title.includes('tập viết') ||
    title.includes('chính tả') ||
    title.includes('tập chép') ||
    /nghe\s*[–-]\s*viết|nhìn\s*[–-]\s*viết|nghe viết|nhìn viết/i.test(title) ||
    title.includes('viết đoạn') ||
    title.includes('luyện viết đoạn')
  ) {
    return {
      lessonType: 'viet',
      confidence: 'high',
      reason: 'Phân môn Viết (Chữ hoa / Chính tả / Viết đoạn văn).',
    };
  }

  if (title.includes('nói và nghe') || title.includes('kể chuyện')) {
    return {
      lessonType: 'noi_va_nghe',
      confidence: 'high',
      reason: 'Phân môn Nói và nghe / Kể chuyện.',
    };
  }

  return {
    lessonType: 'bai_doc',
    confidence: 'high',
    reason: 'Bài Đọc văn bản/thơ chuẩn SGK & SGV Tiếng Việt 2 (KNTT).',
  };
}

/**
 * Nhận diện nhanh văn bản thơ hay văn xuôi để áp dụng quy trình Tiết 1 chính xác
 */
export function isTv2PoemLesson(topicTitle: string = '', readingPassage: string = ''): boolean {
  const combined = `${topicTitle} ${readingPassage}`.toLowerCase();
  if (/\b(khổ thơ|dòng thơ|bài thơ|học thuộc lòng)\b/i.test(combined)) return true;
  if (readingPassage && (readingPassage.match(/\/\//g) || []).length >= 2) return true;
  if (/\b(ngày hôm qua đâu rồi|cô gió|những cái tên|làm việc thật là vui|gọi bạn|thương ông|bà tôi|chổi rơm|cái trống trường em|cây xấu hổ|nhớ lại buổi đầu đi học|mùa lúa chín|mùa nước nổi|thả diều|hạt gạo làng ta)\b/i.test(topicTitle)) {
    return true;
  }
  return false;
}

/**
 * Tạo prompt hướng dẫn sư phạm chi tiết cho Tiếng Việt Lớp 2 (bám sát SGV Tiếng Việt 2 Tập 1 & Tập 2 KNTT)
 */
export function getTv2PromptGuidance(
  lessonType: LessonTypeGrade2,
  totalPeriods: number = 2,
  themeTitle: string = '',
  topicTitle: string = '',
  isPoemOverride?: boolean
): string {
  const is2Period = totalPeriods >= 2;
  const isPoem = typeof isPoemOverride === 'boolean' ? isPoemOverride : isTv2PoemLesson(topicTitle);

  let basePrompt = `
=== [BỘ QUY TẮC CHUYÊN MÔN TIẾNG VIỆT LỚP 2 – KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (TẬP 1 & TẬP 2)]:
1. CẤU TRÚC PHÂN CẤP 4 TẦNG BẮT BUỘC:
   - Tầng 1: Tiêu đề bài học:
     KẾ HOẠCH BÀI DẠY
     MÔN: TIẾNG VIỆT – LỚP 2
     BÀI: ${(topicTitle || 'THEO SGK').toUpperCase()} ${is2Period ? `(${totalPeriods} Tiết)` : '(1 Tiết)'}
     ${themeTitle ? `(Chủ điểm: ${themeTitle})` : ''}
   - Tầng 2: I. YÊU CẦU CẦN ĐẠT (1. Năng lực đặc thù; 2. Năng lực chung; 3. Phẩm chất), II. ĐỒ DÙNG DẠY HỌC (1. Giáo viên; 2. Học sinh), III. HOẠT ĐỘNG DẠY HỌC (tách rành mạch từng tiết 35 phút), IV. ĐIỀU CHỈNH SAU BÀI DẠY (duy nhất 1 lần ở cuối toàn bài với 3 dòng chấm).
   - Tầng 3: Mỗi tiết gồm 3–4 hoạt động tách thành các phần tử riêng biệt trong "orderedActivities[]", CHỈ dùng đúng 4 tên hoạt động chính chuẩn và đánh số liên tục từ 1 trong mỗi tiết:
     1. Hoạt động Mở đầu
     2. Hoạt động Hình thành kiến thức mới
     3. Hoạt động Luyện tập, thực hành
     4. Hoạt động Vận dụng, trải nghiệm
     (Không bắt buộc tiết nào cũng có đủ 4 hoạt động; không tạo hoạt động trống; không dồn toàn bộ giáo án vào 1 hoạt động.)
   - Tầng 4: Bên trong mỗi hoạt động ("procedure") chia rõ từng nhiệm vụ con, có đối thoại sư phạm thực tế:
     "- GV: ...", "- HS: ...", "- GV chốt: ..." (ngắn gọn ~1 câu, đúng kiến thức vừa học; CẤM câu chốt sáo rỗng, KHÔNG viết "HS dự kiến:", KHÔNG bảng 2 cột, KHÔNG emoji, KHÔNG "- Dự kiến sản phẩm:").
2. QUY TẮC THỜI LƯỢNG BẮT BUỘC:
   - Tổng thời lượng mỗi tiết = ĐÚNG 35 PHÚT.
   - TUYỆT ĐỐI KHÔNG ghi thời lượng "35 phút" cho từng hoạt động riêng lẻ; mỗi hoạt động ghi số phút thực tế (VD: 4 phút, 15 phút, 12 phút, 4 phút) sao cho tổng thời gian các hoạt động trong 1 tiết = ĐÚNG 35 phút.
3. TRUNG THỰC NGỮ LIỆU SGK/SGV:
   - Khi chưa có ảnh trang sách hoặc dữ liệu xác minh nguyên văn trong ngữ cảnh, tuyệt đối KHÔNG tự bịa đoạn văn đọc hay nguyên văn bài tập rồi gắn nhãn là nguyên văn SGK.
`;

  if (lessonType === 'bai_doc') {
    const t1ReadFlow = isPoem
      ? `      * Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài thơ (GV đọc mẫu rõ ràng, truyền cảm, đúng nhịp thơ; cả lớp mở SGK lắng nghe, mắt dò theo từng dòng thơ -> - GV chốt: ...).
      * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ:
        + Luyện đọc từ khó: HS phát hiện các tiếng, từ khó đọc/dễ phát âm sai trong bài thơ; GV ghi bảng, hướng dẫn phát âm và tổ chức luyện đọc từ khó theo các hình thức: luyện đọc cá nhân, luyện đọc nhóm đôi (hai bạn cùng bàn đọc cho nhau nghe và sửa lỗi), đọc trước lớp, đọc đồng thanh cả lớp.
        + Giải nghĩa từ ngữ: GV hướng dẫn HS đọc chú giải từ ngữ trong SGK, giải nghĩa thêm từ khó qua tranh ảnh/ngữ cảnh dòng thơ và tập đặt câu với từ vừa tìm hiểu (cá nhân, nhóm đôi, trình bày trước lớp) -> - GV chốt: ...
      * Hoạt động nhỏ 3: Luyện đọc từng dòng thơ và hướng dẫn ngắt nhịp câu thơ dài:
        + HS đọc nối tiếp từng dòng thơ theo hình thức cá nhân nối tiếp.
        + GV đưa dòng thơ/câu thơ cần chú ý ngắt nhịp lên bảng, hướng dẫn cách ngắt nghỉ hơi tự nhiên theo ý thơ (/ và //), đọc mẫu; tổ chức HS luyện đọc cá nhân, luyện đọc nhóm đôi, đọc trước lớp và cả lớp đọc đồng thanh -> - GV chốt: ...
      * Hoạt động nhỏ 4: Luyện đọc khổ thơ:
        + GV cùng HS xác định các khổ thơ trong bài.
        + Tổ chức luyện đọc nối tiếp từng khổ thơ trong nhóm đôi hoặc nhóm nhỏ (mỗi bạn đọc 1 khổ thơ rồi đổi lượt, góp ý cho bạn); sau đó mời 2–3 nhóm và cá nhân đọc nối tiếp khổ thơ trước lớp, cả lớp lắng nghe và nhận xét -> - GV chốt: ...
      * Hoạt động nhỏ 5: Luyện đọc toàn bài thơ:
        + Tổ chức cho HS luyện đọc toàn bài thơ theo nhóm đôi, sau đó mời 1–2 HS đọc cá nhân toàn bài trước lớp và cả lớp đọc đồng thanh toàn bài; nhận xét theo Thông tư 27 -> - GV chốt: ...`
      : `      * Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài (GV đọc mẫu rõ ràng, diễn cảm, phân biệt giọng người dẫn chuyện và nhân vật; cả lớp mở SGK theo dõi, mắt dò theo từng dòng -> - GV chốt: ...).
      * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ:
        + Luyện đọc từ khó: HS tìm các tiếng, từ ngữ khó đọc hoặc dễ phát âm lẫn thực tế trong bài (l/n, s/x, tr/ch, r/d/gi, thanh hỏi/ngã...); GV ghi bảng, đọc mẫu và tổ chức cho HS luyện đọc theo các hình thức: luyện đọc cá nhân, luyện đọc nhóm đôi (hai bạn cùng bàn đọc và sửa phát âm cho nhau), đọc trước lớp, đọc đồng thanh cả lớp.
        + Giải nghĩa từ ngữ: GV hướng dẫn HS tìm hiểu nghĩa từ trong mục Từ ngữ SGK và từ mới qua tranh minh họa/ngữ cảnh câu văn, khuyến khích HS đặt câu ngắn với từ vừa giải nghĩa (cá nhân, nhóm đôi, trước lớp) -> - GV chốt: ...
      * Hoạt động nhỏ 3: Luyện đọc câu và hướng dẫn đọc ngắt nghỉ câu dài:
        + Tổ chức cho HS đọc nối tiếp từng câu từ đầu đến hết bài theo hình thức cá nhân nối tiếp.
        + Hướng dẫn đọc câu dài: GV treo bảng phụ/trình chiếu các câu văn dài trong bài, hướng dẫn HS phát hiện chỗ ngắt hơi ngắn (/) theo cụm từ có nghĩa, sau dấu phẩy và nghỉ hơi dài (//) sau dấu chấm; GV đọc mẫu câu dài.
        + Tổ chức cho HS luyện đọc câu dài theo các hình thức: luyện đọc cá nhân, luyện đọc nhóm đôi, mời HS đọc trước lớp và cả lớp đọc đồng thanh câu dài -> - GV chốt: ...
      * Hoạt động nhỏ 4: Luyện đọc đoạn:
        + GV cùng HS thống nhất chia bài đọc thành các đoạn văn rõ ràng.
        + Tổ chức luyện đọc đoạn theo nhóm đôi hoặc nhóm nhỏ (các bạn đọc nối tiếp từng đoạn và đổi lượt cho nhau, lắng nghe sửa lỗi cho bạn; GV đến từng nhóm hỗ trợ HS đọc còn chậm).
        + Mời 2–3 nhóm và cá nhân đọc nối tiếp từng đoạn trước lớp; cả lớp lắng nghe, nhận xét bạn đọc đúng từ, ngắt nghỉ đúng câu dài -> - GV chốt: ...
      * Hoạt động nhỏ 5: Luyện đọc toàn bài:
        + Tổ chức cho HS luyện đọc toàn bài theo nhóm đôi (hai bạn cùng bàn đọc toàn bài cho nhau nghe), sau đó mời 1–2 HS đọc cá nhân toàn bài trước lớp; cả lớp lắng nghe, nhận xét theo Thông tư 27 -> - GV chốt: ...`;

    basePrompt += `
4. TIẾN TRÌNH CHI TIẾT DẠNG BÀI ĐỌC (${isPoem ? 'BÀI THƠ' : 'ĐỌC VĂN BẢN'}):
   TIẾT 1 (35 phút – Tập trung đọc đúng, rõ ràng):
   - 1. Hoạt động Mở đầu (~4 phút): Linh hoạt chọn hình thức phù hợp (quan sát tranh-dự đoán, trò chơi ôn bài cũ có tên cụ thể, câu đố hoặc múa hát theo chủ đề; có "- GV chốt:" dẫn vào bài).
   - 2. Hoạt động Hình thành kiến thức mới (~21 phút – BẮT BUỘC CHIA THÀNH 5 HOẠT ĐỘNG NHỎ RÕ RÀNG, CHI TIẾT, ĐA DẠNG HÌNH THỨC CÁ NHÂN – NHÓM ĐÔI – TRƯỚC LỚP – CẢ LỚP):
${t1ReadFlow}
   - 3. Hoạt động Luyện tập, thực hành (~10 phút): Tổ chức thi đua đọc nối tiếp đoạn/toàn bài giữa các nhóm trước lớp và củng cố Tiết 1; không dồn đọc hiểu Tiết 2 sang Tiết 1; kết thúc bằng "- GV chốt: ...".

   TIẾT 2 (SOẠN ĐẶC BIỆT CHI TIẾT – 35 phút – Tìm hiểu bài & Luyện đọc lại/Thi đua đọc):
   - 1. Hoạt động Mở đầu (~4 phút): Ưu tiên trò chơi "Ai đọc hay?", đọc lại đoạn/khổ thơ Tiết 1 hoặc trả lời câu hỏi về nội dung Tiết 1 (-> - GV chốt: ...).
   - 2. Hoạt động Hình thành kiến thức mới (~15 phút – Chia thành các hoạt động nhỏ rõ ràng):
     + * Hoạt động nhỏ 1: Đọc thầm lại bài và tìm hiểu lần lượt TẤT CẢ câu hỏi SGK (không gộp, không bỏ câu cuối) qua đủ 5 bước: Đọc câu hỏi -> Xác định đoạn chứa thông tin -> Thảo luận & Trả lời (linh hoạt hình thức cá nhân, nhóm đôi, nhóm 4, trình bày trước lớp, cả lớp nhận xét) -> Nhận xét -> "- GV chốt: ..." sau từng câu hỏi.
     + * Hoạt động nhỏ 2: Rút ra nội dung chính và ý nghĩa bài đọc (thảo luận nhóm đôi, chia sẻ trước lớp -> "- GV chốt: ..." ngắn gọn, dễ hiểu).
   - 3. Hoạt động Luyện tập, thực hành (~12 phút – BẮT BUỘC CÓ LUYỆN ĐỌC LẠI PHÙ HỢP + ĐẦY ĐỦ BÀI TẬP LUYỆN TẬP THEO VĂN BẢN ĐỌC SGK):
     ${isPoem
       ? '+ Thi đọc diễn cảm bài thơ / thi đọc khổ thơ yêu thích / đọc nối tiếp khổ thơ (cá nhân, nhóm đôi, trước lớp, cả lớp; chỉ học thuộc lòng nếu SGK yêu cầu) -> nhận xét & "- GV chốt: ...".'
       : '+ Nếu văn bản có lời thoại: Tổ chức **Thi đọc phân vai** (xác định nhân vật & người dẫn chuyện, hướng dẫn giọng đọc từng nhân vật, đọc mẫu đối thoại, chia nhóm phân vai, luyện đọc, mời 2–3 nhóm thi đọc phân vai trước lớp, nhận xét theo 5 tiêu chí: đọc đúng lời nhân vật, đọc rõ ràng, ngắt nghỉ phù hợp, thể hiện giọng đọc phù hợp, phối hợp tốt với bạn -> "- GV chốt: ..."). Nếu là văn bản kể chuyện/miêu tả không có lời thoại: Tổ chức **Thi đọc thể hiện cảm xúc**. Nếu là văn bản thông tin: Thi đọc rõ ràng, chính xác, ngắt nghỉ đúng và nhấn giọng thông tin quan trọng.'}
     + Giải chi tiết từng bài tập mục Luyện tập theo văn bản đọc SGK (* Bài 1..., * Bài 2...), mỗi bài tập có "- GV chốt: ..." riêng.
   - 4. Hoạt động Vận dụng, trải nghiệm (~4 phút): Liên hệ nội dung bài với cuộc sống của HS lớp 2 (-> "- GV chốt: ...").
`;
  } else if (lessonType === 'viet') {
    basePrompt += `
4. TIẾN TRÌNH DẠNG BÀI VIẾT (1 TIẾT = 35 PHÚT – PHÂN BIỆT RÕ 3 LOẠI, MỖI HOẠT ĐỘNG HÌNH THÀNH KIẾN THỨC MỚI CHIA THÀNH CÁC HOẠT ĐỘNG NHỎ RÕ RÀNG):
   - Viết chữ hoa: Mở đầu (4p) -> Hình thành kiến thức mới (13p: * Hoạt động nhỏ 1: Quan sát mẫu chữ hoa và phân tích độ cao, các nét [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 2: GV viết mẫu và hướng dẫn quy trình đặt bút, lia bút, nét nối [cả lớp quan sát]; * Hoạt động nhỏ 3: Luyện viết chữ hoa và từ ứng dụng trên bảng con [cá nhân, nhóm đôi nhận xét, giơ bảng trước lớp] -> "- GV chốt:") -> Luyện tập, thực hành (14p: viết chữ hoa, từ ứng dụng, câu ứng dụng vào vở -> "- GV chốt:") -> Vận dụng (4p).
   - Chính tả (Nghe–viết / Nhìn–viết & Bài tập chính tả): Mở đầu (4p) -> Hình thành kiến thức mới (18p: * Hoạt động nhỏ 1: Đọc đoạn chính tả và tìm hiểu nội dung [cá nhân, cả lớp]; * Hoạt động nhỏ 2: Nhận diện chữ viết hoa, dấu câu và luyện viết từ khó vào bảng con [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 3: Viết chính tả vào vở và soát lỗi theo cặp [cá nhân viết, nhóm đôi đổi vở soát lỗi] -> "- GV chốt:") -> Luyện tập, thực hành (13p: soạn riêng từng bài tập chính tả SGK, không bỏ bài cuối).
   - Viết đoạn văn (KHÔNG áp dụng quy trình chính tả; KHÔNG viết sẵn bài mẫu cho HS chép máy móc): Mở đầu (4p) -> Hình thành kiến thức mới (11p: * Hoạt động nhỏ 1: Tìm hiểu yêu cầu đề bài và câu hỏi gợi ý SGK [cá nhân, cả lớp]; * Hoạt động nhỏ 2: Tìm ý và tập nói từng câu theo gợi ý [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 3: Sắp xếp các ý thành đoạn văn [nhóm đôi, trước lớp] -> "- GV chốt:") -> Luyện tập, thực hành (16p: Nói trước khi viết -> Viết đoạn văn -> Đọc và sửa bài về nội dung, câu, chữ viết, dấu câu -> "- GV chốt:") -> Vận dụng (4p).
`;
  } else if (lessonType === 'luyen_tu_va_cau') {
    basePrompt += `
4. TIẾN TRÌNH DẠNG BÀI LUYỆN TỪ VÀ CÂU (1 TIẾT = 35 PHÚT):
   - 1. Hoạt động Mở đầu (4p): Trò chơi tìm từ / ghép từ / đoán từ qua tranh / đặt câu nhanh (-> - GV chốt: ...).
   - 2. Hoạt động Hình thành kiến thức mới (8p – chia rõ: * Hoạt động nhỏ 1: Tìm hiểu ngữ liệu/ví dụ mẫu trong SGK [cá nhân, nhóm đôi]; * Hoạt động nhỏ 2: Nhận biết đặc điểm từ ngữ/kiểu câu và nêu ví dụ bước đầu [trước lớp, cả lớp] -> - GV chốt: ...).
   - 3. Hoạt động Luyện tập, thực hành (19p): MỖI BÀI TẬP SOẠN RIÊNG đủ 7 bước (Đọc yêu cầu -> Xác định nhiệm vụ -> Hướng dẫn -> Thực hiện [cá nhân/nhóm đôi/trước lớp] -> Chữa bài -> "- GV chốt: ..." riêng biệt -> Chuyển bài). Không dùng chung 1 câu chốt cho mọi bài tập.
   - 4. Hoạt động Vận dụng, trải nghiệm (4p).
`;
  } else if (lessonType === 'noi_va_nghe') {
    basePrompt += `
4. TIẾN TRÌNH DẠNG BÀI NÓI VÀ NGHE / KỂ CHUYỆN (1 TIẾT = 35 PHÚT):
   - Xác định đúng dạng (Nói và nghe trao đổi theo chủ đề hoặc Kể chuyện: theo tranh / 1 đoạn / toàn bộ / theo vai / theo gợi ý). Không bắt HS học thuộc nguyên văn câu chuyện.
   - 1. Hoạt động Mở đầu (4p) -> 2. Hoạt động Hình thành kiến thức mới (10p: * Hoạt động nhỏ 1: Quan sát tranh minh họa và tìm hiểu câu hỏi gợi ý [cá nhân, nhóm đôi]; * Hoạt động nhỏ 2: Nghe kể mẫu/xác định trình tự sự việc và cách trình bày [cả lớp, trước lớp] -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (17p: luyện nói/kể theo cặp/nhóm -> trình bày trước lớp -> lắng nghe, nhận xét & "- GV chốt:") -> 4. Hoạt động Vận dụng, trải nghiệm (4p: liên hệ ý nghĩa thực tế).
`;
  } else if (lessonType === 'doc_mo_rong') {
    basePrompt += `
4. TIẾN TRÌNH DẠNG BÀI ĐỌC MỞ RỘNG (1 TIẾT = 35 PHÚT):
   - 1. Hoạt động Mở đầu (4p) -> 2. Hoạt động Hình thành kiến thức mới (10p: * Hoạt động nhỏ 1: Giới thiệu và đọc sách/văn bản theo chủ điểm [cá nhân]; * Hoạt động nhỏ 2: Ghi chép tên bài, tác giả, chi tiết yêu thích vào phiếu đọc sách [cá nhân, nhóm đôi] -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (16p: chia sẻ nhóm/lớp, phiếu đọc sách, nhận xét -> "- GV chốt:") -> 4. Hoạt động Vận dụng, trải nghiệm (5p: duy trì thói quen đọc sách).
`;
  } else if (lessonType === 'on_tap') {
    basePrompt += `
4. TIẾN TRÌNH DẠNG BÀI ÔN TẬP (35 PHÚT/TIẾT):
   - Bám đúng cấu trúc ôn tập SGK (ôn đọc, thi đọc, đọc hiểu, LTVC, chính tả, viết đoạn, nói và nghe, kể chuyện). Không tự tạo đề kiểm tra thay bài ôn tập SGK. Mỗi nhiệm vụ có yêu cầu, hướng dẫn, HS thực hiện (cá nhân, nhóm đôi, trước lớp, cả lớp), kiểm tra, nhận xét và "- GV chốt: ...". Tổng thời gian mỗi tiết = 35 phút.
`;
  }

  return basePrompt;
}

/**
 * Xây dựng và chuẩn hóa chi tiết các hoạt động nhỏ bên trong "2. Hoạt động Hình thành kiến thức mới"
 * cho môn Tiếng Việt lớp 2 (KNTT), đảm bảo không bao giờ bị sơ sài.
 * Đặc biệt với Tiết 1 bài Đọc: Bắt buộc có đủ 5 hoạt động nhỏ:
 *   - Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài
 *   - Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ
 *   - Hoạt động nhỏ 3: Luyện đọc câu và hướng dẫn đọc ngắt nghỉ câu dài
 *   - Hoạt động nhỏ 4: Luyện đọc đoạn (hoặc khổ thơ)
 *   - Hoạt động nhỏ 5: Luyện đọc toàn bài
 * với đầy đủ các hình thức: luyện đọc cá nhân, nhóm đôi, đọc trước lớp, cả lớp.
 */
export function ensureDetailedTv2ExplorationProcedure(params: {
  procedure: string;
  goal?: string;
  lessonTitle?: string;
  lessonType?: LessonTypeGrade2;
  periodIndex?: number;
  isPoem?: boolean;
  vocabStr?: string;
  pageStr?: string;
}): { procedure: string; goal: string; enriched: boolean } {
  const rawProc = String(params.procedure || '').trim();
  const cleanTitle = String(params.lessonTitle || 'bài học')
    .replace(/^Kế hoạch bài dạy(?:\s+môn)?(?:\s+Tiếng Việt)?(?:\s+Lớp\s*2)?\s*[:\-–]?\s*/i, '')
    .replace(/^MÔN\s*:\s*TIẾNG VIỆT[^\n]*\n?/i, '')
    .replace(/^BÀI\s*:\s*/i, '')
    .trim() || 'bài học';
  const pIdx = Number(params.periodIndex) || 1;
  const detected = params.lessonType || detectLessonTypeGrade2({ title: cleanTitle, readingPassage: rawProc }).lessonType;
  const isPoem = typeof params.isPoem === 'boolean' ? params.isPoem : isTv2PoemLesson(cleanTitle, rawProc);
  const pageNote = params.pageStr ? ` trang ${params.pageStr}` : '';

  // Trích xuất từ khó / từ ngữ có sẵn trong rawProc nếu AI đã nêu cụ thể
  const extractedWordsMatch = rawProc.match(/(?:từ khó|phát âm|giải nghĩa(?: từ)?)[^:\n]*:\s*([^\n.]{4,140})/i);
  const vocabHint =
    params.vocabStr && params.vocabStr !== 'từ ngữ trọng tâm trong bài'
      ? params.vocabStr
      : extractedWordsMatch
      ? extractedWordsMatch[1].trim()
      : 'các tiếng, từ ngữ khó phát âm và từ ngữ trong mục Từ ngữ SGK';

  if (detected === 'bai_doc' && pIdx === 1) {
    const hasSubAct1 = /Hoạt động nhỏ\s*1/i.test(rawProc) && /đọc mẫu/i.test(rawProc);
    const hasSubAct2 = /Hoạt động nhỏ\s*2/i.test(rawProc) && /từ khó/i.test(rawProc) && /giải nghĩa/i.test(rawProc);
    const hasSubAct3 = /Hoạt động nhỏ\s*3/i.test(rawProc) && /(?:câu dài|ngắt nghỉ|dòng thơ)/i.test(rawProc);
    const hasSubAct4 = /Hoạt động nhỏ\s*4/i.test(rawProc) && /(?:đọc đoạn|khổ thơ)/i.test(rawProc);
    const hasSubAct5 = /Hoạt động nhỏ\s*5/i.test(rawProc) && /toàn bài/i.test(rawProc);
    const hasAllForms =
      /cá nhân/i.test(rawProc) &&
      /nhóm đôi/i.test(rawProc) &&
      /trước lớp/i.test(rawProc) &&
      /cả lớp/i.test(rawProc);

    if (hasSubAct1 && hasSubAct2 && hasSubAct3 && hasSubAct4 && hasSubAct5 && hasAllForms && rawProc.split('\n').length >= 20) {
      return {
        procedure: rawProc,
        goal:
          params.goal && params.goal.trim().length >= 25
            ? params.goal.trim()
            : isPoem
            ? `Nghe đọc mẫu; luyện đọc đúng từ khó và giải nghĩa từ; luyện đọc dòng thơ và ngắt nhịp câu thơ; luyện đọc khổ thơ và đọc toàn bài thơ "${cleanTitle}" qua các hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp.`
            : `Nghe đọc mẫu; luyện đọc đúng từ khó và giải nghĩa từ; luyện đọc câu và hướng dẫn ngắt nghỉ hơi câu dài; luyện đọc đoạn và đọc toàn bài "${cleanTitle}" qua các hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp.`,
        enriched: false,
      };
    }

    // Giữ lại các trích dẫn câu dài hoặc từ ngữ đặc thù nếu AI đã sinh trong rawProc
    const customLongSentenceMatch = rawProc.match(/(?:câu dài|ngắt hơi|ngắt nhịp)[^:\n]*:\s*[“"']?([^”"'\n]{15,180})[”"']?/i);
    const longSentenceHint = customLongSentenceMatch
      ? ` (ví dụ câu trong bài: "${customLongSentenceMatch[1].trim()}")`
      : '';

    const detailedReadingP1Proc = isPoem
      ? `* Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài thơ
- GV: Đọc mẫu toàn bài thơ "${cleanTitle}" với giọng đọc rõ ràng, truyền cảm, ngắt nghỉ đúng nhịp thơ; yêu cầu cả lớp mở SGK${pageNote}, mắt dò theo từng dòng thơ và tai lắng nghe.
- HS: Cả lớp mở SGK, chăm chú lắng nghe GV đọc mẫu, chỉ tay dò theo từng dòng thơ và nhận biết giọng đọc chung của bài thơ.
- GV chốt: Khi đọc bài thơ "${cleanTitle}", các con cần đọc với giọng nhẹ nhàng, tình cảm và ngắt nhịp tự nhiên ở cuối mỗi dòng thơ, khổ thơ.
* Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ
- GV: Yêu cầu HS đọc thầm từng khổ thơ để tìm các tiếng, từ ngữ khó đọc hoặc dễ phát âm lẫn (chú ý các âm đầu l/n, s/x, tr/ch, r/d/gi, vần khó và thanh hỏi/ngã: ${vocabHint}); GV ghi từ khó lên bảng và đọc mẫu chuẩn xác từng từ.
- HS: Cá nhân phát hiện và nêu các từ khó trong bài thơ; cả lớp chú ý lắng nghe GV phân tích và đọc mẫu.
- GV: Tổ chức cho HS luyện đọc từ khó theo các hình thức: luyện đọc cá nhân (mời 4–5 HS đọc nối tiếp từng từ khó, hỗ trợ ngay HS đọc còn chậm), luyện đọc nhóm đôi (hai bạn cùng bàn đọc cho nhau nghe và sửa lỗi phát âm cho bạn), mời đại diện đọc trước lớp và cho cả lớp đọc đồng thanh các từ khó.
- HS: Thực hành luyện đọc từ khó cá nhân, luyện đọc trong nhóm đôi, đọc trước lớp và đọc đồng thanh cả lớp; nhận xét bạn phát âm.
- GV: Tổ chức giải nghĩa từ ngữ: hướng dẫn HS đọc lời chú giải từ ngữ trong SGK kết hợp quan sát tranh minh họa và ngữ cảnh dòng thơ; yêu cầu HS trao đổi nhóm đôi để giải thích nghĩa từ và tập đặt câu với từ vừa tìm hiểu trước lớp.
- HS: Đọc chú giải SGK, thảo luận nhóm đôi nêu nghĩa của từ và trình bày câu vừa đặt trước lớp; các bạn nhận xét, bổ sung.
- GV chốt: Các con đã phát âm đúng các từ ngữ khó và hiểu rõ nghĩa của từ mới để đọc bài thơ trôi chảy, đúng ý hơn.
* Hoạt động nhỏ 3: Luyện đọc câu thơ (dòng thơ) và hướng dẫn ngắt nhịp câu thơ dài
- GV: Tổ chức cho HS đọc nối tiếp từng dòng thơ từ đầu đến hết bài theo hình thức cá nhân nối tiếp để rèn đọc đúng tiếng, từ trong từng dòng thơ.
- HS: Đọc cá nhân nối tiếp từng dòng thơ theo dãy bàn; cả lớp theo dõi SGK và nhận xét bạn đọc.
- GV: Trình chiếu (hoặc treo bảng phụ) các dòng thơ/câu thơ dài cần chú ý ngắt nhịp trong bài${longSentenceHint}; hướng dẫn HS phát hiện vị trí ngắt nhịp tự nhiên theo cụm từ có nghĩa (/) và nghỉ hơi cuối dòng thơ (//), sau đó GV đọc mẫu.
- HS: Quan sát trên bảng, nêu cách ngắt nhịp hợp lí và lắng nghe GV đọc mẫu.
- GV: Tổ chức cho HS luyện đọc dòng thơ/câu thơ dài theo các hình thức: luyện đọc cá nhân (3–4 HS đọc lại), luyện đọc nhóm đôi (hai bạn cùng bàn đọc cho nhau nghe và góp ý chỗ ngắt nhịp), mời đại diện đọc trước lớp và cho cả lớp đọc đồng thanh lại câu thơ.
- HS: Thực hành luyện đọc câu thơ cá nhân, luyện đọc theo nhóm đôi, đọc trước lớp và đọc đồng thanh cả lớp.
- GV chốt: Khi đọc từng dòng thơ, các con cần ngắt nhịp nhẹ nhàng theo cụm từ có nghĩa và nghỉ hơi đúng sau mỗi dòng thơ để câu thơ ngân vang, rõ ý.
* Hoạt động nhỏ 4: Luyện đọc đoạn (khổ thơ)
- GV: Cùng HS xác định các khổ thơ của bài thơ "${cleanTitle}" và nêu rõ vị trí từ dòng đầu đến dòng cuối của mỗi khổ thơ.
- HS: Quan sát SGK, xác định số khổ thơ trong bài và đánh dấu nhẹ vào sách.
- GV: Tổ chức cho HS luyện đọc khổ thơ theo nhóm đôi hoặc nhóm nhỏ: các bạn trong nhóm phân công đọc nối tiếp từng khổ thơ rồi đổi lượt để bạn nào cũng được đọc đủ các khổ thơ; GV đi đến từng nhóm lắng nghe, sửa phát âm và hỗ trợ HS đọc còn chậm.
- HS: Luyện đọc nối tiếp từng khổ thơ trong nhóm đôi / nhóm nhỏ; lắng nghe và góp ý nhẹ nhàng giúp bạn sửa chỗ còn vấp.
- GV: Mời 2–3 nhóm và một số cá nhân đọc nối tiếp các khổ thơ trước lớp; hướng dẫn cả lớp lắng nghe và nhận xét theo tiêu chí: đọc đúng từ, to rõ ràng, ngắt nhịp đúng.
- HS: Đại diện các nhóm và cá nhân đọc nối tiếp khổ thơ trước lớp; cả lớp lắng nghe, nhận xét và bình chọn nhóm đọc tốt.
- GV chốt: Các con đã nắm rõ các khổ thơ và phối hợp luyện đọc theo nhóm đôi, nhóm nhỏ và đọc trước lớp rất nhịp nhàng, rõ ràng.
* Hoạt động nhỏ 5: Luyện đọc toàn bài thơ
- GV: Tổ chức cho HS luyện đọc toàn bài thơ: yêu cầu HS luyện đọc toàn bài thơ theo nhóm đôi (hai bạn cùng bàn lần lượt đọc cả bài thơ cho nhau nghe), sau đó mời 1–2 HS đọc cá nhân toàn bài trước lớp và cho cả lớp đọc đồng thanh toàn bài thơ.
- HS: Luyện đọc toàn bài thơ trong nhóm đôi; 1–2 HS đứng dậy đọc toàn bài trước lớp và cả lớp đọc đồng thanh; theo dõi SGK và nhận xét bạn.
- GV: Nhận xét cụ thể theo Thông tư 27, khen ngợi những bạn đọc đúng, rõ ràng, ngắt nhịp tốt và động viên những bạn có tiến bộ.
- GV chốt: Qua 5 hoạt động nhỏ vừa rồi, các con đã luyện đọc rất tốt từ từ khó, giải nghĩa từ, đọc từng dòng thơ, đọc khổ thơ đến đọc trôi chảy toàn bài thơ "${cleanTitle}".`
      : `* Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài
- GV: Đọc mẫu toàn bài đọc "${cleanTitle}" với giọng rõ ràng, diễn cảm, tốc độ vừa phải, ngắt nghỉ đúng dấu câu và phân biệt giọng người dẫn chuyện với giọng nhân vật; yêu cầu cả lớp mở SGK${pageNote}, mắt dò theo từng dòng và tai lắng nghe.
- HS: Cả lớp mở SGK, chăm chú lắng nghe GV đọc mẫu, chỉ tay dò theo văn bản và nhận biết giọng đọc chung của toàn bài.
- GV chốt: Khi đọc bài "${cleanTitle}", các con cần đọc với giọng rõ ràng, tự nhiên và chú ý ngắt nghỉ hơi đúng ở các dấu câu.
* Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ
- GV: Yêu cầu HS đọc thầm từng đoạn (hoặc đọc nối tiếp câu lượt 1) để tìm các tiếng, từ ngữ khó đọc, dễ phát âm sai trong bài (chú ý phân biệt âm đầu l/n, s/x, tr/ch, r/d/gi, vần khó và thanh hỏi/ngã: ${vocabHint}); GV ghi các từ khó lên bảng và đọc mẫu chuẩn xác từng từ.
- HS: Cá nhân phát hiện và nêu các từ khó trong bài đọc; cả lớp lắng nghe GV hướng dẫn cách phát âm.
- GV: Tổ chức cho HS luyện đọc từ khó theo các hình thức đa dạng: luyện đọc cá nhân (gọi 4–5 HS đọc nối tiếp từng từ khó, chú ý hỗ trợ HS đọc còn chậm), luyện đọc nhóm đôi (hai bạn cùng bàn đọc cho nhau nghe và sửa phát âm cho bạn), mời HS đọc trước lớp và cho cả lớp đọc đồng thanh các từ khó.
- HS: Thực hành luyện đọc từ khó cá nhân, luyện đọc theo nhóm đôi, đọc trước lớp và đọc đồng thanh cả lớp; lắng nghe và nhận xét bạn.
- GV: Tổ chức giải nghĩa từ ngữ: hướng dẫn HS đọc phần Từ ngữ (chú giải) trong SGK kết hợp quan sát tranh minh họa hoặc đặt từ vào ngữ cảnh câu văn trong bài; yêu cầu HS trao đổi nhóm đôi giải thích nghĩa từ theo cách hiểu và tập đặt câu ngắn với từ vừa giải nghĩa trước lớp.
- HS: Đọc lời giải nghĩa từ trong SGK, thảo luận nhóm đôi để giải thích nghĩa từ và trình bày câu vừa đặt trước lớp; các bạn khác lắng nghe, bổ sung.
- GV chốt: Các con đã phát âm chuẩn xác các từ khó và hiểu rõ nghĩa của các từ ngữ mới để đọc đúng và hiểu câu văn trong bài.
* Hoạt động nhỏ 3: Luyện đọc câu và hướng dẫn đọc ngắt nghỉ câu dài
- GV: Tổ chức cho HS đọc nối tiếp từng câu từ đầu đến hết bài theo hình thức cá nhân nối tiếp để rèn đọc đúng toàn bộ tiếng, từ trong từng câu văn.
- HS: Đọc cá nhân nối tiếp từng câu theo dãy bàn; cả lớp theo dõi SGK và nhận xét bạn đọc sót tiếng hoặc phát âm chưa chuẩn.
- GV: Treo bảng phụ (hoặc trình chiếu) các câu văn dài, câu khó ngắt hơi trong bài đọc${longSentenceHint}; đặt câu hỏi hướng dẫn HS phát hiện chỗ ngắt hơi ngắn (/) sau dấu phẩy, giữa các cụm từ có nghĩa và nghỉ hơi dài (//) sau dấu chấm cuối câu; GV đọc mẫu câu dài.
- HS: Quan sát câu dài trên bảng, trao đổi nhanh để xác định vị trí ngắt nghỉ hơi và lắng nghe GV đọc mẫu.
- GV: Tổ chức cho HS luyện đọc câu dài theo nhiều hình thức: luyện đọc cá nhân (3–4 HS đọc lại câu dài), luyện đọc nhóm đôi (hai bạn cùng bàn thay phiên đọc câu dài và góp ý cách ngắt hơi cho nhau), mời đại diện đọc trước lớp và cho cả lớp đọc đồng thanh lại câu dài.
- HS: Thực hành luyện đọc câu dài cá nhân, luyện đọc trong nhóm đôi, đọc trước lớp và đọc đồng thanh cả lớp; nhận xét cách ngắt nghỉ hơi của bạn.
- GV chốt: Khi gặp câu văn dài, các con cần chú ý ngắt hơi đúng sau dấu phẩy và theo cụm từ có nghĩa, nghỉ hơi đúng sau dấu chấm để câu văn rõ ý, không bị hụt hơi.
* Hoạt động nhỏ 4: Luyện đọc đoạn
- GV: Hướng dẫn HS cùng thống nhất cách chia văn bản "${cleanTitle}" thành các đoạn văn rõ ràng (nêu rõ câu mở đầu và câu kết thúc của từng đoạn).
- HS: Quan sát SGK, xác định số đoạn của bài đọc và đánh dấu nhẹ vị trí từng đoạn.
- GV: Tổ chức cho HS luyện đọc đoạn theo nhóm đôi hoặc nhóm nhỏ (tương ứng số đoạn trong bài): các bạn trong nhóm phân công đọc nối tiếp từng đoạn rồi đổi lượt để bạn nào cũng được luyện đọc đủ các đoạn; GV đi đến từng nhóm lắng nghe, hướng dẫn và hỗ trợ trực tiếp HS đọc còn chậm.
- HS: Thực hành đọc nối tiếp từng đoạn trong nhóm đôi / nhóm nhỏ; lắng nghe và nhắc bạn phát âm đúng từ khó, ngắt nghỉ đúng câu dài.
- GV: Mời 2–3 nhóm và một số cá nhân đọc nối tiếp các đoạn trước lớp; hướng dẫn cả lớp lắng nghe và nhận xét theo tiêu chí: đọc đúng tiếng/từ, đọc to rõ ràng, ngắt nghỉ đúng câu dài và dấu câu.
- HS: Đại diện các nhóm và cá nhân đọc nối tiếp từng đoạn trước lớp; cả lớp lắng nghe, nhận xét và bình chọn nhóm đọc tốt.
- GV chốt: Các con đã nắm rõ cách chia đoạn và phối hợp luyện đọc đoạn theo nhóm đôi, nhóm nhỏ và đọc trước lớp rất rõ ràng, mạch lạc.
* Hoạt động nhỏ 5: Luyện đọc toàn bài
- GV: Tổ chức cho HS luyện đọc toàn bài: trước hết yêu cầu HS luyện đọc toàn bài theo nhóm đôi (hai bạn cùng bàn lần lượt đọc toàn bài cho nhau nghe), sau đó mời 1–2 HS đọc cá nhân toàn bài trước lớp.
- HS: Luyện đọc toàn bài trong nhóm đôi; 1–2 HS đứng dậy đọc cá nhân toàn bài trước lớp, cả lớp theo dõi SGK và lắng nghe.
- GV: Mời HS nhận xét phần đọc toàn bài của bạn; GV nhận xét cụ thể theo Thông tư 27, khen ngợi những bạn đọc to, rõ, ngắt nghỉ đúng và động viên những bạn có tiến bộ.
- GV chốt: Qua 5 hoạt động nhỏ của phần Hình thành kiến thức mới, các con đã luyện đọc rất tốt từ từ khó, giải nghĩa từ, đọc câu dài, đọc đoạn đến đọc trôi chảy toàn bài "${cleanTitle}".`;

    return {
      procedure: detailedReadingP1Proc,
      goal: isPoem
        ? `Nghe đọc mẫu; luyện đọc đúng từ khó và giải nghĩa từ; luyện đọc dòng thơ và ngắt nhịp câu thơ; luyện đọc khổ thơ và đọc toàn bài thơ "${cleanTitle}" qua các hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp.`
        : `Nghe đọc mẫu; luyện đọc đúng từ khó và giải nghĩa từ; luyện đọc câu và hướng dẫn ngắt nghỉ hơi câu dài; luyện đọc đoạn và đọc toàn bài "${cleanTitle}" qua các hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp.`,
      enriched: true,
    };
  }

  // Với Tiết 2 Bài đọc hoặc các dạng bài khác: nếu chưa chia thành "* Hoạt động nhỏ" và còn quá ngắn (< 8 dòng), bổ sung cấu trúc hoạt động nhỏ rõ ràng
  if (!/Hoạt động nhỏ\s*1/i.test(rawProc) && rawProc.split('\n').length < 8) {
    if (detected === 'bai_doc' && pIdx >= 2) {
      const enrichedP2 = `* Hoạt động nhỏ 1: Đọc thầm lại bài và tìm hiểu lần lượt các câu hỏi trong SGK
${rawProc}
- GV: Tổ chức cho HS trao đổi theo các hình thức cá nhân, thảo luận nhóm đôi và trình bày trước lớp từng câu hỏi tìm hiểu bài; cả lớp lắng nghe, nhận xét và bổ sung.
- HS: Thực hiện đọc thầm đoạn văn liên quan, thảo luận nhóm đôi và trả lời từng câu hỏi trước lớp.
* Hoạt động nhỏ 2: Rút ra nội dung chính và ý nghĩa của bài đọc
- GV: Yêu cầu HS thảo luận nhóm đôi trả lời câu hỏi: "Qua bài đọc ${cleanTitle}, con hiểu được điều gì?" rồi mời đại diện chia sẻ trước lớp.
- HS: Trao đổi nhóm đôi, 2–3 HS nêu nội dung và bài học rút ra trước lớp; cả lớp lắng nghe, nhắc lại ý chính.
- GV chốt: Các con đã trả lời đúng các câu hỏi tìm hiểu bài và nắm vững nội dung, ý nghĩa giáo dục của bài đọc "${cleanTitle}".`;
      return {
        procedure: enrichedP2,
        goal: params.goal || `Đọc hiểu chi tiết từng câu hỏi SGK và rút ra nội dung chính của bài "${cleanTitle}" qua hình thức cá nhân, nhóm đôi, trước lớp, cả lớp.`,
        enriched: true,
      };
    }
  }

  return {
    procedure: rawProc,
    goal: params.goal || 'Hoàn thành mục tiêu Hoạt động Hình thành kiến thức mới.',
    enriched: false,
  };
}

