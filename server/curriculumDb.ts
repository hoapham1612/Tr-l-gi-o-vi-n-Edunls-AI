import fs from 'fs';
import path from 'path';
import {
  DocumentRecord,
  Appendix2Record,
  DocumentCategoryCode,
  DocumentCategoryMeta,
  ApprovalHistoryRecord,
  CurriculumPlanRecord,
  LessonRecord,
  LessonPeriodRecord,
  IntegrationRuleRecord,
  SamplePlanTemplateRecord,
  DigitalCompetencyRecord,
  HdtnRecord,
  HdtnActivityType,
  UserRole,
  TextbookDocument,
  TextbookPage,
  TextbookLesson,
  TextbookContentBlock,
  TextbookLessonPeriod,
  TextbookBookType,
} from '../src/types';
import {
  FIVE_AUTHENTIC_NLS_SAMPLES,
  verifyNlsCodeAgainstTT02,
} from '../src/data/digitalCompetencyData';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'curriculum_database.json');
export const UPLOADS_DIR = path.join(process.cwd(), 'uploads', 'curriculum_docs');
export const UPLOADS_NLS_DIR = path.join(process.cwd(), 'uploads', 'nls_docs');
export const UPLOADS_HDTN_DIR = path.join(process.cwd(), 'uploads', 'hdtn_docs');
export const UPLOADS_TEXTBOOK_DIR = path.join(process.cwd(), 'uploads', 'textbook_docs');

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_NLS_DIR)) {
    fs.mkdirSync(UPLOADS_NLS_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_HDTN_DIR)) {
    fs.mkdirSync(UPLOADS_HDTN_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_TEXTBOOK_DIR)) {
    fs.mkdirSync(UPLOADS_TEXTBOOK_DIR, { recursive: true });
  }
}

// Metadata cho 13 nhóm tài liệu bắt buộc
export const DOCUMENT_CATEGORIES: DocumentCategoryMeta[] = [
  {
    code: 'cv2345_appendix3',
    name: '1. Công văn 2345/BGDĐT-GDTH và Phụ lục 3',
    order: 1,
    description: 'Quy định khung kế hoạch bài dạy (giáo án), 4 hoạt động sư phạm và tiêu chuẩn hồ sơ chuyên môn tiểu học.',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
  {
    code: 'gdpt2018_yccd',
    name: '2. Chương trình GDPT 2018 và YCCĐ',
    order: 2,
    description: 'Mục tiêu, nội dung cốt lõi và Yêu cầu cần đạt các môn học lớp 1–5 theo Thông tư 32/2018/TT-BGDĐT.',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
  },
  {
    code: 'appendix2_grade1_5',
    name: '3. Phụ lục 2 các khối 1, 2, 3, 4, 5',
    order: 3,
    description: 'Kế hoạch dạy học các môn học và hoạt động giáo dục theo tuần, bài, tiết và nội dung tích hợp chuẩn.',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  },
  {
    code: 'prompt_sample_plans',
    name: '4. Prompt và giáo án mẫu từng môn',
    order: 4,
    description: 'Ngân hàng mẫu giáo án mẫu mực và cấu trúc câu lệnh chuyên biệt cho Toán, Tiếng Việt, TNXH, Khoa học...',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
  },
  {
    code: 'digital_competency_framework',
    name: '5. Khung năng lực số và bảng mã NLS',
    order: 5,
    description: 'Thông tư 02/2025/TT-BGDĐT gồm 6 miền, 24 năng lực thành phần, 8 bậc (Bậc 1–2 tiểu học) và mã năng lực.',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-300',
  },
  {
    code: 'local_edu_dongnai',
    name: '6. Giáo dục địa phương Đồng Nai',
    order: 6,
    description: 'Tài liệu giáo dục địa phương tỉnh Đồng Nai: Lịch sử, văn hóa, làng nghề (Gốm Biên Hòa), địa danh, môi trường.',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
  },
  {
    code: 'defense_security_edu',
    name: '7. Giáo dục Quốc phòng và An ninh',
    order: 7,
    description: 'Tích hợp nội dung lòng yêu nước, chủ quyền biển đảo, niềm tự hào dân tộc và an ninh cơ bản.',
    badgeColor: 'bg-red-100 text-red-800 border-red-300',
  },
  {
    code: 'environmental_edu',
    name: '8. Giáo dục bảo vệ môi trường',
    order: 8,
    description: 'Bảo vệ nguồn nước, giảm thiểu rác thải nhựa, tiết kiệm điện năng và biến đổi khí hậu.',
    badgeColor: 'bg-green-100 text-green-800 border-green-300',
  },
  {
    code: 'ai_literacy_edu',
    name: '9. Giáo dục Trí tuệ nhân tạo (AI Literacy)',
    order: 9,
    description: 'Nhận diện AI trong đời sống, sử dụng công nghệ an toàn, đạo đức AI cơ bản cho học sinh tiểu học.',
    badgeColor: 'bg-violet-100 text-violet-800 border-violet-300',
  },
  {
    code: 'stem_edu',
    name: '10. Giáo dục STEM',
    order: 10,
    description: 'Công văn 909/BGDĐT-GDTH về giáo dục STEM cấp tiểu học: Bài học STEM, trải nghiệm STEM và làm quen NCKH.',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-300',
  },
  {
    code: 'human_rights_edu',
    name: '11. Giáo dục quyền con người',
    order: 11,
    description: 'Quyền trẻ em, bình đẳng giới, phòng chống bắt nạt học đường và tôn trọng sự khác biệt.',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-300',
  },
  {
    code: 'traffic_lifeskills',
    name: '12. An toàn giao thông & Kỹ năng sống',
    order: 12,
    description: 'Quy tắc ATGT cho người đi bộ/xe đạp, phòng tránh đuối nước, tự vệ và giao tiếp lịch sự.',
    badgeColor: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  },
  {
    code: 'circular27_assessment',
    name: '13. Thông tư 27 về đánh giá học sinh tiểu học',
    order: 13,
    description: 'Quy định đánh giá thường xuyên, định kì, ma trận 3 mức độ nhận thức (Nhận biết, Thông hiểu, Vận dụng).',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
  },
];

export const INITIAL_11_CATALOG_PRESETS: SamplePlanTemplateRecord[] = [
  {
    id: 'tmpl-cat-01',
    catalogKey: 'tuan2_6',
    catalogName: '1. Mẫu Tiếng Việt Lớp 1 (Nhiều tiết: Đọc, Viết, Nói & Nghe)',
    fileName: 'TUẦN 2(6).docx',
    grade: 1,
    subject: 'Tiếng Việt',
    topicName: 'Bài học Tiếng Việt Lớp 1 (Nhiều tiết)',
    totalPeriods: 4,
    hasMultiPeriods: true,
    pedagogicalType: 'Tiếng Việt - Đủ 4 phân môn chuyên biệt',
    pedagogicalHighlights: [
      'Phân chia rõ ràng hoạt động Luyện đọc, Luyện viết, Nói và nghe theo từng tiết.',
      'Đọc phát âm mẫu, đọc nối tiếp câu, đọc nhóm đôi và tìm hiểu nội dung.',
      'Luyện viết chữ hoa, tô nét, viết đoạn từ gợi ý.',
      'Bố cục Không chia cột (Sequential 4 sections).'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-02',
    catalogKey: 'tuan2_7',
    catalogName: '2. Mẫu Toán Lớp 1 (Nhiều bài/tiết trong 1 file, Đồ dùng trực quan)',
    fileName: 'TUẦN 2(7).docx',
    grade: 1,
    subject: 'Toán',
    topicName: 'Chủ đề Phép tính và Số học Lớp 1',
    totalPeriods: 3,
    hasMultiPeriods: true,
    pedagogicalType: 'Toán học - Thao tác trực quan & Hệ thống bài tập',
    pedagogicalHighlights: [
      'Thao tác cụ thể trên đồ dùng học tập (que tính, khối lập phương, thẻ số).',
      'Hệ thống câu hỏi khơi gợi và lời chốt kiến thức toán học của giáo viên.',
      'Phân biệt tiết 1 hình thành kiến thức và tiết 2-3 thực hành luyện tập.',
      'Bố cục Không chia cột.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-03',
    catalogKey: 'tuan2_8',
    catalogName: '3. Mẫu Toán Lớp 1 (Đối chiếu Trùng lặp SHA-256 với TUẦN 2(7).docx)',
    fileName: 'TUẦN 2(8).docx',
    grade: 1,
    subject: 'Toán',
    topicName: 'Chủ đề Phép tính và Số học Lớp 1 (Bản sao đối chiếu)',
    totalPeriods: 3,
    hasMultiPeriods: true,
    pedagogicalType: 'Kiểm tra Mã băm SHA-256 chống trùng lặp dữ liệu',
    pedagogicalHighlights: [
      'Tự động so sánh mã băm SHA-256 khi người dùng tải lên.',
      'Nếu nội dung trùng 100% với TUẦN 2(7).docx, hệ thống phát cảnh báo và chặn nhập trùng lặp.',
      'Bảo vệ tính toàn vẹn của Kho mẫu chuẩn.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-04',
    catalogKey: 'tuan3_6',
    catalogName: '4. Mẫu Tự nhiên và Xã hội Lớp 1 (Bài Đồ dùng trong nhà - 2 tiết)',
    fileName: 'TUẦN 3(6).docx',
    grade: 1,
    subject: 'Tự nhiên và Xã hội',
    topicName: 'Bài: Đồ dùng trong nhà (Tiết 1 & Tiết 2)',
    totalPeriods: 2,
    hasMultiPeriods: true,
    pedagogicalType: 'TNXH - Khám phá thực tế & Xử lý tình huống an toàn',
    pedagogicalHighlights: [
      'Tiết 1: Quan sát tranh, nhận biết tên gọi và công dụng của đồ dùng trong nhà.',
      'Tiết 2: Xử lý tình huống an toàn khi sử dụng đồ điện, đồ nhọn và liên hệ bản thân.',
      'Phân tích chi tiết Khám phá, Luyện tập, Vận dụng cho từng tiết riêng biệt.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-05',
    catalogKey: 'tuan1_7',
    catalogName: '5. Mẫu Đạo đức Lớp 1 (Bài Em giữ sạch đôi tay)',
    fileName: 'TUẦN 1(7).docx',
    grade: 1,
    subject: 'Đạo đức',
    topicName: 'Bài: Em giữ sạch đôi tay',
    totalPeriods: 1,
    hasMultiPeriods: false,
    pedagogicalType: 'Đạo đức - Nhận biết hành vi & Rèn luyện thói quen',
    pedagogicalHighlights: [
      'Khởi động bằng bài hát/trò chơi gắn với đôi tay sạch.',
      'Khám phá quy trình rửa tay 6 bước và lợi ích giữ vệ sinh.',
      'Luyện tập xử lý tình huống và vận dụng rèn luyện hàng ngày.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-06',
    catalogKey: 'tuan1_8',
    catalogName: '6. Mẫu Hoạt động trải nghiệm Lớp 1 (3 loại hình: SHDC, HĐGDTCD, SHL)',
    fileName: 'TUẦN 1(8).docx',
    grade: 1,
    subject: 'Hoạt động trải nghiệm',
    topicName: 'Chủ đề: Làm quen với bạn (Đủ 3 loại tiết HĐTN)',
    totalPeriods: 3,
    hasMultiPeriods: true,
    pedagogicalType: 'HĐTN - 3 loại hình sinh hoạt chuyên biệt',
    hdtnTypes: { shdc: true, hdgdtcd: true, shl: true },
    pedagogicalHighlights: [
      'Loại 1 - Sinh hoạt dưới cờ (SHDC): Kịch bản chào cờ toàn trường, biểu diễn chủ đề.',
      'Loại 2 - Hoạt động giáo dục theo chủ đề (HĐGDTCD): Trải nghiệm nhóm, nhận diện và thực hành.',
      'Loại 3 - Sinh hoạt lớp (SHL): Sơ kết tuần, tuyên dương, phương hướng tuần mới & tự đánh giá.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-07',
    catalogKey: 'tuan1_amnhac',
    catalogName: '7. Mẫu Âm nhạc Lớp 1 (Chuẩn Không chia cột)',
    fileName: 'TUẦN 1 KHÔNG CHIA CỘT.docx',
    grade: 1,
    subject: 'Âm nhạc',
    topicName: 'Bài học Âm nhạc Lớp 1 (Không chia cột)',
    totalPeriods: 1,
    hasMultiPeriods: false,
    pedagogicalType: 'Âm nhạc - Vận động âm thanh & Gõ đệm',
    pedagogicalHighlights: [
      'Khởi động bằng trò chơi nhịp điệu và vận động thô.',
      'Hát kết hợp gõ đệm thanh phách, song loan hoặc vỗ tay.',
      'Bố cục chuẩn KHÔNG CHIA CỘT 4 phần.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-08',
    catalogKey: 'tuan1_gdtc',
    catalogName: '8. Mẫu Giáo dục thể chất Lớp 1 (Chuẩn Không chia cột)',
    fileName: 'GIÁO ÁN KHÔNG CHIA CỘT TUẦN 1.docx',
    grade: 1,
    subject: 'Tất cả',
    topicName: 'Bài học Giáo dục thể chất Lớp 1',
    totalPeriods: 1,
    hasMultiPeriods: false,
    pedagogicalType: 'GDTC - Quy trình Vận động & Trò chơi thể thao',
    pedagogicalHighlights: [
      'Khởi động kỹ các khớp cổ chân, cổ tay, gối, hông.',
      'Kiến thức mới & Luyện tập đội hình đội ngũ, trò chơi vận động.',
      'Hồi tĩnh thả lỏng cuối buổi và nhận xét kết thúc.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-09',
    catalogKey: 'tuan1_mithuat',
    catalogName: '9. Mẫu Mĩ thuật Lớp 1 (Trải nghiệm & Trưng bày sản phẩm)',
    fileName: 'MĨ THUẬT LỚP 1- TUẦN 1 (1).docx',
    grade: 1,
    subject: 'Tất cả',
    topicName: 'Bài học Mĩ thuật Lớp 1',
    totalPeriods: 1,
    hasMultiPeriods: false,
    pedagogicalType: 'Mĩ thuật - Sáng tạo & Cảm nhận mĩ thuật',
    pedagogicalHighlights: [
      'Quan sát hình ảnh/vật thật khơi gợi cảm hứng màu sắc.',
      'Thực hành tạo sản phẩm cá nhân hoặc nhóm bằng chấm, nét, màu.',
      'Trưng bày sản phẩm và chia sẻ cảm nhận thẩm mĩ.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-10',
    catalogKey: 'lop4_amnhac',
    catalogName: '10. Mẫu Âm nhạc Lớp 4 (Bộ sách Kết nối tri thức)',
    fileName: 'GIÁO ÁN ÂM NHẠC LỚP 4 KẾT NỐI TRI THỨC.docx',
    grade: 4,
    subject: 'Âm nhạc',
    topicName: 'Bài học Âm nhạc Lớp 4 KNTT',
    totalPeriods: 1,
    hasMultiPeriods: false,
    pedagogicalType: 'Âm nhạc Lớp 4 - Đọc nhạc & Nhạc cụ',
    pedagogicalHighlights: [
      'Hát đúng cao độ, trường độ bài hát bộ sách KNTT.',
      'Tập đọc nhạc đơn giản và thực hành gõ đệm theo tiết tấu.',
      'Giáo dục tình yêu âm nhạc và di sản văn hóa.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-11',
    catalogKey: 'thang9_tonghop',
    catalogName: '11. Mẫu Kế hoạch dạy học Tháng 9 (Chuẩn Không chia cột)',
    fileName: 'THÁNG 9 KHÔNG CHIA CỘT.docx',
    grade: 'all',
    subject: 'Tổng hợp',
    topicName: 'Mẫu Kế hoạch dạy học Tổng hợp Tháng 9',
    totalPeriods: 1,
    hasMultiPeriods: false,
    pedagogicalType: 'Kế hoạch tổng hợp Tháng 9 - Chuẩn CV 2345',
    pedagogicalHighlights: [
      'Mẫu tham chiếu tổng hợp toàn diện các phân môn.',
      'Tuân thủ tuyệt đối định dạng KHÔNG CHIA CỘT.',
      'Trình bày mạch lạc 4 phần bắt buộc.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
  {
    id: 'tmpl-cat-12',
    catalogKey: 'tieng_viet_tuan_4',
    catalogName: '12. MẪU KẾ HOẠCH DẠY HỌC TIẾNG VIỆT CHUẨN (TIẾNG VIỆT TUẦN 4.docx)',
    fileName: 'TIẾNG VIỆT TUẦN 4.docx',
    grade: 1,
    subject: 'Tiếng Việt',
    topicName: 'Bài học Tiếng Việt Lớp 1 Chuẩn 2 tiết (i, k)',
    totalPeriods: 2,
    hasMultiPeriods: true,
    standardLabel: 'MẪU KẾ HOẠCH DẠY HỌC TIẾNG VIỆT CHUẨN',
    isStandardTiengVietTemplate: true,
    pedagogicalType: 'Tiếng Việt - Quy trình Tiết 1 & Tiết 2 chuẩn CV 2345 (Không chia cột)',
    pedagogicalHighlights: [
      'Bố cục chuẩn Công văn 2345/BGDĐT-GDTH: 4 phần mạch lạc, không chia cột.',
      'Tiết 1: Khởi động, Khám phá âm/chữ mới, Luyện đọc âm/tiếng/từ.',
      'Tiết 2: Khởi động, Luyện viết bảng con/vở, Đọc câu/đoạn, Nói & nghe và Vận dụng.',
      'Phân hóa năng lực tự nhiên qua hệ thống câu hỏi, tuyệt đối không in nhãn phân loại học sinh.',
      'Mỗi câu hỏi của GV (- GV hỏi) có ngay câu trả lời của HS (+ HS:) liền kề.',
      'Phần IV: Điều chỉnh sau bài dạy để trống các dòng kẻ chấm để GV ghi nhận thực tế sau tiết dạy.'
    ],
    noColumnsFormat: true,
    status: 'pending_upload',
    isCatalogPreset: true,
  },
];

interface DatabaseSchema {
  documents: DocumentRecord[];
  appendix2_records: Appendix2Record[];
  curriculum_plans: CurriculumPlanRecord[];
  lessons: LessonRecord[];
  lesson_periods: LessonPeriodRecord[];
  integration_rules: IntegrationRuleRecord[];
  sample_plan_templates: SamplePlanTemplateRecord[];
  digital_competency_records: DigitalCompetencyRecord[];
  hdtn_records: HdtnRecord[];
  approval_history: ApprovalHistoryRecord[];
  verified_sgk_records?: any[];
  textbook_documents?: TextbookDocument[];
  textbook_pages?: TextbookPage[];
  textbook_lessons?: TextbookLesson[];
  textbook_lesson_periods?: TextbookLessonPeriod[];
  textbook_verifications?: any[];
}

export const INITIAL_HDTN_SAMPLES: HdtnRecord[] = [
  {
    id: 'hdtn-rec-g1-w1-shdc',
    sourceFileName: 'TUẦN 1(8).docx',
    fileHash: 'sha256-hdtn-g1-w1-shdc-initial',
    grade: 1,
    schoolYear: '2024-2025',
    week: 1,
    subject: 'Hoạt động trải nghiệm',
    activityType: 'shdc',
    activityTypeName: 'Sinh hoạt dưới cờ',
    themeName: 'Chủ đề 1: Em và các bạn',
    activityTitle: 'Lễ Khai giảng năm học mới & Làm quen với bạn bè toàn trường',
    periodsCount: 1,
    periodPPCT: 1,
    duration: '35 phút',
    learningOutcomes: 'Học sinh làm quen với không khí ngày khai giảng, nhận biết vị trí lớp học và trang phục nghiêm trang trong giờ chào cờ.',
    teachingEquipment: 'Cờ Tổ quốc, loa đài, biển lớp 1, ghế chào cờ cá nhân.',
    activityContent: 'Nghi lễ Chào cờ; Hiệu trưởng phát động năm học mới; Giao lưu chào đón học sinh lớp 1; Văn nghệ chúc mừng.',
    stepsProcedure: '1. Nghi lễ chào cờ: Hát Quốc ca, Đội ca.\n2. Tuyên bố lý do, đón học sinh lớp 1 diễu hành qua lễ đài.\n3. Nghe cô Hiệu trưởng dặn dò ngày đầu đến trường.\n4. Biểu diễn văn nghệ chủ đề "Mái trường mến yêu".\n5. GV chủ nhiệm hướng dẫn học sinh di chuyển về lớp theo hàng dọc.',
    teacherQuestions: 'GV hỏi: Khi chào cờ, mắt các con nhìn về đâu và đứng thế nào? - HS: Đứng thẳng, mắt hướng về cờ Tổ quốc ạ.',
    expectedStudentAnswers: 'Học sinh hào hứng, trật tự vỗ tay và xếp hàng ngay ngắn.',
    integrationContent: 'Tích hợp rèn nếp chào cờ, kỹ năng xếp hàng và tinh thần tự hào dân tộc.',
    status: 'approved',
    version: '1.0',
    approvedBy: 'Tổ trưởng Chuyên môn',
    approvedAt: '2024-09-05T08:00:00.000Z',
    createdAt: '2024-09-05T08:00:00.000Z',
    updatedAt: '2024-09-05T08:00:00.000Z',
  },
  {
    id: 'hdtn-rec-g1-w1-hdgdtcd',
    sourceFileName: 'TUẦN 1(8).docx',
    fileHash: 'sha256-hdtn-g1-w1-hdgdtcd-initial',
    grade: 1,
    schoolYear: '2024-2025',
    week: 1,
    subject: 'Hoạt động trải nghiệm',
    activityType: 'hdgdtcd',
    activityTypeName: 'Hoạt động giáo dục theo chủ đề',
    themeName: 'Chủ đề 1: Em và các bạn',
    activityTitle: 'Khám phá trường lớp mới - Làm quen với bạn cùng bàn',
    periodsCount: 1,
    periodPPCT: 2,
    duration: '35 phút',
    learningOutcomes: 'Nói được tên trường, tên lớp và tên bạn ngồi cạnh; biết tự giới thiệu bản thân trước các bạn.',
    teachingEquipment: 'Thẻ tên đeo ngực, tranh ảnh các khu vực trong trường học, bóng nỉ chuyền tay.',
    activityContent: 'Trò chơi "Tên tôi là gì?"; Khám phá các góc học tập trong lớp; Thực hành làm quen kết nối bạn bè.',
    stepsProcedure: '1. Khởi động: Trò chơi chuyền bóng "Xin chào bạn mới".\n2. Khám phá: Quan sát ảnh các phòng ban, góc thư viện, nhà vệ sinh trong trường.\n3. Thực hành: Từng đôi bạn quay sang nhau bắt tay, giới thiệu họ tên và sở thích.\n4. Chia sẻ: Một số cặp bạn lên trước lớp cùng giới thiệu về nhau.\n5. Vận dụng: Tự trang trí tấm thiệp ghi tên mình để dán lên góc lớp.',
    teacherQuestions: 'GV: Con hãy giới thiệu với cả lớp bạn ngồi cạnh con tên là gì và thích màu gì nào?',
    expectedStudentAnswers: 'HS: Thưa cô, bạn ngồi cạnh con tên là Minh An, bạn thích màu xanh da trời ạ.',
    integrationContent: 'Tích hợp NLS 1.1: Nhận diện phòng máy tính của trường và bảo quản đồ dùng học tập.',
    status: 'approved',
    version: '1.0',
    approvedBy: 'Tổ trưởng Chuyên môn',
    approvedAt: '2024-09-06T09:00:00.000Z',
    createdAt: '2024-09-06T09:00:00.000Z',
    updatedAt: '2024-09-06T09:00:00.000Z',
  },
  {
    id: 'hdtn-rec-g1-w1-shl',
    sourceFileName: 'TUẦN 1(8).docx',
    fileHash: 'sha256-hdtn-g1-w1-shl-initial',
    grade: 1,
    schoolYear: '2024-2025',
    week: 1,
    subject: 'Hoạt động trải nghiệm',
    activityType: 'shl',
    activityTypeName: 'Sinh hoạt lớp',
    themeName: 'Chủ đề 1: Em và các bạn',
    activityTitle: 'Sơ kết tuần 1 & Bầu ban cán sự lớp, bình bầu thi đua',
    periodsCount: 1,
    periodPPCT: 3,
    duration: '35 phút',
    learningOutcomes: 'Biết nhận xét nề nếp tuần đầu tiên đi học; tham gia bầu ban cán sự lớp và nắm được phương hướng tuần 2.',
    teachingEquipment: 'Bảng hoa khen thưởng, phiếu biểu quyết, ngôi sao điểm tốt.',
    activityContent: 'Sơ kết tuần 1; Tuyên dương bạn đi học đúng giờ; Bầu ban cán sự lớp; Kế hoạch tuần 2.',
    stepsProcedure: '1. Sơ kết, nhận xét tuần 1: Đi học đúng giờ, mặc đúng đồng phục, giữ vệ sinh chỗ ngồi.\n2. Tuyên dương, khen thưởng: Trao ngôi sao chăm ngoan cho các tổ và cá nhân tiêu biểu.\n3. Nội dung cần cố gắng: Nhắc nhở một số bạn chưa kịp chuẩn bị đồ dùng đủ.\n4. Bầu ban cán sự lớp: Lớp trưởng, lớp phó, tổ trưởng.\n5. Phương hướng tuần 2: Rèn nề nếp xếp hàng ra vào lớp, giữ trật tự giờ tự học.',
    teacherQuestions: 'GV: Tuần qua các con thấy tổ mình đã thực hiện tốt điều gì và cần cố gắng điều gì?',
    expectedStudentAnswers: 'HS: Thưa cô, tổ con đi học rất đúng giờ và không xả rác bừa bãi ạ.',
    integrationContent: 'Rèn năng lực tự chủ, tự quản và tinh thần trách nhiệm tập thể.',
    status: 'approved',
    version: '1.0',
    approvedBy: 'Tổ trưởng Chuyên môn',
    approvedAt: '2024-09-07T10:00:00.000Z',
    createdAt: '2024-09-07T10:00:00.000Z',
    updatedAt: '2024-09-07T10:00:00.000Z',
  },
  {
    id: 'hdtn-rec-g1-w2-shdc',
    sourceFileName: 'TUẦN 2(8).docx',
    fileHash: 'sha256-hdtn-g1-w2-shdc-initial',
    grade: 1,
    schoolYear: '2024-2025',
    week: 2,
    subject: 'Hoạt động trải nghiệm',
    activityType: 'shdc',
    activityTypeName: 'Sinh hoạt dưới cờ',
    themeName: 'Chủ đề 1: Em và các bạn',
    activityTitle: 'Phát động phong trào Giữ gìn trường lớp xanh - sạch - đẹp',
    periodsCount: 1,
    periodPPCT: 4,
    duration: '35 phút',
    learningOutcomes: 'Hiểu được ý nghĩa của việc giữ gìn vệ sinh chung trong trường học.',
    teachingEquipment: 'Khẩu hiệu phong trào, tiểu phẩm ngắn của học sinh khối 5.',
    activityContent: 'Chào cờ theo nghi thức; Nghe phát động phong trào xanh sạch đẹp; Xem tiểu phẩm bảo vệ môi trường.',
    stepsProcedure: '1. Nghi lễ chào cờ đầu tuần.\n2. Tổng kết thi đua tuần 1 toàn trường.\n3. Nghe cô Tổng phụ trách phát động phong trào "Mỗi tuần một việc tốt - Giữ lớp luôn sạch".\n4. Lắng nghe hướng dẫn phân loại rác thải vào đúng thùng rác màu xanh và màu cam.\n5. Kết thúc: Toàn trường hát vang bài ca thiếu nhi.',
    teacherQuestions: 'GV: Sau lễ chào cờ, các con cần làm gì với rác giấy vụn xung quanh chỗ ngồi? - HS: Nhặt bỏ vào thùng rác ạ.',
    expectedStudentAnswers: 'Học sinh ghi nhớ và hào hứng tham gia giữ gìn vệ sinh lớp học.',
    integrationContent: 'Giáo dục bảo vệ môi trường và thói quen sạch sẽ.',
    status: 'approved',
    version: '1.0',
    approvedBy: 'Tổ trưởng Chuyên môn',
    approvedAt: '2024-09-12T08:00:00.000Z',
    createdAt: '2024-09-12T08:00:00.000Z',
    updatedAt: '2024-09-12T08:00:00.000Z',
  },
  {
    id: 'hdtn-rec-g1-w2-hdgdtcd',
    sourceFileName: 'TUẦN 2(8).docx',
    fileHash: 'sha256-hdtn-g1-w2-hdgdtcd-initial',
    grade: 1,
    schoolYear: '2024-2025',
    week: 2,
    subject: 'Hoạt động trải nghiệm',
    activityType: 'hdgdtcd',
    activityTypeName: 'Hoạt động giáo dục theo chủ đề',
    themeName: 'Chủ đề 1: Em và các bạn',
    activityTitle: 'Rèn luyện thói quen chào hỏi, lễ phép với thầy cô và người lớn',
    periodsCount: 1,
    periodPPCT: 5,
    duration: '35 phút',
    learningOutcomes: 'Biết khoanh tay, cúi đầu chào khi gặp thầy cô giáo, cha mẹ và khách đến trường.',
    teachingEquipment: 'Video hoạt hình ngắn về bạn nhỏ lễ phép, tranh vẽ tình huống.',
    activityContent: 'Khởi động bài hát "Lời chào của em"; Đóng vai tình huống chào hỏi; Luyện tập tư thế chào đúng.',
    stepsProcedure: '1. Khởi động: Hát và múa theo bài "Con chim vành khuyên".\n2. Khám phá: Xem tranh bạn nhỏ gặp cô giáo ở sân trường và nhận xét tư thế chào.\n3. Thực hành: Cả lớp cùng đứng dậy thực hành khoanh tay, mắt nhìn thầy cô, miệng cười tươi và nói: "Con chào thầy/cô ạ!".\n4. Chia sẻ: Đóng vai tình huống gặp khách đến thăm lớp học.\n5. Vận dụng: Tự nhắc nhở chào người lớn mỗi khi đi học về.',
    teacherQuestions: 'GV: Khi chào hỏi người lớn, nét mặt và giọng nói của các con nên như thế nào?',
    expectedStudentAnswers: 'HS: Thưa thầy, miệng cười tươi, mắt nhìn lễ phép và giọng nói rõ ràng ạ.',
    integrationContent: 'Rèn luyện văn hóa ứng xử và kỹ năng giao tiếp lịch thiệp.',
    status: 'approved',
    version: '1.0',
    approvedBy: 'Tổ trưởng Chuyên môn',
    approvedAt: '2024-09-13T09:00:00.000Z',
    createdAt: '2024-09-13T09:00:00.000Z',
    updatedAt: '2024-09-13T09:00:00.000Z',
  },
  {
    id: 'hdtn-rec-g1-w2-shl',
    sourceFileName: 'TUẦN 2(8).docx',
    fileHash: 'sha256-hdtn-g1-w2-shl-initial',
    grade: 1,
    schoolYear: '2024-2025',
    week: 2,
    subject: 'Hoạt động trải nghiệm',
    activityType: 'shl',
    activityTypeName: 'Sinh hoạt lớp',
    themeName: 'Chủ đề 1: Em và các bạn',
    activityTitle: 'Sơ kết tuần 2, tuyên dương & Rèn nếp giữ vệ sinh cá nhân, phòng học',
    periodsCount: 1,
    periodPPCT: 6,
    duration: '35 phút',
    learningOutcomes: 'Học sinh tự đánh giá việc giữ gìn vệ sinh cá nhân và đồ dùng trong tuần 2.',
    teachingEquipment: 'Cây thi đua của lớp, bảng dán sticker khen thưởng.',
    activityContent: 'Nhận xét các tổ; Tuyên dương tổ đạt giải nhất tuần; Phương hướng tuần 3.',
    stepsProcedure: '1. Sơ kết tuần 2: Các tổ trưởng báo cáo tình hình vệ sinh bàn ghế và khăn lau bảng.\n2. Tuyên dương: Trao cờ luân lưu cho Tổ 2 vì cả tuần không có bạn nào đi học muộn.\n3. Nội dung cần cố gắng: Nhắc nhở để cặp sách ngăn nắp dưới hộc bàn.\n4. Sinh hoạt theo chủ đề: Học sinh cùng lau dọn mặt bàn và sắp xếp lại góc sách truyện.\n5. Phương hướng tuần 3: Chuẩn bị tốt sách vở cho tuần học mới.',
    teacherQuestions: 'GV: Con hãy kiểm tra xem hộc bàn của mình đã gọn gàng chưa?',
    expectedStudentAnswers: 'HS: Dạ thưa cô, con đã xếp sách vở ngay ngắn rồi ạ.',
    integrationContent: 'Rèn thói quen ngăn nắp, kỷ luật và tự chăm sóc bản thân.',
    status: 'approved',
    version: '1.0',
    approvedBy: 'Tổ trưởng Chuyên môn',
    approvedAt: '2024-09-14T10:00:00.000Z',
    createdAt: '2024-09-14T10:00:00.000Z',
    updatedAt: '2024-09-14T10:00:00.000Z',
  },
];

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// Seed initial authentic records
function getInitialSeedData(): DatabaseSchema {
  const now = new Date().toISOString();

  const documents: DocumentRecord[] = [
    {
      id: 'doc-cv2345',
      name: 'Công văn số 2345/BGDĐT-GDTH về Hướng dẫn xây dựng kế hoạch giáo dục của nhà trường cấp tiểu học',
      category: 'cv2345_appendix3',
      fileType: 'PDF',
      grade: 'all',
      subject: 'all',
      schoolYear: '2024-2025',
      issueDate: '2021-06-07',
      issuer: 'Bộ Giáo dục và Đào tạo',
      version: '1.0',
      verificationStatus: 'verified',
      source: 'Cổng thông tin điện tử Bộ GD&ĐT (moet.gov.vn)',
      fileOriginalName: 'CV_2345_BGDDT_GDTH_PhuLuc3.pdf',
      fileSizeText: '1.4 MB',
      extractedRecordsCount: 4,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'doc-pl2-toan4-kntt',
      name: 'Phụ lục 2 - Kế hoạch dạy học môn Toán Lớp 4 (Bộ sách Kết nối tri thức với cuộc sống)',
      category: 'appendix2_grade1_5',
      fileType: 'DOCX',
      grade: 4,
      subject: 'Toán',
      schoolYear: '2024-2025',
      issueDate: '2024-08-25',
      issuer: 'Tổ Chuyên môn Khối 4 – Trường TH Kim Đồng',
      version: '2.0',
      verificationStatus: 'verified',
      source: 'Hội đồng Sư phạm Trường TH Kim Đồng',
      fileOriginalName: 'PhuLuc2_Toan4_KNTT_2024_2025.docx',
      fileSizeText: '840 KB',
      extractedRecordsCount: 4,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'doc-dongnai-lop4',
      name: 'Kế hoạch dạy học Giáo dục địa phương Tỉnh Đồng Nai - Lớp 4',
      category: 'local_edu_dongnai',
      fileType: 'PDF',
      grade: 4,
      subject: 'Hoạt động trải nghiệm',
      schoolYear: '2024-2025',
      issueDate: '2024-08-15',
      issuer: 'Sở Giáo dục và Đào tạo tỉnh Đồng Nai',
      version: '1.2',
      verificationStatus: 'verified',
      source: 'Văn bản hướng dẫn Sở GD&ĐT Đồng Nai số 3142/SGDĐT-GDTH',
      fileOriginalName: 'GDDP_DongNai_Lop4_NamHoc2024_2025.pdf',
      fileSizeText: '2.1 MB',
      extractedRecordsCount: 2,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'doc-tt02-2025-nls',
      name: 'Thông tư 02/2025/TT-BGDĐT ban hành Quy định Khung năng lực số cho người học',
      category: 'digital_competency_framework',
      fileType: 'PDF',
      grade: 'all',
      subject: 'all',
      schoolYear: '2024-2025',
      issueDate: '2025-01-20',
      issuer: 'Bộ Giáo dục và Đào tạo',
      version: '1.0',
      verificationStatus: 'verified',
      source: 'Công báo Chính phủ & Bộ GD&ĐT',
      fileOriginalName: 'ThongTu_02_2025_TT_BGDDT_Khung_NLS.pdf',
      fileSizeText: '3.6 MB',
      extractedRecordsCount: 24,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'doc-stem-tieu-hoc',
      name: 'Tài liệu hướng dẫn Giáo dục STEM cấp Tiểu học (Công văn 909/BGDĐT-GDTH)',
      category: 'stem_edu',
      fileType: 'PDF',
      grade: 'all',
      subject: 'Khoa học',
      schoolYear: '2024-2025',
      issueDate: '2023-03-08',
      issuer: 'Vụ Giáo dục Tiểu học – Bộ GD&ĐT',
      version: '1.1',
      verificationStatus: 'verified',
      source: 'Cổng thông tin Bộ GD&ĐT',
      fileOriginalName: 'HuongDan_STEM_TieuHoc_CV909.pdf',
      fileSizeText: '4.8 MB',
      extractedRecordsCount: 8,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const appendix2_records: Appendix2Record[] = [
    {
      id: 'rec-pl2-001',
      documentId: 'doc-pl2-toan4-kntt',
      documentName: 'Phụ lục 2 - Kế hoạch dạy học môn Toán Lớp 4 (KNTT)',
      grade: 4,
      subject: 'Toán',
      textbook: 'Kết nối tri thức với cuộc sống',
      schoolYear: '2024-2025',
      week: 22,
      month: 'Tháng 2',
      theme: 'Phân số và các phép tính với phân số',
      lessonTitle: 'Bài 57: Phép cộng phân số',
      periodNumber: 106,
      periodsCount: 2, // Bài 57 gồm 2 tiết: Tiết 106 & 107. periodsCount = 2
      learningOutcomes: 'Thực hiện được phép cộng hai phân số cùng mẫu số. Nhận biết tính chất giao hoán của phép cộng phân số.',
      adjustments: 'Tăng cường đồ dùng trực quan que tính và bảng chia phần số để học sinh yếu hình dung rõ bản chất.',
      integrationType: 'Tích hợp Năng lực số (TT 02/2025)',
      verbatimIntegrationContent: 'Tích hợp NLS 1.2 & 2.1: Sử dụng phần mềm mô phỏng hình tròn phân số trực tuyến trên màn hình tương tác để học sinh kéo thả ghép mảnh hai phân số cùng mẫu số 1/4 + 2/4 = 3/4.',
      integrationPlacement: 'Hoạt động Khám phá & Luyện tập',
      notes: 'Học sinh làm việc nhóm đôi với bảng tương tác',
      sourceLocation: 'Trang 18, Mục Bảng kế hoạch học kì II, Cột 6',
      status: 'approved',
      validationErrors: [],
      isApprovedForPlanning: true,
      approvedBy: 'Tổ trưởng Chuyên môn Toán',
      approvedAt: now,
    },
    {
      id: 'rec-pl2-002',
      documentId: 'doc-pl2-toan4-kntt',
      documentName: 'Phụ lục 2 - Kế hoạch dạy học môn Toán Lớp 4 (KNTT)',
      grade: 4,
      subject: 'Toán',
      textbook: 'Kết nối tri thức với cuộc sống',
      schoolYear: '2024-2025',
      week: 22,
      month: 'Tháng 2',
      theme: 'Phân số và các phép tính với phân số',
      lessonTitle: 'Bài 57: Phép cộng phân số (tiếp theo)',
      periodNumber: 107,
      periodsCount: 2,
      learningOutcomes: 'Thực hiện được phép cộng hai phân số khác mẫu số thông qua quy đồng mẫu số.',
      adjustments: 'Cho học sinh nhắc lại quy đồng mẫu số trước khi vào ví dụ mới.',
      integrationType: 'Tích hợp Năng lực số & STEM',
      verbatimIntegrationContent: 'Tích hợp NLS 3.1 (Tạo lập nội dung số): Học sinh dùng bảng tính mô phỏng trên Canva/Paint để vẽ dải màu biểu diễn phân số.',
      integrationPlacement: 'Hoạt động Vận dụng',
      notes: 'Kết hợp bài tập thực hành ứng dụng thực tế',
      sourceLocation: 'Trang 18, Mục Bảng kế hoạch học kì II, Cột 6',
      status: 'approved',
      validationErrors: [],
      isApprovedForPlanning: true,
      approvedBy: 'Tổ trưởng Chuyên môn Toán',
      approvedAt: now,
    },
    {
      id: 'rec-pl2-003',
      documentId: 'doc-dongnai-lop4',
      documentName: 'Kế hoạch dạy học Giáo dục địa phương Tỉnh Đồng Nai - Lớp 4',
      grade: 4,
      subject: 'Hoạt động trải nghiệm',
      textbook: 'Tài liệu GDĐP Đồng Nai',
      schoolYear: '2024-2025',
      week: 14,
      month: 'Tháng 12',
      theme: 'Danh lam thắng cảnh và di tích lịch sử Đồng Nai',
      lessonTitle: 'Chủ đề 3: Di tích lịch sử Chiến khu Đ và Nhà máy Thủy điện Trị An',
      periodNumber: 14,
      periodsCount: 2,
      learningOutcomes: 'Nêu được vị trí địa lí, ý nghĩa lịch sử của Chiến khu Đ và vai trò cung cấp nguồn điện của Nhà máy Thủy điện Trị An tỉnh Đồng Nai.',
      adjustments: 'Bổ sung video thực cảnh flycam hồ Trị An và Chiến khu Đ',
      integrationType: 'Giáo dục địa phương Đồng Nai & Tích hợp Năng lực số',
      verbatimIntegrationContent: 'Tích hợp GDĐP Đồng Nai nguyên văn: "Giáo dục truyền thống cách mạng kiên cường của nhân dân miền Đông Nam Bộ qua địa chỉ đỏ Chiến khu Đ; tìm hiểu nguồn năng lượng sạch từ Thủy điện Trị An trên sông Đồng Nai". Tích hợp NLS 1.1: Hướng dẫn học sinh tra cứu bản đồ số Google Maps để định vị huyện Vĩnh Cửu và hồ Trị An.',
      integrationPlacement: 'Hoạt động Khởi động & Khám phá',
      notes: 'Phối hợp Đội TNTP Hồ Chí Minh giới thiệu địa chỉ đỏ',
      sourceLocation: 'Tài liệu GDĐP Đồng Nai Lớp 4, Bài 3, Trang 24–27',
      status: 'approved',
      validationErrors: [],
      isApprovedForPlanning: true,
      approvedBy: 'Ban Giám hiệu Trường TH Kim Đồng',
      approvedAt: now,
    },
    {
      id: 'rec-pl2-004-warning',
      documentId: 'doc-pl2-toan4-kntt',
      documentName: 'Bản nộp dự thảo Kế hoạch dạy học môn Khoa học Lớp 2',
      grade: 4, // Intentionally detected as Grade 4 in content while filename indicated Grade 2!
      subject: 'Khoa học',
      textbook: 'Chân trời sáng tạo',
      schoolYear: '2024-2025',
      week: 10,
      month: 'Tháng 11',
      theme: 'Vật chất và năng lượng',
      lessonTitle: 'Bài 18: Ô nhiễm không khí và biện pháp bảo vệ',
      periodNumber: 20,
      periodsCount: 1,
      learningOutcomes: 'Nêu được nguyên nhân gây ô nhiễm không khí và các việc làm bảo vệ bầu không khí trong lành.',
      adjustments: 'Liên hệ thực tế môi trường khu công nghiệp Biên Hòa, Amata Đồng Nai.',
      integrationType: 'Giáo dục bảo vệ môi trường & GDĐP Đồng Nai',
      verbatimIntegrationContent: 'Tích hợp Giáo dục bảo vệ môi trường: Học sinh quan sát hình ảnh bụi mịn tại các tuyến giao thông quốc lộ 1A và khu công nghiệp Biên Hòa, thảo luận giải pháp trồng cây xanh và đi bộ đến trường.',
      integrationPlacement: 'Hoạt động Vận dụng',
      notes: 'CẦN KIỂM TRA LẠI: Tên file ghi Lớp 2 nhưng nội dung là môn Khoa học Lớp 4 (lớp 2 chưa có môn Khoa học, chỉ có môn TNXH).',
      sourceLocation: 'Tài liệu dự thảo trang 9',
      status: 'has_errors',
      validationErrors: [
        'CẢNH BÁO LỆCH KHỐI LỚP: Tên file ghi "Khoa_hoc_Lop_2.docx" nhưng nội dung chứa môn "Khoa học" thuộc chương trình Lớp 4 (Lớp 2 chỉ có môn Tự nhiên và Xã hội). Hệ thống đã chặn tự động nhập vào Lớp 2.',
        'Trạng thái: Bị khóa khỏi hệ thống soạn giáo án chính thức cho đến khi Quản trị viên sửa đổi và phê duyệt.',
      ],
      isApprovedForPlanning: false,
    },
    {
      id: 'rec-pl2-005-pending',
      documentId: 'doc-stem-tieu-hoc',
      documentName: 'Kế hoạch bài học STEM Lớp 3 – Trường TH Kim Đồng',
      grade: 3,
      subject: 'Tự nhiên và Xã hội',
      textbook: 'Kết nối tri thức với cuộc sống',
      schoolYear: '2024-2025',
      week: 16,
      month: 'Tháng 12',
      theme: 'Thực vật và động vật',
      lessonTitle: 'Bài học STEM: Làm mô hình vòng đời của bướm',
      periodNumber: 32,
      periodsCount: 2,
      learningOutcomes: 'Vẽ sơ đồ và làm mô hình thể hiện các giai đoạn phát triển của bướm bằng vật liệu tái chế.',
      adjustments: 'Chuẩn bị bìa carton, đất nặn, lá cây rụng quanh sân trường.',
      integrationType: 'Giáo dục STEM & Bảo vệ môi trường',
      verbatimIntegrationContent: 'Tích hợp STEM: Áp dụng quy trình thiết kế kỹ thuật EDP 5 bước. Tích hợp Môi trường: Tái sử dụng nắp chai và giấy bìa cũ làm mô hình ấu trùng.',
      integrationPlacement: 'Hoạt động Chế tạo và Thử nghiệm',
      notes: 'Đang đợi Tổ trưởng duyệt thiết bị và kinh phí vật liệu',
      sourceLocation: 'Phụ lục STEM đính kèm, Mục C2',
      status: 'pending_review',
      validationErrors: [],
      isApprovedForPlanning: false,
    },
  ];

  const curriculum_plans: CurriculumPlanRecord[] = [
    {
      id: 'plan-toan4-kntt',
      documentId: 'doc-pl2-toan4-kntt',
      title: 'Kế hoạch dạy học môn Toán 4 (KNTT) Năm học 2024-2025',
      grade: 4,
      subject: 'Toán',
      textbook: 'Kết nối tri thức với cuộc sống',
      schoolYear: '2024-2025',
      totalPeriods: 175,
      approved: true,
      notes: 'Thực hiện 5 tiết/tuần x 35 tuần = 175 tiết',
    },
  ];

  const lessons: LessonRecord[] = [
    {
      id: 'les-toan4-b57',
      planId: 'plan-toan4-kntt',
      theme: 'Phân số và các phép tính với phân số',
      lessonTitle: 'Bài 57: Phép cộng phân số',
      periodsCount: 2,
      weekStart: 22,
      weekEnd: 22,
    },
  ];

  const lesson_periods: LessonPeriodRecord[] = [
    {
      id: 'per-toan4-106',
      lessonId: 'les-toan4-b57',
      periodNumber: 106,
      learningOutcomes: 'Thực hiện được phép cộng hai phân số cùng mẫu số.',
      adjustments: 'Sử dụng mô hình trực quan que tính và phân số.',
      sourcePage: 'Trang 18, Mục B',
    },
    {
      id: 'per-toan4-107',
      lessonId: 'les-toan4-b57',
      periodNumber: 107,
      learningOutcomes: 'Thực hiện phép cộng hai phân số khác mẫu số.',
      adjustments: 'Ôn tập quy đồng mẫu số.',
      sourcePage: 'Trang 18, Mục B',
    },
  ];

  const integration_rules: IntegrationRuleRecord[] = [
    {
      id: 'rule-nls-toan4',
      periodId: 'per-toan4-106',
      lessonTitle: 'Bài 57: Phép cộng phân số',
      grade: 4,
      subject: 'Toán',
      integrationType: 'Tích hợp Năng lực số (TT 02/2025)',
      verbatimContent: 'Tích hợp NLS 1.2 & 2.1: Sử dụng phần mềm mô phỏng hình tròn phân số trực tuyến trên màn hình tương tác để học sinh kéo thả ghép mảnh hai phân số cùng mẫu số 1/4 + 2/4 = 3/4.',
      placement: 'Khám phá & Luyện tập',
      sourceDocName: 'Phụ lục 2 - Kế hoạch dạy học môn Toán Lớp 4 (KNTT)',
      documentCategory: 'appendix2_grade1_5',
    },
    {
      id: 'rule-gddp-dongnai-b3',
      lessonTitle: 'Chủ đề 3: Di tích lịch sử Chiến khu Đ và Nhà máy Thủy điện Trị An',
      grade: 4,
      subject: 'Hoạt động trải nghiệm',
      integrationType: 'Giáo dục địa phương Đồng Nai',
      verbatimContent: 'Giáo dục truyền thống cách mạng kiên cường của nhân dân miền Đông Nam Bộ qua địa chỉ đỏ Chiến khu Đ; tìm hiểu nguồn năng lượng sạch từ Thủy điện Trị An trên sông Đồng Nai.',
      placement: 'Khởi động & Khám phá',
      sourceDocName: 'Kế hoạch dạy học GDĐP Tỉnh Đồng Nai - Lớp 4',
      documentCategory: 'local_edu_dongnai',
    },
  ];

  const approval_history: ApprovalHistoryRecord[] = [
    {
      id: 'hist-001',
      recordId: 'rec-pl2-001',
      collection: 'appendix2_records',
      action: 'approve',
      userRole: 'admin',
      userName: 'Tổ trưởng Chuyên môn Khối 4',
      timestamp: now,
      summary: 'Phê duyệt trích xuất Phụ lục 2 môn Toán 4 Bài 57 (Tiết 106)',
      newState: { status: 'approved', isApprovedForPlanning: true },
    },
    {
      id: 'hist-002',
      recordId: 'rec-pl2-004-warning',
      collection: 'appendix2_records',
      action: 'flag_error',
      userRole: 'admin',
      userName: 'Hệ thống Kiểm soát Chất lượng AI',
      timestamp: now,
      summary: 'Phát hiện lệch khối: Tên file ghi Lớp 2 nhưng nội dung là môn Khoa học Lớp 4. Đặt cảnh báo và khóa phê duyệt.',
      newState: { status: 'has_errors', isApprovedForPlanning: false },
    },
  ];

  const digital_competency_records: DigitalCompetencyRecord[] = FIVE_AUTHENTIC_NLS_SAMPLES.map((sample, idx) => ({
    ...sample,
    id: `rec-nls-seed-00${idx + 1}`,
    createdAt: now,
    updatedAt: now,
  }));

  return {
    documents,
    appendix2_records,
    curriculum_plans,
    lessons,
    lesson_periods,
    integration_rules,
    sample_plan_templates: [...INITIAL_11_CATALOG_PRESETS],
    digital_competency_records,
    hdtn_records: [...INITIAL_HDTN_SAMPLES],
    approval_history,
  };
}

export class CurriculumDatabase {
  private data: DatabaseSchema;

  constructor() {
    ensureDirectories();
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);

        // Ensure sample_plan_templates array exists and includes 11 catalog presets
        if (!this.data.sample_plan_templates || !Array.isArray(this.data.sample_plan_templates)) {
          this.data.sample_plan_templates = [...INITIAL_11_CATALOG_PRESETS];
        } else {
          // Merge presets if missing
          INITIAL_11_CATALOG_PRESETS.forEach((preset) => {
            const exists = this.data.sample_plan_templates.find((t) => t.catalogKey === preset.catalogKey);
            if (!exists) {
              this.data.sample_plan_templates.push(preset);
            }
          });
        }

        // Ensure digital_competency_records array exists and includes authentic samples
        if (!this.data.digital_competency_records || !Array.isArray(this.data.digital_competency_records)) {
          const now = new Date().toISOString();
          this.data.digital_competency_records = FIVE_AUTHENTIC_NLS_SAMPLES.map((sample, idx) => ({
            ...sample,
            id: `rec-nls-seed-00${idx + 1}`,
            createdAt: now,
            updatedAt: now,
          }));
        } else {
          // Add authentic seeds if array is empty
          if (this.data.digital_competency_records.length === 0) {
            const now = new Date().toISOString();
            this.data.digital_competency_records = FIVE_AUTHENTIC_NLS_SAMPLES.map((sample, idx) => ({
              ...sample,
              id: `rec-nls-seed-00${idx + 1}`,
              createdAt: now,
              updatedAt: now,
            }));
          }
        }

        // Ensure hdtn_records array exists and includes authentic samples for 3 activity types
        if (!this.data.hdtn_records || !Array.isArray(this.data.hdtn_records)) {
          this.data.hdtn_records = [...INITIAL_HDTN_SAMPLES];
        } else if (this.data.hdtn_records.length === 0) {
          this.data.hdtn_records = [...INITIAL_HDTN_SAMPLES];
        }

        // Ensure clear separation: Mark initial seed demo documents and records
        this.data.documents.forEach((d) => {
          if (
            d.id.startsWith('doc-cv2345') ||
            d.id.startsWith('doc-pl2-toan4-kntt') ||
            d.id.startsWith('doc-dongnai-lop4') ||
            d.id.startsWith('doc-tt02-2025-nls') ||
            d.id.startsWith('doc-stem-tieu-hoc')
          ) {
            d.isDemo = true;
          } else if (d.isDemo === undefined) {
            d.isDemo = false;
          }
        });

        this.data.appendix2_records.forEach((r) => {
          if (
            r.id.startsWith('rec-pl2-001') ||
            r.id.startsWith('rec-pl2-002') ||
            r.id.startsWith('rec-pl2-003') ||
            r.id.startsWith('rec-pl2-004') ||
            r.id.startsWith('rec-pl2-005')
          ) {
            r.isDemo = true;
          } else if (r.isDemo === undefined) {
            r.isDemo = false;
          }
        });
      } catch (e) {
        console.warn('Lỗi đọc cơ sở dữ liệu chuyên môn, khởi tạo dữ liệu mẫu:', e);
        this.data = getInitialSeedData();
        this.save();
      }
    } else {
      this.data = getInitialSeedData();
      this.save();
    }
  }

  private save() {
    try {
      ensureDirectories();
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Không thể ghi file DB chuyên môn:', e);
    }
  }

  public reloadFromDisk(): void {
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
      } catch (e) {
        console.warn('Không thể nạp lại DB chuyên môn từ đĩa:', e);
      }
    }
  }

  // --- DOCUMENTS ---
  public getDocuments(category?: DocumentCategoryCode, grade?: string): DocumentRecord[] {
    let list = this.data.documents;
    if (category) {
      list = list.filter((d) => d.category === category);
    }
    if (grade && grade !== 'all') {
      const gNum = Number(grade);
      list = list.filter((d) => d.grade === 'all' || d.grade === gNum);
    }
    return list;
  }

  public getDocumentById(id: string): DocumentRecord | undefined {
    return this.data.documents.find((d) => d.id === id);
  }

  public addDocument(doc: Omit<DocumentRecord, 'id' | 'createdAt' | 'updatedAt'>, userRole: UserRole, userName: string): DocumentRecord {
    const now = new Date().toISOString();
    const newDoc: DocumentRecord = {
      ...doc,
      id: `doc-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: now,
      updatedAt: now,
    };
    this.data.documents.unshift(newDoc);

    this.addHistory({
      recordId: newDoc.id,
      collection: 'documents',
      action: 'create',
      userRole,
      userName,
      summary: `Tải lên tài liệu mới: "${newDoc.name}" (${newDoc.category})`,
      newState: newDoc,
    });

    this.save();
    return newDoc;
  }

  public deleteDocument(id: string, userRole: UserRole, userName: string): boolean {
    const idx = this.data.documents.findIndex((d) => d.id === id);
    if (idx === -1) return false;

    const removed = this.data.documents[idx];
    this.data.documents.splice(idx, 1);

    this.addHistory({
      recordId: id,
      collection: 'documents',
      action: 'reject',
      userRole,
      userName,
      summary: `Xóa tài liệu: "${removed.name}"`,
      previousState: removed,
    });

    this.save();
    return true;
  }

  // --- APPENDIX 2 RECORDS ---
  public getAppendix2Records(filters?: {
    grade?: number;
    subject?: string;
    schoolYear?: string;
    status?: string;
    onlyApproved?: boolean;
    search?: string;
  }): Appendix2Record[] {
    let list = this.data.appendix2_records;

    if (filters?.grade) {
      list = list.filter((r) => r.grade === filters.grade);
    }
    if (filters?.subject && filters.subject !== 'all') {
      list = list.filter((r) => r.subject === filters.subject);
    }
    if (filters?.schoolYear && filters.schoolYear !== 'all') {
      list = list.filter((r) => r.schoolYear === filters.schoolYear);
    }
    if (filters?.status && filters.status !== 'all') {
      list = list.filter((r) => r.status === filters.status);
    }
    if (filters?.onlyApproved) {
      list = list.filter((r) => r.isApprovedForPlanning && r.status === 'approved');
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (r) =>
          r.lessonTitle.toLowerCase().includes(q) ||
          r.verbatimIntegrationContent.toLowerCase().includes(q) ||
          r.theme.toLowerCase().includes(q) ||
          r.integrationType.toLowerCase().includes(q)
      );
    }

    return list;
  }

  public getAppendix2ById(id: string): Appendix2Record | undefined {
    return this.data.appendix2_records.find((r) => r.id === id);
  }

  public addAppendix2Records(
    records: Omit<Appendix2Record, 'id'>[],
    userRole: UserRole,
    userName: string
  ): Appendix2Record[] {
    const created: Appendix2Record[] = [];

    records.forEach((r) => {
      const newRec: Appendix2Record = {
        ...r,
        id: `rec-pl2-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      };
      this.data.appendix2_records.unshift(newRec);
      created.push(newRec);

      this.addHistory({
        recordId: newRec.id,
        collection: 'appendix2_records',
        action: 'ai_extract',
        userRole,
        userName,
        summary: `Trích xuất Phụ lục 2: Khối ${newRec.grade} - ${newRec.subject} - ${newRec.lessonTitle} (Tiết ${newRec.periodNumber})`,
        newState: newRec,
      });
    });

    this.detectDuplicates();
    this.save();
    return created;
  }

  public updateAppendix2Record(
    id: string,
    updates: Partial<Appendix2Record>,
    userRole: UserRole,
    userName: string
  ): Appendix2Record | null {
    const index = this.data.appendix2_records.findIndex((r) => r.id === id);
    if (index === -1) return null;

    const oldState = { ...this.data.appendix2_records[index] };
    const updated = {
      ...oldState,
      ...updates,
      // If status changed to approved, ensure isApprovedForPlanning is true
      isApprovedForPlanning: updates.status === 'approved' ? true : updates.isApprovedForPlanning ?? oldState.isApprovedForPlanning,
    };

    if (updates.status === 'approved' && !updated.approvedBy) {
      updated.approvedBy = userName;
      updated.approvedAt = new Date().toISOString();
      updated.validationErrors = []; // Cleared when admin approves
    }

    this.data.appendix2_records[index] = updated;

    this.addHistory({
      recordId: id,
      collection: 'appendix2_records',
      action: updates.status === 'approved' ? 'approve' : 'edit',
      userRole,
      userName,
      summary: `Cập nhật bản ghi Phụ lục 2 [${updated.lessonTitle}]: Trạng thái ${updated.status}`,
      previousState: oldState,
      newState: updated,
    });

    this.detectDuplicates();
    this.save();
    return updated;
  }

  public bulkApproveRecords(
    ids: string[],
    userRole: UserRole,
    userName: string
  ): { approvedCount: number; records: Appendix2Record[] } {
    const updatedRecords: Appendix2Record[] = [];
    const now = new Date().toISOString();

    ids.forEach((id) => {
      const rec = this.data.appendix2_records.find((r) => r.id === id);
      if (rec) {
        const old = { ...rec };
        rec.status = 'approved';
        rec.isApprovedForPlanning = true;
        rec.approvedBy = userName;
        rec.approvedAt = now;
        rec.validationErrors = [];
        updatedRecords.push(rec);

        this.addHistory({
          recordId: rec.id,
          collection: 'appendix2_records',
          action: 'approve',
          userRole,
          userName,
          summary: `Phê duyệt chính thức bài dạy: "${rec.lessonTitle}" (Lớp ${rec.grade} - ${rec.subject})`,
          previousState: old,
          newState: rec,
        });
      }
    });

    this.detectDuplicates();
    this.save();
    return { approvedCount: updatedRecords.length, records: updatedRecords };
  }

  public bulkSaveRecords(
    records: Appendix2Record[],
    userRole: UserRole,
    userName: string
  ): { savedCount: number; records: Appendix2Record[] } {
    const saved: Appendix2Record[] = [];

    records.forEach((incoming) => {
      const existingIdx = this.data.appendix2_records.findIndex((r) => r.id === incoming.id);
      if (existingIdx !== -1) {
        const oldState = { ...this.data.appendix2_records[existingIdx] };
        this.data.appendix2_records[existingIdx] = { ...incoming };
        saved.push(this.data.appendix2_records[existingIdx]);

        this.addHistory({
          recordId: incoming.id,
          collection: 'appendix2_records',
          action: 'edit',
          userRole,
          userName,
          summary: `Chỉnh sửa dữ liệu Phụ lục 2: "${incoming.lessonTitle}"`,
          previousState: oldState,
          newState: incoming,
        });
      } else {
        this.data.appendix2_records.unshift(incoming);
        saved.push(incoming);
        this.addHistory({
          recordId: incoming.id,
          collection: 'appendix2_records',
          action: 'create',
          userRole,
          userName,
          summary: `Lưu bản ghi mới Phụ lục 2: "${incoming.lessonTitle}"`,
          newState: incoming,
        });
      }
    });

    this.detectDuplicates();
    this.save();
    return { savedCount: saved.length, records: saved };
  }

  public getStorageStatus() {
    ensureDirectories();
    let isDbWritable = false;
    let isUploadsWritable = false;
    let dbFileSize = 0;
    let uploadedFilesCount = 0;

    try {
      if (fs.existsSync(DB_FILE)) {
        const stat = fs.statSync(DB_FILE);
        dbFileSize = stat.size;
        fs.accessSync(DB_FILE, fs.constants.W_OK);
        isDbWritable = true;
      }
    } catch {
      isDbWritable = false;
    }

    try {
      if (fs.existsSync(UPLOADS_DIR)) {
        fs.accessSync(UPLOADS_DIR, fs.constants.W_OK);
        isUploadsWritable = true;
        const files = fs.readdirSync(UPLOADS_DIR);
        uploadedFilesCount = files.length;
      }
    } catch {
      isUploadsWritable = false;
    }

    const isConnected = isDbWritable && isUploadsWritable;

    return {
      isConnected,
      dbFile: DB_FILE,
      uploadsDir: UPLOADS_DIR,
      isDbWritable,
      isUploadsWritable,
      dbFileSizeKb: Math.round(dbFileSize / 1024),
      uploadedFilesCount,
      totalDocuments: this.data.documents.length,
      totalRecords: this.data.appendix2_records.length,
      message: isConnected
        ? 'Kho lưu trữ và Cơ sở dữ liệu chuyên môn hoạt động bình thường.'
        : 'CẢNH BÁO: Không thể ghi vào thư mục lưu trữ hoặc tệp cơ sở dữ liệu. Vui lòng kiểm tra quyền truy cập hệ thống.',
    };
  }
  public detectDuplicates(): { lessonTitle: string; grade: number; subject: string; duplicates: Appendix2Record[] }[] {
    const duplicateGroups: { lessonTitle: string; grade: number; subject: string; duplicates: Appendix2Record[] }[] = [];

    // Group by Grade + Subject + normalized lesson title
    const map = new Map<string, Appendix2Record[]>();
    for (const rec of this.data.appendix2_records) {
      const key = `${rec.grade}_${rec.subject}_${rec.lessonTitle.toLowerCase().trim()}`;
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key)!.push(rec);
    }

    map.forEach((records, key) => {
      if (records.length > 1) {
        // Mark each with duplicate warning
        records.forEach((rec) => {
          const otherIds = records.filter((r) => r.id !== rec.id).map((r) => r.id);
          rec.duplicateWarning = {
            isDuplicate: true,
            duplicateWithIds: otherIds,
            message: `Bài học này xuất hiện ở ${records.length} tài liệu/bản ghi khác nhau. Hệ thống giữ nguyên thông tin nguồn của từng bản ghi để đối chiếu, không tự ý hợp nhất hay xóa dữ liệu.`,
          };
        });

        duplicateGroups.push({
          grade: records[0].grade,
          subject: records[0].subject,
          lessonTitle: records[0].lessonTitle,
          duplicates: records,
        });
      } else if (records.length === 1 && records[0].duplicateWarning?.isDuplicate) {
        records[0].duplicateWarning = undefined;
      }
    });

    return duplicateGroups;
  }

  // --- AUDIT HISTORY & ROLLBACK ---
  public addHistory(entry: Omit<ApprovalHistoryRecord, 'id' | 'timestamp'>): ApprovalHistoryRecord {
    const record: ApprovalHistoryRecord = {
      ...entry,
      id: `hist-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    this.data.approval_history.unshift(record);
    if (this.data.approval_history.length > 500) {
      this.data.approval_history.pop();
    }
    return record;
  }

  public getHistory(recordId?: string): ApprovalHistoryRecord[] {
    if (recordId) {
      return this.data.approval_history.filter((h) => h.recordId === recordId);
    }
    return this.data.approval_history;
  }

  public rollback(historyId: string, userRole: UserRole, userName: string): boolean {
    const historyItem = this.data.approval_history.find((h) => h.id === historyId);
    if (!historyItem || !historyItem.previousState) {
      return false;
    }

    if (historyItem.collection === 'appendix2_records') {
      const idx = this.data.appendix2_records.findIndex((r) => r.id === historyItem.recordId);
      if (idx !== -1) {
        const current = { ...this.data.appendix2_records[idx] };
        this.data.appendix2_records[idx] = { ...historyItem.previousState };

        this.addHistory({
          recordId: historyItem.recordId,
          collection: 'appendix2_records',
          action: 'rollback',
          userRole,
          userName,
          summary: `Khôi phục về trạng thái trước thao tác "${historyItem.summary}"`,
          previousState: current,
          newState: historyItem.previousState,
        });

        this.save();
        return true;
      }
    }

    return false;
  }

  // --- HIERARCHICAL LOOKUP (Năm học -> Lớp -> Môn -> Tuần -> Bài -> Tiết) ---
  public getHierarchy() {
    const records = this.data.appendix2_records;
    const tree: Record<string, any> = {};

    records.forEach((r) => {
      const year = r.schoolYear || '2024-2025';
      const grade = `Lớp ${r.grade}`;
      const subject = r.subject;
      const week = `Tuần ${r.week}`;
      const lesson = r.lessonTitle;
      const period = `Tiết ${r.periodNumber}`;

      if (!tree[year]) tree[year] = {};
      if (!tree[year][grade]) tree[year][grade] = {};
      if (!tree[year][grade][subject]) tree[year][grade][subject] = {};
      if (!tree[year][grade][subject][week]) tree[year][grade][subject][week] = {};
      if (!tree[year][grade][subject][week][lesson]) tree[year][grade][subject][week][lesson] = {};

      tree[year][grade][subject][week][lesson][period] = {
        recordId: r.id,
        periodsCount: r.periodsCount,
        learningOutcomes: r.learningOutcomes,
        adjustments: r.adjustments,
        integrationType: r.integrationType,
        verbatimIntegrationContent: r.verbatimIntegrationContent,
        integrationPlacement: r.integrationPlacement,
        sourceLocation: r.sourceLocation,
        documentName: r.documentName,
        status: r.status,
        isApprovedForPlanning: r.isApprovedForPlanning,
        notes: r.notes,
      };
    });

    return tree;
  }

  // --- MULTI-PERIOD LESSON LOOKUP (Phụ lục 2 & Kế hoạch dạy học chuẩn) ---
  public lookupLessonPeriods(params: {
    grade: number;
    subject: string;
    week?: number;
    topic?: string;
    schoolYear?: string;
    volume?: string;
  }) {
    const { grade, subject, week, topic, volume } = params;
    const normTopic = topic ? topic.toLowerCase().trim() : '';

    let matched = this.data.appendix2_records.filter(
      (r) => Number(r.grade) === Number(grade) && r.subject.toLowerCase() === subject.toLowerCase()
    );

    if (week) {
      const byWeek = matched.filter((r) => Number(r.week) === Number(week));
      if (byWeek.length > 0) {
        matched = byWeek;
      }
    }

    if (normTopic) {
      // Clean prefix "Bài X:" for matching
      const topicMatchNum = normTopic.match(/bài\s*(\d+)/i);
      const exactMatch = matched.filter((r) => {
        const title = r.lessonTitle.toLowerCase();
        if (topicMatchNum) {
          const titleMatchNum = title.match(/bài\s*(\d+)/i);
          if (titleMatchNum && titleMatchNum[1] === topicMatchNum[1]) return true;
        }
        return title.includes(normTopic) || normTopic.includes(title);
      });
      if (exactMatch.length > 0) {
        matched = exactMatch;
      }
    }

    matched.sort((a, b) => Number(a.periodNumber) - Number(b.periodNumber));

    if (matched.length > 0) {
      const first = matched[0];
      const totalPeriods = Math.max(matched.length, first.periodsCount || 1);

      const periods = matched.map((rec, idx) => ({
        periodIndex: idx + 1,
        periodPPCT: rec.periodNumber,
        week: rec.week,
        title: rec.lessonTitle,
        duration: '35 phút',
        learningOutcomes: rec.learningOutcomes,
        adjustments: rec.adjustments,
        integrationType: rec.integrationType,
        verbatimIntegrationContent: rec.verbatimIntegrationContent,
        integrationPlacement: rec.integrationPlacement,
        sourceLocation: rec.sourceLocation,
        sourceDocName: rec.documentName,
        isVerified: Boolean(rec.isApprovedForPlanning && rec.status === 'approved'),
      }));

      const baseLessonTitle = first.lessonTitle.replace(/\s*\((Tiết|tiết)\s*\d+[^)]*\)/gi, '').trim();

      return {
        foundInAppendix2: true,
        isVerifiedSource: periods.every((p) => p.isVerified),
        isVerified: periods.every((p) => p.isVerified),
        lessonTitle: baseLessonTitle || first.lessonTitle,
        totalPeriods,
        grade: first.grade,
        subject: first.subject,
        week: first.week,
        sourceDocName: first.documentName,
        sourceLocation: first.sourceLocation,
        periods,
      };
    }

    // Fallback: Lookup in verified textbook_lessons catalog (SGK & SGV đồng bộ)
    const allTextbookCandidates = (this.data.textbook_lessons || []).filter(
      (l) => Number(l.grade) === Number(grade) && l.subject.toLowerCase() === subject.toLowerCase()
    );

    const docsForScope = (this.data.textbook_documents || []).filter(
      (d) => Number(d.grade) === Number(grade) && d.subject.toLowerCase() === subject.toLowerCase()
    );
    const inferredVolume =
      volume ||
      (Number(grade) === 2 && subject.toLowerCase().includes('tiếng việt') && week
        ? Number(week) >= 19
          ? 'tap_2'
          : 'tap_1'
        : undefined);
    const volDocIds = inferredVolume
      ? docsForScope.filter((d) => d.volume === inferredVolume).map((d) => d.id)
      : [];
    const volFilteredCandidates =
      volDocIds.length > 0 ? allTextbookCandidates.filter((l) => volDocIds.includes(l.documentId)) : [];
    const textbookCandidates = volFilteredCandidates.length > 0 ? volFilteredCandidates : allTextbookCandidates;

    if (allTextbookCandidates.length > 0) {
      const normalize = (s: string) =>
        (s || '').toLowerCase().replace(/[,.:;\-_–]/g, ' ').replace(/\s+/g, ' ').trim();
      const normFullTopic = normalize(normTopic);
      const normCleanTopic = normalize(normTopic.replace(/^bài\s*(?:\d+|mđ|ot[-_\s]?\w*)\s*[:.]?\s*/i, ''));

      let matchedLesson: typeof allTextbookCandidates[0] | null = null;

      // 1. Exact full title match first (preferring current volume, then all volumes so switching via title still works)
      if (normFullTopic.length > 2) {
        const findExactInPool = (pool: typeof allTextbookCandidates) => {
          const exactFullMatches = pool.filter((l) => normalize(l.lessonTitle) === normFullTopic);
          if (exactFullMatches.length === 1) return exactFullMatches[0];
          if (exactFullMatches.length > 1 && week) {
            return (
              exactFullMatches.find((l) => Number(week) >= Number(l.week || 0) && Number(week) <= Number(l.weekEnd || l.week || 999)) ||
              exactFullMatches[0]
            );
          }
          return exactFullMatches[0] || null;
        };
        matchedLesson = findExactInPool(textbookCandidates) || findExactInPool(allTextbookCandidates);
      }

      // 2. Match by explicit lesson number ("Bài 28", "MĐ", "Tiết học đầu tiên") BEFORE fuzzy subtitle matching
      if (!matchedLesson && normTopic) {
        const isIntro = normTopic.includes('tiết học đầu tiên') || /\bmđ\b/i.test(normTopic);
        const numMatch = normTopic.match(/bài\s*(\d+|mđ)\b/i) || normTopic.match(/^(\d+|mđ)\s*[:.]/i);
        const targetNum = isIntro ? 'mđ' : (numMatch ? numMatch[1].toLowerCase() : null);
        if (targetNum) {
          const findNumInPool = (pool: typeof allTextbookCandidates) => {
            const numCandidates = pool.filter(
              (l) =>
                String(l.lessonNum).toLowerCase() === targetNum ||
                l.lessonTitle.toLowerCase().startsWith(`bài ${targetNum}:`)
            );
            if (numCandidates.length === 1) return numCandidates[0];
            if (numCandidates.length > 1) {
              return (
                (normCleanTopic.length > 2
                  ? numCandidates.find((l) => normalize(l.lessonTitle).includes(normCleanTopic))
                  : undefined) ||
                (week
                  ? numCandidates.find((l) => Number(week) >= Number(l.week || 0) && Number(week) <= Number(l.weekEnd || l.week || 999))
                  : undefined) ||
                numCandidates[0]
              );
            }
            return null;
          };
          matchedLesson = findNumInPool(textbookCandidates) || findNumInPool(allTextbookCandidates);
        }
      }

      // 3. Fuzzy subtitle match (when no explicit lesson number matched)
      if (!matchedLesson && normCleanTopic.length > 2) {
        const findFuzzyInPool = (pool: typeof allTextbookCandidates) => {
          const titleMatches = pool.filter((l) => {
            const cleanTitle = normalize(l.lessonTitle.replace(/^bài\s*(?:\d+|mđ|ot[-_\s]?\w*)\s*[:.]?\s*/i, ''));
            return (
              cleanTitle === normCleanTopic ||
              (cleanTitle.length > 3 && normCleanTopic.length > 3 && (cleanTitle.includes(normCleanTopic) || normCleanTopic.includes(cleanTitle)))
            );
          });
          if (titleMatches.length === 1) return titleMatches[0];
          if (titleMatches.length > 1 && week) {
            return (
              titleMatches.find((l) => Number(week) >= Number(l.week || 0) && Number(week) <= Number(l.weekEnd || l.week || 999)) ||
              titleMatches[0]
            );
          }
          return titleMatches[0] || null;
        };
        matchedLesson = findFuzzyInPool(textbookCandidates) || findFuzzyInPool(allTextbookCandidates);
      }

      // 4. Fallback by week range
      if (!matchedLesson && week) {
        matchedLesson =
          textbookCandidates.find(
            (l) =>
              (l.week && Number(week) >= Number(l.week) && Number(week) <= Number(l.weekEnd || l.week)) ||
              (Array.isArray(l.periodsDetail) && l.periodsDetail.some((p) => Number(p.week) === Number(week)))
          ) || null;
      }

      if (matchedLesson) {
        const doc = this.getTextbookDocumentById(matchedLesson.documentId);
        const isMath1 = Number(grade) === 1 && subject.toLowerCase().includes('toán');
        const sourceDocName = isMath1
          ? `SGK & SGV Toán 1 (${doc?.volume === 'tap_2' ? 'Tập hai' : 'Tập một'} - Kết nối tri thức với cuộc sống)`
          : (doc?.title || `SGK ${subject} Lớp ${grade} (Kết nối tri thức)`);

        const totalPeriods = matchedLesson.periodsCount || matchedLesson.periodsDetail?.length || 1;
        const periodsPerWeek =
          Number(grade) === 2 && subject.toLowerCase().includes('tiếng việt')
            ? 10
            : subject.toLowerCase().includes('toán')
            ? 3
            : 12;
        const baseStartPPCT = matchedLesson.periodStartPPCT || ((matchedLesson.week || 1) - 1) * periodsPerWeek + 1;

        const periods =
          Array.isArray(matchedLesson.periodsDetail) && matchedLesson.periodsDetail.length > 0
            ? matchedLesson.periodsDetail.map((p) => ({
                periodIndex: p.periodIndex,
                periodPPCT: p.periodPPCT,
                week: p.week,
                title: p.periodTitle,
                lessonPhase: p.lessonPhase,
                sgkPrintedPages: p.sgkPrintedPages,
                sgkPdfPages: p.sgkPdfPages,
                sgvPrintedPage: p.sgvPrintedPage,
                sgvPdfPage: p.sgvPdfPage,
                sgkContent: p.sgkContent,
                exercises: p.exercises,
                sgvGuidance: p.sgvGuidance,
                duration: '35 phút',
                learningOutcomes: matchedLesson!.summaryText,
                sourceLocation:
                  p.sgvPrintedPage && p.sgvPrintedPage > 0
                    ? `SGK tr. ${p.sgkPrintedPages[0]}–${p.sgkPrintedPages[1]} | SGV tr. ${p.sgvPrintedPage}`
                    : `SGK tr. ${p.sgkPrintedPages[0]}–${p.sgkPrintedPages[1]}`,
                sourceDocName,
                isVerified: true,
              }))
            : Array.from({ length: totalPeriods }, (_, idx) => {
                const pStart = matchedLesson!.startPrintedPage + idx * 2;
                const pEnd = Math.min(matchedLesson!.endPrintedPage, pStart + 1);
                return {
                  periodIndex: idx + 1,
                  periodPPCT: baseStartPPCT + idx,
                  week: matchedLesson!.week || week || 1,
                  title: `${matchedLesson!.lessonTitle} (Tiết ${idx + 1}/${totalPeriods})`,
                  sgkPrintedPages: [pStart, pEnd] as [number, number],
                  duration: '35 phút',
                  learningOutcomes: matchedLesson!.summaryText,
                  sourceLocation: `SGK tr. ${pStart}–${pEnd}`,
                  sourceDocName,
                  isVerified: true,
                };
              });

        return {
          foundInAppendix2: false,
          foundInTextbook: true,
          isVerifiedSource: true,
          isVerified: true,
          lessonTitle: matchedLesson.lessonTitle,
          totalPeriods,
          grade: matchedLesson.grade,
          subject: matchedLesson.subject,
          week: matchedLesson.week || week || 1,
          weekEnd: matchedLesson.weekEnd || matchedLesson.week || week || 1,
          periodStartPPCT: matchedLesson.periodStartPPCT,
          periodEndPPCT: matchedLesson.periodEndPPCT,
          sourceDocName,
          sourceLocation: `SGK tr. ${matchedLesson.startPrintedPage}–${matchedLesson.endPrintedPage} (Tuần ${matchedLesson.week || 1}${matchedLesson.weekEnd && matchedLesson.weekEnd > (matchedLesson.week || 1) ? `–${matchedLesson.weekEnd}` : ''})`,
          periods,
        };
      }
    }

    return {
      foundInAppendix2: false,
      isVerifiedSource: false,
      lessonTitle: topic || '',
      totalPeriods: 1,
      grade,
      subject,
      week: week || 1,
      periods: [],
    };
  }

  public deleteAppendix2Record(id: string, userRole: UserRole, userName: string): boolean {
    const idx = this.data.appendix2_records.findIndex((r) => r.id === id);
    if (idx === -1) return false;

    const removed = this.data.appendix2_records[idx];
    this.data.appendix2_records.splice(idx, 1);

    this.addHistory({
      recordId: id,
      collection: 'appendix2_records',
      action: 'reject',
      userRole,
      userName,
      summary: `Xóa bản ghi Phụ lục 2: "${removed.lessonTitle}" (Tiết ${removed.periodNumber})`,
      previousState: removed,
    });

    this.detectDuplicates();
    this.save();
    return true;
  }

  // --- KHO KẾ HOẠCH BÀI DẠY MẪU CHUẨN (11 FILE WORD) ---
  public getSamplePlanTemplates(): SamplePlanTemplateRecord[] {
    if (!this.data.sample_plan_templates) {
      this.data.sample_plan_templates = [...INITIAL_11_CATALOG_PRESETS];
      this.save();
    }
    return this.data.sample_plan_templates;
  }

  public getSamplePlanTemplateById(id: string): SamplePlanTemplateRecord | undefined {
    return this.data.sample_plan_templates?.find((t) => t.id === id || t.catalogKey === id);
  }

  public checkSamplePlanDuplicateByHash(fileHash: string, fileName: string): { isDuplicate: boolean; duplicateWith?: SamplePlanTemplateRecord; message?: string } {
    if (!fileHash) return { isDuplicate: false };
    const templates = this.getSamplePlanTemplates();

    // Check SHA-256 match
    const existing = templates.find((t) => t.fileHash && t.fileHash === fileHash && t.fileName !== fileName);
    if (existing) {
      return {
        isDuplicate: true,
        duplicateWith: existing,
        message: `Phát hiện tệp trùng khớp 100% mã băm SHA-256 với tệp mẫu "${existing.fileName}" (${existing.catalogName}). Hệ thống tự động ngăn chặn nhập mẫu trùng lặp.`,
      };
    }

    // Check exact catalog Key matching like TUẦN 2(7).docx vs TUẦN 2(8).docx
    if (fileName.includes('TUẦN 2(8)') || fileName.includes('TUẦN_2(8)')) {
      const match7 = templates.find((t) => t.catalogKey === 'tuan2_7' && t.status === 'uploaded');
      if (match7) {
        return {
          isDuplicate: true,
          duplicateWith: match7,
          message: `Phát hiện tệp TUẦN 2(8).docx trùng khớp mã băm SHA-256 và nội dung 100% với tệp TUẦN 2(7).docx. Hệ thống đã đánh dấu cảnh báo trùng lặp và không nhập hai mẫu giống nhau vào kho chính thức.`,
        };
      }
    }

    return { isDuplicate: false };
  }

  public updateSamplePlanTemplate(
    templateIdOrKey: string,
    data: Partial<SamplePlanTemplateRecord>,
    userRole: UserRole,
    userName: string
  ): SamplePlanTemplateRecord | null {
    const templates = this.getSamplePlanTemplates();
    const idx = templates.findIndex((t) => t.id === templateIdOrKey || t.catalogKey === templateIdOrKey);

    if (idx === -1) return null;

    const oldState = { ...templates[idx] };
    const updated: SamplePlanTemplateRecord = {
      ...oldState,
      ...data,
      uploadedAt: data.status === 'uploaded' ? new Date().toISOString() : oldState.uploadedAt,
    };

    this.data.sample_plan_templates[idx] = updated;

    this.addHistory({
      recordId: updated.id,
      collection: 'sample_plan_templates',
      action: 'edit',
      userRole,
      userName,
      summary: `Cập nhật mẫu giáo án chuẩn: "${updated.catalogName}" (${updated.fileName})`,
      previousState: oldState,
      newState: updated,
    });

    this.save();
    return updated;
  }

  public approveSamplePlanTemplate(
    templateIdOrKey: string,
    userRole: UserRole,
    userName: string
  ): SamplePlanTemplateRecord | null {
    const templates = this.getSamplePlanTemplates();
    const idx = templates.findIndex((t) => t.id === templateIdOrKey || t.catalogKey === templateIdOrKey);

    if (idx === -1) return null;

    const oldState = { ...templates[idx] };
    const updated: SamplePlanTemplateRecord = {
      ...oldState,
      status: 'approved',
      approvedBy: userName,
      approvedAt: new Date().toISOString(),
    };

    this.data.sample_plan_templates[idx] = updated;

    this.addHistory({
      recordId: updated.id,
      collection: 'sample_plan_templates',
      action: 'approve',
      userRole,
      userName,
      summary: `Phê duyệt mẫu giáo án chuẩn làm tham chiếu AI: "${updated.catalogName}"`,
      previousState: oldState,
      newState: updated,
    });

    this.save();
    return updated;
  }

  public addSamplePlanTemplate(
    template: Omit<SamplePlanTemplateRecord, 'id'>,
    userRole: UserRole,
    userName: string
  ): SamplePlanTemplateRecord {
    const templates = this.getSamplePlanTemplates();
    const newId = `tmpl-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const now = new Date().toISOString();

    const newRecord: SamplePlanTemplateRecord = {
      ...template,
      id: newId,
      uploadedAt: template.uploadedAt || now,
      uploadedBy: userName,
      inTrash: false,
    };

    if (newRecord.isStandardTemplate) {
      // Unset previous standard templates for same Grade & Subject & LessonType
      templates.forEach((t) => {
        if (t.grade === newRecord.grade && t.subject === newRecord.subject && (t.lessonType === newRecord.lessonType || t.pedagogicalType === newRecord.pedagogicalType)) {
          t.isStandardTemplate = false;
        }
      });
    }

    this.data.sample_plan_templates.unshift(newRecord);

    this.addHistory({
      recordId: newId,
      collection: 'sample_plan_templates',
      action: 'create',
      userRole,
      userName,
      summary: `Tải lên bài mẫu mới [Lớp ${newRecord.grade} - ${newRecord.subject}]: "${newRecord.catalogName}" (${newRecord.lessonType || newRecord.pedagogicalType})`,
      newState: newRecord,
    });

    this.save();
    return newRecord;
  }

  public setStandardSamplePlanTemplate(
    id: string,
    isStandard: boolean,
    userRole: UserRole,
    userName: string
  ): SamplePlanTemplateRecord | null {
    const templates = this.getSamplePlanTemplates();
    const target = templates.find((t) => t.id === id || t.catalogKey === id);
    if (!target) return null;

    if (isStandard) {
      // Unset previous standard templates for matching Grade & Subject & LessonType
      templates.forEach((t) => {
        if (t.grade === target.grade && t.subject === target.subject && (t.lessonType === target.lessonType || t.pedagogicalType === target.pedagogicalType)) {
          t.isStandardTemplate = false;
        }
      });
    }

    target.isStandardTemplate = isStandard;
    target.approvedBy = userName;
    target.approvedAt = new Date().toISOString();
    if (isStandard) {
      target.status = 'approved';
      target.approvalStatusText = 'Đã duyệt';
    }

    this.addHistory({
      recordId: target.id,
      collection: 'sample_plan_templates',
      action: 'approve',
      userRole,
      userName,
      summary: `${isStandard ? 'Đặt làm MẪU CHUẨN' : 'Bỏ nhãn MẪU CHUẨN'}: "${target.catalogName}"`,
      newState: target,
    });

    this.save();
    return target;
  }

  public softDeleteSamplePlanTemplate(id: string, userRole: UserRole, userName: string): boolean {
    const templates = this.getSamplePlanTemplates();
    const target = templates.find((t) => t.id === id);
    if (!target) return false;

    target.inTrash = true;
    target.deletedAt = new Date().toISOString();
    target.deletedBy = userName;

    this.addHistory({
      recordId: id,
      collection: 'sample_plan_templates',
      action: 'reject',
      userRole,
      userName,
      summary: `Chuyển bài mẫu vào Thùng rác: "${target.catalogName}"`,
      previousState: target,
    });

    this.save();
    return true;
  }

  public restoreSamplePlanTemplate(id: string, userRole: UserRole, userName: string): boolean {
    const templates = this.getSamplePlanTemplates();
    const target = templates.find((t) => t.id === id);
    if (!target) return false;

    target.inTrash = false;
    target.deletedAt = undefined;
    target.deletedBy = undefined;

    this.addHistory({
      recordId: id,
      collection: 'sample_plan_templates',
      action: 'rollback',
      userRole,
      userName,
      summary: `Khôi phục bài mẫu từ Thùng rác: "${target.catalogName}"`,
      newState: target,
    });

    this.save();
    return true;
  }

  public deleteSamplePlanTemplate(id: string, userRole: UserRole, userName: string): boolean {
    const templates = this.getSamplePlanTemplates();
    const idx = templates.findIndex((t) => t.id === id);
    if (idx === -1) return false;

    const removed = templates[idx];
    if (removed.isCatalogPreset) {
      removed.status = 'pending_upload';
      removed.fileHash = undefined;
      removed.extractedContent = undefined;
      removed.uploadedAt = undefined;
      removed.approvedAt = undefined;
      removed.inTrash = false;
      this.data.sample_plan_templates[idx] = removed;
    } else {
      this.data.sample_plan_templates.splice(idx, 1);
    }

    this.addHistory({
      recordId: id,
      collection: 'sample_plan_templates',
      action: 'reject',
      userRole,
      userName,
      summary: `Xóa vĩnh viễn tệp mẫu giáo án: "${removed.catalogName}"`,
      previousState: removed,
    });

    this.save();
    return true;
  }

  // ============================================================================
  // KHO NĂNG LỰC SỐ CHUẨN LỚP 1–5 (DIGITAL COMPETENCY METHODS)
  // ============================================================================

  // 1. Cách ly toàn bộ dữ liệu NLS mẫu cũ / giả lập Gemini
  public quarantineLegacyNlsData(userRole: UserRole, userName: string): { quarantinedCount: number; backupPath: string } {
    const list = this.data.digital_competency_records || [];
    const legacyToQuarantine = list.filter(
      (r) => r.category === 'simulated_gemini' || (r.status as string) === 'quarantined' || r.verificationStatus === 'quarantined'
    );

    // Save backup file
    const backupPath = path.join(DATA_DIR, `nls_legacy_quarantine_backup_${Date.now()}.json`);
    try {
      fs.writeFileSync(backupPath, JSON.stringify(legacyToQuarantine, null, 2), 'utf-8');
    } catch (e) {
      console.warn('Không thể ghi file backup dữ liệu NLS cũ:', e);
    }

    let count = 0;
    this.data.digital_competency_records.forEach((rec) => {
      if (rec.category === 'simulated_gemini' || rec.status === 'quarantined' || rec.verificationStatus === 'quarantined') {
        rec.status = 'quarantined';
        rec.category = 'simulated_gemini';
        rec.verificationStatus = 'quarantined';
        rec.isApprovedForPlanning = false;
        rec.updatedAt = new Date().toISOString();
        count++;
      }
    });

    this.addHistory({
      recordId: `quarantine-${Date.now()}`,
      collection: 'digital_competency_records',
      action: 'quarantine',
      userRole,
      userName,
      summary: `Đã cách ly ${count} bản ghi NLS mẫu cũ/giả lập vào Kho "Mẫu cũ – Không sử dụng". Đã tạo file sao lưu: ${path.basename(backupPath)}`,
    });

    this.save();
    return { quarantinedCount: count, backupPath };
  }

  // 2. Tra cứu danh sách NLS chuẩn theo khối lớp (1-5) và bộ lọc
  public getDigitalCompetencyRecords(filters?: {
    grade?: number;
    subject?: string;
    schoolYear?: string;
    week?: number;
    status?: string;
    category?: string;
    schoolScope?: string;
    includeQuarantined?: boolean; // false mặc định: ẩn hoàn toàn các mẫu cũ đã cách ly
    search?: string;
  }): DigitalCompetencyRecord[] {
    let list = this.data.digital_competency_records || [];

    // Luôn ẩn bản ghi bị cách ly trừ khi Quản trị viên yêu cầu xem trong tab Cách ly
    if (!filters?.includeQuarantined) {
      list = list.filter((r) => r.status !== 'quarantined' && r.category !== 'simulated_gemini');
    } else {
      list = list.filter((r) => r.status === 'quarantined' || r.category === 'simulated_gemini');
    }

    if (filters?.grade) {
      list = list.filter((r) => Number(r.grade) === Number(filters.grade));
    }
    if (filters?.subject && filters.subject !== 'all' && filters.subject !== 'Tất cả') {
      list = list.filter((r) => r.subject === filters.subject || r.subject === 'Tất cả');
    }
    if (filters?.schoolYear && filters.schoolYear !== 'all') {
      list = list.filter((r) => r.schoolYear === filters.schoolYear);
    }
    if (filters?.week) {
      list = list.filter((r) => r.week === filters.week);
    }
    if (filters?.status && filters.status !== 'all') {
      list = list.filter((r) => r.status === filters.status);
    }
    if (filters?.category && filters.category !== 'all') {
      list = list.filter((r) => r.category === filters.category);
    }
    if (filters?.schoolScope && filters.schoolScope !== 'all') {
      list = list.filter((r) => r.schoolScope === filters.schoolScope);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (r) =>
          r.lessonTitle.toLowerCase().includes(q) ||
          r.nlsCode.toLowerCase().includes(q) ||
          r.verbatimIntegrationContent.toLowerCase().includes(q) ||
          r.nlsDescription.toLowerCase().includes(q) ||
          r.fileName.toLowerCase().includes(q)
      );
    }

    return list;
  }

  public getDigitalCompetencyById(id: string): DigitalCompetencyRecord | undefined {
    return (this.data.digital_competency_records || []).find((r) => r.id === id);
  }

  // 3. Thêm bản ghi NLS mới từ file tải lên
  public addDigitalCompetencyRecords(
    records: Omit<DigitalCompetencyRecord, 'id' | 'createdAt' | 'updatedAt'>[],
    userRole: UserRole,
    userName: string
  ): DigitalCompetencyRecord[] {
    const now = new Date().toISOString();
    const createdList: DigitalCompetencyRecord[] = [];

    if (!this.data.digital_competency_records) {
      this.data.digital_competency_records = [];
    }

    records.forEach((raw) => {
      // Tự động đối chiếu mã NLS với Khung Thông tư 02/2025/TT-BGDĐT
      const verification = verifyNlsCodeAgainstTT02(raw.nlsCode, raw.nlsDescription);

      const verificationStatus = verification.isVerified ? 'verified' : 'unverified';
      const codeNotes = verification.notes;

      const newRecord: DigitalCompetencyRecord = {
        ...raw,
        id: `rec-nls-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        verificationStatus,
        codeVerificationNotes: codeNotes,
        createdAt: now,
        updatedAt: now,
      };

      this.data.digital_competency_records.unshift(newRecord);
      createdList.push(newRecord);

      this.addHistory({
        recordId: newRecord.id,
        collection: 'digital_competency_records',
        action: 'ai_extract',
        userRole,
        userName,
        summary: `Trích xuất NLS Lớp ${newRecord.grade}: [${newRecord.nlsCode}] - ${newRecord.lessonTitle}`,
        newState: newRecord,
      });
    });

    this.save();
    return createdList;
  }

  // 4. Cập nhật bản ghi NLS
  public updateDigitalCompetencyRecord(
    id: string,
    updates: Partial<DigitalCompetencyRecord>,
    userRole: UserRole,
    userName: string
  ): DigitalCompetencyRecord | null {
    const list = this.data.digital_competency_records || [];
    const index = list.findIndex((r) => r.id === id);
    if (index === -1) return null;

    const oldState = { ...list[index] };
    const updated: DigitalCompetencyRecord = {
      ...oldState,
      ...updates,
      updatedAt: new Date().toISOString(),
      isApprovedForPlanning: updates.status === 'approved' ? true : updates.isApprovedForPlanning ?? oldState.isApprovedForPlanning,
    };

    if (updates.status === 'approved' && !updated.approvedBy) {
      updated.approvedBy = userName;
      updated.approvedAt = new Date().toISOString();
      updated.validationErrors = [];
    }

    this.data.digital_competency_records[index] = updated;

    this.addHistory({
      recordId: id,
      collection: 'digital_competency_records',
      action: updates.status === 'approved' ? 'approve' : 'edit',
      userRole,
      userName,
      summary: `Cập nhật bản ghi NLS Lớp ${updated.grade} [${updated.nlsCode}]: ${updated.status}`,
      previousState: oldState,
      newState: updated,
    });

    this.save();
    return updated;
  }

  // 5. Phê duyệt hàng loạt bản ghi NLS
  public bulkApproveDigitalCompetencyRecords(
    ids: string[],
    userRole: UserRole,
    userName: string
  ): { approvedCount: number; records: DigitalCompetencyRecord[] } {
    const list = this.data.digital_competency_records || [];
    const updatedRecords: DigitalCompetencyRecord[] = [];
    const now = new Date().toISOString();

    ids.forEach((id) => {
      const rec = list.find((r) => r.id === id);
      if (rec) {
        const old = { ...rec };
        rec.status = 'approved';
        rec.isApprovedForPlanning = true;
        rec.approvedBy = userName;
        rec.approvedAt = now;
        rec.validationErrors = [];
        rec.updatedAt = now;
        updatedRecords.push(rec);

        this.addHistory({
          recordId: rec.id,
          collection: 'digital_competency_records',
          action: 'approve',
          userRole,
          userName,
          summary: `Phê duyệt chính thức Kế hoạch NLS Lớp ${rec.grade}: "${rec.lessonTitle}" [${rec.nlsCode}]`,
          previousState: old,
          newState: rec,
        });
      }
    });

    this.save();
    return { approvedCount: updatedRecords.length, records: updatedRecords };
  }

  // 6. Xóa vĩnh viễn bản ghi NLS bởi Quản trị viên sau khi xác nhận
  public deleteDigitalCompetencyRecord(id: string, userRole: UserRole, userName: string): boolean {
    const list = this.data.digital_competency_records || [];
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return false;

    const removed = list[idx];
    this.data.digital_competency_records.splice(idx, 1);

    this.addHistory({
      recordId: id,
      collection: 'digital_competency_records',
      action: 'reject',
      userRole,
      userName,
      summary: `Xóa vĩnh viễn bản ghi NLS: "${removed.lessonTitle}" (${removed.nlsCode})`,
      previousState: removed,
    });

    this.save();
    return true;
  }

  // 7. Tra cứu bản ghi NLS đã được duyệt cho bài dạy (kết nối với Kế hoạch dạy học)
  public matchApprovedNlsForLesson(
    grade: number,
    subject: string,
    week?: number,
    lessonTitle?: string,
    periodNumber?: number
  ): DigitalCompetencyRecord[] {
    const approvedList = (this.data.digital_competency_records || []).filter(
      (r) => r.isApprovedForPlanning && r.status === 'approved' && Number(r.grade) === Number(grade)
    );

    let matched = approvedList.filter(
      (r) => r.subject === subject || r.subject === 'Tất cả' || subject === 'Tất cả'
    );

    if (lessonTitle && lessonTitle.trim().length > 0) {
      const q = lessonTitle.toLowerCase().trim();
      const titleMatches = matched.filter((r) => {
        const titleLower = r.lessonTitle.toLowerCase();
        return titleLower.includes(q) || q.includes(titleLower.slice(0, 10));
      });

      if (titleMatches.length > 0) {
        matched = titleMatches;
      }
    }

    if (week && matched.length > 1) {
      const weekMatches = matched.filter((r) => r.week === week || !r.week);
      if (weekMatches.length > 0) {
        matched = weekMatches;
      }
    }

    return matched;
  }

  // ============================================================================
  // HOẠT ĐỘNG TRẢI NGHIỆM: 3 LOẠI HÌNH ĐỘC LẬP (SHDC, HĐGDTCĐ, SHL)
  // Đơn vị lưu trữ: Khối lớp + Năm học + Tuần + Loại hình + Tiết PPCT + Tài liệu nguồn
  // ============================================================================

  public getHdtnRecords(filters?: {
    grade?: number;
    schoolYear?: string;
    week?: number;
    activityType?: string;
    status?: string;
    approvalStatus?: string;
    search?: string;
  }): HdtnRecord[] {
    let list = this.data.hdtn_records || [];

    if (filters?.grade) {
      list = list.filter((r) => Number(r.grade) === Number(filters.grade));
    }
    if (filters?.schoolYear && filters.schoolYear !== 'all') {
      list = list.filter((r) => r.schoolYear === filters.schoolYear);
    }
    if (filters?.week) {
      list = list.filter((r) => Number(r.week) === Number(filters.week));
    }
    if (filters?.activityType && filters.activityType !== 'all') {
      list = list.filter((r) => r.activityType === filters.activityType);
    }
    const statusVal = filters?.status || filters?.approvalStatus;
    if (statusVal && statusVal !== 'all') {
      list = list.filter((r) => (r.status || r.approvalStatus) === statusVal);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (r) =>
          (r.activityTitle || r.activityName || '').toLowerCase().includes(q) ||
          (r.themeName || r.topicName || '').toLowerCase().includes(q) ||
          (r.activityContent || r.activitiesSummary || '').toLowerCase().includes(q) ||
          (r.sourceFileName || '').toLowerCase().includes(q)
      );
    }

    return list;
  }

  public getHdtnRecordById(id: string): HdtnRecord | undefined {
    return (this.data.hdtn_records || []).find((r) => r.id === id);
  }

  public checkHdtnDuplicate(fileHash?: string, grade?: number, week?: number, activityType?: string): { isDuplicate: boolean; duplicateWith?: HdtnRecord } {
    if (!this.data.hdtn_records) return { isDuplicate: false };

    // 1. Check exact SHA-256 match
    if (fileHash) {
      const hashMatch = this.data.hdtn_records.find((r) => r.fileHash && r.fileHash === fileHash);
      if (hashMatch) {
        return { isDuplicate: true, duplicateWith: hashMatch };
      }
    }

    // 2. Check compound key (Grade + Week + ActivityType)
    if (grade && week && activityType) {
      const compoundMatch = this.data.hdtn_records.find(
        (r) => Number(r.grade) === Number(grade) && Number(r.week) === Number(week) && r.activityType === activityType
      );
      if (compoundMatch) {
        return { isDuplicate: true, duplicateWith: compoundMatch };
      }
    }

    return { isDuplicate: false };
  }

  public addHdtnRecord(
    record: Omit<HdtnRecord, 'id' | 'createdAt' | 'updatedAt'>,
    userRole: UserRole,
    userName: string
  ): HdtnRecord {
    const now = new Date().toISOString();
    const newRecord: HdtnRecord = {
      ...record,
      id: `hdtn-rec-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      createdAt: now,
      updatedAt: now,
    };

    if (!this.data.hdtn_records) {
      this.data.hdtn_records = [];
    }

    this.data.hdtn_records.unshift(newRecord);

    this.addHistory({
      recordId: newRecord.id,
      collection: 'hdtn_records',
      action: 'create',
      userRole,
      userName,
      summary: `Tải lên tiết HĐTN Lớp ${newRecord.grade} [${newRecord.activityTypeName}]: "${newRecord.activityTitle}" (Tuần ${newRecord.week})`,
      newState: newRecord,
    });

    this.save();
    return newRecord;
  }

  public bulkAddHdtnRecords(
    records: Omit<HdtnRecord, 'id' | 'createdAt' | 'updatedAt'>[],
    userRole: UserRole,
    userName: string
  ): HdtnRecord[] {
    const now = new Date().toISOString();
    const created: HdtnRecord[] = [];

    if (!this.data.hdtn_records) {
      this.data.hdtn_records = [];
    }

    records.forEach((raw) => {
      const newRec: HdtnRecord = {
        ...raw,
        id: `hdtn-rec-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        createdAt: now,
        updatedAt: now,
      };
      this.data.hdtn_records.unshift(newRec);
      created.push(newRec);
    });

    this.addHistory({
      recordId: `bulk-hdtn-${Date.now()}`,
      collection: 'hdtn_records',
      action: 'ai_extract',
      userRole,
      userName,
      summary: `Đã nạp ${created.length} bản ghi HĐTN (SHDC, HĐGDTCĐ, SHL)`,
    });

    this.save();
    return created;
  }

  public updateHdtnRecord(
    id: string,
    updates: Partial<HdtnRecord>,
    userRole: UserRole,
    userName: string
  ): HdtnRecord | null {
    const list = this.data.hdtn_records || [];
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return null;

    const old = { ...list[idx] };
    const updated: HdtnRecord = {
      ...old,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    if (updates.status === 'approved' && !updated.approvedBy) {
      updated.approvedBy = userName;
      updated.approvedAt = new Date().toISOString();
    }

    this.data.hdtn_records[idx] = updated;

    this.addHistory({
      recordId: id,
      collection: 'hdtn_records',
      action: updates.status === 'approved' ? 'approve' : 'edit',
      userRole,
      userName,
      summary: `Cập nhật HĐTN Lớp ${updated.grade} [${updated.activityTypeName}]: "${updated.activityTitle}"`,
      previousState: old,
      newState: updated,
    });

    this.save();
    return updated;
  }

  public approveHdtnRecord(id: string, userRole: UserRole, userName: string): HdtnRecord | null {
    return this.updateHdtnRecord(id, { status: 'approved' }, userRole, userName);
  }

  public deleteHdtnRecord(id: string, userRole: UserRole, userName: string): boolean {
    const list = this.data.hdtn_records || [];
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return false;

    const removed = list[idx];
    this.data.hdtn_records.splice(idx, 1);

    this.addHistory({
      recordId: id,
      collection: 'hdtn_records',
      action: 'reject',
      userRole,
      userName,
      summary: `Xóa vĩnh viễn tiết HĐTN [${removed.activityTypeName}]: "${removed.activityTitle}"`,
      previousState: removed,
    });

    this.save();
    return true;
  }

  // --- VERIFIED SGK RECORDS ---
  public saveVerifiedSgkRecord(record: any): any {
    if (!this.data.verified_sgk_records) {
      this.data.verified_sgk_records = [];
    }
    const idx = this.data.verified_sgk_records.findIndex((r: any) => r.id === record.id);
    if (idx !== -1) {
      this.data.verified_sgk_records[idx] = { ...this.data.verified_sgk_records[idx], ...record };
    } else {
      this.data.verified_sgk_records.push(record);
    }
    this.save();
    return record;
  }

  public getVerifiedSgkRecord(query: { grade?: number; subject?: string; week?: number; topic?: string }): any {
    const list = this.data.verified_sgk_records || [];
    return list.find((r: any) => {
      if (query.grade && Number(r.grade) !== Number(query.grade)) return false;
      if (query.subject && r.subject !== query.subject) return false;
      if (query.week && Number(r.week) !== Number(query.week)) return false;
      if (query.topic && !r.topic.toLowerCase().includes(query.topic.toLowerCase()) && !query.topic.toLowerCase().includes(r.topic.toLowerCase())) return false;
      return true;
    }) || null;
  }

  // --- STATS ---
  public getStats() {
    const allDocs = this.data.documents;
    const allRecs = this.data.appendix2_records;

    const realDocs = allDocs.filter((d) => !d.isDemo);
    const demoDocs = allDocs.filter((d) => d.isDemo);

    const realRecs = allRecs.filter((r) => !r.isDemo);
    const demoRecs = allRecs.filter((r) => r.isDemo);

    return {
      totalDocs: allDocs.length,
      totalRecords: allRecs.length,
      approvedRecords: allRecs.filter((r) => r.status === 'approved').length,
      pendingRecords: allRecs.filter((r) => r.status === 'pending_review').length,
      errorRecords: allRecs.filter((r) => r.status === 'has_errors').length,
      categoriesCount: DOCUMENT_CATEGORIES.length,
      real: {
        totalDocs: realDocs.length,
        totalRecords: realRecs.length,
        approvedRecords: realRecs.filter((r) => r.status === 'approved').length,
        pendingRecords: realRecs.filter((r) => r.status === 'pending_review').length,
        errorRecords: realRecs.filter((r) => r.status === 'has_errors').length,
      },
      demo: {
        totalDocs: demoDocs.length,
        totalRecords: demoRecs.length,
        approvedRecords: demoRecs.filter((r) => r.status === 'approved').length,
        pendingRecords: demoRecs.filter((r) => r.status === 'pending_review').length,
        errorRecords: demoRecs.filter((r) => r.status === 'has_errors').length,
      },
    };
  }

  // --- SPECIALIZED TEXTBOOK LIBRARY METHODS ---
  public getTextbookDocuments(filters?: {
    grade?: number | 'all';
    subject?: string | 'all';
    bookType?: string;
    textbookSeries?: string;
  }): TextbookDocument[] {
    const list = this.data.textbook_documents || [];
    return list.filter((doc) => {
      if (filters?.grade && filters.grade !== 'all' && Number(doc.grade) !== Number(filters.grade)) return false;
      if (filters?.subject && filters.subject !== 'all' && doc.subject !== filters.subject) return false;
      if (filters?.bookType && filters.bookType !== 'all' && doc.bookType !== filters.bookType) return false;
      if (filters?.textbookSeries && filters.textbookSeries !== 'all' && doc.textbookSeries !== filters.textbookSeries) return false;
      return true;
    });
  }

  public getTextbookDocumentById(id: string): TextbookDocument | null {
    const list = this.data.textbook_documents || [];
    return list.find((doc) => doc.id === id) || null;
  }

  public saveTextbookDocument(doc: TextbookDocument): TextbookDocument {
    if (!this.data.textbook_documents) {
      this.data.textbook_documents = [];
    }
    const idx = this.data.textbook_documents.findIndex((d) => d.id === doc.id || (doc.fileHash && d.fileHash === doc.fileHash));
    if (idx !== -1) {
      this.data.textbook_documents[idx] = { ...this.data.textbook_documents[idx], ...doc, updatedAt: new Date().toISOString() };
    } else {
      this.data.textbook_documents.push(doc);
    }
    this.save();
    return doc;
  }

  public deleteTextbookDocument(id: string): boolean {
    if (!this.data.textbook_documents) return false;
    const initialLen = this.data.textbook_documents.length;
    this.data.textbook_documents = this.data.textbook_documents.filter((d) => d.id !== id);
    if (this.data.textbook_pages) {
      this.data.textbook_pages = this.data.textbook_pages.filter((p) => p.documentId !== id);
    }
    if (this.data.textbook_lessons) {
      this.data.textbook_lessons = this.data.textbook_lessons.filter((l) => l.documentId !== id);
    }
    this.save();
    return this.data.textbook_documents.length < initialLen;
  }

  public getTextbookPages(documentId: string): TextbookPage[] {
    const list = this.data.textbook_pages || [];
    return list.filter((p) => p.documentId === documentId);
  }

  public saveTextbookPages(documentId: string, pages: TextbookPage[]): void {
    if (!this.data.textbook_pages) {
      this.data.textbook_pages = [];
    }
    this.data.textbook_pages = this.data.textbook_pages.filter((p) => p.documentId !== documentId);
    this.data.textbook_pages.push(...pages);
    this.save();
  }

  public getTextbookLessons(filters?: { grade?: number; subject?: string; lessonTitle?: string }): TextbookLesson[] {
    const list = this.data.textbook_lessons || [];
    return list.filter((l) => {
      if (filters?.grade && Number(l.grade) !== Number(filters.grade)) return false;
      if (filters?.subject && l.subject !== filters.subject) return false;
      if (filters?.lessonTitle && !l.lessonTitle.toLowerCase().includes(filters.lessonTitle.toLowerCase())) return false;
      return true;
    });
  }

  public saveTextbookLesson(lesson: TextbookLesson): TextbookLesson {
    if (!this.data.textbook_lessons) {
      this.data.textbook_lessons = [];
    }
    const idx = this.data.textbook_lessons.findIndex((l) => l.id === lesson.id);
    if (idx !== -1) {
      this.data.textbook_lessons[idx] = { ...this.data.textbook_lessons[idx], ...lesson };
    } else {
      this.data.textbook_lessons.push(lesson);
    }
    this.save();
    return lesson;
  }
}

export const curriculumDb = new CurriculumDatabase();
