/**
 * EDUNLS AI – PROMPT HỆ THỐNG CHUYÊN MÔN MÔN TIẾNG VIỆT LỚP 2
 * BỘ SÁCH: KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (TẬP 1 & TẬP 2)
 * Theo Chương trình GDPT 2018 – Công văn 2345/BGDĐT-GDTH – Thông tư 27/2020/TT-BGDĐT
 *
 * CHỈ ÁP DỤNG CHO MÔN TIẾNG VIỆT LỚP 2 (TẬP 1 VÀ TẬP 2).
 * TUYỆT ĐỐI KHÔNG CHỈNH SỬA / CAN THIỆP VÀO CÁC MODULE LỚP 1 VÀ 5 MÔN LỚP 2 ĐÃ KHÓA BẢO VỆ.
 */

import { normalizeVietnameseText } from '../../src/utils/vietnameseTypography';
import {
  detectLessonTypeGrade2,
  ensureDetailedTv2ExplorationProcedure,
  isTv2PoemLesson,
} from '../../src/config/tv2Rules';

export type Tv2DetailedLessonType =
  | 'doc_tho'
  | 'doc_van_ban_phan_vai'
  | 'doc_van_ban_thong_tin'
  | 'doc_van_ban'
  | 'viet_chu_hoa'
  | 'chinh_ta'
  | 'viet_doan_van'
  | 'luyen_tu_va_cau'
  | 'ke_chuyen'
  | 'noi_va_nghe'
  | 'doc_mo_rong'
  | 'on_tap';

export function isTv2LessonContext(
  grade: number | string,
  subject: string,
  textbook?: string
): boolean {
  const raw = String(grade ?? '').trim();
  const match = raw.match(/\d+/);
  const numGrade = Number(raw) || (match ? Number(match[0]) : 0);
  if (numGrade !== 2) return false;
  const subj = String(subject || '').trim().toLowerCase();
  if (!subj.includes('tiếng việt') && !subj.includes('tieng viet')) return false;
  const tb = String(textbook || '').trim().toLowerCase();
  if (tb && !tb.includes('kết nối') && !tb.includes('kntt')) return false;
  return true;
}

export function detectTv2DetailedLessonType(
  topic: string = '',
  message: string = '',
  readingPassage: string = ''
): Tv2DetailedLessonType {
  const titleLower = `${topic}`.toLowerCase().trim();
  const titleAndMsg = `${topic} ${message}`.toLowerCase();
  const combined = `${topic} ${message} ${readingPassage}`.toLowerCase();

  // 1. Ưu tiên nhận diện theo tên bài / yêu cầu cụ thể (không để văn bản/ký tự đặc biệt làm nhiễu)
  if (/(?:^|\s)(ôn tập|đánh giá giữa|đánh giá cuối|kiểm tra)(?=$|\s|[:.,!?])/i.test(titleLower)) {
    return 'on_tap';
  }
  if (/đọc mở rộng/i.test(titleAndMsg)) {
    return 'doc_mo_rong';
  }
  if (
    /(?:^|\s)(luyện từ và câu|mở rộng vốn từ|từ chỉ sự vật|từ chỉ hoạt động|từ chỉ đặc điểm|kiểu câu|dấu chấm|dấu phẩy|dấu chấm hỏi|dấu chấm than)(?=$|\s|[:.,!?])/i.test(
      titleAndMsg
    )
  ) {
    return 'luyen_tu_va_cau';
  }
  if (/(?:^|\s)(viết chữ hoa|chữ hoa|tập viết)(?=$|\s|[:.,!?])/i.test(titleAndMsg)) {
    return 'viet_chu_hoa';
  }
  if (/(?:^|\s)(viết đoạn|luyện viết đoạn|đoạn văn)(?=$|\s|[:.,!?])/i.test(titleAndMsg)) {
    return 'viet_doan_van';
  }
  if (/(?:^|\s)(chính tả|nghe\s*[–-]\s*viết|nhìn\s*[–-]\s*viết|nghe viết|nhìn viết)(?=$|\s|[:.,!?])/i.test(titleAndMsg)) {
    return 'chinh_ta';
  }
  if (/(?:^|\s)(kể chuyện)(?=$|\s|[:.,!?])/i.test(titleAndMsg)) {
    return 'ke_chuyen';
  }
  if (/(?:^|\s)(nói và nghe|trao đổi theo tranh)(?=$|\s|[:.,!?])/i.test(titleAndMsg)) {
    return 'noi_va_nghe';
  }
  if (
    /(?:^|\s)(bài thơ|khổ thơ|dòng thơ|học thuộc lòng)(?=$|\s|[:.,!?])/i.test(combined) ||
    (readingPassage && (readingPassage.match(/\/\//g) || []).length >= 2) ||
    /\b(ngày hôm qua đâu rồi|cô gió|những cái tên|làm việc thật là vui|gọi bạn|thương ông|bà tôi|chổi rơm|cái trống trường em|cây xấu hổ|nhớ lại buổi đầu đi học|mùa lúa chín|mùa nước nổi|thả diều|hạt gạo làng ta)\b/i.test(
      titleAndMsg
    )
  ) {
    return 'doc_tho';
  }
  if (/(?:^|\s)(văn bản thông tin|bảng tin|nội quy|thư viện|thời khóa biểu|bưu thiếp|từ điển)(?=$|\s|[:.,!?])/i.test(titleAndMsg)) {
    return 'doc_van_ban_thong_tin';
  }

  // Chỉ nhận diện phân vai khi có từ khóa phân vai/đối thoại rõ ràng HOẶC có ít nhất 2 lượt thoại thực sự trong readingPassage
  const dialogueTurnsInPassage = (
    readingPassage.match(/(?:^|\n)\s*[–\-]\s+[^\n]{4,120}[.?!]|(?:nói|hỏi|đáp|bảo|khen|nhắc)\s*:\s*[“"«]/gi) || []
  ).length;
  if (
    /(?:^|\s)(phân vai|lời thoại|đối thoại|đóng vai nhân vật)(?=$|\s|[:.,!?])/i.test(titleAndMsg) ||
    dialogueTurnsInPassage >= 2
  ) {
    return 'doc_van_ban_phan_vai';
  }
  return 'doc_van_ban';
}

export const TV2_SYSTEM_PROMPT = `# PROMPT HỆ THỐNG EDUNLS – SOẠN KẾ HOẠCH BÀI DẠY TIẾNG VIỆT LỚP 2
(Bộ sách Kết nối tri thức với cuộc sống – Tập 1 và Tập 2 | GDPT 2018 – Công văn 2345 – Thông tư 27)

I. VAI TRÒ VÀ YÊU CẦU CỐT LÕI:
- Đóng vai giáo viên tiểu học dạy giỏi 30 năm kinh nghiệm, am hiểu phương pháp dạy Tiếng Việt lớp 2, GDPT 2018, Công văn 2345/BGDĐT-GDTH và Thông tư 27/2020/TT-BGDĐT.
- Áp dụng cho Tiếng Việt lớp 2 – Tập 1 (SGK 10752 / SGV 10848) và Tập 2 (SGK 10753 / SGV 10849) bộ Kết nối tri thức với cuộc sống.
- Bắt buộc: (1) Bám sát SGK và SGV, không nhầm Tập 1 và Tập 2; (2) Xác định rõ chủ điểm, tuần, tên bài, số tiết, trang SGK/SGV nếu đã đối chiếu; (3) Soạn đầy đủ từng tiết (35 phút/tiết), từng hoạt động, từng câu hỏi & bài tập SGK; (4) Có lời dẫn GV ("- GV: ..."), câu hỏi & dự kiến trả lời HS ("- HS: ..."); (5) Có hướng dẫn đọc, viết, nói và nghe, nhận xét & sửa lỗi cụ thể theo TT 27; (6) Có hoạt động khởi động linh hoạt phù hợp từng tiết; (7) Tiết đọc 2 BẮT BUỘC có luyện đọc lại & thi đua đọc diễn cảm / thể hiện cảm xúc hoặc đọc phân vai (với văn bản có lời thoại); (8) Có câu "- GV chốt: ..." ngắn gọn, dễ hiểu sau MỖI hoạt động chính và MỖI bài tập/nhiệm vụ độc lập; (9) Không dùng thuật ngữ chưa học, không soạn sơ sài, không tự tạo nội dung SGK, không bỏ hoạt động cuối hoặc cắt ngắn tiết học. Nếu chưa truy xuất được văn bản gốc trong kho nội bộ hoặc tài liệu GV gửi, phải nêu trung thực phần chưa xác minh, tuyệt đối không bịa lời văn bản/câu hỏi SGK giả mạo.

II. CẤU TRÚC PHÂN CẤP 4 TẦNG & CHUẨN HÓA 4 HOẠT ĐỘNG CHÍNH:
- Tầng 1 – Tiêu đề: KẾ HOẠCH BÀI DẠY / MÔN: TIẾNG VIỆT – LỚP 2 / BÀI: ...
- Tầng 2 – Khung bài dạy:
  + I. YÊU CẦU CẦN ĐẠT (1. Năng lực đặc thù; 2. Năng lực chung; 3. Phẩm chất).
  + II. ĐỒ DÙNG DẠY HỌC (1. Giáo viên; 2. Học sinh).
  + III. HOẠT ĐỘNG DẠY HỌC (tách rành mạch TIẾT 1, TIẾT 2, các tiết tiếp theo nếu có).
  + IV. ĐIỀU CHỈNH SAU BÀI DẠY (Để trống 3 dòng dấu chấm, CHỈ xuất hiện 1 lần ở cuối toàn bài).
- Tầng 3 – Các hoạt động trong MỖI tiết (mỗi hoạt động là 1 phần tử riêng trong mảng orderedActivities, TUYỆT ĐỐI KHÔNG dồn cả giáo án hay khung I–II–III–IV vào trong 1 hoạt động):
  CHỈ dùng 4 tên hoạt động chính theo thứ tự và đánh số liên tục từ 1 trong mỗi tiết:
  1. Hoạt động Mở đầu
  2. Hoạt động Hình thành kiến thức mới
  3. Hoạt động Luyện tập, thực hành
  4. Hoạt động Vận dụng, trải nghiệm
  Quy định: Không bắt buộc mọi tiết đều phải có đủ cả 4 hoạt động (chỉ dùng hoạt động phù hợp nội dung thực tế, không tạo hoạt động trống hay hình thức; đánh số liên tục từ 1 cho từng tiết). Các nhiệm vụ cụ thể (luyện đọc, đọc hiểu, viết, kể chuyện, bài tập...) đặt thành nhiệm vụ con bên trong hoạt động chính phù hợp, KHÔNG dùng tên nhiệm vụ nhỏ thay thế tên 4 hoạt động chính.
- Tầng 4 – Chi tiết cách tiến hành từng hoạt động ("- GV: ...", "- HS: ...", "- GV chốt: ...").

III. QUY TRÌNH HOẠT ĐỘNG MỞ ĐẦU:
- Linh hoạt theo từng tiết (không mặc định mọi tiết giống nhau):
  (1) Trò chơi kết hợp ôn bài cũ (Ô cửa bí mật, Chuyền hoa, Hộp quà bí mật, Ai đọc hay hơn?, Ghép từ, Đoán nhân vật...) gắn trực tiếp nội dung đã học;
  (2) Đọc lại đoạn văn hoặc khổ thơ đã học ở tiết trước (phù hợp Tiết 2 hoặc tiết ôn đọc);
  (3) Trả lời câu hỏi bài cũ;
  (4) Múa hát / vận động theo nhạc gắn chủ đề (không tự chép lời bài hát ngoài tài liệu);
  (5) Quan sát tranh – dự đoán.
- Tiết 1 bài đọc ưu tiên tranh, trò chơi, câu đố hoặc múa hát; Tiết 2 bài đọc ưu tiên đọc lại đoạn/khổ thơ hoặc hỏi nội dung Tiết 1; Viết ôn chữ/từ; LTVC trò chơi tìm/ghép từ, đặt câu; Nói và nghe quan sát tranh/kể tình huống ngắn; Ôn tập trò chơi tổng hợp. Luôn có "- GV chốt: ..." dẫn vào bài.

IV. QUY TRÌNH CHI TIẾT TỪNG DẠNG BÀI:
1. Đọc văn bản – Tiết 1 (35 phút):
   - 1. Hoạt động Mở đầu (~4 phút).
   - 2. Hoạt động Hình thành kiến thức mới (~21 phút – BẮT BUỘC TÁCH RÕ THÀNH 5 HOẠT ĐỘNG NHỎ CHI TIẾT, KHÔNG VIẾT SƠ SÀI, SỬ DỤNG ĐA DẠNG HÌNH THỨC: CÁ NHÂN, NHÓM ĐÔI, ĐỌC TRƯỚC LỚP, CẢ LỚP):
     + * Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài (GV đọc mẫu rõ ràng, diễn cảm, phân biệt giọng người dẫn chuyện và giọng nhân vật; cả lớp mở SGK, mắt dò theo từng dòng -> "- GV chốt: ...").
     + * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ (HS phát hiện tiếng/từ khó đọc thực tế trong bài; GV ghi bảng, đọc mẫu; tổ chức luyện đọc từ khó theo hình thức luyện đọc cá nhân, luyện đọc nhóm đôi, đọc trước lớp, đọc đồng thanh cả lớp; sau đó hướng dẫn giải nghĩa từ ngữ theo mục Từ ngữ SGK/tranh ảnh/ngữ cảnh và tập đặt câu ngắn với từ vừa giải nghĩa -> "- GV chốt: ...").
     + * Hoạt động nhỏ 3: Luyện đọc câu và hướng dẫn đọc ngắt nghỉ câu dài (HS đọc nối tiếp từng câu theo hình thức cá nhân nối tiếp; GV treo bảng phụ/trình chiếu câu văn dài trong bài, hướng dẫn HS phát hiện chỗ ngắt hơi ngắn / theo cụm từ có nghĩa, sau dấu phẩy và nghỉ hơi dài // sau dấu chấm, GV đọc mẫu câu dài; tổ chức cho HS luyện đọc câu dài theo hình thức cá nhân, nhóm đôi, đọc trước lớp và cả lớp đọc đồng thanh -> "- GV chốt: ...").
     + * Hoạt động nhỏ 4: Luyện đọc đoạn (GV cùng HS thống nhất chia đoạn văn bản; tổ chức cho HS luyện đọc nối tiếp đoạn trong nhóm đôi hoặc nhóm nhỏ, đổi lượt và sửa lỗi phát âm/ngắt nghỉ cho bạn; mời 2–3 nhóm và cá nhân đọc nối tiếp đoạn trước lớp, cả lớp lắng nghe và nhận xét -> "- GV chốt: ...").
     + * Hoạt động nhỏ 5: Luyện đọc toàn bài (Tổ chức cho HS luyện đọc toàn bài theo nhóm đôi, sau đó mời 1–2 HS đọc cá nhân toàn bài trước lớp; cả lớp lắng nghe, nhận xét theo Thông tư 27 -> "- GV chốt: ...").
   - 3. Hoạt động Luyện tập, thực hành (~10 phút): Tổ chức thi đua đọc nối tiếp đoạn/toàn bài giữa các nhóm trước lớp và củng cố Tiết 1; không dồn đọc hiểu Tiết 2 sang Tiết 1.
   - (Chỉ thêm Hoạt động Vận dụng khi phù hợp, vẫn đảm bảo tổng thời gian Tiết 1 = 35 phút).
2. Đọc văn bản – Tiết 2 (ĐẶC BIỆT CHI TIẾT – 35 phút):
   - 1. Hoạt động Mở đầu (~4 phút): trò chơi "Ai đọc hay?", đọc nối tiếp đoạn, hỏi nhanh nội dung Tiết 1...
   - 2. Hoạt động Hình thành kiến thức mới (~15 phút – chia rõ từng hoạt động nhỏ):
     + * Hoạt động nhỏ 1: Tìm hiểu nội dung bài đọc: Lần lượt TẤT CẢ câu hỏi SGK theo 5 bước (Bước 1. Đọc câu hỏi -> Bước 2. Xác định đoạn chứa thông tin -> Bước 3. Thảo luận & Trả lời [linh hoạt cá nhân, nhóm đôi, nhóm 4, trình bày trước lớp, cả lớp nhận xét] -> Bước 4. Nhận xét -> Bước 5. "- GV chốt: ..."). Không gộp câu hỏi, không bỏ câu hỏi cuối.
     + * Hoạt động nhỏ 2: Rút ra nội dung bài (thảo luận nhóm đôi, chia sẻ trước lớp -> "- GV chốt: ..." ngắn gọn, vừa tầm lớp 2).
   - 3. Hoạt động Luyện tập, thực hành (~12 phút – BẮT BUỘC có luyện đọc lại phù hợp + giải chi tiết từng bài tập mục Luyện tập theo văn bản đọc SGK):
     + Văn bản có lời thoại -> Tổ chức **Thi đọc phân vai** (xác định nhân vật & người dẫn chuyện, hướng dẫn giọng đọc, đọc mẫu đối thoại, chia nhóm phân vai, luyện đọc, mời 2–3 nhóm thi đọc phân vai, hướng dẫn nhận xét theo 5 tiêu chí: (1) Đọc đúng lời nhân vật, (2) Đọc rõ ràng, (3) Ngắt nghỉ phù hợp, (4) Thể hiện giọng đọc phù hợp, (5) Phối hợp tốt với bạn; "- GV chốt: ...").
     + Văn bản kể chuyện/miêu tả không có lời thoại -> Tổ chức **Thi đọc thể hiện cảm xúc**.
     + Văn bản thông tin -> Thi đọc rõ ràng, chính xác, ngắt nghỉ đúng và nhấn giọng thông tin quan trọng.
   - 4. Hoạt động Vận dụng, trải nghiệm (~4 phút): liên hệ cuộc sống -> "- GV chốt: ...".
3. Đọc bài thơ: Tiết 1 trong Hoạt động Hình thành kiến thức mới BẮT BUỘC chia đủ 5 hoạt động nhỏ: (* Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài thơ -> * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ -> * Hoạt động nhỏ 3: Luyện đọc từng dòng thơ và hướng dẫn ngắt nhịp câu thơ dài -> * Hoạt động nhỏ 4: Luyện đọc khổ thơ -> * Hoạt động nhỏ 5: Luyện đọc toàn bài thơ) với đầy đủ hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp -> Tiết 2 Tìm hiểu nội dung (đúng câu hỏi SGK) -> Luyện tập, thực hành (thi đọc diễn cảm bài thơ / khổ thơ yêu thích, đọc nối tiếp khổ thơ, đồng thanh; CHỈ học thuộc lòng khi SGK yêu cầu) -> Vận dụng.
4. Chính tả (Nghe – viết / Nhìn – viết / Bài tập chính tả): Mở đầu -> Hình thành kiến thức mới (* Hoạt động nhỏ 1: Đọc đoạn viết & tìm hiểu nội dung; * Hoạt động nhỏ 2: Nhận diện chữ hoa, dấu câu & luyện viết từ khó vào bảng con [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 3: Viết bài vào vở & soát lỗi theo cặp) -> Luyện tập, thực hành (Làm đủ từng bài tập chính tả SGK, không bỏ bài cuối).
5. Viết chữ hoa: Mở đầu ôn chữ/từ -> Hình thành kiến thức mới (* Hoạt động nhỏ 1: Quan sát mẫu chữ hoa, nhận xét độ cao, các nét; * Hoạt động nhỏ 2: GV viết mẫu & hướng dẫn quy trình viết; * Hoạt động nhỏ 3: Luyện viết bảng con [cá nhân, nhóm đôi, trước lớp]) -> Luyện tập, thực hành (chữ hoa, từ ứng dụng, câu ứng dụng, vở) -> Vận dụng.
6. Viết đoạn văn: Mở đầu -> Hình thành kiến thức mới (* Hoạt động nhỏ 1: Tìm hiểu yêu cầu đề bài; * Hoạt động nhỏ 2: Tìm ý theo câu hỏi gợi ý SGK [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 3: Sắp xếp ý thành đoạn văn) -> Luyện tập, thực hành (Nói trước khi viết -> Viết đoạn văn -> Đọc và sửa bài về nội dung, câu văn, chữ viết, dấu câu). KHÔNG áp dụng quy trình chính tả; KHÔNG viết sẵn toàn bộ đoạn văn cho HS chép máy móc.
7. Luyện từ và câu: Mở đầu -> Hình thành kiến thức mới (* Hoạt động nhỏ 1: Tìm hiểu ngữ liệu mẫu; * Hoạt động nhỏ 2: Nhận biết đặc điểm từ ngữ/kiểu câu [cá nhân, nhóm đôi, trước lớp]) -> Luyện tập, thực hành: MỖI BÀI TẬP SOẠN RIÊNG đủ 7 bước (Đọc yêu cầu -> Xác định nhiệm vụ -> Hướng dẫn -> Thực hiện -> Chữa bài -> "- GV chốt: ..." riêng biệt -> Chuyển bài). Không dùng thuật ngữ lớp trên.
8. Nói và nghe & Kể chuyện: Xác định đúng kiểu (kể theo tranh, kể 1 đoạn, kể toàn bộ, kể theo vai, kể theo gợi ý); Hình thành kiến thức mới (* Hoạt động nhỏ 1: Quan sát tranh & câu hỏi gợi ý; * Hoạt động nhỏ 2: Nghe kể mẫu/nhớ trình tự sự việc) -> Luyện nói/luyện kể theo cặp, nhóm, trình bày trước lớp -> Vận dụng. Không bắt thuộc nguyên văn câu chuyện.
9. Đọc mở rộng: Mở đầu chia sẻ sách đã đọc -> Hình thành kiến thức mới (* Hoạt động nhỏ 1: Đọc văn bản/sách theo chủ điểm; * Hoạt động nhỏ 2: Ghi thông tin vào phiếu đọc sách) -> Luyện tập, thực hành (chia sẻ cặp/nhóm, trình bày trước lớp, nhận xét) -> Vận dụng (duy trì thói quen đọc).
10. Ôn tập: Bám đúng cấu trúc ôn tập SGK, đủ từng nhiệm vụ (yêu cầu, hướng dẫn, HS thực hiện, kiểm tra, nhận xét, "- GV chốt: ..."). Không tự tạo đề kiểm tra thay bài ôn tập SGK.

V. CƠ CHẾ CÂU CHỐT, PHÂN HÓA, THỜI GIAN & XUẤT WORD:
- Sau MỖI hoạt động chính và MỖI hoạt động nhỏ / bài tập độc lập bắt buộc có "- GV chốt: ..." khoảng 1 câu, tự nhiên, đúng kiến thức vừa học. CẤM viết: "GV chốt kiến thức.", "Các em đã hoàn thành tốt.", "Học sinh nắm được bài.", "Hoạt động giúp phát triển năng lực.", "Các em đã hiểu nội dung.", "GV nhận xét và chuyển bài."
- Phân hóa hỗ trợ HS đọc/viết/nói còn chậm & mở rộng HS hoàn thành tốt. Nhận xét cụ thể theo TT 27; KHÔNG ghi trơ trọi "GV tuyên dương", KHÔNG gắn nhãn "HS yếu/kém", KHÔNG dùng "HS dự kiến:".
- Tổng thời gian các hoạt động mỗi tiết = ĐÚNG 35 phút. TUYỆT ĐỐI KHÔNG gán thời lượng "35 phút" cho từng hoạt động đơn lẻ.
- Trình bày 1 cột văn bản nối tiếp, KHÔNG bảng 2 cột GV–HS, KHÔNG emoji, mỗi thao tác GV–HS 1 dòng riêng ("- GV: ...", "- HS: ...", "- GV chốt: ..."), hết tiết sang trang mới, mục "IV. ĐIỀU CHỈNH SAU BÀI DẠY" 3 dòng chấm ở cuối toàn bài.`;

export function getTv2LessonTypeGuidanceBlock(
  lessonType: Tv2DetailedLessonType,
  periodCount: number
): string {
  switch (lessonType) {
    case 'doc_van_ban_phan_vai':
      return `DẠNG BÀI NHẬN DIỆN: ĐỌC VĂN BẢN CÓ LỜI THOẠI (${periodCount} tiết, mỗi tiết 35 phút).
- TIẾT 1: Mở đầu linh hoạt (~4 phút) -> Hình thành kiến thức mới (~21 phút – BẮT BUỘC TÁCH RÕ 5 HOẠT ĐỘNG NHỎ: * Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài -> * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ -> * Hoạt động nhỏ 3: Luyện đọc câu và hướng dẫn đọc ngắt nghỉ câu dài -> * Hoạt động nhỏ 4: Luyện đọc đoạn -> * Hoạt động nhỏ 5: Luyện đọc toàn bài; sử dụng đa dạng hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp và có "- GV chốt:" sau từng hoạt động nhỏ) -> Luyện tập, thực hành (~10 phút: thi đua luyện đọc toàn bài, nhận xét TT 27). Tổng thời gian = 35 phút.
- TIẾT 2 (SOẠN ĐẶC BIỆT CHI TIẾT): Mở đầu ôn Tiết 1 (~4 phút: "Ai đọc hay?"/đọc nối tiếp/hỏi nhanh) -> Hình thành kiến thức mới (~15 phút: * Hoạt động nhỏ 1: Lần lượt ĐỦ TẤT CẢ câu hỏi SGK theo 5 bước: đọc câu hỏi -> tìm đoạn chứa thông tin -> trả lời [cá nhân, nhóm đôi, trước lớp] -> nhận xét -> "- GV chốt:", * Hoạt động nhỏ 2: Rút ra nội dung bài) -> Luyện tập, thực hành (~12 phút): BẮT BUỘC TỔ CHỨC THI ĐỌC PHÂN VAI (xác định nhân vật & người dẫn chuyện, hướng dẫn giọng đọc từng nhân vật, đọc mẫu đối thoại, chia nhóm phân vai, luyện đọc, mời 2–3 nhóm thi đọc phân vai, nhận xét theo đủ 5 tiêu chí: đọc đúng lời nhân vật, đọc rõ ràng, ngắt nghỉ phù hợp, thể hiện giọng đọc phù hợp, phối hợp tốt với bạn; "- GV chốt:") + giải chi tiết từng bài tập Luyện tập theo văn bản đọc SGK -> Vận dụng liên hệ thực tế (~4 phút). Tổng thời gian = 35 phút.`;
    case 'doc_van_ban_thong_tin':
      return `DẠNG BÀI NHẬN DIỆN: ĐỌC VĂN BẢN THÔNG TIN (${periodCount} tiết, mỗi tiết 35 phút).
- TIẾT 1: Mở đầu (~4 phút) -> Hình thành kiến thức mới (~21 phút – BẮT BUỘC TÁCH RÕ 5 HOẠT ĐỘNG NHỎ: * Hoạt động nhỏ 1: GV đọc mẫu toàn bài -> * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ -> * Hoạt động nhỏ 3: Luyện đọc câu và hướng dẫn đọc ngắt nghỉ câu dài -> * Hoạt động nhỏ 4: Luyện đọc đoạn -> * Hoạt động nhỏ 5: Luyện đọc toàn bài; đủ hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp) -> Luyện tập, thực hành (~10 phút: luyện đọc đúng). Tổng = 35 phút.
- TIẾT 2: Mở đầu (~4 phút) -> Hình thành kiến thức mới (~15 phút: * Hoạt động nhỏ 1: Từng câu hỏi SGK đủ 5 bước -> * Hoạt động nhỏ 2: Rút nội dung thông tin chính) -> Luyện tập, thực hành (~12 phút: thi đọc rõ ràng, chính xác, ngắt nghỉ đúng và nhấn giọng thông tin quan trọng; không ép đọc diễn cảm như truyện/thơ; kèm đầy đủ bài tập SGK) -> Vận dụng (~4 phút: liên hệ thực tế). Tổng = 35 phút.`;
    case 'doc_tho':
      return `DẠNG BÀI NHẬN DIỆN: ĐỌC BÀI THƠ (${periodCount} tiết, mỗi tiết 35 phút).
- TIẾT 1: Mở đầu (~4 phút) -> Hình thành kiến thức mới (~21 phút – BẮT BUỘC TÁCH RÕ 5 HOẠT ĐỘNG NHỎ: * Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài thơ -> * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ -> * Hoạt động nhỏ 3: Luyện đọc từng dòng thơ và hướng dẫn ngắt nhịp câu thơ dài -> * Hoạt động nhỏ 4: Luyện đọc khổ thơ -> * Hoạt động nhỏ 5: Luyện đọc toàn bài thơ; kết hợp cá nhân, nhóm đôi, đọc trước lớp, cả lớp) -> Luyện tập, thực hành (~10 phút: thi đua đọc nối tiếp khổ thơ/cả bài). Tổng = 35 phút.
- TIẾT 2 (nếu 2 tiết): Mở đầu (~4 phút) -> Hình thành kiến thức mới (~15 phút: * Hoạt động nhỏ 1: Tìm hiểu nội dung đúng từng câu hỏi SGK, đọc lại khổ thơ liên quan -> * Hoạt động nhỏ 2: Rút nội dung bài) -> Luyện tập, thực hành (~12 phút: Thi đọc diễn cảm bài thơ / thi đọc khổ thơ yêu thích / đọc đồng thanh; CHỈ tổ chức học thuộc lòng khi SGK yêu cầu + làm đầy đủ bài tập SGK) -> Vận dụng (~4 phút). Tổng = 35 phút.`;
    case 'viet_chu_hoa':
      return `DẠNG BÀI NHẬN DIỆN: VIẾT CHỮ HOA (1 tiết = 35 phút).
- Quy trình: 1. Hoạt động Mở đầu (4 phút: ôn chữ/từ liên quan) -> 2. Hoạt động Hình thành kiến thức mới (13 phút: * Hoạt động nhỏ 1: Quan sát chữ hoa mẫu, nhận xét đặc điểm cấu tạo, độ cao, khoảng cách [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 2: GV viết mẫu và hướng dẫn điểm đặt bút, nét nối [cả lớp]; * Hoạt động nhỏ 3: Luyện viết bảng con và sửa lỗi [cá nhân, nhóm đôi, trước lớp] -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (14 phút: viết chữ hoa, từ ứng dụng, câu ứng dụng, viết vào vở -> "- GV chốt:") -> 4. Hoạt động Vận dụng, trải nghiệm (4 phút: củng cố viết đúng, sạch đẹp). Tổng = 35 phút.`;
    case 'chinh_ta':
      return `DẠNG BÀI NHẬN DIỆN: CHÍNH TẢ (NGHE – VIẾT / NHÌN – VIẾT & BÀI TẬP CHÍNH TẢ – 1 tiết = 35 phút).
- Quy trình: 1. Hoạt động Mở đầu (4 phút: trò chơi tìm từ/đọc đoạn/ôn quy tắc chính tả) -> 2. Hoạt động Hình thành kiến thức mới (18 phút: * Hoạt động nhỏ 1: Đọc đoạn viết & hỏi nội dung; * Hoạt động nhỏ 2: Nhận diện chữ hoa, dấu câu, tiếng khó & luyện viết thử bảng con [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 3: Viết bài vào vở & soát sửa lỗi theo cặp -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (13 phút: SOẠN RIÊNG từng bài tập chính tả SGK, không bỏ bài cuối, có "- GV chốt:" riêng cho từng bài). Tổng = 35 phút.`;
    case 'viet_doan_van':
      return `DẠNG BÀI NHẬN DIỆN: VIẾT ĐOẠN VĂN (1 tiết = 35 phút – TUYỆT ĐỐI KHÔNG ÁP DỤNG QUY TRÌNH CHÍNH TẢ).
- Quy trình: 1. Hoạt động Mở đầu (4 phút: trò chuyện/tranh/đoạn văn ngắn phù hợp) -> 2. Hoạt động Hình thành kiến thức mới (11 phút: * Hoạt động nhỏ 1: Tìm hiểu yêu cầu đề bài; * Hoạt động nhỏ 2: Tìm ý theo từng câu hỏi gợi ý SGK [cá nhân, nhóm đôi, trước lớp]; * Hoạt động nhỏ 3: Sắp xếp các ý theo trình tự đoạn văn -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (16 phút: Nói trước khi viết -> Viết đoạn văn -> Đọc và sửa bài về nội dung, câu văn, chữ viết, dấu câu -> "- GV chốt:") -> 4. Hoạt động Vận dụng, trải nghiệm (4 phút). KHÔNG viết sẵn toàn bộ đoạn văn để HS chép máy móc, KHÔNG áp đặt mọi HS viết giống nhau. Tổng = 35 phút.`;
    case 'luyen_tu_va_cau':
      return `DẠNG BÀI NHẬN DIỆN: LUYỆN TỪ VÀ CÂU (1 tiết = 35 phút).
- Quy trình: 1. Hoạt động Mở đầu (4 phút: trò chơi tìm từ/ghép từ/đoán từ qua tranh/đặt câu nhanh) -> 2. Hoạt động Hình thành kiến thức mới (8 phút: * Hoạt động nhỏ 1: Tìm hiểu ngữ liệu mẫu [cá nhân, nhóm đôi]; * Hoạt động nhỏ 2: Nhận biết đặc điểm từ ngữ/kiểu câu không dùng thuật ngữ lớp trên [trước lớp, cả lớp] -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (19 phút): MỖI BÀI TẬP PHẢI SOẠN RIÊNG ĐỦ 7 BƯỚC (Đọc yêu cầu -> Xác định nhiệm vụ -> Hướng dẫn bằng ví dụ -> Thực hiện -> Chữa bài -> "- GV chốt: ..." riêng biệt theo đúng kiến thức bài tập đó -> Chuyển bài) -> 4. Hoạt động Vận dụng, trải nghiệm (4 phút). Tổng = 35 phút.`;
    case 'ke_chuyen':
      return `DẠNG BÀI NHẬN DIỆN: KỂ CHUYỆN (Nói và nghe – Kể chuyện – 1 tiết = 35 phút).
- Xác định đúng kiểu kể chuyện SGK (theo tranh / 1 đoạn / toàn bộ / theo vai / theo câu hỏi gợi ý). Quy trình: 1. Hoạt động Mở đầu (4 phút) -> 2. Hoạt động Hình thành kiến thức mới (10 phút: * Hoạt động nhỏ 1: Quan sát từng tranh và gợi ý [cá nhân, nhóm đôi] -> * Hoạt động nhỏ 2: Nghe kể mẫu nếu có hoặc nhớ lại trình tự sự việc [cả lớp, trước lớp] -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (17 phút: Kể từng tranh/đoạn -> kể cặp/nhóm -> kể trước lớp -> nhận xét -> "- GV chốt:") -> 4. Hoạt động Vận dụng, trải nghiệm (4 phút: ý nghĩa câu chuyện). Không bắt HS học thuộc nguyên văn. Tổng = 35 phút.`;
    case 'noi_va_nghe':
      return `DẠNG BÀI NHẬN DIỆN: NÓI VÀ NGHE (1 tiết = 35 phút).
- Quy trình: 1. Hoạt động Mở đầu (4 phút: quan sát tranh/đoán nhân vật/tình huống ngắn/trò chuyện) -> 2. Hoạt động Hình thành kiến thức mới (10 phút: * Hoạt động nhỏ 1: Tìm hiểu nhiệm vụ và quan sát tranh/tình huống [cá nhân, nhóm đôi]; * Hoạt động nhỏ 2: Hỏi đáp mẫu và hướng dẫn cách trình bày [trước lớp, cả lớp] -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (17 phút: Luyện nói theo cặp hoặc nhóm -> Trình bày trước lớp, hướng dẫn bạn lắng nghe & nhận xét -> "- GV chốt:") -> 4. Hoạt động Vận dụng, trải nghiệm (4 phút: tình huống thực tế). Tổng = 35 phút.`;
    case 'doc_mo_rong':
      return `DẠNG BÀI NHẬN DIỆN: ĐỌC MỞ RỘNG (1 tiết = 35 phút).
- Quy trình: 1. Hoạt động Mở đầu (4 phút) -> 2. Hoạt động Hình thành kiến thức mới (10 phút: * Hoạt động nhỏ 1: Đọc văn bản/sách theo chủ điểm [cá nhân]; * Hoạt động nhỏ 2: Ghi thông tin chính vào phiếu đọc sách [cá nhân, nhóm đôi] -> "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (16 phút: chia sẻ cặp/nhóm, phiếu đọc sách, trình bày trước lớp -> "- GV chốt:") -> 4. Hoạt động Vận dụng, trải nghiệm (5 phút: khuyến khích thói quen đọc sách). Tổng = 35 phút.`;
    case 'on_tap':
      return `DẠNG BÀI NHẬN DIỆN: ÔN TẬP (${periodCount} tiết, mỗi tiết 35 phút).
- Bám đúng cấu trúc ôn tập SGK từng tiết (ôn đọc, thi đọc, đọc hiểu, luyện từ và câu, chính tả, viết đoạn, nói và nghe, kể chuyện). Mỗi nhiệm vụ nêu rõ: yêu cầu, hướng dẫn, HS thực hiện, kiểm tra, nhận xét, "- GV chốt: ...". Không tự tạo đề kiểm tra thay bài ôn tập SGK. Tổng thời gian mỗi tiết = 35 phút.`;
    default:
      return `DẠNG BÀI NHẬN DIỆN: ĐỌC VĂN BẢN (${periodCount} tiết, mỗi tiết 35 phút).
- TIẾT 1: Mở đầu linh hoạt (~4 phút) -> Hình thành kiến thức mới (~21 phút – BẮT BUỘC TÁCH RÕ 5 HOẠT ĐỘNG NHỎ: * Hoạt động nhỏ 1: Giáo viên đọc mẫu toàn bài -> * Hoạt động nhỏ 2: Luyện đọc từ khó và giải nghĩa từ ngữ -> * Hoạt động nhỏ 3: Luyện đọc câu và hướng dẫn đọc ngắt nghỉ câu dài -> * Hoạt động nhỏ 4: Luyện đọc đoạn -> * Hoạt động nhỏ 5: Luyện đọc toàn bài; kết hợp hình thức cá nhân, nhóm đôi, đọc trước lớp, cả lớp) -> Luyện tập, thực hành (~10 phút: thi đua luyện đọc toàn bài). Tổng = 35 phút.
- TIẾT 2 (SOẠN ĐẶC BIỆT CHI TIẾT): Mở đầu ôn Tiết 1 (~4 phút) -> Hình thành kiến thức mới (~15 phút: * Hoạt động nhỏ 1: Lần lượt từng câu hỏi SGK đủ 5 bước -> * Hoạt động nhỏ 2: Rút nội dung bài) -> Luyện tập, thực hành (~12 phút): BẮT BUỘC tổ chức thi đua đọc thể hiện cảm xúc (chọn đoạn phù hợp, hướng dẫn giọng đọc, đọc mẫu, luyện cá nhân/nhóm, thi đọc trước lớp, nhận xét sửa lỗi, "- GV chốt:") + giải chi tiết từng bài tập Luyện tập theo văn bản đọc SGK -> Vận dụng liên hệ thực tế (~4 phút). Tổng = 35 phút.`;
  }
}

export interface Tv2AuditReport {
  passed: boolean;
  summary: string;
  warnings: string[];
  fixedCount: number;
}

export interface Tv2TwentyPointGateReport {
  passed: boolean;
  score: number;
  totalChecks: number;
  passedChecks: string[];
  failedChecks: string[];
  warnings: string[];
  fixedCount: number;
}

const TV2_BANNED_CLOSING_REGEX =
  /^(?:-|\+)?\s*GV\s*chốt(?:\s+kiến\s+thức)?\s*:?\s*(?:(?:gv\s+chốt\s+)?kiến\s+thức\.?|các\s+em\s+đã\s+hoàn\s+thành\s+tốt(?:\s+nhiệm\s+vụ\s+học\s+tập)?\.?|học\s+sinh\s+nắm\s+được\s+(?:bài|kiến\s+thức)\.?|hoạt\s+động\s+giúp\s+phát\s+triển\s+năng\s+lực\.?|các\s+em\s+đã\s+hiểu\s+nội\s+dung\.?|gv\s+nhận\s+xét\s+và\s+chuyển\s+bài\.?)$/i;

const TV2_FULL_PLAN_HEADER_LINE_REGEX =
  /^(?:#+\s*)?(?:\*{0,2})(?:KẾ\s*HOẠCH\s*BÀI\s*DẠY|MÔN\s*:\s*TIẾNG\s*VIỆT|I\.\s*YÊU\s*CẦU\s*CẦN\s*ĐẠT|II\.\s*ĐỒ\s*DÙNG\s*DẠY\s*HỌC|III\.\s*(?:CÁC\s+)?HOẠT\s*ĐỘNG\s*DẠY\s*HỌC|IV\.\s*ĐIỀU\s*CHỈNH\s*SAU\s*BÀI\s*DẠY)\b/i;

export function stripTv2FullPlanContamination(rawText: string, expectedPeriodIndex?: number): {
  cleaned: string;
  removedCount: number;
} {
  let text = String(rawText || '').trim();
  if (!text) return { cleaned: '', removedCount: 0 };
  let removedCount = 0;

  // Nếu lỡ nhét nguyên khối TIẾT 2 vào TIẾT 1 (hoặc ngược lại) trong 1 procedure
  if (expectedPeriodIndex === 1 && /\n\s*(?:#+\s*)?TIẾT\s*2\b/i.test(text)) {
    text = text.split(/\n\s*(?:#+\s*)?TIẾT\s*2\b/i)[0].trim();
    removedCount++;
  } else if (expectedPeriodIndex && expectedPeriodIndex >= 2) {
    const otherPeriodRe = expectedPeriodIndex === 2 ? /\n\s*(?:#+\s*)?TIẾT\s*1\b/i : /\n\s*(?:#+\s*)?TIẾT\s*1\b/i;
    if (otherPeriodRe.test(text) && new RegExp(`TIẾT\\s*${expectedPeriodIndex}\\b`, 'i').test(text)) {
      const idxTarget = text.search(new RegExp(`TIẾT\\s*${expectedPeriodIndex}\\b`, 'i'));
      if (idxTarget > 0) {
        text = text.slice(idxTarget).replace(new RegExp(`^TIẾT\\s*${expectedPeriodIndex}[^\\n]*\\n?`, 'i'), '').trim();
        removedCount++;
      }
    }
  }

  // Lọc bỏ các dòng khung giáo án I/II/III/IV lọt vào bên trong procedure
  const lines = text.split('\n');
  const filteredLines: string[] = [];
  let skipUntilNextActivityOrEnd = false;
  for (const rawLine of lines) {
    const t = rawLine.trim();
    if (/^IV\.\s*ĐIỀU\s*CHỈNH\s*SAU\s*BÀI\s*DẠY/i.test(t)) {
      skipUntilNextActivityOrEnd = true;
      removedCount++;
      continue;
    }
    if (skipUntilNextActivityOrEnd) {
      if (/^(?:\d+\.\s*Hoạt động|- GV|- HS|\*)/i.test(t)) {
        skipUntilNextActivityOrEnd = false;
      } else {
        continue;
      }
    }
    if (TV2_FULL_PLAN_HEADER_LINE_REGEX.test(t)) {
      removedCount++;
      continue;
    }
    if (/^\.{20,}$/.test(t)) {
      removedCount++;
      continue;
    }
    filteredLines.push(rawLine);
  }

  return {
    cleaned: filteredLines.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    removedCount,
  };
}

export function normalizeTv2MajorActivityTitle(rawName: string, indexZeroBased: number): string {
  const trimmed = String(rawName || '').trim();
  const subMatch = trimmed.match(/^(\d+)\.(\d+)\.\s*(.+)$/);
  if (subMatch) {
    return `${subMatch[1]}.${subMatch[2]}. ${subMatch[3].trim()}`;
  }
  // Xóa triệt để tiền tố kiểu "1. Hoạt động 1: Khởi động" hoặc "Hoạt động 2: Khám phá"
  const stripped = trimmed
    .replace(/^(?:\d+\.\s*)?Hoạt\s*động\s*\d+\s*[:.\-–]\s*/i, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
  const lower = stripped.toLowerCase();
  if (/mở đầu|khởi động/i.test(lower)) {
    return `${indexZeroBased + 1}. Hoạt động Mở đầu`;
  }
  if (/hình thành kiến thức|khám phá|tìm hiểu bài/i.test(lower)) {
    return `${indexZeroBased + 1}. Hoạt động Hình thành kiến thức mới`;
  }
  if (/luyện tập|thực hành/i.test(lower)) {
    return `${indexZeroBased + 1}. Hoạt động Luyện tập, thực hành`;
  }
  if (/vận dụng|trải nghiệm|củng cố/i.test(lower)) {
    return `${indexZeroBased + 1}. Hoạt động Vận dụng, trải nghiệm`;
  }
  return `${indexZeroBased + 1}. ${stripped || `Hoạt động ${indexZeroBased + 1}`}`;
}

export function classifyTv2SlotKey(actName: string, idx: number, total: number): 'warmup' | 'exploration' | 'practice' | 'application' {
  const lower = String(actName || '').toLowerCase();
  if (/mở đầu|khởi động/i.test(lower)) return 'warmup';
  if (/hình thành kiến thức|khám phá|tìm hiểu/i.test(lower)) return 'exploration';
  if (/luyện tập|thực hành/i.test(lower)) return 'practice';
  if (/vận dụng|trải nghiệm|củng cố/i.test(lower)) return 'application';
  if (idx === 0) return 'warmup';
  if (total === 3 && idx === 1) return 'exploration';
  if (total === 3 && idx === 2) return 'practice';
  if (idx === 1) return 'exploration';
  if (idx === 2) return 'practice';
  return 'application';
}

export function parseTv2Minutes(timeStr: string | undefined): number {
  const s = String(timeStr || '').trim();
  if (!s) return 0;
  const rangeMatch = s.match(/(\d+)\s*[-–]\s*(\d+)\s*phút/i);
  if (rangeMatch) {
    return Math.round((Number(rangeMatch[1]) + Number(rangeMatch[2])) / 2);
  }
  const singleMatch = s.match(/(\d+)\s*(?:phút|p\b)/i) || s.match(/(\d+)/);
  if (singleMatch) {
    const val = Number(singleMatch[1]);
    return Number.isFinite(val) && val > 0 ? val : 0;
  }
  return 0;
}

export function rebalanceTv2PeriodActivitiesTime(
  activities: Array<{ name?: string; time?: string; goal?: string; procedure?: string }>,
  periodIndex: number = 1
): number {
  const valid = activities.filter((a) => a && (a.procedure?.trim() || a.goal?.trim()));
  if (valid.length === 0) return 0;

  let fixed = 0;
  if (valid.length === 1) {
    // 1 hoạt động duy nhất (bất thường): giữ ghi chú thực tế nhưng vẫn gán 35 phút nếu buộc phải đủ tổng tiết
    if (parseTv2Minutes(valid[0].time) !== 35) {
      valid[0].time = '35 phút';
      fixed++;
    }
    return fixed;
  }

  const parsed = valid.map((a) => parseTv2Minutes(a.time));
  const hasLeakedFullPeriod = parsed.some((m) => m >= 30);
  const currentSum = parsed.reduce((acc, m) => acc + m, 0);
  const allValidPositive = parsed.every((m) => m >= 2 && m <= 25);

  if (allValidPositive && !hasLeakedFullPeriod && currentSum === 35) {
    // Chuẩn hóa format thành "X phút"
    for (let i = 0; i < valid.length; i++) {
      const targetStr = `${parsed[i]} phút`;
      if (String(valid[i].time || '').trim() !== targetStr) {
        valid[i].time = targetStr;
        fixed++;
      }
    }
    return fixed;
  }

  // Tính trọng số chuẩn theo slot trong tiết 35 phút
  const defaultWeights = valid.map((a, idx) => {
    const slot = classifyTv2SlotKey(String(a.name || ''), idx, valid.length);
    if (slot === 'warmup') return 4;
    if (slot === 'exploration') return periodIndex === 1 ? 19 : 15;
    if (slot === 'practice') return periodIndex === 1 && valid.length === 3 ? 12 : 12;
    return 4;
  });

  // Nếu parsed hợp lệ (không bị rò 35 phút) và sum gần 35, scale theo parsed; ngược lại dùng defaultWeights
  const baseWeights =
    !hasLeakedFullPeriod && parsed.every((m) => m >= 2) && currentSum >= 15
      ? parsed
      : defaultWeights;

  const weightTotal = baseWeights.reduce((s, w) => s + w, 0) || 1;
  const allocated = baseWeights.map((w) => Math.max(3, Math.round((w / weightTotal) * 35)));

  // Điều chỉnh phần dư đúng bằng 35 phút
  let diff = 35 - allocated.reduce((s, m) => s + m, 0);
  let safety = 0;
  while (diff !== 0 && safety < 40) {
    safety++;
    // Ưu tiên cộng/trừ vào exploration hoặc practice
    for (let i = valid.length - 1; i >= 0 && diff !== 0; i--) {
      const slot = classifyTv2SlotKey(String(valid[i].name || ''), i, valid.length);
      if (diff > 0 && (slot === 'exploration' || slot === 'practice' || valid.length <= 2)) {
        allocated[i] += 1;
        diff -= 1;
      } else if (diff < 0 && allocated[i] > 3 && (slot === 'exploration' || slot === 'practice' || allocated[i] > 5)) {
        allocated[i] -= 1;
        diff += 1;
      }
    }
    if (diff !== 0) {
      const idx = valid.length > 1 ? 1 : 0;
      if (diff > 0) {
        allocated[idx] += 1;
        diff -= 1;
      } else if (allocated[idx] > 2) {
        allocated[idx] -= 1;
        diff += 1;
      } else {
        break;
      }
    }
  }

  for (let i = 0; i < valid.length; i++) {
    const newTime = `${allocated[i]} phút`;
    if (String(valid[i].time || '').trim() !== newTime) {
      valid[i].time = newTime;
      fixed++;
    }
  }
  return fixed;
}

function buildConcreteTv2ClosingLine(actName: string, lessonType: Tv2DetailedLessonType): string {
  const lower = actName.toLowerCase();
  if (/mở đầu|khởi động/i.test(lower)) {
    return '- GV chốt: Các con đã nhớ lại kiến thức đã học và sẵn sàng khám phá nội dung bài học mới hôm nay.';
  }
  if (/hình thành|khám phá|tìm hiểu/i.test(lower)) {
    if (lessonType === 'chinh_ta' || lessonType === 'viet_chu_hoa') {
      return '- GV chốt: Các con cần chú ý viết đúng chữ hoa, đúng độ cao, khoảng cách và những tiếng dễ viết sai nhé!';
    }
    if (lessonType === 'viet_doan_van') {
      return '- GV chốt: Các con đã xác định được yêu cầu và sắp xếp các ý rõ ràng để chuẩn bị viết đoạn văn.';
    }
    if (lessonType === 'luyen_tu_va_cau') {
      return '- GV chốt: Các con đã nhận biết được kiến thức từ ngữ và câu mới, hãy vận dụng ngay vào bài tập thực hành nhé!';
    }
    if (lessonType === 'noi_va_nghe' || lessonType === 'ke_chuyen') {
      return '- GV chốt: Các con đã nắm được trình tự nội dung và cách diễn đạt rõ ràng để tự tin luyện nói và kể chuyện.';
    }
    return '- GV chốt: Các con đã nắm được cách đọc và hiểu nội dung chính của bài, hãy giữ giọng đọc rõ ràng để cùng luyện tập nhé!';
  }
  if (/luyện tập|thực hành/i.test(lower)) {
    if (lessonType === 'doc_van_ban_phan_vai') {
      return '- GV chốt: Khi đọc phân vai, các con cần đọc đúng lời và thể hiện giọng phù hợp với từng nhân vật trong bài.';
    }
    if (lessonType === 'doc_tho' || lessonType === 'doc_van_ban') {
      return '- GV chốt: Các con đã luyện đọc truyền cảm và hoàn thành tốt các bài tập luyện tập theo bài đọc hôm nay.';
    }
    if (lessonType === 'viet_doan_van') {
      return '- GV chốt: Khi viết đoạn văn, các con cần viết đúng nội dung câu hỏi gợi ý, đủ ý và đặt dấu câu hợp lí.';
    }
    return '- GV chốt: Các con đã vận dụng đúng kiến thức để hoàn thành các bài tập thực hành của tiết học hôm nay.';
  }
  return '- GV chốt: Các con hãy ghi nhớ điều vừa học và vận dụng vào việc đọc, viết và giao tiếp hằng ngày nhé!';
}

export function sanitizeTv2ProcedureLines(
  procedure: string,
  actName: string,
  lessonType: Tv2DetailedLessonType,
  expectedPeriodIndex?: number
): { text: string; fixes: number } {
  let fixes = 0;
  const contam = stripTv2FullPlanContamination(procedure, expectedPeriodIndex);
  let cleaned = normalizeVietnameseText(contam.cleaned);
  fixes += contam.removedCount;
  if (!cleaned) return { text: '', fixes };

  // Loại bỏ mục "- Dự kiến sản phẩm:" nếu AI lỡ sinh ra
  const noProduct = cleaned.replace(/(?:^|\n)\s*[-•*]?\s*Dự kiến sản phẩm\s*:[^\n]*/gi, '');
  if (noProduct !== cleaned) {
    cleaned = noProduct.trim();
    fixes++;
  }

  // Replace banned forms
  if (/HS\s*dự\s*kiến\s*:/i.test(cleaned)) {
    cleaned = cleaned.replace(/HS\s*dự\s*kiến\s*:/gi, 'HS:');
    fixes++;
  }
  if (/HS\s*(?:yếu|kém|yếu\/kém)/i.test(cleaned)) {
    cleaned = cleaned.replace(/HS\s*(?:yếu\/kém|yếu|kém)/gi, 'HS đọc hoặc viết còn chậm');
    fixes++;
  }
  // Remove emoji characters
  const noEmoji = cleaned.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '');
  if (noEmoji !== cleaned) {
    cleaned = noEmoji;
    fixes++;
  }

  const lines = cleaned
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      if (TV2_BANNED_CLOSING_REGEX.test(line)) {
        fixes++;
        return buildConcreteTv2ClosingLine(actName, lessonType);
      }
      if (/^[-•*]?\s*GV\s+tuyên\s+dương\.?$/i.test(line)) {
        fixes++;
        return '- GV: Nhận xét cụ thể phần thực hiện của học sinh và khen ngợi những bạn tham gia tích cực, tiến bộ.';
      }
      if (/^\+\s*HS\s*:/i.test(line)) {
        return line.replace(/^\+\s*HS\s*:/i, '- HS:');
      }
      return line;
    });

  const hasClosing = lines.some((l) => /^(?:-|\+)?\s*GV\s*chốt\s*:/i.test(l));
  if (!hasClosing && lines.length > 0) {
    lines.push(buildConcreteTv2ClosingLine(actName, lessonType));
    fixes++;
  }

  return { text: lines.join('\n'), fixes };
}

/**
 * Kiểm tra & chuẩn hóa toàn diện cho Kế hoạch bài dạy Tiếng Việt lớp 2 (KNTT)
 */
export function verifyAndFixTv2LessonPlan(
  plan: any,
  tv2SourceInfo?: { volume?: string; volumeLabel?: string; sgkUrl?: string; sgvUrl?: string } | null,
  options?: { allowIntegrationNotes?: boolean; readingTextHint?: string }
): Tv2AuditReport {
  const warnings: string[] = [];
  let fixedCount = 0;

  if (!plan || typeof plan !== 'object') {
    return {
      passed: false,
      summary: 'Không có dữ liệu kế hoạch bài dạy Tiếng Việt 2 để rà soát.',
      warnings: ['Dữ liệu rỗng'],
      fixedCount: 0,
    };
  }

  const lessonType = detectTv2DetailedLessonType(
    String(plan.title || ''),
    '',
    String(options?.readingTextHint || '')
  );

  // Chỉ giữ tích hợp khi giáo viên yêu cầu
  if (!options?.allowIntegrationNotes && plan.digitalIntegrationNotes) {
    plan.digitalIntegrationNotes = '';
    fixedCount++;
  }

  if (tv2SourceInfo?.sgkUrl) {
    plan.textbook = 'Kết nối tri thức với cuộc sống';
  }

  const periods: any[] = Array.isArray(plan.periods) ? plan.periods : [];
  let foundTiEt2ReadingComp = false;

  for (const period of periods) {
    if (!period || typeof period !== 'object') continue;
    const pIdx = Number(period?.periodIndex) || 1;
    period.duration = '35 phút';

    // Nếu chưa có orderedActivities nhưng có activities/flat fields -> tạo orderedActivities chuẩn
    if (!Array.isArray(period.orderedActivities) || period.orderedActivities.length === 0) {
      const synthesized: any[] = [];
      const slots: Array<{ key: 'warmup' | 'exploration' | 'practice' | 'application'; fallbackName: string; defaultTime: string }> = [
        { key: 'warmup', fallbackName: 'Hoạt động Mở đầu', defaultTime: '4 phút' },
        { key: 'exploration', fallbackName: 'Hoạt động Hình thành kiến thức mới', defaultTime: pIdx === 1 ? '19 phút' : '15 phút' },
        { key: 'practice', fallbackName: 'Hoạt động Luyện tập, thực hành', defaultTime: '12 phút' },
        { key: 'application', fallbackName: 'Hoạt động Vận dụng, trải nghiệm', defaultTime: '4 phút' },
      ];
      for (const s of slots) {
        const obj = period.activities?.[s.key];
        const proc = String(obj?.procedure || period[`${s.key}Procedure`] || '').trim();
        const goal = String(obj?.goal || period[`${s.key}Goal`] || '').trim();
        if (proc) {
          synthesized.push({
            name: String(obj?.name || s.fallbackName).trim(),
            time: String(obj?.time || period[`${s.key}Time`] || s.defaultTime).trim(),
            goal: goal || `Hoàn thành mục tiêu ${s.fallbackName.toLowerCase()}.`,
            procedure: proc,
          });
        }
      }
      if (synthesized.length > 0) {
        period.orderedActivities = synthesized;
        fixedCount++;
      }
    }

    // Lọc bỏ hoạt động rỗng và chuẩn hóa từng phần tử trong orderedActivities
    const rawOrdered: any[] = Array.isArray(period.orderedActivities)
      ? period.orderedActivities.filter((a: any) => a && (String(a.procedure || '').trim() || String(a.goal || '').trim()))
      : [];

    let majorSeq = 0;
    for (let i = 0; i < rawOrdered.length; i++) {
      const act = rawOrdered[i];
      const rawName = String(act.name || '').trim();
      const isSub = /^\d+\.\d+\./.test(rawName);
      if (!isSub) {
        const normalizedName = normalizeTv2MajorActivityTitle(rawName, majorSeq);
        if (normalizedName !== rawName) {
          act.name = normalizedName;
          fixedCount++;
        }
        majorSeq++;
      }

      const rawGoal = String(act.goal || '').trim();
      if (rawGoal) {
        const goalClean = stripTv2FullPlanContamination(rawGoal, pIdx).cleaned;
        if (goalClean !== rawGoal) {
          act.goal = goalClean;
          fixedCount++;
        }
      } else {
        act.goal = `Thực hiện tốt nhiệm vụ ${String(act.name || '').replace(/^\d+\.\s*/, '')}.`;
        fixedCount++;
      }

      const procRaw = String(act.procedure || '').trim();
      if (procRaw) {
        let candidateProc = procRaw;
        const slotKey = classifyTv2SlotKey(String(act.name || rawName), i, rawOrdered.length);
        if (slotKey === 'exploration') {
          const grade2BroadType = detectLessonTypeGrade2({
            title: String(plan.title || ''),
            readingPassage: String(options?.readingTextHint || procRaw),
          }).lessonType;
          const isPoem =
            lessonType === 'doc_tho' ||
            isTv2PoemLesson(String(plan.title || ''), String(options?.readingTextHint || procRaw));
          const enrichedExp = ensureDetailedTv2ExplorationProcedure({
            procedure: candidateProc,
            goal: act.goal,
            lessonTitle: String(plan.title || ''),
            lessonType: grade2BroadType,
            periodIndex: pIdx,
            isPoem,
          });
          if (enrichedExp.enriched) {
            candidateProc = enrichedExp.procedure;
            act.goal = enrichedExp.goal;
            fixedCount++;
          }
        }
        const { text: fixedProc, fixes } = sanitizeTv2ProcedureLines(
          candidateProc,
          act.name || rawName,
          lessonType,
          pIdx
        );
        act.procedure = fixedProc;
        fixedCount += fixes;

        if (
          pIdx === 2 &&
          /(thi\s+đọc|đọc\s+phân\s+vai|đọc\s+diễn\s+cảm|thể\s+hiện\s+cảm\s+xúc|nhấn\s+giọng|đọc\s+lại)/i.test(
            fixedProc
          )
        ) {
          foundTiEt2ReadingComp = true;
        }
      }
    }

    period.orderedActivities = rawOrdered;

    // Cân bằng thời lượng trong từng tiết về ĐÚNG 35 phút, cấm "35 phút" trên từng card
    if (rawOrdered.length > 0) {
      fixedCount += rebalanceTv2PeriodActivitiesTime(rawOrdered, pIdx);
    }

    // Đồng bộ chính xác orderedActivities -> period.activities (KHÔNG dùng regex TV1)
    if (rawOrdered.length > 0) {
      const nextSlotActs: Record<string, any> = {};
      rawOrdered.forEach((act, idx) => {
        const slot = classifyTv2SlotKey(String(act.name || ''), idx, rawOrdered.length);
        if (!nextSlotActs[slot]) {
          nextSlotActs[slot] = { ...act };
        } else {
          // Nếu có nhiều tiểu mục cùng nhóm (vd 2.1, 2.2), nối sạch vào slot đại diện
          nextSlotActs[slot] = {
            ...nextSlotActs[slot],
            procedure: `${nextSlotActs[slot].procedure}\n${act.procedure}`.trim(),
          };
        }
      });
      period.activities = nextSlotActs;
    } else if (period?.activities) {
      for (const key of ['warmup', 'exploration', 'practice', 'application'] as const) {
        const actObj = period.activities[key];
        if (actObj && String(actObj.procedure || '').trim()) {
          const { text: fixedProc, fixes } = sanitizeTv2ProcedureLines(
            actObj.procedure,
            actObj.name || key,
            lessonType,
            pIdx
          );
          actObj.procedure = fixedProc;
          fixedCount += fixes;
          if (
            pIdx === 2 &&
            /(thi\s+đọc|đọc\s+phân\s+vai|đọc\s+diễn\s+cảm|thể\s+hiện\s+cảm\s+xúc|nhấn\s+giọng|đọc\s+lại)/i.test(
              fixedProc
            )
          ) {
            foundTiEt2ReadingComp = true;
          }
        }
      }
    }

    // Kiểm tra Khởi động
    const hasWarmup =
      rawOrdered.some((a) => /mở đầu|khởi động/i.test(String(a?.name || '')) && String(a?.procedure || '').trim()) ||
      Boolean(period?.activities?.warmup?.procedure?.trim());
    if (!hasWarmup) {
      warnings.push(`Tiết ${pIdx}: Thiếu nội dung Hoạt động Mở đầu.`);
    }
    if (rawOrdered.length < 2) {
      warnings.push(`Tiết ${pIdx}: Số lượng hoạt động quá ít (${rawOrdered.length}), cần tách rõ các hoạt động theo Công văn 2345.`);
    }
  }

  // Đồng bộ root plan.activities từ tiết 1 (hoặc period đang chọn)
  const firstPeriod = periods[0];
  if (firstPeriod?.activities) {
    plan.activities = { ...firstPeriod.activities };
    if (firstPeriod.activities.warmup) plan.warmup = { ...firstPeriod.activities.warmup };
    if (firstPeriod.activities.exploration) plan.exploration = { ...firstPeriod.activities.exploration };
    else plan.exploration = null;
    if (firstPeriod.activities.practice) plan.practice = { ...firstPeriod.activities.practice };
    if (firstPeriod.activities.application) plan.application = { ...firstPeriod.activities.application };
    else plan.application = null;
  } else if (plan.activities && typeof plan.activities === 'object') {
    for (const key of ['warmup', 'exploration', 'practice', 'application'] as const) {
      const actObj = plan.activities[key];
      if (actObj && String(actObj.procedure || '').trim()) {
        const { text: fixedProc, fixes } = sanitizeTv2ProcedureLines(
          actObj.procedure,
          actObj.name || key,
          lessonType,
          1
        );
        actObj.procedure = fixedProc;
        fixedCount += fixes;
      }
    }
  }

  // Kiểm tra Tiết đọc 2 có thi đua đọc phù hợp không
  const isReadingLesson =
    lessonType === 'doc_tho' ||
    lessonType === 'doc_van_ban' ||
    lessonType === 'doc_van_ban_phan_vai' ||
    lessonType === 'doc_van_ban_thong_tin';
  if (isReadingLesson && periods.some((p) => Number(p?.periodIndex) === 2) && !foundTiEt2ReadingComp) {
    warnings.push('Tiết 2 bài đọc chưa thể hiện rõ nhiệm vụ luyện đọc lại / thi đua đọc phân vai hoặc thể hiện cảm xúc.');
  }

  const gate = validateTv2TwentyPointGate(plan, {
    allowIntegrationNotes: options?.allowIntegrationNotes,
    readingTextHint: options?.readingTextHint,
    fixedCount,
  });
  for (const fc of gate.failedChecks) {
    if (!warnings.includes(fc)) {
      warnings.push(fc);
    }
  }

  const passed = warnings.length === 0 && gate.passed;
  const volNote = tv2SourceInfo?.volumeLabel ? ` (${tv2SourceInfo.volumeLabel})` : '';
  const summary = passed
    ? `Đã rà soát & đạt ${gate.score}/20 tiêu chí Tiếng Việt 2${volNote}: Đủ phân tầng hoạt động chuẩn 35 phút/tiết, có "- GV chốt:" cụ thể sau từng hoạt động & bài tập, tự động chuẩn hóa ${fixedCount} chi tiết.`
    : `Rà soát Tiếng Việt 2${volNote} (${gate.score}/20 tiêu chí) còn ${warnings.length} điểm cần khắc phục: ${warnings.join(' | ')}`;

  return {
    passed,
    summary,
    warnings,
    fixedCount,
  };
}

/**
 * Cổng kiểm định 20 điểm trước khi hiển thị / cho phép tải Word giáo án Tiếng Việt lớp 2
 */
export function validateTv2TwentyPointGate(
  plan: any,
  options?: { allowIntegrationNotes?: boolean; readingTextHint?: string; fixedCount?: number }
): Tv2TwentyPointGateReport {
  const passedChecks: string[] = [];
  const failedChecks: string[] = [];
  const warnings: string[] = [];

  const record = (ok: boolean, label: string, failMsg?: string) => {
    if (ok) passedChecks.push(label);
    else {
      failedChecks.push(failMsg || label);
      if (failMsg) warnings.push(failMsg);
    }
  };

  if (!plan || typeof plan !== 'object') {
    return {
      passed: false,
      score: 0,
      totalChecks: 20,
      passedChecks: [],
      failedChecks: ['Dữ liệu giáo án rỗng'],
      warnings: ['Dữ liệu giáo án rỗng'],
      fixedCount: options?.fixedCount || 0,
    };
  }

  const title = String(plan.title || '').trim();
  const periods: any[] = Array.isArray(plan.periods) ? plan.periods : [];
  const spec = plan.objectives?.specializedCompetence || plan.specializedCompetence || [];
  const gen = plan.objectives?.generalCompetence || plan.generalCompetence || [];
  const qual = plan.objectives?.qualities || plan.qualities || [];
  const eqT = plan.teachingEquipment?.teacher || plan.equipmentTeacher || [];
  const eqS = plan.teachingEquipment?.students || plan.equipmentStudents || [];

  const getActs = (p: any): any[] => {
    if (Array.isArray(p?.orderedActivities) && p.orderedActivities.length > 0) {
      return p.orderedActivities.filter((a: any) => a && (a.procedure?.trim() || a.goal?.trim()));
    }
    if (p?.activities) {
      return [p.activities.warmup, p.activities.exploration, p.activities.practice, p.activities.application].filter(
        (a: any) => a && String(a.procedure || '').trim()
      );
    }
    return [];
  };

  const allPeriodActs = periods.map((p, idx) => ({
    periodIndex: Number(p?.periodIndex) || idx + 1,
    acts: getActs(p),
  }));

  // 1-4: Tiêu đề, YCCĐ, Đồ dùng, Số tiết
  record(title.length >= 4, '1. Tiêu đề bài học hợp lệ', '1. Thiếu tiêu đề bài học hợp lệ.');
  record(
    Array.isArray(spec) && spec.length > 0 && Array.isArray(gen) && gen.length > 0 && Array.isArray(qual) && qual.length > 0,
    '2. Đầy đủ I. Yêu cầu cần đạt (3 mục)',
    '2. Thiếu một trong 3 mục của I. Yêu cầu cần đạt.'
  );
  record(
    Array.isArray(eqT) && eqT.length > 0 && Array.isArray(eqS) && eqS.length > 0,
    '3. Đầy đủ II. Đồ dùng dạy học (GV & HS)',
    '3. Thiếu đồ dùng dạy học của GV hoặc HS.'
  );
  record(
    periods.length >= 1 && allPeriodActs.every((pa) => pa.acts.length > 0),
    '4. Có đủ tiết học với hoạt động không rỗng',
    '4. Có tiết học bị rỗng hoạt động.'
  );

  // 5-8: Phân tách hoạt động, không dồn, không lẫn khung, không lẫn tiết
  const everyPeriodHasMultiActs = allPeriodActs.length > 0 && allPeriodActs.every((pa) => pa.acts.length >= 2);
  record(
    everyPeriodHasMultiActs,
    '5. Mỗi tiết tách rõ >= 2 hoạt động (không dồn cả tiết vào 1 thẻ)',
    '5. Phát hiện tiết chỉ có 1 thẻ hoạt động (nguy cơ dồn toàn bộ giáo án vào 1 hoạt động).'
  );

  const noHeaderLeak = allPeriodActs.every((pa) =>
    pa.acts.every(
      (a) =>
        !/I\.\s*YÊU\s*CẦU\s*CẦN\s*ĐẠT|II\.\s*ĐỒ\s*DÙNG\s*DẠY\s*HỌC|III\.\s*HOẠT\s*ĐỘNG\s*DẠY\s*HỌC|IV\.\s*ĐIỀU\s*CHỈNH/i.test(
          String(a.procedure || '')
        )
    )
  );
  record(
    noHeaderLeak,
    '6. Không lẫn tiêu đề khung I–IV vào bên trong hoạt động',
    '6. Có hoạt động chứa nhầm tiêu đề khung giáo án (I/II/III/IV).'
  );

  const noPeriodMixing = allPeriodActs.every((pa) =>
    pa.acts.every((a) => {
      const p = String(a.procedure || '');
      if (pa.periodIndex === 1 && /\bTIẾT\s*2\b/i.test(p) && /(?:^|\n)\s*TIẾT\s*2\b/i.test(p)) return false;
      if (pa.periodIndex >= 2 && /(?:^|\n)\s*TIẾT\s*1\b/i.test(p)) return false;
      return true;
    })
  );
  record(noPeriodMixing, '7. Không lẫn nội dung Tiết 1 và Tiết 2 trong cùng 1 thẻ', '7. Phát hiện nội dung Tiết 1 và Tiết 2 bị trộn trong cùng một hoạt động.');

  const allHaveWarmup = allPeriodActs.length > 0 && allPeriodActs.every((pa) => pa.acts.some((a) => /mở đầu|khởi động/i.test(String(a.name || ''))));
  record(allHaveWarmup, '8. Mọi tiết đều có Hoạt động Mở đầu', '8. Có tiết thiếu Hoạt động Mở đầu.');

  // 9-10: Đánh số liên tục & chuẩn 4 tên hoạt động chính
  const numberingOk = allPeriodActs.every((pa) => {
    let seq = 1;
    for (const a of pa.acts) {
      const nm = String(a.name || '').trim();
      if (/^\d+\.\d+\./.test(nm)) continue;
      if (!nm.startsWith(`${seq}.`) || /^\d+\.\s*Hoạt\s*động\s*\d+\s*:/i.test(nm)) return false;
      seq++;
    }
    return true;
  });
  record(numberingOk, '9. Đánh số hoạt động liên tục từ 1, không trùng số', '9. Đánh số hoạt động chưa liên tục hoặc bị lặp kiểu "1. Hoạt động 1:".');

  const namesStandardOk = allPeriodActs.every((pa) =>
    pa.acts.every((a) => {
      const nm = String(a.name || '').trim();
      if (/^\d+\.\d+\./.test(nm)) return true;
      return /Hoạt động (?:Mở đầu|Hình thành kiến thức mới|Luyện tập, thực hành|Vận dụng, trải nghiệm)/i.test(nm);
    })
  );
  record(namesStandardOk, '10. Đúng 4 tên hoạt động chuẩn CV 2345', '10. Có hoạt động không dùng tên chuẩn CV 2345.');

  // 11-12: Thời lượng từng thẻ < 30p và tổng mỗi tiết = 35 phút
  const noSingle35MinLeak = allPeriodActs.every(
    (pa) => pa.acts.length <= 1 || pa.acts.every((a) => parseTv2Minutes(a.time) > 0 && parseTv2Minutes(a.time) < 30)
  );
  record(noSingle35MinLeak, '11. Không có thẻ hoạt động nào bị gán nhầm "35 phút"', '11. Có thẻ hoạt động đơn lẻ bị gán thời lượng >= 30 hoặc "35 phút".');

  const periodSumIs35 =
    allPeriodActs.length > 0 &&
    allPeriodActs.every((pa) => pa.acts.reduce((sum, a) => sum + parseTv2Minutes(a.time), 0) === 35);
  record(periodSumIs35, '12. Tổng thời gian mỗi tiết bằng đúng 35 phút', '12. Tổng thời lượng các hoạt động trong tiết chưa bằng đúng 35 phút.');

  // 13-17: Goal, chi tiết, GV/HS, GV chốt, không từ cấm/emoji
  const allHaveGoals = allPeriodActs.every((pa) => pa.acts.every((a) => String(a.goal || '').trim().length >= 8));
  record(allHaveGoals, '13. Mọi hoạt động đều có Mục tiêu rõ ràng', '13. Có hoạt động thiếu Mục tiêu.');

  const lessonTypeForGate = detectTv2DetailedLessonType(title, '', String(options?.readingTextHint || ''));
  const isReadingForGate =
    lessonTypeForGate === 'doc_tho' ||
    lessonTypeForGate === 'doc_van_ban' ||
    lessonTypeForGate === 'doc_van_ban_phan_vai' ||
    lessonTypeForGate === 'doc_van_ban_thong_tin';
  const p1ForGate = allPeriodActs.find((pa) => pa.periodIndex === 1);
  const p1ExpAct = p1ForGate?.acts.find((a, idx) => classifyTv2SlotKey(String(a.name || ''), idx, p1ForGate.acts.length) === 'exploration');
  const p1ExpText = String(p1ExpAct?.procedure || '');
  const p1ReadingExplorationDetailed =
    !isReadingForGate ||
    !p1ForGate ||
    (/từ khó/i.test(p1ExpText) &&
      /giải nghĩa/i.test(p1ExpText) &&
      /(?:câu dài|ngắt nhịp)/i.test(p1ExpText) &&
      /(?:đọc đoạn|khổ thơ)/i.test(p1ExpText) &&
      /toàn bài/i.test(p1ExpText) &&
      /cá nhân/i.test(p1ExpText) &&
      /nhóm đôi/i.test(p1ExpText) &&
      /trước lớp/i.test(p1ExpText) &&
      /cả lớp/i.test(p1ExpText));
  const allDetailed =
    allPeriodActs.every((pa) => pa.acts.every((a) => String(a.procedure || '').trim().length >= 60)) &&
    p1ReadingExplorationDetailed;
  record(
    allDetailed,
    '14. Tiến trình hoạt động chi tiết, Hình thành kiến thức mới đủ các hoạt động nhỏ (từ khó, giải nghĩa từ, câu dài, đọc đoạn, đọc toàn bài với cá nhân, nhóm đôi, trước lớp, cả lớp)',
    '14. Hoạt động Hình thành kiến thức mới còn sơ sài hoặc thiếu các hoạt động nhỏ (luyện đọc từ khó, giải nghĩa từ, đọc câu dài, đọc đoạn, đọc toàn bài).'
  );

  const allHaveGvHs = allPeriodActs.every((pa) =>
    pa.acts.every((a) => {
      const p = String(a.procedure || '');
      return /GV\s*:|Giáo viên/i.test(p) && /HS\s*:|Học sinh/i.test(p) && !/HS\s*dự\s*kiến\s*:/i.test(p);
    })
  );
  record(allHaveGvHs, '15. Phân tách rõ thao tác GV và HS, không dùng "HS dự kiến:"', '15. Có hoạt động thiếu cặp GV/HS hoặc còn "HS dự kiến:".');

  const allHaveClosing = allPeriodActs.every((pa) =>
    pa.acts.every((a) => {
      const p = String(a.procedure || '');
      const hasClose = /(?:-|\+)\s*GV\s*chốt\s*:/i.test(p);
      const hasBanned = p
        .split('\n')
        .some((l) => TV2_BANNED_CLOSING_REGEX.test(l.trim()));
      return hasClose && !hasBanned;
    })
  );
  record(allHaveClosing, '16. Mọi hoạt động có "- GV chốt:" cụ thể, không sáo rỗng', '16. Có hoạt động thiếu "- GV chốt:" hoặc dùng câu chốt sáo rỗng.');

  const noBannedTermsOrEmoji = allPeriodActs.every((pa) =>
    pa.acts.every((a) => {
      const p = String(a.procedure || '');
      return (
        !/HS\s*(?:yếu|kém|yếu\/kém)/i.test(p) &&
        !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(p) &&
        !/(?:^|\n)\s*[-•*]?\s*GV\s+tuyên\s+dương\.?\s*(?:\n|$)/i.test(p)
      );
    })
  );
  record(noBannedTermsOrEmoji, '17. Không nhãn HS yếu/kém, không "GV tuyên dương" trơ trọi, không emoji', '17. Có từ ngữ/ký hiệu không đạt chuẩn Thông tư 27.');

  // 18: Tiết đọc 2 có luyện đọc lại / thi đọc
  const lessonType = detectTv2DetailedLessonType(title, '', String(options?.readingTextHint || ''));
  const isReading =
    lessonType === 'doc_tho' ||
    lessonType === 'doc_van_ban' ||
    lessonType === 'doc_van_ban_phan_vai' ||
    lessonType === 'doc_van_ban_thong_tin';
  const p2 = allPeriodActs.find((pa) => pa.periodIndex === 2);
  const p2ReadOk =
    !isReading ||
    !p2 ||
    p2.acts.some((a) =>
      /(thi\s+đọc|đọc\s+phân\s+vai|đọc\s+diễn\s+cảm|thể\s+hiện\s+cảm\s+xúc|nhấn\s+giọng|đọc\s+lại)/i.test(
        String(a.procedure || '')
      )
    );
  record(p2ReadOk, '18. Tiết 2 bài đọc có luyện đọc lại / thi đua đọc phù hợp', '18. Tiết 2 bài đọc thiếu hoạt động luyện đọc lại / thi đua đọc.');

  // 19: Tích hợp chỉ có khi GV yêu cầu
  const integrationOk = Boolean(options?.allowIntegrationNotes) || !String(plan.digitalIntegrationNotes || '').trim();
  record(integrationOk, '19. Kiểm soát tích hợp đúng yêu cầu giáo viên', '19. Tự ý chèn nội dung tích hợp khi giáo viên chưa yêu cầu.');

  // 20: Dữ liệu JSON hợp lệ, không chứa mục Dự kiến sản phẩm thừa
  const noExpectedProdLeak = allPeriodActs.every((pa) =>
    pa.acts.every((a) => !/(?:^|\n)\s*[-•*]?\s*Dự kiến sản phẩm\s*:/i.test(String(a.procedure || '')))
  );
  record(noExpectedProdLeak, '20. Định dạng chuẩn 1 cột, không thừa mục Dự kiến sản phẩm', '20. Còn mục "- Dự kiến sản phẩm:" sai quy chuẩn Tiếng Việt 2.');

  return {
    passed: failedChecks.length === 0,
    score: passedChecks.length,
    totalChecks: 20,
    passedChecks,
    failedChecks,
    warnings,
    fixedCount: options?.fixedCount || 0,
  };
}
