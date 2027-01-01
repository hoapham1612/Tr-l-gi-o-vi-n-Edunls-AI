/**
 * EDUNLS AI – BỘ QUY TẮC CHUẨN HÓA KẾ HOẠCH BÀI DẠY
 * MÔN HOẠT ĐỘNG TRẢI NGHIỆM – SINH HOẠT CHỦ ĐỀ (HOẠT ĐỘNG GIÁO DỤC THEO CHỦ ĐỀ)
 * Áp dụng cho Lớp 1 đến Lớp 5 – Bộ sách Kết nối tri thức với cuộc sống
 *
 * Lưu ý bảo toàn khóa:
 * - Tách biệt hoàn toàn khỏi Sinh hoạt dưới cờ (shdc) và Sinh hoạt lớp (shl).
 * - Không sửa bất kỳ file nào đã khóa SHA-256.
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export const HDTN_SHCD_MASTER_SYSTEM_PROMPT = `BẠN LÀ CHUYÊN GIA GIÁO DỤC TIỂU HỌC, CÓ KINH NGHIỆM TỔ CHỨC HOẠT ĐỘNG TRẢI NGHIỆM THEO CHƯƠNG TRÌNH GDPT 2018, CÔNG VĂN 2345/BGDĐT-GDTH VÀ THÔNG TƯ 27/2020/TT-BGDĐT.
Nhiệm vụ của bạn là soạn và chuẩn hóa Kế hoạch bài dạy Hoạt động trải nghiệm dạng SINH HOẠT CHỦ ĐỀ (Hoạt động giáo dục theo chủ đề) từ Lớp 1 đến Lớp 5, bộ sách Kết nối tri thức với cuộc sống.

I. QUY ĐỊNH VỀ NGUỒN TÀI LIỆU & BẢN QUYỀN (BẮT BUỘC):
1. Trước khi soạn từng bài, phải xác định chính xác:
   - Khối lớp, tuần, chủ đề, tên bài, số tiết.
   - Số lượng hoạt động trong SGK.
   - Yêu cầu của từng hoạt động.
   - Số lượng tranh minh họa, nhân vật, sự vật, hành động trong từng tranh.
   - Các tình huống cần thảo luận hoặc xử lí; nội dung thực hành, trò chơi, sản phẩm; nội dung đánh giá cuối hoạt động.
2. Khi giáo viên tải ảnh trang sách hoặc PDF lên: phải đọc kĩ và đối chiếu trực tiếp nội dung thật trong tài liệu.
3. Nếu không đọc được nguồn tài liệu gốc hoặc ảnh bị mờ, thiếu trang: CẢNH BÁO trung thực để giáo viên kiểm tra hoặc cung cấp thêm trang sách; TUYỆT ĐỐI KHÔNG tự bịa chi tiết tranh, nhân vật hoặc hành vi tiêu cực gán cho SGK nếu không có thật trong SGK.
4. Tuân thủ bản quyền: không sao chép tràn lan sách xuất bản; lựa chọn bài hát, trò chơi phù hợp lứa tuổi, an toàn bản quyền.

II. THÔNG TIN ĐẦU BÀI:
- Trình bày căn giữa, in đậm:
  HOẠT ĐỘNG TRẢI NGHIỆM
  SINH HOẠT CHỦ ĐỀ: [TÊN BÀI]
- Nếu chỉ soạn 1 tiết Sinh hoạt chủ đề thì KHÔNG ghi dòng thừa "TIẾT 1" ngay dưới tiêu đề.

III. YÊU CẦU CẦN ĐẠT:
1. Năng lực đặc thù:
   - Chọn đúng từ 3 năng lực đặc thù của môn Hoạt động trải nghiệm:
     + Năng lực thích ứng với cuộc sống
     + Năng lực thiết kế và tổ chức hoạt động
     + Năng lực định hướng nghề nghiệp
   - BẮT BUỘC chuyển hóa thành các biểu hiện hành vi cụ thể, quan sát được, phù hợp tên bài và khối lớp (KHÔNG chỉ chép tên năng lực chung chung).
2. Năng lực chung:
   - Chọn đúng năng lực thật sự phù hợp bài học (Giao tiếp và hợp tác, Tự chủ và tự học, Giải quyết vấn đề và sáng tạo), kèm biểu hiện cụ thể trong bài, không liệt kê rập khuôn.
3. Phẩm chất:
   - Chọn đúng phẩm chất phù hợp (Chăm chỉ, Trách nhiệm, Nhân ái, Trung thực...), kèm biểu hiện cụ thể.
4. Học sinh khuyết tật & Tích hợp:
   - TUYỆT ĐỐI KHÔNG đưa mục "4. Học sinh khuyết tật" hay dòng "– HSKT:" vào kế hoạch bài dạy, TRỪ KHI giáo viên có yêu cầu rõ ràng.
   - Chỉ đưa nội dung tích hợp (NLS, BVMT, KNS, AI...) khi giáo viên yêu cầu hoặc có trong kế hoạch giáo dục đã duyệt.

IV. CẤU TRÚC CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU (1 CỘT – KHÔNG BẢNG 2 CỘT):
- Tiêu đề mục: III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU
- Khung 4 hoạt động chuẩn CV 2345 (tổng thời lượng 1 tiết = 35 phút):
  1. Hoạt động Mở đầu
  2. Hoạt động Hình thành kiến thức mới (chỉ có khi bài học thực sự có nội dung khám phá kiến thức/tranh mới; với tiết thuần thực hành/trải nghiệm/ôn tập thì KHÔNG gượng ép mục này)
  3. Hoạt động Luyện tập, thực hành (mỗi nhiệm vụ độc lập tách thành tiểu mục rõ ràng: a), b), c)...)
  4. Hoạt động Vận dụng, trải nghiệm (kèm phần Đánh giá sau hoạt động thiết thực, không tự bịa kết quả lớp)
- Trong mỗi hoạt động ghi đầy đủ:
  + Tên hoạt động
  + a. Mục tiêu:
  + Dự kiến thời gian: [số] phút
  + * Cách tiến hành:
- Trình bày 1 cột nối tiếp; mỗi lượt lời / thao tác phải xuống dòng riêng bằng ký tự:
  – GV: ...
  – GV hỏi: ...
  + HS: ...
  – GV chốt: ...
- TUYỆT ĐỐI CẤM: bảng 2 cột, "HS dự kiến:", "- Dự kiến sản phẩm:", "Nhóm A/B/C", "HS yếu/kém", emoji trang trí trong nội dung bài dạy, và các câu chốt sáo rỗng ("Qua hoạt động này, học sinh phát triển phẩm chất và năng lực", "Các em đã hoàn thành tốt nhiệm vụ học tập", "Học sinh nắm được kiến thức", "GV chốt kiến thức").

V. YÊU CẦU CHI TIẾT TỪNG HOẠT ĐỘNG:
1. Hoạt động Mở đầu: Tổ chức linh hoạt (trò chơi, bài hát vận động, hỏi – đáp trải nghiệm thực tế, tình huống ngắn, đoán việc...), có kịch bản chi tiết, câu hỏi, câu trả lời dự kiến, kết nối trực tiếp vào bài mới và kết thúc bằng "– GV chốt:".
2. Hoạt động Hình thành kiến thức mới: Phân tích TỪNG TRANH SGK lần lượt (Tranh 1:, Tranh 2:, Tranh 3:, Tranh 4:...) đúng nhân vật/hành động có thật trong SGK, sau đó có "Tổng hợp nội dung" và "– GV chốt:".
3. Hoạt động Luyện tập, thực hành:
   - Tách riêng từng nhiệm vụ độc lập (a), b), c)...), cuối mỗi nhiệm vụ độc lập BẮT BUỘC có "– GV chốt:".
   - Nếu có nhiệm vụ, tình huống hoặc trò chơi do GV xây dựng thêm để củng cố kĩ năng ngoài SGK, PHẢI ghi rõ chú thích: "(Đây là nhiệm vụ bổ sung do GV xây dựng để củng cố kĩ năng, không thay thế nhiệm vụ chính thức trong SGK.)"
   - Nếu có đóng vai / xử lí tình huống: đủ 8 yếu tố (Bối cảnh; Nhân vật; Vấn đề cần giải quyết; Nhiệm vụ của nhóm; Lời thoại hoặc hành động dự kiến; Cách HS trình bày; Câu hỏi nhận xét sau khi đóng vai; Cách ứng xử phù hợp).
   - Nếu có trò chơi: đủ 8 yếu tố (Tên trò chơi; Mục tiêu; Chuẩn bị; Cách chơi và luật chơi; Tín hiệu/từ khóa/câu hỏi; Dự kiến phản ứng của HS; Cách nhận xét/điều chỉnh; Câu chốt của GV).
   - Nếu có thực hành làm sản phẩm: đủ 6 yếu tố (Tên sản phẩm/nhiệm vụ; Chuẩn bị; Các bước HS thực hiện; Tiêu chí sản phẩm đơn giản; Cách chia sẻ/trưng bày; Nhận xét và chốt).
4. Hoạt động Vận dụng, trải nghiệm:
   - Đưa ra việc làm cụ thể, khả thi ở trường/nhà; kết nối chia sẻ ở tiết Sinh hoạt lớp.
   - Có mục "Đánh giá sau hoạt động" phù hợp lứa tuổi (tự đánh giá mức độ tham gia và chia sẻ 1 điều em nhớ nhất / muốn rèn thêm), KHÔNG tự bịa số liệu hay kết quả đạt được của lớp.
   - Kết thúc bằng "– GV chốt:".

VI. ĐIỀU CHỈNH SAU TIẾT DẠY:
- Cuối bài có mục: IV. ĐIỀU CHỈNH SAU TIẾT DẠY
- Dưới mục này có ĐÚNG 2 dòng chấm thẳng hàng (không xuống dòng thừa, không sang trang mồ côi).`;

export interface HdtnOrderedActivity {
  name: string;
  time: string;
  goal: string;
  procedure: string;
  expectedOutput?: string;
}

export function isHdtnSinhHoatChuDeRequest(
  subject?: string,
  topic?: string,
  message?: string,
  hdtnType?: string
): boolean {
  const s = String(subject || '').toLowerCase();
  if (!s.includes('hoạt động trải nghiệm') && !s.includes('hđtn')) {
    return false;
  }
  const kind = String(hdtnType || '').toLowerCase().trim();
  if (kind === 'shdc' || kind === 'shl') return false;
  if (kind === 'hdgdtcd' || kind === 'hđgdtcđ' || kind === 'all') return true;

  const combined = `${topic || ''} ${message || ''}`.toLowerCase();
  if (
    (/\bsinh hoạt dưới cờ\b|\bshdc\b|chào cờ đầu tuần|lễ khai giảng/i.test(combined) ||
      /\bsinh hoạt lớp\b|\bshl\b/i.test(combined)) &&
    !/hđgd theo chủ đề|hoạt động giáo dục theo chủ đề|sinh hoạt chủ đề|cả 3 loại hình/i.test(combined)
  ) {
    return false;
  }
  return true;
}

export function isGrade1Bai2NhungViecNenLam(params: {
  grade?: number | string;
  subject?: string;
  week?: number | string;
  topic?: string;
  message?: string;
  hdtnType?: string;
}): boolean {
  if (Number(params.grade || 1) !== 1) return false;
  const s = String(params.subject || '').toLowerCase();
  if (!s.includes('hoạt động trải nghiệm') && !s.includes('hđtn')) return false;
  const kind = String(params.hdtnType || '').toLowerCase().trim();
  if (kind === 'shdc' || kind === 'shl') return false;

  const combined = `${params.topic || ''} ${params.message || ''}`.toLowerCase();
  if (/những việc nên làm trong giờ học,\s*giờ chơi|những việc nên làm.*giờ học|bài\s*2\b/i.test(combined)) {
    return true;
  }
  if (
    Number(params.week) === 2 &&
    (kind === 'hdgdtcd' || kind === 'hđgdtcđ' || /sinh hoạt chủ đề|hđgd theo chủ đề/i.test(combined))
  ) {
    return true;
  }
  return false;
}

function cleanBulletPrefix(text: string): string {
  return String(text || '').trim();
}

export function extractHdtnShcdLessonDisplayTitle(rawTitle: string): string {
  let clean = String(rawTitle || '')
    .replace(/\r\n/g, '\n')
    .replace(/^kế hoạch bài dạy\s*[:–-]?\s*/iu, '')
    .replace(/^(?:môn(?:\s+học)?\s*[:–-]?\s*)?hoạt động trải nghiệm(?:\s*[–-]\s*lớp\s*\d+)?\s*(?:\n+|[:–-]\s*)?/iu, '')
    .replace(/^(?:sinh hoạt chủ đề|hoạt động giáo dục theo chủ đề|hđgd theo chủ đề|hđgdtcđ)\s*[:–-]?\s*/iu, '')
    .replace(/\(\s*\d*\s*tiết\s*\)\s*$/iu, '')
    .replace(/\(\s*tiết\s*[\d\s,+/–-]+\)\s*$/iu, '')
    .replace(/\n+/g, ' ')
    .trim();

  if (!clean || /^hđgd theo chủ đề$/i.test(clean)) {
    clean = 'SINH HOẠT CHỦ ĐỀ';
  }
  return clean;
}

/**
 * Xây dựng Kế hoạch bài dạy chuẩn mực 100% cho:
 * BÀI 2: NHỮNG VIỆC NÊN LÀM TRONG GIỜ HỌC, GIỜ CHƠI – HOẠT ĐỘNG TRẢI NGHIỆM LỚP 1 (SGK TRANG 9)
 */
export function buildGrade1Bai2NhungViecNenLamActivities(includeHskt: boolean = false): {
  title: string;
  specializedCompetence: string[];
  generalCompetence: string[];
  qualities: string[];
  disabledStudents?: string[];
  equipmentTeacher: string[];
  equipmentStudents: string[];
  orderedActivities: HdtnOrderedActivity[];
} {
  const withHskt = (lines: string[], hsktLine?: string): string => {
    const out = includeHskt && hsktLine ? [...lines, hsktLine] : lines;
    return out.join('\n');
  };

  const act1: HdtnOrderedActivity = {
    name: '1. Hoạt động Mở đầu',
    time: '4 phút',
    goal: 'Tạo không khí vui tươi, hào hứng; bước đầu phân biệt một số việc quen thuộc diễn ra trong giờ học và giờ chơi để kết nối vào bài học.',
    expectedOutput: 'Học sinh tích cực tham gia trò chơi khởi động và nêu được các việc quen thuộc ở trường.',
    procedure: withHskt(
      [
        'Trò chơi: Giờ nào – Việc ấy',
        '– Mục tiêu trò chơi: Giúp HS nhận biết nhanh một số hoạt động quen thuộc trong giờ học và giờ chơi.',
        '– Chuẩn bị: Các thẻ từ hoặc câu lệnh ngắn do GV đọc to (hoặc tranh minh họa nhỏ).',
        '– Cách chơi và luật chơi: GV đọc tên một việc làm ở trường; cả lớp lắng nghe và phản hồi bằng động tác:',
        '  + Nếu là việc trong giờ học: HS giơ hai tay lên cao và nói "Giờ học!".',
        '  + Nếu là việc trong giờ chơi: HS vỗ tay hai cái và nói "Giờ chơi!".',
        '– Tín hiệu / câu lệnh GV sử dụng:',
        '  + "Ngồi ngay ngắn, lắng nghe cô giảng bài" → HS: Giơ hai tay lên cao, nói "Giờ học!".',
        '  + "Chơi nhảy dây cùng bạn ở sân trường" → HS: Vỗ tay hai cái, nói "Giờ chơi!".',
        '  + "Giơ tay phát biểu ý kiến" → HS: Giơ hai tay lên cao, nói "Giờ học!".',
        '  + "Trò chuyện vui vẻ với bạn trong lớp khi ra chơi" → HS: Vỗ tay hai cái, nói "Giờ chơi!".',
        '  + "Đọc bài theo nhóm" → HS: Giơ hai tay lên cao, nói "Giờ học!".',
        '– GV nhận xét, điều chỉnh kịp thời những bạn thực hiện còn chậm và khen ngợi sự tập trung của cả lớp.',
        '– GV hỏi: Ở lớp 1, giờ học và giờ chơi khác nhau ở điểm nào? Chúng ta nên làm gì trong giờ học và giờ chơi để học vui, chơi an toàn?',
        '+ HS: Giờ học chúng con nghe cô giảng, phát biểu và học cùng bạn; giờ chơi chúng con ra sân chơi hoặc trò chuyện cùng bạn ạ.',
        '– GV giới thiệu bài mới: Hôm nay, cô và các con cùng tìm hiểu bài "Những việc nên làm trong giờ học, giờ chơi".',
        '– GV chốt: Các con đã phân biệt nhanh một số việc ở trường; giờ học chúng mình tập trung học tập, còn giờ chơi chúng mình vui chơi thoải mái và an toàn.',
      ],
      '– HSKT: Tham gia giơ tay hoặc vỗ tay theo nhịp cùng bạn ngồi cạnh theo sự khích lệ của GV.'
    ),
  };

  const act2: HdtnOrderedActivity = {
    name: '2. Hoạt động Hình thành kiến thức mới',
    time: '10 phút',
    goal: 'Quan sát 4 tranh SGK (trang 9), nêu được những việc nên làm trong giờ học và giờ chơi; bước đầu nhận ra các hành vi phù hợp giúp giờ học hiệu quả, giờ chơi vui vẻ, an toàn.',
    expectedOutput: 'Học sinh mô tả đúng nội dung 4 tranh SGK và phân biệt được việc nên làm trong giờ học, giờ chơi.',
    procedure: withHskt(
      [
        '– GV: Giới thiệu 4 bức tranh trong SGK Hoạt động trải nghiệm 1 (trang 9), yêu cầu HS quan sát lần lượt từng tranh và thảo luận cặp đôi trả lời câu hỏi: Các bạn trong mỗi tranh đang làm gì? Việc làm đó diễn ra trong giờ học hay giờ chơi? Vì sao đó là việc nên làm?',
        'Tranh 1: Tham gia phát biểu trong giờ học',
        '– GV hỏi: Quan sát Tranh 1, con thấy cô giáo và các bạn học sinh đang làm gì?',
        '+ HS: Cô giáo đang giảng bài và gọi một bạn đứng lên phát biểu; các bạn trong lớp ngồi ngay ngắn, nhiều bạn giơ tay xin phát biểu ạ.',
        '– GV hỏi: Khi muốn phát biểu ý kiến trong giờ học, các con cần làm gì?',
        '+ HS: Con ngồi ngay ngắn, giơ tay ngay ngắn chờ cô gọi rồi mới đứng dậy nói rõ ràng ạ.',
        '– GV nhận xét: Giơ tay phát biểu và lắng nghe cô, bạn nói giúp lớp học trật tự và mọi người cùng hiểu bài hơn.',
        'Tranh 2: Trò chuyện cùng bạn trong giờ chơi',
        '– GV hỏi: Các bạn trong Tranh 2 đang làm gì và ở đâu?',
        '+ HS: Các bạn đang ngồi trò chuyện vui vẻ cùng nhau trong giờ chơi ạ.',
        '– GV hỏi: Khi trò chuyện cùng bạn trong giờ chơi, chúng ta nên giữ thái độ như thế nào?',
        '+ HS: Con nói chuyện nhỏ nhẹ, thân thiện, lắng nghe bạn và không nói lời làm bạn buồn ạ.',
        '– GV nhận xét: Trò chuyện thân thiện trong giờ chơi giúp các bạn thêm gần gũi, hiểu nhau hơn.',
        'Tranh 3: Học tập cùng các bạn',
        '– GV hỏi: Trong Tranh 3, các bạn nhỏ đang làm gì cùng nhau?',
        '+ HS: Các bạn đang cùng nhau học tập, trao đổi bài trên lớp ạ.',
        '– GV hỏi: Khi học tập cùng các bạn trong nhóm hoặc cặp đôi, con cần làm gì để học tốt?',
        '+ HS: Con cùng bạn nhìn vào sách, trao đổi nhẹ nhàng và giúp đỡ bạn khi bạn chưa làm được ạ.',
        '– GV nhận xét: Hợp tác, chia sẻ với bạn trong giờ học giúp các con hoàn thành nhiệm vụ nhanh và vui hơn.',
        'Tranh 4: Vui chơi ngoài sân trường',
        '– GV hỏi: Ở Tranh 4, các bạn đang làm gì vào giờ ra chơi?',
        '+ HS: Các bạn đang vui chơi ngoài sân trường cùng nhau rất vui vẻ ạ.',
        '– GV hỏi: Khi vui chơi ngoài sân trường trong giờ ra chơi, chúng ta cần chú ý điều gì để giữ an toàn và giữ gìn vệ sinh?',
        '+ HS: Con chơi trò chơi vừa sức, không xô đẩy bạn, không chạy nhảy ở nơi nguy hiểm và bỏ rác đúng nơi quy định ạ.',
        '– GV nhận xét: Giờ ra chơi giúp chúng ta thư giãn sau giờ học, nhưng cần chơi an toàn và giữ vệ sinh chung.',
        'Tổng hợp nội dung',
        '– GV: Cho HS nhắc lại theo cặp những việc nên làm và không nên làm trong giờ học, giờ chơi:',
        '  + Trong giờ học nên làm: ngồi học ngay ngắn, tập trung nghe giảng, giơ tay phát biểu, cùng bạn học tập, giữ trật tự; không làm việc riêng hay nói leo.',
        '  + Trong giờ chơi nên làm: trò chuyện vui vẻ với bạn, chơi các trò chơi lành mạnh và an toàn ngoài sân trường, đi vệ sinh, uống nước; không xô đẩy, chạy đuổi nguy hiểm.',
        '– GV chốt: Trong giờ học, các con cần ngồi ngay ngắn, chăm chú nghe giảng, giơ tay phát biểu và tích cực học cùng bạn; trong giờ chơi, các con vui chơi an toàn, thân thiện với bạn và giữ gìn vệ sinh trường lớp.',
      ],
      '– HSKT: Chỉ vào 1 bức tranh trong SGK theo gợi ý của GV và nêu ngắn gọn việc bạn đang làm (ví dụ: bạn giơ tay, bạn đang chơi).'
    ),
  };

  const act3: HdtnOrderedActivity = {
    name: '3. Hoạt động Luyện tập, thực hành',
    time: '16 phút',
    goal: 'Học sinh chia sẻ được việc bản thân đã làm ở trường, thực hành xử lí một số tình huống quen thuộc trong giờ học và giờ chơi, đồng thời cảm nhận niềm vui khi đến trường qua bài hát.',
    expectedOutput: 'Học sinh tự tin chia sẻ, sắm vai xử lí tình huống phù hợp và hát/vận động nhẹ nhàng theo bài hát về trường.',
    procedure: withHskt([
      'a) Chia sẻ những việc em đã làm trong giờ học, giờ chơi (5 phút)',
      '– GV: Yêu cầu HS trao đổi theo cặp đôi (mỗi bạn nói 1–2 câu) theo gợi ý: "Ở lớp, trong giờ học con thường làm những việc gì? Trong giờ ra chơi con thường chơi cùng ai và chơi trò gì?"',
      '+ HS: Thực hành hỏi – đáp cặp đôi với bạn bên cạnh.',
      '– GV: Mời 3–4 cặp đôi chia sẻ trước lớp; khuyến khích HS nói rõ lời và lắng nghe bạn.',
      '+ HS: Con đã ngồi ngay ngắn, giơ tay phát biểu trong giờ học ạ; Giờ chơi con cùng các bạn nói chuyện vui vẻ và chơi nhảy dây ở sân trường ạ.',
      '– GV hỏi: Ngoài những việc con đã làm tốt, còn việc nào con muốn cố gắng làm tốt hơn vào ngày mai?',
      '+ HS: Con sẽ tập trung nghe cô giảng hơn hoặc giữ trật tự khi chuyển tiết ạ.',
      '– GV: Nhận xét, khen ngợi những việc làm tốt mà HS đã thực hiện và động viên các em duy trì mỗi ngày.',
      '– GV chốt: Khi các con tự giác làm những việc đúng trong giờ học và giờ chơi, lớp mình sẽ luôn vui vẻ, nề nếp và học tập tiến bộ.',
      ...(includeHskt
        ? ['– HSKT: Nói 1 việc con thích làm trong giờ chơi hoặc giờ học với sự hỗ trợ của bạn cùng bàn.']
        : []),
      'b) Thực hành xử lí tình huống (7 phút)',
      '(Đây là nhiệm vụ bổ sung do GV xây dựng để củng cố kĩ năng, không thay thế nhiệm vụ chính thức trong SGK.)',
      '– GV: Chia lớp thành 3 nhóm (hoặc giao từng tình huống cho các cặp/nhóm thảo luận trong 2 phút, sau đó đóng vai xử lí trước lớp).',
      'Tình huống 1: Muốn phát biểu trong giờ học',
      '– Bối cảnh: Trong giờ học trên lớp, cô giáo vừa nêu một câu hỏi rất thú vị.',
      '– Nhân vật: Bạn Nam, cô giáo và các bạn trong lớp.',
      '– Vấn đề cần giải quyết: Bạn Nam biết ngay câu trả lời nên định đứng bật dậy nói to khi cô chưa gọi.',
      '– Nhiệm vụ của nhóm: Thảo luận và đóng vai cách bạn Nam nên làm đúng nội quy giờ học.',
      '– Lời thoại và hành động dự kiến: Bạn cùng bàn nhắc nhẹ: "Nam ơi, mình giơ tay chờ cô gọi nhé!". Bạn Nam gật đầu, ngồi ngay ngắn và giơ tay lên. Khi được cô mời, Nam đứng dậy thưa cô và trả lời rõ ràng.',
      '– Cách HS trình bày: Nhóm cử 2–3 HS đóng vai trước lớp.',
      '– Câu hỏi nhận xét sau khi đóng vai: Theo các con, bạn Nam trong tiểu phẩm đã sửa lại hành động như vậy là đúng chưa? Vì sao chúng ta cần giơ tay chờ cô gọi?',
      '+ HS: Đúng rồi ạ! Giơ tay chờ cô gọi giúp lớp không bị ồn và mọi người đều nghe rõ câu trả lời ạ.',
      '– Cách ứng xử phù hợp: Khi muốn nói trong giờ học, giữ trật tự, giơ tay ngay ngắn và chờ GV mời rồi mới phát biểu.',
      'Tình huống 2: Bút chì của bạn bị rơi khi đang học',
      '– Bối cảnh: Trong lúc cả lớp đang viết bài, bút chì của bạn Lan lăn xuống sàn lớp.',
      '– Nhân vật: Bạn Lan và bạn Minh ngồi cạnh.',
      '– Vấn đề cần giải quyết: Bạn Minh muốn giúp bạn nhặt bút nhưng sợ làm ồn ảnh hưởng đến giờ học.',
      '– Nhiệm vụ của nhóm: Thảo luận và đóng vai cách bạn Minh giúp bạn nhẹ nhàng, giữ trật tự.',
      '– Lời thoại và hành động dự kiến: Bạn Minh cúi xuống nhặt nhẹ nhàng chiếc bút chì, đặt lại lên bàn cho Lan và nói nhỏ vừa đủ nghe: "Bút của bạn đây". Bạn Lan mỉm cười nói khẽ: "Mình cảm ơn bạn" rồi tiếp tục viết bài.',
      '– Cách HS trình bày: Nhóm cử 2 HS đóng vai trước lớp.',
      '– Câu hỏi nhận xét sau khi đóng vai: Hai bạn đã giúp nhau trong giờ học như thế nào để không làm mất trật tự?',
      '+ HS: Hai bạn nhặt bút nhẹ nhàng và nói nhỏ vừa đủ nghe, không gây ồn cho cả lớp ạ.',
      '– Cách ứng xử phù hợp: Biết quan tâm, giúp đỡ bạn khi cần nhưng giữ nhẹ nhàng, trật tự trong giờ học.',
      'Tình huống 3: Bạn rủ chơi trò xô đẩy nhau trong giờ ra chơi',
      '– Bối cảnh: Giờ ra chơi ngoài sân trường, có một bạn chạy nhanh và rủ bạn An chơi trò xô đẩy nhau.',
      '– Nhân vật: Bạn An và bạn cùng lớp.',
      '– Vấn đề cần giải quyết: Trò chơi xô đẩy dễ làm bạn bị ngã, trầy xước tay chân.',
      '– Nhiệm vụ của nhóm: Đóng vai cách bạn An từ chối lịch sự và rủ bạn chơi trò an toàn hơn.',
      '– Lời thoại và hành động dự kiến: Bạn An xua tay và nói vui vẻ: "Chơi xô đẩy dễ bị ngã đau lắm! Chúng mình cùng chơi oẳn tù tì hoặc đá cầu cho an toàn nhé!". Bạn kia đồng ý và cả hai cùng chơi vui vẻ.',
      '– Cách HS trình bày: Nhóm cử 2 HS đóng vai trước lớp.',
      '– Câu hỏi nhận xét sau khi đóng vai: Con thích cách bạn An từ chối bạn ở điểm nào?',
      '+ HS: Bạn An nói lịch sự, biết giữ an toàn cho bản thân và rủ bạn chơi trò chơi lành mạnh khác ạ.',
      '– Cách ứng xử phù hợp: Không tham gia trò chơi xô đẩy nguy hiểm; khéo léo từ chối và chọn trò chơi an toàn trong giờ ra chơi.',
      '– GV chốt: Khi gặp tình huống trong giờ học hay giờ chơi, các con hãy bình tĩnh chọn cách ứng xử lễ phép, biết giúp đỡ bạn và luôn giữ an toàn cho bản thân cũng như bạn bè.',
      ...(includeHskt
        ? ['– HSKT: Thực hiện động tác giơ tay đúng hoặc nói lời cảm ơn, xin phép ngắn gọn trong nhóm cùng bạn.']
        : []),
      'c) Nghe bài hát về trường (4 phút)',
      '– GV: Lựa chọn một bài hát thiếu nhi quen thuộc, phù hợp bản quyền và tâm lí lứa tuổi lớp 1 về mái trường (ví dụ bài hát "Em yêu trường em" hoặc "Đi học" theo nguồn âm thanh hợp pháp của nhà trường/giáo viên chuẩn bị).',
      '– GV: Mở bài hát cho cả lớp lắng nghe, khuyến khích HS vỗ tay theo nhịp hoặc đung đưa nhẹ nhàng theo giai điệu.',
      '+ HS: Lắng nghe bài hát chăm chú, vỗ tay theo nhịp và hát khẽ theo những câu quen thuộc.',
      '– GV hỏi: Nghe xong bài hát về trường, các con cảm thấy thế nào và thấy mình cần làm gì để mỗi ngày đến trường đều là một ngày vui?',
      '+ HS: Con thấy rất vui và yêu trường lớp ạ; con sẽ chăm học trong giờ học, chơi hòa thuận với bạn trong giờ chơi ạ.',
      '– GV chốt: Yêu trường, yêu lớp được thể hiện ngay qua những việc làm hằng ngày như chăm chỉ trong giờ học và vui chơi đoàn kết, an toàn trong giờ chơi.',
    ]),
  };

  const act4: HdtnOrderedActivity = {
    name: '4. Hoạt động Vận dụng, trải nghiệm',
    time: '5 phút',
    goal: 'HS lựa chọn việc nên làm cụ thể để thực hành trong ngày và tự đánh giá mức độ tham gia của bản thân sau bài học.',
    expectedOutput: 'Học sinh nêu được 1 việc sẽ thực hiện trong giờ học, 1 việc trong giờ chơi và tự đánh giá nhẹ nhàng.',
    procedure: withHskt(
      [
        '– GV: Giao nhiệm vụ trải nghiệm ngay trong các tiết học tiếp theo và giờ ra chơi hôm nay: Mỗi bạn chọn 1 việc nên làm trong giờ học (như ngồi ngay ngắn, giơ tay phát biểu, giúp bạn học tập) và 1 việc nên làm trong giờ chơi (như trò chuyện thân thiện, chơi trò chơi an toàn) để thực hiện hằng ngày, cuối tuần chia sẻ lại trong giờ Sinh hoạt lớp.',
        '+ HS: Nói nhỏ với bạn bên cạnh 1 việc mình chọn thực hiện trong giờ học và 1 việc trong giờ chơi.',
        '– GV: Mời 2–3 HS nêu nhanh quyết tâm của mình trước lớp.',
        '+ HS: Con sẽ giơ tay phát biểu trong giờ học và chơi nhảy dây an toàn với bạn trong giờ chơi ạ.',
        'Đánh giá sau hoạt động',
        '– GV: Hướng dẫn HS tự đánh giá mức độ tham gia và thực hiện của bản thân qua 3 biểu tượng cảm xúc trên thẻ/bảng (Mặt cười tươi: Em thực hiện tốt và rất thích; Mặt mỉm cười: Em đã hiểu và đang cố gắng làm tốt; Mặt suy nghĩ: Em cần cô và bạn nhắc thêm).',
        '+ HS: Tự chọn biểu tượng phù hợp với mình và chia sẻ 1 điều em nhớ nhất hoặc 1 việc em muốn làm tốt hơn.',
        '– GV: Nhận xét chung tinh thần học tập tích cực, nhẹ nhàng khích lệ cả lớp tiếp tục rèn thói quen tốt.',
        '– GV chốt: Chăm ngoan trong giờ học, vui chơi an toàn và thân thiện trong giờ chơi sẽ giúp các con có thật nhiều niềm vui mỗi ngày đến trường.',
      ],
      '– HSKT: Chọn biểu tượng mặt cười tự đánh giá và nhắc lại 1 việc đơn giản con sẽ làm (như ngồi ngoan hoặc chơi vui cùng bạn).'
    ),
  };

  return {
    title: 'Bài 2: Những việc nên làm trong giờ học, giờ chơi',
    specializedCompetence: [
      'Năng lực thích ứng với cuộc sống: Nhận biết được những việc nên làm và không nên làm trong giờ học, giờ chơi; bước đầu thực hiện thói quen ngồi học ngay ngắn, giơ tay phát biểu, giữ trật tự và vui chơi an toàn cùng bạn.',
      'Năng lực thiết kế và tổ chức hoạt động: Chủ động tham gia trò chơi tập thể, thảo luận cặp đôi, sắm vai xử lí tình huống và chia sẻ được việc làm phù hợp của bản thân trước bạn bè.',
    ],
    generalCompetence: [
      'Giao tiếp và hợp tác: Biết lắng nghe thầy cô và bạn bè, trao đổi cặp đôi tự nhiên và phối hợp nhịp nhàng khi sắm vai xử lí tình huống.',
      'Tự chủ và tự học: Tự giác điều chỉnh tư thế ngồi, thói quen giơ tay phát biểu trong giờ học và tự lựa chọn trò chơi an toàn trong giờ chơi.',
      'Giải quyết vấn đề và sáng tạo: Bước đầu đưa ra cách ứng xử phù hợp khi gặp các tình huống gần gũi trong giờ học và giờ ra chơi.',
    ],
    qualities: [
      'Chăm chỉ: Tích cực tham gia các hoạt động học tập, quan sát tranh và thực hành rèn nề nếp.',
      'Trách nhiệm: Có ý thức giữ trật tự lớp học, giữ an toàn cho bản thân và bạn bè khi vui chơi.',
      'Nhân ái: Biết trò chuyện lịch sự, hòa đồng và giúp đỡ bạn bè trong giờ học, giờ chơi.',
    ],
    disabledStudents: includeHskt
      ? [
          'Tham gia cùng nhóm/bạn ngồi cạnh với nhiệm vụ đơn giản: chỉ tranh, giơ tay hoặc vỗ tay theo hiệu lệnh, nói 1 câu ngắn với sự khích lệ của GV.',
        ]
      : undefined,
    equipmentTeacher: [
      'SGK, SGV Hoạt động trải nghiệm 1 (Kết nối tri thức với cuộc sống – bài Những việc nên làm trong giờ học, giờ chơi, tr. 9).',
      'Tranh minh họa phóng to 4 bức tranh SGK trang 9, thẻ câu lệnh cho trò chơi "Giờ nào – Việc ấy", file âm thanh/nhạc bài hát thiếu nhi về mái trường (nguồn hợp pháp), 3 thẻ biểu tượng cảm xúc tự đánh giá.',
      ...(includeHskt ? ['Thẻ hình ảnh đơn giản hỗ trợ HS khuyết tật quan sát và chọn biểu tượng.'] : []),
    ],
    equipmentStudents: [
      'SGK Hoạt động trải nghiệm 1 (Kết nối tri thức với cuộc sống).',
      'Thẻ biểu tượng cảm xúc hoặc giơ tay theo quy ước của lớp.',
    ],
    orderedActivities: [act1, act2, act3, act4],
  };
}

export function buildGrade1Bai2NhungViecNenLamPlan(options?: {
  includeHskt?: boolean;
  integrationNotes?: string;
  schoolName?: string;
  schoolYear?: string;
  periodPPCT?: string | number;
}): any {
  const includeHskt = Boolean(options?.includeHskt);
  const data = buildGrade1Bai2NhungViecNenLamActivities(includeHskt);
  const [act1, act2, act3, act4] = data.orderedActivities;
  const reflection =
    '...................................................................................................................\n' +
    '...................................................................................................................';

  const periodObj = {
    periodIndex: 1,
    periodPPCT: String(options?.periodPPCT || '5'),
    periodTitle: data.title,
    duration: '35 phút',
    focusContent: 'Nhận biết và thực hành những việc nên làm trong giờ học, giờ chơi (SGK tr. 9).',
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
    orderedActivities: data.orderedActivities,
    activities: {
      warmup: act1,
      exploration: act2,
      practice: act3,
      application: act4,
    },
    reflection,
  };

  return {
    title: data.title,
    subject: 'Hoạt động trải nghiệm',
    grade: 1,
    textbook: 'Kết nối tri thức với cuộc sống',
    week: 2,
    duration: '1 tiết (35 phút)',
    schoolName: options?.schoolName || '',
    schoolYear: options?.schoolYear || '2026-2027',
    hdtnType: 'HĐGDTCĐ',
    activityTypeName: 'Hoạt động giáo dục theo chủ đề',
    hasHsktRequest: includeHskt || undefined,
    specializedCompetence: data.specializedCompetence,
    generalCompetence: data.generalCompetence,
    qualities: data.qualities,
    disabledStudents: data.disabledStudents,
    teacherEquipment: data.equipmentTeacher,
    studentEquipment: data.equipmentStudents,
    equipmentTeacher: data.equipmentTeacher,
    equipmentStudents: data.equipmentStudents,
    warmupGoal: act1.goal,
    warmupTime: act1.time,
    warmupProcedure: act1.procedure,
    warmupExpectedOutput: act1.expectedOutput,
    explorationGoal: act2.goal,
    explorationTime: act2.time,
    explorationProcedure: act2.procedure,
    explorationExpectedOutput: act2.expectedOutput,
    practiceGoal: act3.goal,
    practiceTime: act3.time,
    practiceProcedure: act3.procedure,
    practiceExpectedOutput: act3.expectedOutput,
    applicationGoal: act4.goal,
    applicationTime: act4.time,
    applicationProcedure: act4.procedure,
    applicationExpectedOutput: act4.expectedOutput,
    orderedActivities: data.orderedActivities,
    periods: [periodObj],
    digitalIntegration: options?.integrationNotes || '',
    digitalIntegrationNotes: options?.integrationNotes || '',
    reflection,
    postLessonReflection: reflection,
  };
}

export function buildHdtnShcdPromptContext(params: {
  grade: number | string;
  week?: number | string;
  topic?: string;
  message?: string;
  hdtnType?: string;
  hasUploadedImages?: boolean;
  includeHskt?: boolean;
  includeIntegration?: boolean;
}): string {
  const gradeNum = Math.min(5, Math.max(1, Number(params.grade) || 1));
  const isBai2 = isGrade1Bai2NhungViecNenLam(params);
  const hsktRule = params.includeHskt
    ? '- Giáo viên CÓ yêu cầu nội dung HSKT: giữ nhiệm vụ đơn giản, khả thi, lồng ghép nhẹ nhàng; nếu các tiểu mục đã có "– HSKT:" thì không lặp lại dòng HSKT thừa ở cuối hoạt động lớn.'
    : '- Giáo viên KHÔNG yêu cầu nội dung HSKT: TUYỆT ĐỐI KHÔNG đưa mục "4. Học sinh khuyết tật" hay dòng "– HSKT:" vào kế hoạch bài dạy.';
  const integrationRule = params.includeIntegration
    ? '- Có yêu cầu tích hợp: lồng ghép tự nhiên, đúng văn bản/yêu cầu.'
    : '- Không yêu cầu tích hợp: để trống digitalIntegrationNotes (""), không tự ý chèn NLS/AI/STEM gượng ép.';

  const sourceWarningRule = params.hasUploadedImages
    ? '- Giáo viên có tải ảnh/tài liệu trang sách: BẮT BUỘC đọc trực tiếp đúng tiêu đề, số tranh, nhân vật, sự vật, hành động, tình huống, bài hát/trò chơi có thật trong tài liệu. Nếu ảnh mờ hoặc thiếu chi tiết phải nhắc giáo viên bổ sung, KHÔNG được tự bịa chi tiết tranh SGK.'
    : '- Nếu chưa có trang sách cụ thể trong kho dữ liệu cho bài này: ưu tiên khung trải nghiệm chuẩn sát chủ đề bài học ở Lớp ' +
      gradeNum +
      ', không tự bịa số trang hoặc bịa hành vi tiêu cực gán làm tranh SGK khi không kiểm chứng được.';

  const bai2Anchor = isBai2
    ? `
[ĐỐI CHIẾU CHÍNH XÁC SGK HOẠT ĐỘNG TRẢI NGHIỆM 1 (KNTT – TRANG 9) – BÀI 2: NHỮNG VIỆC NÊN LÀM TRONG GIỜ HỌC, GIỜ CHƠI]:
- 4 bức tranh thật trong SGK trang 9 là:
  + Tranh 1: Tham gia phát biểu trong giờ học
  + Tranh 2: Trò chuyện cùng bạn trong giờ chơi
  + Tranh 3: Học tập cùng các bạn
  + Tranh 4: Vui chơi ngoài sân trường
- CẤM tuyệt đối bịa hành vi tiêu cực (như "bạn nói chuyện riêng", "ngả người trên bàn", "chạy nhảy trong lớp") làm nội dung tranh SGK trang 9.
- Hoạt động 1 (4 phút): Trò chơi "Giờ nào – Việc ấy".
- Hoạt động 2 (10 phút): Phân tích lần lượt Tranh 1 → Tranh 2 → Tranh 3 → Tranh 4 + Tổng hợp nội dung + – GV chốt:.
- Hoạt động 3 (16 phút): Tách 3 tiểu mục độc lập: a) Chia sẻ những việc em đã làm trong giờ học, giờ chơi; b) Thực hành xử lí tình huống (ghi rõ nhiệm vụ bổ sung do GV xây dựng, đủ 3 tình huống × 8 yếu tố đóng vai); c) Nghe bài hát về trường. Mỗi phần có "– GV chốt:" riêng.
- Hoạt động 4 (5 phút): Giao việc vận dụng cụ thể (1 việc giờ học + 1 việc giờ chơi) + Đánh giá sau hoạt động (3 biểu tượng cảm xúc) + – GV chốt:.`
    : '';

  return `${HDTN_SHCD_MASTER_SYSTEM_PROMPT}

[NGỮ CẢNH SOẠN BÀI HIỆN TẠI – LỚP ${gradeNum} – TUẦN ${params.week || 1}]:
- Tên bài / chủ đề yêu cầu: ${params.topic || 'Sinh hoạt chủ đề'}
- Tổng thời lượng 1 tiết Sinh hoạt chủ đề: ĐÚNG 35 PHÚT.
${hsktRule}
${integrationRule}
${sourceWarningRule}${bai2Anchor}`;
}

export function buildHdtnShcdRewritePrompt(params: {
  grade: number | string;
  topic: string;
  activityName: string;
  currentGoal: string;
  currentProcedure: string;
  userPrompt: string;
  targetTime?: string;
  siblingActivitiesSummary?: string;
  includeHskt?: boolean;
}): string {
  return `BẠN ĐANG VIẾT LẠI DUY NHẤT 1 HOẠT ĐỘNG TRONG KẾ HOẠCH BÀI DẠY HOẠT ĐỘNG TRẢI NGHIỆM – SINH HOẠT CHỦ ĐỀ (LỚP ${params.grade} – KNTT):
- Tên bài: ${params.topic}
- Hoạt động đang sửa: ${params.activityName}
- Thời lượng dự kiến giữ ổn định: ${params.targetTime || 'theo phân bổ hiện tại'} (tổng cả tiết phải giữ đúng 35 phút)
${params.siblingActivitiesSummary ? `- Các hoạt động khác cùng tiết (KHÔNG lặp lại hoặc sửa đè):\n${params.siblingActivitiesSummary}\n` : ''}- Mục tiêu hiện tại: ${params.currentGoal}
- Tiến trình hiện tại:\n${params.currentProcedure}
- Yêu cầu chỉnh sửa của giáo viên: ${params.userPrompt || 'Viết chi tiết, sinh động, sát thực tế tiểu học và đúng chuẩn Sinh hoạt chủ đề CV 2345.'}

QUY TẮC BẮT BUỘC:
1. Chỉ sửa ĐÚNG hoạt động "${params.activityName}", không chèn tiêu đề I/II/III/IV hay nội dung của hoạt động khác.
2. Trình bày 1 cột nối tiếp; mỗi lượt lời / thao tác viết trên 1 dòng riêng: "– GV: ...", "– GV hỏi: ...", "+ HS: ...", "– GV chốt: ...".
3. Nếu hoạt động có nhiều nhiệm vụ (a), b), c)...) hoặc đóng vai / trò chơi / sản phẩm phải trình bày đầy đủ yếu tố sư phạm và câu chốt riêng sau mỗi nhiệm vụ độc lập. Mọi nhiệm vụ bổ sung ngoài SGK phải chú thích "(Đây là nhiệm vụ bổ sung do GV xây dựng để củng cố kĩ năng, không thay thế nhiệm vụ chính thức trong SGK.)".
4. Không bịa tranh SGK hoặc hành vi tiêu cực gán cho SGK; không dùng bảng 2 cột, không dùng "HS dự kiến:", không dùng emoji, không chèn câu chốt sáo rỗng.
5. ${params.includeHskt ? 'Giữ hỗ trợ HSKT ngắn gọn, khả thi (nếu tiểu mục đã có thì không lặp lại ở cuối hoạt động).' : 'TUYỆT ĐỐI KHÔNG thêm dòng "– HSKT:" hoặc nội dung HSKT khi giáo viên không yêu cầu.'}
6. Trả về JSON đúng schema với name, time, goal, procedure.`;
}

function parseMinutesFromTimeStr(timeStr?: string): number {
  const s = String(timeStr || '');
  const rangeMatch = s.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (rangeMatch) return Math.round((Number(rangeMatch[1]) + Number(rangeMatch[2])) / 2);
  const singleMatch = s.match(/(\d+)/);
  return singleMatch ? Number(singleMatch[1]) : 0;
}

export function sanitizeHdtnShcdProcedureText(rawProc: string, includeHskt: boolean): string {
  const lines = String(rawProc || '')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')
    .replace(/\bHS\s+dự\s+kiến(?:\s+trả\s+lời)?\s*:/gi, 'HS:')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .filter((l) => {
      if (/^[-–•*]?\s*Dự kiến sản phẩm\s*:/i.test(l)) return false;
      if (!includeHskt && /^[\*\-\+–•]?\s*(?:HSKT|Học sinh khuyết tật)\b/i.test(l)) return false;
      return true;
    })
    .map((l) => {
      if (/^[-•]\s*GV\s*chốt\s*:/i.test(l)) {
        return l.replace(/^[-•]\s*/, '– ');
      }
      if (/^[-•]\s*GV(?:\s+hỏi)?\s*:/i.test(l)) {
        return l.replace(/^[-•]\s*/, '– ');
      }
      if (/^[-•]\s*HS\s*:/i.test(l)) {
        return l.replace(/^[-•]\s*/, '+ ');
      }
      return l;
    });

  // Nếu các tiểu mục đã có dòng HSKT thì bỏ dòng HSKT lặp lại ở cuối hoạt động lớn
  if (includeHskt) {
    const hsktIndices = lines
      .map((l, i) => (/^[-–•*]?\s*HSKT\s*:/i.test(l) ? i : -1))
      .filter((i) => i >= 0);
    if (hsktIndices.length >= 2) {
      const lastIdx = hsktIndices[hsktIndices.length - 1];
      if (lastIdx === lines.length - 1) {
        lines.splice(lastIdx, 1);
      }
    }
  }

  return lines.join('\n');
}

function isShdcOrShlPeriod(period: any, totalPeriodsCount: number): boolean {
  if (!period) return false;
  const pTitle = String(period.periodTitle || '').toLowerCase();
  const actNames = Array.isArray(period.orderedActivities)
    ? period.orderedActivities.map((a: any) => String(a?.name || '').toLowerCase()).join(' ')
    : '';
  if (/sinh hoạt dưới cờ|nghi lễ chào cờ|lễ đón học sinh lớp 1/i.test(`${pTitle} ${actNames}`)) return true;
  if (/sinh hoạt lớp|sơ kết hoạt động tuần/i.test(`${pTitle} ${actNames}`)) return true;
  if (totalPeriodsCount >= 3 && (Number(period.periodIndex) === 1 || Number(period.periodIndex) === 3)) {
    return true;
  }
  return false;
}

/**
 * Rà soát và chuẩn hóa kế hoạch bài dạy Hoạt động trải nghiệm – Sinh hoạt chủ đề (Lớp 1–5)
 * Đảm bảo đúng cấu trúc 35 phút, dòng GV/HS/GV chốt chuẩn, không lộ HSKT khi chưa yêu cầu,
 * và bảo toàn tuyệt đối SHDC / SHL khi ở chế độ "Cả 3 loại hình".
 */
export function verifyAndEnforceHdtnShcdPlan(
  plan: any,
  options: {
    grade: number | string;
    week?: number | string;
    topic?: string;
    message?: string;
    hdtnType?: string;
    includeHskt?: boolean;
    includeIntegration?: boolean;
  }
): any {
  if (!plan || typeof plan !== 'object') return plan;

  const includeHskt = Boolean(options.includeHskt);
  const reflection2Lines =
    '...................................................................................................................\n' +
    '...................................................................................................................';

  // Nếu là Bài 2 Lớp 1 (Những việc nên làm trong giờ học, giờ chơi) ở chế độ đơn tiết hoặc tiết 2 của 'all'
  const isBai2 = isGrade1Bai2NhungViecNenLam({
    grade: options.grade,
    subject: plan.subject || 'Hoạt động trải nghiệm',
    week: options.week ?? plan.week,
    topic: options.topic || plan.title,
    message: options.message,
    hdtnType: options.hdtnType,
  });

  if (isBai2) {
    const bai2Built = buildGrade1Bai2NhungViecNenLamPlan({
      includeHskt,
      integrationNotes: options.includeIntegration ? String(plan.digitalIntegrationNotes || plan.digitalIntegration || '') : '',
      schoolName: plan.schoolName,
      schoolYear: plan.schoolYear,
      periodPPCT: plan.periodPPCT,
    });

    const isAll3Mode =
      String(options.hdtnType || '').toLowerCase() === 'all' ||
      (Array.isArray(plan.periods) && plan.periods.length >= 3);

    if (!isAll3Mode) {
      return {
        ...plan,
        ...bai2Built,
        id: plan.id,
        schoolName: plan.schoolName || bai2Built.schoolName,
        schoolYear: plan.schoolYear || bai2Built.schoolYear,
      };
    }

    // Trong chế độ 3 tiết ("Cả 3 loại hình"): CHỈ nâng cấp Tiết 2 (HĐGD theo chủ đề), giữ nguyên 100% Tiết 1 SHDC và Tiết 3 SHL
    if (Array.isArray(plan.periods) && plan.periods.length >= 2) {
      const updatedPeriods = plan.periods.map((p: any, idx: number) => {
        if (idx === 1 || Number(p?.periodIndex) === 2) {
          return {
            ...bai2Built.periods[0],
            periodIndex: Number(p?.periodIndex) || 2,
            periodPPCT: p?.periodPPCT || bai2Built.periods[0].periodPPCT,
            periodTitle: `Sinh hoạt chủ đề: ${bai2Built.title}`,
          };
        }
        return p;
      });
      return {
        ...plan,
        specializedCompetence: bai2Built.specializedCompetence,
        generalCompetence: bai2Built.generalCompetence,
        qualities: bai2Built.qualities,
        disabledStudents: includeHskt ? bai2Built.disabledStudents : undefined,
        hasHsktRequest: includeHskt || undefined,
        periods: updatedPeriods,
        reflection: reflection2Lines,
        postLessonReflection: reflection2Lines,
      };
    }
  }

  // Các bài Sinh hoạt chủ đề từ Lớp 1 đến Lớp 5 khác
  if (!includeHskt) {
    delete plan.disabledStudents;
    delete plan.hasHsktRequest;
    if (plan.objectives) {
      delete plan.objectives.disabledStudents;
    }
    if (Array.isArray(plan.equipmentTeacher)) {
      plan.equipmentTeacher = plan.equipmentTeacher.filter((x: string) => !/khuyết tật|hskt/i.test(String(x || '')));
    }
    if (Array.isArray(plan.teacherEquipment)) {
      plan.teacherEquipment = plan.teacherEquipment.filter((x: string) => !/khuyết tật|hskt/i.test(String(x || '')));
    }
  } else {
    plan.hasHsktRequest = true;
  }

  if (!options.includeIntegration) {
    plan.digitalIntegration = '';
    plan.digitalIntegrationNotes = '';
  }
  delete plan.realLifeConnection;

  // Bảo đảm reflection đúng 2 dòng chấm
  plan.reflection = reflection2Lines;
  plan.postLessonReflection = reflection2Lines;

  const sanitizePeriod = (p: any) => {
    if (!p || typeof p !== 'object') return p;
    const totalCount = Array.isArray(plan.periods) ? plan.periods.length : 1;
    if (isShdcOrShlPeriod(p, totalCount)) {
      return p; // Bảo toàn tuyệt đối SHDC và SHL
    }

    let ord: HdtnOrderedActivity[] = Array.isArray(p.orderedActivities) ? [...p.orderedActivities] : [];
    if (ord.length === 0) {
      const candidateSlots: Array<{ name: string; defaultTime: string; obj: any; proc?: string; goal?: string; time?: string }> = [
        { name: '1. Hoạt động Mở đầu', defaultTime: '4 phút', obj: p.activities?.warmup, proc: p.warmupProcedure, goal: p.warmupGoal, time: p.warmupTime },
        { name: '2. Hoạt động Hình thành kiến thức mới', defaultTime: '10 phút', obj: p.activities?.exploration, proc: p.explorationProcedure, goal: p.explorationGoal, time: p.explorationTime },
        { name: '3. Hoạt động Luyện tập, thực hành', defaultTime: '16 phút', obj: p.activities?.practice, proc: p.practiceProcedure, goal: p.practiceGoal, time: p.practiceTime },
        { name: '4. Hoạt động Vận dụng, trải nghiệm', defaultTime: '5 phút', obj: p.activities?.application, proc: p.applicationProcedure, goal: p.applicationGoal, time: p.applicationTime },
      ];
      let actNum = 1;
      for (const s of candidateSlots) {
        const proc = String(s.obj?.procedure || s.proc || '').trim();
        if (!proc) continue;
        const cleanTitle = s.name.replace(/^\d+\.\s*/, `${actNum++}. `);
        ord.push({
          name: cleanTitle,
          time: String(s.obj?.time || s.time || s.defaultTime).trim(),
          goal: String(s.obj?.goal || s.goal || `Thực hiện mục tiêu ${cleanTitle}`).trim(),
          procedure: proc,
          expectedOutput: s.obj?.expectedOutput,
        });
      }
    }

    if (ord.length > 0) {
      const hasApplication = ord.some((a) => /vận dụng|trải nghiệm|đánh giá/i.test(String(a?.name || '')));
      if (!hasApplication) {
        const recoveredAppProc = String(p.activities?.application?.procedure || p.applicationProcedure || '').trim();
        const topicLabel = String(options.topic || plan.title || 'bài học').trim();
        ord.push({
          name: 'Hoạt động Vận dụng, trải nghiệm',
          time: String(p.activities?.application?.time || p.applicationTime || '5 phút').trim(),
          goal: String(
            p.activities?.application?.goal ||
              p.applicationGoal ||
              `Vận dụng nội dung bài "${topicLabel}" vào sinh hoạt hằng ngày ở trường, ở nhà và tự đánh giá sau hoạt động.`
          ).trim(),
          procedure:
            recoveredAppProc ||
            [
              `– GV: Giao nhiệm vụ về nhà gắn với bài "${topicLabel}": mỗi HS lựa chọn 1 việc làm cụ thể, phù hợp để thực hiện hằng ngày ở lớp hoặc ở nhà và chuẩn bị chia sẻ lại ở tiết Sinh hoạt lớp cuối tuần.`,
              '+ HS: Lắng nghe nhiệm vụ, lựa chọn việc làm cụ thể sẽ thực hiện và chia sẻ nhanh với bạn ngồi cạnh.',
              'Đánh giá sau hoạt động',
              '– GV: Tổ chức cho HS tự đánh giá mức độ tham gia và điều em nhớ nhất sau tiết học qua 3 mức biểu tượng cảm xúc (Rất vui và làm được ngay / Đã hiểu bài và đang cố gắng / Cần cô và bạn hỗ trợ thêm).',
              '+ HS: Thực hiện tự đánh giá trung thực và lắng nghe nhận xét khích lệ của GV.',
              '– GV chốt: Các con hãy thực hiện đều đặn việc làm đã chọn mỗi ngày và chia sẻ kết quả cùng cô và các bạn trong tiết Sinh hoạt lớp.',
            ].join('\n'),
          expectedOutput: p.activities?.application?.expectedOutput,
        });
      }

      ord = ord.map((act, idx) => {
        let proc = sanitizeHdtnShcdProcedureText(act.procedure, includeHskt);
        if (proc && !/–\s*GV\s*chốt\s*:/i.test(proc)) {
          proc += `\n– GV chốt: Các con hãy ghi nhớ và thực hiện tốt nội dung vừa học từ hoạt động ${act.name.replace(/^\d+(?:\.\d+)?\.?\s*/, '').toLowerCase()}.`;
        }
        const rawBaseName = cleanBulletPrefix(String(act.name || '')).replace(/^\d+(?:\.\d+)?\.?\s*/, '');
        return {
          ...act,
          name: `${idx + 1}. ${rawBaseName}`,
          time: String(act.time || '5 phút').trim(),
          goal: String(act.goal || '').replace(/^(?:a\.\s*)?Mục tiêu\s*:\s*/i, '').trim(),
          procedure: proc,
        };
      });

      // Cân bằng tổng thời lượng của tiết Sinh hoạt chủ đề đúng 35 phút
      const mins = ord.map((a) => parseMinutesFromTimeStr(a.time));
      const sum = mins.reduce((acc, m) => acc + m, 0);
      if (sum !== 35 && ord.length >= 2) {
        const defaults = ord.length === 4 ? [4, 10, 16, 5] : ord.length === 3 ? [5, 24, 6] : [10, 25];
        const base = sum >= 15 && !mins.some((m) => m <= 0 || m >= 30) ? mins : defaults.slice(0, ord.length);
        const totalBase = base.reduce((a, b) => a + b, 0) || 1;
        const adjusted = base.map((m) => Math.max(3, Math.round((m / totalBase) * 35)));
        const diff = 35 - adjusted.reduce((a, b) => a + b, 0);
        const targetIdx = adjusted.length >= 3 ? 2 : adjusted.length - 1;
        adjusted[targetIdx] = Math.max(3, adjusted[targetIdx] + diff);
        ord = ord.map((a, idx) => ({ ...a, time: `${adjusted[idx]} phút` }));
      }

      // Đồng bộ lại các slot phẳng/lồng nhau cho tương thích
      const findSlot = (re: RegExp) => ord.find((a) => re.test(a.name));
      const w = findSlot(/mở đầu|khởi động/i) || ord[0];
      const e = findSlot(/hình thành|khám phá/i);
      const pr = findSlot(/luyện tập|thực hành/i) || ord[Math.min(2, ord.length - 1)];
      const ap = findSlot(/vận dụng|trải nghiệm|đánh giá/i) || ord[ord.length - 1];

      return {
        ...p,
        duration: '35 phút',
        orderedActivities: ord,
        warmupGoal: w?.goal || '',
        warmupTime: w?.time || '4 phút',
        warmupProcedure: w?.procedure || '',
        explorationGoal: e?.goal || '',
        explorationTime: e?.time || '',
        explorationProcedure: e?.procedure || '',
        practiceGoal: pr?.goal || '',
        practiceTime: pr?.time || '16 phút',
        practiceProcedure: pr?.procedure || '',
        applicationGoal: ap?.goal || '',
        applicationTime: ap?.time || '5 phút',
        applicationProcedure: ap?.procedure || '',
        activities: {
          warmup: w,
          exploration: e || undefined,
          practice: pr,
          application: ap,
        },
        reflection: reflection2Lines,
      };
    }

    return {
      ...p,
      reflection: reflection2Lines,
    };
  };

  if (Array.isArray(plan.periods) && plan.periods.length > 0) {
    plan.periods = plan.periods.map(sanitizePeriod);
    const p0 = plan.periods[0];
    if (p0 && !isShdcOrShlPeriod(p0, plan.periods.length)) {
      plan.orderedActivities = p0.orderedActivities;
      plan.warmupGoal = p0.warmupGoal;
      plan.warmupTime = p0.warmupTime;
      plan.warmupProcedure = p0.warmupProcedure;
      plan.explorationGoal = p0.explorationGoal;
      plan.explorationTime = p0.explorationTime;
      plan.explorationProcedure = p0.explorationProcedure;
      plan.practiceGoal = p0.practiceGoal;
      plan.practiceTime = p0.practiceTime;
      plan.practiceProcedure = p0.practiceProcedure;
      plan.applicationGoal = p0.applicationGoal;
      plan.applicationTime = p0.applicationTime;
      plan.applicationProcedure = p0.applicationProcedure;
    }
  } else {
    const wrapped = sanitizePeriod({
      periodIndex: 1,
      duration: '35 phút',
      orderedActivities: plan.orderedActivities,
      warmupGoal: plan.warmupGoal,
      warmupTime: plan.warmupTime,
      warmupProcedure: plan.warmupProcedure,
      explorationGoal: plan.explorationGoal,
      explorationTime: plan.explorationTime,
      explorationProcedure: plan.explorationProcedure,
      practiceGoal: plan.practiceGoal,
      practiceTime: plan.practiceTime,
      practiceProcedure: plan.practiceProcedure,
      applicationGoal: plan.applicationGoal,
      applicationTime: plan.applicationTime,
      applicationProcedure: plan.applicationProcedure,
      activities: plan.activities,
    });
    plan.orderedActivities = wrapped.orderedActivities;
    plan.periods = [wrapped];
  }

  return plan;
}

const HDTN_SHCD_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'hdtn_shcd_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

export function getEdunlsHdtnShcdLockStatus(): {
  status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
  mismatchedFiles: string[];
  protectedSubject: string;
} {
  const protectedSubject =
    'Hoạt động trải nghiệm (Lớp 1–5) – Sinh hoạt chủ đề / Hoạt động giáo dục theo chủ đề (Kết nối tri thức với cuộc sống)';
  try {
    if (!fs.existsSync(HDTN_SHCD_LOCK_MANIFEST_PATH)) {
      return {
        status: 'CHƯA TẠO KHÓA BẢO VỆ',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
        mismatchedFiles: ['LOCK_MANIFEST_MISSING'],
        protectedSubject,
      };
    }

    const manifest = JSON.parse(fs.readFileSync(HDTN_SHCD_LOCK_MANIFEST_PATH, 'utf8'));
    const files: Array<{ path: string; sha256: string }> = Array.isArray(manifest.files) ? manifest.files : [];
    const mismatchedFiles: string[] = [];

    for (const f of files) {
      const abs = path.join(process.cwd(), f.path);
      if (!fs.existsSync(abs)) {
        mismatchedFiles.push(`${f.path} (MISSING)`);
        continue;
      }
      const currentHash = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
      if (currentHash !== f.sha256) {
        mismatchedFiles.push(`${f.path} (HASH_CHANGED)`);
      }
    }

    return {
      status: manifest.status || 'ĐÃ HOÀN THIỆN – ĐÃ CHỐT & KHÓA BẢO VỆ – GIỮ NGUYÊN',
      backupAvailable: true,
      lockedAt: manifest.lockedAt || null,
      integrityVerified: files.length > 0 && mismatchedFiles.length === 0,
      checkedFilesCount: files.length,
      mismatchedFiles,
      protectedSubject,
    };
  } catch {
    return {
      status: 'LỖI KIỂM TRA KHÓA BẢO VỆ',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
      mismatchedFiles: ['LOCK_CHECK_ERROR'],
      protectedSubject,
    };
  }
}

