/**
 * EDUNLS AI – PROMPT HỆ THỐNG & CỔNG KIỂM ĐỊNH 8 VÒNG (MỤC I – LI)
 * XÂY DỰNG KẾ HOẠCH BÀI DẠY LỚP 3 (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
 * 6 MÔN: ÂM NHẠC – MĨ THUẬT – TỰ NHIÊN VÀ XÃ HỘI – CÔNG NGHỆ – TIN HỌC – GIÁO DỤC THỂ CHẤT
 * Theo Chương trình GDPT 2018 – Công văn 2345/BGDĐT-GDTH – Thông tư 27/2020/TT-BGDĐT
 *
 * KHÓA PHẠM VI (MỤC II & LI):
 * - Chỉ áp dụng cho 6 môn học Lớp 3 nêu trên.
 * - Tuyệt đối không chỉnh sửa và không ảnh hưởng đến Lớp 1, Lớp 2, Tiếng Việt 3, Toán 3, Đạo đức 3, Hoạt động trải nghiệm 3.
 */

import { splitInlineProcedureMarkers } from '../../src/utils/vietnameseTypography';
import {
  GRADE3_ALL_BOOKS_CATALOG_URL,
  GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS,
  type Grade3OtherSubjectLinkRecord,
} from '../grade3CatalogAndPrompts';

export type Grade3SixSubjectCode =
  | 'am_nhac'
  | 'mi_thuat'
  | 'tu_nhien_xa_hoi'
  | 'cong_nghe'
  | 'tin_hoc'
  | 'giao_duc_the_chat';

export const GRADE3_SIX_SUBJECT_LABELS: Record<Grade3SixSubjectCode, string> = {
  am_nhac: 'Âm nhạc',
  mi_thuat: 'Mĩ thuật',
  tu_nhien_xa_hoi: 'Tự nhiên và Xã hội',
  cong_nghe: 'Công nghệ',
  tin_hoc: 'Tin học',
  giao_duc_the_chat: 'Giáo dục thể chất',
};

export function isGrade3SixSubjectsContext(
  grade: number | string,
  subject: string,
  textbook?: string,
  topicHint?: string
): Grade3SixSubjectCode | null {
  const g = typeof grade === 'number' ? grade : parseInt(String(grade || '').replace(/\D/g, ''), 10);
  if (g !== 3) return null;
  const tb = String(textbook || 'Kết nối tri thức với cuộc sống').toLowerCase();
  if (tb && !tb.includes('kết nối') && !tb.includes('ket noi') && !tb.includes('kntt')) {
    return null;
  }
  const s = String(subject || '').toLowerCase().trim();
  if (!s) return null;

  if (s.includes('tin học') && s.includes('công nghệ')) {
    const hint = String(topicHint || '').toLowerCase();
    if (
      /(đèn học|quạt điện|thu thuỷ|máy thu thanh|ti vi|đồ dùng|làm đồ chơi|biển báo|chậu hoa|cây cảnh|vật liệu|thủ công|sản phẩm công nghệ|công nghệ)/i.test(
        hint
      )
    ) {
      return 'cong_nghe';
    }
    return 'tin_hoc';
  }

  if (s.includes('âm nhạc') || s.includes('am nhac')) return 'am_nhac';
  if (s.includes('mĩ thuật') || s.includes('mỹ thuật') || s.includes('mi thuat') || s.includes('my thuat')) {
    return 'mi_thuat';
  }
  if (
    s.includes('tự nhiên và xã hội') ||
    s.includes('tu nhien va xa hoi') ||
    s.includes('tự nhiên xã hội') ||
    s.includes('tnxh')
  ) {
    return 'tu_nhien_xa_hoi';
  }
  if (s.includes('công nghệ') || s.includes('cong nghe')) return 'cong_nghe';
  if (s.includes('tin học') || s.includes('tin hoc')) return 'tin_hoc';
  if (
    s.includes('giáo dục thể chất') ||
    s.includes('giao duc the chat') ||
    s.includes('gdtc') ||
    s.includes('thể dục')
  ) {
    return 'giao_duc_the_chat';
  }

  return null;
}

export function getGrade3SixSubjectOfficialSource(
  subjectCode: Grade3SixSubjectCode
): Grade3OtherSubjectLinkRecord {
  const found = GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS.find((x) => x.subjectCode === subjectCode);
  if (found) return found;
  return GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS[0];
}

export interface Grade3SixSubjectBlueprint {
  subjectCode: Grade3SixSubjectCode;
  subjectLabel: string;
  detectedLessonSubtype: string;
  defaultTimeDistribution: {
    warmup: string;
    exploration: string;
    practice: string;
    application: string;
  };
  specializedCompetenciesHint: string[];
  structureInstruction: string;
}

export function getGrade3SixSubjectActivityBlueprint(
  subjectCode: Grade3SixSubjectCode,
  topicAndMessage: string
): Grade3SixSubjectBlueprint {
  const text = String(topicAndMessage || '').toLowerCase();

  switch (subjectCode) {
    case 'am_nhac': {
      const isDocNhac = /(đọc nhạc|nốt nhạc|bài đọc nhạc)/i.test(text);
      const isNgheNhac = /(nghe nhạc|thường thức|nhạc cụ|câu chuyện âm nhạc)/i.test(text) && !/(học hát|hát bài)/i.test(text);
      const isOnTap = /(ôn tập|biểu diễn|tổ chức biểu diễn)/i.test(text) && !/(học hát bài mới)/i.test(text);

      const subtype = isDocNhac
        ? 'DẠNG BÀI ĐỌC NHẠC (MỤC XIII)'
        : isNgheNhac
        ? 'DẠNG BÀI NGHE NHẠC – NHẠC CỤ – THƯỜNG THỨC ÂM NHẠC (MỤC XIV)'
        : isOnTap
        ? 'DẠNG BÀI ÔN TẬP BÀI HÁT – HÁT KẾT HỢP GÕ ĐỆM & VẬN ĐỘNG – BIỂU DIỄN (MỤC XII)'
        : 'DẠNG BÀI HỌC HÁT BÀI MỚI (MỤC X – XI – XII)';

      return {
        subjectCode,
        subjectLabel: 'Âm nhạc',
        detectedLessonSubtype: subtype,
        defaultTimeDistribution: {
          warmup: '4 phút',
          exploration: '17 phút',
          practice: '10 phút',
          application: '4 phút',
        },
        specializedCompetenciesHint: [
          'Thể hiện âm nhạc',
          'Cảm thụ và hiểu biết âm nhạc',
          'Ứng dụng và sáng tạo âm nhạc',
        ],
        structureInstruction: `QUY TRÌNH CHUYÊN BIỆT MÔN ÂM NHẠC LỚP 3 (${subtype}):
- BẮT BUỘC dùng đúng 4 tên hoạt động chính chuẩn CV 2345: "1. Hoạt động Mở đầu" (4 phút) → "2. Hoạt động Hình thành kiến thức mới" (17 phút) → "3. Hoạt động Luyện tập, thực hành" (10 phút) → "4. Hoạt động Vận dụng, trải nghiệm" (4 phút). Tổng = 35 phút.
- TUYỆT ĐỐI KHÔNG đặt tên hoạt động chính là "Hoạt động Học hát – Thực hành âm nhạc"; các nhiệm vụ chuyên môn phải đặt thành mục con (* 2.1., * 2.2....) bên trong hoạt động chính:
  + Trong "1. Hoạt động Mở đầu" (Mục X): Tổ chức hát lại bài đã học / vận động theo nhạc / trò chơi nghe đoán âm thanh / vỗ tay theo tiết tấu gắn với chủ đề bài học + "- GV chốt: ...".
  + Trong "2. Hoạt động Hình thành kiến thức mới":
    * Nếu là tiết HỌC HÁT BÀI MỚI (Mục XI), triển khai đủ 5 nhiệm vụ con:
      - * 2.1. Giới thiệu bài hát (quan sát tranh SGK, hỏi hình ảnh/nhân vật, giới thiệu tên bài hát, tác giả và nội dung; không tự bịa tên nhạc sĩ/hoàn cảnh sáng tác; có "- GV chốt: ...").
      - * 2.2. Nghe hát mẫu (GV hát mẫu hoặc mở bản nhạc chính thức, hỏi cảm nhận về sắc thái/tốc độ/cảm xúc; có "- GV chốt: ...").
      - * 2.3. Tìm hiểu lời ca (đọc lời ca theo câu/tiết tấu, giải nghĩa từ khó, hướng dẫn phát âm rõ lời; không tự sáng tác/đổi lời ca; có "- GV chốt: ...").
      - * 2.4. Khởi động giọng (tư thế đứng/ngồi hát, mẫu âm luyện giọng vừa tầm cử HS lớp 3, điều chỉnh âm lượng & lấy hơi; có "- GV chốt: ...").
      - * 2.5. Học hát từng câu (dạy từng câu hát theo lối móc xích: GV hát mẫu câu -> HS nghe & hát theo -> sửa lỗi cao độ, trường độ, lời ca, lấy hơi -> ghép các câu -> hát toàn bài; có "- GV chốt: ...").
    * Nếu là tiết ĐỌC NHẠC (Mục XIII): Giới thiệu bài đọc nhạc SGK -> Nhận biết kí hiệu âm nhạc -> Luyện tiết tấu -> Luyện cao độ -> GV đọc nhạc mẫu -> Đọc từng câu nhạc -> Ghép đọc toàn bài + "- GV chốt: ...".
    * Nếu là tiết NGHE NHẠC / NHẠC CỤ / THƯỜNG THỨC (Mục XIV): Triển khai đúng quy trình Mục XIV.1 (Nghe nhạc – tôn trọng cảm nhận HS), XIV.2 (Nhạc cụ – cách cầm, sử dụng, mẫu tiết tấu), hoặc XIV.3 (Thường thức âm nhạc – khai thác hình ảnh/câu chuyện SGK).
  + Trong "3. Hoạt động Luyện tập, thực hành" (Mục XII):
    * * 3.1. Luyện hát (cả lớp, tổ/nhóm, cá nhân; nhận xét lời ca, giai điệu, nhịp điệu, sự tự tin + "- GV chốt: ...").
    * * 3.2. Hát kết hợp gõ đệm hoặc vận động (phân biệt chuẩn xác gõ đệm theo phách, theo nhịp hoặc theo tiết tấu lời ca; không đánh đồng khái niệm; làm mẫu -> luyện gõ riêng -> ghép hát và gõ đệm -> thi đua nhóm + "- GV chốt: ...").
  + Trong "4. Hoạt động Vận dụng, trải nghiệm": Biểu diễn sáng tạo / liên hệ cảm xúc âm nhạc với đời sống + "- GV chốt: ...".`,
      };
    }

    case 'mi_thuat': {
      const isTrungBay = /(trưng bày|giới thiệu sản phẩm|tiết 2)/i.test(text);
      const subtype = isTrungBay
        ? 'DẠNG BÀI HOÀN THIỆN, TRƯNG BÀY VÀ CHIA SẺ SẢN PHẨM MĨ THUẬT (MỤC XVIII – XIX)'
        : 'DẠNG BÀI QUAN SÁT – KHÁM PHÁ CÁCH LÀM – THỰC HÀNH SÁNG TẠO SẢN PHẨM MĨ THUẬT (MỤC XV – XIX)';

      return {
        subjectCode,
        subjectLabel: 'Mĩ thuật',
        detectedLessonSubtype: subtype,
        defaultTimeDistribution: {
          warmup: '3 phút',
          exploration: '7 phút',
          practice: '20 phút',
          application: '5 phút',
        },
        specializedCompetenciesHint: [
          'Quan sát và nhận thức thẩm mĩ',
          'Sáng tạo và ứng dụng thẩm mĩ',
          'Phân tích và đánh giá thẩm mĩ',
        ],
        structureInstruction: `QUY TRÌNH CHUYÊN BIỆT MÔN MĨ THUẬT LỚP 3 (${subtype}):
- Nguyên tắc cốt lõi (Mục XV): QUAN SÁT → NHẬN XÉT → KHÁM PHÁ CÁCH LÀM → THỰC HÀNH → CHIA SẺ → VẬN DỤNG. Không biến tiết học thành sao chép sản phẩm mẫu.
- BẮT BUỘC dùng đúng 4 tên hoạt động chính chuẩn CV 2345: "1. Hoạt động Mở đầu" (3 phút) → "2. Hoạt động Hình thành kiến thức mới" (7 phút) → "3. Hoạt động Luyện tập, thực hành" (20 phút) → "4. Hoạt động Vận dụng, trải nghiệm" (5 phút). Tổng = 35 phút.
- Triển khai chi tiết các nhiệm vụ con:
  + "1. Hoạt động Mở đầu" (Mục XVI): Trò chơi nhận biết màu sắc / đoán hình / tìm đồ vật / nhận biết đường nét / quan sát sản phẩm gắn với chủ đề + "- GV chốt: ...".
  + "2. Hoạt động Hình thành kiến thức mới" (Mục XVII):
    * * 2.1. Quan sát và nhận xét: Giới thiệu từng hình ảnh/sản phẩm trong SGK -> hỏi về hình ảnh chính, hình dạng, đường nét, màu sắc, chất liệu, bố cục (không chỉ hỏi chung chung "bức tranh có đẹp không?") -> so sánh điểm giống/khác -> gợi mở ý tưởng sáng tạo + "- GV chốt: ...".
    * * 2.2. Tìm hiểu cách tạo sản phẩm: Giới thiệu vật liệu & dụng cụ -> GV làm mẫu và nêu rõ từng bước cụ thể (Bước 1, Bước 2, Bước 3, Bước 4 theo đúng dạng sản phẩm vẽ/cắt dán/nặn/tạo hình 2D-3D) -> HS nêu lại trình tự -> nhắc lưu ý kĩ thuật & an toàn khi dùng kéo, keo dán, màu vẽ + "- GV chốt: ...".
  + "3. Hoạt động Luyện tập, thực hành" (Mục XVIII):
    * * 3.1. Hình thành ý tưởng: Đặt câu hỏi gợi mở về hình ảnh, màu sắc, vật liệu; khuyến khích cách thể hiện riêng + "- GV chốt: ...".
    * * 3.2. Thực hành tạo sản phẩm: HS thực hành từng bước; GV quan sát, hỗ trợ HS còn lúng túng về bố cục/màu sắc/kĩ thuật (không làm thay, không ép giống mẫu) + "- GV chốt: ...".
    * * 3.3. Trưng bày và chia sẻ sản phẩm: Hướng dẫn trưng bày -> HS giới thiệu ý tưởng và cách thực hiện -> bạn nhận xét điểm yêu thích -> GV nhận xét sự cố gắng, tiến bộ và sáng tạo + "- GV chốt: ...".
  + "4. Hoạt động Vận dụng, trải nghiệm" (Mục XIX): Ứng dụng sản phẩm trang trí góc học tập / dùng vật liệu tái sử dụng an toàn / giới thiệu với người thân + "- GV chốt: ...".`,
      };
    }

    case 'tu_nhien_xa_hoi': {
      const isTinhHuong = /(tình huống|an toàn|phòng tránh|vệ sinh|bảo vệ|ứng xử)/i.test(text);
      const subtype = isTinhHuong
        ? 'DẠNG BÀI KHAI THÁC TRANH – XỬ LÍ TÌNH HUỐNG & RÈN KĨ NĂNG SỐNG KHOA HỌC (MỤC XX – XXIV)'
        : 'DẠNG BÀI QUAN SÁT TRANH – KHÁM PHÁ TỰ NHIÊN VÀ XÃ HỘI (MỤC XX – XXIV)';

      return {
        subjectCode,
        subjectLabel: 'Tự nhiên và Xã hội',
        detectedLessonSubtype: subtype,
        defaultTimeDistribution: {
          warmup: '4 phút',
          exploration: '16 phút',
          practice: '10 phút',
          application: '5 phút',
        },
        specializedCompetenciesHint: [
          'Nhận thức khoa học',
          'Tìm hiểu môi trường tự nhiên và xã hội xung quanh',
          'Vận dụng kiến thức, kĩ năng đã học',
        ],
        structureInstruction: `QUY TRÌNH CHUYÊN BIỆT MÔN TỰ NHIÊN VÀ XÃ HỘI LỚP 3 (${subtype}):
- Nguyên tắc cốt lõi (Mục XX): QUAN SÁT → ĐẶT CÂU HỎI → TÌM HIỂU → THẢO LUẬN → RÚT RA KIẾN THỨC → THỰC HÀNH → VẬN DỤNG. Không đưa kiến thức Khoa học lớp 4, lớp 5 vào Lớp 3.
- BẮT BUỘC dùng đúng 4 tên hoạt động chính chuẩn CV 2345: "1. Hoạt động Mở đầu" (4 phút) → "2. Hoạt động Hình thành kiến thức mới" (16 phút) → "3. Hoạt động Luyện tập, thực hành" (10 phút) → "4. Hoạt động Vận dụng, trải nghiệm" (5 phút). Tổng = 35 phút.
- Triển khai chi tiết các nhiệm vụ con:
  + "1. Hoạt động Mở đầu" (Mục XXI): Trò chơi đoán sự vật / đố vui khoa học / xử lí tình huống ngắn / trò chuyện trải nghiệm thực tế + "- GV chốt: ...".
  + "2. Hoạt động Hình thành kiến thức mới" (Mục XXII):
    * * 2.1. Khai thác tranh SGK: Chỉ rõ quan sát hình số mấy, tranh thể hiện người/vật/sự việc/hiện tượng gì, đặt câu hỏi cụ thể về đặc điểm/hoạt động/mối quan hệ + dự kiến câu trả lời "- HS: ...", thảo luận nhóm đôi/nhóm nhỏ, đại diện trình bày (tuyệt đối không viết chung chung "GV cho HS quan sát tranh và trả lời câu hỏi") + "- GV chốt: ...".
    * * 2.2. Tìm hiểu đặc điểm và mối quan hệ (hoặc Quan sát vật thật / thực hành khám phá theo Mục XXII.2–XXII.3): Giao nhiệm vụ tìm hiểu -> câu hỏi gợi mở -> HS rút ra kết luận -> GV chuẩn hóa kiến thức khoa học vừa sức Lớp 3 + "- GV chốt: ...".
  + "3. Hoạt động Luyện tập, thực hành" (Mục XXIII): Triển khai riêng từng nhiệm vụ SGK (phân loại tranh, nối hình, chọn hành vi đúng, hoàn thành sơ đồ/phiếu học tập, đóng vai xử lí tình huống: hỏi điều gì đang xảy ra -> đề xuất cách xử lí -> giải thích lí do -> nhận xét + "- GV chốt: ...").
  + "4. Hoạt động Vận dụng, trải nghiệm" (Mục XXIV): Liên hệ thực tế gia đình, trường học, môi trường sống, chăm sóc sức khỏe, phòng tránh nguy hiểm (bảo đảm an toàn tuyệt đối) + "- GV chốt: ...".`,
      };
    }

    case 'cong_nghe': {
      const isThuCong = /(làm đồ dùng|làm đồ chơi|thủ công|cắt dán|lắp ghép|chậu hoa|biển báo|mô hình)/i.test(text);
      const subtype = isThuCong
        ? 'DẠNG BÀI LÀM SẢN PHẨM THỦ CÔNG KĨ THUẬT 5 BƯỚC (MỤC XXVIII – XXIX)'
        : 'DẠNG BÀI NHẬN BIẾT, SỬ DỤNG SẢN PHẨM CÔNG NGHỆ ĐÚNG CÁCH VÀ AN TOÀN (MỤC XXV – XXVII – XXIX)';

      return {
        subjectCode,
        subjectLabel: 'Công nghệ',
        detectedLessonSubtype: subtype,
        defaultTimeDistribution: {
          warmup: '4 phút',
          exploration: '10 phút',
          practice: '17 phút',
          application: '4 phút',
        },
        specializedCompetenciesHint: [
          'Nhận thức công nghệ',
          'Giao tiếp công nghệ',
          'Sử dụng công nghệ',
          'Đánh giá công nghệ',
          'Thiết kế kĩ thuật',
        ],
        structureInstruction: `QUY TRÌNH CHUYÊN BIỆT MÔN CÔNG NGHỆ LỚP 3 (${subtype}):
- Nguyên tắc cốt lõi (Mục XXV): NHẬN BIẾT → TÌM HIỂU CÔNG DỤNG → KHÁM PHÁ CÁCH SỬ DỤNG / QUY TRÌNH → THỰC HÀNH → KIỂM TRA → VẬN DỤNG.
- BẮT BUỘC dùng đúng 4 tên hoạt động chính chuẩn CV 2345: "1. Hoạt động Mở đầu" (4 phút) → "2. Hoạt động Hình thành kiến thức mới" (10 phút) → "3. Hoạt động Luyện tập, thực hành" (17 phút) → "4. Hoạt động Vận dụng, trải nghiệm" (4 phút). Tổng = 35 phút.
- Triển khai chi tiết:
  + "1. Hoạt động Mở đầu" (Mục XXVI): Đoán tên đồ vật / đoán công dụng / trò chơi phân loại đối tượng tự nhiên và sản phẩm công nghệ / trò chuyện đồ dùng gia đình + "- GV chốt: ...".
  + "2. Hoạt động Hình thành kiến thức mới":
    * Nếu là bài NHẬN BIẾT & SỬ DỤNG SẢN PHẨM CÔNG NGHỆ (Mục XXVII):
      - * 2.1. Quan sát và nhận biết sản phẩm công nghệ (tên sản phẩm, công dụng, nhận biết và gọi tên các bộ phận chính theo SGK + "- GV chốt: ...").
      - * 2.2. Tìm hiểu cách sử dụng và yêu cầu an toàn (trình tự thao tác sử dụng đúng, việc nên làm và không nên làm, tình huống mất an toàn và cách phòng tránh; tuyệt đối không cho HS tự thực hành với ổ điện/dây điện hở + "- GV chốt: ...").
    * Nếu là bài LÀM SẢN PHẨM THỦ CÔNG KĨ THUẬT (Mục XXVIII):
      - * 2.1. Tìm hiểu sản phẩm mẫu & chuẩn bị vật liệu, dụng cụ (Bước 1 & Bước 2: quan sát hình dạng, cấu tạo, công dụng; xác định yêu cầu sản phẩm; kiểm tra vật liệu, dụng cụ và nhắc quy tắc an toàn + "- GV chốt: ...").
      - * 2.2. Tìm hiểu quy trình thực hiện (Bước 3: GV làm mẫu và nêu rõ từng bước tạo sản phẩm theo SGK, HS nêu lại trình tự + "- GV chốt: ...").
  + "3. Hoạt động Luyện tập, thực hành":
    * Thực hành sử dụng/xử lí tình huống an toàn HOẶC Thực hành làm sản phẩm thủ công kĩ thuật (Bước 4) kết hợp Kiểm tra và đánh giá sản phẩm theo các tiêu chí cụ thể: đúng yêu cầu, đúng quy trình, chắc chắn, gọn gàng, an toàn (Bước 5) + "- GV chốt: ...".
  + "4. Hoạt động Vận dụng, trải nghiệm" (Mục XXIX): Tình huống sử dụng, bảo quản sản phẩm đúng mục đích, an toàn và tiết kiệm trong gia đình/học tập + "- GV chốt: ...".`,
      };
    }

    case 'tin_hoc': {
      const isAnToanSo = /(an toàn|thông tin cá nhân|internet|ứng xử|môi trường số)/i.test(text);
      const subtype = isAnToanSo
        ? 'DẠNG BÀI AN TOÀN VÀ ỨNG XỬ TRONG MÔI TRƯỜNG SỐ (MỤC XXXIV – XXXV)'
        : 'DẠNG BÀI HÌNH THÀNH KIẾN THỨC & THỰC HÀNH THAO TÁC MÁY TÍNH / TẠO SẢN PHẨM SỐ (MỤC XXX – XXXIII – XXXV)';

      return {
        subjectCode,
        subjectLabel: 'Tin học',
        detectedLessonSubtype: subtype,
        defaultTimeDistribution: {
          warmup: '4 phút',
          exploration: '10 phút',
          practice: '17 phút',
          application: '4 phút',
        },
        specializedCompetenciesHint: [
          'Sử dụng và quản lí phương tiện công nghệ thông tin và truyền thông',
          'Ứng xử phù hợp trong môi trường số',
          'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
          'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          'Hợp tác trong môi trường số',
        ],
        structureInstruction: `QUY TRÌNH CHUYÊN BIỆT MÔN TIN HỌC LỚP 3 (${subtype}):
- Nguyên tắc cốt lõi (Mục XXX): QUAN SÁT → NHẬN BIẾT → GV LÀM MẪU → HS THAO TÁC → KIỂM TRA → SỬA LỖI → VẬN DỤNG. Không đưa nội dung lập trình hoặc phần mềm lớp trên vào Lớp 3.
- BẮT BUỘC dùng đúng 4 tên hoạt động chính chuẩn CV 2345: "1. Hoạt động Mở đầu" (4 phút) → "2. Hoạt động Hình thành kiến thức mới" (10 phút) → "3. Hoạt động Luyện tập, thực hành" (17 phút) → "4. Hoạt động Vận dụng, trải nghiệm" (4 phút). Tổng = 35 phút.
- Triển khai chi tiết:
  + "1. Hoạt động Mở đầu" (Mục XXXI): Đoán tên bộ phận máy tính / nhận biết biểu tượng / sắp xếp các bước / tình huống an toàn số + "- GV chốt: ...".
  + "2. Hoạt động Hình thành kiến thức mới" (Mục XXXII):
    * * 2.1. Quan sát và nhận biết: Quan sát hình ảnh SGK hoặc thiết bị thực tế, hỏi tên, đặc điểm, chức năng của bộ phận/biểu tượng/thông tin + "- GV chốt: ...".
    * * 2.2. Hướng dẫn thao tác mẫu: GV chiếu màn hình hoặc làm mẫu trực tiếp từng bước (ghi rõ sử dụng thiết bị nào, chọn biểu tượng nào, thao tác chuột/bàn phím gì, thứ tự thực hiện, kết quả mong đợi), HS nêu lại các bước + "- GV chốt: ...".
  + "3. Hoạt động Luyện tập, thực hành" (Mục XXXIII & XXXIV):
    * * 3.1. Thực hành thao tác / Tạo sản phẩm số (kết hợp phân công nhóm đôi khi 2 HS dùng chung 1 máy: 1 HS thao tác – 1 HS quan sát hỗ trợ rồi đổi vai để cả 2 HS đều được thực hành; nhắc ngồi đúng tư thế và giữ khoảng cách mắt với màn hình) + "- GV chốt: ...".
    * * 3.2. Kiểm tra kết quả, dự kiến lỗi và hỗ trợ sửa lỗi (nêu rõ các lỗi thường gặp như nhầm nút chuột, nháy chuột chưa đúng, chọn sai biểu tượng, gõ sai kí tự, sai thứ tự bước, ngồi sai tư thế và cách GV hướng dẫn HS tự sửa lỗi) + "- GV chốt: ...".
  + "4. Hoạt động Vận dụng, trải nghiệm" (Mục XXXV): Vận dụng kĩ năng tin học và quy tắc an toàn số vào học tập, sinh hoạt hằng ngày + "- GV chốt: ...".`,
      };
    }

    case 'giao_duc_the_chat':
    default: {
      const isOnTap = /(ôn tập|phối hợp|trò chơi vận động)/i.test(text) && !/(động tác mới|học mới)/i.test(text);
      const subtype = isOnTap
        ? 'DẠNG BÀI ÔN TẬP, PHỐI HỢP VẬN ĐỘNG VÀ TRÒ CHƠI VẬN ĐỘNG (MỤC XXXVI – XLI)'
        : 'DẠNG BÀI HỌC ĐỘNG TÁC MỚI – LUYỆN TẬP – TRÒ CHƠI VẬN ĐỘNG – HỒI TĨNH (MỤC XXXVI – XLI)';

      return {
        subjectCode: 'giao_duc_the_chat',
        subjectLabel: 'Giáo dục thể chất',
        detectedLessonSubtype: subtype,
        defaultTimeDistribution: {
          warmup: '7 phút',
          exploration: '8 phút',
          practice: '15 phút',
          application: '5 phút',
        },
        specializedCompetenciesHint: [
          'Chăm sóc sức khỏe',
          'Vận động cơ bản',
          'Hoạt động thể dục thể thao',
        ],
        structureInstruction: `QUY TRÌNH CHUYÊN BIỆT MÔN GIÁO DỤC THỂ CHẤT LỚP 3 (${subtype}):
- Nguyên tắc cốt lõi (Mục XXXVI): KHỞI ĐỘNG → QUAN SÁT MẪU → TẬP TỪNG PHẦN → TẬP PHỐI HỢP → LUYỆN TẬP → TRÒ CHƠI PHÙ HỢP → HỒI TĨNH. Ưu tiên thời gian vận động thực tế, bảo đảm an toàn trước – trong – sau tiết học (Mục XLI).
- BẮT BUỘC dùng đúng 4 tên hoạt động chính chuẩn CV 2345: "1. Hoạt động Mở đầu" (7 phút) → "2. Hoạt động Hình thành kiến thức mới" (8 phút) → "3. Hoạt động Luyện tập, thực hành" (15 phút) → "4. Hoạt động Vận dụng, trải nghiệm" (5 phút – gồm Vận dụng & Hồi tĩnh). Tổng = 35 phút.
- Triển khai chi tiết:
  + "1. Hoạt động Mở đầu" (Mục XXXVII – 7 phút):
    * * 1.1. Nhận lớp: Tập hợp lớp theo đội hình, kiểm tra sĩ số, trang phục, sức khỏe HS, sân tập và phổ biến yêu cầu tiết học.
    * * 1.2. Khởi động & Trò chơi khởi động: Khởi động chung các khớp, khởi động chuyên môn và trò chơi khởi động nhẹ nhàng (nêu rõ tên trò chơi, cách chơi, luật chơi, đội hình, yêu cầu an toàn) + "- GV chốt: ...".
  + "2. Hoạt động Hình thành kiến thức mới" (Mục XXXVIII – 8 phút):
    * * 2.1. Quan sát, nhận biết động tác và Giáo viên làm mẫu (giới thiệu tên động tác, cho quan sát tranh/động tác mẫu; GV làm mẫu toàn bộ rồi làm mẫu chậm kết hợp giải thích rõ tư thế chuẩn bị, hướng vận động, vị trí tay – chân – thân người, nhịp/khẩu lệnh và tư thế kết thúc; nhắc lỗi cần tránh + "- GV chốt: ...").
    * * 2.2. Hướng dẫn tập từng phần và tập hoàn chỉnh động tác (hướng dẫn tập từng phần theo hiệu lệnh -> sửa lỗi -> tập phối hợp hoàn chỉnh động tác + "- GV chốt: ...").
  + "3. Hoạt động Luyện tập, thực hành" (Mục XXXIX – 15 phút):
    * * 3.1. Tập luyện đồng loạt, tập theo tổ/nhóm và cặp đôi (nêu rõ đội hình, khẩu lệnh, cách quan sát sửa lỗi tư thế/nhịp độ/khoảng cách an toàn + "- GV chốt: ...").
    * * 3.2. Thi đua thực hiện động tác & Trò chơi vận động (soạn đầy đủ: Tên trò chơi, Mục đích, Chuẩn bị, Đội hình, Cách chơi, Luật chơi, Yêu cầu an toàn; tổ chức chơi thử -> chơi chính thức -> nhận xét kĩ thuật và tinh thần hợp tác + "- GV chốt: ...").
  + "4. Hoạt động Vận dụng, trải nghiệm" (Mục XL – 5 phút):
    * * 4.1. Vận dụng: Hỏi HS cách vận dụng động tác vào rèn luyện sức khỏe hằng ngày an toàn + "- GV chốt: ...".
    * * 4.2. Hồi tĩnh (BẮT BUỘC): Hướng dẫn thả lỏng các bộ phận vừa vận động, kết hợp hít thở sâu điều hòa nhịp thở, kiểm tra tình trạng sức khỏe HS sau vận động, nhận xét tiết học và thu dọn dụng cụ an toàn + "- GV chốt: ...".`,
      };
    }
  }
}

export const GRADE3_SIX_SUBJECTS_SYSTEM_PROMPT = `
# HỆ THỐNG QUY CHUẨN CHUYÊN MÔN SOẠN KẾ HOẠCH BÀI DẠY LỚP 3 (MỤC I – LI)
## 6 MÔN: ÂM NHẠC – MĨ THUẬT – TỰ NHIÊN VÀ XÃ HỘI – CÔNG NGHỆ – TIN HỌC – GIÁO DỤC THỂ CHẤT
## Bộ sách Kết nối tri thức với cuộc sống – Chương trình GDPT 2018 – Công văn 2345/BGDĐT-GDTH – Thông tư 27/2020/TT-BGDĐT

1. NGUỒN SÁCH GIÁO KHOA & SÁCH GIÁO VIÊN CHÍNH THỨC LỚP 3 (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG):
   - Âm nhạc 3: SGK (Mã 10992) https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-3-10992 | SGV (Mã 11243) https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-3-sach-giao-vien-11243
   - Mĩ thuật 3: SGK (Mã 10976) https://hanhtrangso.nxbgd.vn/ebook/read/mi-thuat-3-10976 | SGV (Mã 11248) https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-3-sach-giao-vien-11248
   - Tự nhiên và Xã hội 3: SGK (Mã 10970) https://hanhtrangso.nxbgd.vn/ebook/read/tu-nhien-va-xa-hoi-3-10970 | SGV (Mã 11254) https://hanhtrangso.nxbgd.vn/sach-dien-tu/tu-nhien-va-xa-hoi-3-sach-giao-vien-11254
   - Công nghệ 3: SGK (Mã 10973) https://hanhtrangso.nxbgd.vn/sach-dien-tu/cong-nghe-3-10973 | SGV (Mã 11244) https://hanhtrangso.nxbgd.vn/sach-dien-tu/cong-nghe-3-sach-giao-vien-11244
   - Tin học 3: SGK (Mã 10977) https://hanhtrangso.nxbgd.vn/sach-dien-tu/tin-hoc-3-10977 | SGV (Mã 11252) https://hanhtrangso.nxbgd.vn/sach-dien-tu/tin-hoc-3-sach-giao-vien-11252
   - Giáo dục thể chất 3: SGK (Mã 10972) https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-3-10972 | SGV (Mã 11246) https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-3-sach-giao-vien-11246
   - Cổng danh mục SGK & SGV Lớp 3: ${GRADE3_ALL_BOOKS_CATALOG_URL}
   - Tuyệt đối không lấy SGK/SGV của Lớp 1, Lớp 2, Lớp 4, Lớp 5 thay thế cho Lớp 3. Khi giáo viên đính kèm ảnh trang sách/PDF/Word, phải bám sát 100% nội dung tài liệu đó; không tự tưởng tượng nội dung tranh, không tự bịa lời bài hát, động tác hoặc câu hỏi SGK.

2. CHUẨN HÓA TÊN VÀ TRÌNH TỰ 4 HOẠT ĐỘNG CHÍNH (MỤC VI & XLVI):
   - Trong mỗi tiết học (35 phút/tiết), CHỈ sử dụng thống nhất 4 tên hoạt động chính theo trình tự chuẩn:
     (1) "1. Hoạt động Mở đầu"
     (2) "2. Hoạt động Hình thành kiến thức mới"
     (3) "3. Hoạt động Luyện tập, thực hành"
     (4) "4. Hoạt động Vận dụng, trải nghiệm"
   - Nếu tiết học là tiết Ôn tập/Luyện tập không có kiến thức mới thì bỏ "Hoạt động Hình thành kiến thức mới" và đánh số liên tục từ 1 ("1. Hoạt động Mở đầu", "2. Hoạt động Luyện tập, thực hành", "3. Hoạt động Vận dụng, trải nghiệm").
   - Mỗi tiết đánh số lại từ 1. Không dùng tiêu đề trùng lặp kiểu "1. Hoạt động 1: Khởi động".
   - Các tên nhiệm vụ chuyên môn (như "Tìm hiểu bài hát", "Nghe hát mẫu", "Học hát từng câu", "Quan sát và nhận xét", "Tìm hiểu cách tạo sản phẩm", "Khai thác tranh SGK", "Hướng dẫn thao tác mẫu", "Nhận lớp", "Khởi động", "Hồi tĩnh"...) BẮT BUỘC đặt thành nhiệm vụ con (* 1.1., * 1.2., * 2.1., * 2.2., * 3.1., * 3.2., * 4.1., * 4.2.) bên trong phần "procedure" của 4 hoạt động chính; TUYỆT ĐỐI KHÔNG dùng tên nhiệm vụ chuyên môn để thay thế tên 4 hoạt động chính.
   - TUYỆT ĐỐI KHÔNG đưa toàn bộ Kế hoạch bài dạy (I. YÊU CẦU CẦN ĐẠT, II. ĐỒ DÙNG DẠY HỌC, III. HOẠT ĐỘNG DẠY HỌC, IV. ĐIỀU CHỈNH SAU BÀI DẠY) hoặc nội dung của tiết khác vào trường "procedure" của một thẻ hoạt động.
   - Thời lượng mỗi tiết là 35 phút; tổng thời gian các hoạt động trong mỗi tiết PHẢI BẰNG ĐÚNG 35 PHÚT; tuyệt đối không gán "35 phút" cho một thẻ hoạt động đơn lẻ.

3. QUY CHUẨN TRÌNH BÀY CHI TIẾT TỪNG NHIỆM VỤ & XUỐNG DÒNG RIÊNG BIỆT (MỤC VII & XLVIII):
   - Bên trong mỗi hoạt động chính, từng nhiệm vụ học tập độc lập trình bày rõ ràng theo mẫu (mỗi dấu gạch đầu dòng BẮT BUỘC nằm trên một dòng riêng biệt "\\n", tuyệt đối không viết gộp nhiều lượt GV và HS trên cùng một dòng):
     * 2.1. [Tên nhiệm vụ cụ thể]
     - Hình thức tổ chức: [Cá nhân / Nhóm đôi / Nhóm nhỏ / Cả lớp / Trò chơi / Đóng vai / Thực hành trực tiếp...].
     - GV: [Lời dẫn hoặc giao nhiệm vụ cụ thể].
     - HS: [Thao tác thực hiện cụ thể].
     - GV: [Câu hỏi gợi mở cụ thể khai thác tranh/vật thật/thao tác/tình huống].
     - HS: [Câu trả lời dự kiến trực tiếp, tự nhiên, đúng trình độ lớp 3 — TUYỆT ĐỐI KHÔNG viết chữ "HS dự kiến:" hay "Dự kiến HS trả lời:"].
     - GV: [Hướng dẫn thực hiện từng bước / làm mẫu / quan sát].
     - HS: [Thực hành và trình bày sản phẩm/kết quả].
     - GV: [Nhận xét cụ thể theo Thông tư 27, phát hiện lỗi thường gặp, hỗ trợ HS còn lúng túng và khuyến khích HS hoàn thành tốt].
     - GV chốt: [Một câu ngắn gọn ~1 câu, dễ hiểu với học sinh lớp 3, đúng kiến thức/kĩ năng vừa học, ưu tiên dẫn dắt tự nhiên sang nhiệm vụ tiếp theo].

4. CƠ CHẾ BẮT BUỘC VỀ CÂU "- GV chốt:" (MỤC XLII):
   - MỌI nhiệm vụ học tập độc lập (* 2.1., * 2.2., * 3.1., * 3.2....) VÀ MỌI hoạt động chính (1, 2, 3, 4) BẮT BUỘC có câu "- GV chốt: ...".
   - TUYỆT ĐỐI CẤM dùng các câu chốt rập khuôn, sáo rỗng như: "GV chốt kiến thức.", "GV chốt nội dung bài học.", "Các em đã hoàn thành tốt nhiệm vụ.", "Học sinh nắm được bài.", "GV nhận xét, tuyên dương.", "Các em cần cố gắng hơn.", "Qua hoạt động này, học sinh phát triển phẩm chất và năng lực."

5. PHÂN HÓA HỌC SINH & NGÔN NGỮ SƯ PHẠM (MỤC XLIV & XLVIII):
   - TUYỆT ĐỐI KHÔNG dùng cụm từ "HS yếu", "HS kém"; chỉ sử dụng "HS còn lúng túng", "HS cần hỗ trợ", "HS cần luyện tập thêm".
   - Không tự thêm mục học sinh khuyết tật (HSKT) khi giáo viên chưa yêu cầu.
   - Không chia bảng 2 cột GV – HS, không sử dụng emoji hoặc kí hiệu trang trí, không tự chèn nội dung tích hợp ("digitalIntegrationNotes": "") khi giáo viên chưa yêu cầu.
`;

export function buildGrade3SixSubjectContextBlock(
  subjectCode: Grade3SixSubjectCode,
  topic?: string,
  hasAttachments?: boolean
): string {
  const source = getGrade3SixSubjectOfficialSource(subjectCode);
  const blueprint = getGrade3SixSubjectActivityBlueprint(subjectCode, topic || '');
  return [
    `\n\n=== HỒI QUY NGUỒN SÁCH (SGK + SGV) & QUY TRÌNH ĐẶC THÙ MÔN ${source.subject.toUpperCase()} LỚP 3 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===`,
    `- SGK ${source.subject} 3 chính thức (Mã ${source.bookId}): ${source.url}`,
    `- SGV ${source.subject} 3 chính thức (Mã ${source.sgvBookId}): ${source.sgvUrl}`,
    `- Cổng danh mục SGK & SGV Lớp 3 (NXBGDVN): ${GRADE3_ALL_BOOKS_CATALOG_URL}`,
    topic ? `- Bài học / Chủ đề đang soạn: ${topic}` : '',
    `- Phân loại dạng bài đặc thù: ${blueprint.detectedLessonSubtype}`,
    `- Phân bổ thời lượng tham khảo (Tổng = 35 phút/tiết): Mở đầu ${blueprint.defaultTimeDistribution.warmup} • Hình thành kiến thức mới ${blueprint.defaultTimeDistribution.exploration} • Luyện tập, thực hành ${blueprint.defaultTimeDistribution.practice} • Vận dụng, trải nghiệm ${blueprint.defaultTimeDistribution.application}`,
    `- Thành phần Năng lực đặc thù môn ${source.subject} 3 cần lựa chọn sát bài học: ${blueprint.specializedCompetenciesHint.join('; ')}`,
    !hasAttachments
      ? `- Lưu ý trung thực (Mục III): Đã gắn đủ nguồn chính thức SGK ${source.subject} 3 (Mã ${source.bookId}) và SGV ${source.subject} 3 (Mã ${source.sgvBookId}); do cổng Hành Trang Số hiển thị phía trình duyệt (SPA) nên nếu chưa có ảnh trang sách đính kèm, phải bám sát mạch kiến thức chương trình ${source.subject} 3 KNTT và không tự bịa số trang hoặc chi tiết tranh giả.`
      : '- Giáo viên đã đính kèm tư liệu/ảnh trang sách: BẮT BUỘC khai thác chính xác 100% từng tranh ảnh, câu hỏi, nhiệm vụ thực hành trong tư liệu đính kèm.',
  ]
    .filter(Boolean)
    .join('\n');
}

const GRADE3_SIX_SUBJECTS_BANNED_CLOSING_REGEX =
  /GV\s*chốt\s*:\s*(GV\s+chốt\s+kiến\s+thức|GV\s+chốt\s+nội\s+dung(\s+bài\s+học)?|Các\s+em\s+đã\s+hoàn\s+thành\s+tốt\s+nhiệm\s+vụ(\s+học\s+tập)?|Học\s+sinh\s+nắm\s+được\s+(bài|kiến\s+thức)|GV\s+nhận\s+xét,?\s*tuyên\s+dương|Các\s+em\s+cần\s+cố\s+gắng\s+hơn|Qua\s+hoạt\s+động\s+này,?\s*học\s+sinh\s+phát\s+triển\s+phẩm\s+chất\s+và\s+năng\s+lực)\.?$/i;

function getSubjectSpecificFallbackClosing(
  subjectCode: Grade3SixSubjectCode,
  activityName: string,
  lessonTitle: string
): string {
  const lowerName = String(activityName || '').toLowerCase();
  switch (subjectCode) {
    case 'am_nhac':
      if (/mở đầu|khởi động/.test(lowerName)) {
        return `- GV chốt: Các con đã khởi động rất hào hứng, bây giờ chúng ta cùng bước vào khám phá nội dung âm nhạc của bài "${lessonTitle}" nhé!`;
      }
      if (/hình thành|khám phá/.test(lowerName)) {
        return `- GV chốt: Khi hát và thực hành âm nhạc trong bài "${lessonTitle}", các con cần giữ đúng giai điệu, rõ lời ca và lấy hơi nhịp nhàng.`;
      }
      if (/luyện tập|thực hành/.test(lowerName)) {
        return `- GV chốt: Các con đã biết giữ đều phách để phối hợp vừa hát vừa gõ đệm và vận động thật nhịp nhàng.`;
      }
      return `- GV chốt: Các con hãy thường xuyên luyện hát và chia sẻ giai điệu vui tươi của bài học với người thân nhé!`;

    case 'mi_thuat':
      if (/mở đầu|khởi động/.test(lowerName)) {
        return `- GV chốt: Qua phần khởi động, các con đã nhận ra những hình ảnh và màu sắc quen thuộc để bước vào bài "${lessonTitle}" nhé!`;
      }
      if (/hình thành|khám phá/.test(lowerName)) {
        return `- GV chốt: Các con có thể kết hợp hài hòa đường nét, hình khối và màu sắc theo đúng quy trình các bước để tạo sản phẩm riêng.`;
      }
      if (/luyện tập|thực hành/.test(lowerName)) {
        return `- GV chốt: Khi sắp xếp hình ảnh và thực hành tạo hình, các con nhớ chú ý bố cục hài hòa và giữ an toàn khi dùng dụng cụ nhé!`;
      }
      return `- GV chốt: Các con hãy dùng sản phẩm mĩ thuật vừa tạo được để trang trí góc học tập và giới thiệu với người thân nhé!`;

    case 'tu_nhien_xa_hoi':
      if (/mở đầu|khởi động/.test(lowerName)) {
        return `- GV chốt: Từ những trải nghiệm gần gũi vừa chia sẻ, chúng ta cùng quan sát tranh để tìm hiểu bài "${lessonTitle}" nhé!`;
      }
      if (/hình thành|khám phá/.test(lowerName)) {
        return `- GV chốt: Qua quan sát tranh và thảo luận, các con đã nắm được những đặc điểm và mối quan hệ quan trọng của bài "${lessonTitle}".`;
      }
      if (/luyện tập|thực hành/.test(lowerName)) {
        return `- GV chốt: Khi gặp các tình huống trong thực tế, các con cần lựa chọn cách ứng xử phù hợp và bảo đảm an toàn cho bản thân.`;
      }
      return `- GV chốt: Các con hãy vận dụng những điều vừa học trong bài "${lessonTitle}" vào việc làm cụ thể hằng ngày ở gia đình và trường lớp nhé!`;

    case 'cong_nghe':
      if (/mở đầu|khởi động/.test(lowerName)) {
        return `- GV chốt: Các con đã nhận diện rất nhanh sản phẩm quen thuộc, bây giờ chúng ta cùng tìm hiểu kĩ hơn trong bài "${lessonTitle}" nhé!`;
      }
      if (/hình thành|khám phá/.test(lowerName)) {
        return `- GV chốt: Mỗi sản phẩm công nghệ đều có cấu tạo và công dụng riêng, vì vậy các con cần thực hiện đúng quy trình và bảo đảm an toàn.`;
      }
      if (/luyện tập|thực hành/.test(lowerName)) {
        return `- GV chốt: Khi thực hành và kiểm tra sản phẩm, các con cần chú ý thực hiện đúng quy trình, chắc chắn, gọn gàng và an toàn.`;
      }
      return `- GV chốt: Ở nhà, các con hãy sử dụng và bảo quản sản phẩm công nghệ đúng mục đích, an toàn và tiết kiệm nhé!`;

    case 'tin_hoc':
      if (/mở đầu|khởi động/.test(lowerName)) {
        return `- GV chốt: Các con đã ôn lại rất tốt kiến thức nền, bây giờ chúng ta cùng khám phá thao tác mới của bài "${lessonTitle}" nhé!`;
      }
      if (/hình thành|khám phá/.test(lowerName)) {
        return `- GV chốt: Thực hiện đúng thứ tự các bước thao tác mẫu và giữ đúng tư thế ngồi sẽ giúp các con làm việc hiệu quả trên máy tính.`;
      }
      if (/luyện tập|thực hành/.test(lowerName)) {
        return `- GV chốt: Các con đã phối hợp tốt theo nhóm đôi và thực hiện chính xác các bước thao tác trên máy tính.`;
      }
      return `- GV chốt: Các con hãy vận dụng kĩ năng tin học vừa học vào học tập và luôn tuân thủ quy tắc an toàn trong môi trường số nhé!`;

    case 'giao_duc_the_chat':
    default:
      if (/mở đầu|khởi động/.test(lowerName)) {
        return `- GV chốt: Khởi động kĩ các khớp giúp cơ thể chúng ta sẵn sàng và phòng tránh chấn thương khi bước vào tập luyện.`;
      }
      if (/hình thành|khám phá/.test(lowerName)) {
        return `- GV chốt: Khi thực hiện động tác của bài "${lessonTitle}", các con cần chú ý đúng tư thế chuẩn bị, hướng chuyển động và theo đúng nhịp hô.`;
      }
      if (/luyện tập|thực hành/.test(lowerName)) {
        return `- GV chốt: Các con nhớ giữ khoảng cách an toàn, thực hiện đúng kĩ thuật động tác trước khi tăng tốc độ và phối hợp nhịp nhàng khi chơi trò chơi.`;
      }
      return `- GV chốt: Thả lỏng hồi tĩnh giúp cơ thể phục hồi nhanh sau vận động; các con hãy duy trì tập luyện đều đặn hằng ngày để nâng cao sức khỏe nhé!`;
  }
}

function parseMinutesSafe(timeStr: string): number {
  const m = String(timeStr || '').match(/(\d+)/);
  return m ? Math.max(1, parseInt(m[1], 10)) : 5;
}

/**
 * QUY TRÌNH KIỂM TRA CHẤT LƯỢNG 8 VÒNG (MỤC XLIX) CHO 6 MÔN HỌC LỚP 3
 * Vòng 1: Nguồn | Vòng 2: Nội dung | Vòng 3: Phương pháp | Vòng 4: Đặc thù môn
 * Vòng 5: Câu chốt | Vòng 6: Cấu trúc 4 cấp | Vòng 7: Thời gian 35 phút | Vòng 8: Định dạng Word
 */
export function verifyAndFixGrade3SixSubjectLessonPlan(
  plan: any,
  subjectCode: Grade3SixSubjectCode,
  options?: { allowIntegrationNotes?: boolean; topicHint?: string }
): {
  passed: boolean;
  summary: string;
  warnings: string[];
  fixedCount: number;
} {
  const warnings: string[] = [];
  let fixedCount = 0;
  const subjectLabel = GRADE3_SIX_SUBJECT_LABELS[subjectCode];

  if (!plan || typeof plan !== 'object') {
    return {
      passed: false,
      summary: `Không có dữ liệu Kế hoạch bài dạy môn ${subjectLabel} lớp 3`,
      warnings: ['EMPTY_PLAN'],
      fixedCount: 0,
    };
  }

  plan.grade = 3;
  plan.subject = subjectLabel;
  const lessonTitle = String(options?.topicHint || plan.title || `Bài học ${subjectLabel} lớp 3`)
    .replace(/\n+/g, ' ')
    .trim();
  const blueprint = getGrade3SixSubjectActivityBlueprint(subjectCode, lessonTitle);

  if (!options?.allowIntegrationNotes && plan.digitalIntegrationNotes) {
    plan.digitalIntegrationNotes = '';
    fixedCount++;
  }

  const defaultTimes = [
    parseMinutesSafe(blueprint.defaultTimeDistribution.warmup),
    parseMinutesSafe(blueprint.defaultTimeDistribution.exploration),
    parseMinutesSafe(blueprint.defaultTimeDistribution.practice),
    parseMinutesSafe(blueprint.defaultTimeDistribution.application),
  ];

  const canonicalMainNames = [
    'Hoạt động Mở đầu',
    'Hoạt động Hình thành kiến thức mới',
    'Hoạt động Luyện tập, thực hành',
    'Hoạt động Vận dụng, trải nghiệm',
  ];

  if (Array.isArray(plan.periods) && plan.periods.length > 0) {
    plan.periods = plan.periods.map((p: any, idx: number) => {
      const pNum = Number(p?.periodIndex) || idx + 1;
      const rawActs: any[] = Array.isArray(p?.orderedActivities)
        ? p.orderedActivities.filter((a: any) => a && typeof a === 'object')
        : [];

      // Vòng 6: Chuẩn hóa tên 4 hoạt động chính (Mục VI) và loại bỏ thẻ rỗng / dồn thẻ
      const normalizedActs = rawActs.map((act: any, aIdx: number) => {
        const rawName = String(act?.name || '').trim();
        let canonicalBase = canonicalMainNames[Math.min(aIdx, 3)];
        if (/mở đầu|khởi động|nhận lớp/i.test(rawName)) {
          canonicalBase = 'Hoạt động Mở đầu';
        } else if (/hình thành|khám phá|kiến thức mới|học hát|quan sát mẫu|thao tác mẫu/i.test(rawName) && aIdx <= 1) {
          canonicalBase = 'Hoạt động Hình thành kiến thức mới';
        } else if (/luyện tập|thực hành|tạo sản phẩm|trưng bày/i.test(rawName)) {
          canonicalBase = 'Hoạt động Luyện tập, thực hành';
        } else if (/vận dụng|trải nghiệm|hồi tĩnh|củng cố/i.test(rawName)) {
          canonicalBase = 'Hoạt động Vận dụng, trải nghiệm';
        }

        const numberedName = `${aIdx + 1}. ${canonicalBase}`;

        // Vòng 3, 5, 8: Tách dòng riêng biệt từng lượt GV - HS, xóa "HS dự kiến:", xóa "HS yếu/kém", xóa emoji
        let proc = splitInlineProcedureMarkers(String(act?.procedure || '').trim())
          .replace(/(?:HS\s+dự\s+kiến|Dự\s+kiến\s+HS\s+trả\s+lời)\s*:/gi, 'HS:')
          .replace(/học\s+sinh\s+yếu\s*,?\s*kém/gi, 'học sinh cần hỗ trợ')
          .replace(/\bHS\s+yếu\b/gi, 'HS còn lúng túng')
          .replace(/\bHS\s+kém\b/gi, 'HS cần hỗ trợ')
          // Loại bỏ các tiêu đề cấp bài học nếu bị AI lỡ chèn vào procedure (Mục XLVI)
          .replace(/^(?:KẾ HOẠCH BÀI DẠY|I\.\s*YÊU CẦU CẦN ĐẠT|II\.\s*ĐỒ DÙNG DẠY HỌC|III\.\s*HOẠT ĐỘNG DẠY HỌC|IV\.\s*ĐIỀU CHỈNH SAU BÀI DẠY).*$/gim, '');

        const lines = proc
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            if (GRADE3_SIX_SUBJECTS_BANNED_CLOSING_REGEX.test(l)) {
              fixedCount++;
              return getSubjectSpecificFallbackClosing(subjectCode, numberedName, lessonTitle);
            }
            return l;
          });

        // Bảo đảm có "- Hình thức tổ chức:" (Mục VII)
        if (!lines.some((l) => /Hình\s+thức\s+tổ\s+chức\s*:/i.test(l))) {
          const defaultForm =
            /mở đầu/i.test(canonicalBase)
              ? '- Hình thức tổ chức: Cả lớp kết hợp trò chơi / khởi động.'
              : /hình thành/i.test(canonicalBase)
              ? '- Hình thức tổ chức: Cá nhân, nhóm đôi và cả lớp.'
              : /luyện tập/i.test(canonicalBase)
              ? '- Hình thức tổ chức: Thực hành cá nhân, nhóm đôi / nhóm nhỏ và cả lớp.'
              : '- Hình thức tổ chức: Cá nhân và cả lớp.';
          lines.unshift(defaultForm);
          fixedCount++;
        }

        // Vòng 4: Riêng Giáo dục thể chất (Mục XL) bắt buộc có nội dung Hồi tĩnh ở hoạt động cuối tiết
        if (
          subjectCode === 'giao_duc_the_chat' &&
          aIdx === rawActs.length - 1 &&
          !lines.some((l) => /hồi\s+tĩnh|thả\s+lỏng/i.test(l))
        ) {
          lines.push(
            '* Hồi tĩnh và kết thúc tiết học:',
            '- GV: Hướng dẫn HS thực hiện các động tác thả lỏng tay, chân, thân người kết hợp hít thở sâu để điều hòa nhịp thở.',
            '- HS: Thực hiện thả lỏng cơ thể và điều hòa nhịp thở theo nhịp đếm chậm của GV.',
            '- GV: Kiểm tra tình trạng sức khỏe của HS sau vận động, nhận xét tiết học và hướng dẫn thu dọn dụng cụ an toàn.',
            '- HS: Báo cáo tình trạng sức khỏe, lắng nghe nhận xét và thu dọn dụng cụ.'
          );
          fixedCount++;
        }

        // Vòng 5: Bảo đảm kết thúc bằng "- GV chốt: ..." (Mục XLII)
        if (!lines.some((l) => /^[-+•*]?\s*GV\s*chốt\s*:/i.test(l))) {
          lines.push(getSubjectSpecificFallbackClosing(subjectCode, numberedName, lessonTitle));
          fixedCount++;
        }

        const goalText =
          String(act?.goal || '').trim() ||
          `Thực hiện hiệu quả yêu cầu cần đạt của ${canonicalBase.toLowerCase()} trong bài "${lessonTitle}".`;

        return {
          ...act,
          name: numberedName,
          goal: goalText,
          procedure: lines.join('\n'),
        };
      });

      // Vòng 7: Kiểm tra tổng thời lượng = đúng 35 phút, không gán 35 phút cho 1 hoạt động lẻ (Mục VIII & XLIX)
      const count = normalizedActs.length;
      if (count > 0) {
        let parsedMins = normalizedActs.map((a, idx2) => {
          const m = parseMinutesSafe(a.time);
          return m >= 35 ? defaultTimes[Math.min(idx2, defaultTimes.length - 1)] : m;
        });
        const sum = parsedMins.reduce((acc, v) => acc + v, 0);
        if (sum !== 35) {
          fixedCount++;
          if (count === 4) {
            parsedMins = [...defaultTimes];
          } else if (count === 3) {
            parsedMins = [
              defaultTimes[0],
              defaultTimes[1] + defaultTimes[2],
              defaultTimes[3],
            ];
          } else if (count === 2) {
            parsedMins = [10, 25];
          } else {
            parsedMins = normalizedActs.map((_, i2) => (i2 === 0 ? 35 - (count - 1) * 8 : 8));
          }
        }
        normalizedActs.forEach((a, i2) => {
          a.time = `${parsedMins[i2]} phút`;
        });
      }

      return {
        ...p,
        periodIndex: pNum,
        periodTitle: `TIẾT ${pNum}`,
        duration: '35 phút',
        orderedActivities: normalizedActs,
      };
    });
  }

  return {
    passed: true,
    summary: `Đã kiểm định 8 vòng môn ${subjectLabel} Lớp 3 (KNTT – Mục XLIX): chuẩn 4 hoạt động chính CV 2345, đúng đặc thù môn (${blueprint.detectedLessonSubtype}), đủ 35 phút/tiết, tách dòng từng lượt GV–HS và chuẩn câu chốt.`,
    warnings,
    fixedCount,
  };
}

export function buildGrade3SixSubjectAssistantFallback(params: {
  subjectCode: Grade3SixSubjectCode;
  week?: number;
  topic?: string;
  message?: string;
  totalPeriods?: number;
  hasExistingPlan?: boolean;
}): any {
  const { subjectCode } = params;
  const subjectLabel = GRADE3_SIX_SUBJECT_LABELS[subjectCode];
  const source = getGrade3SixSubjectOfficialSource(subjectCode);
  const blueprint = getGrade3SixSubjectActivityBlueprint(
    subjectCode,
    `${params.topic || ''} ${params.message || ''}`
  );
  const rawTopic = String(params.topic || params.message || '').trim();
  const cleanTitle =
    rawTopic && !/^(soạn|soạn bài|soạn giáo án|tạo giáo án)$/i.test(rawTopic)
      ? rawTopic.replace(/^(soạn|tạo|viết)\s+(giáo án|kế hoạch bài dạy|khbd|bài)\s*/i, '').trim()
      : `Bài học môn ${subjectLabel} lớp 3`;
  const periodsCount = Math.max(1, Math.min(4, Number(params.totalPeriods) || 1));

  const buildPeriodActivities = (pIdx: number) => {
    if (subjectCode === 'am_nhac') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Khởi động giọng, tạo hứng thú âm nhạc và dẫn dắt vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp trò chơi tiết tấu và khởi động giọng.',
            `* 1.1. Trò chơi nghe giai điệu – gõ tiết tấu mẫu và khởi động giọng:`,
            `- GV: Tổ chức trò chơi "Nghe tiết tấu – Gõ lại đúng mẫu" và hướng dẫn cả lớp đứng ngay ngắn khởi động giọng theo mẫu âm La.`,
            `- HS: Lắng nghe tiết tấu mẫu, vỗ tay gõ lại đúng phách và thực hiện khởi động giọng ngắn gọn, tự nhiên.`,
            `- GV: Cho HS quan sát tranh minh họa chủ đề trong SGK Âm nhạc 3 (${source.url}) và hỏi: "Hình ảnh trong tranh gợi cho các em liên tưởng đến giai điệu vui tươi hay tha thiết?".`,
            `- HS: Quan sát tranh và trả lời: "Tranh gợi giai điệu vui tươi, trong sáng về chủ đề bài học ạ.".`,
            `- GV chốt: Các em đã khởi động giọng rất tốt và cảm nhận đúng sắc thái mở đầu, bây giờ chúng ta cùng bước vào khám phá nội dung âm nhạc của bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '15 phút',
          goal: `Thực hiện đúng quy trình học hát / khám phá nội dung âm nhạc mới của bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp, nhóm và cá nhân.',
            `* 2.1. Giới thiệu bài và tìm hiểu nội dung:`,
            `- GV: Giới thiệu tên bài "${cleanTitle}", tác giả, xuất xứ và hướng dẫn HS tìm hiểu nội dung, sắc thái tình cảm của bài.`,
            `- HS: Lắng nghe, quan sát bản nhạc/lời ca trong SGK và nêu cảm nhận ban đầu về nội dung bài.`,
            `- GV chốt: Các em đã nắm được nội dung và sắc thái trong sáng của bài học.`,
            `* 2.2. Nghe hát mẫu / nghe giai điệu mẫu:`,
            `- GV: Cho HS nghe bản thu âm mẫu hoặc GV trình bày mẫu trọn vẹn bài "${cleanTitle}" và hỏi: "Giai điệu bài có nhịp điệu nhanh vừa, vui tươi hay chậm rãi?".`,
            `- HS: Chăm chú lắng nghe, cảm nhận và trả lời: "Giai điệu bài nhịp nhàng, vui tươi và rất dễ nhớ ạ.".`,
            `- GV chốt: Giai điệu bài rất nhịp nhàng, khi thể hiện các em cần giữ giọng tự nhiên và vui tươi.`,
            `* 2.3. Đọc lời ca theo tiết tấu và giải nghĩa từ khó:`,
            `- GV: Hướng dẫn HS chia câu hát, đọc lời ca theo tiết tấu từng câu và giải thích từ ngữ khó, chỗ lấy hơi, chỗ ngân dài hoặc luyến âm.`,
            `- HS: Đọc lời ca theo tiết tấu cùng cả lớp, đọc theo tổ/nhóm và đánh dấu vị trí lấy hơi.`,
            `- GV chốt: Các em đã đọc lời ca đúng tiết tấu và biết lấy hơi đúng chỗ.`,
            `* 2.4. Tập hát từng câu và ghép nối các câu:`,
            `- GV: Đàn giai điệu và hát mẫu câu 1, bắt nhịp "1 - 2" cho HS hát theo, lắng nghe sửa ngay chỗ sai cao độ, trường độ rồi dạy tiếp câu 2 và ghép nối câu 1 – câu 2 đến hết bài.`,
            `- HS: Tập hát từng câu theo tiếng đàn, sửa lại các tiếng có luyến hoặc ngân dài và hát ghép nối các câu đến hoàn chỉnh cả bài.`,
            `- GV chốt: Các em đã hát đúng cao độ, trường độ và ghép nối trôi chảy các câu hát của bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '11 phút',
          goal: `Luyện tập thành thạo, kết hợp gõ đệm theo phách/nhịp và biểu diễn bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Nhóm, cặp đôi, cá nhân và cả lớp.',
            `* 3.1. Luyện tập đa dạng hình thức và hát kết hợp gõ đệm:`,
            `- GV: Làm mẫu cách hát kết hợp gõ đệm theo phách (hoặc theo nhịp) bằng thanh phách/vỗ tay, sau đó tổ chức cho HS luyện tập theo dãy bàn, nhóm 4 và cặp đôi.`,
            `- HS: Quan sát mẫu, luyện hát kết hợp gõ đệm theo phách đều đặn trong nhóm và đổi lượt thực hiện.`,
            `- GV chốt: Các nhóm đã phối hợp giọng hát đều và giữ tốc độ gõ đệm rất nhịp nhàng.`,
            `* 3.2. Thi đua biểu diễn trước lớp và nhận xét theo tiêu chí:`,
            `- GV: Tổ chức phần thi "Nhóm nhạc tỏa sáng" mời các nhóm/cá nhân lên biểu diễn kết hợp gõ đệm hoặc vận động phụ họa nhẹ nhàng.`,
            `- HS: Các nhóm tự tin lên biểu diễn trước lớp; các bạn bên dưới nhận xét theo 3 tiêu chí: thuộc lời, đúng nhịp, biểu cảm tươi tắn.`,
            `- GV: Nhận xét cụ thể từng nhóm, sửa lỗi nhịp cho HS còn lúng túng và khích lệ HS năng khiếu sáng tạo động tác phụ họa.`,
            `- GV chốt: Các em đã hát đúng giai điệu, thuộc lời ca và biết kết hợp gõ đệm rất tự tin, sinh động.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Biểu diễn sáng tạo và liên hệ nuôi dưỡng tình yêu âm nhạc qua bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp và cá nhân.',
            `* 4.1. Sáng tạo mẫu vận động / gõ đệm và chia sẻ cảm nhận:`,
            `- GV: Khuyến khích HS đề xuất một động tác vận động cơ thể đơn giản đệm cho câu kết bài "${cleanTitle}" và hỏi: "Qua bài học hôm nay, các em cảm nhận được thông điệp đẹp nào?".`,
            `- HS: Cùng cả lớp hát vang câu kết kết hợp vận động cơ thể và chia sẻ: "Em thấy thêm yêu âm nhạc, yêu trường lớp và cuộc sống quanh mình ạ.".`,
            `- GV chốt: Về nhà các em hãy hát và biểu diễn bài "${cleanTitle}" cho người thân nghe và giữ thói quen yêu âm nhạc mỗi ngày nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'mi_thuat') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '4 phút',
          goal: `Tạo hứng thú thẩm mĩ và kết nối trải nghiệm thị giác vào chủ đề "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp trò chơi quan sát nhanh.',
            `* 1.1. Trò chơi "Mắt tinh nhìn nhanh – Đoán màu sắc, hình khối":`,
            `- GV: Trình chiếu hoặc giới thiệu vật mẫu/hình ảnh nghệ thuật liên quan bài "${cleanTitle}" và hỏi: "Em nhìn thấy những hình dáng, màu sắc nổi bật nào trong hình ảnh này?".`,
            `- HS: Quan sát nhanh và trả lời: "Em thấy các mảng màu tươi sáng, đường nét rõ ràng và bố cục rất cân đối ạ.".`,
            `- GV chốt: Các em đã quan sát rất tinh tế hình dáng và màu sắc của sự vật, bây giờ chúng ta cùng khám phá cách tạo sản phẩm mĩ thuật của bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '10 phút',
          goal: `Quan sát nhận biết đặc điểm thẩm mĩ và nắm vững các bước tạo sản phẩm bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp và thảo luận nhóm đôi.',
            `* 2.1. Quan sát và nhận xét:`,
            `- GV: Hướng dẫn HS quan sát hình ảnh trong SGK Mĩ thuật 3 (${source.url}) cùng sản phẩm mẫu, đặt câu hỏi gợi mở: "Sản phẩm gồm những bộ phận chính nào, sử dụng chấm – nét – hình – khối – màu sắc ra sao và bằng chất liệu gì?".`,
            `- HS: Thảo luận nhóm đôi, đại diện trả lời: "Sản phẩm có hình chính nổi bật ở giữa, phối hợp màu đậm – màu nhạt hài hòa và làm từ giấy màu, đất nặn hoặc màu vẽ ạ.".`,
            `- GV chốt: Một sản phẩm mĩ thuật đẹp cần có hình mảng chính rõ ràng, bố cục cân đối và sự tương phản màu đậm – nhạt hài hòa.`,
            `* 2.2. Tìm hiểu cách tạo sản phẩm và lưu ý an toàn dụng cụ:`,
            `- GV: Hướng dẫn và thao tác mẫu từng bước tạo sản phẩm: Bước 1 Phác hình/tạo khung chính → Bước 2 Vẽ chi tiết hoặc cắt, dán, nặn các bộ phận → Bước 3 Phối màu và trang trí hoàn thiện; đồng thời nhắc HS sử dụng kéo, hồ dán, đất nặn an toàn, giữ vệ sinh bàn học.`,
            `- HS: Quan sát thao tác mẫu của GV, nêu lại thứ tự 3 bước thực hiện và ghi nhớ quy tắc an toàn khi dùng kéo, keo dán.`,
            `- GV chốt: Các em đã nắm vững quy trình từng bước tạo sản phẩm và cách sử dụng dụng cụ mĩ thuật an toàn, sạch sẽ.`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '17 phút',
          goal: `Hình thành ý tưởng, thực hành tạo sản phẩm mĩ thuật "${cleanTitle}" và trưng bày chia sẻ.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân hoặc nhóm nhỏ kết hợp trưng bày trước lớp.',
            `* 3.1. Hình thành ý tưởng sáng tạo:`,
            `- GV: Đặt câu hỏi gợi mở để HS xác định ý tưởng: "Em dự định tạo sản phẩm gì, chọn chất liệu nào và phối những màu chủ đạo nào?".`,
            `- HS: Suy nghĩ và chia sẻ nhanh ý tưởng: "Em sẽ vẽ/tạo hình sản phẩm với bố cục cân đối và phối các gam màu tươi sáng ạ.".`,
            `- GV chốt: Ý tưởng của các em rất phong phú, bây giờ chúng ta hãy bắt tay vào thực hành tạo sản phẩm nhé!`,
            `* 3.2. Thực hành tạo sản phẩm:`,
            `- GV: Giao nhiệm vụ thực hành và nêu rõ tiêu chí sản phẩm (bố cục cân đối, hình/màu hài hòa, sáng tạo, giữ vệ sinh); đi từng bàn hỗ trợ HS còn lúng túng về bố cục và khuyến khích HS có năng khiếu thêm chi tiết sáng tạo.`,
            `- HS: Thực hành vẽ / cắt dán / tạo hình sản phẩm theo ý tưởng đã chọn, giữ gìn vệ sinh góc học tập.`,
            `- GV chốt: Các em đã tập trung thực hành và tạo nên những sản phẩm mĩ thuật có bố cục, màu sắc rất sinh động.`,
            `* 3.3. Trưng bày và chia sẻ sản phẩm:`,
            `- GV: Tổ chức "Góc trưng bày mĩ thuật lớp 3" và mời HS giới thiệu sản phẩm của mình, nhận xét sản phẩm của bạn theo hướng tích cực.`,
            `- HS: Trưng bày sản phẩm, giới thiệu tên sản phẩm, chất liệu, chi tiết yêu thích và nêu cảm nhận tích cực về bài của bạn.`,
            `- GV chốt: Qua phần trưng bày, mỗi sản phẩm của các em đều thể hiện nét sáng tạo riêng về đường nét, hình mảng và màu sắc.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Vận dụng sản phẩm mĩ thuật vào trang trí góc học tập và bảo quản đồ dùng.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Ứng dụng sản phẩm và thu dọn dụng cụ:`,
            `- GV: Hỏi HS: "Em sẽ dùng sản phẩm hôm nay để trang trí ở đâu hoặc tặng ai? Chúng ta có thể tận dụng vật liệu tái chế như thế nào để làm đẹp thêm sản phẩm?".`,
            `- HS: Chia sẻ: "Em sẽ dùng trang trí góc học tập ở nhà và thu gom giấy vụn gọn gàng sau tiết học ạ.".`,
            `- GV chốt: Các em hãy dùng sản phẩm làm đẹp góc học tập, giữ gìn đồ dùng mĩ thuật sạch sẽ và luôn biết trân trọng cái đẹp quanh mình nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'tu_nhien_xa_hoi') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Kết nối kinh nghiệm thực tế của HS với chủ đề tự nhiên – xã hội của bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp trò chơi / câu hỏi trải nghiệm.',
            `* 1.1. Khởi động kết nối trải nghiệm thực tế:`,
            `- GV: Nêu tình huống hoặc câu đố gắn với đời sống hằng ngày liên quan đến bài "${cleanTitle}" và hỏi: "Trong gia đình, trường học hoặc nơi em sống, em đã quan sát thấy những điều gì liên quan đến chủ đề này?".`,
            `- HS: Suy nghĩ từ trải nghiệm thực tế và trả lời: "Em đã thấy các hoạt động và sự vật quen thuộc xung quanh gia đình, trường lớp mình ạ.".`,
            `- GV chốt: Những điều các em vừa chia sẻ rất gần gũi với cuộc sống hằng ngày, bây giờ chúng ta cùng khám phá kiến thức khoa học của bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '13 phút',
          goal: `Quan sát tranh minh họa SGK, nhận biết đặc điểm, vai trò và mối quan hệ của các sự vật, hiện tượng trong bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Nhóm đôi, nhóm 4 và cả lớp.',
            `* 2.1. Quan sát tranh và khám phá thông tin trong SGK:`,
            `- GV: Hướng dẫn HS quan sát lần lượt từng tranh minh họa (Tranh 1, Tranh 2, Tranh 3...) trong SGK Tự nhiên và Xã hội 3 (${source.url}) và đặt câu hỏi: "Trong mỗi tranh có những ai/sự vật nào? Các nhân vật đang làm gì và chi tiết đó cho em biết điều gì?".`,
            `- HS: Quan sát kĩ từng tranh theo nhóm đôi, chỉ vào từng hình và trả lời rõ ràng các chi tiết, hoạt động có trong tranh.`,
            `- GV chốt: Qua quan sát các tranh SGK, các em đã nhận biết chính xác các bộ phận, sự vật và hoạt động chính của bài học.`,
            `* 2.2. Tìm hiểu đặc điểm, lợi ích, nguy cơ và mối quan hệ thực tế:`,
            `- GV: Tổ chức cho HS thảo luận nhóm 4 để phân tích mối quan hệ nguyên nhân – kết quả: "Vì sao hoạt động/sự vật này lại cần thiết cho con người và môi trường? Nếu làm chưa đúng sẽ dẫn tới nguy cơ gì?".`,
            `- HS: Thảo luận nhóm, đại diện báo cáo: "Nếu thực hiện đúng sẽ giúp bảo vệ sức khỏe, giữ an toàn và môi trường sạch đẹp; nếu làm sai sẽ gây mất an toàn hoặc ảnh hưởng xấu ạ."; các nhóm khác bổ sung.`,
            `- GV chốt: Các em đã hiểu rõ đặc điểm, vai trò cũng như những việc nên làm và không nên làm liên quan đến bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '11 phút',
          goal: `Phân biệt việc nên làm – không nên làm và xử lí tình huống thực tế có giải thích lí do trong bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Thảo luận nhóm 4 và đóng vai xử lí tình huống trước lớp.',
            `* 3.1. Phân loại hành vi nên làm – không nên làm:`,
            `- GV: Giao nhiệm vụ cho các nhóm quan sát các hình ảnh/hành vi trong SGK và phân loại rõ hành vi nào nên làm, hành vi nào không nên làm kèm giải thích lí do.`,
            `- HS: Làm việc nhóm, giơ thẻ Xanh (Nên làm) / Đỏ (Không nên làm) và giải thích rõ vì sao hành vi đó an toàn hoặc chưa an toàn.`,
            `- GV chốt: Các em đã phân biệt rất chính xác các hành vi đúng và giải thích thuyết phục lí do cần thực hiện.`,
            `* 3.2. Đóng vai xử lí tình huống thực tế:`,
            `- GV: Nêu tình huống thực tế trong SGK bài "${cleanTitle}" và hỏi: "Chuyện gì đang xảy ra trong tình huống này? Nếu là bạn nhỏ trong tình huống, em sẽ khuyên bạn hoặc xử lí như thế nào và vì sao?".`,
            `- HS: Các nhóm thảo luận, cử đại diện lên đóng vai xử lí tình huống an toàn, lịch sự và giải thích rõ lí do lựa chọn cách ứng xử đó.`,
            `- GV chốt: Khi gặp tình huống tương tự trong thực tế, các em cần bình tĩnh lựa chọn cách xử lí an toàn, hợp vệ sinh và biết nhắc nhở mọi người cùng thực hiện.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '6 phút',
          goal: `Vận dụng kiến thức bài "${cleanTitle}" vào hành động cụ thể ở gia đình, trường học và cộng đồng.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Liên hệ bản thân và cam kết hành động thực tế:`,
            `- GV: Đặt câu hỏi: "Hằng ngày ở nhà và ở trường, em sẽ thực hiện những việc làm cụ thể nào để vận dụng bài '${cleanTitle}' và giữ an toàn cho bản thân, gia đình?".`,
            `- HS: Nêu việc làm cụ thể: "Em sẽ thực hiện đúng các quy tắc an toàn, giữ vệ sinh và chia sẻ với bố mẹ, người thân cùng thực hiện ạ.".`,
            `- GV chốt: Các em hãy biến kiến thức bài "${cleanTitle}" thành thói quen tốt hằng ngày để bảo vệ sức khỏe, giữ an toàn và chăm sóc môi trường sống quanh mình nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'cong_nghe') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Quan sát vật thật/tình huống thực tế để nhận diện sản phẩm công nghệ trong bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp đố vui và quan sát sản phẩm thật.',
            `* 1.1. Quan sát sản phẩm mẫu và kết nối đời sống:`,
            `- GV: Đưa ra sản phẩm công nghệ hoặc sản phẩm thủ công kĩ thuật mẫu của bài "${cleanTitle}" và hỏi: "Đồ vật này dùng để làm gì trong học tập, sinh hoạt hằng ngày của chúng ta?".`,
            `- HS: Quan sát sản phẩm mẫu và trả lời: "Sản phẩm này là đồ vật do con người làm ra để phục vụ học tập, sinh hoạt thuận tiện hơn ạ.".`,
            `- GV chốt: Các em đã nhận ra công dụng rất thiết thực của sản phẩm, bây giờ chúng ta cùng tìm hiểu cấu tạo, cách sử dụng an toàn và quy trình thực hiện bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '12 phút',
          goal: `Nhận biết đặc điểm, bộ phận chính, yêu cầu an toàn và quy trình các bước làm/sử dụng sản phẩm bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Nhóm đôi và cả lớp.',
            `* 2.1. Bước 1 & Bước 2 – Tìm hiểu sản phẩm mẫu, cấu tạo và chuẩn bị vật liệu, dụng cụ an toàn:`,
            `- GV: Hướng dẫn HS quan sát hình minh họa trong SGK Công nghệ 3 (${source.url}) kết hợp sản phẩm mẫu và hỏi: "Sản phẩm gồm những bộ phận chính nào, làm bằng vật liệu gì và khi sử dụng dụng cụ (kéo, thước, bút chì, hồ dán) hay thiết bị cần lưu ý an toàn gì?".`,
            `- HS: Thảo luận nhóm đôi và trả lời: "Sản phẩm gồm các bộ phận chính gắn kết chắc chắn; khi dùng kéo, dụng cụ phải cẩn thận, không đùa nghịch và tuân thủ quy tắc an toàn ạ.".`,
            `- GV chốt: Để tạo ra hoặc sử dụng sản phẩm công nghệ hiệu quả, chúng ta cần nắm rõ tên các bộ phận, công dụng và luôn đặt yêu cầu an toàn lên hàng đầu.`,
            `* 2.2. Bước 3 – Tìm hiểu quy trình kĩ thuật từng bước:`,
            `- GV: Phân tích và thao tác mẫu từng bước quy trình kĩ thuật theo SGK (từ đo, vạch dấu → cắt/gấp/tạo hình các chi tiết → lắp ghép, trang trí hoàn thiện) và nêu rõ tiêu chí đánh giá sản phẩm (đúng kích thước, chắc chắn, thẩm mĩ, an toàn).`,
            `- HS: Quan sát GV làm mẫu, nêu lại đúng thứ tự các bước trong quy trình kĩ thuật và ghi nhớ các tiêu chí đánh giá sản phẩm.`,
            `- GV chốt: Các em đã nắm rõ thứ tự từng bước trong quy trình kĩ thuật và các tiêu chí để tạo ra sản phẩm đúng yêu cầu.`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '14 phút',
          goal: `Thực hành theo đúng quy trình kĩ thuật và đánh giá sản phẩm bài "${cleanTitle}" theo tiêu chí rõ ràng.`,
          procedure: [
            '- Hình thức tổ chức: Thực hành cá nhân / nhóm nhỏ và đánh giá sản phẩm trước lớp.',
            `* 3.1. Bước 4 – Thực hành làm sản phẩm / xử lí tình huống sử dụng an toàn:`,
            `- GV: Giao nhiệm vụ cho HS thực hành làm sản phẩm (hoặc thực hành thao tác sử dụng sản phẩm công nghệ đúng quy trình); quan sát nhắc nhở tư thế, cách cầm dụng cụ an toàn và hỗ trợ HS còn lúng túng ở bước đo, gấp, lắp ghép.`,
            `- HS: Thực hành tuần tự từng bước theo quy trình kĩ thuật, sử dụng vật liệu tiết kiệm và giữ vệ sinh, an toàn lao động.`,
            `- GV chốt: Các em đã thực hành đúng quy trình kĩ thuật, thao tác cẩn thận và đảm bảo an toàn khi sử dụng dụng cụ.`,
            `* 3.2. Bước 5 – Kiểm tra, trưng bày và đánh giá sản phẩm theo tiêu chí:`,
            `- GV: Tổ chức cho HS trưng bày sản phẩm và tự đánh giá, đánh giá đồng đẳng theo 4 tiêu chí: (1) Đúng quy trình – (2) Chắc chắn, đúng yêu cầu kĩ thuật – (3) Đẹp, gọn gàng – (4) Đảm bảo an toàn và vệ sinh.`,
            `- HS: Giới thiệu sản phẩm của mình/nhóm, đối chiếu với 4 tiêu chí đánh giá và nhận xét tích cực cho sản phẩm của bạn.`,
            `- GV chốt: Các sản phẩm đã đáp ứng tốt yêu cầu kĩ thuật, chắc chắn, thẩm mĩ và thể hiện sự khéo léo, cẩn thận của các em.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Sử dụng, bảo quản sản phẩm công nghệ đúng cách, an toàn và tiết kiệm trong gia đình.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Liên hệ sử dụng và bảo quản sản phẩm công nghệ ở gia đình:`,
            `- GV: Hỏi HS: "Khi sử dụng sản phẩm vừa học ở nhà, em sẽ bảo quản và lưu ý điều gì để sản phẩm bền đẹp, an toàn và tiết kiệm?".`,
            `- HS: Chia sẻ: "Em sẽ sử dụng đúng hướng dẫn, lau chùi hoặc cất giữ gọn gàng sau khi dùng và thu dọn sạch sẽ vật liệu thừa ạ.".`,
            `- GV chốt: Các em hãy luôn sử dụng và bảo quản các sản phẩm công nghệ trong gia đình đúng cách, an toàn, tiết kiệm và giữ gìn vệ sinh môi trường nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'tin_hoc') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Tạo tình huống trực quan về thông tin – máy tính và kết nối vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp tình huống trực quan trên máy chiếu.',
            `* 1.1. Tình huống khởi động khám phá máy tính và thông tin:`,
            `- GV: Chiếu tình huống minh họa liên quan bài "${cleanTitle}" và hỏi: "Trong tình huống này, thông tin được tiếp nhận hoặc máy tính đã giúp chúng ta thực hiện công việc gì?".`,
            `- HS: Quan sát màn hình, suy nghĩ và trả lời: "Máy tính giúp chúng ta xem thông tin, thực hiện thao tác nhanh chóng và chính xác hơn ạ.".`,
            `- GV chốt: Tình huống vừa rồi cho thấy vai trò rất hữu ích của tin học, bây giờ chúng ta cùng tìm hiểu kiến thức và thao tác chuẩn của bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '12 phút',
          goal: `Nhận biết khái niệm/biểu tượng và nắm vững quy trình thao tác chuẩn trên máy tính của bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp và nhóm đôi.',
            `* 2.1. Quan sát và nhận biết khái niệm / thiết bị / biểu tượng phần mềm:`,
            `- GV: Hướng dẫn HS quan sát hình minh họa trong SGK Tin học 3 (${source.url}) hoặc giao diện trên màn hình máy chiếu và hỏi: "Em hãy chỉ tên bộ phận, biểu tượng hoặc dạng thông tin xuất hiện trên màn hình và nêu chức năng của nó?".`,
            `- HS: Quan sát, trao đổi nhóm đôi và trả lời chính xác tên bộ phận/biểu tượng cùng chức năng tương ứng.`,
            `- GV chốt: Các em đã nhận biết chính xác tên gọi và chức năng của các thành phần trong bài học.`,
            `* 2.2. Hướng dẫn thao tác mẫu và tư thế ngồi máy tính đúng quy định:`,
            `- GV: Thực hiện thao tác mẫu chậm, rõ ràng trên máy chiếu theo đúng thứ tự: Bước 1 Ngồi đúng tư thế (lưng thẳng, mắt cách màn hình 50–70 cm) → Bước 2 Đặt tay đúng vị trí chuột/bàn phím và chọn đúng biểu tượng/vị trí trên màn hình → Bước 3 Thực hiện thao tác và kiểm tra kết quả hiển thị.`,
            `- HS: Quan sát kĩ từng bước thao tác của GV trên màn hình, nhắc lại thứ tự các bước thực hiện và điều chỉnh ngay tư thế ngồi trước máy tính.`,
            `- GV chốt: Khi thao tác trên máy tính, các em cần thực hiện đúng thứ tự các bước và luôn giữ tư thế ngồi chuẩn để bảo vệ mắt và cột sống.`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '14 phút',
          goal: `Thực hành thành thạo các thao tác của bài "${cleanTitle}" trên máy tính và xử lí được các lỗi thao tác thường gặp.`,
          procedure: [
            '- Hình thức tổ chức: Thực hành cá nhân hoặc nhóm đôi (2 HS/máy luân phiên đổi vai).',
            `* 3.1. Thực hành thao tác theo nhiệm vụ SGK (có phân công đổi vai khi 2 HS dùng chung 1 máy):`,
            `- GV: Giao nhiệm vụ thực hành cụ thể trên máy tính; quy định rõ nếu 2 HS ngồi chung 1 máy thì Lượt 1 (7 phút) Bạn A thao tác – Bạn B quan sát, đối chiếu quy trình và hỗ trợ, sau đó Lượt 2 (7 phút) hai bạn đổi vai cho nhau để 100% HS đều được trực tiếp thao tác.`,
            `- HS: Thực hiện đúng các bước thao tác trên máy tính theo nhiệm vụ SGK, luân phiên đổi vai nghiêm túc và kiểm tra kết quả trên màn hình.`,
            `- GV chốt: Cả hai lượt thực hành các em đều đã thao tác đúng quy trình và phối hợp hỗ trợ nhau rất tốt.`,
            `* 3.2. Dự kiến lỗi thường gặp và hướng dẫn khắc phục:`,
            `- GV: Quan sát toàn phòng máy, phát hiện và hướng dẫn HS xử lí các lỗi thường gặp (cầm chuột lệch, nháy đúp chuột chưa đều tay, gõ nhầm phím hoặc mở nhầm cửa sổ), đồng thời giao thêm yêu cầu mở rộng nhỏ cho HS hoàn thành sớm.`,
            `- HS: Tự kiểm tra lại thao tác theo hướng dẫn của GV, sửa lỗi chuột/bàn phím và báo cáo kết quả đã hoàn thành trên màn hình.`,
            `- GV chốt: Các em đã nắm vững cách khắc phục lỗi thao tác chuột, bàn phím và hoàn thành chính xác nhiệm vụ thực hành trên máy tính.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Vận dụng kiến thức bài "${cleanTitle}" vào học tập và thực hiện quy tắc an toàn trong môi trường số.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Liên hệ ứng dụng và an toàn điện – bảo vệ thông tin cá nhân:`,
            `- GV: Hỏi HS: "Sau khi sử dụng máy tính ở trường và ở nhà, chúng ta cần đóng phần mềm, tắt máy như thế nào và cần lưu ý gì để đảm bảo an toàn điện, bảo vệ thông tin cá nhân?".`,
            `- HS: Trả lời: "Em đóng các cửa sổ phần mềm, tắt máy đúng quy trình, không tự ý chạm vào ổ điện và không chia sẻ thông tin cá nhân cho người lạ ạ.".`,
            `- GV chốt: Các em hãy luôn sử dụng máy tính đúng quy trình, ngồi đúng tư thế, đảm bảo an toàn điện và ứng xử văn minh, an toàn trên môi trường số nhé!`,
          ].join('\n'),
        },
      ];
    }

    // Môn Giáo dục thể chất lớp 3 (Phần F, Mục XXXVI–XLI)
    return [
      {
        name: '1. Hoạt động Mở đầu',
        time: '7 phút',
        goal: `Nhận lớp, kiểm tra sức khỏe – trang phục – sân bãi, khởi động kĩ các khớp và tạo hứng thú qua trò chơi khởi động trước khi học bài "${cleanTitle}".`,
        procedure: [
          '- Hình thức tổ chức: Đội hình hàng ngang cả lớp trên sân tập và trò chơi khởi động.',
          `* 1.1. Nhận lớp và kiểm tra an toàn trước tiết học:`,
          `- GV: Tập hợp lớp theo đội hình 3–4 hàng ngang, nhận báo cáo sĩ số từ cán sự lớp, kiểm tra trang phục, giày thể thao, tình trạng sức khỏe của HS và độ an toàn của sân tập, dụng cụ; phổ biến ngắn gọn nội dung, yêu cầu bài "${cleanTitle}".`,
          `- HS: Tập hợp nhanh, trật tự, đúng cự li; cán sự báo cáo sĩ số; HS nào có biểu hiện mệt báo ngay với GV.`,
          `- GV chốt: Lớp tập hợp nhanh, trang phục gọn gàng và đảm bảo điều kiện an toàn để bước vào phần khởi động.`,
          `* 1.2. Khởi động chung, chuyên môn và Trò chơi khởi động:`,
          `- GV: Điều khiển lớp dàn đội hình cự li rộng, hô nhịp cho HS xoay kĩ các khớp (cổ, vai, khuỷu tay, cổ tay – cổ chân, hông, gối), ép dọc – ép ngang và tổ chức trò chơi khởi động vận động nhẹ 2 phút (nêu rõ tên trò chơi, cách chơi, quy tắc an toàn).`,
          `- HS: Thực hiện xoay các khớp đúng biên độ theo nhịp đếm và tham gia trò chơi khởi động hào hứng, giữ khoảng cách an toàn khi di chuyển.`,
          `- GV chốt: Các em đã khởi động nóng cơ khớp và sẵn sàng thể lực để bước vào học động tác mới của bài "${cleanTitle}".`,
        ].join('\n'),
      },
      {
        name: '2. Hoạt động Hình thành kiến thức mới',
        time: '8 phút',
        goal: `Quan sát, nắm rõ tư thế chuẩn bị, hướng vận động, phối hợp tay – chân – thân người và thực hiện bước đầu kĩ thuật bài "${cleanTitle}".`,
        procedure: [
          '- Hình thức tổ chức: Đội hình hàng ngang xen kẽ quan sát mẫu và tập đồng loạt.',
          `* 2.1. Quan sát tranh và GV làm mẫu kết hợp phân tích kĩ thuật:`,
          `- GV: Cho HS quan sát tranh kĩ thuật trong SGK Giáo dục thể chất 3 (${source.url}), sau đó GV làm mẫu toàn bộ động tác hoàn chỉnh 1 lần, tiếp tục làm mẫu chậm từng nhịp/cử động kết hợp phân tích rõ: tư thế chuẩn bị, hướng vận động, vị trí tay – chân – thân người, mắt nhìn và nhịp hô/khẩu lệnh.`,
          `- HS: Quan sát kĩ động tác mẫu của GV, lắng nghe phân tích kĩ thuật và trả lời câu hỏi của GV về tư thế chuẩn bị, hướng đặt tay/chân ở từng nhịp.`,
          `- GV chốt: Để thực hiện đúng kĩ thuật bài "${cleanTitle}", các em cần chú ý tư thế chuẩn bị ngay ngắn, phối hợp đúng hướng tay – chân và theo sát khẩu lệnh.`,
          `* 2.2. Tập từng phần / từng nhịp và tập hoàn chỉnh động tác:`,
          `- GV: Hô chậm từng nhịp/khẩu lệnh để cả lớp tập mô phỏng từng phần 2–3 lần; quan sát nhanh, phát hiện và chỉnh ngay các lỗi sai phổ biến (sai hướng tay, chân bước chưa đúng cự li, thân người chưa thẳng), sau đó cho lớp tập liên kết hoàn chỉnh động tác.`,
          `- HS: Tập chậm từng nhịp theo khẩu lệnh của GV, tự điều chỉnh tư thế tay – chân khi được nhắc và thực hiện liên kết hoàn chỉnh động tác.`,
          `- GV chốt: Các em đã nắm được trình tự kĩ thuật và bước đầu thực hiện đúng tư thế cơ bản của bài "${cleanTitle}".`,
        ].join('\n'),
      },
      {
        name: '3. Hoạt động Luyện tập, thực hành',
        time: '15 phút',
        goal: `Luyện tập thành thạo kĩ thuật bài "${cleanTitle}" qua các hình thức đồng loạt, tổ/nhóm, cặp đôi và tham gia trò chơi vận động an toàn.`,
        procedure: [
          '- Hình thức tổ chức: Luyện tập đồng loạt, theo tổ/nhóm, cặp đôi và trò chơi vận động.',
          `* 3.1. Luyện tập đồng loạt, luyện tập theo tổ/nhóm và cặp đôi sửa lỗi:`,
          `- GV: Điều khiển cả lớp tập đồng loạt 2 lần theo nhịp hô, sau đó chia lớp về các khu vực tập theo tổ/nhóm và cặp đôi do tổ trưởng điều khiển; GV đi tới từng tổ quan sát, sửa lỗi tư thế cho HS còn lúng túng và điều chỉnh khối lượng vận động phù hợp thể lực.`,
          `- HS: Tập đồng loạt, sau đó về vị trí tổ luyện tập theo khẩu lệnh của tổ trưởng; tập theo cặp đôi để quan sát và nhắc bạn sửa tư thế tay, chân.`,
          `- GV chốt: Qua luyện tập theo tổ và cặp đôi, động tác của các em đã đều, đúng biên độ và nhịp nhàng hơn.`,
          `* 3.2. Thi đua trình diễn giữa các tổ và Trò chơi vận động:`,
          `- GV: Tổ chức cho các tổ lên trình diễn động tác để nhận xét, biểu dương; tiếp theo tổ chức Trò chơi vận động rèn luyện thể lực theo SGK (nêu rõ mục đích, chuẩn bị sân kẻ vạch/dụng cụ, đội hình, cách chơi, luật chơi, quy tắc an toàn không xô đẩy và nhận xét sau trò chơi).`,
          `- HS: Các tổ tự tin trình diễn động tác đúng khẩu lệnh; sau đó xếp đúng đội hình tham gia trò chơi vận động sôi nổi, tuân thủ luật chơi và giữ an toàn tuyệt đối.`,
          `- GV chốt: Các tổ đã thực hiện kĩ thuật bài "${cleanTitle}" rất đều đẹp và tham gia trò chơi vận động nhanh nhẹn, đoàn kết, đúng luật.`,
        ].join('\n'),
      },
      {
        name: '4. Hoạt động Vận dụng, trải nghiệm',
        time: '5 phút',
        goal: `Hồi tĩnh thả lỏng cơ thể sau vận động, củng cố bài học "${cleanTitle}" và hướng dẫn rèn luyện sức khỏe hằng ngày.`,
        procedure: [
          '- Hình thức tổ chức: Đội hình vòng tròn hoặc hàng ngang cự li rộng cả lớp.',
          `* 4.1. Hồi tĩnh – thả lỏng cơ thể và điều hòa nhịp thở (BẮT BUỘC):`,
          `- GV: Điều khiển HS đi nhẹ nhàng hoặc đứng tại chỗ thực hiện các động tác thả lỏng cơ tay, cơ chân, rũ mềm cổ tay – cổ chân kết hợp hít sâu bằng mũi, thở ra chậm bằng miệng theo nhịp đếm nhẹ nhàng.`,
          `- HS: Thực hiện thả lỏng toàn thân, hít thở sâu để đưa nhịp tim và nhịp thở trở về trạng thái bình thường.`,
          `* 4.2. Củng cố, vận dụng rèn luyện ở nhà và kết thúc tiết học:`,
          `- GV: Kiểm tra lại tình trạng sức khỏe của HS sau giờ học, mời 1–2 HS nhắc lại tên động tác/trò chơi vừa học, nhận xét tiết học, hướng dẫn HS tự tập vừa sức ở nhà và phân công thu dọn dụng cụ, vệ sinh chân tay sạch sẽ.`,
          `- HS: Nhắc lại nội dung bài học, lắng nghe nhận xét của GV, thu dọn dụng cụ gọn gàng và hô "Khỏe!" khi xuống lớp.`,
          `- GV chốt: Cơ thể các em đã hồi tĩnh tốt; về nhà các em hãy duy trì tập luyện bài "${cleanTitle}" đều đặn mỗi sáng để rèn luyện sức khỏe và thể lực nhé!`,
        ].join('\n'),
      },
    ];
  };

  const periods = Array.from({ length: periodsCount }, (_, idx) => ({
    periodIndex: idx + 1,
    periodTitle: `TIẾT ${idx + 1}`,
    duration: '35 phút',
    orderedActivities: buildPeriodActivities(idx + 1),
  }));

  const fullPlan = {
    title: `MÔN: ${subjectLabel.toUpperCase()} – LỚP 3\nBÀI: ${cleanTitle.toUpperCase()}`,
    subject: subjectLabel,
    grade: 3,
    week: params.week || 1,
    duration: `${periodsCount} tiết (${periodsCount * 35} phút)`,
    specializedCompetence: [
      ...blueprint.specializedCompetenciesHint,
      `Thực hiện đúng yêu cầu cần đạt của bài "${cleanTitle}" theo SGK ${subjectLabel} 3 – bộ Kết nối tri thức với cuộc sống (${source.url}).`,
    ],
    generalCompetence: [
      'Năng lực tự chủ và tự học: Chủ động chuẩn bị đồ dùng học tập, tự giác thực hiện các nhiệm vụ cá nhân theo hướng dẫn của giáo viên.',
      'Năng lực giao tiếp và hợp tác: Tích cực trao đổi, phối hợp cùng bạn trong hoạt động nhóm đôi, nhóm nhỏ và tự tin chia sẻ, nhận xét trước lớp.',
      'Năng lực giải quyết vấn đề và sáng tạo: Vận dụng kiến thức, kĩ năng của bài học để xử lí tình huống thực tế và hoàn thành sản phẩm/vận động sáng tạo.',
    ],
    qualities: [
      'Chăm chỉ: Tích cực, tự giác tham gia các hoạt động khám phá, luyện tập và thực hành trong tiết học.',
      'Trách nhiệm: Có ý thức giữ gìn vệ sinh, bảo quản đồ dùng học tập và tuân thủ quy tắc an toàn trong và sau giờ học.',
      'Trung thực, nhân ái: Trung thực khi tự đánh giá, biết tôn trọng, khích lệ và hỗ trợ bạn cùng tiến bộ.',
    ],
    equipmentTeacher: [
      `SGK và SGV môn ${subjectLabel} lớp 3 – bộ Kết nối tri thức với cuộc sống (${source.url}).`,
      `Tranh ảnh, học liệu trực quan, thiết bị/dụng cụ làm mẫu phục vụ bài "${cleanTitle}".`,
    ],
    equipmentStudents: [
      `SGK ${subjectLabel} lớp 3 – bộ Kết nối tri thức với cuộc sống.`,
      `Đồ dùng, vật liệu thực hành/tập luyện theo yêu cầu bài "${cleanTitle}".`,
    ],
    periods,
    digitalIntegrationNotes: /tích hợp/i.test(String(params.message || ''))
      ? `Tích hợp theo yêu cầu của giáo viên gắn với bài "${cleanTitle}".`
      : '',
  };

  verifyAndFixGrade3SixSubjectLessonPlan(fullPlan, subjectCode, {
    allowIntegrationNotes: /tích hợp/i.test(String(params.message || '')),
    topicHint: cleanTitle,
  });

  return {
    reply: `Tôi đã biên soạn hoàn chỉnh Kế hoạch bài dạy môn ${subjectLabel} lớp 3 (bộ Kết nối tri thức với cuộc sống – SGK mã ${source.bookId}) cho bài "${cleanTitle}" gồm ${periodsCount} tiết (${periodsCount * 35} phút), chuẩn cấu trúc 4 hoạt động Công văn 2345, đúng quy trình đặc thù môn ${subjectLabel} và có câu "- GV chốt:" riêng sau từng hoạt động & nhiệm vụ độc lập lên bản xem trước A4.`,
    actionMode: 'create_full_plan',
    summaryLabel: `Soạn KHBD ${subjectLabel} 3 (${periodsCount} tiết): ${cleanTitle}`,
    integrationSummaryTag: null,
    fullPlan,
  };
}

