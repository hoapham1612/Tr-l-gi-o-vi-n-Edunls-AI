/**
 * EDUNLS AI - BỘ QUY TẮC SOẠN BÀI TIẾNG VIỆT LỚP 1 - TẬP 2
 * MÃ QUY TẮC: TV1_TAP2_KNTT_KHBD
 * 
 * Áp dụng tự động cho:
 * - Lớp: 1
 * - Môn: Tiếng Việt
 * - Bộ sách: Kết nối tri thức với cuộc sống
 * - Tập sách: Tập 2 (hoặc Tuần 19 - 35)
 */

export const RULE_SET_TV1_TAP2_KNTT = 'TV1_TAP2_KNTT_KHBD';

export interface Tv1Tap2RuleConfig {
  ruleId: string;
  ruleName: string;
  grade: number;
  subject: string;
  textbook: string;
  volume: string;
  description: string;
}

export const TV1_TAP2_RULE_CONFIG: Tv1Tap2RuleConfig = {
  ruleId: RULE_SET_TV1_TAP2_KNTT,
  ruleName: 'Bộ quy tắc Kế hoạch bài dạy Tiếng Việt Lớp 1 - Tập 2 (KNTT)',
  grade: 1,
  subject: 'Tiếng Việt',
  textbook: 'Kết nối tri thức với cuộc sống',
  volume: 'tap_2',
  description:
    'Tự động kích hoạt cho Tiếng Việt Lớp 1 Tập 2. Phân loại 3 dạng bài (Văn bản, Thơ, Ôn tập), chia 2 tiết/buổi, tiêu đề 3 dòng chuẩn CV2345 & TT27, tinh gọn 60% lời văn, xuất Word 1 cột A4.',
};

export type LessonTypeTap2 = 'van_ban' | 'bai_tho' | 'on_tap' | 'uncertain';

/**
 * Kiểm tra bộ quy tắc TV1_TAP2_KNTT_KHBD có tự động kích hoạt hay không
 */
export function isTv1Tap2RuleActive(
  grade: number | string,
  subject: string,
  textbook: string,
  volume?: number | string,
  week?: number | string
): boolean {
  const g = Number(grade);
  const isGrade1 = g === 1;
  const isTv = String(subject || '').trim().toLowerCase().includes('tiếng việt');
  const isKntt =
    !textbook ||
    String(textbook).toLowerCase().includes('kết nối') ||
    String(textbook).toLowerCase().includes('kntt');

  const volStr = String(volume || '').toLowerCase();
  const weekNum = Number(week) || 0;

  const isVolume2 =
    volStr === '2' ||
    volStr === 'tap_2' ||
    volStr === 'tập 2' ||
    volStr === 'tập hai' ||
    weekNum >= 19;

  return isGrade1 && isTv && isKntt && isVolume2;
}

/**
 * Nhận diện 3 dạng bài Tiếng Việt 1 Tập 2
 */
export function detectLessonTypeTap2(lessonMeta: {
  title?: string;
  readingPassage?: string;
  recognitionSentence?: string;
  themeTitle?: string;
  exercisesList?: string[];
}): { lessonType: LessonTypeTap2; confidence: 'high' | 'medium' | 'low'; reason: string } {
  const title = (lessonMeta.title || '').toLowerCase();
  const passage = (lessonMeta.readingPassage || '').toLowerCase();
  const recSentence = (lessonMeta.recognitionSentence || '').toLowerCase();

  // 1. Dạng C: Bài Ôn tập
  if (
    title.includes('ôn tập') ||
    title.includes('ôn tập và kiểm tra') ||
    title.includes('luyện tập tổng hợp')
  ) {
    return {
      lessonType: 'on_tap',
      confidence: 'high',
      reason: 'Xác định từ tiêu đề chứa từ khóa "Ôn tập / Kiểm tra".',
    };
  }

  // 2. Dạng B: Bài Thơ
  // Danh sách các bài thơ chuẩn SGK Tiếng Việt 1 Tập 2
  const knownPoemTitles = [
    'bạn của gió',
    'mẹ',
    'chuyện ở lớp',
    'cả nhà đi học',
    'đồng hồ',
    'gửi lời chào lớp một',
    'làm anh',
    'nói dối là xấu',
    'bác bảo vệ',
    'cái bống',
    'thỏ bông',
    'hoa giàn ớt',
    'đi học',
    'mưa',
    'nói với em',
    'khi mẹ vắng nhà',
  ];

  const isPoemTitle = knownPoemTitles.some((t) => title.includes(t));

  // Phân tích cấu trúc khổ thơ/dòng thơ trong passage
  const lines = passage.split('\n').map((l) => l.trim()).filter(Boolean);
  const shortLinesCount = lines.filter((l) => l.length < 32).length;
  const isPoeticStructure = lines.length >= 3 && shortLinesCount / lines.length > 0.6;

  if (
    isPoemTitle ||
    isPoeticStructure ||
    passage.includes('khổ thơ') ||
    passage.includes('dòng thơ') ||
    recSentence.includes('ai là bạn gió')
  ) {
    return {
      lessonType: 'bai_tho',
      confidence: 'high',
      reason: 'Xác định văn bản có cấu trúc thơ, dòng ngắn, nhịp ngắt hoặc thuộc danh mục bài thơ SGK Tập 2.',
    };
  }

  // 3. Dạng A: Bài Văn bản (Truyện / Bài đọc xuôi)
  if (
    lines.length > 0 ||
    title.includes('tôi là học sinh') ||
    title.includes('đôi tai xấu xí') ||
    title.includes('giải thưởng tình bạn') ||
    title.includes('sinh nhật') ||
    title.includes('bàn tay mẹ') ||
    title.includes('cậu bé') ||
    title.includes('bài')
  ) {
    return {
      lessonType: 'van_ban',
      confidence: 'high',
      reason: 'Xác định bài đọc xuôi / văn bản câu chuyện có đoạn văn ngữ liệu SGK.',
    };
  }

  return {
    lessonType: 'uncertain',
    confidence: 'low',
    reason: 'Chưa đủ dữ liệu văn bản để tự động xếp loại. Cần giáo viên xác nhận dạng bài.',
  };
}

/**
 * Tạo câu lệnh Prompt chuyên biệt cho bộ quy tắc TV1_TAP2_KNTT_KHBD
 */
export function getTv1Tap2PromptGuidance(
  lessonType: LessonTypeTap2,
  totalPeriods: number = 2,
  themeTitle: string = 'Chủ đề bài học',
  topicTitle: string = 'Tên bài học'
): string {
  const is4Period = totalPeriods >= 4;

  let baseGuidance = `
=== [BỘ QUY TẮC MẶC ĐỊNH SOẠN BÀI TV1_TAP2_KNTT_KHBD - TỰ ĐỘNG KÍCH HOẠT]:
- Áp dụng cho: Môn Tiếng Việt Lớp 1 - Tập 2 (Bộ Kết nối tri thức với cuộc sống).
- Phân bổ buổi học: Mỗi buổi học gồm 2 tiết Tiếng Việt.
  + Bài 2 tiết = 1 Buổi (Tiết 1 + 2).
  + Bài 4 tiết = 2 Buổi (Buổi 1: Tiết 1 + 2; Buổi 2: Tiết 3 + 4).
- TIÊU ĐỀ MỖI BUỔI CĂN GIỮA, IN ĐẬM, 3 DÒNG CHUẨN XÁC:
  TIẾNG VIỆT
  CHỦ ĐỀ: ${themeTitle.toUpperCase()}
  BÀI: ${topicTitle.toUpperCase()} (Tiết 1 + 2)
  (Trường hợp Buổi 2: BÀI: ${topicTitle.toUpperCase()} (Tiết 3 + 4))
  (TUYỆT ĐỐI KHÔNG THÊM: KẾ HOẠCH BÀI DẠY, MÔN TIẾNG VIỆT - LỚP 1, Buổi học thứ nhất, Thời lượng...)

- QUY CHUẨN MỤC TIÊU (I. YÊU CẦU CẦN ĐẠT) & ĐỒ DÙNG DẠY HỌC:
  1. Năng lực đặc thù (Gãy gọn, cụ thể từng từ khó và câu hỏi; KHÔNG dùng tiền tố "Phát triển kĩ năng..."):
     - Đọc đúng, rõ ràng bài ${topicTitle}; đọc đúng từ ngữ khó, dễ phát âm sai; biết ngắt nghỉ phù hợp.
     - Hiểu nghĩa các từ ngữ trọng tâm; trả lời được các câu hỏi đọc hiểu theo nội dung bài.
     - Viết đúng câu trả lời cho câu hỏi đọc hiểu; chú ý viết hoa đầu câu, dấu phẩy và dấu chấm.
     - Trao đổi, lắng nghe, trình bày được ý kiến về nội dung bài học và liên hệ thực tế.
  2. Năng lực chung:
     - Tự chủ và tự học: Chủ động luyện đọc, viết câu trả lời; tự sửa lỗi theo hướng dẫn.
     - Giao tiếp và hợp tác: Luyện đọc theo cặp; trao đổi, trả lời câu hỏi và lắng nghe bạn.
     - Giải quyết vấn đề và sáng tạo: Nhận biết việc cần làm và vận dụng kiến thức vào thực tế.
  3. Phẩm chất (Tiêu đề "3. Phẩm chất", không thêm "chủ yếu:", nêu biểu hiện cụ thể có thể quan sát):
     - Trách nhiệm: Có ý thức bảo vệ sức khỏe và giữ gìn đồ dùng học tập.
     - Chăm chỉ: Tích cực thực hiện nhiệm vụ học tập.
     - Nhân ái: Biết nhắc nhở bạn bằng lời nói thân thiện.
     - Trung thực: Nhận ra và sửa lỗi; nhận xét bài của bạn đúng thực tế.
  II. ĐỒ DÙNG DẠY HỌC:
     - GV: SGK, SGV, tranh minh họa, bảng phụ, thẻ chữ, đồ dùng đóng vai.
     - HS: SGK, vở viết, bảng con, bút, phấn, khăn lau bảng.

- QUY TẮC TINH GỌN LỜI VĂN:
  + Giảm 60% câu chữ thừa so với cách soạn rườm rà cũ.
  + Bỏ các câu "HS hào hứng", "GV khích lệ", "HS sẵn sàng".
  + Hoạt động 5 phút: 5-6 gạch đầu dòng ngắn gọn.
  + Mỗi ý một dòng riêng: "- GV ...", "+ HS ...", "- GV hỏi: ...", "+ HS: ...", "- GV chốt: ...".

- ĐIỀU CHỈNH SAU TIẾT DẠY:
  + Chỉ đặt ở CUỐI MỖI BUỔI 2 TIẾT.
  + Nội dung: "Điều chỉnh sau tiết dạy (nếu có):" kèm 2 dòng kẻ chấm kéo dài hết chiều rộng vùng soạn thảo.
  + Không tự điền nội dung, không đặt sau từng tiết riêng lẻ.

- KHÔNG TỰ Ý TÍCH HỢP:
  + Tuyệt đối CẤM tự thêm NLS, AI, STEM, GDĐP... khi giáo viên chưa yêu cầu.
`;

  if (lessonType === 'bai_tho') {
    baseGuidance += `
=== [QUY TẮC RIÊNG DẠNG BÀI THƠ (DẠNG B)]:
1. Tiến trình dạy đọc thơ:
   - GV đọc mẫu truyền cảm.
   - HS đọc từng dòng thơ (ngắt nhịp tự nhiên theo nhịp thơ).
   - Luyện từ khó, phát âm chính xác.
   - Hướng dẫn ngắt nhịp giữa các cụm từ và nghỉ sau mỗi dòng thơ/khổ thơ.
   - Đọc từng khổ thơ, giải nghĩa từ ngữ bài thơ.
   - Đọc nhóm, đọc toàn bài thơ.
   - Trả lời các câu hỏi đọc hiểu văn bản thơ.
   - Tìm tiếng cùng vần trong bài / ngoài bài (chỉ thực hiện nếu SGK yêu cầu).
   - Hướng dẫn học thuộc lòng đúng phạm vi SGK quy định (Ví dụ: 2 khổ thơ hoặc cả bài nếu SGK ghi rõ).
   - Vận dụng: Hát, đọc thơ nối tiếp hoặc trò chơi bám sát bài thơ.
2. NGHIÊM CẤM DẠNG BÀI THƠ:
   - TUYỆT ĐỐI KHÔNG tính tiêu đề bài thơ là một dòng thơ.
   - TUYỆT ĐỐI KHÔNG ép ngắt nhịp máy móc (như 2/2/2 vô lý).
   - TUYỆT ĐỐI KHÔNG mặc định bắt học thuộc lòng toàn bộ bài thơ nếu SGK không yêu cầu.
   - TUYỆT ĐỐI KHÔNG tự thêm bài tập nghe - viết hay chính tả nếu SGK bài thơ đó không có.
`;
  } else if (lessonType === 'on_tap') {
    baseGuidance += `
=== [QUY TẮC RIÊNG DẠNG BÀI ÔN TẬP (DẠNG C)]:
1. Tiến trình dạy bài Ôn tập:
   - Khởi động, gợi nhớ hệ thống kiến thức đã học.
   - Hệ thống hóa các âm, vần, từ ngữ đã học trong tuần/chủ đề.
   - Thực hành bài tập SGK ôn tập: Đọc đoạn văn ôn tập, chọn từ ngữ thích hợp, nối từ với tranh, ghép bài đọc với lời khuyên, chọn cách ứng xử đúng.
   - Kể trải nghiệm theo gợi ý SGK (nếu có).
   - Luyện viết câu ngắn / đoạn ngắn ôn tập (nếu có).
   - Đọc mở rộng (nếu SGK yêu cầu).
   - Củng cố và vận dụng.
2. NGHIÊM CẤM DẠNG BÀI ÔN TẬP:
   - Chỉ thực hiện các nhiệm vụ thực tế của bài Ôn tập trong SGK.
   - TUYỆT ĐỐI KHÔNG sao chép nội dung ôn tập của chủ đề/tuần khác.
   - TUYỆT ĐỐI KHÔNG ép bài Ôn tập thành tiến trình dạy một văn bản mới.
`;
  } else {
    // Default or Prose (van_ban)
    baseGuidance += `
=== [QUY TẮC RIÊNG DẠNG BÀI VĂN BẢN (DẠNG A)]:
1. Hoạt động 1: Mở đầu (Khoảng 5 phút) - Lựa chọn 1 trong 2 phương án (Không chia 4 bước máy móc, mỗi ý 1 dòng):
   * Phương án 1 (Huy động trải nghiệm theo tranh khởi động SGK):
     - Mục tiêu: Huy động trải nghiệm về [chủ đề bài đọc], tạo hứng thú với bài đọc.
     - Cách tiến hành:
       - GV cho HS quan sát tranh khởi động trong SGK, suy nghĩ rồi trao đổi theo cặp: [Câu hỏi gợi mở gắn với tranh SGK].
       - HS lần lượt chia sẻ với bạn.
       - Hai đến ba HS trình bày; các HS khác lắng nghe, bổ sung.
       - GV gợi HS nói thành câu: [Mẫu câu nói hoàn chỉnh phù hợp bài học].
       - GV giới thiệu bài [Tên bài]; HS đọc tên bài.
       - GV chốt: [Kết luận định hướng ngắn gọn về ý nghĩa bài học].
   * Phương án 2 (Trò chơi ôn tập bài cũ: đọc câu, đoạn ngắn hoặc trả lời câu hỏi):
     - Mục tiêu: Ôn tập bài cũ (luyện đọc câu, đoạn ngắn hoặc trả lời câu hỏi), tạo hứng thú kết nối vào bài mới.
     - Cách tiến hành:
       - GV tổ chức trò chơi ôn tập bài cũ (ví dụ: "Đọc nhanh tiếp sức" hoặc "Truyền điện"): cho HS đọc câu, đoạn ngắn bài trước hoặc trả lời câu hỏi.
       - HS tham gia chơi, đọc to câu/đoạn hoặc trả lời câu hỏi.
       - Hai đến ba HS đọc/trình bày; các HS khác lắng nghe, nhận xét bạn.
       - GV nhận xét, tuyên dương tinh thần ghi nhớ bài của HS.
       - GV giới thiệu bài học mới; HS đọc nối tiếp tên bài.
       - GV chốt định hướng và tạo tâm thế tích cực cho bài học mới.

2. Hoạt động 2: Hình thành kiến thức mới Tiết 1 (BẮT BUỘC ĐÚNG THỨ TỰ VÀ CÁCH TIẾN HÀNH NHƯ HÌNH ẢNH SGV):
   - Mục tiêu: Đọc đúng câu, đoạn, toàn bài; hiểu một số từ ngữ.
   - Cách tiến hành: Mỗi ý một dòng bắt đầu bằng gạch đầu dòng (-) rõ ràng:
     - GV đọc mẫu toàn bài với giọng rõ ràng, tốc độ vừa phải; nhấn nhẹ các thông tin trọng tâm.
     - HS theo dõi SGK, dò theo dòng khi cần.
     - HS đọc nối tiếp từng câu lần thứ nhất.
     - GV phát hiện tiếng khó, hướng dẫn luyện đọc: [các từ khó]; bổ sung từ khó theo thực tế của lớp.
     - HS đọc cá nhân, theo cặp; HS cần hỗ trợ đánh vần tiếng khó rồi đọc lại cả từ.
     - HS đọc nối tiếp câu lần thứ hai.
     - GV hướng dẫn ngắt hơi câu dài (sử dụng / ngắt nhịp và // nghỉ hơi câu).
     - HS nghe mẫu rồi luyện đọc, tránh ngắt rời từng tiếng.
     - GV chia văn bản thành các đoạn (Đoạn 1..., Đoạn 2...).
     - HS đọc nối tiếp đoạn hai lượt.
     - GV kết hợp giải nghĩa: [giải nghĩa các từ ngữ cụ thể].
     - HS minh họa nghĩa từ ngữ bằng động tác hoặc nói việc làm liên hệ thực tế.
     - HS luyện đọc nhóm đôi, mỗi bạn đọc một đoạn rồi đổi lượt.
     - Bạn nghe theo dõi, góp ý nhẹ nhàng.
     - GV đến các nhóm hỗ trợ HS đọc chậm; khuyến khích HS đọc tốt đọc rõ ý, đúng nhịp.
     - Một đến hai HS đọc toàn bài.
     - HS nhận xét bạn đọc rõ tiếng, nghỉ hơi ở dấu câu.
     - GV nhận xét cụ thể, cho HS đọc lại câu còn vấp.
     - GV chốt: Đọc rõ lời, nghỉ hơi phù hợp giúp người nghe hiểu thông tin.
3. Hoạt động 3: Củng cố và kết nối Tiết 1 (3 phút - Chuẩn theo ảnh SGV):
   - Tên hoạt động: Hoạt động củng cố và kết nối (3 phút)
   - Thời lượng: 3 phút
   - Mục tiêu: Đọc lại một số từ khó; chia sẻ một thông tin nhớ được sau khi đọc và kết nối nhiệm vụ tìm hiểu bài ở Tiết 2.
   - Cách tiến hành:
     - GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc.
     - GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.
   - LƯU Ý BẮT BUỘC: Tiết 1 kết thúc ngay sau Hoạt động củng cố và kết nối này, sau đó chuyển thẳng sang TIẾT 2. Tuyệt đối không thêm hoạt động luyện tập làm bài tập SGK hay vận dụng ở Tiết 1.

4. Tiến trình Tiết 2 (Chuẩn theo ảnh SGV):
   * Hoạt động 1: Mở đầu Tiết 2 (Khoảng 3 - 5 phút):
     - Ôn lại bài đọc ở Tiết 1 (trò chơi, đọc nối tiếp câu/đoạn).
     - GV dẫn vào hoạt động trả lời câu hỏi để tìm hiểu nội dung.
   * Hoạt động 2: Hoạt động khám phá và trả lời câu hỏi (15 phút) (BẮT BUỘC ĐÚNG TIẾN TRÌNH ẢNH SGV):
     - Tên hoạt động: 2. Hoạt động khám phá và trả lời câu hỏi (15 phút)
     - Thời lượng: 15 phút
     - Mục tiêu: Hiểu bài; biết dựa vào văn bản, tranh để trả lời thành câu.
     - Cách tiến hành: Mỗi ý một dòng gạch đầu dòng (-), tuyệt đối không để mục "- Dự kiến sản phẩm:":
       - HS đọc thầm lại bài, quan sát tranh, trao đổi nhóm đôi ba câu hỏi ở mục 3. Mỗi HS đều có lượt hỏi và trả lời.
       - GV nhắc HS tìm thông tin trong bài trước khi trả lời; hỗ trợ HS còn lúng túng bằng phần đầu câu.
       - GV tổ chức chia sẻ câu hỏi đọc hiểu SGK; HS chỉ tranh/văn bản trả lời thành câu đủ ý.
       - GV nêu tình huống liên hệ thực tế phù hợp với chủ đề bài học.
       - GV chốt nội dung cốt lõi và bài học thực tiễn.
   * Hoạt động 3: Hoạt động luyện tập và viết câu trả lời (14 phút):
     - Tên hoạt động: 3. Hoạt động luyện tập và viết câu trả lời (14 phút)
     - Thời lượng: 14 phút
     - Mục tiêu: Viết đúng câu trả lời; chú ý viết hoa và dấu câu.
     - Cách tiến hành: Mỗi ý một dòng gạch đầu dòng (-), tuyệt đối không để mục "- Dự kiến sản phẩm:":
       - HS đọc yêu cầu mục 4 và phần đầu câu trong SGK.
       - HS nhắc lại câu trả lời; GV ghi mẫu câu hoàn chỉnh lên bảng.
       - GV cùng HS nhận xét: Viết hoa chữ cái đầu câu, đặt các dấu câu phù hợp (dấu phẩy, dấu chấm).
       - HS đọc lại câu, xác định tiếng/từ dễ viết sai chính tả; viết bảng con khi cần.
       - HS viết câu vào vở.
       - GV quan sát tư thế ngồi, cách cầm bút, khoảng cách giữa các chữ; hỗ trợ HS viết chậm.
       - HS tự đọc, kiểm tra đủ từ, chữ viết hoa, dấu câu; đổi vở theo cặp, chỉ vị trí bạn cần xem lại rồi tự sửa bài của mình.
       - GV nhận xét một số bài, nêu điểm làm được và việc cần điều chỉnh.
       - GV chốt: Câu trả lời cần đúng nội dung, đủ ý; khi viết chú ý chữ viết hoa và dấu câu.
   * Hoạt động 4: Hoạt động vận dụng và kết thúc buổi học (3 phút):
     - Tên hoạt động: * Hoạt động vận dụng và kết thúc buổi học (3 phút)
     - Thời lượng: 3 phút
     - Mục tiêu: Vận dụng kiến thức bài học vào thực tế và kết thúc buổi học.
     - Cách tiến hành:
       - HS nói với bạn bên cạnh câu liên hệ thực tế phù hợp với chủ đề bài học.
       - Một số HS chia sẻ việc sẽ thực hiện ở nhà hoặc việc làm cụ thể gắn với bài học.
       - GV nhận xét; nhắc nhở HS vận dụng bài học vào đời sống hàng ngày và chuẩn bị cho buổi học tiếp theo.
5. NGHIÊM CẤM DẠNG BÀI VĂN BẢN:
   - TUYỆT ĐỐI KHÔNG để mục "- Dự kiến sản phẩm:".
   - TUYỆT ĐỐI KHÔNG ghi mục tiêu chung chung như "Luyện viết Vở tập viết 1; Luyện đọc câu/đoạn ứng dụng SGK" cho Hoạt động 3 của Tiết 2.
   - TUYỆT ĐỐI KHÔNG để thời lượng Hoạt động 4 là 7 phút cũ (bắt buộc đúng 3 phút như ảnh SGV).
   - TUYỆT ĐỐI KHÔNG xáo trộn thứ tự các bước viết câu và kiểm tra chéo vở.
   - TUYỆT ĐỐI KHÔNG tự bổ sung nhiệm vụ hoặc bài tập không có trong SGK/SGV.

6. BỐ CỤC LIÊN TỤC VÀ PHẦN KẾT THÚC BUỔI HỌC (TIẾT 1 + 2 TRONG 1 BUỔI):
   - Tiết 1 và Tiết 2 là 1 bài dạy liên tục trong 1 buổi nên:
     + Tuyệt đối KHÔNG ngắt trang, KHÔNG cách dòng trống ngăn cách giữa Tiết 1 và Tiết 2.
     + Tiết 1 kết thúc ngay sau Hoạt động củng cố và kết nối (3 phút), nối tiếp ngay lập tức sang TIẾT 2. Tuyệt đối KHÔNG có mục "4. Hoạt động Vận dụng" ở Tiết 1.
     + Tuyệt đối KHÔNG đưa mục "IV. NỘI DUNG TÍCH HỢP GIÁO DỤC" vào giáo án Tiếng Việt 1 Tập 2.
     + Ở cuối mỗi buổi học (sau Hoạt động vận dụng và kết thúc buổi học của Tiết 2), có phần:
       Điều chỉnh bài dạy (nếu có):
       ................................................................................................................................................
       ................................................................................................................................................
       (Gồm đúng dòng tiêu đề và 2 hàng dấu chấm dài hết dòng, không dùng số La Mã hay tiêu đề IV/V).
`;
  }

  return baseGuidance;
}

/**
 * Tạo tiêu đề 3 dòng chuẩn cho Buổi học Tiếng Việt 1 Tập 2
 */
export function buildTv1Tap2SessionTitle(
  themeTitle: string,
  lessonTitle: string,
  sessionPeriodStr: string = 'Tiết 1 + 2',
  isReviewLesson: boolean = false
): { line1: string; line2: string; line3: string } {
  let cleanTheme = (themeTitle || '').replace(/^chủ đề:?\s*/i, '').trim().toUpperCase();

  // Smart theme resolver for Volume 2
  const lower = (lessonTitle || '').toLowerCase();
  if (!cleanTheme || cleanTheme === 'TÔI VÀ CÁC BẠN') {
    cleanTheme = (lower.includes('sinh nhật') || lower.includes('bạn thân')) ? 'TÔI VÀ CÁC BẠN' : 'CHỦ ĐỀ BÀI HỌC';
  }

  // Clean repeated redundant prefixes and trailing period specifiers
  let raw = (lessonTitle || '').trim();
  raw = raw
    .replace(/kế hoạch bài dạy\s*[-–:]*\s*/gi, '')
    .replace(/môn tiếng việt\s*[-–:]*\s*/gi, '')
    .replace(/tiếng việt\s*[-–:]*\s*/gi, '')
    .replace(/lớp 1\s*[-–:]*\s*/gi, '')
    .replace(/chủ đề\s*:?\s*[^bài\d]*/gi, '')
    .replace(/\(tiết\s*\d+[\s+]*\d*\)/gi, '')
    .replace(/\s*\(\s*\d+\s*tiết\s*\)/gi, '')
    .trim();

  // Extract lesson number
  const numMatch = raw.match(/bài\s*(\d+)/i);
  const lessonNum = numMatch ? numMatch[1] : '1';

  // Extract pure lesson name after "Bài X:"
  let pureTitle = raw
    .replace(/^bài\s*\d*\s*:?\s*/gi, '')
    .replace(/^bài\s*:?\s*/gi, '')
    .replace(/^kế hoạch bài dạy\s*:?\s*/gi, '')
    .replace(/^tiếng việt\s*:?\s*/gi, '')
    .replace(/^chủ đề\s*:?\s*[^:]*:?\s*/gi, '')
    .trim()
    .toUpperCase();

  if (!pureTitle || pureTitle === '1') pureTitle = 'RỬA TAY TRƯỚC KHI ĂN';

  if (isReviewLesson || pureTitle.includes('ÔN TẬP')) {
    return {
      line1: 'TIẾNG VIỆT',
      line2: `CHỦ ĐỀ: ${cleanTheme}`,
      line3: `ÔN TẬP (${sessionPeriodStr})`,
    };
  }

  return {
    line1: 'TIẾNG VIỆT',
    line2: `CHỦ ĐỀ: ${cleanTheme}`,
    line3: `BÀI ${lessonNum}: ${pureTitle} (${sessionPeriodStr})`,
  };
}

/**
 * Kiểm tra xác minh kế hoạch bài dạy TV1 Tập 2 trước khi xuất Word
 */
export function validateTv1Tap2PlanForExport(plan: any): {
  isValid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!plan) {
    return { isValid: false, errors: ['Kế hoạch bài dạy rỗng.'], warnings: [] };
  }

  // 1. Kiểm tra Lớp, Môn, Tập
  if (Number(plan.grade) !== 1) {
    errors.push('Môn học không phải Lớp 1.');
  }
  if (!String(plan.subject || '').toLowerCase().includes('tiếng việt')) {
    errors.push('Môn học không phải Tiếng Việt.');
  }

  // 2. Kiểm tra YCCĐ
  if (!plan.objectives?.specializedCompetence?.length) {
    errors.push('Thiếu Yêu cầu cần đạt về Năng lực đặc thù.');
  }

  // 3. Kiểm tra Đồ dùng dạy học
  if (!plan.teachingEquipment?.teacher?.length || !plan.teachingEquipment?.students?.length) {
    warnings.push('Đồ dùng dạy học của GV hoặc HS chưa được ghi chi tiết.');
  }

  // 4. Kiểm tra các hoạt động cốt lõi
  if (!plan.warmupProcedure && !plan.periods?.[0]?.warmupProcedure) {
    errors.push('Thiếu tiến trình Hoạt động Mở đầu / Khởi động.');
  }
  if (!plan.explorationProcedure && !plan.periods?.[0]?.explorationProcedure) {
    errors.push('Thiếu tiến trình Hoạt động Khám phá / Hình thành kiến thức.');
  }
  if (!plan.practiceProcedure && !plan.periods?.[0]?.practiceProcedure) {
    errors.push('Thiếu tiến trình Hoạt động Luyện tập, thực hành.');
  }

  // 5. Cảnh báo tự ý tích hợp
  const fullText = JSON.stringify(plan).toLowerCase();
  if (fullText.includes('năng lực số') || fullText.includes('trí tuệ nhân tạo') || fullText.includes('stem')) {
    warnings.push('Lưu ý: Có nội dung NLS/AI/STEM trong bài. Bộ quy tắc yêu cầu không tự ý chèn nếu giáo viên không yêu cầu.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}
