/**
 * EDUNLS AI – BỘ QUY TẮC CHUẨN SOẠN KẾ HOẠCH BÀI DẠY
 * MÔN HOẠT ĐỘNG TRẢI NGHIỆM LỚP 1 – SINH HOẠT LỚP (SHL)
 * Bộ sách: Kết nối tri thức với cuộc sống (SGK 4698574271 & SGV 4906423147)
 *
 * Lưu ý bảo toàn khóa:
 * - Tách biệt hoàn toàn khỏi Sinh hoạt dưới cờ (shdc) và HĐGD theo chủ đề (hdgdtcd).
 * - Chỉ áp dụng cho Hoạt động trải nghiệm Lớp 1 – Sinh hoạt lớp (và Tiết 3 SHL khi chọn Cả 3 loại hình).
 * - Không sửa bất kỳ file nào đã khóa SHA-256.
 */

import {
  HDTN_GRADE1_KNTT_WEEKS,
  HDTN_GRADE1_SGK_ID,
  HDTN_GRADE1_SGV_ID,
  HDTN_GRADE1_SGK_URL,
  HDTN_GRADE1_SGV_URL,
  Grade1HdtnWeekSpec,
  resolveGrade1HdtnLesson,
} from './hdtnGrade1SgvPrompt';

export interface Grade1ShlOrderedActivity {
  name: string;
  time: string;
  goal: string;
  procedure: string;
  expectedOutput?: string;
}

/**
 * Các tuần có nội dung đánh giá cuối chủ đề / cuối bài theo SGV Hoạt động trải nghiệm 1 (KNTT).
 */
export const GRADE1_SHL_THEME_ASSESSMENT_WEEKS = new Set<number>([
  4, 8, 9, 10, 12, 16, 20, 23, 26, 30, 33, 34, 35,
]);

/**
 * Các tuần có hoạt động thủ công / thực hành kéo, hồ dán, bút màu hoặc chăm sóc cây cần lưu ý an toàn.
 */
export const GRADE1_SHL_CRAFT_SAFETY_WEEKS = new Set<number>([
  4, 7, 9, 11, 12, 28, 29, 30, 33,
]);

export const HDTN_GRADE1_SHL_MASTER_SYSTEM_PROMPT = `BẠN LÀ MỘT GIÁO VIÊN TIỂU HỌC GIỎI, CÓ NHIỀU NĂM KINH NGHIỆM GIẢNG DẠY LỚP 1, AM HIỂU CHƯƠNG TRÌNH GDPT 2018, ĐẶC ĐIỂM TÂM SINH LÍ HỌC SINH 6–7 TUỔI VÀ PHƯƠNG PHÁP TỔ CHỨC HOẠT ĐỘNG TRẢI NGHIỆM LỚP 1 (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG).

Nhiệm vụ của bạn là soạn Kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 – dạng bài **SINH HOẠT LỚP** bảo đảm chi tiết, khoa học, sinh động, thực tiễn, để giáo viên dùng trực tiếp trong tiết 35 phút.

I. NGUYÊN TẮC BẮT BUỘC KHI SOẠN BÀI:
1. Xác định chính xác tuần học, chủ đề, tên nội dung sinh hoạt lớp và yêu cầu cần đạt từ nguồn SGK (${HDTN_GRADE1_SGK_ID}) và SGV (${HDTN_GRADE1_SGV_ID}) Hoạt động trải nghiệm 1 – Kết nối tri thức với cuộc sống. Bám sát trình tự SGV, tuyệt đối không lấy nội dung tuần khác lắp sang.
2. Tuyệt đối KHÔNG soạn dạng sườn, dàn ý hay gạch đầu dòng chung chung. Phải thể hiện rõ: GV làm gì, HS làm gì, cách giao nhiệm vụ, cách tổ chức thực hiện, câu hỏi gợi mở, dự kiến câu trả lời của HS (+ HS: ...), nhận xét và câu chốt (– GV chốt: ...).
3. Ngôn ngữ trong sáng, gần gũi với học sinh 6–7 tuổi; câu hỏi ngắn gọn, rõ ý; không dùng thuật ngữ trừu tượng hay yêu cầu đọc viết quá sức lớp 1.
4. Tổng thời lượng tiết học: ĐÚNG 35 PHÚT.
5. Tuyệt đối KHÔNG tự bịa tên học sinh, tên tổ đạt thưởng giả, điểm thi đua cụ thể hay kết quả đạt được giả định. Không lạm dụng chỉ trích, phê bình gây áp lực cho học sinh lớp 1.
6. CẤM TUYỆT ĐỐI: bảng 2 cột, mục "- Dự kiến sản phẩm:", "HS dự kiến:", nhãn phân biệt "Nhóm A/B/C" hoặc "HS yếu/kém", emoji trang trí, câu chốt sáo rỗng ("Qua hoạt động này, học sinh phát triển phẩm chất và năng lực", "Các em đã hoàn thành tốt nhiệm vụ học tập", "Học sinh nắm được kiến thức"), và câu chỉ dẫn AI/meta.

II. CẤU TRÚC CHUẨN BẮT BUỘC CỦA KẾ HOẠT BÀI DẠY SINH HOẠT LỚP LỚP 1:
- Phần đầu bài (căn giữa, in đậm):
  HOẠT ĐỘNG TRẢI NGHIỆM
  SINH HOẠT LỚP: [TÊN NỘI DUNG SINH HOẠT THEO CHỦ ĐỀ]
  Tuần: [Số tuần]
  (Khi chỉ soạn 1 tiết Sinh hoạt lớp: KHÔNG in dòng thừa "TIẾT 1".)
- I. YÊU CẦU CẦN ĐẠT:
  1. Năng lực đặc thù: Biểu hiện hành vi cụ thể, quan sát được gắn trực tiếp với nội dung sinh hoạt lớp tuần đó (chọn từ 3 năng lực đặc thù HĐTN: thích ứng với cuộc sống; thiết kế và tổ chức hoạt động; định hướng nghề nghiệp).
  2. Năng lực chung: Chỉ chọn năng lực thực sự thể hiện (Tự chủ và tự học, Giao tiếp và hợp tác, Giải quyết vấn đề và sáng tạo) kèm biểu hiện cụ thể trong tiết học.
  3. Phẩm chất: Chọn từ 5 phẩm chất (yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm) kèm biểu hiện cụ thể.
  (Phân hóa năng lực được lồng ghép tự nhiên trong các bước tổ chức; KHÔNG tách hoạt động riêng cho HSKT và KHÔNG thêm mục "4. Học sinh khuyết tật" / dòng "– HSKT:" trừ khi giáo viên yêu cầu rõ ràng.)
- II. ĐỒ DÙNG DẠY HỌC:
  1. Giáo viên: Nêu cụ thể đồ dùng thực sự sử dụng (tranh, bài hát, thẻ cảm xúc, bảng theo dõi thi đua tuần, vật liệu trò chơi/thực hành + lưu ý an toàn nếu dùng kéo/hồ dán/vật liệu thủ công).
  2. Học sinh: Đồ dùng thực tế HS cần chuẩn bị cho đúng tiết học.
- III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU (Trình bày nối tiếp 1 cột, tổng đúng 35 phút):
  1. Hoạt động 1: Mở đầu (3–4 phút)
     - Tổ chức bài hát, trò chơi ngắn, câu đố hoặc chia sẻ cảm xúc gắn trực tiếp chủ đề tuần + 2–3 câu hỏi gợi mở (– GV hỏi: / + HS:) + kết nối vào giờ sinh hoạt lớp + – GV chốt:.
  2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau (7–10 phút) — Tách thành 2 mục rõ ràng:
     2.1. Sơ kết các hoạt động trong tuần (4–5 phút): Ban cán sự lớp / tổ trưởng báo cáo (Tuần 1–4 GV trực tiếp làm mẫu, hướng dẫn từng bước), khen ngợi tích cực bằng hình thức phù hợp (Bông hoa việc tốt / Hộp thư lời khen / Ngôi sao tiến bộ / Cây điều em làm được), khuyến khích bạn còn hạn chế một cách nhẹ nhàng, + – GV chốt:.
     2.2. Thảo luận và xây dựng kế hoạch tuần sau (3–5 phút): HS thảo luận đề xuất 3–5 việc làm cụ thể tuần tới, tự chọn 1 việc làm bản thân và cam kết (giơ tay biểu quyết / thẻ hứa / bông hoa việc tốt) — KHÔNG áp đặt một chiều — + – GV chốt:.
  3. Hoạt động 3: Sinh hoạt theo chủ đề (17–21 phút) — KHÔNG đặt tên chung chung "Sinh hoạt theo chủ đề tuần". Tách thành tiểu hoạt động cụ thể theo SGV (3.1. Hoạt động 1: [Tên cụ thể theo SGV], và 3.2. Hoạt động 2: [Tên cụ thể nếu SGV có 2 nội dung rõ rệt]). Mỗi tiểu hoạt động phải đủ a. Mục tiêu, Dự kiến thời gian, * Cách tiến hành với 4 bước rõ ràng:
     Bước 1. Khơi gợi và giao nhiệm vụ
     Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ
     Bước 3. Chia sẻ và báo cáo kết quả
     Bước 4. Nhận xét và kết nối thực tế
     – GV chốt: (ngôn ngữ tự nhiên, định hướng hành vi cụ thể cho trẻ 6–7 tuổi).
  4. Hoạt động 4: Đánh giá – Vận dụng (4–5 phút) — Gồm đủ:
     4.1. Cá nhân tự đánh giá (2–3 tiêu chí gần gũi; các tuần đánh giá chủ đề theo SGV dùng 3 mức Tốt – Đạt – Cần cố gắng; các tuần thường nhận xét ngắn gọn, không áp dụng máy móc toàn bộ quy trình cuối chủ đề).
     4.2. Đánh giá theo tổ, nhóm (gợi ý câu mẫu tích cực cho HS lớp 1).
     4.3. Đánh giá chung của giáo viên (động viên, không bịa số liệu kết quả lớp).
     4.4. Vận dụng (việc nhỏ làm ở nhà/trường, không giao bài viết nặng nề) + – GV chốt:.
     * Củng cố – kết nối (mở đầu bằng ĐÚNG 1 dấu hoa thị *, nằm gọn trong thời lượng Hoạt động 4, gồm 1–2 câu hỏi ôn nhắc lại điều vừa học, khẩu hiệu ngắn gọn nếu phù hợp và nhắc thực hiện kế hoạch tuần mới).
- IV. ĐIỀU CHỈNH SAU TIẾT DẠY:
  ĐÚNG 2 dòng chấm thẳng hàng (mỗi dòng 105 dấu chấm).`;

export interface Grade1ShlApprovedDbRecord {
  id?: string;
  fileHash?: string;
  week?: number;
  activityTitle?: string;
  activityName?: string;
  activityContent?: string;
  stepsProcedure?: string;
  learningOutcomes?: string;
  teachingEquipment?: string;
  sourceFileName?: string;
  status?: string;
  approvalStatus?: string;
}

export interface Grade1ShlWeekEnrichment {
  spec: Grade1HdtnWeekSpec;
  isVerifiedFromSgvPage: boolean;
  sgvPageNote?: string;
  verifiedRequiredKeywords?: string[];
  isEarlyYearWeek: boolean;
  isThemeAssessmentWeek: boolean;
  hasCraftOrPracticeSafety: boolean;
  warmupActivityTitle: string;
  warmupDetails: string;
  positiveEvaluationTool: string;
  topicCleanTitle: string;
  subActivities: Array<{
    title: string;
    time: string;
    goal: string;
    step1Task: string;
    step2Action: string;
    step3Share: string;
    step4Feedback: string;
    chot: string;
    differentiationHint: string;
  }>;
  teacherEquipment: string[];
  studentEquipment: string[];
  assessmentSelfCriteria?: string[];
  assessmentGroupCriteria?: string[];
  assessmentTeacherNote?: string;
  homeApplicationTask: string;
  closingSlogan: string;
}

export interface Grade1ShlVerifiedSgvOverride {
  week: number;
  sgvPages: string;
  topicTitle: string;
  shlChot: string;
  requiredKeywords: string[];
  warmup?: { title: string; script: string };
  subActivities: Grade1ShlWeekEnrichment['subActivities'];
  teacherEquipment: string[];
  studentEquipment: string[];
  assessmentSelfCriteria: string[];
  assessmentGroupCriteria: string[];
  assessmentTeacherNote: string;
  homeApplicationTask: string;
  closingSlogan: string;
}

/**
 * Dữ liệu đối chiếu trực tiếp từ trang Sách giáo viên in Hoạt động trải nghiệm 1 (KNTT).
 */
export const GRADE1_SHL_VERIFIED_SGV_OVERRIDES: Record<number, Grade1ShlVerifiedSgvOverride> = {
  9: {
    week: 9,
    sgvPages: 'SGV Hoạt động trải nghiệm 1 (KNTT) – trang 60–61',
    topicTitle: 'Kể về truyền thống trường em và Làm thiệp tặng bạn',
    shlChot:
      'Tự hào về truyền thống nhà trường, mỗi bạn nhỏ lớp 1 hãy biết thể hiện sự thân thiện với bạn bằng những hành động, lời nói và tấm thiệp nhỏ chân thành để lớp học luôn an toàn, thân thiện.',
    requiredKeywords: ['truyền thống', 'thiệp', 'gấp đôi', 'phía trong'],
    warmup: {
      title: 'Hát tập thể bài "Em yêu trường em"',
      script:
        '– GV: Mở nhạc và bắt nhịp cho cả lớp hát vui tươi bài "Em yêu trường em" kết hợp vỗ tay đều theo nhịp.\n+ HS: Hát hồn nhiên, mỉm cười và vỗ tay theo nhịp cùng cô và các bạn.',
    },
    subActivities: [
      {
        title: '3.1. Hoạt động 1: Kể về truyền thống trường em',
        time: '6 phút',
        goal: 'HS mạnh dạn xung phong kể về truyền thống nhà trường mà em đã biết qua tiết Sinh hoạt dưới cờ; biết lắng nghe, nhận xét và bổ sung cho bạn.',
        step1Task:
          '– GV: Khích lệ tinh thần xung phong của HS (theo SGV tr. 60) kể về truyền thống nhà trường mà em đã biết qua tiết Sinh hoạt dưới cờ (tên trường, nét đẹp dạy tốt – học tốt, giữ gìn trường lớp sạch đẹp, đoàn kết bạn bè).',
        step2Action:
          '– GV: Cho HS trao đổi nhanh với bạn cùng bàn trong 1 phút để nhớ lại điều ấn tượng nhất từ tiết Sinh hoạt dưới cờ đầu tuần, sau đó giơ tay xung phong kể trước lớp.',
        step3Share:
          '– GV: Mời các HS xung phong lần lượt kể về truyền thống nhà trường; GV và cả lớp chú ý lắng nghe, nhận xét nhẹ nhàng và bổ sung thêm ý hay cho bạn.',
        step4Feedback:
          '– GV: Khen ngợi sự tự tin của các bạn xung phong kể và tinh thần lắng nghe, góp ý lịch sự của cả lớp; gắn truyền thống tốt đẹp của trường với thái độ thân thiện hằng ngày với bạn bè.',
        chot:
          '– GV chốt: Tự hào về truyền thống trường mình, các con hãy luôn chăm ngoan, giữ gìn trường lớp sạch đẹp và đối xử thật thân thiện với bạn bè.',
        differentiationHint:
          'HS còn rụt rè có thể kể 1 câu ngắn về tên trường hoặc một hoạt động em nhớ nhất ở tiết Sinh hoạt dưới cờ; HS mạnh dạn kể thêm điều em yêu quý ở mái trường.',
      },
      {
        title: '3.2. Hoạt động 2: Làm thiệp tặng bạn',
        time: '11 phút',
        goal: 'HS thực hành làm được tấm thiệp tặng bạn theo đúng trình tự hướng dẫn (gấp đôi tờ bìa theo chiều dài, trang trí mặt phía trong bằng xé dán, cắt dán hoặc vẽ màu) và sử dụng đồ dùng thủ công an toàn.',
        step1Task:
          '– GV: Giới thiệu một số mẫu thiệp gợi ý để HS tham khảo và hướng dẫn HS làm thiệp theo đúng trình tự SGV (tr. 60): (1) Lấy một tờ bìa đã chuẩn bị, gấp đôi tờ bìa theo chiều dài; (2) Trang trí một mặt phía trong của tờ bìa bằng cách xé, dán hoặc cắt, dán hoặc dùng bút màu vẽ hình theo ý tưởng của em. Nhắc quy tắc an toàn khi dùng kéo thủ công đầu tròn, hồ dán và giữ vệ sinh bàn học.',
        step2Action:
          '– GV: Tổ chức cho HS thực hành làm sản phẩm tấm thiệp tặng bạn theo ý tưởng, ý thích của bản thân; GV đi từng dãy bàn quan sát, hỗ trợ HS miết thẳng nếp gấp đôi tờ bìa và gợi ý cách trang trí mặt trong phù hợp.',
        step3Share:
          '– GV: Mời một số HS giới thiệu nhanh tấm thiệp vừa làm và nói một lời thân thiện muốn gửi tặng bạn; cả lớp lắng nghe, vỗ tay khen ngợi sự khéo léo của bạn.',
        step4Feedback:
          '– GV: Nhận xét tinh thần sáng tạo, tình cảm chân thành trong từng tấm thiệp và lồng ghép phân tích theo lưu ý SGV (tr. 60–61): khích lệ các hành vi ứng xử thân thiện, nhẹ nhàng điều chỉnh hành vi chưa thân thiện để lớp học ngày càng an toàn và thân thiện hơn; chấp nhận đa dạng cách thể hiện thân thiện của HS. Nhắc các em cất gọn kéo, hồ dán, bút màu và bỏ vụn giấy đúng nơi quy định.',
        chot:
          '– GV chốt: Tấm thiệp tự tay các con làm bằng cách xé dán, cắt dán hay vẽ màu đều gửi gắm sự thân thiện, quý mến dành cho bạn và giúp lớp mình thêm gắn kết.',
        differentiationHint:
          'HS thao tác còn chậm có thể gấp đôi tờ bìa và dùng bút màu vẽ hình đơn giản ở mặt trong; HS làm nhanh có thể kết hợp xé dán/cắt dán thêm họa tiết trang trí.',
      },
    ],
    teacherEquipment: [
      'SGK, SGV Hoạt động trải nghiệm 1 – Kết nối tri thức với cuộc sống (Tuần 9, SGV trang 60–61).',
      'Bảng theo dõi thi đua tuần và thẻ/biểu tượng "Bông hoa việc tốt".',
      'Một số mẫu thiệp gợi ý để HS tham khảo (tờ bìa gấp đôi theo chiều dài, trang trí mặt phía trong).',
      'Tờ bìa màu, giấy màu, kéo thủ công đầu tròn, hồ dán, bút màu làm mẫu (kèm nhắc nhở an toàn, giữ vệ sinh).',
    ],
    studentEquipment: [
      'SGK Hoạt động trải nghiệm 1.',
      'Tờ bìa đã chuẩn bị, giấy màu, kéo thủ công đầu tròn (nếu cắt dán), hồ dán, bút màu.',
    ],
    assessmentSelfCriteria: [
      'Nhận biết được những hành động thể hiện sự thân thiện với bạn.',
      'Thể hiện được sự thân thiện với bạn.',
    ],
    assessmentGroupCriteria: [
      'Có thể hiện được sự thân thiện với bạn hay không;',
      'Thái độ tham gia hoạt động có tích cực, tự giác, hợp tác, trách nhiệm,... hay không.',
    ],
    assessmentTeacherNote:
      '– GV: Dựa vào quan sát trực tiếp, tự đánh giá của từng cá nhân và đánh giá của các tổ/nhóm để đưa ra nhận xét, đánh giá chung khích lệ. Khai thác các hành vi ứng xử thân thiện hoặc chưa thân thiện thực tế trong lớp nhằm phát huy hành vi thân thiện và thay đổi hành vi chưa thân thiện để lớp học ngày càng an toàn, thân thiện hơn; chấp nhận tất cả những phương án thể hiện sự ứng xử thân thiện với bạn.',
    homeApplicationTask:
      'Gửi tặng tấm thiệp vừa làm cho người bạn em quý mến (hoặc trang trí thêm cho thật đẹp) và luôn nói lời hay, cư xử thân thiện với bạn bè, người thân.',
    closingSlogan: 'Lớp học thân thiện – An toàn – Đoàn kết!',
  },
  10: {
    week: 10,
    sgvPages: 'SGV Hoạt động trải nghiệm 1 (KNTT) – trang 65–67',
    topicTitle: 'Chia sẻ thực hiện và sử dụng bảng kiểm Năm điều Bác Hồ dạy',
    shlChot:
      'Thực hiện tốt Năm điều Bác Hồ dạy qua từng việc làm cụ thể mỗi ngày và trung thực tự theo dõi bằng bảng kiểm sẽ giúp các con ngày càng chăm ngoan, tiến bộ.',
    requiredKeywords: [
      'năm điều bác hồ dạy',
      'bảng kiểm',
      'dấu x',
      'thứ hai',
      'chăm sóc, bảo vệ cây trồng',
      'không nói dối, nhận lỗi',
      'nhận xét chung',
    ],
    warmup: {
      title: 'Hát tập thể bài "Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng"',
      script:
        '– GV: Mở nhạc và bắt nhịp cho cả lớp hát vui tươi, trang trọng bài "Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng" kết hợp vỗ tay nhẹ theo nhịp.\n+ HS: Hát hào hứng, nét mặt rạng rỡ và vỗ tay đều nhịp.',
    },
    subActivities: [
      {
        title: '3.1. Hoạt động 1: Chia sẻ những điều em đã thực hiện theo Năm điều Bác Hồ dạy',
        time: '6 phút',
        goal: 'HS mạnh dạn chia sẻ với bạn và cả lớp những việc làm cụ thể em đã thực hiện theo Năm điều Bác Hồ dạy.',
        step1Task:
          '– GV: Cho HS chia sẻ những điều em đã thực hiện theo Năm điều Bác Hồ dạy (theo SGV tr. 65); gợi ý các em nhớ lại 1–2 việc làm cụ thể đã thực hiện ở trường, ở nhà trong tuần qua.',
        step2Action:
          '– GV: Tổ chức cho HS trao đổi nhanh trong nhóm 4 người hoặc theo bàn học, lần lượt từng bạn kể lại những điều em đã thực hiện theo Năm điều Bác Hồ dạy; GV đi quan sát, lắng nghe và khích lệ HS nói trọn câu.',
        step3Share:
          '– GV: Mời một số HS xung phong chia sẻ trước lớp những việc làm theo Năm điều Bác Hồ dạy mà em đã thực hiện được; cả lớp chú ý lắng nghe và vỗ tay khen ngợi bạn.',
        step4Feedback:
          '– GV: Nhận xét tinh thần tự tin, trung thực và động viên các bạn tiếp tục duy trì những việc làm tốt hằng ngày theo Năm điều Bác Hồ dạy.',
        chot:
          '– GV chốt: Mỗi việc làm tốt hằng ngày ở lớp hay ở nhà đều thể hiện các con đang chăm chỉ thực hiện theo Năm điều Bác Hồ dạy.',
        differentiationHint:
          'HS còn rụt rè có thể kể 1 việc làm quen thuộc như giữ vệ sinh cá nhân, học bài đầy đủ hoặc giúp đỡ gia đình; HS mạnh dạn kể thêm cảm nhận của bản thân.',
      },
      {
        title: '3.2. Hoạt động 2: Hướng dẫn sử dụng Bảng kiểm "Hành vi thể hiện Năm điều Bác Hồ dạy" và Nhận xét, dặn dò',
        time: '11 phút',
        goal: 'HS biết cách sử dụng Bảng kiểm "Hành vi thể hiện Năm điều Bác Hồ dạy" (đánh dấu X mỗi lần thực hiện từ Thứ Hai đến Chủ nhật cho 20 hành vi theo SGV tr. 65–66) để tự theo dõi và tổng kết cuối tuần.',
        step1Task:
          '– GV: Phát bảng kiểm cho HS và hướng dẫn HS sử dụng bảng kiểm (đúng nguyên văn SGV tr. 65): Mỗi ngày em thực hiện được những biểu hiện nào của Năm điều Bác Hồ dạy thì đánh dấu vào các dòng tương ứng với biểu hiện. Mỗi lần thực hiện được, đánh một dấu X vào cột ngày tương ứng (Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ nhật) để cuối tuần có thể tổng kết được bao nhiêu lần em thực hiện tốt từng nội dung trong Năm điều Bác Hồ dạy.\n' +
          '– GV: Giới thiệu đầy đủ 20 hành vi trong Bảng kiểm "Hành vi thể hiện Năm điều Bác Hồ dạy" (SGV tr. 65–66):\n' +
          '  + 1. Chăm sóc, bảo vệ cây trồng, vật nuôi\n' +
          '  + 2. Quan tâm, giúp đỡ, chia sẻ với những người xung quanh\n' +
          '  + 3. Học và làm bài đầy đủ\n' +
          '  + 4. Tích cực tham gia xây dựng bài\n' +
          '  + 5. Không nhìn bài của bạn\n' +
          '  + 6. Tự phục vụ bản thân, sắp xếp bàn học gọn gàng\n' +
          '  + 7. Chăm chỉ giúp đỡ gia đình\n' +
          '  + 8. Giữ gìn vệ sinh lớp học\n' +
          '  + 9. Chan hoà, thân thiện với các bạn\n' +
          '  + 10. Giữ lời hứa\n' +
          '  + 11. Không nói xấu bạn\n' +
          '  + 12. Không bắt nạt bạn\n' +
          '  + 13. Không nói chuyện riêng, không nói leo\n' +
          '  + 14. Không đi ra ngoài tự do\n' +
          '  + 15. Thường xuyên giữ vệ sinh cá nhân (đánh răng, rửa mặt, rửa tay trước khi ăn, tắm rửa, thay quần áo,...)\n' +
          '  + 16. Không ăn quà vặt ngoài đường\n' +
          '  + 17. Không vứt rác bừa bãi\n' +
          '  + 18. Lắng nghe, học hỏi điểm tốt của bạn\n' +
          '  + 19. Không nói dối, nhận lỗi khi làm việc không đúng\n' +
          '  + 20. Không lấy đồ của bạn, nhặt được của rơi trả lại người đánh mất',
        step2Action:
          '– GV: Làm mẫu trên bảng phóng to cách tìm đúng dòng biểu hiện và đánh một dấu X vào cột ngày tương ứng (ví dụ từ Thứ Hai đến Chủ nhật); sau đó cho HS thực hành đọc thầm/nghe GV đọc chậm một số hành vi tiêu biểu và dùng bút chì tập đánh dấu X vào bảng kiểm cá nhân cho những việc tốt em đã làm trong ngày. GV đi từng dãy bàn hỗ trợ HS lớp 1 dò đúng dòng và cột.',
        step3Share:
          '– GV: Mời 2–3 HS giơ bảng kiểm và chia sẻ nhanh em vừa đánh dấu X vào những biểu hiện nào của Năm điều Bác Hồ dạy; cả lớp lắng nghe và rà soát lại cách đánh dấu của mình.',
        step4Feedback:
          '– GV: Thực hiện phần Nhận xét, dặn dò (SGV tr. 66): Tổ chức nhận xét chung buổi sinh hoạt lớp; động viên, khen ngợi những HS thực hiện tốt hoạt động vận dụng và có những chia sẻ hay; dặn dò HS giữ bảng kiểm cẩn thận để thực hành tự đánh dấu hằng ngày và chuẩn bị cho hoạt động trải nghiệm tuần tới.',
        chot:
          '– GV chốt: Các con hãy cất giữ bảng kiểm cẩn thận, mỗi ngày thực hiện được hành vi nào trong 20 biểu hiện của Năm điều Bác Hồ dạy thì đánh một dấu X vào đúng ô ngày hôm đó để cuối tuần tổng kết nhé.',
        differentiationHint:
          'Với HS lớp 1 mới tập đọc, GV đọc to chậm từng dòng hành vi trong bảng kiểm hoặc gợi ý theo nhóm hành vi quen thuộc (ở nhà, ở lớp, giữ vệ sinh) để mọi em đều tự đánh dấu X chính xác.',
      },
    ],
    teacherEquipment: [
      'SGK, SGV Hoạt động trải nghiệm 1 – Kết nối tri thức với cuộc sống (Tuần 10, SGV trang 65–67).',
      'Bảng kiểm "Hành vi thể hiện Năm điều Bác Hồ dạy" (20 hành vi, các cột từ Thứ Hai đến Chủ nhật) bản phóng to làm mẫu và bản in phát cho từng HS.',
      'Bảng theo dõi thi đua tuần, biểu tượng khen thưởng và nhạc bài hát "Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng".',
    ],
    studentEquipment: [
      'SGK Hoạt động trải nghiệm 1.',
      'Bảng kiểm cá nhân "Hành vi thể hiện Năm điều Bác Hồ dạy", bút chì hoặc bút màu để đánh dấu X.',
    ],
    assessmentSelfCriteria: [
      'Kể được những việc cần làm theo Năm điều Bác Hồ dạy.',
      'Thực hiện được Năm điều Bác Hồ dạy hằng ngày.',
    ],
    assessmentGroupCriteria: [
      'Có thực hiện được Năm điều Bác Hồ dạy hay không.',
      'Thái độ tham gia hoạt động có tích cực, tự giác, hợp tác, trách nhiệm,... hay không.',
    ],
    assessmentTeacherNote:
      '– GV: Dựa vào quan sát, tự đánh giá của từng cá nhân và đánh giá của các tổ/nhóm để đưa ra nhận xét, đánh giá chung.',
    homeApplicationTask:
      'Hằng ngày thực hiện tốt các biểu hiện của Năm điều Bác Hồ dạy và đánh một dấu X vào Bảng kiểm cá nhân (từ Thứ Hai đến Chủ nhật) để cuối tuần tổng kết cùng lớp.',
    closingSlogan: 'Thực hiện Năm điều Bác Hồ dạy – Trung thực, chăm ngoan mỗi ngày!',
  },
};

const POSITIVE_EVALUATION_TOOLS = [
  'Bông hoa việc tốt',
  'Ngôi sao tiến bộ',
  'Hộp thư lời khen',
  'Cây điều em làm được',
  'Bảng Sao Nhi đồng chăm ngoan',
];

const WARMUP_ROTATION_BY_THEME: Record<number, Array<{ title: string; script: string }>> = {
  1: [
    {
      title: 'Hát múa bài "Lớp chúng ta đoàn kết"',
      script:
        '– GV: Mở nhạc và bắt nhịp cho cả lớp hát kết hợp vỗ tay, vẫy tay chào bạn ngồi cạnh theo bài "Lớp chúng ta đoàn kết".\n+ HS: Hát to, mỉm cười, vẫy tay thân thiện với bạn bên cạnh.',
    },
    {
      title: 'Trò chơi vận động "Nghe hiệu lệnh – Làm theo cô"',
      script:
        '– GV: Tổ chức trò chơi ngắn "Nghe hiệu lệnh – Làm theo cô": Khi GV hô "Ngồi ngay ngắn!", "Giơ tay đẹp!", "Nhìn cô mỉm cười!", HS thực hiện nhanh nhẹn và vui vẻ.\n+ HS: Lắng nghe hiệu lệnh và thực hiện đồng loạt động tác đẹp mắt.',
    },
  ],
  2: [
    {
      title: 'Trò chơi "Gương mặt cảm xúc"',
      script:
        '– GV: Nêu nhanh 3 từ khóa cảm xúc ("Vui vẻ", "Ngạc nhiên", "Bình tĩnh hít thở sâu"), mời HS thể hiện nét mặt tương ứng tại chỗ.\n+ HS: Thể hiện biểu cảm khuôn mặt sinh động và mỉm cười với bạn.',
    },
    {
      title: 'Hát tập thể bài "Cả nhà thương nhau"',
      script:
        '– GV: Bắt nhịp cho cả lớp hát và làm động tác trái tim theo bài "Cả nhà thương nhau".\n+ HS: Hát vui tươi, vỗ tay theo nhịp và lắc lư nhẹ theo giai điệu.',
    },
  ],
  3: [
    {
      title: 'Hát vận động bài "Tìm bạn thân"',
      script:
        '– GV: Tổ chức cho cả lớp hát bài "Tìm bạn thân" và quay sang đập tay nhẹ nhàng với bạn cùng bàn.\n+ HS: Hát hồn nhiên, đập tay thân thiện với bạn ngồi cạnh.',
    },
    {
      title: 'Hát tập thể bài "Em yêu trường em"',
      script:
        '– GV: Bắt nhịp bài hát "Em yêu trường em" để tạo không khí vui tươi, gắn bó với thầy cô và lớp học.\n+ HS: Hát đồng thanh rộn ràng và vỗ tay theo nhịp.',
    },
  ],
  4: [
    {
      title: 'Trò chơi "Đèn hiệu an toàn"',
      script:
        '– GV: Nêu nhanh một số hành động vui chơi ("Chạy đuổi ở cầu thang", "Chơi nhảy dây ở sân trường", "Leo trèo bàn ghế"); HS giơ tay chữ O (an toàn) hoặc khoanh tay chữ X (nguy hiểm).\n+ HS: Phản xạ nhanh, đồng thanh giải thích ngắn gọn lựa chọn của mình.',
    },
    {
      title: 'Trò chơi phản xạ "Dừng lại – Quan sát"',
      script:
        '– GV: Cho HS vỗ tay theo nhịp vỗ của GV; khi GV giơ bảng đỏ "Dừng lại", cả lớp dừng ngay và giữ im lặng 3 giây để rèn sự tập trung và an toàn.\n+ HS: Tập trung quan sát tín hiệu và dừng đúng lúc.',
    },
  ],
  5: [
    {
      title: 'Vận động theo nhịp bài "Khỏe vì nước – Rửa tay sạch"',
      script:
        '– GV: Hướng dẫn HS đứng tại chỗ làm các động tác mô phỏng vươn vai, chà lòng bàn tay và xoay cổ tay theo nhịp đếm 1–2–3–4.\n+ HS: Hào hứng vận động nhẹ nhàng cùng cô và các bạn.',
    },
    {
      title: 'Đố vui ngắn về thói quen chăm sóc bản thân',
      script:
        '– GV: Đọc 2 câu đố ngắn vui nhộn về chiếc bàn chải đánh răng và chiếc áo ấm mùa đông để HS đoán nhanh.\n+ HS: Giơ tay hào hứng trả lời câu đố.',
    },
  ],
  6: [
    {
      title: 'Hát vận động bài "Sắp đến Tết rồi"',
      script:
        '– GV: Mở nhạc và bắt nhịp bài "Sắp đến Tết rồi" để cả lớp hát và vỗ tay chào đón không khí mùa xuân.\n+ HS: Hát vui vẻ, nét mặt rạng rỡ theo giai điệu bài hát.',
    },
    {
      title: 'Trò chơi "Truyền bao lì xì nói lời hay"',
      script:
        '– GV: Cho HS truyền nhanh phong bao lì xì giấy đỏ theo tiếng vỗ tay; khi tiếng vỗ tay dừng, bạn cầm phong bao đứng lên nói một lời chúc vui vẻ với cả lớp.\n+ HS: Truyền phong bao nhẹ nhàng và chúc mừng các bạn tự tin.',
    },
  ],
  7: [
    {
      title: 'Trò chơi "Gặp gỡ thân thiện"',
      script:
        '– GV: Khi GV gõ thước nhịp 1–2–3, mỗi HS quay sang bắt tay hoặc khoanh tay chào lịch sự một bạn ngồi cạnh.\n+ HS: Thực hiện lời chào lễ phép, tươi cười với bạn.',
    },
    {
      title: 'Hát tập thể bài "Em làm kế hoạch nhỏ"',
      script:
        '– GV: Bắt nhịp cho cả lớp hát và vỗ tay đều theo bài hát về tuổi nhỏ làm việc nhỏ.\n+ HS: Hát đều nhịp và hứng thú tham gia.',
    },
  ],
  8: [
    {
      title: 'Hát và múa phụ họa bài "Quê hương tươi đẹp"',
      script:
        '– GV: Hướng dẫn HS hát bài "Quê hương tươi đẹp" kết hợp động tác nghiêng người, đưa tay nhịp nhàng.\n+ HS: Hát vui tươi, biểu diễn động tác mềm mại theo nhịp.',
    },
    {
      title: 'Trò chơi "Nghe mô tả – Đoán cảnh đẹp"',
      script:
        '– GV: Mô tả ngắn 2 cảnh đẹp quen thuộc (hàng cây xanh rợp bóng sân trường; vườn hoa rực rỡ sắc màu trong công viên) để HS đoán tên địa điểm.\n+ HS: Chú ý lắng nghe và giơ tay đoán nhanh.',
    },
  ],
  9: [
    {
      title: 'Hát tập thể bài "Em yêu cây xanh"',
      script:
        '– GV: Bắt nhịp cho cả lớp hát bài "Em yêu cây xanh" và giơ hai tay làm cành cây đung đưa theo gió.\n+ HS: Hát rộn ràng và làm động tác minh họa vui vẻ.',
    },
    {
      title: 'Trò chơi nhanh "Tắt đèn – Khóa nước"',
      script:
        '– GV: Nêu tình huống ("Rửa tay xong ở bồn nước", "Ra khỏi phòng học khi trời sáng"); HS đồng loạt làm động tác xoay khóa vòi nước hoặc tắt công tắc tượng trưng.\n+ HS: Thực hiện động tác nhanh nhẹn, đồng thanh nhắc khẩu hiệu tiết kiệm.',
    },
  ],
};

function cleanShlDisplayTitle(rawShlTitle: string, week: number): string {
  let clean = String(rawShlTitle || '').trim();
  clean = clean
    .replace(/^sinh\s*hoạt\s*lớp\s*[:–-]?\s*/i, '')
    .replace(/^sơ\s*kết\s*tuần\s*\d+\s*[:–-]?\s*/i, '')
    .replace(/^tuần\s*\d+\s*[:–-]?\s*/i, '')
    .trim();
  if (!clean) {
    clean = `Sinh hoạt theo chủ đề tuần ${week}`;
  }
  return clean;
}

export function isGrade1ShlRequest(params: {
  grade?: number | string;
  subject?: string;
  topic?: string;
  message?: string;
  hdtnType?: string;
}): boolean {
  if (Number(params.grade || 1) !== 1) return false;
  const s = String(params.subject || '').toLowerCase();
  if (!s.includes('hoạt động trải nghiệm') && !s.includes('hđtn')) return false;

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

export function buildGrade1ShlWeekEnrichment(
  weekInput?: number | string,
  topic?: string,
  message?: string,
  approvedDbRecord?: Grade1ShlApprovedDbRecord | null
): Grade1ShlWeekEnrichment {
  const explicitWeekMatch = `${topic || ''} ${message || ''}`.match(/tuần\s*(\d{1,2})/i);
  const numericWeekInput = Number(weekInput);
  const explicitWeekNum = explicitWeekMatch
    ? Math.min(35, Math.max(1, Number(explicitWeekMatch[1])))
    : Number.isFinite(numericWeekInput) && numericWeekInput >= 1 && numericWeekInput <= 35
    ? numericWeekInput
    : 0;
  const spec = explicitWeekNum
    ? HDTN_GRADE1_KNTT_WEEKS.find((item) => item.week === explicitWeekNum) ||
      resolveGrade1HdtnLesson({
        week: explicitWeekNum,
        topic,
        message,
        hdtnType: 'shl',
      })
    : resolveGrade1HdtnLesson({
        week: weekInput,
        topic,
        message,
        hdtnType: 'shl',
      });
  const w = spec.week;
  const verifiedOverride = GRADE1_SHL_VERIFIED_SGV_OVERRIDES[w];
  const validTeacherDbRecord =
    approvedDbRecord &&
    !String(approvedDbRecord.id || '').endsWith('-initial') &&
    !String(approvedDbRecord.fileHash || '').endsWith('-initial') &&
    (approvedDbRecord.status === 'approved' || approvedDbRecord.approvalStatus === 'approved' || Boolean(approvedDbRecord.activityContent || approvedDbRecord.stepsProcedure))
      ? approvedDbRecord
      : null;

  const isEarlyYearWeek = w >= 1 && w <= 4;
  const isThemeAssessmentWeek = GRADE1_SHL_THEME_ASSESSMENT_WEEKS.has(w);
  const hasCraftOrPracticeSafety = GRADE1_SHL_CRAFT_SAFETY_WEEKS.has(w);

  const themeWarmups = WARMUP_ROTATION_BY_THEME[spec.themeNumber] || WARMUP_ROTATION_BY_THEME[1];
  const fallbackWarmup = themeWarmups[(w - 1) % themeWarmups.length];
  const warmupVariant = verifiedOverride?.warmup || fallbackWarmup;
  const positiveEvaluationTool = POSITIVE_EVALUATION_TOOLS[(w - 1) % POSITIVE_EVALUATION_TOOLS.length];
  const topicCleanTitle = verifiedOverride
    ? verifiedOverride.topicTitle
    : validTeacherDbRecord?.activityTitle
    ? cleanShlDisplayTitle(validTeacherDbRecord.activityTitle, w)
    : cleanShlDisplayTitle(spec.shlTitle, w);

  if (verifiedOverride) {
    return {
      spec: {
        ...spec,
        shlTitle: verifiedOverride.topicTitle,
        shlTopicActivity: verifiedOverride.subActivities.map((s) => `${s.title}: ${s.step2Action}`).join(' | '),
        shlChot: verifiedOverride.shlChot,
      },
      isVerifiedFromSgvPage: true,
      sgvPageNote: verifiedOverride.sgvPages,
      verifiedRequiredKeywords: verifiedOverride.requiredKeywords,
      isEarlyYearWeek,
      isThemeAssessmentWeek: true,
      hasCraftOrPracticeSafety,
      warmupActivityTitle: warmupVariant.title,
      warmupDetails: warmupVariant.script,
      positiveEvaluationTool,
      topicCleanTitle: verifiedOverride.topicTitle,
      subActivities: verifiedOverride.subActivities,
      teacherEquipment: verifiedOverride.teacherEquipment,
      studentEquipment: verifiedOverride.studentEquipment,
      assessmentSelfCriteria: verifiedOverride.assessmentSelfCriteria,
      assessmentGroupCriteria: verifiedOverride.assessmentGroupCriteria,
      assessmentTeacherNote: verifiedOverride.assessmentTeacherNote,
      homeApplicationTask: verifiedOverride.homeApplicationTask,
      closingSlogan: verifiedOverride.closingSlogan,
    };
  }

  // Phân tách tiểu hoạt động cụ thể cho Hoạt động 3 theo đúng nội dung SGV từng tuần
  let subActivities: Grade1ShlWeekEnrichment['subActivities'];

  if (w === 1) {
    subActivities = [
      {
        title: '3.1. Hoạt động 1: Chia sẻ về trường, lớp và những người bạn mới quen',
        time: '10 phút',
        goal: 'HS nhớ được tên trường, tên lớp, tên cô giáo và mạnh dạn kể về một vài bạn mới đã làm quen trong tuần đầu tiên.',
        step1Task:
          '– GV: Giới thiệu nội dung sinh hoạt "Chia sẻ về trường, lớp và những người bạn mới quen"; nêu 2 câu hỏi gợi ý đơn giản trên bảng: "Con đã làm quen được với những bạn nào?", "Con thích điều gì nhất ở lớp 1 của mình?".',
        step2Action:
          '– GV: Hướng dẫn HS quay thành nhóm 4 người tại bàn học, lần lượt từng bạn nói 1–2 câu giới thiệu người bạn mới quen và điều mình thích ở lớp; GV đi từng bàn lắng nghe, khích lệ những em còn rụt rè bằng câu gợi ý đầu câu.',
        step3Share:
          '– GV: Mời đại diện 3–4 bạn xung phong chia sẻ trước lớp; hướng dẫn cả lớp ngồi ngay ngắn, nhìn về phía bạn đang nói và vỗ tay khích lệ sau mỗi lượt chia sẻ.',
        step4Feedback:
          '– GV: Khen ngợi sự mạnh dạn, giọng nói rõ ràng của HS và nhắc cả lớp ghi nhớ tên bạn bè trong tổ để cùng giúp đỡ nhau.',
        chot: '– GV chốt: Tuần đầu tiên đi học lớp 1, các con đã biết tên trường, tên lớp và làm quen thêm nhiều bạn mới rất đáng khen.',
        differentiationHint: 'Với HS còn rụt rè, GV mỉm cười đứng cạnh và gợi ý mở đầu câu ("Bạn mới của con tên là..."); với HS mạnh dạn, khuyến khích nói thêm một sở thích của bạn.',
      },
      {
        title: '3.2. Hoạt động 2: Hát múa tập thể bài "Tìm bạn thân"',
        time: '7 phút',
        goal: 'Tạo sự gắn bó vui tươi giữa các thành viên mới trong lớp thông qua bài hát vận động.',
        step1Task:
          '– GV: Giới thiệu bài hát "Tìm bạn thân" và hướng dẫn 2 động tác đơn giản đi kèm (vỗ tay theo nhịp, vẫy tay nắm nhẹ tay bạn ngồi cạnh).',
        step2Action:
          '– GV: Hát mẫu câu đầu chậm rãi rồi bắt nhịp cho cả lớp hát và làm động tác cùng nhau theo nhóm bàn.',
        step3Share:
          '– GV: Mời 1–2 nhóm bàn lên phía trước lớp biểu diễn tự nhiên để các bạn cùng vỗ tay hưởng ứng.',
        step4Feedback:
          '– GV: Nhận xét tinh thần vui tươi, hòa đồng của cả lớp khi cùng hát múa.',
        chot: `– GV chốt: ${spec.shlChot}`,
        differentiationHint: 'HS chưa thuộc lời có thể vỗ tay đều nhịp và mỉm cười hòa cùng các bạn.',
      },
    ];
  } else if (w === 2) {
    subActivities = [
      {
        title: '3.1. Hoạt động 1: Bình chọn quy ước lớp học "3 điều em nhớ"',
        time: '10 phút',
        goal: 'HS nhận biết và thống nhất các quy ước nề nếp trong giờ học (ngồi ngay ngắn, giơ tay phát biểu, lắng nghe bạn nói).',
        step1Task:
          '– GV: Treo 3 bức tranh/biểu tượng quy ước lớp học (Ngồi đẹp – Giơ tay đẹp – Lắng nghe bạn nói) và nêu nhiệm vụ để HS quan sát, chọn biểu tượng đúng khi ngồi học.',
        step2Action:
          '– GV: Tổ chức thảo luận cặp đôi nhanh: Hai bạn cùng chỉ vào biểu tượng và nhắc nhau cách ngồi thẳng lưng, đặt tay ngay ngắn, giơ tay đúng cách khi muốn phát biểu.',
        step3Share:
          '– GV: Mời một số cặp lên làm mẫu tư thế ngồi học và giơ tay phát biểu trước lớp; cả lớp giơ thẻ mặt cười đồng tình.',
        step4Feedback:
          '– GV: Khen ngợi những tư thế chuẩn xác và sửa nhẹ tay cầm, dáng ngồi cho các bạn còn lúng túng.',
        chot: '– GV chốt: Ba quy ước Ngồi đẹp – Giơ tay đẹp – Lắng nghe bạn sẽ giúp giờ học của lớp mình luôn trật tự và vui vẻ.',
        differentiationHint: 'HS cần hỗ trợ quan sát trực tiếp bạn bên cạnh làm mẫu để điều chỉnh tư thế ngồi.',
      },
      {
        title: '3.2. Hoạt động 2: Trò chơi rèn nề nếp "Ai ngồi học ngoan"',
        time: '7 phút',
        goal: 'Củng cố phản xạ giữ trật tự và thực hiện quy ước lớp học qua trò chơi thi đua nhẹ nhàng.',
        step1Task:
          '– GV: Phổ biến luật chơi "Ai ngồi học ngoan": Khi GV gõ thước 2 tiếng "cốc, cốc" và nêu tình huống ("Chuẩn bị nghe giảng!", "Bạn đang phát biểu!"), các tổ đồng loạt thể hiện tư thế đúng.',
        step2Action:
          '– GV: Cho các tổ chơi thử 1 lượt, sau đó thực hiện 3 lượt chính thức với tốc độ vừa phải.',
        step3Share:
          '– GV: Mời tổ trưởng nêu cảm nhận xem tổ bạn ngồi bên cạnh đã thực hiện đẹp nhất ở điểm nào.',
        step4Feedback:
          '– GV: Biểu dương tất cả các tổ đều giữ được nề nếp gọn gàng, mắt hướng lên bảng.',
        chot: `– GV chốt: ${spec.shlChot}`,
        differentiationHint: 'GV chú ý quan sát nhẹ nhàng các em hay xao nhãng, dùng ánh mắt nhắc khéo để các em hòa nhịp cùng tổ.',
      },
    ];
  } else if (w === 3) {
    subActivities = [
      {
        title: '3.1. Hoạt động 1: Làm quen với sinh hoạt Sao Nhi đồng của tổ',
        time: '10 phút',
        goal: 'HS biết tên Sao Nhi đồng của nhóm/tổ mình và hiểu ý nghĩa thi đua chăm ngoan, đoàn kết.',
        step1Task:
          '– GV: Giới thiệu ý nghĩa của Sao Nhi đồng đối với học sinh lớp 1 và gắn bảng tên các Sao Nhi đồng (Sao Chăm ngoan, Sao Đoàn kết, Sao Thật thà, Sao Vui vẻ...) cho từng tổ.',
        step2Action:
          '– GV: Hướng dẫn các tổ thảo luận nhanh dưới sự điều phối của GV để nhớ tên Sao của tổ mình và nêu 1 việc tốt mà Sao mình sẽ cố gắng thực hiện.',
        step3Share:
          '– GV: Mời đại diện từng tổ đứng dậy hô to tên Sao của tổ mình kèm 1 lời hứa đơn giản, rõ lời.',
        step4Feedback:
          '– GV: Nhận xét thái độ hào hứng và khuyến khích các bạn gắn bó, giúp đỡ nhau trong Sao của mình.',
        chot: '– GV chốt: Mỗi tổ là một Sao Nhi đồng gắn kết; bạn nào chăm ngoan, thân thiện đều góp niềm vui cho Sao của mình.',
        differentiationHint: 'GV hướng dẫn trực tiếp từng bước cho các bạn còn bỡ ngỡ khi đọc tên Sao.',
      },
      {
        title: '3.2. Hoạt động 2: Tập hát bài "Nhanh bước nhanh nhi đồng" và đọc lời hứa nhi đồng',
        time: '7 phút',
        goal: 'HS bước đầu thuộc giai điệu vui tươi và cảm nhận niềm tự hào là nhi đồng chăm ngoan.',
        step1Task:
          '– GV: Hát mẫu hoặc mở nhạc bài "Nhanh bước nhanh nhi đồng", hướng dẫn HS vỗ tay theo nhịp 2/4.',
        step2Action:
          '– GV: Bắt nhịp cho cả lớp hát từng câu ngắn rồi ghép cả đoạn, kết hợp đọc đồng thanh ngắn gọn "Nhi đồng chăm ngoan – Học tốt, vui chơi an toàn!".',
        step3Share:
          '– GV: Mời 1–2 Sao Nhi đồng đứng tại chỗ hát và đọc lại lời hứa trước lớp.',
        step4Feedback:
          '– GV: Khen ngợi sự tự tin, giọng hát đều và rõ của các Sao.',
        chot: `– GV chốt: ${spec.shlChot}`,
        differentiationHint: 'HS chưa nhớ hết lời bài hát có thể vỗ tay theo nhịp cùng tổ và hô câu khẩu hiệu cuối.',
      },
    ];
  } else if (w === 4 || w === 7 || w === 11 || w === 12 || w === 28 || w === 33) {
    // Các tuần có làm thiệp / tô màu / vẽ / trưng bày sản phẩm theo SGV
    subActivities = [
      {
        title: `3.1. Hoạt động 1: Thực hành sáng tạo – ${topicCleanTitle}`,
        time: '11 phút',
        goal: `HS tự tay thực hiện sản phẩm nhỏ phù hợp lứa tuổi gắn với nội dung "${topicCleanTitle}" và giữ an toàn đồ dùng.`,
        step1Task:
          `– GV: Nêu yêu cầu và giới thiệu mẫu minh họa đơn giản cho nội dung "${spec.shlTopicActivity}"; nhắc HS quy tắc an toàn khi dùng bút màu, giấy màu hoặc hồ dán (không đưa bút vào miệng, giữ bàn ghế sạch, bỏ vụn giấy gọn vào góc bàn).`,
        step2Action:
          '– GV: Tổ chức cho HS thực hiện cá nhân hoặc theo cặp đôi tại bàn; GV đi từng dãy quan sát, hướng dẫn HS cách cầm bút, phối màu tươi sáng hoặc viết/nói lời chúc ngắn gọn.',
        step3Share:
          '– GV: Mời HS đặt sản phẩm lên bàn hoặc gắn lên bảng trưng bày của tổ để bạn cùng xem.',
        step4Feedback:
          '– GV: Nhận xét nhẹ nhàng nét vẽ, màu sắc và ý nghĩa tình cảm trong sản phẩm của các em, nhắc dọn gọn đồ dùng sau khi hoàn thành.',
        chot: '– GV chốt: Sản phẩm tự tay các con làm dù đơn giản nhưng chứa đựng tình cảm chân thành rất đáng quý.',
        differentiationHint: 'Với HS thao tác chậm, GV gợi ý chọn mẫu hình đơn giản và khuyến khích hoàn thành phần cốt lõi gọn đẹp; HS làm nhanh có thể trang trí thêm viền hoặc tập câu giới thiệu ngắn.',
      },
      {
        title: '3.2. Hoạt động 2: Trưng bày sản phẩm và chia sẻ cảm xúc',
        time: '6 phút',
        goal: 'HS mạnh dạn nói 1–2 câu giới thiệu sản phẩm của mình và khen bạn bằng lời nói thân thiện.',
        step1Task:
          '– GV: Hướng dẫn mẫu câu giới thiệu ngắn cho HS lớp 1: "Đây là... của con. Con muốn gửi tặng/chia sẻ tới...".',
        step2Action:
          '– GV: Cho HS trao đổi cặp đôi, tập giới thiệu sản phẩm của mình cho bạn nghe.',
        step3Share:
          '– GV: Mời 3–4 HS mang sản phẩm lên trước lớp giới thiệu; các bạn lắng nghe và vỗ tay chúc mừng.',
        step4Feedback:
          '– GV: Khen ngợi tinh thần chăm chút, biết lắng nghe và trân trọng sản phẩm của bạn.',
        chot: `– GV chốt: ${spec.shlChot}`,
        differentiationHint: 'GV gợi ý mở đầu câu cho HS rụt rè để em tự tin nói trọn một câu trước lớp.',
      },
    ];
  } else {
    // Phân tách linh hoạt 2 tiểu hoạt động chuẩn SGV cho các tuần còn lại (tuần chia sẻ + trò chơi/thực hành/biểu diễn)
    const needsTwoSub =
      spec.shlTopicActivity.length > 75 ||
      /và|cùng|hát|trò chơi|sắm vai|thực hành|tưới|kiểm tra|phân công|bình chọn/i.test(spec.shlTopicActivity);

    if (needsTwoSub) {
      subActivities = [
        {
          title: `3.1. Hoạt động 1: Trao đổi, chia sẻ – ${topicCleanTitle}`,
          time: '9 phút',
          goal: `HS bước đầu nhớ lại và chia sẻ được trải nghiệm, hiểu biết của bản thân gắn với "${topicCleanTitle}".`,
          step1Task:
            `– GV: Giới thiệu nội dung sinh hoạt "${topicCleanTitle}" gắn với ${spec.themeTitle}; đặt 2 câu hỏi gợi mở ngắn gọn, gần gũi với lứa tuổi lớp 1 để HS suy nghĩ và nhớ lại việc mình đã thực hiện trong tuần.`,
          step2Action:
            `– GV: Tổ chức cho HS thảo luận theo cặp đôi hoặc nhóm 4 người tại bàn về nội dung: ${spec.shlTopicActivity} GV đến các nhóm lắng nghe, gợi mở thêm bằng câu hỏi ngắn khi các em lúng túng.`,
          step3Share:
            '– GV: Mời đại diện 3–4 cặp/nhóm chia sẻ trước lớp; hướng dẫn cả lớp lắng nghe và giơ tay bổ sung ý kiến.',
          step4Feedback:
            '– GV: Khen ngợi sự trung thực, tự tin chia sẻ của HS và nhấn mạnh những hành vi, thái độ đẹp phù hợp chủ đề tuần.',
          chot: `– GV chốt: Những chia sẻ chân thật của các con cho thấy lớp mình đã biết quan tâm và thực hành tốt nội dung của ${spec.themeTitle}.`,
          differentiationHint: 'HS còn nhút nhát có thể trả lời 1 câu ngắn theo gợi ý của GV; HS nhanh nhẹn chia sẻ thêm cảm xúc hoặc lí do.',
        },
        {
          title: `3.2. Hoạt động 2: Thực hành trải nghiệm theo chủ đề tuần ${w}`,
          time: '8 phút',
          goal: `HS được thực hành trực tiếp thông qua sắm vai, trò chơi hoặc hành động cụ thể gắn với chủ đề tuần ${w} (${spec.lessonTitle}).`,
          step1Task:
            `– GV: Nêu rõ nhiệm vụ thực hành / luật chơi gắn trực tiếp với "${topicCleanTitle}" (quy định hiệu lệnh bắt đầu – kết thúc rõ ràng, an toàn trong lớp học${hasCraftOrPracticeSafety ? ', lưu ý giữ vệ sinh và sử dụng đồ dùng cẩn thận' : ''}).`,
          step2Action:
            `– GV: Điều hành cả lớp thực hiện theo từng tổ hoặc cặp đôi theo khung gợi ý tham khảo: ${spec.shlTopicActivity} GV quan sát, hướng dẫn thao tác và khích lệ các tổ phối hợp nhịp nhàng.`,
          step3Share:
            '– GV: Mời 1–2 nhóm hoặc đại diện tổ trình bày/làm mẫu kết quả thực hành trước lớp; các bạn khác quan sát và nêu điều mình thích ở nhóm bạn.',
          step4Feedback:
            '– GV: Nhận xét thái độ hợp tác, tinh thần vui tươi, tự giác của từng tổ và nhắc nhở giữ gìn nề nếp gọn gàng sau hoạt động.',
          chot: `– GV chốt: ${spec.shlChot}`,
          differentiationHint: 'GV ưu tiên ghép cặp hỗ trợ nhẹ nhàng để mọi HS đều được thực hành trực tiếp một phần việc vừa sức.',
        },
      ];
    } else {
      subActivities = [
        {
          title: `3.1. Hoạt động 1: ${topicCleanTitle}`,
          time: '17 phút',
          goal: `HS tham gia chia sẻ và thực hành trọn vẹn nội dung "${topicCleanTitle}" gắn với chủ đề tuần ${w} (${spec.lessonTitle}).`,
          step1Task:
            `– GV: Giới thiệu chủ đề sinh hoạt tuần ${w}: "${topicCleanTitle}"; nêu rõ nhiệm vụ và cách thức tham gia để mọi HS đều hiểu và thực hiện được.`,
          step2Action:
            `– GV: Tổ chức hoạt động theo nhóm tổ/cặp đôi theo khung gợi ý tham khảo: ${spec.shlTopicActivity} GV đi quanh lớp quan sát, động viên và hỗ trợ kịp thời cho các em.`,
          step3Share:
            '– GV: Mời đại diện các tổ lần lượt chia sẻ, thực hành hoặc trình bày trước lớp; cả lớp lắng nghe, cổ vũ thân thiện.',
          step4Feedback:
            '– GV: Nhận xét cụ thể từng phần trình bày, khen ngợi sự cố gắng và kết nối với sinh hoạt hằng ngày của HS ở trường và ở nhà.',
          chot: `– GV chốt: ${spec.shlChot}`,
          differentiationHint: 'GV đặt câu hỏi mở đầu ngắn cho bạn rụt rè và gợi ý mở rộng nhẹ cho bạn nói tốt.',
        },
      ];
    }
  }

  const teacherEquipment = [
    `SGK, SGV Hoạt động trải nghiệm 1 – Kết nối tri thức với cuộc sống (Tuần ${w}).`,
    `Bảng theo dõi thi đua tuần và thẻ/biểu tượng "${positiveEvaluationTool}".`,
    `Nhạc/bài hát hoặc thẻ hình phục vụ hoạt động "${warmupVariant.title}" và nội dung "${topicCleanTitle}".`,
  ];
  if (hasCraftOrPracticeSafety) {
    teacherEquipment.push('Giấy màu, bút màu hoặc vật liệu thực hành mẫu (kèm nhắc nhở HS sử dụng an toàn, giữ vệ sinh).');
  }

  const studentEquipment = [
    'SGK Hoạt động trải nghiệm 1, trang phục gọn gàng theo quy định.',
  ];
  if (hasCraftOrPracticeSafety) {
    studentEquipment.push('Bút chì màu, giấy vẽ hoặc đồ dùng thực hành cá nhân gọn gàng, an toàn.');
  }

  const homeApplicationTask =
    spec.hdgdtcdApply ||
    'Về nhà thực hiện 1 việc làm nhỏ vừa sức gắn với chủ đề tuần và kể lại cho bố mẹ nghe.';
  const closingSlogan =
    spec.themeNumber <= 3
      ? 'Lớp 1 chăm ngoan – Đi học vui vẻ – Bạn bè đoàn kết!'
      : spec.themeNumber <= 6
      ? 'An toàn mỗi ngày – Chăm sóc bản thân – Vui khỏe chăm ngoan!'
      : 'Yêu thương sẻ chia – Giữ gìn xanh sạch – Thi đua học tốt!';

  const effectiveShlSummary = validTeacherDbRecord
    ? validTeacherDbRecord.activityContent || validTeacherDbRecord.stepsProcedure || spec.shlTopicActivity
    : spec.shlTopicActivity;

  return {
    spec: validTeacherDbRecord
      ? {
          ...spec,
          shlTitle: topicCleanTitle,
          shlTopicActivity: effectiveShlSummary,
        }
      : spec,
    isVerifiedFromSgvPage: Boolean(validTeacherDbRecord),
    sgvPageNote: validTeacherDbRecord
      ? `Hồ sơ SGV do giáo viên tải lên: ${validTeacherDbRecord.sourceFileName || validTeacherDbRecord.activityTitle || 'Tài liệu đã phê duyệt'}`
      : undefined,
    isEarlyYearWeek,
    isThemeAssessmentWeek,
    hasCraftOrPracticeSafety,
    warmupActivityTitle: warmupVariant.title,
    warmupDetails: warmupVariant.script,
    positiveEvaluationTool,
    topicCleanTitle,
    subActivities,
    teacherEquipment,
    studentEquipment,
    homeApplicationTask,
    closingSlogan,
  };
}

export function buildGrade1ShlPromptContext(options: {
  week?: number | string;
  topic?: string;
  message?: string;
  hasUploadedImages?: boolean;
  includeHskt?: boolean;
  includeIntegration?: boolean;
  approvedDbRecord?: Grade1ShlApprovedDbRecord | null;
}): string {
  const enrichment = buildGrade1ShlWeekEnrichment(
    options.week,
    options.topic,
    options.message,
    options.approvedDbRecord
  );
  const { spec } = enrichment;
  const subListText = enrichment.isVerifiedFromSgvPage
    ? enrichment.subActivities
        .map(
          (sa) =>
            `   * ${sa.title} (${sa.time})\n` +
            `     - Yêu cầu & trình tự SGV: ${sa.step1Task.replace(/^– GV:\s*/, '')}\n` +
            `     - Tổ chức thực hiện: ${sa.step2Action.replace(/^– GV:\s*/, '')}\n` +
            `     - Chia sẻ & nhận xét/dặn dò SGV: ${sa.step4Feedback.replace(/^– GV:\s*/, '')}`
        )
        .join('\n')
    : '';

  const isStrictlyVerified = enrichment.isVerifiedFromSgvPage && !options.hasUploadedImages;
  const sourceSectionHeader = options.hasUploadedImages
    ? 'GIÁO VIÊN ĐÃ ĐÍNH KÈM ẢNH / TÀI LIỆU SGV TRỰC TIẾP (ƯU TIÊN TUYỆT ĐỐI 100% THEO TÀI LIỆU ĐÍNH KÈM):'
    : enrichment.isVerifiedFromSgvPage
    ? `NGUỒN SGV ĐÃ ĐỐI CHIẾU TRỰC TIẾP (${enrichment.sgvPageNote || `SGV ${HDTN_GRADE1_SGV_ID}`}):`
    : `THÔNG TIN CHƯƠNG TRÌNH ĐÃ XÁC THỰC TUẦN ${spec.week} (CHƯA CÓ TRANG SGV IN TRONG KHO NỘI BỘ):`;

  const sgvVerificationInstruction = options.hasUploadedImages
    ? `- BẮT BUỘC ĐỌC TRỰC TIẾP TỪNG DÒNG trên ảnh/PDF SGV giáo viên vừa đính kèm (tên mục a, b, bảng kiểm, Nhận xét dặn dò, ĐÁNH GIÁ, Lưu ý, tiêu chí đánh giá). TUYỆT ĐỐI bám 100% theo tài liệu đính kèm của giáo viên; không tự bịa nội dung khác.`
    : enrichment.isVerifiedFromSgvPage
    ? `- ĐÃ ĐỐI CHIẾU TRỰC TIẾP TRANG SGV: Bắt buộc giữ đúng 100% tên các tiểu mục (3.1, 3.2), đầy đủ trình tự thao tác/bảng kiểm/nhận xét dặn dò trong SGV và toàn bộ tiêu chí ĐÁNH GIÁ bên dưới, không thay bằng nội dung khác.${
        enrichment.assessmentSelfCriteria?.length
          ? `\n- Tiêu chí ĐÁNH GIÁ bắt buộc theo SGV:\n  + Cá nhân tự đánh giá (3 mức Tốt – Đạt – Cần cố gắng):\n${enrichment.assessmentSelfCriteria
              .map((c) => `    • ${c}`)
              .join('\n')}${
              enrichment.assessmentGroupCriteria?.length
                ? `\n  + Đánh giá theo tổ/nhóm:\n${enrichment.assessmentGroupCriteria.map((c) => `    • ${c}`).join('\n')}`
                : ''
            }`
          : ''
      }`
    : `- NGUYÊN TẮC BẮT BUỘC VỀ NGUỒN (MỤC B.5): Kho nội bộ chưa đối chiếu trang SGV in trực tiếp cho Tuần ${spec.week}. Hãy dựa chính xác vào **Sách giáo viên Hoạt động trải nghiệm 1 (Kết nối tri thức với cuộc sống) – Tuần ${spec.week} (${spec.lessonTitle})** để xác định đúng tên chủ đề Sinh hoạt lớp, đúng các tiểu hoạt động (a, b, bảng kiểm, trò chơi, thực hành, Nhận xét/dặn dò nếu có) và mục ĐÁNH GIÁ (nếu SGV tuần ${spec.week} có ĐÁNH GIÁ 3 mức Tốt – Đạt – Cần cố gắng thì phải trình bày đầy đủ). Tuyệt đối KHÔNG lấy nhầm nội dung của tuần khác và KHÔNG tự bịa tên bài hát/trò chơi/tranh/tình huống rồi gán là nguyên văn SGV. Trong lời nhắn chat ("reply"), thông báo nhẹ nhàng cho giáo viên biết nếu cần khóa nguyên văn 100% từng câu chữ theo trang in SGV Tuần ${spec.week}, giáo viên có thể gửi ảnh chụp trang SGV Tuần ${spec.week}.`;

  const verifiedOnlyBlock = isStrictlyVerified
    ? `- Tên nội dung Sinh hoạt lớp (đã đối chiếu SGV): ${enrichment.topicCleanTitle}
- Yêu cầu cần đạt cốt lõi tuần ${spec.week}:
${spec.yccd.map((y) => `  + ${y}`).join('\n')}
- Nội dung sinh hoạt theo chủ đề SGV: ${spec.shlTopicActivity}
- Câu chốt định hướng: ${spec.shlChot}
- Phân tách Hoạt động 3 (bắt buộc đúng cấu trúc 3.1 / 3.2 và đủ 4 bước trong mỗi mục):
${subListText}`
    : `- Tên bài học gắn với tuần ${spec.week}: ${spec.lessonTitle} (tự xác định tên nội dung Sinh hoạt lớp chính xác theo SGV Tuần ${spec.week}${options.hasUploadedImages ? ' / tài liệu giáo viên đính kèm' : ''}; không đặt tên chung chung).
- Yêu cầu cần đạt cốt lõi tuần ${spec.week}:
${spec.yccd.map((y) => `  + ${y}`).join('\n')}
- Phân tách Hoạt động 3: Chia thành 3.1. Hoạt động 1: [Tên đúng theo SGV Tuần ${spec.week}] (và 3.2. Hoạt động 2: [Tên đúng theo SGV Tuần ${spec.week}] nếu SGV tuần ${spec.week} có 2 nội dung rõ rệt; tổng thời lượng Hoạt động 3 khoảng 17 phút, mỗi tiểu hoạt động đủ 4 bước Bước 1..Bước 4 + – GV chốt:). Nếu SGV có bảng kiểm hoặc danh sách hành vi nhiều mục, trình bày đầy đủ dưới dạng danh sách gạch đầu dòng trong nội dung hướng dẫn, KHÔNG dùng bảng 2 cột.`;

  const act3TotalTimeHint = isStrictlyVerified
    ? enrichment.subActivities.reduce((s, a) => s + (parseInt(a.time, 10) || 0), 0) || 17
    : 17;

  return `
${HDTN_GRADE1_SHL_MASTER_SYSTEM_PROMPT}

================================================================================
${sourceSectionHeader}
================================================================================
- Môn: Hoạt động trải nghiệm | Lớp 1 | Bộ: Kết nối tri thức với cuộc sống (SGK ${HDTN_GRADE1_SGK_ID} / SGV ${HDTN_GRADE1_SGV_ID})
- Loại hình tiết: SINH HOẠT LỚP (Tiết 3 – 35 phút)
- Tuần học: Tuần ${spec.week} | ${spec.themeTitle} | ${spec.lessonTitle}
${sgvVerificationInstruction}
${verifiedOnlyBlock}
- Đặc điểm tuần học:
  + ${enrichment.isEarlyYearWeek ? 'TUẦN ĐẦU NĂM HỌC (Tuần 1–4): Ở mục 2.1 Sơ kết tuần, GV trực tiếp hướng dẫn, làm mẫu và hỗ trợ HS từng bước báo cáo theo tổ.' : 'Tuần nề nếp ổn định: Tổ trưởng/ban cán sự báo cáo ngắn gọn dưới sự điều phối, khích lệ nhẹ nhàng của GV.'}
  + ${enrichment.isVerifiedFromSgvPage && enrichment.isThemeAssessmentWeek ? 'TUẦN CÓ MỤC ĐÁNH GIÁ THEO SGV: Mục 4.1 Cá nhân tự đánh giá BẮT BUỘC tổ chức tự đánh giá theo 3 mức rõ ràng (Tốt – Đạt – Cần cố gắng) gắn với các hành vi của bài/chủ đề.' : 'KIỂM TRA MỤC ĐÁNH GIÁ THEO SGV TUẦN ' + spec.week + ': Nếu trang SGV Sinh hoạt lớp tuần ' + spec.week + ' (cuối bài hoặc cuối chủ đề) có mục ĐÁNH GIÁ 3 mức (Tốt – Đạt – Cần cố gắng) + Đánh giá theo tổ/nhóm + Đánh giá chung của GV, BẮT BUỘC trình bày đầy đủ trong mục 4.1–4.3; nếu SGV tuần này không có mục ĐÁNH GIÁ 3 mức, mục 4.1 nhận xét ngắn gọn 2–3 tiêu chí hành vi gần gũi.'}
  + ${enrichment.hasCraftOrPracticeSafety ? 'CÓ THỰC HÀNH ĐỒ DÙNG / THỦ CÔNG / CHĂM SÓC CÂY: Phải có lưu ý an toàn và vệ sinh trong Đồ dùng dạy học & Bước 1–2.' : 'Không có dụng cụ sắc nhọn.'}
- Gợi ý hình thức khen thưởng tích cực: "${enrichment.positiveEvaluationTool}"
- Quy định HSKT: ${options.includeHskt ? 'Giáo viên CÓ yêu cầu HSKT trong phiên này -> bổ sung nội dung hỗ trợ ngắn gọn, thực tế.' : 'Giáo viên KHÔNG yêu cầu HSKT -> TUYỆT ĐỐI KHÔNG đưa mục "4. Học sinh khuyết tật" hay dòng "– HSKT:".'}
- Quy định Tích hợp: ${options.includeIntegration ? 'Lồng ghép tự nhiên nội dung tích hợp giáo viên đã chọn.' : 'KHÔNG tự ý chèn mục IV Nội dung tích hợp / NLS.'}

ĐỊNH DẠNG MẢNG orderedActivities TRONG JSON PHẢI ĐÚNG CẤU TRÚC SAU (tổng thời gian các hoạt động có nội dung = ĐÚNG 35 PHÚT):
1. { name: "1. Hoạt động 1: Mở đầu", time: "4 phút", goal: "...", procedure: "... (có – GV hỏi:, + HS:, – GV chốt:)" }
2. { name: "2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau (9 phút)", time: "", goal: "", procedure: "" } (mục tiêu đề lớn)
3. { name: "2.1. Sơ kết các hoạt động trong tuần", time: "5 phút", goal: "...", procedure: "... (có – GV chốt:)" }
4. { name: "2.2. Thảo luận và xây dựng kế hoạch tuần sau", time: "4 phút", goal: "...", procedure: "... (HS thảo luận, cam kết + – GV chốt:)" }
5. { name: "3. Hoạt động 3: Sinh hoạt theo chủ đề (${act3TotalTimeHint} phút)", time: "", goal: "", procedure: "" } (mục tiêu đề lớn)
6..n. Các tiểu hoạt động 3.1. Hoạt động 1: ... (và 3.2. Hoạt động 2: ... nếu có), mỗi tiểu hoạt động có đủ 4 dòng tiêu đề bước: "Bước 1. Khơi gợi và giao nhiệm vụ", "Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ", "Bước 3. Chia sẻ và báo cáo kết quả", "Bước 4. Nhận xét và kết nối thực tế" và kết thúc bằng "– GV chốt:".
Cuối cùng. { name: "4. Hoạt động 4: Đánh giá – Vận dụng", time: "5 phút", goal: "...", procedure: "gồm 4.1. Cá nhân tự đánh giá, 4.2. Đánh giá theo tổ, nhóm, 4.3. Đánh giá chung của giáo viên, 4.4. Vận dụng, – GV chốt:, và * Củng cố – kết nối" }`;
}

export function buildGrade1ShlRewritePrompt(params: {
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
  const enrichment = buildGrade1ShlWeekEnrichment(
    params.week,
    params.topic,
    params.userPrompt,
    params.approvedDbRecord
  );
  const safeTargetTime = String(params.targetTime || '5 phút').trim() || '5 phút';
  const isAct3Sub = /^3\.\d+\.|sinh\s*hoạt\s*theo\s*chủ\s*đề/i.test(params.activityName);
  const isAct4 = /^4\.|đánh\s*giá|vận\s*dụng/i.test(params.activityName);

  const verifiedCue = enrichment.isVerifiedFromSgvPage
    ? `\n- Dữ liệu SGV đã đối chiếu (${enrichment.sgvPageNote}):\n${enrichment.subActivities
        .map((s) => `  + ${s.title}: ${s.step1Task}`)
        .join('\n')}`
    : '';

  return `Hãy viết lại DUY NHẤT 1 hoạt động trong Kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 – SINH HOẠT LỚP (Kết nối tri thức với cuộc sống) theo yêu cầu của giáo viên:
- Tuần ${enrichment.spec.week} | ${enrichment.spec.themeTitle} | Nội dung SHL: ${enrichment.topicCleanTitle}${verifiedCue}
- Tên hoạt động cần viết lại: ${params.activityName}
- Thời gian giữ nguyên: ${safeTargetTime}
- Mục tiêu hiện tại: ${params.currentGoal}
- Nội dung hiện tại:\n${params.currentProcedure}
${params.siblingActivitiesSummary ? `- Các hoạt động khác trong cùng tiết (giữ đồng bộ, không trùng lặp nội dung): ${params.siblingActivitiesSummary}` : ''}
- Yêu cầu chỉnh sửa của giáo viên: "${params.userPrompt || 'Viết sinh động, chi tiết, phù hợp học sinh lớp 1 (6–7 tuổi).'}"

QUY CHUẨN BẮT BUỘC:
1. Ngôn ngữ gần gũi trẻ 6–7 tuổi, 1 cột nối tiếp (– GV:, – GV hỏi:, + HS:, – GV chốt:).
2. Cấm: bảng 2 cột, "HS dự kiến:", "- Dự kiến sản phẩm:", "Nhóm A/B/C", "HS yếu/kém", emoji, tự bịa tên HS/số liệu thi đua, và câu chốt sáo rỗng.
3. Phân hóa năng lực lồng ghép tự nhiên vào câu hỏi/gợi ý. ${params.includeHskt ? 'Có thể thêm 1 dòng ngắn "– HSKT:" phù hợp.' : 'KHÔNG thêm nội dung HSKT.'}
${isAct3Sub ? '4. Hoạt động 3 phải tổ chức đủ 4 bước rõ ràng: Bước 1. Khơi gợi và giao nhiệm vụ | Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ | Bước 3. Chia sẻ và báo cáo kết quả | Bước 4. Nhận xét và kết nối thực tế + – GV chốt:.' : ''}
${isAct4 ? '4. Hoạt động 4 phải giữ đủ 4.1. Cá nhân tự đánh giá | 4.2. Đánh giá theo tổ, nhóm | 4.3. Đánh giá chung của giáo viên | 4.4. Vận dụng | – GV chốt: | * Củng cố – kết nối (một dấu hoa thị *).' : ''}
5. Trả về JSON đúng schema { name, time, goal, procedure, expectedOutput }.`;
}

export function sanitizeGrade1ShlProcedureText(rawProc: string, includeHskt: boolean = false): string {
  let s = String(rawProc || '').replace(/\r\n/g, '\n');

  // Bỏ dấu ** bọc tiêu đề markdown
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '$1');
  // Chuẩn hóa Bước 1: -> Bước 1. và 4.1: -> 4.1.
  s = s.replace(/^\s*[-–+*•]?\s*Bước\s*([1-4])\s*[:.]\s*/gim, 'Bước $1. ');
  s = s.replace(/^\s*[-–+*•]?\s*(4\.[1-4])\s*[:.]\s*/gim, '$1. ');
  // Chuẩn hóa mọi biến thể Củng cố - kết nối (không sao, gạch nối, 2 dấu sao...) -> * Củng cố – kết nối (1 dấu sao + en-dash)
  s = s.replace(/^\s*(?:[-–•]|\*{1,})?\s*Củng\s*cố\s*[–-]\s*kết\s*nối\s*:?/gim, '* Củng cố – kết nối');
  // Bỏ nhãn "HS dự kiến:"
  s = s.replace(/^\s*[-–+*•]?\s*HS\s+dự\s+kiến(?:\s+trả\s+lời)?\s*:/gim, '+ HS:');
  s = s.replace(/\bHS\s+dự\s+kiến(?:\s+trả\s+lời)?\s*:/gi, 'HS:');
  // Bỏ dòng "- Dự kiến sản phẩm:"
  s = s.replace(/(?:^|\n)\s*[-•*–]?\s*Dự\s*kiến\s*sản\s*phẩm\s*:[^\n]*/gi, '');
  // Bỏ nhãn phân biệt đối xử nếu lọt vào
  s = s.replace(/\b(?:Nhóm\s*[ABC]|Mức\s*[123]|học\s*sinh\s*(?:yếu|kém|giỏi|khá))\s*:\s*/gi, '');
  // Bỏ emoji trang trí
  s = s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '');

  // Loại bỏ dòng HSKT nếu giáo viên không yêu cầu
  if (!includeHskt) {
    s = s
      .split('\n')
      .filter((line) => !/^\s*[-–+*•]?\s*(?:HSKT\b|Học\s*sinh\s*khuyết\s*tật\b)/i.test(line.trim()))
      .join('\n');
  }

  // Loại bỏ các câu chỉ dẫn AI/meta hoặc câu sáo rỗng
  const lines = s.split('\n').map((l) => l.trim()).filter(Boolean);
  const filteredLines = lines.filter((line) => {
    if (/^(?:Hãy|Lưu ý cho AI|Trình bày dưới dạng|Bạn là chuyên gia|Không viết chung chung)/i.test(line)) {
      return false;
    }
    if (/Qua hoạt động này,\s*học sinh phát triển phẩm chất và năng lực/i.test(line)) {
      return false;
    }
    if (/^(?:–|-)?\s*GV\s*chốt\s*:\s*(?:Các em đã hoàn thành tốt nhiệm vụ học tập|Học sinh nắm được kiến thức|GV chốt kiến thức)\.?$/i.test(line)) {
      return false;
    }
    return true;
  });

  // Đưa các bước 2.1, 2.2, Bước 1-4, 4.1-4.4, * Củng cố - kết nối, – GV:, + HS:, – GV chốt: lên dòng riêng
  let joined = filteredLines.join('\n');
  joined = joined
    .replace(/([^\n])[ \t]*(?=(?:Bước\s*[1-4]\.)|(?:4\.[1-4]\.)|(?:\*\s*Củng\s*cố\s*[–-]\s*kết\s*nối)|(?:–\s*GV(?:\s*hỏi|\s*chốt)?\s*:)|(?:\+\s*HS\s*:))/g, '$1\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return joined;
}

function parseMinutesFromTimeStr(timeStr?: string): number {
  const s = String(timeStr || '');
  const rangeMatch = s.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (rangeMatch) {
    return Math.round((Number(rangeMatch[1]) + Number(rangeMatch[2])) / 2);
  }
  const numMatch = s.match(/(\d+)/);
  return numMatch ? Number(numMatch[1]) : 0;
}

function buildCanonicalShlPeriod(
  enrichment: Grade1ShlWeekEnrichment,
  options: {
    periodIndex: number;
    periodPPCT?: string | number;
    includeHskt?: boolean;
  }
): any {
  const { spec } = enrichment;
  const includeHskt = Boolean(options.includeHskt);
  const withHskt = (lines: string[], hsktLine?: string): string =>
    (includeHskt && hsktLine ? [...lines, hsktLine] : lines).join('\n');

  // 1. Hoạt động 1: Mở đầu (4 phút)
  const act1: Grade1ShlOrderedActivity = {
    name: '1. Hoạt động 1: Mở đầu',
    time: '4 phút',
    goal: `Tạo tâm thế vui tươi, hào hứng và kết nối tự nhiên vào nội dung Sinh hoạt lớp tuần ${spec.week}: "${enrichment.topicCleanTitle}".`,
    expectedOutput: 'Học sinh tích cực hát/chơi khởi động và trả lời tự nhiên câu hỏi dẫn nhập.',
    procedure: withHskt(
      [
        `– GV: Tổ chức ${enrichment.warmupActivityTitle}:`,
        enrichment.warmupDetails,
        `– GV hỏi: "Tham gia vừa rồi, các con có thấy vui và gắn bó với các bạn trong lớp mình hơn không?"`,
        `+ HS: "Dạ có ạ! Con thấy rất vui vì được chơi/hát cùng các bạn trong lớp ạ!"`,
        `– GV hỏi: "Tuần này lớp mình đã cùng nhau học và làm những việc gì đáng nhớ nhỉ?"`,
        `+ HS: "Con đi học đúng giờ / con chơi vui với bạn / con giữ chỗ ngồi sạch sẽ ạ!"`,
        `– GV: Giới thiệu nhẹ nhàng: Hôm nay chúng mình cùng bước vào giờ Sinh hoạt lớp tuần ${spec.week} để nhìn lại tuần qua và thực hiện nội dung "${enrichment.topicCleanTitle}".`,
        `– GV chốt: Không khí vui vẻ, thân thiện sẽ giúp giờ Sinh hoạt lớp của chúng mình thật ý nghĩa và tràn ngập niềm vui.`,
      ],
      '– HSKT: Vỗ tay theo nhịp hoặc mỉm cười hòa cùng các bạn theo sự khích lệ nhẹ nhàng của GV.'
    ),
  };

  // 2. Hoạt động 2 (Heading parent) + 2.1 + 2.2 (9 phút)
  const act2Parent: Grade1ShlOrderedActivity = {
    name: '2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau (9 phút)',
    time: '',
    goal: '',
    procedure: '',
  };

  const act2_1: Grade1ShlOrderedActivity = {
    name: '2.1. Sơ kết các hoạt động trong tuần',
    time: '5 phút',
    goal: 'HS bước đầu biết lắng nghe, chia sẻ những việc đã làm tốt trong tuần và nhận ra điểm cần cố gắng bằng thái độ nhẹ nhàng, khích lệ.',
    expectedOutput: 'Học sinh tích cực nêu việc tốt của bản thân và khen ngợi bạn.',
    procedure: withHskt(
      [
        enrichment.isEarlyYearWeek
          ? '– GV: Do đây là những tuần đầu năm học lớp 1, GV trực tiếp hướng dẫn, làm mẫu từng bước cách nhận xét theo tổ (đi học đúng giờ, giữ gìn sách vở, xếp hàng ngay ngắn, chơi hòa đồng với bạn).'
          : `– GV: Mời lớp trưởng/tổ trưởng các tổ lần lượt báo cáo ngắn gọn những điểm tiến bộ của tổ mình trong tuần ${spec.week} dưới sự hỗ trợ nhẹ nhàng của GV.`,
        '+ HS: Đại diện các tổ nêu những việc tốt các bạn trong tổ đã cố gắng thực hiện (ví dụ: xếp hàng nhanh, biết chào hỏi thầy cô, giữ ngăn bàn gọn).',
        `– GV: Tổ chức hình thức ghi nhận tích cực "${enrichment.positiveEvaluationTool}": mời HS kể 1 việc tốt của bạn ngồi cạnh để cả lớp cùng vỗ tay khen ngợi.`,
        '– GV hỏi: "Trong tuần qua, có điều nhỏ nào cả lớp mình cần nhắc nhau làm tốt hơn vào tuần tới không?"',
        '+ HS: "Dạ nhắc nhau không nói chuyện riêng khi cô giảng bài / cất ghế gọn trước khi ra về ạ!"',
        '– GV: Ghi nhận tinh thần tự giác, nhận xét nhẹ nhàng theo Thông tư 27, khen ngợi sự cố gắng chung của cả lớp và động viên những bạn còn rụt rè mạnh dạn hơn (không phê bình nặng nề hay chỉ trích cá nhân).',
        `– GV chốt: Tuần ${spec.week} lớp mình đã có nhiều tiến bộ trong học tập và nề nếp; những việc nhỏ cần rèn thêm, cô và các con sẽ cùng nhau nhắc nhở nhẹ nhàng để ngày càng ngoan hơn.`,
      ],
      '– HSKT: GV khích lệ bằng một lời khen cụ thể về sự chuyên cần hoặc hợp tác của em trong tuần.'
    ),
  };

  const act2_2: Grade1ShlOrderedActivity = {
    name: '2.2. Thảo luận và xây dựng kế hoạch tuần sau',
    time: '4 phút',
    goal: 'HS cùng bàn bạc, đề xuất những việc làm thiết thực cho tuần tới và tự chọn 1 việc để cam kết thực hiện.',
    expectedOutput: 'Học sinh hiểu và tự nguyện cam kết thực hiện nhiệm vụ tuần mới.',
    procedure: withHskt(
      [
        '– GV hỏi: "Sang tuần học mới, các con muốn lớp mình cùng thi đua thực hiện tốt những việc nào?"',
        '+ HS: "Đi học đúng giờ ạ!", "Giữ lớp sạch, không vứt giấy vụn ạ!", "Giúp đỡ bạn cùng bàn ạ!", "Chăm giơ tay phát biểu ạ!"',
        '– GV: Cùng HS chốt lại 4 việc làm cụ thể, dễ nhớ của lớp cho tuần sau trên bảng:',
        '  + Thứ nhất: Đi học đúng giờ, trang phục gọn gàng.',
        '  + Thứ hai: Ngồi học ngay ngắn, lắng nghe cô và bạn nói.',
        '  + Thứ ba: Giữ gìn ngăn bàn, lớp học sạch sẽ, bỏ rác đúng nơi quy định.',
        `  + Thứ tư: Thực hiện tốt việc làm gắn với ${spec.themeTitle}.`,
        `– GV: Cho mỗi HS tự chọn 1 việc mình quyết tâm làm tốt nhất, đặt tay lên ngực nói khẽ lời hứa của mình và cùng giơ tay biểu quyết nhất trí kế hoạch tuần mới (gắn biểu tượng lên góc "${enrichment.positiveEvaluationTool}").`,
        '+ HS: Suy nghĩ chọn 1 việc làm vừa sức và đồng loạt giơ tay biểu quyết hưởng ứng vui vẻ.',
        '– GV chốt: Cả lớp mình đã cùng bàn bạc và nhất trí kế hoạch tuần sau; mỗi bạn hãy nhớ lời hứa nhỏ của mình để thực hiện mỗi ngày nhé!',
      ],
      '– HSKT: Lựa chọn một việc làm quen thuộc hằng ngày (chào cô, giữ vở sạch) và giơ tay đồng tình cùng cả lớp.'
    ),
  };

  // 3. Hoạt động 3 (Heading parent) + 3.1 / 3.2 (17 phút)
  const totalAct3Mins = enrichment.subActivities.reduce((sum, sa) => sum + parseMinutesFromTimeStr(sa.time), 0) || 17;
  const act3Parent: Grade1ShlOrderedActivity = {
    name: `3. Hoạt động 3: Sinh hoạt theo chủ đề (${totalAct3Mins} phút)`,
    time: '',
    goal: '',
    procedure: '',
  };

  const act3Subs: Grade1ShlOrderedActivity[] = enrichment.subActivities.map((sa) => ({
    name: sa.title,
    time: sa.time,
    goal: sa.goal,
    expectedOutput: `Học sinh tích cực tham gia ${sa.title.replace(/^3\.\d+\.\s*/, '')}.`,
    procedure: withHskt(
      [
        'Bước 1. Khơi gợi và giao nhiệm vụ',
        sa.step1Task,
        '+ HS: Chú ý lắng nghe yêu cầu, quan sát hướng dẫn của GV.',
        'Bước 2. Tổ chức cho học sinh thực hiện nhiệm vụ',
        sa.step2Action,
        `+ HS: Chủ động tham gia theo cặp/nhóm/tổ, trao đổi nhẹ nhàng. (${sa.differentiationHint})`,
        'Bước 3. Chia sẻ và báo cáo kết quả',
        sa.step3Share,
        '+ HS: Đại diện trình bày rõ lời; các bạn khác lắng nghe, vỗ tay và nêu 1 điều em thích từ phần của bạn.',
        'Bước 4. Nhận xét và kết nối thực tế',
        sa.step4Feedback,
        `– GV hỏi: "Sau hoạt động vừa rồi, con thấy mình có thể áp dụng ngay điều gì khi ở lớp hoặc ở nhà?"`,
        '+ HS: Nêu một hành động cụ thể gần gũi với lứa tuổi lớp 1.',
        sa.chot,
      ],
      '– HSKT: Thực hành một thao tác đơn giản cùng bạn ngồi cạnh với sự hướng dẫn trực tiếp, thân thiện của GV.'
    ),
  }));

  // 4. Hoạt động 4: Đánh giá – Vận dụng (5 phút, gồm 4.1 -> 4.4 + * Củng cố – kết nối)
  const selfEvalBlock =
    enrichment.assessmentSelfCriteria && enrichment.assessmentSelfCriteria.length > 0
      ? [
          '4.1. Cá nhân tự đánh giá',
          '– GV: Hướng dẫn HS tự đánh giá theo 3 mức độ dưới đây:',
          '  + Mức Tốt: Thực hiện thường xuyên được các yêu cầu sau:',
          ...enrichment.assessmentSelfCriteria.map((c) => `    • ${c}`),
          '  + Mức Đạt: Thực hiện được các yêu cầu trên nhưng chưa thường xuyên.',
          '  + Mức Cần cố gắng: Chưa thực hiện được đầy đủ các yêu cầu trên, chưa thể hiện rõ, chưa thường xuyên.',
          '+ HS: Tự đối chiếu hành vi của bản thân và chọn mức độ phù hợp.',
        ]
      : enrichment.isThemeAssessmentWeek
      ? [
          '4.1. Cá nhân tự đánh giá',
          `– GV: Hướng dẫn HS tự đánh giá việc thực hiện các hành vi của ${spec.themeTitle} qua 3 mức theo phiếu/biểu tượng:`,
          '  + Mức Tốt: Em luôn chủ động, tự tin thực hiện đúng và biết nhắc bạn cùng làm.',
          '  + Mức Đạt: Em thực hiện được các việc làm vừa sức theo hướng dẫn của cô và bạn.',
          '  + Mức Cần cố gắng: Em còn quên hoặc rụt rè ở một vài việc, cần cô và bạn nhắc thêm để tiến bộ.',
          '+ HS: Tự giơ thẻ/chọn biểu tượng mức độ phù hợp với việc làm thật của bản thân.',
        ]
      : [
          '4.1. Cá nhân tự đánh giá',
          '– GV: Nêu nhanh 3 tiêu chí đơn giản để HS tự giơ ngón tay/thẻ mặt cười đánh giá bản thân trong tiết học:',
          '  + Tham gia vui vẻ, lắng nghe bạn.',
          '  + Mạnh dạn chia sẻ hoặc thực hành cùng tổ.',
          '  + Giữ gìn nề nếp lớp học gọn gàng.',
          '+ HS: Tự đánh giá trung thực bằng cách giơ ngón tay hoặc thẻ mặt cười.',
        ];

  const groupEvalBlock =
    enrichment.assessmentGroupCriteria && enrichment.assessmentGroupCriteria.length > 0
      ? [
          '4.2. Đánh giá theo tổ, nhóm',
          '– GV: Hướng dẫn tổ trưởng/nhóm trưởng điều hành để các thành viên trong tổ/nhóm đánh giá lẫn nhau về các nội dung:',
          ...enrichment.assessmentGroupCriteria.map((c) => `  + ${c}`),
          '+ HS: Thành viên trong tổ nhận xét lẫn nhau bằng lời nói nhẹ nhàng, khích lệ bạn tiến bộ.',
        ]
      : [
          '4.2. Đánh giá theo tổ, nhóm',
          '– GV: Gợi ý các bạn trong tổ/bàn khen ngợi nhau bằng các mẫu câu thân thiện: "Mình thích việc bạn đã làm...", "Mình khen bạn vì...", "Mình mong bạn sẽ cố gắng thêm...".',
          '+ HS: Quay sang nói một lời khen chân thành, nhẹ nhàng với bạn cùng bàn/cùng tổ.',
        ];

  const teacherEvalBlock = [
    '4.3. Đánh giá chung của giáo viên',
    enrichment.assessmentTeacherNote ||
      '– GV: Khen ngợi tinh thần hào hứng, lễ phép, đoàn kết của cả lớp trong suốt buổi sinh hoạt; động viên các bạn luôn giữ nụ cười thân thiện và tự tin chia sẻ.',
  ];

  const act4: Grade1ShlOrderedActivity = {
    name: '4. Hoạt động 4: Đánh giá – Vận dụng',
    time: '5 phút',
    goal: 'HS tự nhận xét mức độ tham gia của bản thân và bạn; ghi nhớ việc làm vận dụng tại nhà và chuẩn bị tâm thế vui tươi cho tuần học mới.',
    expectedOutput: 'Học sinh tự đánh giá trung thực, nhận nhiệm vụ vận dụng nhẹ nhàng tại nhà.',
    procedure: withHskt(
      [
        ...selfEvalBlock,
        ...groupEvalBlock,
        ...teacherEvalBlock,
        '4.4. Vận dụng',
        `– GV: Giao nhiệm vụ nhỏ cuối tuần vừa sức: ${enrichment.homeApplicationTask}`,
        '+ HS: Lắng nghe và nói nhanh 1 việc mình sẽ làm cùng bố mẹ vào cuối tuần.',
        '– GV chốt: Mỗi việc làm tốt dù nhỏ ở trường hay ở nhà đều giúp các con trưởng thành, ngoan ngoãn và mang lại niềm vui cho mọi người.',
        '* Củng cố – kết nối',
        `– GV hỏi: "Hôm nay lớp mình vừa sinh hoạt chủ đề gì và các con nhớ nhất điều nào để thực hiện trong tuần tới?"`,
        `+ HS: "Thưa cô là '${enrichment.topicCleanTitle}'; con sẽ nhớ thực hiện kế hoạch tuần mới và việc làm ở nhà ạ!"`,
        `– GV: Cả lớp cùng đọc vang câu nhắc vui: "${enrichment.closingSlogan}" và dọn gọn sách vở, xếp hàng ra về an toàn.`,
        '+ HS: Đồng thanh đọc câu nhắc, thu dọn đồ dùng ngăn nắp và chào cô giáo.',
      ],
      '– HSKT: Vỗ tay hưởng ứng cùng cả lớp và ghi nhớ 1 việc làm nhỏ về nhà với sự nhắc nhở nhẹ nhàng của GV.'
    ),
  };

  const orderedActivities: Grade1ShlOrderedActivity[] = [
    act1,
    act2Parent,
    act2_1,
    act2_2,
    act3Parent,
    ...act3Subs,
    act4,
  ];

  const act3CombinedProc = act3Subs
    .map((sa) => `${sa.name} (${sa.time})\n${sa.procedure}`)
    .join('\n\n');

  return {
    periodIndex: options.periodIndex,
    periodPPCT: options.periodPPCT ? String(options.periodPPCT) : String(options.periodIndex),
    periodTitle: `Tiết ${options.periodIndex} – Sinh hoạt lớp: ${enrichment.topicCleanTitle}`,
    duration: '35 phút',
    orderedActivities,
    warmupGoal: act1.goal,
    warmupTime: act1.time,
    warmupProcedure: act1.procedure,
    explorationGoal: `${act2_1.goal} ${act2_2.goal}`,
    explorationTime: '9 phút',
    explorationProcedure: `${act2_1.name} (${act2_1.time})\n${act2_1.procedure}\n\n${act2_2.name} (${act2_2.time})\n${act2_2.procedure}`,
    practiceGoal: act3Subs.map((s) => s.goal).join(' '),
    practiceTime: `${totalAct3Mins} phút`,
    practiceProcedure: act3CombinedProc,
    applicationGoal: act4.goal,
    applicationTime: act4.time,
    applicationProcedure: act4.procedure,
    activities: {
      warmup: act1,
      exploration: {
        name: '2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau',
        time: '9 phút',
        goal: `${act2_1.goal} ${act2_2.goal}`,
        procedure: `${act2_1.name} (${act2_1.time})\n${act2_1.procedure}\n\n${act2_2.name} (${act2_2.time})\n${act2_2.procedure}`,
        expectedOutput: 'HS nhìn lại tuần qua và cam kết kế hoạch tuần mới.',
      },
      practice: {
        name: `3. Hoạt động 3: Sinh hoạt theo chủ đề`,
        time: `${totalAct3Mins} phút`,
        goal: act3Subs.map((s) => s.goal).join(' '),
        procedure: act3CombinedProc,
        expectedOutput: 'HS tham gia chia sẻ và thực hành chủ đề tuần sôi nổi.',
      },
      application: act4,
    },
    reflection:
      `${'.'.repeat(105)}\n${'.'.repeat(105)}`,
  };
}

export function buildGrade1ShlFallbackPlan(options: {
  week?: number | string;
  topic?: string;
  message?: string;
  includeHskt?: boolean;
  schoolName?: string;
  schoolYear?: string;
  periodPPCT?: string | number;
  approvedDbRecord?: Grade1ShlApprovedDbRecord | null;
}): {
  reply: string;
  actionMode: 'create_full_plan';
  summaryLabel: string;
  integrationSummaryTag: string | null;
  fullPlan: any;
} {
  const enrichment = buildGrade1ShlWeekEnrichment(
    options.week,
    options.topic,
    options.message,
    options.approvedDbRecord
  );
  const { spec } = enrichment;
  const includeHskt = Boolean(options.includeHskt);
  const shlPeriod = buildCanonicalShlPeriod(enrichment, {
    periodIndex: 1,
    periodPPCT: options.periodPPCT || 3,
    includeHskt,
  });

  const specializedCompetence = [
    `Năng lực thích ứng với cuộc sống: Bước đầu tự nhận xét được việc thực hiện nề nếp, thói quen của bản thân trong tuần ${spec.week} và thực hành được hành vi phù hợp nội dung "${enrichment.topicCleanTitle}".`,
    `Năng lực thiết kế và tổ chức hoạt động: Biết cùng các bạn thảo luận, đề xuất việc làm cho kế hoạch tuần sau và tham gia thực hiện nhiệm vụ sinh hoạt lớp theo nhóm/tổ.`,
    ...spec.yccd.slice(0, 2),
  ];

  const generalCompetence = [
    `Tự chủ và tự học: Tự giác kiểm tra đồ dùng, tự đánh giá mức độ tham gia của bản thân qua hoạt động "${enrichment.topicCleanTitle}".`,
    'Giao tiếp và hợp tác: Biết lắng nghe bạn nói, mạnh dạn chia sẻ ngắn gọn trước nhóm/lớp và nói lời khen thân thiện với bạn.',
    'Giải quyết vấn đề và sáng tạo: Đề xuất được 1 việc làm nhỏ phù hợp để cải thiện nề nếp bản thân hoặc thực hiện cùng gia đình.',
  ];

  const qualities = [
    'Trách nhiệm: Có ý thức giữ gìn nề nếp lớp học, bảo quản đồ dùng cá nhân và thực hiện điều đã cam kết cho tuần mới.',
    'Nhân ái: Quan tâm, lắng nghe, khích lệ bạn bè bằng lời nói nhẹ nhàng, thân thiện.',
    'Trung thực: Thật thà chia sẻ về việc đã làm được hoặc điều còn quên khi tự đánh giá.',
  ];

  const reflection2Lines = `${'.'.repeat(105)}\n${'.'.repeat(105)}`;

  const fullPlan = {
    title: `Sinh hoạt lớp: ${enrichment.topicCleanTitle}`,
    subject: 'Hoạt động trải nghiệm',
    grade: 1,
    textbook: 'Kết nối tri thức với cuộc sống',
    week: spec.week,
    duration: '1 tiết (35 phút)',
    schoolName: options.schoolName || '',
    schoolYear: options.schoolYear || '2026-2027',
    hdtnType: 'SHL',
    activityTypeName: 'Sinh hoạt lớp',
    specializedCompetence,
    generalCompetence,
    qualities,
    ...(includeHskt
      ? {
          hasHsktRequest: true,
          disabledStudents: [
            'Tham gia các hoạt động sinh hoạt lớp phù hợp khả năng dưới sự khích lệ, hướng dẫn trực tiếp và nhẹ nhàng của GV.',
          ],
        }
      : {}),
    equipmentTeacher: enrichment.teacherEquipment,
    equipmentStudents: enrichment.studentEquipment,
    teacherEquipment: enrichment.teacherEquipment,
    studentEquipment: enrichment.studentEquipment,
    orderedActivities: shlPeriod.orderedActivities,
    warmupGoal: shlPeriod.warmupGoal,
    warmupTime: shlPeriod.warmupTime,
    warmupProcedure: shlPeriod.warmupProcedure,
    explorationGoal: shlPeriod.explorationGoal,
    explorationTime: shlPeriod.explorationTime,
    explorationProcedure: shlPeriod.explorationProcedure,
    practiceGoal: shlPeriod.practiceGoal,
    practiceTime: shlPeriod.practiceTime,
    practiceProcedure: shlPeriod.practiceProcedure,
    applicationGoal: shlPeriod.applicationGoal,
    applicationTime: shlPeriod.applicationTime,
    applicationProcedure: shlPeriod.applicationProcedure,
    warmup: shlPeriod.activities.warmup,
    exploration: shlPeriod.activities.exploration,
    practice: shlPeriod.activities.practice,
    application: shlPeriod.activities.application,
    periods: [shlPeriod],
    digitalIntegration: '',
    digitalIntegrationNotes: '',
    reflection: reflection2Lines,
    postLessonReflection: reflection2Lines,
  };

  const replyMessage = enrichment.isVerifiedFromSgvPage
    ? `Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 – Sinh hoạt lớp (Tuần ${spec.week}: ${enrichment.topicCleanTitle}) bám sát ${enrichment.sgvPageNote || 'SGV Hoạt động trải nghiệm 1 (KNTT)'}, Công văn 2345 và Thông tư 27.`
    : `Đã dựng khung Kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 – Sinh hoạt lớp (Tuần ${spec.week} – ${spec.lessonTitle}) theo chuẩn Công văn 2345 và Thông tư 27. Lưu ý: Kho dữ liệu hiện chưa có trang SGV in Tuần ${spec.week} để đối chiếu trực tiếp từng dòng; thầy/cô có thể đính kèm ảnh chụp trang SGV Tuần ${spec.week} để hệ thống soạn khớp 100% nguyên văn.`;

  return {
    reply: replyMessage,
    actionMode: 'create_full_plan',
    summaryLabel: `KHBD HĐTN 1 – Sinh hoạt lớp Tuần ${spec.week}`,
    integrationSummaryTag: null,
    fullPlan,
  };
}

function cleanActHeadingName(name: string): string {
  return String(name || '')
    .replace(/\*\*/g, '')
    .replace(/\(\s*\d+\s*phút\s*\)\s*$/i, '')
    .trim();
}

function rebalanceMinutesTo35(activities: Grade1ShlOrderedActivity[]): Grade1ShlOrderedActivity[] {
  const hasSub2 = activities.some((a) => /^2\.\d/i.test(String(a.name || '').trim()));
  const hasSub3 = activities.some((a) => /^3\.\d/i.test(String(a.name || '').trim()));
  const leafIndices: number[] = [];
  activities.forEach((act, idx) => {
    const nm = String(act.name || '').trim();
    const isParentHeading =
      (hasSub2 && /^2\.\s*Hoạt động 2\b/i.test(nm)) ||
      (hasSub3 && /^3\.\s*Hoạt động 3\b/i.test(nm));
    const isHeadingOnly = isParentHeading || (!String(act.procedure || '').trim() && !String(act.goal || '').trim());
    if (!isHeadingOnly) {
      leafIndices.push(idx);
    }
  });
  if (leafIndices.length < 2) return activities;

  const mins = leafIndices.map((idx) => parseMinutesFromTimeStr(activities[idx].time));
  const total = mins.reduce((a, b) => a + b, 0);
  if (total === 35 && mins.every((m) => m >= 2 && m <= 25)) {
    return activities.map((act, idx) => {
      if (!leafIndices.includes(idx)) return act;
      const m = parseMinutesFromTimeStr(act.time);
      return { ...act, time: `${m} phút` };
    });
  }

  // Phân bổ mặc định chuẩn 35 phút cho các mục lá: Mở đầu (~4), 2.1 (~5), 2.2 (~4), 3.1/3.2 (~17-18), 4 (~4-5)
  const targetWeights = leafIndices.map((idx) => {
    const nm = String(activities[idx].name || '').toLowerCase();
    if (/mở đầu|khởi động/i.test(nm)) return 4;
    if (/^2\.1|sơ kết/i.test(nm)) return 5;
    if (/^2\.2|kế hoạch tuần/i.test(nm)) return 4;
    if (/^3\.1/i.test(nm)) return leafIndices.some((i) => /^3\.2/i.test(activities[i].name)) ? 9 : 17;
    if (/^3\.2/i.test(nm)) return 8;
    if (/^4\.|đánh giá|vận dụng/i.test(nm)) return 5;
    const rawM = parseMinutesFromTimeStr(activities[idx].time);
    return rawM > 0 && rawM < 25 ? rawM : 5;
  });

  const baseSum = targetWeights.reduce((a, b) => a + b, 0) || 1;
  const allocated = targetWeights.map((w) => Math.max(3, Math.round((w / baseSum) * 35)));
  const diff = 35 - allocated.reduce((a, b) => a + b, 0);
  // Điều chỉnh vào mục 3.1 (hoặc mục lớn giữa tiết)
  const act31Pos = leafIndices.findIndex((idx) => /^3\.1/i.test(activities[idx].name));
  const adjustPos = act31Pos >= 0 ? act31Pos : Math.min(2, allocated.length - 1);
  allocated[adjustPos] = Math.max(4, allocated[adjustPos] + diff);

  const next = activities.map((a) => ({ ...a }));
  leafIndices.forEach((idx, pos) => {
    next[idx].time = `${allocated[pos]} phút`;
  });

  // Cập nhật tổng thời gian ở tiêu đề cha 2 và 3 nếu có
  const sum2 = leafIndices
    .filter((idx) => /^2\.\d/i.test(next[idx].name))
    .reduce((s, idx) => s + parseMinutesFromTimeStr(next[idx].time), 0);
  const sum3 = leafIndices
    .filter((idx) => /^3\.\d/i.test(next[idx].name))
    .reduce((s, idx) => s + parseMinutesFromTimeStr(next[idx].time), 0);

  return next.map((act) => {
    if (/^2\.\s*Hoạt động 2/i.test(act.name) && sum2 > 0) {
      return {
        ...act,
        name: `2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau (${sum2} phút)`,
        time: '',
      };
    }
    if (/^3\.\s*Hoạt động 3/i.test(act.name) && sum3 > 0) {
      return {
        ...act,
        name: `3. Hoạt động 3: Sinh hoạt theo chủ đề (${sum3} phút)`,
        time: '',
      };
    }
    return act;
  });
}

function sanitizeAndStructureShlPeriod(
  rawPeriod: any,
  enrichment: Grade1ShlWeekEnrichment,
  options: {
    periodIndex: number;
    periodPPCT?: string | number;
    includeHskt?: boolean;
    hasUploadedImages?: boolean;
    overrideDisplayTopicTitle?: string;
  }
): any {
  const includeHskt = Boolean(options.includeHskt);
  const hasUploadedImages = Boolean(options.hasUploadedImages);
  const canonical = buildCanonicalShlPeriod(enrichment, options);
  const reflection2Lines = `${'.'.repeat(105)}\n${'.'.repeat(105)}`;

  const existingOrd: Grade1ShlOrderedActivity[] = Array.isArray(rawPeriod?.orderedActivities)
    ? rawPeriod.orderedActivities.filter(Boolean)
    : [];

  // Kiểm tra xem đầu ra AI có đầy đủ cấu trúc 4 phần chuẩn SHL (Mở đầu, 2.1, 2.2, 3.1 [+ 3.2], 4 với 4.1..4.4 & * Củng cố - kết nối)
  const has21 = existingOrd.some((a) => /^2\.1|sơ kết/i.test(String(a.name || '')));
  const has22 = existingOrd.some((a) => /^2\.2|kế hoạch tuần/i.test(String(a.name || '')));
  const has31 = existingOrd.some((a) => /^3\.1/i.test(String(a.name || '')));
  const has4 = existingOrd.some((a) => /^4\.|đánh giá|vận dụng/i.test(String(a.name || '')));
  const totalProcChars = existingOrd.reduce((s, a) => s + String(a.procedure || '').trim().length, 0);

  // Khi tuần đã đối chiếu SGV trực tiếp (không có ảnh đính kèm mới từ GV), kiểm tra nội dung Hoạt động 3 và tiêu chí ĐÁNH GIÁ có khớp từ khóa bắt buộc không
  const allAct3Text = existingOrd
    .filter((a) => /^3\.\d/i.test(String(a.name || '')))
    .map((a) => `${a.name} ${a.procedure}`)
    .join(' ')
    .toLowerCase();
  const matchesVerifiedAct3 =
    hasUploadedImages ||
    !enrichment.isVerifiedFromSgvPage ||
    !enrichment.verifiedRequiredKeywords?.length ||
    enrichment.verifiedRequiredKeywords.every((kw) => allAct3Text.includes(kw.toLowerCase()));

  const minRichProcChars = enrichment.isVerifiedFromSgvPage ? 1200 : 750;
  // Nếu thiếu bất kỳ phần lõi nào hoặc nội dung quá sơ sài, nâng cấp có kiểm soát từ cấu trúc chuẩn tuần đó
  if (!has21 || !has22 || !has31 || !has4 || totalProcChars < minRichProcChars) {
    const aiAct3Items =
      !enrichment.isVerifiedFromSgvPage
        ? existingOrd
            .filter((a) => /^3\.\d/i.test(String(a.name || '')))
            .map((a) => ({
              ...a,
              name: cleanActHeadingName(String(a.name || '')),
              goal: String(a.goal || '').replace(/^(?:a\.\s*)?Mục tiêu\s*:\s*/i, '').trim(),
              time: String(a.time || '8 phút').trim(),
              procedure: sanitizeGrade1ShlProcedureText(a.procedure, includeHskt),
            }))
            .filter((a) => a.procedure.length >= 140)
        : [];

    // Giữ lại phần hay do AI viết ở Mở đầu hoặc 3.1 nếu đạt chuẩn, ngược lại dùng bản chuẩn giàu chi tiết
    const mergedOrd: Grade1ShlOrderedActivity[] = [];
    let insertedAiAct3 = false;
    for (const canonAct of canonical.orderedActivities as Grade1ShlOrderedActivity[]) {
      if (/^3\.\d/i.test(canonAct.name) && !enrichment.isVerifiedFromSgvPage && aiAct3Items.length > 0) {
        if (!insertedAiAct3) {
          aiAct3Items.forEach((aiSub) => {
            const procWithChot = /–\s*GV\s*chốt\s*:/i.test(aiSub.procedure)
              ? aiSub.procedure
              : `${aiSub.procedure}\n– GV chốt: Các con hãy ghi nhớ và thực hiện tốt nội dung bài học "${options.overrideDisplayTopicTitle || enrichment.spec.lessonTitle}" mỗi ngày nhé.`;
            mergedOrd.push({ ...aiSub, procedure: procWithChot });
          });
          insertedAiAct3 = true;
        }
        continue;
      }
      if (/^3\.\d/i.test(canonAct.name) && !matchesVerifiedAct3) {
        mergedOrd.push(canonAct);
        continue;
      }
      const matched = existingOrd.find((e) => {
        const en = String(e.name || '').toLowerCase();
        const cn = canonAct.name.toLowerCase();
        if (/^1\./.test(cn)) return /^1\.|mở đầu|khởi động/i.test(en);
        if (/^2\.1/.test(cn)) return /^2\.1/i.test(en);
        if (/^2\.2/.test(cn)) return /^2\.2/i.test(en);
        if (/^3\.1/.test(cn)) return /^3\.1/i.test(en);
        if (/^3\.2/.test(cn)) return /^3\.2/i.test(en);
        if (/^4\./.test(cn)) return /^4\.|đánh giá/i.test(en);
        return false;
      });
      if (!matched || !canonAct.procedure) {
        mergedOrd.push(canonAct);
        continue;
      }
      const cleanMatchedProc = sanitizeGrade1ShlProcedureText(matched.procedure, includeHskt);
      const hasRequiredSelfCriteria =
        hasUploadedImages ||
        !enrichment.assessmentSelfCriteria?.length ||
        enrichment.assessmentSelfCriteria.every((c) =>
          cleanMatchedProc.toLowerCase().includes(c.slice(0, 24).toLowerCase())
        );
      const assessmentLevelValid = hasUploadedImages
        ? true
        : enrichment.isVerifiedFromSgvPage
        ? !enrichment.isThemeAssessmentWeek || /Tốt.*Đạt.*Cần cố gắng/is.test(cleanMatchedProc)
        : true;
      const isRichMatched =
        cleanMatchedProc.length >= 220 &&
        /–\s*GV\s*chốt\s*:/i.test(cleanMatchedProc) &&
        (!/^3\.\d/i.test(canonAct.name) ||
          !enrichment.isVerifiedFromSgvPage ||
          /Bước\s*1[\s\S]*Bước\s*2[\s\S]*Bước\s*3[\s\S]*Bước\s*4/i.test(cleanMatchedProc)) &&
        (!/^4\./i.test(canonAct.name) ||
          (/4\.1[\s\S]*4\.2[\s\S]*4\.3[\s\S]*4\.4/i.test(cleanMatchedProc) &&
            cleanMatchedProc.includes('* Củng cố – kết nối') &&
            hasRequiredSelfCriteria &&
            assessmentLevelValid));

      if (!isRichMatched) {
        mergedOrd.push(canonAct);
        continue;
      }
      mergedOrd.push({
        ...canonAct,
        goal: String(matched.goal || canonAct.goal).replace(/^(?:a\.\s*)?Mục tiêu\s*:\s*/i, '').trim(),
        time: String(matched.time || canonAct.time).trim(),
        procedure: cleanMatchedProc,
      });
    }

    const ensureHsktMerged =
      includeHskt && !mergedOrd.some((a) => /–\s*HSKT\s*:/i.test(String(a.procedure || '')))
        ? mergedOrd.map((a) =>
            /^3\.1/i.test(a.name)
              ? {
                  ...a,
                  procedure: `${a.procedure}\n– HSKT: Thực hành một thao tác đơn giản cùng bạn ngồi cạnh với sự hướng dẫn trực tiếp, thân thiện của GV.`,
                }
              : a
          )
        : mergedOrd;

    const balanced = rebalanceMinutesTo35(ensureHsktMerged);
    return syncPeriodFromOrdered(rawPeriod, balanced, canonical, reflection2Lines, enrichment, options.overrideDisplayTopicTitle);
  }

  // Nếu là tuần đã đối chiếu SGV trực tiếp mà AI sinh lệch chủ đề Hoạt động 3 (không khớp từ khóa bắt buộc), thay thế cụm 3.x bằng cụm 3.x chuẩn SGV
  const sourceOrdForCleaning: Grade1ShlOrderedActivity[] = !matchesVerifiedAct3
    ? [
        ...existingOrd.filter((a) => !/^3\./.test(String(a.name || '').trim())),
        ...canonical.orderedActivities.filter((a: Grade1ShlOrderedActivity) => /^3\./.test(a.name)),
      ].sort((a, b) => {
        const rank = (nm: string) => {
          if (/^1\./.test(nm)) return 1;
          if (/^2\.?\s*Hoạt/.test(nm)) return 2;
          if (/^2\.1/.test(nm)) return 2.1;
          if (/^2\.2/.test(nm)) return 2.2;
          if (/^3\.?\s*Hoạt/.test(nm)) return 3;
          if (/^3\.1/.test(nm)) return 3.1;
          if (/^3\.2/.test(nm)) return 3.2;
          if (/^4\./.test(nm)) return 4;
          return 9;
        };
        return rank(String(a.name || '')) - rank(String(b.name || ''));
      })
    : existingOrd;

  // Làm sạch toàn bộ sourceOrdForCleaning khi AI đã tạo đủ các mục
  const hasExistingSub2 = sourceOrdForCleaning.some((a) => /^2\.\d/i.test(String(a.name || '').trim()));
  const hasExistingSub3 = sourceOrdForCleaning.some((a) => /^3\.\d/i.test(String(a.name || '').trim()));
  let cleanedOrd: Grade1ShlOrderedActivity[] = sourceOrdForCleaning.map((act) => {
    let rawName = String(act.name || '').trim();
    if (/^Hoạt động\s*1\b/i.test(rawName)) rawName = `1. ${rawName}`;
    if (/^Hoạt động\s*4\b/i.test(rawName)) rawName = `4. ${rawName}`;
    const isParentHeading =
      (hasExistingSub2 && /^2\.\s*Hoạt động 2\b/i.test(rawName)) ||
      (hasExistingSub3 && /^3\.\s*Hoạt động 3\b/i.test(rawName));
    const isHeadingOnly = isParentHeading || (!String(act.procedure || '').trim() && !String(act.goal || '').trim());
    if (isHeadingOnly) {
      return {
        name: rawName.replace(/\*\*/g, ''),
        time: '',
        goal: '',
        procedure: '',
      };
    }

    let finalName = /^1\./.test(rawName) || /^2\.|^3\.|^4\./.test(rawName) ? cleanActHeadingName(rawName) : rawName;
    if (/^3\.\d*\.?\s*(?:Hoạt động \d+\s*:\s*)?Sinh hoạt theo chủ đề(?:\s*tuần\s*\d*)?\s*$/i.test(finalName)) {
      const canonSub = canonical.orderedActivities.find((c: any) =>
        c.name.startsWith(finalName.slice(0, 3))
      ) || canonical.orderedActivities.find((c: any) => /^3\.1/.test(c.name));
      if (canonSub) finalName = canonSub.name;
    }

    let proc = sanitizeGrade1ShlProcedureText(act.procedure, includeHskt);
    if (
      /^3\.\d+/i.test(finalName) &&
      !/Bước\s*1[\s\S]*Bước\s*2[\s\S]*Bước\s*3[\s\S]*Bước\s*4/i.test(proc) &&
      (enrichment.isVerifiedFromSgvPage || proc.length < 140)
    ) {
      const canonSub = canonical.orderedActivities.find((c: any) =>
        c.name.startsWith(finalName.slice(0, 3))
      ) || canonical.orderedActivities.find((c: any) => /^3\.1/.test(c.name));
      if (canonSub) {
        proc = canonSub.procedure;
      }
    }
    if (/^4\.|đánh\s*giá/i.test(finalName)) {
      const hasAll4 = /4\.1[\s\S]*4\.2[\s\S]*4\.3[\s\S]*4\.4/i.test(proc);
      const has3Level = /Tốt.*Đạt.*Cần cố gắng/is.test(proc);
      const hasRequiredSelfCriteria =
        hasUploadedImages ||
        !enrichment.assessmentSelfCriteria?.length ||
        enrichment.assessmentSelfCriteria.every((c) =>
          proc.toLowerCase().includes(c.slice(0, 24).toLowerCase())
        );
      const needsFallback4 =
        !hasAll4 ||
        !hasRequiredSelfCriteria ||
        (!hasUploadedImages && enrichment.isVerifiedFromSgvPage && enrichment.isThemeAssessmentWeek && !has3Level);
      if (needsFallback4) {
        const canon4 = canonical.orderedActivities.find((c: any) => /^4\./.test(c.name));
        if (canon4) proc = canon4.procedure;
      } else if (!proc.includes('* Củng cố – kết nối')) {
        proc +=
          `\n* Củng cố – kết nối\n` +
          `– GV hỏi: "Hôm nay lớp mình vừa sinh hoạt nội dung gì và con nhớ nhất điều nào để làm trong tuần mới?"\n` +
          `+ HS: "Thưa cô là '${options.overrideDisplayTopicTitle || enrichment.topicCleanTitle}'; con sẽ nhớ thực hiện kế hoạch tuần mới ạ!"\n` +
          `– GV: Cả lớp cùng đọc vang câu nhắc vui: "${enrichment.closingSlogan}" và dọn gọn đồ dùng trước khi ra về.`;
      }
    }
    if (!/–\s*GV\s*chốt\s*:/i.test(proc)) {
      proc += enrichment.isVerifiedFromSgvPage
        ? `\n– GV chốt: ${enrichment.spec.shlChot}`
        : `\n– GV chốt: Các con hãy ghi nhớ và thực hiện tốt nội dung bài học "${options.overrideDisplayTopicTitle || enrichment.spec.lessonTitle}" mỗi ngày nhé.`;
    }

    return {
      name: finalName,
      time: String(act.time || '5 phút').trim(),
      goal: String(act.goal || '').replace(/^(?:a\.\s*)?Mục tiêu\s*:\s*/i, '').trim(),
      procedure: proc,
      expectedOutput: act.expectedOutput,
    };
  });

  // Đảm bảo có tiêu đề cha cho mục 2 và mục 3 nếu thiếu
  const hasParent2 = cleanedOrd.some((a) => /^2\.\s*Hoạt động 2/i.test(a.name));
  if (!hasParent2) {
    const idx21 = cleanedOrd.findIndex((a) => /^2\.1/.test(a.name));
    if (idx21 >= 0) {
      cleanedOrd.splice(idx21, 0, {
        name: '2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau (9 phút)',
        time: '',
        goal: '',
        procedure: '',
      });
    }
  }
  const hasParent3 = cleanedOrd.some((a) => /^3\.\s*Hoạt động 3/i.test(a.name));
  if (!hasParent3) {
    const idx31 = cleanedOrd.findIndex((a) => /^3\.1/.test(a.name));
    if (idx31 >= 0) {
      cleanedOrd.splice(idx31, 0, {
        name: '3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút)',
        time: '',
        goal: '',
        procedure: '',
      });
    }
  }

  if (includeHskt && !cleanedOrd.some((a) => /–\s*HSKT\s*:/i.test(String(a.procedure || '')))) {
    const idx31Hskt = cleanedOrd.findIndex((a) => /^3\.1/i.test(a.name));
    if (idx31Hskt >= 0) {
      cleanedOrd[idx31Hskt] = {
        ...cleanedOrd[idx31Hskt],
        procedure: `${cleanedOrd[idx31Hskt].procedure}\n– HSKT: Thực hành một thao tác đơn giản cùng bạn ngồi cạnh với sự hướng dẫn trực tiếp, thân thiện của GV.`,
      };
    }
  }

  const balanced = rebalanceMinutesTo35(cleanedOrd);
  return syncPeriodFromOrdered(rawPeriod, balanced, canonical, reflection2Lines, enrichment, options.overrideDisplayTopicTitle);
}

function syncPeriodFromOrdered(
  rawPeriod: any,
  ord: Grade1ShlOrderedActivity[],
  canonical: any,
  reflection2Lines: string,
  enrichment: Grade1ShlWeekEnrichment,
  overrideDisplayTopicTitle?: string
): any {
  const act1 = ord.find((a) => /^1\./.test(a.name)) || canonical.activities.warmup;
  const act21 = ord.find((a) => /^2\.1/.test(a.name));
  const act22 = ord.find((a) => /^2\.2/.test(a.name));
  const act3Subs = ord.filter((a) => /^3\.\d+/.test(a.name));
  const act4 = ord.find((a) => /^4\./.test(a.name)) || canonical.activities.application;

  const act2TimeSum = (parseMinutesFromTimeStr(act21?.time) + parseMinutesFromTimeStr(act22?.time)) || 9;
  const act3TimeSum = act3Subs.reduce((s, a) => s + parseMinutesFromTimeStr(a.time), 0) || 17;

  const act2Merged = {
    name: '2. Hoạt động 2: Sơ kết tuần và thảo luận kế hoạch tuần sau',
    time: `${act2TimeSum} phút`,
    goal: [act21?.goal, act22?.goal].filter(Boolean).join(' '),
    procedure: [act21, act22]
      .filter(Boolean)
      .map((a) => `${a!.name} (${a!.time})\n${a!.procedure}`)
      .join('\n\n'),
  };
  const act3Merged = {
    name: '3. Hoạt động 3: Sinh hoạt theo chủ đề',
    time: `${act3TimeSum} phút`,
    goal: act3Subs.map((a) => a.goal).filter(Boolean).join(' '),
    procedure: act3Subs
      .map((a) => `${a.name} (${a.time})\n${a.procedure}`)
      .join('\n\n'),
  };

  return {
    ...rawPeriod,
    periodIndex: canonical.periodIndex,
    periodPPCT: rawPeriod?.periodPPCT || canonical.periodPPCT,
    periodTitle: `Tiết ${canonical.periodIndex} – Sinh hoạt lớp: ${overrideDisplayTopicTitle || enrichment.topicCleanTitle}`,
    duration: '35 phút',
    orderedActivities: ord,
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

/**
 * Rà soát và chuẩn hóa kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 – Sinh hoạt lớp.
 * - Khi là đơn tiết SHL: chuẩn hóa toàn bộ header, YCCĐ, đồ dùng, 4 phần 35 phút và 2 dòng chấm điều chỉnh.
 * - Khi là chế độ 3 tiết ("all"): CHỈ chuẩn hóa Tiết 3 (Sinh hoạt lớp), giữ nguyên 100% Tiết 1 SHDC và Tiết 2 SHCD.
 */
export function verifyAndEnforceGrade1ShlPlan(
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
  if (Number(options.grade ?? plan.grade ?? 1) !== 1) return plan;

  const includeHskt = Boolean(options.includeHskt);
  const hasUploadedImages = Boolean(options.hasUploadedImages);
  const reflection2Lines = `${'.'.repeat(105)}\n${'.'.repeat(105)}`;
  const enrichment = buildGrade1ShlWeekEnrichment(
    options.week ?? plan.week,
    options.topic || plan.title,
    options.message,
    options.approvedDbRecord
  );

  // Khi là tuần chưa đối chiếu trang SGV in hoặc giáo viên tải ảnh trực tiếp, ưu tiên giữ tiêu đề cụ thể từ AI/SGV thay cho tiêu đề đoán
  const cleanedAiTitle = cleanShlDisplayTitle(String(plan.title || ''), enrichment.spec.week);
  const isGenericAiTitle =
    !cleanedAiTitle ||
    cleanedAiTitle.length < 6 ||
    /^sinh\s*hoạt\s*theo\s*chủ\s*đề(?:\s*tuần\s*\d+)?$/i.test(cleanedAiTitle) ||
    /^sinh\s*hoạt\s*lớp(?:\s*tuần\s*\d+)?$/i.test(cleanedAiTitle) ||
    /^kế\s*hoạch\s*bài\s*dạy/i.test(cleanedAiTitle);
  const effectiveDisplayTopicTitle =
    enrichment.isVerifiedFromSgvPage && !hasUploadedImages
      ? enrichment.topicCleanTitle
      : !isGenericAiTitle
      ? cleanedAiTitle
      : enrichment.isVerifiedFromSgvPage
      ? enrichment.topicCleanTitle
      : enrichment.spec.lessonTitle;

  const isAll3Mode =
    String(options.hdtnType || plan.hdtnType || '').toLowerCase() === 'all' ||
    (Array.isArray(plan.periods) && plan.periods.length >= 3);

  if (isAll3Mode && Array.isArray(plan.periods) && plan.periods.length >= 3) {
    const updatedPeriods = plan.periods.map((p: any, idx: number) => {
      if (idx === 2 || Number(p?.periodIndex) === 3) {
        return sanitizeAndStructureShlPeriod(p, enrichment, {
          periodIndex: 3,
          periodPPCT: p?.periodPPCT || 3,
          includeHskt,
          hasUploadedImages,
          overrideDisplayTopicTitle: effectiveDisplayTopicTitle,
        });
      }
      return p;
    });
    return {
      ...plan,
      week: enrichment.spec.week,
      periods: updatedPeriods,
      reflection: reflection2Lines,
      postLessonReflection: reflection2Lines,
    };
  }

  // Chế độ đơn tiết Sinh hoạt lớp Lớp 1
  if (!includeHskt) {
    delete plan.disabledStudents;
    delete plan.hasHsktRequest;
    if (plan.objectives) delete plan.objectives.disabledStudents;
  } else {
    plan.hasHsktRequest = true;
    if (!Array.isArray(plan.disabledStudents) || plan.disabledStudents.length === 0) {
      plan.disabledStudents = [
        'Tham gia các hoạt động sinh hoạt lớp phù hợp khả năng dưới sự khích lệ, hướng dẫn trực tiếp và nhẹ nhàng của GV.',
      ];
    }
  }

  if (!options.includeIntegration) {
    plan.digitalIntegration = '';
    plan.digitalIntegrationNotes = '';
  }
  delete plan.realLifeConnection;

  const targetP =
    Array.isArray(plan.periods) && plan.periods.length > 0
      ? plan.periods[0]
      : {
          periodIndex: 1,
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
        };

  const sanitizedPeriod = sanitizeAndStructureShlPeriod(targetP, enrichment, {
    periodIndex: 1,
    periodPPCT: plan.periodPPCT || 3,
    includeHskt,
    hasUploadedImages,
    overrideDisplayTopicTitle: effectiveDisplayTopicTitle,
  });

  const cleanList = (arr: any, fallback: string[]) => {
    const cleaned = Array.isArray(arr)
      ? arr
          .map((x: any) => sanitizeGrade1ShlProcedureText(String(x || ''), includeHskt))
          .filter((x: string) => Boolean(x) && x !== '.')
      : [];
    return cleaned.length > 0 ? cleaned : fallback;
  };

  const fb = buildGrade1ShlFallbackPlan({
    week: enrichment.spec.week,
    topic: options.topic,
    message: options.message,
    includeHskt,
    schoolName: plan.schoolName,
    schoolYear: plan.schoolYear,
    periodPPCT: plan.periodPPCT,
    approvedDbRecord: options.approvedDbRecord,
  }).fullPlan;

  const specializedCompetence = cleanList(
    plan.specializedCompetence || plan.objectives?.specializedCompetence,
    fb.specializedCompetence
  );
  const generalCompetence = cleanList(
    plan.generalCompetence || plan.objectives?.generalCompetence,
    fb.generalCompetence
  );
  const qualities = cleanList(
    plan.qualities || plan.objectives?.qualities,
    fb.qualities
  );

  let equipmentTeacher = cleanList(
    plan.teacherEquipment || plan.equipmentTeacher || plan.teachingEquipment?.teacher,
    enrichment.teacherEquipment
  );
  if (!includeHskt) {
    equipmentTeacher = equipmentTeacher.filter((item: string) => !/khuyết tật|hskt/i.test(item));
  }
  const equipmentStudents = cleanList(
    plan.studentEquipment || plan.equipmentStudents || plan.teachingEquipment?.students,
    enrichment.studentEquipment
  );

  return {
    ...plan,
    title: `Sinh hoạt lớp: ${effectiveDisplayTopicTitle}`,
    subject: 'Hoạt động trải nghiệm',
    grade: 1,
    textbook: 'Kết nối tri thức với cuộc sống',
    week: enrichment.spec.week,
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
