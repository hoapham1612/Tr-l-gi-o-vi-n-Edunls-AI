import { HdtnPlanRecord, HdtnActivityType } from '../types';

export function detectHdtnTypeFromText(text: string, fileName: string = ''): HdtnActivityType {
  const combined = (fileName + ' ' + text).toLowerCase();

  // 1. Sinh hoạt dưới cờ
  if (
    /sinh\s*hoạ?t\s*dướ?i\s*cờ?/i.test(combined) ||
    /\bshdc\b/i.test(combined) ||
    /lễ\s*chào\s*cờ/i.test(combined) ||
    /khai\s*giả?ng/i.test(combined) ||
    /kịch\s*bả?n\s*chào\s*cờ/i.test(combined)
  ) {
    return 'SHDC';
  }

  // 2. Sinh hoạt lớp
  if (
    /sinh\s*hoạ?t\s*lớ?p/i.test(combined) ||
    /\bshl\b/i.test(combined) ||
    /sơ\s*kế?t\s*tuầ?n/i.test(combined) ||
    /tuyên\s*dươ?ng/i.test(combined) ||
    /phươ?ng\s*hướ?ng\s*tuầ?n/i.test(combined) ||
    /giao\s*lư?u\s*vớ?i\s*bạ?n/i.test(combined)
  ) {
    return 'SHL';
  }

  // 3. Hoạt động giáo dục theo chủ đề
  if (
    /hoạ?t\s*độ?ng\s*giáo\s*dụ?c\s*theo\s*chủ?\s*đề?/i.test(combined) ||
    /hoạ?t\s*độ?ng\s*theo\s*chủ?\s*đề?/i.test(combined) ||
    /\bhđgdtcđ\b/i.test(combined) ||
    /làm\s*quen\s*vớ?i\s*bạ?n\s*mớ?i/i.test(combined) ||
    /giữ\s*sạ?ch\s*đôi\s*tay/i.test(combined)
  ) {
    return 'HĐGDTCĐ';
  }

  return 'Chưa xác định';
}

export const INITIAL_HDTN_SEED_RECORDS: HdtnPlanRecord[] = [
  // LỚP 1 - TUẦN 1 - SHDC (Lễ Khai giang chào mừng năm học mới)
  {
    id: 'hdtn-g1-w1-shdc',
    fileId: 'file-hdtn-tuan1-9',
    grade: 1,
    schoolYear: '2024-2025',
    week: 1,
    subject: 'Hoạt động trải nghiệm',
    hdtnType: 'SHDC',
    themeTitle: 'Chủ đề 1: Lời chào ngày mới',
    activityTitle: 'Sinh hoạt dưới cờ: Lễ khai giảng chào mừng năm học mới',
    periodsCount: 1,
    periodPPCT: 1,
    duration: '35 phút',
    learningOutcomes: 'Học sinh hòa nhập không khí khai giảng toàn trường, biết xếp hàng trật tự, chào cờ nghiêm trang và lắng nghe lời dặn của Ban Giám hiệu.',
    teachingEquipment: 'Sân trường, cờ Tổ quốc, loa đài, kịch bản chương trình chào mừng học sinh Lớp 1.',
    activityProcedure: '1. Tập hợp học sinh toàn trường xếp hàng trật tự theo lớp.\n2. Lễ Chào cờ nghiêm trang, hát Quốc ca.\n3. Ban Giám hiệu đọc thư Chủ tịch nước và tuyên bố mở đầu năm học mới.\n4. Biểu diễn văn nghệ chào mừng học sinh Lớp 1 nhập trường.\n5. Tổng kết, dặn dò học sinh di chuyển về lớp học an toàn.',
    steps: 'Bước 1: Tập hợp & Nghi lễ Chào cờ\nBước 2: Phát biểu & Đón học sinh Lớp 1\nBước 3: Giao lưu văn nghệ & Nhận xét kết thúc',
    questionsAndAnswers: 'MC hỏi: "Các em học sinh Lớp 1 có hân hoan khi bước vào ngôi trường mới không?" - HS hô to: "Có ạ!"',
    integrationContent: 'Tích hợp Quyền trẻ em được đi học, Giáo dục tình yêu trường lớp và nề nếp kỷ luật xếp hàng.',
    status: 'approved',
    version: 1,
    fileName: 'TUẦN 1(9).docx',
    fileHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    uploadedAt: '2024-09-05T07:00:00.000Z',
    approvedAt: '2024-09-05T08:00:00.000Z',
    approvedBy: 'Quản trị viên Chuyên môn',
  },

  // LỚP 1 - TUẦN 1 - HĐGDTCĐ (Làm quen với bạn mới)
  {
    id: 'hdtn-g1-w1-hdgdtcd',
    fileId: 'file-hdtn-tuan1-8',
    grade: 1,
    schoolYear: '2024-2025',
    week: 1,
    subject: 'Hoạt động trải nghiệm',
    hdtnType: 'HĐGDTCĐ',
    themeTitle: 'Chủ đề 1: Em và các bạn',
    activityTitle: 'Hoạt động giáo dục theo chủ đề: Làm quen với bạn mới',
    periodsCount: 1,
    periodPPCT: 2,
    duration: '35 phút',
    learningOutcomes: 'Học sinh biết tự giới thiệu tên, sở thích của bản thân và chủ động làm quen với các bạn cùng bàn, cùng lớp.',
    teachingEquipment: 'Mũ múa vẽ hình sinh vật, bóng nhựa truyền tay, bảng tên cá nhân.',
    activityProcedure: 'Hoạt động 1: Trò chơi "Chuyền bóng giới thiệu tên".\nHoạt động 2: Thảo luận nhóm đôi "Sở thích của em và bạn".\nHoạt động 3: Sắm vai tình huống chủ động bắt tay và chào bạn mới.\nHoạt động 4: Cùng hát bài "Lớp chúng ta đoàn kết" và tổng kết.',
    steps: 'Khởi động → Khám phá cách chào hỏi → Thực hành đóng vai làm quen → Vận dụng trong giờ ra chơi',
    questionsAndAnswers: 'GV hỏi: "Khi muốn làm quen với bạn mới, em nên nói gì trước?" - HS: "Em chào bạn, mình tên là Nam, bạn tên là gì?"',
    integrationContent: 'Tích hợp Kỹ năng giao tiếp tự tin và Năng lực số (Chụp ảnh kỷ niệm lớp tải lên góc học tập).',
    status: 'approved',
    version: 1,
    fileName: 'TUẦN 1(8).docx',
    fileHash: 'f4c1c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b866',
    uploadedAt: '2024-09-05T07:00:00.000Z',
    approvedAt: '2024-09-05T08:00:00.000Z',
    approvedBy: 'Quản trị viên Chuyên môn',
  },

  // LỚP 1 - TUẦN 1 - SHL (Sơ kết tuần & Giao lưu những người bạn mới quen)
  {
    id: 'hdtn-g1-w1-shl',
    fileId: 'file-hdtn-tuan1-10',
    grade: 1,
    schoolYear: '2024-2025',
    week: 1,
    subject: 'Hoạt động trải nghiệm',
    hdtnType: 'SHL',
    themeTitle: 'Chủ đề 1: Sinh hoạt lớp tuần 1',
    activityTitle: 'Sinh hoạt lớp: Sơ kết tuần 1 & Giao lưu về những người bạn mới quen',
    periodsCount: 1,
    periodPPCT: 3,
    duration: '35 phút',
    learningOutcomes: 'Học sinh nhìn lại các hoạt động trong tuần đầu đi học, lắng nghe nhận xét động viên của giáo viên chủ nhiệm và bầu cán bộ lớp tạm thời.',
    teachingEquipment: 'Bảng thi đua tuần, bông hoa khen thưởng, sổ theo dõi lớp.',
    activityProcedure: '1. Lớp trưởng / GVCN đánh giá sơ kết tuần 1: Nề nếp đi học đúng giờ, giữ vệ sinh.\n2. Tuyên dương các bạn tích cực phát biểu và thân thiện giúp đỡ bạn.\n3. Giao lưu chia sẻ: "Người bạn mới làm em ấn tượng nhất".\n4. Phương hướng tuần 2: Tiếp tục thực hiện tốt 5 điều Bác Hồ dạy.\n5. Vui văn nghệ và dặn dò.',
    steps: 'Sơ kết & Tuyên dương → Giao lưu bạn bè → Phương hướng tuần mới → Sinh hoạt văn nghệ',
    questionsAndAnswers: 'GVCN hỏi: "Tuần qua em đã nhớ hết tên các bạn trong bàn chưa?" - HS: "Em đã nhớ tên bạn An và bạn Bình ạ!"',
    integrationContent: 'Tích hợp Giáo dục ý thức tự giác, Văn hóa ứng xử học đường.',
    status: 'approved',
    version: 1,
    fileName: 'TUẦN 1(10).docx',
    fileHash: 'a1b2c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b877',
    uploadedAt: '2024-09-05T07:00:00.000Z',
    approvedAt: '2024-09-05T08:00:00.000Z',
    approvedBy: 'Quản trị viên Chuyên môn',
  },

  // LỚP 1 - TUẦN 2 - SHDC (An toàn giao thông đến trường)
  {
    id: 'hdtn-g1-w2-shdc',
    fileId: 'file-hdtn-tuan2-shdc',
    grade: 1,
    schoolYear: '2024-2025',
    week: 2,
    subject: 'Hoạt động trải nghiệm',
    hdtnType: 'SHDC',
    themeTitle: 'Chủ đề 2: An toàn trường học',
    activityTitle: 'Sinh hoạt dưới cờ: Tuyên truyền An toàn giao thông cổng trường',
    periodsCount: 1,
    periodPPCT: 4,
    duration: '35 phút',
    learningOutcomes: 'Nhận biết quy tắc đội mũ bảo hiểm khi ngồi trên xe máy và đi bộ đúng phần đường quy định.',
    teachingEquipment: 'Mũ bảo hiểm chuẩn, tranh biển báo giao thông.',
    activityProcedure: 'Chào cờ nghiêm trang → Tuyên truyền kĩ năng đội mũ bảo hiểm đúng cách → Trò chơi đố vui biển báo → Nhận xét dặn dò.',
    status: 'approved',
    version: 1,
    fileName: 'TUẦN 2 SHDC ATGT.docx',
    fileHash: 'b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3',
    uploadedAt: '2024-09-12T07:00:00.000Z',
    approvedAt: '2024-09-12T08:00:00.000Z',
    approvedBy: 'Quản trị viên Chuyên môn',
  },

  // LỚP 1 - TUẦN 2 - HĐGDTCĐ (Giữ sạch đôi tay)
  {
    id: 'hdtn-g1-w2-hdgdtcd',
    fileId: 'file-hdtn-tuan1-7',
    grade: 1,
    schoolYear: '2024-2025',
    week: 2,
    subject: 'Hoạt động trải nghiệm',
    hdtnType: 'HĐGDTCĐ',
    themeTitle: 'Chủ đề 2: Giữ gìn vệ sinh cá nhân',
    activityTitle: 'Hoạt động giáo dục theo chủ đề: Em giữ sạch đôi tay',
    periodsCount: 1,
    periodPPCT: 5,
    duration: '35 phút',
    learningOutcomes: 'Học sinh biết 6 bước rửa tay bằng xà phòng, có thói quen rửa tay trước khi ăn và sau khi đi vệ sinh.',
    teachingEquipment: 'Xà phòng rửa tay, chậu nước, bài hát "Vũ điệu rửa tay".',
    activityProcedure: 'Khởi động nhảy theo bài hát → Quan sát hình ảnh vi khuẩn trên tay → GV hướng dẫn 6 bước rửa tay chuẩn Ministry of Health → Học sinh thực hành cá nhân tại chậu rửa → Nhận xét tuyên dương.',
    status: 'approved',
    version: 1,
    fileName: 'TUẦN 1(7).docx',
    fileHash: 'c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
    uploadedAt: '2024-09-12T07:00:00.000Z',
    approvedAt: '2024-09-12T08:00:00.000Z',
    approvedBy: 'Quản trị viên Chuyên môn',
  },

  // LỚP 1 - TUẦN 2 - SHL (Thói quen gọn gàng ngăn nắp)
  {
    id: 'hdtn-g1-w2-shl',
    fileId: 'file-hdtn-tuan2-shl',
    grade: 1,
    schoolYear: '2024-2025',
    week: 2,
    subject: 'Hoạt động trải nghiệm',
    hdtnType: 'SHL',
    themeTitle: 'Chủ đề 2: Thói quen ngăn nắp',
    activityTitle: 'Sinh hoạt lớp: Sơ kết tuần 2 & Rèn thói quen sắp xếp góc học tập',
    periodsCount: 1,
    periodPPCT: 6,
    duration: '35 phút',
    learningOutcomes: 'Đánh giá việc chấp hành nề nếp tuần 2, hướng dẫn học sinh cách gấp áo khoác và xếp cặp sách gọn gàng.',
    teachingEquipment: 'Cặp sách, sách vở mẫu, hoa điểm tốt.',
    activityProcedure: 'Sơ kết hoạt động tuần 2 → Tuyên dương tổ học tập xuất sắc → GV hướng dẫn thực hành xếp cặp sách cá nhân → Đăng ký thi đua tuần 3.',
    status: 'approved',
    version: 1,
    fileName: 'TUẦN 2 SHL Ngan Nap.docx',
    fileHash: 'd4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5',
    uploadedAt: '2024-09-12T07:00:00.000Z',
    approvedAt: '2024-09-12T08:00:00.000Z',
    approvedBy: 'Quản trị viên Chuyên môn',
  },
];
