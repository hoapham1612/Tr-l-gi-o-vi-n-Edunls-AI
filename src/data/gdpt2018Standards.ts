/**
 * EDUNLS AI - CHƯƠNG TRÌNH GIÁO DỤC PHỔ THÔNG 2018 TỔNG THỂ
 * Căn cứ: Thông tư số 32/2018/TT-BGDĐT và Thông tư sửa đổi số 13/2022/TT-BGDĐT của Bộ GD&ĐT
 * 
 * Áp dụng chuẩn hoá toàn diện cho Cấp Tiểu học (Lớp 1, Lớp 2, Lớp 3, Lớp 4, Lớp 5):
 * 1. Khung Kế hoạch giáo dục & Thời lượng môn học từng khối lớp
 * 2. Yêu cầu cần đạt về 5 Phẩm chất chủ yếu
 * 3. Yêu cầu cần đạt về 3 Năng lực chung
 * 4. Yêu cầu cần đạt về 7 Năng lực đặc thù theo môn học
 * 5. Định hướng phương pháp và thời lượng dạy học chuẩn (35 phút/tiết, dạy học 2 buổi/ngày)
 */

export interface SubjectAllocation {
  subject: string;
  isCompulsory: boolean;
  periodsPerYear: number;
  periodsPerWeek: number;
  description?: string;
  notes?: string;
}

export interface GradeCurriculumPlan {
  grade: number;
  stage: 'Giai đoạn giáo dục cơ bản (Cấp Tiểu học)';
  lessonsPerDayMax: number;
  minutesPerLesson: number;
  weeksPerYear: number;
  totalCompulsoryPeriodsPerYear: number;
  averageCompulsoryPeriodsPerWeek: number;
  subjects: SubjectAllocation[];
  pedagogicalFocus: string;
}

export interface QualityStandard {
  quality: 'Yêu nước' | 'Nhân ái' | 'Chăm chỉ' | 'Trung thực' | 'Trách nhiệm';
  aspects: Array<{
    title: string;
    primarySchoolCriteria: string[];
  }>;
}

export interface GeneralCompetencyStandard {
  competency: 'Năng lực tự chủ và tự học' | 'Năng lực giao tiếp và hợp tác' | 'Năng lực giải quyết vấn đề và sáng tạo';
  components: Array<{
    name: string;
    primarySchoolCriteria: string[];
  }>;
}

export interface SpecificCompetencyStandard {
  competency: string;
  coreSubjects: string[];
  components: string[];
  primarySchoolDescription: string;
}

// ============================================================================
// 1. KẾ HOẠCH GIÁO DỤC CẤP TIỂU HỌC TỪNG KHỐI LỚP (Trang 8 - 9 Thông tư)
// ============================================================================

export const GDPT_2018_PRIMARY_PLANS: Record<number, GradeCurriculumPlan> = {
  // LỚP 1
  1: {
    grade: 1,
    stage: 'Giai đoạn giáo dục cơ bản (Cấp Tiểu học)',
    lessonsPerDayMax: 7,
    minutesPerLesson: 35,
    weeksPerYear: 35,
    totalCompulsoryPeriodsPerYear: 875,
    averageCompulsoryPeriodsPerWeek: 25,
    pedagogicalFocus: 'Đặt nền móng: Nhận diện chữ cái, âm vần, làm quen con số trong phạm vi 100, thích ứng nề nếp học tập tiểu học.',
    subjects: [
      { subject: 'Tiếng Việt', isCompulsory: true, periodsPerYear: 420, periodsPerWeek: 12, notes: 'Trọng tâm học vần (Tập 1) và đọc viết văn bản (Tập 2)' },
      { subject: 'Toán', isCompulsory: true, periodsPerYear: 105, periodsPerWeek: 3, notes: 'Các số đến 100, phép cộng trừ không nhớ, hình học và đo lường đơn giản' },
      { subject: 'Đạo đức', isCompulsory: true, periodsPerYear: 35, periodsPerWeek: 1, notes: 'Hình thành chuẩn mực hành vi, nề nếp học tập và sinh hoạt' },
      { subject: 'Tự nhiên và Xã hội', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Gia đình, trường học, cộng đồng địa phương, thực vật động vật, con người' },
      { subject: 'Giáo dục thể chất', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Đội hình đội ngũ, bài tập thể dục, trò chơi vận động' },
      { subject: 'Nghệ thuật (Âm nhạc, Mĩ thuật)', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: '35 tiết Âm nhạc + 35 tiết Mĩ thuật' },
      { subject: 'Hoạt động trải nghiệm', isCompulsory: true, periodsPerYear: 105, periodsPerWeek: 3, notes: 'Sinh hoạt dưới cờ, Sinh hoạt lớp, Hoạt động theo chủ đề' },
      { subject: 'Ngoại ngữ 1 (Tự chọn)', isCompulsory: false, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Làm quen tiếng Anh/ngoại ngữ' },
      { subject: 'Tiếng dân tộc thiểu số (Tự chọn)', isCompulsory: false, periodsPerYear: 70, periodsPerWeek: 2 },
    ],
  },

  // LỚP 2
  2: {
    grade: 2,
    stage: 'Giai đoạn giáo dục cơ bản (Cấp Tiểu học)',
    lessonsPerDayMax: 7,
    minutesPerLesson: 35,
    weeksPerYear: 35,
    totalCompulsoryPeriodsPerYear: 875,
    averageCompulsoryPeriodsPerWeek: 25,
    pedagogicalFocus: 'Mở rộng đọc hiểu văn bản, rèn chữ viết hoa, nghe viết chính tả, phép cộng trừ có nhớ trong phạm vi 1000, bảng nhân chia 2 và 5.',
    subjects: [
      { subject: 'Tiếng Việt', isCompulsory: true, periodsPerYear: 350, periodsPerWeek: 10, notes: 'Bài Đọc (2 tiết), Viết (chính tả, đoạn văn), Luyện từ và câu, Nói và nghe, Đọc mở rộng' },
      { subject: 'Toán', isCompulsory: true, periodsPerYear: 175, periodsPerWeek: 5, notes: 'Tăng lên 5 tiết/tuần. Phép cộng trừ có nhớ, bảng nhân chia 2 & 5, hình phẳng khối, đo lường dm, m, km, kg, l' },
      { subject: 'Đạo đức', isCompulsory: true, periodsPerYear: 35, periodsPerWeek: 1, notes: 'Quý trọng thời gian, nhận lỗi và sửa lỗi, bảo vệ của công' },
      { subject: 'Tự nhiên và Xã hội', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Nghề nghiệp địa phương, an toàn giao thông, các mùa trong năm' },
      { subject: 'Giáo dục thể chất', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Rèn luyện tư thế cơ bản, kĩ năng vận động' },
      { subject: 'Nghệ thuật (Âm nhạc, Mĩ thuật)', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: '35 tiết Âm nhạc + 35 tiết Mĩ thuật' },
      { subject: 'Hoạt động trải nghiệm', isCompulsory: true, periodsPerYear: 105, periodsPerWeek: 3, notes: 'Khám phá bản thân, chăm sóc gia đình, gắn kết bạn bè' },
      { subject: 'Ngoại ngữ 1 (Tự chọn)', isCompulsory: false, periodsPerYear: 70, periodsPerWeek: 2 },
      { subject: 'Tiếng dân tộc thiểu số (Tự chọn)', isCompulsory: false, periodsPerYear: 70, periodsPerWeek: 2 },
    ],
  },

  // LỚP 3
  3: {
    grade: 3,
    stage: 'Giai đoạn giáo dục cơ bản (Cấp Tiểu học)',
    lessonsPerDayMax: 7,
    minutesPerLesson: 35,
    weeksPerYear: 35,
    totalCompulsoryPeriodsPerYear: 980,
    averageCompulsoryPeriodsPerWeek: 28,
    pedagogicalFocus: 'Bắt đầu học bắt buộc Ngoại ngữ 1 (4 tiết) và Tin học & Công nghệ (2 tiết). Tiếng Việt tinh gọn còn 7 tiết/tuần.',
    subjects: [
      { subject: 'Tiếng Việt', isCompulsory: true, periodsPerYear: 245, periodsPerWeek: 7, notes: 'Đọc hiểu, viết văn bản ngắn, mở rộng vốn từ, cảm thụ văn học' },
      { subject: 'Toán', isCompulsory: true, periodsPerYear: 175, periodsPerWeek: 5, notes: 'Các số đến 100.000, bảng nhân chia 3, 4, 6, 7, 8, 9, diện tích chu vi hình chữ nhật' },
      { subject: 'Ngoại ngữ 1', isCompulsory: true, periodsPerYear: 140, periodsPerWeek: 4, notes: 'Môn bắt buộc từ lớp 3, phát triển 4 kĩ năng Nghe, Nói, Đọc, Viết' },
      { subject: 'Đạo đức', isCompulsory: true, periodsPerYear: 35, periodsPerWeek: 1 },
      { subject: 'Tự nhiên và Xã hội', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Năm cuối cùng của môn TN&XH trước khi phân nhánh ở Lớp 4' },
      { subject: 'Tin học và Công nghệ', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Môn bắt buộc mới: 35 tiết Tin học + 35 tiết Công nghệ' },
      { subject: 'Giáo dục thể chất', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2 },
      { subject: 'Nghệ thuật (Âm nhạc, Mĩ thuật)', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2 },
      { subject: 'Hoạt động trải nghiệm', isCompulsory: true, periodsPerYear: 105, periodsPerWeek: 3 },
      { subject: 'Tiếng dân tộc thiểu số (Tự chọn)', isCompulsory: false, periodsPerYear: 70, periodsPerWeek: 2 },
    ],
  },

  // LỚP 4
  4: {
    grade: 4,
    stage: 'Giai đoạn giáo dục cơ bản (Cấp Tiểu học)',
    lessonsPerDayMax: 7,
    minutesPerLesson: 35,
    weeksPerYear: 35,
    totalCompulsoryPeriodsPerYear: 1050,
    averageCompulsoryPeriodsPerWeek: 30,
    pedagogicalFocus: 'Tách môn TN&XH thành 2 môn chuyên sâu: Khoa học (2 tiết) và Lịch sử & Địa lí (2 tiết). Phân số, góc, hình thoi, bình hành.',
    subjects: [
      { subject: 'Tiếng Việt', isCompulsory: true, periodsPerYear: 245, periodsPerWeek: 7, notes: 'Luyện viết bài văn miêu tả, đọc hiểu chuyên sâu, mở rộng vốn từ' },
      { subject: 'Toán', isCompulsory: true, periodsPerYear: 175, periodsPerWeek: 5, notes: 'Phân số và các phép tính, trung bình cộng, dấu hiệu chia hết, góc nhọn tù bẹt' },
      { subject: 'Ngoại ngữ 1', isCompulsory: true, periodsPerYear: 140, periodsPerWeek: 4 },
      { subject: 'Lịch sử và Địa lí', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Môn mới độc lập: Địa lí các vùng miền Việt Nam, lịch sử dựng nước giữ nước' },
      { subject: 'Khoa học', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Môn mới độc lập: Chất, năng lượng, thực vật động vật, nấm và vi khuẩn' },
      { subject: 'Tin học và Công nghệ', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: '35 tiết Tin học + 35 tiết Công nghệ' },
      { subject: 'Đạo đức', isCompulsory: true, periodsPerYear: 35, periodsPerWeek: 1 },
      { subject: 'Giáo dục thể chất', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2 },
      { subject: 'Nghệ thuật (Âm nhạc, Mĩ thuật)', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2 },
      { subject: 'Hoạt động trải nghiệm', isCompulsory: true, periodsPerYear: 105, periodsPerWeek: 3 },
      { subject: 'Tiếng dân tộc thiểu số (Tự chọn)', isCompulsory: false, periodsPerYear: 70, periodsPerWeek: 2 },
    ],
  },

  // LỚP 5
  5: {
    grade: 5,
    stage: 'Giai đoạn giáo dục cơ bản (Cấp Tiểu học)',
    lessonsPerDayMax: 7,
    minutesPerLesson: 35,
    weeksPerYear: 35,
    totalCompulsoryPeriodsPerYear: 1050,
    averageCompulsoryPeriodsPerWeek: 30,
    pedagogicalFocus: 'Hoàn thiện chuẩn đầu ra cấp Tiểu học: Số thập phân, hình thang, hình tròn, hình hộp chữ nhật; chuẩn bị hành trang lên THCS.',
    subjects: [
      { subject: 'Tiếng Việt', isCompulsory: true, periodsPerYear: 245, periodsPerWeek: 7, notes: 'Tập làm văn miêu tả người, tả cảnh, viết báo cáo, đọc hiểu đa thể loại' },
      { subject: 'Toán', isCompulsory: true, periodsPerYear: 175, periodsPerWeek: 5, notes: 'Số thập phân, tỉ số phần trăm, vận tốc - quãng đường - thời gian, thể tích' },
      { subject: 'Ngoại ngữ 1', isCompulsory: true, periodsPerYear: 140, periodsPerWeek: 4 },
      { subject: 'Lịch sử và Địa lí', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Địa lí thế giới đại cương, lịch sử Việt Nam cận hiện đại' },
      { subject: 'Khoa học', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Sự biến đổi chất, sinh sản phát triển, con người và sức khỏe' },
      { subject: 'Tin học và Công nghệ', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2, notes: 'Soạn thảo văn bản nâng cao, bảng tính, thiết kế mô hình' },
      { subject: 'Đạo đức', isCompulsory: true, periodsPerYear: 35, periodsPerWeek: 1 },
      { subject: 'Giáo dục thể chất', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2 },
      { subject: 'Nghệ thuật (Âm nhạc, Mĩ thuật)', isCompulsory: true, periodsPerYear: 70, periodsPerWeek: 2 },
      { subject: 'Hoạt động trải nghiệm', isCompulsory: true, periodsPerYear: 105, periodsPerWeek: 3, notes: 'Tự đánh giá năng lực, kỹ năng làm việc nhóm, chuẩn bị chuyển cấp' },
      { subject: 'Tiếng dân tộc thiểu số (Tự chọn)', isCompulsory: false, periodsPerYear: 70, periodsPerWeek: 2 },
    ],
  },
};

// ============================================================================
// 2. YÊU CẦU CẦN ĐẠT VỀ 5 PHẨM CHẤT CHỦ YẾU CẤP TIỂU HỌC (Trang 38 - 43)
// ============================================================================

export const GDPT_2018_PRIMARY_QUALITIES: QualityStandard[] = [
  {
    quality: 'Yêu nước',
    aspects: [
      {
        title: 'Yêu thiên nhiên, quê hương, đất nước',
        primarySchoolCriteria: [
          'Yêu thiên nhiên và có những việc làm thiết thực bảo vệ thiên nhiên (trồng cây, bảo vệ chim thú, không bẻ cành hái hoa).',
          'Yêu quê hương, yêu Tổ quốc, tôn trọng các biểu trưng của đất nước (Quốc kì, Quốc ca, Quốc huy, bản đồ Tổ quốc).',
          'Kính trọng, biết ơn người lao động, người có công với quê hương, đất nước; tham gia các hoạt động đền ơn đáp nghĩa phù hợp lứa tuổi.',
        ],
      },
    ],
  },
  {
    quality: 'Nhân ái',
    aspects: [
      {
        title: 'Yêu quý mọi người',
        primarySchoolCriteria: [
          'Yêu thương, quan tâm, chăm sóc người thân trong gia đình.',
          'Yêu quý bạn bè, thầy cô; quan tâm, động viên, khích lệ bạn bè.',
          'Tôn trọng người lớn tuổi; giúp đỡ người già, người ốm yếu, người khuyết tật; nhường nhịn và giúp đỡ em nhỏ.',
          'Biết chia sẻ với những bạn có hoàn cảnh khó khăn, các bạn ở vùng sâu vùng xa, người khuyết tật và đồng bào bị ảnh hưởng của thiên tai.',
        ],
      },
      {
        title: 'Tôn trọng sự khác biệt giữa mọi người',
        primarySchoolCriteria: [
          'Tôn trọng sự khác biệt của bạn bè trong lớp về cách ăn mặc, tính nết và hoàn cảnh gia đình.',
          'Không phân biệt đối xử, chia rẽ các bạn.',
          'Sẵn sàng tha thứ cho những hành vi có lỗi của bạn khi bạn biết nhận lỗi.',
        ],
      },
    ],
  },
  {
    quality: 'Chăm chỉ',
    aspects: [
      {
        title: 'Ham học',
        primarySchoolCriteria: [
          'Đi học đầy đủ, đúng giờ.',
          'Thường xuyên hoàn thành nhiệm vụ học tập trên lớp và ở nhà.',
          'Ham học hỏi, thích đọc sách để mở rộng hiểu biết.',
          'Có ý thức vận dụng kiến thức, kĩ năng học được ở nhà trường vào đời sống hằng ngày.',
        ],
      },
      {
        title: 'Chăm làm',
        primarySchoolCriteria: [
          'Thường xuyên tham gia các công việc của gia đình vừa sức với bản thân.',
          'Thường xuyên tham gia các công việc của trường lớp, cộng đồng vừa sức với bản thân (trực nhật, giữ vệ sinh trường lớp).',
        ],
      },
    ],
  },
  {
    quality: 'Trung thực',
    aspects: [
      {
        title: 'Thật thà, ngay thẳng',
        primarySchoolCriteria: [
          'Thật thà, ngay thẳng trong học tập, lao động và sinh hoạt hằng ngày; mạnh dạn nói lên ý kiến của mình.',
          'Luôn giữ lời hứa; mạnh dạn nhận lỗi, sửa lỗi và bảo vệ cái đúng, cái tốt.',
          'Không tự tiện lấy đồ vật, tiền bạc của người thân, bạn bè, thầy cô và những người khác.',
          'Không đồng tình với các hành vi thiếu trung thực trong học tập (nhìn bài, chép bài) và trong cuộc sống.',
        ],
      },
    ],
  },
  {
    quality: 'Trách nhiệm',
    aspects: [
      {
        title: 'Có trách nhiệm với bản thân và gia đình',
        primarySchoolCriteria: [
          'Có ý thức giữ gìn vệ sinh, rèn luyện thân thể, chăm sóc sức khoẻ bản thân.',
          'Có ý thức sinh hoạt nền nếp, đúng giờ.',
          'Có ý thức bảo quản, giữ gìn đồ dùng cá nhân và gia đình; không bỏ thừa đồ ăn thức uống; có ý thức tiết kiệm tiền bạc, điện nước trong gia đình.',
        ],
      },
      {
        title: 'Có trách nhiệm với nhà trường, xã hội và môi trường sống',
        primarySchoolCriteria: [
          'Tự giác thực hiện nghiêm túc nội quy của nhà trường và các quy định của tập thể; giữ vệ sinh chung; bảo vệ của công.',
          'Không gây mất trật tự, cãi nhau, đánh nhau; nhắc nhở bạn bè chấp hành nội quy trường lớp.',
          'Có trách nhiệm với công việc được giao ở trường, ở lớp; tích cực tham gia các hoạt động tập thể phù hợp lứa tuổi.',
          'Có ý thức chăm sóc, bảo vệ cây xanh và các con vật có ích; giữ vệ sinh môi trường, không xả rác bừa bãi; không đồng tình với hành vi xâm hại thiên nhiên.',
        ],
      },
    ],
  },
];

// ============================================================================
// 3. YÊU CẦU CẦN ĐẠT VỀ 3 NĂNG LỰC CHUNG CẤP TIỂU HỌC (Trang 43 - 49)
// ============================================================================

export const GDPT_2018_PRIMARY_GENERAL_COMPETENCIES: GeneralCompetencyStandard[] = [
  {
    competency: 'Năng lực tự chủ và tự học',
    components: [
      {
        name: 'Tự lực & Tự khẳng định',
        primarySchoolCriteria: [
          'Tự làm được những việc của mình ở nhà và ở trường theo sự phân công, hướng dẫn của thầy cô, cha mẹ.',
          'Có ý thức về quyền và mong muốn của bản thân; bước đầu biết cách trình bày và thực hiện một số quyền lợi và nhu cầu chính đáng.',
        ],
      },
      {
        name: 'Tự điều chỉnh hành vi & Thích ứng',
        primarySchoolCriteria: [
          'Nhận biết và bày tỏ được tình cảm, cảm xúc của bản thân; biết chia sẻ tình cảm, cảm xúc với người khác.',
          'Hoà nhã với mọi người; không nói hoặc làm những điều xúc phạm người khác.',
          'Thực hiện đúng kế hoạch học tập, lao động; không mải chơi, làm ảnh hưởng đến việc học.',
          'Tìm được những cách giải quyết khác nhau cho cùng một vấn đề đơn giản; thực hiện nhiệm vụ với yêu cầu khác nhau.',
        ],
      },
      {
        name: 'Tự học, tự hoàn thiện',
        primarySchoolCriteria: [
          'Có ý thức tổng kết và trình bày được những điều đã học.',
          'Nhận ra và sửa chữa sai sót trong bài tập, bài kiểm tra qua lời nhận xét của thầy cô.',
          'Có ý thức học hỏi thầy cô, bạn bè và người khác để củng cố và mở rộng hiểu biết.',
        ],
      },
    ],
  },
  {
    competency: 'Năng lực giao tiếp và hợp tác',
    components: [
      {
        name: 'Giao tiếp tích cực',
        primarySchoolCriteria: [
          'Nhận ra được ý nghĩa của giao tiếp trong việc đáp ứng nhu cầu học tập và sinh hoạt của bản thân.',
          'Tiếp nhận được những văn bản về đời sống, tự nhiên, xã hội có sử dụng ngôn ngữ kết hợp với hình ảnh.',
          'Bước đầu biết sử dụng ngôn ngữ kết hợp với hình ảnh, cử chỉ để trình bày thông tin và ý tưởng.',
          'Tập trung chú ý khi giao tiếp; nhận ra được thái độ của đối tượng giao tiếp.',
        ],
      },
      {
        name: 'Hợp tác nhóm hiệu quả',
        primarySchoolCriteria: [
          'Có thói quen trao đổi, giúp đỡ nhau trong học tập; biết cùng nhau hoàn thành nhiệm vụ theo hướng dẫn của thầy cô.',
          'Hiểu được nhiệm vụ của nhóm và trách nhiệm, hoạt động của bản thân trong nhóm sau khi được phân công.',
          'Biết cố gắng hoàn thành phần việc mình được phân công và chia sẻ, giúp đỡ bạn cùng hoàn thành việc chung.',
          'Báo cáo được kết quả thực hiện nhiệm vụ của cả nhóm; tự nhận xét được ưu điểm, thiếu sót của bản thân theo hướng dẫn.',
        ],
      },
      {
        name: 'Thiết lập quan hệ & Hòa giải bất đồng',
        primarySchoolCriteria: [
          'Biết cách kết bạn và giữ gìn tình bạn trong sáng, đoàn kết.',
          'Nhận ra được những bất đồng, xích mích giữa bản thân với bạn hoặc giữa các bạn với nhau; biết nhường nhịn hoặc thuyết phục bạn.',
        ],
      },
    ],
  },
  {
    competency: 'Năng lực giải quyết vấn đề và sáng tạo',
    components: [
      {
        name: 'Phát hiện vấn đề & Nhận ra ý tưởng',
        primarySchoolCriteria: [
          'Biết xác định và làm rõ thông tin, ý tưởng mới đối với bản thân từ các nguồn tài liệu cho sẵn theo hướng dẫn.',
          'Biết thu nhận thông tin từ tình huống, nhận ra những vấn đề đơn giản và đặt được câu hỏi thắc mắc.',
        ],
      },
      {
        name: 'Đề xuất giải pháp & Thực hiện',
        primarySchoolCriteria: [
          'Dựa trên hiểu biết đã có, biết hình thành ý tưởng mới đối với bản thân và dự đoán được kết quả khi thực hiện.',
          'Nêu được cách thức giải quyết vấn đề đơn giản theo hướng dẫn của giáo viên.',
          'Xác định được nội dung chính và cách thức hoạt động để đạt mục tiêu đặt ra.',
        ],
      },
      {
        name: 'Tư duy độc lập',
        primarySchoolCriteria: [
          'Nêu được thắc mắc về sự vật, hiện tượng xung quanh; không e ngại nêu ý kiến cá nhân trước các thông tin khác nhau.',
          'Sẵn sàng thay đổi suy nghĩ, cách làm khi nhận ra sai sót.',
        ],
      },
    ],
  },
];

// ============================================================================
// 4. YÊU CẦU CẦN ĐẠT VỀ 7 NĂNG LỰC ĐẶC THÙ CẤP TIỂU HỌC (Trang 50 - 52)
// ============================================================================

export const GDPT_2018_PRIMARY_SPECIFIC_COMPETENCIES: Record<string, SpecificCompetencyStandard> = {
  'Tiếng Việt': {
    competency: 'Năng lực ngôn ngữ (tiếng Việt)',
    coreSubjects: ['Tiếng Việt'],
    components: ['Đọc', 'Viết', 'Nói', 'Nghe'],
    primarySchoolDescription:
      'Đọc đúng, rõ ràng, trôi chảy; hiểu nội dung văn bản, nắm được ý chính và bài học đạo đức; viết đúng chính tả, viết chữ hoa, tạo lập đoạn văn/bài văn ngắn mạch lạc; nói rõ ràng, tự tin, biết lắng nghe và phản hồi tích cực.',
  },
  'Toán': {
    competency: 'Năng lực toán học (tính toán)',
    coreSubjects: ['Toán'],
    components: ['Nhận thức kiến thức toán học', 'Tư duy và lập luận toán học', 'Vận dụng kiến thức, kĩ năng đã học'],
    primarySchoolDescription:
      'Nắm vững số và phép tính, nhận biết các hình hình học và đơn vị đo lường thông dụng; thực hiện thao tác so sánh, phân tích, suy luận toán học đơn giản; giải quyết vấn đề thực tế gắn với đời sống hằng ngày.',
  },
  'Tự nhiên và Xã hội': {
    competency: 'Năng lực khoa học',
    coreSubjects: ['Tự nhiên và Xã hội', 'Khoa học', 'Lịch sử và Địa lí'],
    components: ['Nhận thức khoa học', 'Tìm hiểu tự nhiên và xã hội', 'Vận dụng kiến thức, kĩ năng đã học'],
    primarySchoolDescription:
      'Quan sát, mô tả các sự vật hiện tượng đơn giản xung quanh; đặt câu hỏi tìm hiểu về con người, thiên nhiên, nghề nghiệp, di tích lịch sử; biết giữ vệ sinh thân thể, bảo vệ sức khỏe và môi trường sống.',
  },
  'Khoa học': {
    competency: 'Năng lực khoa học tự nhiên',
    coreSubjects: ['Khoa học'],
    components: ['Nhận thức khoa học', 'Tìm hiểu tự nhiên qua quan sát thực nghiệm', 'Vận dụng kiến thức vào đời sống'],
    primarySchoolDescription:
      'Hiểu bản chất các hiện tượng tự nhiên (nước, không khí, nhiệt, ánh sáng, sinh vật); thực hiện các thí nghiệm khoa học đơn giản, an toàn; có ý thức giữ gìn môi trường và ứng dụng STEM.',
  },
  'Lịch sử và Địa lí': {
    competency: 'Năng lực khoa học xã hội (Lịch sử & Địa lí)',
    coreSubjects: ['Lịch sử và Địa lí'],
    components: ['Nhận thức lịch sử và địa lí', 'Tìm hiểu qua tư liệu tranh ảnh bản đồ', 'Vận dụng vào thực tiễn'],
    primarySchoolDescription:
      'Nhận biết các vùng miền địa lí Việt Nam, khí hậu, sông ngòi; hiểu các mốc lịch sử dựng nước và giữ nước oanh liệt của dân tộc; tự hào về truyền thống quê hương, đất nước.',
  },
  'Tin học': {
    competency: 'Năng lực tin học',
    coreSubjects: ['Tin học và Công nghệ', 'Tin học'],
    components: ['Sử dụng thiết bị số an toàn', 'Ứng xử trong môi trường số', 'Giải quyết vấn đề với CNTT', 'Tự học trong môi trường số'],
    primarySchoolDescription:
      'Làm quen thao tác chuột, bàn phím, sử dụng phần mềm học tập đơn giản; tuân thủ nguyên tắc giữ gìn sức khoẻ khi dùng máy tính; bước đầu hình thành tư duy thuật toán và logic.',
  },
  'Công nghệ': {
    competency: 'Năng lực công nghệ',
    coreSubjects: ['Tin học và Công nghệ', 'Công nghệ'],
    components: ['Nhận thức công nghệ', 'Giao tiếp và sử dụng công nghệ', 'Thiết kế kĩ thuật đơn giản'],
    primarySchoolDescription:
      'Nhận biết sản phẩm công nghệ gia đình, an toàn sử dụng đồ điện; trải nghiệm cắt dán, làm đồ chơi, lắp ráp mô hình kĩ thuật đơn giản.',
  },
  'Đạo đức': {
    competency: 'Năng lực đạo đức & văn hóa công dân',
    coreSubjects: ['Đạo đức'],
    components: ['Nhận thức chuẩn mực đạo đức', 'Đánh giá hành vi', 'Hành vi và thói quen tích cực'],
    primarySchoolDescription:
      'Hình thành nề nếp sinh hoạt, tôn trọng thầy cô, nhường nhịn bạn bè; biết nhận lỗi sửa lỗi; chấp hành quy định giao thông và nội quy trường lớp.',
  },
  'Hoạt động trải nghiệm': {
    competency: 'Năng lực thích ứng và phát triển bản thân',
    coreSubjects: ['Hoạt động trải nghiệm'],
    components: ['Khám phá bản thân', 'Chăm sóc gia đình', 'Xây dựng trường lớp', 'Tìm hiểu nghề nghiệp gần gũi'],
    primarySchoolDescription:
      'Tham gia tích cực Sinh hoạt dưới cờ, Sinh hoạt lớp; rèn luyện thói quen tự phục vụ, biểu đạt cảm xúc, chia sẻ và hợp tác với mọi người.',
  },
};

// ============================================================================
// 5. HELPER FUNCTIONS HỖ TRỢ HỆ THỐNG SOẠN GIÁO ÁN AI
// ============================================================================

/**
 * Lấy khung kế hoạch giáo dục chi tiết theo khối lớp (1 đến 5)
 */
export function getGdpt2018CurriculumByGrade(grade: number): GradeCurriculumPlan {
  const g = Math.min(Math.max(Number(grade) || 1, 1), 5);
  return GDPT_2018_PRIMARY_PLANS[g];
}

/**
 * Lấy danh sách môn học bắt buộc và tự chọn của một khối lớp
 */
export function getGdpt2018Subjects(grade: number): string[] {
  const plan = getGdpt2018CurriculumByGrade(grade);
  return plan.subjects.map((s) => s.subject);
}

/**
 * Lấy năng lực đặc thù chuẩn cho môn học và khối lớp
 */
export function getGdpt2018CompetenciesForSubject(subject: string, grade: number): SpecificCompetencyStandard {
  const cleanSubject = (subject || '').trim();
  for (const [key, spec] of Object.entries(GDPT_2018_PRIMARY_SPECIFIC_COMPETENCIES)) {
    if (cleanSubject.toLowerCase().includes(key.toLowerCase()) || spec.coreSubjects.some(cs => cleanSubject.toLowerCase().includes(cs.toLowerCase()))) {
      return spec;
    }
  }
  // Fallback chung
  return GDPT_2018_PRIMARY_SPECIFIC_COMPETENCIES['Tiếng Việt'];
}

/**
 * Tạo khối hướng dẫn sư phạm chuẩn CT GDPT 2018 để tiêm vào System Prompt của Gemini khi soạn bài
 */
export function getGdpt2018PromptInjection(grade: number, subject: string, topic?: string): string {
  const plan = getGdpt2018CurriculumByGrade(grade);
  const matchedSubject = plan.subjects.find((s) => s.subject.toLowerCase() === subject.toLowerCase()) || plan.subjects[0];
  const specComp = getGdpt2018CompetenciesForSubject(subject, grade);

  return `
[CHUẨN MỰC CHƯƠNG TRÌNH GIÁO DỤC PHỔ THÔNG 2018 TỔNG THỂ - CẤP TIỂU HỌC]:
1. THÔNG SỐ KHỐI LỚP ${plan.grade}:
- Thời lượng tiết học: ${plan.minutesPerLesson} phút/tiết. Dạy học 2 buổi/ngày, tối đa ${plan.lessonsPerDayMax} tiết/ngày.
- Môn học: ${matchedSubject.subject} (Tổng thời lượng: ${matchedSubject.periodsPerYear} tiết/năm, tương đương ${matchedSubject.periodsPerWeek} tiết/tuần).
- Định hướng trọng tâm: ${plan.pedagogicalFocus}

2. YÊU CẦU CẦN ĐẠT VỀ NĂNG LỰC ĐẶC THÙ (MÔN ${matchedSubject.subject.toUpperCase()} LỚP ${plan.grade}):
- Năng lực chủ đạo: ${specComp.competency}.
- Các thành tố cốt lõi: ${specComp.components.join('; ')}.
- Tiêu chí chuẩn cấp Tiểu học: ${specComp.primarySchoolDescription}

3. YÊU CẦU CẦN ĐẠT VỀ NĂNG LỰC CHUNG (BẮT BUỘC SỬ DỤNG CHUẨN CẤP TIỂU HỌC TỪ THÔNG TƯ):
- Năng lực tự chủ và tự học: Tự lực làm việc của mình theo sự phân công, hướng dẫn; tự nhận ra và sửa chữa sai sót; có ý thức tổng kết những điều đã học.
- Năng lực giao tiếp và hợp tác: Biết lắng nghe, nói rõ ý, trao đổi giúp đỡ nhau trong nhóm bàn, hoàn thành nhiệm vụ chung; biết nhường nhịn và thuyết phục bạn.
- Năng lực giải quyết vấn đề và sáng tạo: Nêu được thắc mắc, tự tin trình bày ý kiến; tìm cách giải quyết vấn đề đơn giản theo hướng dẫn.

4. YÊU CẦU CẦN ĐẠT VỀ PHẨM CHẤT (5 PHẨM CHẤT CHỦ YẾU CẤP TIỂU HỌC):
- Yêu nước: Yêu thiên nhiên, yêu quê hương đất nước, tôn trọng Quốc kì, Quốc ca.
- Nhân ái: Yêu thương người thân, kính trọng thầy cô, đoàn kết giúp đỡ bạn bè, tôn trọng sự khác biệt.
- Chăm chỉ: Đi học đúng giờ, hoàn thành nhiệm vụ học tập, ham đọc sách, tích cực làm việc trường lớp.
- Trung thực: Thật thà ngay thẳng, dũng cảm nhận lỗi, bảo vệ cái đúng, không lấy đồ người khác.
- Trách nhiệm: Giữ gìn vệ sinh thân thể, bảo quản đồ dùng học tập và của công, tiết kiệm điện nước.

5. TIẾN TRÌNH DẠY HỌC (ĐỊNH HƯỚNG PHƯƠNG PHÁP TRANG 32 - 33):
- Phải lấy học sinh làm trung tâm, tổ chức học sinh thông qua 4 hoạt động:
  + Hoạt động 1: Mở đầu / Khởi động (tạo hứng thú, kết nối kiến thức đã học)
  + Hoạt động 2: Hình thành kiến thức mới / Khám phá
  + Hoạt động 3: Luyện tập, thực hành
  + Hoạt động 4: Vận dụng / Củng cố
- Mỗi hoạt động PHẢI ngắt dòng riêng biệt, có đối thoại cụ thể (- GV: ... và + HS: ...), tuyệt đối không để mục "- Dự kiến sản phẩm:".
- Cuối buổi học luôn có mục "Điều chỉnh sau bài dạy (nếu có):" kèm 2 hàng dấu chấm dài hết dòng.
`.trim();
}
