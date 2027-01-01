export type TabType = 'lesson-plan' | 'powerpoint-creator';

export type GradeLevel = 1 | 2 | 3 | 4 | 5;

export type Subject =
  | 'Toán'
  | 'Tiếng Việt'
  | 'Tự nhiên và Xã hội'
  | 'Khoa học'
  | 'Lịch sử và Địa lí'
  | 'Tin học và Công nghệ'
  | 'Tin học'
  | 'Công nghệ'
  | 'Đạo đức'
  | 'Hoạt động trải nghiệm'
  | 'Giáo dục thể chất'
  | 'Mĩ thuật'
  | 'Âm nhạc';

export type TextbookSeries =
  | 'Kết nối tri thức với cuộc sống'
  | 'Chân trời sáng tạo'
  | 'Cánh Diều'
  | 'Cùng học để phát triển năng lực'
  | 'Vì sự bình đẳng và dân chủ trong giáo dục';

export interface DifferentiatedQuestionItem {
  question: string;
  expectedAnswer: string;
}

export interface DifferentiatedQuestionsGroup {
  supportLevel?: DifferentiatedQuestionItem[]; // Nhóm A: Học sinh cần hỗ trợ (ngắn, trực quan, gợi ý từng bước)
  standardLevel?: DifferentiatedQuestionItem[]; // Nhóm B: Học sinh đạt yêu cầu (thông hiểu, vận dụng)
  advancedLevel?: DifferentiatedQuestionItem[]; // Nhóm C: Học sinh hoàn thành tốt (mở rộng, sáng tạo)
}

export interface RealLifeConnection {
  introTeacher: string; // 1. Câu dẫn của giáo viên (tự nhiên từ bài học)
  connectionQuestion: string; // 2. Câu hỏi liên hệ thực tế gần gũi
  expectedAnswer: string; // 3. Câu trả lời dự kiến của học sinh (hành vi tích cực, cụ thể)
  extendedQuestion?: string; // 4. Câu hỏi mở rộng cho HS hoàn thành tốt
  teacherFeedback: string; // 5. Lời nhận xét và giáo dục của giáo viên (hoàn chỉnh, sâu sắc, không khẩu hiệu)
  appliedMission: string; // 6. Nhiệm vụ vận dụng nhỏ tại lớp, ở nhà hoặc cộng đồng
}

export interface LessonPlanActivity {
  name: string;
  time?: string; // Dự kiến thời gian (VD: Khoảng 5 phút)
  goal: string;
  procedure: string;
  expectedOutput: string;
  teacherActions?: string; // - Hoạt động cụ thể của giáo viên
  studentActions?: string; // + Hoạt động cụ thể của học sinh
  questionsAndAnswers?: string; // Câu hỏi và câu trả lời dự kiến khi phù hợp
  assessmentAndConsolidation?: string; // Nhận xét, đánh giá và chốt kiến thức
  teacherIntro?: string; // Lời giới thiệu/dẫn dắt của giáo viên
  differentiatedQuestions?: DifferentiatedQuestionsGroup; // Hệ thống câu hỏi phân hóa 3 nhóm A-B-C
  differentiatedSupport?: string; // Cách giáo viên hỗ trợ phân hóa học sinh
  realLifeConnection?: RealLifeConnection; // Liên hệ thực tế & Giáo dục học sinh
}

export type LessonPlanningScope = 'single_period' | 'selected_periods' | 'all_periods';

export interface LessonPeriodMeta {
  periodIndex: number; // 1, 2, 3, 4 (Thứ tự tiết trong bài)
  periodPPCT?: number | string; // Tiết PPCT năm học (VD: 6, 106)
  title: string; // Tên nội dung tiết (VD: "Tiết 1: Đọc - Ngày gặp lại", "Tiết 2: Nói và nghe - Mùa hè của em")
  duration: string; // "35 phút"
  learningOutcomes?: string;
  sourceDocName?: string;
  isVerified?: boolean; // true nếu lấy từ Phụ lục 2 / SGV, false nếu giáo viên tự xác định
  integrationNotes?: string;
}

export interface LessonPeriodPlan {
  periodIndex: number;
  periodPPCT?: number | string;
  periodTitle: string;
  duration: string;
  focusContent?: string;
  objectives?: {
    specializedCompetence: string[];
    generalCompetence: string[];
    qualities: string[];
    disabledStudents?: string[];
  };
  teachingEquipment?: {
    school?: string[];
    teacher: string[];
    students: string[];
  };
  activities: {
    warmup: LessonPlanActivity;
    exploration?: LessonPlanActivity;
    practice: LessonPlanActivity;
    application: LessonPlanActivity;
  };
  orderedActivities?: LessonPlanActivity[];
  realLifeConnection?: RealLifeConnection;
  integrationNotes?: string;
  postLessonReflection?: string;
}

export type PlanDetailLevel = 'basic' | 'detailed' | 'deep';
export type PlanStatus = 'draft' | 'incomplete' | 'needs_review' | 'approved';

export interface AttachedBookImage {
  id: string;
  title: string;
  dataUrl: string;
  mimeType?: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface LessonPlan {
  id: string;
  title: string;
  subject: Subject;
  grade: GradeLevel;
  textbook: TextbookSeries;
  duration: string;
  location?: string;
  schoolYear?: string;
  schoolName?: string;
  isTv1RhymeLesson?: boolean;
  week?: number;
  periodNumber?: number; // Tiết PPCT đại diện hoặc tiết hiện tại
  detailLevel?: PlanDetailLevel; // 'basic' | 'detailed' | 'deep' (Default: 'deep')
  planStatus?: PlanStatus; // 'draft' | 'incomplete' | 'needs_review' | 'approved'

  // MULTI-PERIOD ENHANCEMENTS:
  totalPeriods?: number; // Tổng số tiết của bài (VD: 1, 2, 3, 4)
  currentPeriodIndex?: number; // Tiết thứ mấy trong bài (VD: 1, 2, 3)
  periodPPCT?: number | string; // Tiết PPCT của năm học (VD: 6, 106)
  scopeMode?: LessonPlanningScope; // 'single_period' | 'selected_periods' | 'all_periods'
  selectedPeriodIndices?: number[]; // Danh sách các tiết được chọn soạn (VD: [1], [1, 2])
  periodListMeta?: LessonPeriodMeta[]; // Danh sách định nghĩa các tiết của bài
  isVerifiedPeriodsSource?: boolean; // Đã xác minh từ Phụ lục 2/SGV hay Giáo viên tự xác định
  periods?: LessonPeriodPlan[]; // Chi tiết kế hoạch từng tiết khi soạn toàn bài hoặc nhiều tiết
  hasHsktRequest?: boolean; // Chỉ bật khi GV yêu cầu nội dung học sinh khuyết tật trong chatbot

  isLocked?: boolean;
  integrationInfo?: {
    mode: 'auto_plan' | 'teacher_request' | 'ai_suggest';
    sourceLabel: string;
    types: string[];
    content: string;
    isApprovedByTeacher: boolean;
    targetPeriods?: 'all' | 'period_1' | 'period_2' | number[];
  };
  objectives: {
    specializedCompetence: string[]; // Năng lực đặc thù
    generalCompetence: string[]; // Năng lực chung
    qualities: string[]; // Phẩm chất chủ yếu
    disabledStudents?: string[]; // Học sinh khuyết tật
  };
  teachingEquipment: {
    school?: string[]; // Nhà trường (SHDC)
    teacher: string[];
    students: string[];
  };
  activities: {
    warmup: LessonPlanActivity;
    exploration?: LessonPlanActivity;
    practice: LessonPlanActivity;
    application: LessonPlanActivity;
  };
  orderedActivities?: LessonPlanActivity[];
  realLifeConnection?: RealLifeConnection; // Cơ hội liên hệ thực tế và giáo dục học sinh của bài
  curriculumScope?: {
    learnedKnowledge: { summary: string; items: string[]; precedingLesson?: string };
    currentKnowledge: { summary: string; items: string[]; coreConcept: string };
    futureKnowledge: { summary: string; items: string[]; nextLesson?: string };
    forbiddenWarmupKeywords?: string[];
    suggestedWarmupContent?: { description: string; sampleQuestions?: any[]; validVocabulary?: string[] };
    tv1Grounding?: any;
  };
  tv1Checklist?: Array<{ id: number; label: string; passed: boolean; details: string }>;
  digitalIntegrationNotes?: string;
  attachedBookImages?: AttachedBookImage[];
  postLessonReflection?: string;
}

export interface DigitalSubCompetency {
  code: string;
  name: string;
  description: string;
  primaryTarget: string; // Yêu cầu đối với học sinh tiểu học (Bậc 1 hoặc Bậc 2)
}

export interface ProficiencyLevelInfo {
  levelNumber: number; // 1 to 8
  title: string;
  scope: string; // Tiểu học (Bậc 1, 2), THCS (Bậc 3, 4), THPT (Bậc 5, 6), ĐH/Chuyên sâu (Bậc 7, 8)
  description: string;
}

export interface DigitalCompetencyDomain {
  id: string;
  domainNumber: number; // 1 to 6
  code: string;
  name: string;
  shortDesc: string;
  primaryFocus: string;
  subCompetencies: DigitalSubCompetency[]; // 4 năng lực thành phần = tổng 24 năng lực
  gradeRecommendations: Record<GradeLevel, string[]>;
  suggestedTools: { name: string; url?: string; description: string }[];
}

export interface ExamMatrixItem {
  id: string;
  topic: string;
  level1Count: number; // Mức 1: Nhận biết
  level2Count: number; // Mức 2: Kết nối / Thông hiểu
  level3Count: number; // Mức 3: Vận dụng
  totalQuestions: number;
  score: number;
}

export interface ExamPaper {
  id: string;
  title: string;
  grade: GradeLevel;
  subject: Subject;
  term: 'Giữa kì I' | 'Cuối kì I' | 'Giữa kì II' | 'Cuối kì II';
  durationMinutes: number;
  matrix: ExamMatrixItem[];
  multipleChoiceQuestions: {
    number: number;
    question: string;
    level: 1 | 2 | 3;
    options: string[];
    correctAnswer: string;
    points: number;
  }[];
  essayQuestions: {
    number: number;
    question: string;
    level: 1 | 2 | 3;
    guideline: string;
    points: number;
  }[];
}

export type SlideStage = 'Khởi động' | 'Khám phá' | 'Luyện tập' | 'Vận dụng' | 'Tổng kết' | 'Củng cố' | 'Trò chơi';
export type SlidePart = 'part1_review' | 'part2_content' | 'part3_consolidation';
export type SlideThemeBackground =
  | 'school_supplies'    // 1. Trường học và đồ dùng học tập
  | 'flower_rainbow'     // 2. Vườn hoa và cầu vồng
  | 'animals'            // 3. Động vật 3D ngộ nghĩnh
  | 'green_forest'       // 4. Rừng xanh và thiên nhiên hoang dã
  | 'family_home'        // 5. Gia đình và ngôi nhà yêu thương
  | 'countryside'        // 6. Đồng quê, ruộng đồng thanh bình
  | 'ocean'              // 7. Biển xanh và đại dương kỳ thú
  | 'math_world'         // 8. Thế giới Toán học trực quan
  | 'letters_world'      // 9. Thế giới Chữ cái & Vần điệu
  | 'nature'             // 10. Môi trường và Trái đất xanh
  | 'sky_space'          // 11. Khoa học & Vũ trụ bao la
  | 'festival'           // 12. Lễ hội và ngày hội vui tươi
  | 'science'            // Alias cho sky_space / Khoa học
  | 'environment'        // Alias cho nature / Môi trường
  | 'tech_robot';        // Công nghệ, robot và AI

export type SlideLayoutType =
  | 'cover'               // 1. Trang bìa
  | 'review_old'          // 2. Kiểm tra kiến thức cũ
  | 'warmup'              // 3. Khởi động
  | 'explore'             // 4. Khám phá
  | 'image_observation'  // 5. Quan sát tranh
  | 'exercise'            // 6. Bài tập
  | 'quiz_card'           // 7. Câu hỏi trắc nghiệm
  | 'game_board'          // 8. Trò chơi
  | 'consolidation'       // 9. Củng cố
  | 'application'         // 10. Vận dụng
  | 'farewell'            // 11. Kết thúc
  // Legacy aliases
  | 'hero'
  | 'split_right_image'
  | 'split_left_image'
  | 'question_card'
  | 'celebration';

export type Cute3DCharacter =
  | 'Ong 3D'
  | 'Gấu 3D'
  | 'Thỏ 3D'
  | 'Mèo 3D'
  | 'Chó 3D'
  | 'Voi 3D'
  | 'Gà con 3D'
  | 'Bướm 3D'
  | 'Khỉ 3D'
  | 'Chim cánh cụt 3D';

export type EducationalGameType =
  | 'cau_ca'               // 1. Câu cá thông minh
  | 'tho_ve_nha'           // 2. Thỏ về nhà
  | 'ong_tim_hoa'          // 3. Ong tìm hoa
  | 'hai_tao'              // 4. Hái táo
  | 'lat_o'                // 5. Lật ô bí mật
  | 'vuot_chuong_ngai_vat' // 6. Vượt chướng ngại vật
  | 'vong_quay'            // 7. Vòng quay may mắn
  | 'ai_nhanh_hon'         // 8. Ai nhanh hơn
  | 'ghep_tranh_chu'       // 9. Ghép tranh và chữ
  | 'tim_ngoi_nha';        // 10. Tìm ngôi nhà đúng

export interface SlideQuestionItem {
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
  showAnswer?: boolean;
}

export interface SlideGameConfig {
  type: EducationalGameType;
  name: string;
  rules: string;
  taskPrompt: string;
  items: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback?: string;
  }[];
  completed?: boolean;
}

export interface SlideOnlineGameLink {
  url: string;
  title: string;
  platform: 'Quizizz' | 'Wordwall' | 'LearningApps' | 'Edulive' | 'Khác';
  qrCodeUrl?: string;
  slideNumber?: number;
}

export interface SlideItem {
  id?: string;
  slideNumber: number;
  stage: SlideStage;
  part?: SlidePart;
  title: string;
  subtitle?: string;
  bullets: string[];
  visualPrompt: string;
  teacherScript: string;
  interactiveActivity?: string;

  // Thuộc tính nâng cấp 3D Cute & Hình nền thông minh
  character3D?: Cute3DCharacter;
  themeBackground?: SlideThemeBackground;
  themeName?: string;
  illustrationSvg?: string;  // SVG minh họa chuyên sâu theo nội dung bài học
  imageUrl?: string;         // URL hình minh họa thật hoặc SVG/Base64
  imageData?: string;        // Base64 PNG thực sự dùng để nhúng trực tiếp vào file .pptx
  imageCaption?: string;
  imageAlt?: string;

  // Câu hỏi tương tác trên slide
  question?: SlideQuestionItem;
  questions?: { question: string; expectedAnswer: string }[];

  // Trò chơi học tập tương tác
  game?: SlideGameConfig;
  gameConfig?: {
    gameType?: EducationalGameType;
    gameTitle?: string;
    instructions?: string;
    gameItems?: string[];
  };

  // Liên kết trò chơi trực tuyến (Quizizz, Wordwall...)
  onlineGame?: SlideOnlineGameLink;
  onlineGameLink?: {
    platform: string;
    title: string;
    url: string;
    pinCode?: string;
  };

  backgroundTheme?: SlideThemeBackground;

  // Bố cục trình bày slide
  layout?: SlideLayoutType;
}

export interface SlideDocument {
  id?: string;
  title: string;
  grade: GradeLevel;
  subject: Subject;
  lessonTopic?: string;
  lessonPeriod?: string;
  textbook?: TextbookSeries;
  schoolYear?: string;
  totalSlides: number; // 1-15 slide
  slides: SlideItem[];
  themeBackground?: SlideThemeBackground;
  theme?: SlideThemeBackground;
  character3D?: Cute3DCharacter;
  character?: Cute3DCharacter;
  activeGameType?: EducationalGameType;
  onlineGameLink?: SlideOnlineGameLink;
  createdAt?: string;
  updatedAt?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: 'Giáo án CV 2345' | 'Trò chơi học tập' | 'Phiếu bài tập' | 'Ma trận đề thi' | 'Tài liệu Năng lực số';
  grade: GradeLevel;
  subject: Subject;
  textbook?: TextbookSeries;
  downloads: number;
  rating: number;
  format: 'DOCX' | 'PPTX' | 'PDF' | 'CANVA';
  description: string;
  contentSample?: string;
}

// ============================================================================
// TRUNG TÂM DỮ LIỆU CHUYÊN MÔN (CURRICULUM & SPECIALIZED DATA CENTER)
// ============================================================================

export type UserRole = 'admin' | 'teacher';

// 13 nhóm tài liệu chuyên môn theo yêu cầu
export type DocumentCategoryCode =
  | 'cv2345_appendix3' // 1. Công văn 2345/BGDĐT-GDTH và Phụ lục 3
  | 'gdpt2018_yccd' // 2. Chương trình GDPT 2018 và yêu cầu cần đạt
  | 'appendix2_grade1_5' // 3. Phụ lục 2 các khối 1, 2, 3, 4, 5
  | 'prompt_sample_plans' // 4. Prompt và giáo án mẫu từng môn
  | 'digital_competency_framework' // 5. Khung năng lực số và bảng mã NLS (TT 02/2025)
  | 'local_edu_dongnai' // 6. Giáo dục địa phương Đồng Nai
  | 'defense_security_edu' // 7. Giáo dục quốc phòng và an ninh
  | 'environmental_edu' // 8. Giáo dục bảo vệ môi trường
  | 'ai_literacy_edu' // 9. Giáo dục trí tuệ nhân tạo (AI Literacy)
  | 'stem_edu' // 10. Giáo dục STEM
  | 'human_rights_edu' // 11. Giáo dục quyền con người
  | 'traffic_lifeskills' // 12. An toàn giao thông, kỹ năng sống và các nội dung khác
  | 'circular27_assessment'; // 13. Thông tư 27 về đánh giá học sinh tiểu học

export interface DocumentCategoryMeta {
  code: DocumentCategoryCode;
  name: string;
  order: number;
  description: string;
  badgeColor: string;
}

export type SupportedFileType = 'DOC' | 'DOCX' | 'PDF' | 'XLSX' | 'JPG' | 'PNG';

export type VerificationStatus = 'verified' | 'unverified' | 'mismatch' | 'not_applicable' | 'needs_update';

export type QualityReviewStatus = 'pending_review' | 'approved' | 'has_errors';

export interface DataCategoryStats {
  totalDocs: number;
  totalRecords: number;
  approvedRecords: number;
  pendingRecords: number;
  errorRecords: number;
}

export interface CurriculumStats extends DataCategoryStats {
  categoriesCount: number;
  real?: DataCategoryStats;
  demo?: DataCategoryStats;
}

// Bảng documents: Quản lý danh mục tài liệu
export interface DocumentRecord {
  id: string;
  name: string; // Tên tài liệu
  category: DocumentCategoryCode; // 1 trong 13 nhóm
  fileType: SupportedFileType; // DOC, DOCX, PDF, XLSX, JPG, PNG
  grade: GradeLevel | 'all'; // Khối lớp
  subject: Subject | 'all'; // Môn học
  schoolYear: string; // Năm học (e.g. 2024-2025)
  issueDate?: string; // Ngày ban hành hoặc phê duyệt
  issuer: string; // Đơn vị ban hành (e.g. Sở GD&ĐT Đồng Nai, Bộ GD&ĐT, TH Kim Đồng)
  version: string; // Phiên bản (e.g. 1.0, 2.1)
  verificationStatus: VerificationStatus; // Trạng thái xác minh
  source: string; // Nguồn dữ liệu (Website, Quyết định số, Tổ chuyên môn)
  fileOriginalName: string; // Tên file gốc
  filePath?: string; // Đường dẫn lưu trữ tệp thực tế trên máy chủ
  fileData?: string; // Base64 content nếu có
  fileSizeText?: string;
  extractedRecordsCount?: number;
  isDemo?: boolean; // Đánh dấu dữ liệu mẫu minh họa (không tính vào thống kê dữ liệu thật)
  createdAt: string;
  updatedAt: string;
}

// Bảng Phụ lục 2: 17 trường trích xuất bắt buộc + Kiểm soát chất lượng
export interface Appendix2Record {
  id: string;
  documentId: string; // Khóa ngoại tài liệu
  documentName?: string;
  isDemo?: boolean; // Đánh dấu dữ liệu mẫu minh họa
  // 17 trường chuẩn theo thông tư & yêu cầu nghiệp vụ
  grade: GradeLevel; // 1. Khối lớp
  subject: Subject; // 2. Môn học
  textbook: string; // 3. Bộ sách nếu tài liệu thể hiện (KNTT, CTST, Cánh Diều, ...)
  schoolYear: string; // 4. Năm học
  week: number; // 5. Tuần (1-35)
  month?: string; // 6. Tháng (Tháng 9 - Tháng 5)
  theme: string; // 7. Chủ đề hoặc mạch nội dung
  lessonTitle: string; // 8. Tên bài học
  periodNumber: number; // 9. Tiết học (Số thứ tự tiết trong phân phối)
  periodsCount: number; // 10. Số tiết của bài (VD: bài 2 tiết -> 2)
  learningOutcomes: string; // 11. Yêu cầu cần đạt nếu được cung cấp
  adjustments: string; // 12. Nội dung điều chỉnh, bổ sung
  integrationType: string; // 13. Loại tích hợp (Năng lực số, GDĐP Đồng Nai, STEM, AI, Môi trường, QPAN, ...)
  verbatimIntegrationContent: string; // 14. Nội dung tích hợp nguyên văn (Không tóm tắt)
  integrationPlacement?: string; // 15. Vị trí hoặc hoạt động tích hợp nếu có (Khởi động / Khám phá / Luyện tập / Vận dụng)
  notes: string; // 16. Ghi chú
  sourceLocation: string; // 17. Trang hoặc vị trí nguồn (Trang 12, bảng 3 mục B)

  // Kiểm soát chất lượng (QC)
  status: QualityReviewStatus; // 'pending_review' | 'approved' | 'has_errors'
  validationErrors: string[]; // Cảnh báo cụ thể (VD: Tên file khối 2 nhưng nội dung khối 4; thiếu tên bài; tiết chưa rõ)
  isApprovedForPlanning: boolean; // Chỉ cho phép đưa vào hệ thống soạn giáo án khi true
  approvedBy?: string;
  approvedAt?: string;
  duplicateWarning?: {
    isDuplicate: boolean;
    duplicateWithIds: string[];
    message: string;
  };
}

// 8. sample_plan_templates: SamplePlanTemplateRecord (Kho Kế hoạch bài dạy mẫu chuẩn từ 11 file Word)
export interface SamplePlanTemplateRecord {
  id: string;
  catalogKey: string; // 'tuan2_6' | 'tuan2_7' | 'tuan2_8' | 'tuan3_6' | 'tuan1_7' | 'tuan1_8' | 'tuan1_amnhac' | 'tuan1_gdtc' | 'tuan1_mithuat' | 'lop4_amnhac' | 'thang9_tonghop' | custom
  catalogName: string; // Tên bài mẫu
  fileName: string; // Tên tệp gốc
  fileHash?: string; // SHA-256 hash của tệp Word để chống trùng lặp
  fileBase64?: string;
  filePath?: string;
  grade: GradeLevel | 'all'; // Khối lớp (1 - 5)
  subject: Subject | 'Tất cả' | 'Tổng hợp'; // Môn học
  lessonType?: string; // Dạng bài (Mẫu bài học âm vần, Mẫu bài tập đọc, Mẫu hình thành kiến thức...)
  topicName: string;
  totalPeriods: number; // Số tiết
  hasMultiPeriods: boolean;
  pedagogicalType: string;
  pedagogicalHighlights: string[];
  hdtnTypes?: { shdc: boolean; hdgdtcd: boolean; shl: boolean };
  noColumnsFormat: boolean;
  standardLabel?: string;
  isStandardTemplate?: boolean; // Nhãn "MẪU CHUẨN"
  isStandardTiengVietTemplate?: boolean;
  status: 'pending_upload' | 'uploaded' | 'extracted' | 'approved' | 'rejected' | 'duplicate_blocked';
  approvalStatusText?: 'Chờ duyệt' | 'Đã duyệt' | 'Không sử dụng';
  duplicateWarning?: string;
  extractedContent?: string;
  sampleActivitiesText?: string;
  
  // AI Structure Extraction (14 Points)
  extractedStructure?: {
    cautruc_cacphan?: string[];
    cach_dattieude?: string;
    cach_trinhbay_muctieu?: string;
    cach_trinhbay_dodungdayhoc?: string;
    cach_tochuc_tungtiet?: string;
    ten_thutu_hoatdong?: string[];
    cach_giaonhiemvu?: string;
    cach_tochuc_hoatdong_gv?: string;
    cach_ghi_hoatdong_hs?: string;
    cach_xaydung_cauhoi_dutoan_traloi?: string;
    cach_nhanxet_danhgia?: string;
    cach_gv_chot_kienthuc?: string;
    cach_tochuc_vandung?: string;
    cach_trinhbay_dieuchinh_saubaiday?: string;
    reusablePedagogicalFrame?: string; // A. CẤU TRÚC CÓ THỂ TÁI SỬ DỤNG
    nonCopyableSpecificContentNotice?: string; // B. NỘI DUNG RIÊNG KHÔNG ĐƯỢC SAO CHÉP
    detectedLessonTitle?: string;
    detectedLessonType?: string;
    detectedTotalPeriods?: number;
    snippetsInFile?: string;
  };

  uploadedAt?: string;
  uploadedBy?: string;
  approvedAt?: string;
  approvedBy?: string;
  isCatalogPreset: boolean;

  // Soft Delete / Trash Storage
  inTrash?: boolean;
  deletedAt?: string;
  deletedBy?: string;

  // Kho bài mẫu đối chứng mở rộng 5 khối lớp (1-5)
  week?: number;
  periodNumber?: number;
  textbook?: TextbookSeries | string;
  benchmarkStatus?: 'verified_approved' | 'uploaded_unlinked' | 'missing_upload' | 'parse_error';
  sourceDocId?: string;
  sourceDocName?: string;
  sourceLocation?: string;
  sgkFacts?: SgkExtractedData;
}

// Mỗi nhiệm vụ SGK có định danh riêng biệt
export interface SgkTaskItem {
  taskId: string;
  taskNumber: number;
  taskTitle: string;
  taskCategory?: string; // 'intro_picture' | 'reading_text' | 'comprehension_qna' | 'notebook_writing' | 'word_completion' | 'speaking_picture' | 'dictation' | 'spelling_fill' | 'game'
  taskContent: string;
  sourceDocument?: string;
  printedPage?: string | number;
  pdfPage?: string | number;
  verificationStatus: VerificationStatus;
  statusNotes?: string;
}

  // Interfaces cho Đối chiếu nội dung SGK trước khi soạn giáo án
export interface SgkExtractedData {
  lessonTitle: string;
  grade: GradeLevel;
  subject: Subject;
  textbook: TextbookSeries;
  week: number;
  periodNumber?: number;
  totalPeriods?: number;
  volume?: string;
  isReadingComprehension?: boolean;
  lessonType?: 'rhyme_lesson' | 'reading_comprehension' | 'math' | 'general';
  
  // Trạng thái xác minh hai nguồn SGK + SGV
  sgkVerificationStatus?: 'verified' | 'unverified';
  sgvVerificationStatus?: 'verified' | 'unverified';
  isMatched?: boolean;
  matchKey?: string;
  sgvSourceLocation?: string;
  sgvDocName?: string;

  // Danh sách các Nhiệm vụ SGK có định danh riêng (9 nhiệm vụ chuẩn với bài đọc hiểu)
  sgkTasks?: SgkTaskItem[];

  // YCCĐ từ SGV / GDPT 2018
  yccdSource?: string;
  yccdContent?: string;
  
  // Các thông tin SGK cốt lõi
  tranhNhanBiet?: string;
  cauNhanBiet?: string;
  soundOrLetter?: string;
  soundOrConcept?: string;
  speakingTopic?: string;
  warningMessage?: string;
  tiengMau?: string;
  tiengLuyenDoc?: string;
  tuNguVaGiaiNghia?: string;
  luyenViet?: string;
  docCauDoan?: string;
  noiVaNghe?: string;
  exercisesAndQuestions?: string[];
  pageRange?: string;
  
  // Kiến thức môn Toán/Khoa học/TNXH
  coreConcept?: string;
  teachingEquipmentNotes?: string;
  diagramDescription?: string;

  // Kiểm soát tiến độ chương trình
  learnedKnowledge: string;
  currentKnowledge: string;
  futureKnowledge: string;
  forbiddenKeywords: string[];
}

export interface SgkVerificationState {
  isConfirmed: boolean;
  confirmedAt?: string;
  confirmedBy?: 'ai' | 'teacher' | string;
  sourceDocName?: string;
  sourceLocation?: string;
  warningMessage?: string;
  data: SgkExtractedData;
}

export type BenchmarkDataStatus = 'verified_approved' | 'uploaded_unlinked' | 'missing_upload' | 'parse_error';

export interface BenchmarkFilterOptions {
  grade: GradeLevel;
  subject?: string;
  textbook?: string;
  week?: number | 'all';
  status?: BenchmarkDataStatus | 'all';
  search?: string;
}


// 7 collections trong kiến trúc cơ sở dữ liệu chuyên môn:
// 1. documents: DocumentRecord
// 2. curriculum_plans: CurriculumPlanRecord
export interface CurriculumPlanRecord {
  id: string;
  documentId: string;
  title: string;
  grade: GradeLevel;
  subject: Subject;
  textbook: string;
  schoolYear: string;
  totalPeriods: number;
  approved: boolean;
  notes: string;
}

// 3. lessons: LessonRecord
export interface LessonRecord {
  id: string;
  planId: string;
  theme: string;
  lessonTitle: string;
  periodsCount: number;
  weekStart: number;
  weekEnd: number;
}

// 4. lesson_periods: LessonPeriodRecord
export interface LessonPeriodRecord {
  id: string;
  lessonId: string;
  periodNumber: number;
  learningOutcomes: string;
  adjustments: string;
  sourcePage: string;
}

// 5. integration_rules: IntegrationRuleRecord
export interface IntegrationRuleRecord {
  id: string;
  periodId?: string;
  lessonTitle: string;
  grade: GradeLevel;
  subject: Subject;
  integrationType: string;
  verbatimContent: string;
  placement: string;
  sourceDocName: string;
  documentCategory: DocumentCategoryCode;
}

// 6. teaching_templates: TeachingTemplateRecord
export interface TeachingTemplateRecord {
  id: string;
  grade: GradeLevel;
  subject: Subject;
  templateType: 'CV2345_Standard' | 'STEM_Lesson' | 'Digital_Competency' | 'Local_Education';
  title: string;
  systemPrompt: string;
  structureBlueprint: Record<string, any>;
}

// 7. approval_history: ApprovalHistoryRecord (Nhật ký sửa đổi & Khôi phục)
export interface ApprovalHistoryRecord {
  id: string;
  recordId: string;
  collection: 'documents' | 'appendix2_records' | 'curriculum_plans' | 'integration_rules' | 'sample_plan_templates' | 'digital_competency_records' | 'hdtn_records';
  action: 'create' | 'ai_extract' | 'edit' | 'approve' | 'flag_error' | 'reject' | 'rollback' | 'quarantine';
  userRole: UserRole;
  userName: string;
  timestamp: string;
  summary: string;
  previousState?: any;
  newState?: any;
}

// ============================================================================
// KHO NĂNG LỰC SỐ CHUẨN LỚP 1–5 (DIGITAL COMPETENCY DATABASE)
// ============================================================================

export type NlsRecordCategory =
  | 'simulated_gemini' // Dữ liệu mẫu do Gemini tạo (Quarantined)
  | 'testing'          // Dữ liệu thử nghiệm
  | 'extracted_real'   // Dữ liệu trích xuất từ file thật
  | 'admin_verified'   // Dữ liệu đã được quản trị viên xác minh
  | 'school_plan';      // Dữ liệu thuộc kế hoạch giáo dục của từng trường

export type NlsVerificationStatus =
  | 'verified'         // Đã đối chiếu thành công với Thông tư 02/2025/TT-BGDĐT
  | 'unverified'       // Mã/Nội dung chưa tìm thấy trong từ điển
  | 'mismatched'       // Tên mã hoặc mô tả khác biệt từ điển chuẩn
  | 'quarantined';     // Mẫu cũ – Không sử dụng (Cách ly)

export type NlsWorkflowStatus =
  | 'pending_upload'
  | 'uploaded_unextracted'
  | 'extracted'
  | 'pending_review'
  | 'approved'
  | 'has_error'
  | 'discontinued'
  | 'quarantined';

export interface DigitalCompetencyRecord {
  id: string;
  fileId?: string;
  fileName: string;
  fileHash?: string;
  grade: GradeLevel;
  schoolYear: string;
  subject: Subject | 'Tất cả';
  week?: number | null; // Để trống nếu tài liệu gốc không có (không tự suy diễn)
  theme?: string;
  lessonTitle: string;
  periodNumber?: number | string | null; // Để trống nếu không có
  learningOutcomes?: string;
  verbatimIntegrationContent: string;
  nlsCode: string;
  nlsDescription: string;
  suggestedActivities?: string;
  documentSource: string;
  category: NlsRecordCategory;
  verificationStatus: NlsVerificationStatus;
  codeVerificationNotes?: string;
  status: NlsWorkflowStatus;
  validationErrors?: string[];
  schoolScope: 'shared' | 'private_school';
  schoolName?: string;
  isApprovedForPlanning: boolean;
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// HOẠT ĐỘNG TRẢI NGHIỆM: 3 LOẠI HÌNH ĐỘC LẬP (SHDC, HĐGDTCĐ, SHL)
// ============================================================================

export type HdtnActivityType = 'shdc' | 'hdgdtcd' | 'shl' | 'SHDC' | 'HĐGDTCĐ' | 'SHL' | 'Chưa xác định' | string;

export interface HdtnRecord {
  id: string;
  fileId?: string;
  fileName?: string;
  sourceFileId?: string;
  sourceFileName?: string;
  fileHash?: string;
  sourceFileHash?: string;
  grade: GradeLevel;
  schoolYear: string;
  week: number;
  subject: 'Hoạt động trải nghiệm' | string;
  activityType?: HdtnActivityType;
  hdtnType?: HdtnActivityType;
  activityTypeName?: string; // 'Sinh hoạt dưới cờ' | 'Hoạt động giáo dục theo chủ đề' | 'Sinh hoạt lớp'
  
  // Topic Name aliases
  topicName?: string;
  themeName?: string;
  themeTitle?: string;
  
  // Activity Name aliases
  activityName?: string;
  activityTitle?: string;
  
  // Periods
  periodCount?: number;
  periodsCount?: number;
  ppctPeriod?: number | string;
  periodPPCT?: number | string;
  duration?: string;
  
  // Educational Content
  objectives?: string;
  learningOutcomes?: string;
  materials?: string;
  teachingEquipment?: string;
  activitiesSummary?: string;
  activityContent?: string;
  steps?: string;
  stepsProcedure?: string;
  activityProcedure?: string;
  questions?: string;
  teacherQuestions?: string;
  expectedAnswers?: string;
  expectedStudentAnswers?: string;
  questionsAndAnswers?: string;
  integration?: string;
  integrationContent?: string;
  
  // Approval & Audit
  approvalStatus?: 'pending_review' | 'approved' | 'has_errors' | 'discontinued';
  status?: 'pending_review' | 'approved' | 'has_errors' | 'discontinued';
  version?: string | number;
  approvedBy?: string;
  approvedAt?: string;
  uploadedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type HdtnPlanRecord = HdtnRecord;

// ============================================================================
// KHUNG GIÁO DỤC TRÍ TUỆ NHÂN TẠO (AI EDUCATION DATABASE)
// ============================================================================

export interface AiEducationRecord {
  id: string;
  fileName: string;
  fileHash?: string;
  grade: GradeLevel;
  topicGroup: string;
  aiOutcomeCode: string;
  learningOutcomeDesc: string;
  contentDetail: string;
  subjectScope: string;
  documentSource: string;
  verificationStatus: 'verified' | 'unverified' | 'needs_update';
  status: 'pending_review' | 'approved' | 'has_errors' | 'discontinued';
  validationErrors?: string[];
  isApprovedForPlanning: boolean;
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// PHÂN HỆ THƯ VIỆN SÁCH CHUYÊN MÔN (SPECIALIZED TEXTBOOK LIBRARY DATABASE)
// ============================================================================

export type TextbookBookType = 'student_book' | 'teacher_guide' | 'supplementary_book';

export interface TextbookContentBlock {
  blockId: string;
  pageId: string;
  contentType: 'text' | 'image' | 'diagram' | 'exercise' | 'question' | 'table';
  textContent: string;
  boundingBox?: { x: number; y: number; width: number; height: number };
  relatedImageIds?: string[];
  confidence?: number;
  needsVerification?: boolean;
}

export interface TextbookPage {
  pageId: string;
  documentId: string;
  pdfPageIndex: number;
  printedPageNumber: number;
  pageImagePath?: string;
  extractedText: string;
  contentBlocks: TextbookContentBlock[];
  extractionStatus: 'pending' | 'completed' | 'failed' | 'needs_verification';
}

export interface TextbookDocument {
  id: string;
  title: string;
  bookType: TextbookBookType;
  grade: GradeLevel;
  subject: Subject;
  textbookSeries: TextbookSeries;
  volume: 'tap_1' | 'tap_2' | 'single';
  publicationYear?: string;
  version?: string;
  notes?: string;
  filePath?: string;
  storageProvider?: 'google_drive' | 'gcs' | 'local_ephemeral';
  storageKey?: string;
  publicUrl?: string;
  googleDriveFileId?: string;
  googleDriveMimeType?: string;
  googleDriveWebViewLink?: string;
  originalFileName: string;
  fileHash: string;
  fileSizeText?: string;
  pageCount: number | null;
  extractionStatus: 'pending' | 'completed' | 'failed' | 'needs_verification';
  indexingStatus: 'pending' | 'in_progress' | 'completed' | 'error';
  errorMessage?: string;
  verificationStatus: VerificationStatus;
  uploadedAt: string;
  updatedAt: string;
}

export interface TextbookPeriodDetail {
  periodIndex: number;
  periodPPCT: number;
  week: number;
  periodTitle: string;
  lessonPhase: 'kham_pha_hoat_dong' | 'luyen_tap' | 'on_tap';
  sgkPrintedPages: [number, number];
  sgkPdfPages: [number, number];
  sgvPrintedPage: number;
  sgvPdfPage: number;
  sgkContent: string;
  exercises: string[];
  sgvGuidance: string;
}

export interface TextbookLesson {
  id: string;
  documentId: string;
  grade: GradeLevel;
  subject: Subject;
  lessonTitle: string;
  lessonNum?: number | string;
  week?: number;
  weekEnd?: number;
  periodStartPPCT?: number;
  periodEndPPCT?: number;
  startPrintedPage: number;
  endPrintedPage: number;
  startPdfPage: number;
  endPdfPage: number;
  summaryText?: string;
  exercisesList?: string[];
  imageDescriptions?: string[];
  periodsCount?: number;
  periodsDetail?: TextbookPeriodDetail[];
}

export interface TextbookLessonPeriod {
  id: string;
  lessonId: string;
  periodIndex: number;
  periodTitle: string;
  assignedPageRange: string;
  assignedSections: string[];
  assignedExercises: string[];
}




