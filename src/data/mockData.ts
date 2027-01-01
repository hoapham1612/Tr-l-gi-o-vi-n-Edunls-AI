import {
  LessonPlan,
  DigitalCompetencyDomain,
  ProficiencyLevelInfo,
  ExamPaper,
  SlideItem,
  ResourceItem,
} from '../types';

export const SAMPLE_LESSON_PLANS: Record<string, LessonPlan> = {
  'toan-1-phep-cong': {
    id: 'toan-1-phep-cong',
    title: 'Phép cộng trong phạm vi 10 (Tiết 1)',
    subject: 'Toán',
    grade: 1,
    textbook: 'Kết nối tri thức với cuộc sống',
    duration: '35 phút',
    objectives: {
      specializedCompetence: [
        'Nhận biết được ý nghĩa của phép cộng là "gộp lại".',
        'Thực hiện được phép cộng trong phạm vi 10 bằng cách đếm thêm hoặc thao tác que tính, khối lập phương.',
        'Vận dụng giải quyết các bài toán tình huống thực tế đơn giản.',
      ],
      generalCompetence: [
        'Năng lực tự chủ, tự học: Tự giác chuẩn bị que tính, đồ dùng học tập.',
        'Năng lực giao tiếp, hợp tác: Thảo luận cặp đôi, chia sẻ cách đếm với bạn bè.',
      ],
      qualities: [
        'Chăm chỉ: Tích cực tham gia các trò chơi toán học.',
        'Trách nhiệm: Giữ gìn đồ dùng học tập cẩn thận.',
      ],
    },
    teachingEquipment: {
      teacher: [
        'Màn hình tivi / máy chiếu trình chiếu hình ảnh gộp đồ vật sinh động.',
        'Bộ đồ dùng dạy Toán lớp 1: các thẻ số 1 đến 10, dấu +, dấu =.',
        'Video bài hát vui nhộn khởi động: "Năm ngón tay ngoan".',
      ],
      students: [
        'Bộ que tính hoặc khối lập phương học tập.',
        'Bảng con, phấn, khăn lau.',
        'Sách giáo khoa Toán 1.',
      ],
    },
    activities: {
      warmup: {
        name: 'Khởi động: Vũ điệu các con số',
        goal: 'Tạo tâm thế hào hứng, củng cố đếm nhanh các số từ 1 đến 10.',
        procedure:
          '1. Giáo viên cho cả lớp hát và vận động theo bài hát số đếm.\n2. Trò chơi "Tìm bạn thân": GV hô "Gộp 2 với 3", học sinh làm việc theo nhóm 2 bạn giơ số ngón tay tương ứng.\n3. GV dẫn dắt: "Hôm nay chúng ta cùng khám phá phép tính kỳ diệu giúp gộp các nhóm đồ vật lại với nhau - Phép cộng trong phạm vi 10".',
        expectedOutput: '100% học sinh hào hứng, sẵn sàng vào bài học mới.',
      },
      exploration: {
        name: 'Hình thành kiến thức: Ý nghĩa của phép cộng',
        goal: 'Học sinh hiểu bản chất phép cộng thông qua thao tác đồ vật thực tế.',
        procedure:
          '1. Thao tác trực quan: GV cầm bên tay trái 3 bông hoa, tay phải 2 bông hoa. Hỏi: Cả hai tay cô có bao nhiêu bông hoa?\n2. HS đếm: 1, 2, 3, 4, 5 bông hoa. GV hướng dẫn: "Có 3 bông hoa, thêm 2 bông hoa, gộp lại được 5 bông hoa. Ta viết 3 + 2 = 5".\n3. Giới thiệu dấu cộng (+) và dấu bằng (=).\n4. HS thao tác que tính: Lấy 4 que tính đỏ, thêm 1 que tính xanh -> Đọc to phép tính: 4 + 1 = 5.',
        expectedOutput:
          'Học sinh thực hiện đúng thao tác gộp que tính và đọc đúng biểu thức 3 + 2 = 5.',
      },
      practice: {
        name: 'Luyện tập, thực hành: Bảng con & Trò chơi',
        goal: 'Học sinh viết thành thạo phép cộng và tính kết quả chính xác.',
        procedure:
          '1. Bài tập 1 (SGK): Quan sát tranh đếm chim trên cành (4 con chim thêm 2 con chim bay tới). HS viết vào bảng con: 4 + 2 = 6.\n2. Bài tập 2: Tính nhanh theo cặp đôi: Một bạn giơ ngón tay, bạn kia đọc phép tính tương ứng.\n3. GV bao quát, hỗ trợ học sinh còn chậm thao tác.',
        expectedOutput:
          'Đa số học sinh viết đúng phép tính lên bảng con, tự tin chia sẻ kết quả.',
      },
      application: {
        name: 'Vận dụng, trải nghiệm: Bác thủ thư tí hon',
        goal: 'Áp dụng phép cộng vào tình huống xếp sách truyện trong lớp.',
        procedure:
          '1. Tình huống: Kệ sách lớp học đang có 5 quyển truyện tranh, bạn Lan tặng thêm lớp 3 quyển nữa. Hỏi tủ sách có bao nhiêu quyển?\n2. Mời đại diện 2 bạn lên bảng biểu diễn đồ vật.\n3. Cả lớp đồng thanh rút ra kết luận: 5 + 3 = 8 quyển.\n4. Củng cố - dặn dò: Về nhà hãy tìm trong nhà những đồ vật có thể gộp lại và kể cho bố mẹ nghe.',
        expectedOutput:
          'Học sinh hào hứng liên hệ thực tế đời sống gia đình.',
      },
    },
    digitalIntegrationNotes:
      'Tích hợp NLS: Sử dụng bảng tương tác hoặc ứng dụng Wordwall cho học sinh chạm màn hình gộp các quả bóng số; học sinh làm quen với thao tác kéo thả ngón tay trên màn hình cảm ứng.',
    postLessonReflection:
      'Cần lưu ý nhóm học sinh chưa thành thạo đếm ngón tay, khuyến khích dùng que tính trực quan hơn.',
  },
  'tieng-viet-2-gia-dinh': {
    id: 'tieng-viet-2-gia-dinh',
    title: 'Mở rộng vốn từ: Gia đình và Tình thân',
    subject: 'Tiếng Việt',
    grade: 2,
    textbook: 'Cánh Diều',
    duration: '35 phút',
    objectives: {
      specializedCompetence: [
        'Mở rộng và làm phong phú vốn từ chỉ người thân trong gia đình (ông bà, cha mẹ, cô dì, chú bác).',
        'Đặt được câu theo mẫu "Ai là gì?", "Ai làm gì?" nói về tình cảm gia đình.',
        'Biết thể hiện lời nói yêu thương, hiếu thảo với người lớn tuổi.',
      ],
      generalCompetence: [
        'Giao tiếp hợp tác: Thảo luận nhóm 4 để tạo "Cây gia phả từ vựng".',
        'Giải quyết vấn đề và sáng tạo: Lựa chọn từ ngữ chính xác diễn đạt cảm xúc.',
      ],
      qualities: [
        'Nhân ái: Biết yêu thương, kính trọng ông bà cha mẹ.',
        'Chăm chỉ: Tự giác hoàn thành phiếu học tập cá nhân.',
      ],
    },
    teachingEquipment: {
      teacher: [
        'Tranh vẽ cây gia đình rực rỡ sắc màu.',
        'Bộ thẻ từ khóa: ông bà, cha mẹ, anh chị em, quan tâm, chăm sóc, yêu thương.',
        'Màn hình trình chiếu trò chơi "Vòng quay may mắn".',
      ],
      students: ['Ảnh gia đình tự chuẩn bị (nếu có)', 'Vở bài tập Tiếng Việt 2, bút chì, sáp màu.'],
    },
    activities: {
      warmup: {
        name: 'Khởi động: Bài hát "Ba ngọn nến lung linh"',
        goal: 'Gợi mở cảm xúc ấm áp về gia đình, kích thích hứng thú học tập.',
        procedure:
          '1. Cả lớp cùng hát bài "Ba ngọn nến lung linh" kết hợp vỗ tay nhịp nhàng.\n2. GV hỏi: Trong bài hát nhắc đến những thành viên nào? HS trả lời: Ba, Mẹ, Con.\n3. GV giới thiệu: "Hôm nay cô trò mình sẽ cùng khám phá thế giới từ ngữ ấm áp về gia đình thân yêu".',
        expectedOutput: 'Lớp học vui vẻ, ấm cúng, tập trung vào chủ đề.',
      },
      exploration: {
        name: 'Khám phá: Mở rộng từ ngữ về người thân',
        goal: 'Tìm và phân loại các từ chỉ người trong gia đình.',
        procedure:
          '1. Hoạt động nhóm 4: Phát tranh vẽ gia đình nhiều thế hệ. Các nhóm tìm và dán các thẻ từ tương ứng (ông nội, bà ngoại, cô, dì, bác...).\n2. Đại diện 1 nhóm lên trình bày, các nhóm khác nhận xét bổ sung.\n3. GV chuẩn hóa nghĩa của từ và lưu ý cách xưng hô lễ phép trong gia đình.',
        expectedOutput:
          'Mỗi nhóm tìm được ít nhất 6-8 từ ngữ chỉ người thân chính xác.',
      },
      practice: {
        name: 'Luyện tập: Đặt câu yêu thương',
        goal: 'Viết câu hoàn chỉnh thể hiện sự quan tâm tới người thân.',
        procedure:
          '1. GV hướng dẫn mẫu: "Mẹ em là cô giáo hiền từ." (Ai là gì?), "Bà thường kể chuyện cổ tích cho em nghe." (Ai làm gì?).\n2. HS viết vào phiếu bài tập 2 câu về người thân yêu nhất của mình.\n3. GV gọi 3 bạn đọc to trước lớp và sửa câu từ.',
        expectedOutput: 'Học sinh viết câu đúng ngữ pháp, đầu câu viết hoa, cuối câu có dấu chấm.',
      },
      application: {
        name: 'Vận dụng: Tấm thiệp gửi gắm yêu thương',
        goal: 'Học sinh thực hành viết một lời nhắn nhủ yêu thương.',
        procedure:
          '1. Phát thiệp hình trái tim cho mỗi học sinh.\n2. Học sinh viết 1 lời chúc hoặc lời cảm ơn ngắn gửi cha mẹ/ông bà.\n3. Dặn dò học sinh mang về tặng tận tay người thân khi tan học.',
        expectedOutput: 'Tất cả học sinh hoàn thành tấm thiệp với nét chữ nắn nót.',
      },
    },
    digitalIntegrationNotes:
      'Tích hợp NLS: Hướng dẫn học sinh cùng bố mẹ chụp ảnh gia đình và gửi lên Padlet của lớp để tạo thành triển lãm ảnh số "Gia đình hạnh phúc lớp 2A".',
  },
  'tnxh-3-co-quan-tieu-hoa': {
    id: 'tnxh-3-co-quan-tieu-hoa',
    title: 'Cơ quan tiêu hóa ở người (Tiết 1)',
    subject: 'Tự nhiên và Xã hội',
    grade: 3,
    textbook: 'Chân trời sáng tạo',
    duration: '35 phút',
    objectives: {
      specializedCompetence: [
        'Chỉ và nói được tên các bộ phận chính của cơ quan tiêu hóa trên sơ đồ hoặc mô hình.',
        'Mô tả sơ lược đường đi của thức ăn trong cơ quan tiêu hóa.',
        'Hình thành ý thức ăn chậm, nhai kĩ để bảo vệ dạ dày.',
      ],
      generalCompetence: ['Tự chủ tự học, giao tiếp hợp tác qua sơ đồ hóa kiến thức.'],
      qualities: ['Yêu quý và chăm sóc bản thân khỏe mạnh.'],
    },
    teachingEquipment: {
      teacher: ['Sơ đồ đường đi của thức ăn 3D', 'Video hoạt hình đường đi của thức ăn.'],
      students: ['SGK TNXH 3, bút màu.'],
    },
    activities: {
      warmup: {
        name: 'Khởi động: Câu đố bí ẩn',
        goal: 'Kích hoạt trí tò mò về thức ăn đi về đâu sau khi ăn.',
        procedure: 'GV đố vui về quả táo khi ăn vào bụng sẽ đi đâu.',
        expectedOutput: 'HS sôi nổi đưa ra phán đoán.',
      },
      exploration: {
        name: 'Khám phá: Các trạm dừng chân của thức ăn',
        goal: 'Xác định: Miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn.',
        procedure: 'Quan sát tranh tương tác và thảo luận nhóm.',
        expectedOutput: 'HS gọi đúng tên 6 bộ phận chính.',
      },
      practice: {
        name: 'Luyện tập: Ghép tên bộ phận cơ thể',
        goal: 'Gắn thẻ tên vào đúng vị trí cơ quan trên hình vẽ người.',
        procedure: 'Trò chơi tiếp sức theo 2 đội.',
        expectedOutput: 'Gắn đúng 100% vị trí.',
      },
      application: {
        name: 'Vận dụng: Thông điệp nhai kĩ no lâu',
        goal: 'Rèn thói quen ăn uống khoa học.',
        procedure: 'Thực hành nhai mẫu lát bánh mì.',
        expectedOutput: 'Hiểu được vai trò của nước bọt và việc nhai kĩ.',
      },
    },
    digitalIntegrationNotes:
      'Tích hợp NLS: Trình chiếu mô phỏng 3D cơ thể người trên nền tảng số; học sinh tương tác xoay góc nhìn 360 độ.',
  },
};

export const PROFICIENCY_LEVELS_TT02: ProficiencyLevelInfo[] = [
  {
    levelNumber: 1,
    title: 'Bậc 1 (Mức Cơ bản 1)',
    scope: 'Trọng tâm Tiểu học (Lớp 1, 2, 3)',
    description: 'Thực hiện được các thao tác và nhiệm vụ số cơ bản dưới sự hướng dẫn trực tiếp của thầy cô giáo hoặc phụ huynh.',
  },
  {
    levelNumber: 2,
    title: 'Bậc 2 (Mức Cơ bản 2)',
    scope: 'Trọng tâm Tiểu học (Lớp 4, 5)',
    description: 'Tự chủ thực hiện các nhiệm vụ số quen thuộc, biết tìm kiếm sự trợ giúp đúng cách khi gặp tình huống công nghệ mới.',
  },
  {
    levelNumber: 3,
    title: 'Bậc 3 (Mức Trung cấp 1)',
    scope: 'Trọng tâm THCS (Lớp 6, 7)',
    description: 'Tự chủ thực hiện các nhiệm vụ số có mục tiêu rõ ràng và giải quyết các vấn đề thông thường trong học tập số.',
  },
  {
    levelNumber: 4,
    title: 'Bậc 4 (Mức Trung cấp 2)',
    scope: 'Trọng tâm THCS (Lớp 8, 9)',
    description: 'Độc lập lựa chọn công cụ số tối ưu, tham gia làm việc nhóm trực tuyến và hỗ trợ bạn bè xử lý sự cố cơ bản.',
  },
  {
    levelNumber: 5,
    title: 'Bậc 5 (Mức Nâng cao 1)',
    scope: 'Trọng tâm THPT (Lớp 10, 11)',
    description: 'Vận dụng linh hoạt các nền tảng công nghệ, tự bảo vệ dữ liệu cá nhân phức tạp và tham gia học tập trực tuyến nâng cao.',
  },
  {
    levelNumber: 6,
    title: 'Bậc 6 (Mức Nâng cao 2)',
    scope: 'Trọng tâm THPT (Lớp 12)',
    description: 'Sáng tạo sản phẩm số đa phương tiện hoàn chỉnh, đánh giá phản biện thông tin và điều hướng không gian số an toàn.',
  },
  {
    levelNumber: 7,
    title: 'Bậc 7 (Mức Chuyên sâu 1)',
    scope: 'Đại học / Cao đẳng',
    description: 'Thiết kế hệ thống, ứng dụng công nghệ số giải quyết các bài toán nghiên cứu chuyên sâu và nghề nghiệp tương lai.',
  },
  {
    levelNumber: 8,
    title: 'Bậc 8 (Mức Chuyên sâu 2)',
    scope: 'Chuyên gia / Sau đại học',
    description: 'Nghiên cứu, phát triển công nghệ mới nổi, dẫn dắt đổi mới sáng tạo số trong giáo dục và xã hội.',
  },
];

export const DIGITAL_COMPETENCY_DOMAINS: DigitalCompetencyDomain[] = [
  {
    id: 'dom-1',
    domainNumber: 1,
    code: 'M1',
    name: 'Miền 1: Vận hành thiết bị và phần mềm',
    shortDesc: 'Sử dụng thiết bị số, chuột, bàn phím, màn hình cảm ứng, bảng tương tác, phần mềm và kết nối mạng an toàn.',
    primaryFocus: 'Hình thành phản xạ công nghệ tự nhiên, tư thế ngồi học máy tính đúng cách, thao tác an toàn theo Thông tư 02/2025/TT-BGDĐT.',
    subCompetencies: [
      {
        code: '1.1',
        name: 'Vận hành thiết bị số cơ bản',
        description: 'Bật/tắt máy tính, máy tính bảng, màn hình tương tác; sử dụng chuột, bàn phím, tai nghe đúng cách.',
        primaryTarget: 'Lớp 1-3 thao tác thành thạo chuột và chạm vuốt; Lớp 4-5 tự khởi động thiết bị và kết nối phụ kiện.',
      },
      {
        code: '1.2',
        name: 'Sử dụng và quản lý phần mềm học tập',
        description: 'Khởi chạy, chuyển đổi qua lại giữa các ứng dụng học tập, bảng con điện tử và lưu trữ bài làm.',
        primaryTarget: 'Lớp 1-3 mở phần mềm qua biểu tượng; Lớp 4-5 biết quản lý các tab trình duyệt và phần mềm bài giảng.',
      },
      {
        code: '1.3',
        name: 'Kết nối mạng Internet và truyền dữ liệu',
        description: 'Nhận biết trạng thái kết nối Wifi, Bluetooth, quét mã QR lớp học và truyền tải bài tập.',
        primaryTarget: 'Lớp 2-3 quét mã QR để vào bài học; Lớp 4-5 nộp bài qua link chia sẻ của giáo viên.',
      },
      {
        code: '1.4',
        name: 'Nhận diện và xử lý sự cố công nghệ thông thường',
        description: 'Nhận biết máy tính bị mất tiếng, màn hình tối, hết pin hoặc đơ ứng dụng để báo giáo viên kịp thời.',
        primaryTarget: 'Lớp 1-5 biết kiểm tra dây cắm, nút âm lượng, tắt mở lại ứng dụng và báo người lớn.',
      },
    ],
    gradeRecommendations: {
      1: ['Làm quen thao tác chạm - vuốt trên màn hình cảm ứng', 'Tập gõ phím 10 ngón với phần mềm vui nhộn', 'Nhận diện nút nguồn, tai nghe, màn hình'],
      2: ['Sử dụng chuột: nhấp chuột trái, nhấp đúp, kéo thả hình khối', 'Bật / tắt phần mềm Paint và ứng dụng toán', 'Quét mã QR để tham gia trò chơi lớp học'],
      3: ['Gõ chữ Tiếng Việt có dấu theo kiểu gõ Telex', 'Lưu tệp bài làm vào thư mục cá nhân', 'Mở trình duyệt web để học tập dưới sự hướng dẫn'],
      4: ['Tạo thư mục con, đổi tên tệp tin bài học', 'Sử dụng phần mềm sơ đồ tư duy cơ bản', 'Thực hiện thao tác copy - paste dữ liệu học tập'],
      5: ['Sử dụng phần mềm trình chiếu tạo 3-5 slide đơn giản', 'Chèn hình ảnh, căn chỉnh chữ', 'Quản lý tài khoản học tập cá nhân an toàn'],
    },
    suggestedTools: [
      { name: 'Scratch Junior', description: 'Lập trình kéo thả khối lệnh trực quan cho học sinh tiểu học' },
      { name: 'Tux Typing', description: 'Luyện gõ bàn phím tiếng Việt qua trò chơi chim cánh cụt' },
      { name: 'Wordwall Classroom', description: 'Tương tác nối chữ, kéo thả câu hỏi sinh động trên bảng lớp' },
    ],
  },
  {
    id: 'dom-2',
    domainNumber: 2,
    code: 'M2',
    name: 'Miền 2: Thông tin và dữ liệu',
    shortDesc: 'Tìm kiếm, lọc, đánh giá tính xác thực và tổ chức dữ liệu phục vụ các môn học tiểu học.',
    primaryFocus: 'Dạy học sinh cách tra cứu từ khóa an toàn, nhận biết thông tin đáng tin cậy và lưu trữ bài học khoa học.',
    subCompetencies: [
      {
        code: '2.1',
        name: 'Duyệt, tìm kiếm và lọc dữ liệu số',
        description: 'Sử dụng công cụ tìm kiếm an toàn để tra cứu tranh ảnh, video minh họa bài học.',
        primaryTarget: 'Lớp 1-3 tìm ảnh động vật/cây cối; Lớp 4-5 dùng từ khóa chính xác tra cứu Lịch sử & Địa lí.',
      },
      {
        code: '2.2',
        name: 'Đánh giá độ tin cậy của thông tin số',
        description: 'Bước đầu phân biệt thông tin thật và giả, hình ảnh bị chỉnh sửa hoặc thông tin sai lệch.',
        primaryTarget: 'Học sinh biết đặt câu hỏi "Thông tin này từ đâu?" và nhờ thầy cô/cha mẹ kiểm chứng.',
      },
      {
        code: '2.3',
        name: 'Tổ chức, lưu trữ và bảo vệ dữ liệu cá nhân',
        description: 'Đặt tên tệp khoa học (ví dụ: BaiTapToan_Lop3_Tuan5), phân loại theo thư mục môn học.',
        primaryTarget: 'Lớp 3-5 biết lưu bài vào đúng thư mục môn học trên máy tính hoặc ổ đĩa đám mây.',
      },
      {
        code: '2.4',
        name: 'Khai thác dữ liệu số phục vụ học tập',
        description: 'Sử dụng tranh ảnh, số liệu thu thập được để minh họa cho bài thuyết trình hoặc phiếu học tập.',
        primaryTarget: 'Học sinh chọn lọc tranh ảnh phù hợp để trình bày trong tiết Tự nhiên và Xã hội, Khoa học.',
      },
    ],
    gradeRecommendations: {
      1: ['Xem tranh ảnh và video bài học cô giáo chia sẻ', 'Nhận biết biểu tượng nút tìm kiếm (hình kính lúp)'],
      2: ['Nhập từ khóa ngắn để tìm ảnh con vật, cây cối', 'Nhận biết ảnh đẹp, rõ nét để minh họa'],
      3: ['Tìm kiếm tranh ảnh phục vụ bài học Tự nhiên và Xã hội', 'Tải ảnh về máy và lưu vào thư mục bài tập'],
      4: ['Tìm kiếm tài liệu Lịch sử & Địa lí từ nguồn chính thống', 'Biết hỏi thầy cô/bố mẹ khi gặp thông tin lạ'],
      5: ['Đánh giá độ tin cậy của thông tin trên mạng', 'Biết ghi nguồn trích dẫn đơn giản khi làm bài thuyết trình'],
    },
    suggestedTools: [
      { name: 'Google SafeSearch Kids', description: 'Bộ máy tìm kiếm lọc nội dung an toàn tuyệt đối cho trẻ em' },
      { name: 'Kho học liệu số GDPT', description: 'Tranh ảnh, mô hình 3D chuẩn hóa của Bộ Giáo dục & Đào tạo' },
    ],
  },
  {
    id: 'dom-3',
    domainNumber: 3,
    code: 'M3',
    name: 'Miền 3: Giao tiếp và hợp tác trong môi trường số',
    shortDesc: 'Ứng xử văn minh, tôn trọng bạn bè, hợp tác nhóm trực tuyến và tuân thủ chuẩn mực giao tiếp số.',
    primaryFocus: 'Xây dựng văn hóa giao tiếp học đường tử tế trên không gian mạng, tinh thần tương trợ và làm việc nhóm.',
    subCompetencies: [
      {
        code: '3.1',
        name: 'Tương tác qua các nền tảng số',
        description: 'Tham gia lớp học trực tuyến, bật tắt micro đúng lúc, chào hỏi thầy cô lễ phép.',
        primaryTarget: 'Lớp 1-3 chào hỏi lịch sự qua màn hình; Lớp 4-5 tương tác qua tin nhắn bài học có kiểm duyệt.',
      },
      {
        code: '3.2',
        name: 'Chia sẻ thông tin học tập có trách nhiệm',
        description: 'Gửi bài làm cho bạn cùng nhóm, chia sẻ tài liệu học tập bổ ích theo hướng dẫn của giáo viên.',
        primaryTarget: 'Chỉ chia sẻ nội dung học tập tích cực, không gửi nội dung phản cảm hoặc xúc phạm bạn.',
      },
      {
        code: '3.3',
        name: 'Hợp tác nhóm trên nền tảng số',
        description: 'Cùng làm việc trên bảng Padlet, Jamboard hoặc tài liệu nhóm để hoàn thành bài tập chung.',
        primaryTarget: 'Lớp 3-5 phân công nhiệm vụ, đóng góp ý kiến xây dựng vào sản phẩm chung của nhóm.',
      },
      {
        code: '3.4',
        name: 'Chuẩn mực hành vi và văn hóa ứng xử số (Netiquette)',
        description: 'Biết nói lời cảm ơn, xin lỗi, khen ngợi bạn bè; không bình luận chê bai tiêu cực.',
        primaryTarget: 'Áp dụng quy tắc "Lời nói trên mạng cũng giống lời nói trực tiếp" - tôn trọng, văn minh.',
      },
    ],
    gradeRecommendations: {
      1: ['Chào hỏi thầy cô qua lớp học trực tuyến', 'Biết bật / tắt micro đúng lúc khi phát biểu'],
      2: ['Thả tim, biểu cảm lịch sự động viên bạn khi bạn trả lời đúng', 'Gửi lời cảm ơn bạn bè'],
      3: ['Đăng bài vẽ hoặc bài viết lên tường chia sẻ Padlet của lớp', 'Bình luận khen ngợi tranh của bạn'],
      4: ['Cùng làm việc chung trên một trang bảng tương tác số (Jamboard/Miro)', 'Phân công nhiệm vụ nhóm'],
      5: ['Gửi thư điện tử học tập đơn giản cho giáo viên', 'Thảo luận nhóm trực tuyến có kiểm duyệt'],
    },
    suggestedTools: [
      { name: 'Padlet Giáo dục', description: 'Bảng tin số tương tác trưng bày tranh vẽ và bài viết học sinh' },
      { name: 'Quizizz Classroom', description: 'Thi đua trả lời câu hỏi trắc nghiệm tương tác cùng cả lớp' },
    ],
  },
  {
    id: 'dom-4',
    domainNumber: 4,
    code: 'M4',
    name: 'Miền 4: An toàn số',
    shortDesc: 'Bảo vệ thiết bị, bảo mật thông tin cá nhân, giữ gìn sức khỏe thị lực và phòng chống rủi ro mạng.',
    primaryFocus: 'Bảo vệ thể chất và tinh thần trẻ em khi tiếp xúc với thiết bị điện tử, phòng chống nghiện màn hình.',
    subCompetencies: [
      {
        code: '4.1',
        name: 'Bảo vệ thiết bị số và tài khoản',
        description: 'Không để nước/thức ăn gần máy tính, khóa màn hình khi rời vị trí, giữ bí mật mật khẩu.',
        primaryTarget: 'Lớp 1-3 biết bảo quản thiết bị sạch sẽ; Lớp 4-5 biết tạo mật khẩu cá nhân an toàn.',
      },
      {
        code: '4.2',
        name: 'Bảo vệ dữ liệu cá nhân và quyền riêng tư',
        description: 'Tuyệt đối không đăng họ tên đầy đủ, địa chỉ nhà, số điện thoại, trường lớp lên mạng xã hội.',
        primaryTarget: 'Học sinh hiểu nguy cơ khi người lạ biết thông tin cá nhân và biết từ chối cung cấp.',
      },
      {
        code: '4.3',
        name: 'Bảo vệ sức khỏe thể chất và tâm lý (Công thái học)',
        description: 'Ngồi học thẳng lưng, giữ khoảng cách mắt 40-50cm, thực hiện quy tắc 20-20-20 nghỉ ngơi mắt.',
        primaryTarget: 'Rèn thói quen không nhìn màn hình liên tục quá 30 phút, đứng dậy tập thể dục nhẹ.',
      },
      {
        code: '4.4',
        name: 'Nhận diện rủi ro mạng và phòng chống bắt nạt trực tuyến',
        description: 'Không bấm link lạ, không nói chuyện với người lạ trên mạng, báo ngay thầy cô/cha mẹ khi bị đe dọa.',
        primaryTarget: 'Nhận biết các dấu hiệu lừa đảo qua mạng, ứng xử khi bị bắt nạt và tìm kiếm sự hỗ trợ.',
      },
    ],
    gradeRecommendations: {
      1: ['Quy tắc ngồi học thẳng lưng, giữ khoảng cách mắt với màn hình 40-50cm', 'Nghỉ ngơi mắt sau 20 phút'],
      2: ['Không bấm vào các đường link lạ hoặc quảng cáo nhấp nháy', 'Báo ngay cho người lớn khi thấy sợ'],
      3: ['Không chia sẻ họ tên đầy đủ, địa chỉ nhà, số điện thoại lên mạng', 'Giữ mật khẩu bí mật'],
      4: ['Tôn trọng sản phẩm của bạn: không xóa bài, không chê bai thiếu thiện chí', 'Hiểu về bản quyền tranh ảnh'],
      5: ['Nhận biết nguy cơ nghiện game và cân bằng thời gian ngoài trời', 'Ứng xử khi bị bắt nạt trên mạng'],
    },
    suggestedTools: [
      { name: 'Interland (Be Internet Awesome)', description: 'Chương trình phiêu lưu rèn luyện an toàn Internet của Google' },
      { name: 'Pomodoro Kids Timer', description: 'Đồng hồ đếm ngược nhắc nhở học sinh nghỉ ngơi mắt khoa học' },
    ],
  },
  {
    id: 'dom-5',
    domainNumber: 5,
    code: 'M5',
    name: 'Miền 5: Sáng tạo nội dung số',
    shortDesc: 'Soạn thảo văn bản, vẽ tranh, thiết kế thiệp điện tử, tạo bài trình chiếu và tư duy lập trình khối lệnh.',
    primaryFocus: 'Khơi dậy trí tưởng tượng, năng khiếu thẩm mỹ và năng lực tự thể hiện của học sinh tiểu học.',
    subCompetencies: [
      {
        code: '5.1',
        name: 'Phát triển và định dạng nội dung số',
        description: 'Soạn thảo đoạn văn Tiếng Việt có dấu, vẽ tranh phong cảnh, thiết kế thiệp chúc mừng.',
        primaryTarget: 'Lớp 1-2 tô màu và ghép hình khối; Lớp 3-5 gõ văn bản 5-10 câu và chèn hình ảnh minh họa.',
      },
      {
        code: '5.2',
        name: 'Tích hợp và biên tập nội dung số',
        description: 'Kết hợp chữ viết, âm thanh và tranh vẽ trong một bài thuyết trình nhóm 3-4 slide.',
        primaryTarget: 'Học sinh biết chọn phông chữ dễ đọc, cỡ chữ to rõ và sắp xếp bố cục cân đối.',
      },
      {
        code: '5.3',
        name: 'Tôn trọng bản quyền và sở hữu trí tuệ số',
        description: 'Biết ghi chú nguồn tranh ảnh lấy từ đâu (SGK, sách báo, trang web học tập).',
        primaryTarget: 'Không nhận sản phẩm của bạn làm của mình, hiểu khái niệm bản quyền ở mức đơn giản.',
      },
      {
        code: '5.4',
        name: 'Lập trình trực quan và tư duy thuật toán',
        description: 'Lắp ghép các khối lệnh chuyển động, âm thanh trong Scratch Jr để tạo câu chuyện hoạt hình.',
        primaryTarget: 'Lớp 1-3 làm quen khối lệnh kéo thả; Lớp 4-5 lập trình trò chơi mê cung hoặc câu đố.',
      },
    ],
    gradeRecommendations: {
      1: ['Tô màu kỹ thuật số trên máy tính bảng hoặc máy tính', 'Chọn màu sắc, nét vẽ'],
      2: ['Vẽ tranh phong cảnh gia đình trên phần mềm Paint', 'Thêm các hình khối cơ bản'],
      3: ['Gõ một đoạn văn ngắn 3-5 câu tả con vật yêu thích', 'Chèn thêm 1 icon trang trí'],
      4: ['Tạo sơ đồ tư duy tóm tắt bài học Khoa học', 'Lập trình câu chuyện chuyển động Scratch'],
      5: ['Thiết kế thiệp điện tử chúc mừng ngày 20/11 hoặc 8/3', 'Tạo bài thuyết trình nhóm 3 trang'],
    },
    suggestedTools: [
      { name: 'MS Paint / Tux Paint', description: 'Phần mềm đồ họa sáng tạo dành cho thiếu nhi' },
      { name: 'Canva for Education', description: 'Thiết kế thiệp chúc mừng, áp phích và sơ đồ tư duy' },
      { name: 'Scratch 3.0', description: 'Môi trường lập trình sáng tạo câu chuyện và trò chơi giáo dục' },
    ],
  },
  {
    id: 'dom-6',
    domainNumber: 6,
    code: 'M6',
    name: 'Miền 6: Học tập và phát triển trong môi trường số',
    shortDesc: 'Tự học với bài giảng số, ứng dụng công nghệ giải quyết vấn đề đời sống và tiếp cận công nghệ mới nổi (AI).',
    primaryFocus: 'Phát triển thói quen tự học suốt đời, khả năng thích ứng công nghệ và định hướng tương lai số.',
    subCompetencies: [
      {
        code: '6.1',
        name: 'Tự học và quản lý học tập trên nền tảng số',
        description: 'Xem lại bài giảng điện tử của cô giáo, tự làm phiếu bài tập trực tuyến và kiểm tra kết quả.',
        primaryTarget: 'Hình thành tính tự giác vào lớp học số đúng giờ, tự ôn bài trước các bài kiểm tra định kì.',
      },
      {
        code: '6.2',
        name: 'Ứng dụng công nghệ giải quyết vấn đề thực tế',
        description: 'Sử dụng máy tính để tính toán nhanh số tiền mua sách vở, tra cứu thời tiết để chọn trang phục đi học.',
        primaryTarget: 'Học sinh thấy được công nghệ là công cụ hỗ trợ đời sống hàng ngày, gắn liền với thực tiễn.',
      },
      {
        code: '6.3',
        name: 'Tiếp cận và khám phá công nghệ mới nổi (AI)',
        description: 'Bước đầu nhận biết trí tuệ nhân tạo (AI): loa thông minh, nhận diện khuôn mặt, gợi ý tự động.',
        primaryTarget: 'Hiểu rằng AI là do con người tạo ra để hỗ trợ, không thể thay thế cảm xúc và sự chăm chỉ của bản thân.',
      },
      {
        code: '6.4',
        name: 'Định hướng phát triển kỹ năng số tương lai',
        description: 'Yêu thích khám phá khoa học kỹ thuật, tích cực tham gia câu lạc bộ tin học, sáng tạo STEM.',
        primaryTarget: 'Nuôi dưỡng niềm đam mê học tập công nghệ, sẵn sàng thích ứng với các cấp học tiếp theo.',
      },
    ],
    gradeRecommendations: {
      1: ['Xem lại video bài hát, câu chuyện đạo đức cô giáo gửi', 'Nhận diện trợ lý giọng nói trên tivi'],
      2: ['Tự giác hoàn thành bài tập toán trực tuyến 10 phút mỗi ngày', 'Hỏi người lớn khi gặp thuật ngữ công nghệ mới'],
      3: ['Sử dụng từ điển trực tuyến tra cứu nghĩa của từ Tiếng Việt khó', 'Khám phá mô hình 3D các hành tinh'],
      4: ['Tự lập thời gian biểu học tập số trên máy tính', 'Tham gia dự án STEM tích hợp công nghệ đơn giản'],
      5: ['Khám phá nguyên lý hoạt động cơ bản của Trí tuệ nhân tạo (AI)', 'Tự đánh giá sự tiến bộ của bản thân qua bảng số học tập'],
    },
    suggestedTools: [
      { name: 'Khan Academy Tiếng Việt', description: 'Nền tảng tự học Toán và Khoa học trực tuyến miễn phí' },
      { name: 'Google Quick, Draw! (AI)', description: 'Trò chơi tương tác giúp học sinh hiểu cách máy học nhận diện hình vẽ' },
      { name: 'Olm / VioEdu', description: 'Hệ thống tự luyện và đánh giá tiến độ học tập tiểu học' },
    ],
  },
];

export const SAMPLE_EXAM_PAPERS: ExamPaper[] = [
  {
    id: 'exam-toan-2-gk1',
    title: 'Đề kiểm tra Định kì Giữa học kì I - Môn Toán Lớp 2',
    grade: 2,
    subject: 'Toán',
    term: 'Giữa kì I',
    durationMinutes: 40,
    matrix: [
      {
        id: 'm1',
        topic: 'Số và phép tính: Phép cộng, phép trừ có nhớ trong phạm vi 100',
        level1Count: 3,
        level2Count: 2,
        level3Count: 1,
        totalQuestions: 6,
        score: 6.0,
      },
      {
        id: 'm2',
        topic: 'Hình học và Đo lường: Đề-xi-mét, Đoạn thẳng, Điểm',
        level1Count: 1,
        level2Count: 1,
        level3Count: 0,
        totalQuestions: 2,
        score: 2.0,
      },
      {
        id: 'm3',
        topic: 'Giải bài toán có lời văn: Tình huống thực tế',
        level1Count: 0,
        level2Count: 1,
        level3Count: 1,
        totalQuestions: 2,
        score: 2.0,
      },
    ],
    multipleChoiceQuestions: [
      {
        number: 1,
        question: 'Số liền trước của số 70 là số nào?',
        level: 1,
        options: ['A. 69', 'B. 71', 'C. 68', 'D. 80'],
        correctAnswer: 'A. 69',
        points: 0.5,
      },
      {
        number: 2,
        question: 'Kết quả của phép tính 38 + 25 là:',
        level: 1,
        options: ['A. 53', 'B. 63', 'C. 62', 'D. 73'],
        correctAnswer: 'B. 63',
        points: 0.5,
      },
      {
        number: 3,
        question: '1 dm bằng bao nhiêu xăng-ti-mét?',
        level: 1,
        options: ['A. 1 cm', 'B. 10 cm', 'C. 100 cm', 'D. 5 cm'],
        correctAnswer: 'B. 10 cm',
        points: 0.5,
      },
      {
        number: 4,
        question: 'Tìm x biết: x - 18 = 45. Giá trị của x là:',
        level: 2,
        options: ['A. 27', 'B. 63', 'C. 53', 'D. 73'],
        correctAnswer: 'B. 63',
        points: 0.5,
      },
    ],
    essayQuestions: [
      {
        number: 5,
        question: 'Đặt tính rồi tính:\n a) 46 + 27 \n b) 82 - 35',
        level: 2,
        guideline: 'Mỗi phép tính đúng cho 1 điểm (đặt tính thẳng cột: 0.5đ, kết quả đúng: 0.5đ). a) = 73, b) = 47.',
        points: 2.0,
      },
      {
        number: 6,
        question:
          'Lớp 2A có 34 học sinh, trong đó có 18 bạn nữ. Hỏi lớp 2A có bao nhiêu bạn nam?',
        level: 2,
        guideline:
          'Lời giải đúng: 0.5 điểm ("Số bạn nam lớp 2A có là:"). Phép tính đúng: 1.0 điểm (34 - 18 = 16 (bạn)). Đáp số đúng: 0.5 điểm (16 bạn nam).',
        points: 2.0,
      },
      {
        number: 7,
        question:
          'Tìm hai số có tổng bằng 15 và hiệu bằng 3. Em hãy nêu cách làm của mình.',
        level: 3,
        guideline:
          'Học sinh thử chọn hoặc vẽ sơ đồ hợp lý tìm ra hai số là 9 và 6. Đạt 1.0 điểm.',
        points: 1.0,
      },
    ],
  },
];

export const SAMPLE_SLIDES: SlideItem[] = [
  {
    slideNumber: 1,
    stage: 'Khởi động',
    title: 'Chào đón các bạn nhỏ đến với giờ học Toán vui vẻ!',
    bullets: [
      'Khởi động với trò chơi: "Đố bạn tìm nhanh"',
      'Quan sát các bức tranh và trả lời câu hỏi',
      'Cùng nhau nhận thưởng những bông hoa điểm tốt!',
    ],
    visualPrompt: 'Hình ảnh lớp học hoạt hình rực rỡ, chú voi con vui nhộn mang bảng số.',
    teacherScript:
      'Cô chào tất cả các con! Hôm nay lớp mình trông bạn nào cũng thật tươi tắn. Trước khi vào bài học mới, các con có muốn cùng cô chơi một trò chơi thật vui không nào?',
    interactiveActivity: 'Bấm vào chiếc hộp bí mật trên màn hình để hiện ra câu đố mở đầu.',
  },
  {
    slideNumber: 2,
    stage: 'Khám phá',
    title: 'Bài học hôm nay: Phép cộng có nhớ trong phạm vi 100',
    bullets: [
      'Tình huống: Đàn gà mẹ có 28 chú gà vàng, nở thêm 5 chú gà con nữa.',
      'Hỏi đàn gà mẹ bây giờ có tất cả bao nhiêu con?',
      'Phép tính: 28 + 5 = ?',
    ],
    visualPrompt: 'Minh họa đàn gà con lông vàng óng đáng yêu trên bãi cỏ xanh.',
    teacherScript:
      'Các con hãy quan sát bức tranh trên màn hình. Bạn nào giỏi cho cô biết gà mẹ đang có bao nhiêu con gà con? Nếu có thêm 5 con nữa, chúng mình làm phép tính gì?',
  },
  {
    slideNumber: 3,
    stage: 'Luyện tập',
    title: 'Thử tài nhí: Thao tác đặt tính thẳng cột',
    bullets: [
      'Bước 1: Viết 28 ở hàng trên, viết 5 ở hàng dưới thẳng cột đơn vị.',
      'Bước 2: Viết dấu cộng và kẻ vạch ngang.',
      'Bước 3: Cộng từ phải sang trái (8 + 5 = 13, viết 3 nhớ 1).',
      'Kết quả: 28 + 5 = 33.',
    ],
    visualPrompt: 'Bảng con số động nhảy nhót minh họa thao tác "nhớ 1 sang hàng chục".',
    teacherScript:
      'Chú ý này các con, số 8 và số 5 ở hàng đơn vị. Ta lấy 8 cộng 5 bằng 13, viết 3 và nhớ 1 sang hàng chục nhé!',
  },
  {
    slideNumber: 4,
    stage: 'Vận dụng',
    title: 'Trò chơi: "Giải cứu các sinh vật biển"',
    bullets: [
      'Mỗi câu trả lời đúng sẽ giải thoát một chú cá voi xanh.',
      'Câu hỏi 1: 37 + 6 = ?',
      'Câu hỏi 2: 49 + 4 = ?',
      'Câu hỏi 3: 58 + 7 = ?',
    ],
    visualPrompt: 'Đại dương xanh mát, rạn san hô lung linh với các chú cá voi vui nhộn.',
    teacherScript:
      'Bây giờ chúng ta cùng nhau làm những hiệp sĩ bảo vệ đại dương nhé! Hãy cùng bạn bên cạnh chọn đáp án thật nhanh.',
    interactiveActivity: 'Học sinh chạm vào chú cá trên bảng để mở đáp án rực rỡ pháo hoa.',
  },
  {
    slideNumber: 5,
    stage: 'Tổng kết',
    title: 'Dặn dò và Tuyên dương các bạn nhỏ',
    bullets: [
      'Hôm nay cả lớp học tập rất tích cực và hăng hái!',
      'Ghi nhớ: Khi cộng có nhớ, luôn nhớ thêm 1 vào hàng chục.',
      'Về nhà đố bố mẹ các phép tính cộng thú vị vừa học nhé.',
    ],
    visualPrompt: 'Hình ảnh cúp vàng vinh danh và tràng pháo tay giòn giã.',
    teacherScript:
      'Tiết học hôm nay kết thúc rồi. Cô khen ngợi tinh thần học tập của cả lớp. Các con về nhà nhớ ôn bài và chuẩn bị cho bài học ngày mai nhé!',
  },
];

export const SAMPLE_RESOURCES: ResourceItem[] = [
  {
    id: 'res-1',
    title: 'Kế hoạch bài dạy chuẩn CV 2345: Toán 1 - Phép cộng phạm vi 10',
    category: 'Giáo án CV 2345',
    grade: 1,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    downloads: 1420,
    rating: 4.9,
    format: 'DOCX',
    description: 'Bản kế hoạch bài dạy chi tiết đủ 4 bước, tích hợp trò chơi vận động và năng lực số.',
  },
  {
    id: 'res-2',
    title: 'Bộ 20 Trò chơi khởi động đầu giờ 5 phút cực vui nhộn cho Tiểu học',
    category: 'Trò chơi học tập',
    grade: 2,
    subject: 'Hoạt động trải nghiệm',
    downloads: 3890,
    rating: 5.0,
    format: 'PPTX',
    description: 'Tuyển tập trò chơi: Vòng quay kì diệu, Bác gấu tìm mật, Bắn bong bóng trí tuệ có sẵn âm thanh hiệu ứng.',
  },
  {
    id: 'res-3',
    title: 'Ma trận & Đề kiểm tra Cuối kì I môn Tiếng Việt Lớp 3 (Thông tư 27)',
    category: 'Ma trận đề thi',
    grade: 3,
    subject: 'Tiếng Việt',
    textbook: 'Chân trời sáng tạo',
    downloads: 2150,
    rating: 4.8,
    format: 'DOCX',
    description: 'Đầy đủ ma trận 3 mức độ, đề đọc hiểu, đề chính tả, tập làm văn và biểu điểm chấm chi tiết.',
  },
  {
    id: 'res-4',
    title: 'Cẩm nang Tích hợp Năng lực số vào các môn học Lớp 4 & 5',
    category: 'Tài liệu Năng lực số',
    grade: 4,
    subject: 'Khoa học',
    downloads: 1780,
    rating: 4.9,
    format: 'PDF',
    description: 'Hướng dẫn cụ thể cách đưa Padlet, Canva, Wordwall và tìm kiếm dữ liệu an toàn vào tiết dạy GDPT 2018.',
  },
  {
    id: 'res-5',
    title: 'Phiếu rèn luyện Toán cuối tuần lớp 5: Tỉ số phần trăm & Toán chuyển động',
    category: 'Phiếu bài tập',
    grade: 5,
    subject: 'Toán',
    textbook: 'Cánh Diều',
    downloads: 2940,
    rating: 4.9,
    format: 'PDF',
    description: 'Bộ phiếu in đẹp mắt dành cho học sinh tự luyện cuối tuần kèm mã QR hướng dẫn phụ huynh.',
  },
  {
    id: 'res-6',
    title: 'Giáo án CV 2345: Tự nhiên và Xã hội 3 - Chăm sóc cây trồng',
    category: 'Giáo án CV 2345',
    grade: 3,
    subject: 'Tự nhiên và Xã hội',
    textbook: 'Cánh Diều',
    downloads: 980,
    rating: 4.7,
    format: 'DOCX',
    description: 'Kế hoạch bài dạy trải nghiệm thực tế tại vườn trường kết hợp chụp ảnh báo cáo.',
  },
];
