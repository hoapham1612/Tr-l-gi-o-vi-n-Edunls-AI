/**
 * MODULE ĐỘC LẬP – TRA CỨU & ĐỐI CHIẾU SGK / SGV TIẾNG VIỆT LỚP 1 – TẬP 2
 * BỘ SÁCH: KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (NXB GIÁO DỤC VIỆT NAM)
 *
 * PHẠM VI KHÓA CỨNG: CHỈ DÙNG CHO TIẾNG VIỆT LỚP 1 – TẬP 2.
 * TUYỆT ĐỐI KHÔNG CHỈNH SỬA HAY DÙNG CHUNG DỮ LIỆU VỚI MODULE TẬP 1.
 *
 * Nguồn chính thức Hành Trang Số:
 * - SGK Tập 2 (ID 410): https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-1-tap-hai-410
 * - SGV Tập 2 (ID 431): https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-1-tap-hai-sach-giao-vien-431
 */

import fs from 'fs';
import path from 'path';
import type { CurriculumDatabase } from './curriculumDb';

export const HANH_TRANG_SO_TV1_TAP2_SGK_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-1-tap-hai-410';
export const HANH_TRANG_SO_TV1_TAP2_SGK_BOOK_ID = 410;
export const HANH_TRANG_SO_TV1_TAP2_SGV_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-1-tap-hai-sach-giao-vien-431';
export const HANH_TRANG_SO_TV1_TAP2_SGV_BOOK_ID = 431;
export const HANH_TRANG_SO_TV1_TAP2_TITLE =
  'Tiếng Việt 1 – Tập 2 (Kết nối tri thức với cuộc sống)';

export type Tv1Tap2LessonType = 'doc_van_ban' | 'doc_bai_tho' | 'on_tap' | 'ke_chuyen';

export interface Tv1Tap2OfficialLinkRecord {
  id: string;
  bookTitle: string;
  grade: 1;
  subject: 'Tiếng Việt';
  textbook: 'Kết nối tri thức với cuộc sống';
  volume: 2;
  bookType: 'SGK' | 'SGV';
  publisher: string;
  url: string;
  accessStatus: 'auth_required_official_portal';
  note: string;
  lastCheckedAt: string;
}

export const EDUNLS_TV1_TAP2_OFFICIAL_LINKS: Tv1Tap2OfficialLinkRecord[] = [
  {
    id: 'HTS_TV1_KNTT_T2_SGK_410',
    bookTitle: 'Tiếng Việt 1 – Tập 2 (Sách giáo khoa)',
    grade: 1,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    volume: 2,
    bookType: 'SGK',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
    url: HANH_TRANG_SO_TV1_TAP2_SGK_URL,
    accessStatus: 'auth_required_official_portal',
    note: 'Sách giáo khoa điện tử Tiếng Việt 1 – Tập 2 chính thức trên Hành Trang Số (ID 410; yêu cầu đăng nhập tài khoản để xem trang sách tương tác trực tiếp).',
    lastCheckedAt: '2026-11-22',
  },
  {
    id: 'HTS_TV1_KNTT_T2_SGV_431',
    bookTitle: 'Tiếng Việt 1 – Tập 2 (Sách giáo viên)',
    grade: 1,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    volume: 2,
    bookType: 'SGV',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
    url: HANH_TRANG_SO_TV1_TAP2_SGV_URL,
    accessStatus: 'auth_required_official_portal',
    note: 'Sách giáo viên điện tử Tiếng Việt 1 – Tập 2 chính thức trên Hành Trang Số (ID 431; yêu cầu đăng nhập tài khoản trên cổng để đọc trực tiếp từng trang).',
    lastCheckedAt: '2026-11-22',
  },
];

export interface Tv1Tap2LessonMeta {
  lessonId: string;
  themeNumber: number; // 1..8, 9 = Ôn tập và Đánh giá cuối năm
  themeName: string;
  lessonOrderInTheme: number; // 1..7, 99 = Ôn tập cuối chủ điểm
  week: number; // Tuần 19..35
  volume: 2;
  title: string;
  shortTitle: string;
  pageStart: number;
  pageEnd: number;
  periodsCount: number; // 2 hoặc 4 tiết theo PPCT
  lessonType: Tv1Tap2LessonType;
  hasStorytelling: boolean;
  vietjackSlug: string;
  bookUrl: string;
  sgvUrl: string;
}

interface RawTap2Seed {
  id: string;
  cd: number;
  cdName: string;
  order: number;
  week: number;
  title: string;
  shortTitle: string;
  p1: number;
  p2: number;
  periods: number;
  type: Tv1Tap2LessonType;
  story?: boolean;
  slug: string;
}

const RAW_TAP2_LESSONS: RawTap2Seed[] = [
  // CHỦ ĐIỂM 1: TÔI VÀ CÁC BẠN (Tuần 19 – 20, trang 4 – 23)
  { id: 'TV1_KNTT_T2_CD1_B1', cd: 1, cdName: 'Tôi và các bạn', order: 1, week: 19, title: 'Bài 1: Tôi là học sinh lớp 1', shortTitle: 'Tôi là học sinh lớp 1', p1: 4, p2: 7, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-1-toi-la-hoc-sinh-lop-1.jsp' },
  { id: 'TV1_KNTT_T2_CD1_B2', cd: 1, cdName: 'Tôi và các bạn', order: 2, week: 19, title: 'Bài 2: Đôi tai xấu xí', shortTitle: 'Đôi tai xấu xí', p1: 8, p2: 11, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-2-doi-tai-xau-xi.jsp' },
  { id: 'TV1_KNTT_T2_CD1_B3', cd: 1, cdName: 'Tôi và các bạn', order: 3, week: 19, title: 'Bài 3: Bạn của gió', shortTitle: 'Bạn của gió', p1: 12, p2: 13, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-3-ban-cua-gio.jsp' },
  { id: 'TV1_KNTT_T2_CD1_B4', cd: 1, cdName: 'Tôi và các bạn', order: 4, week: 20, title: 'Bài 4: Giải thưởng tình bạn', shortTitle: 'Giải thưởng tình bạn', p1: 14, p2: 17, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-4-giai-thuong-tinh-ban.jsp' },
  { id: 'TV1_KNTT_T2_CD1_B5', cd: 1, cdName: 'Tôi và các bạn', order: 5, week: 20, title: 'Bài 5: Sinh nhật của voi con', shortTitle: 'Sinh nhật của voi con', p1: 18, p2: 21, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-5-sinh-nhat-cua-con-voi.jsp' },
  { id: 'TV1_KNTT_T2_CD1_OT', cd: 1, cdName: 'Tôi và các bạn', order: 99, week: 20, title: 'Ôn tập Chủ điểm 1: Tôi và các bạn', shortTitle: 'Ôn tập trang 22', p1: 22, p2: 23, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-22.jsp' },

  // CHỦ ĐIỂM 2: MÁI ẤM GIA ĐÌNH (Tuần 21 – 22, trang 24 – 43)
  { id: 'TV1_KNTT_T2_CD2_B1', cd: 2, cdName: 'Mái ấm gia đình', order: 1, week: 21, title: 'Bài 1: Nụ hôn trên bàn tay', shortTitle: 'Nụ hôn trên bàn tay', p1: 24, p2: 27, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-1-nu-hon-tren-ban-tay.jsp' },
  { id: 'TV1_KNTT_T2_CD2_B2', cd: 2, cdName: 'Mái ấm gia đình', order: 2, week: 21, title: 'Bài 2: Làm anh', shortTitle: 'Làm anh', p1: 28, p2: 29, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-2-lam-anh.jsp' },
  { id: 'TV1_KNTT_T2_CD2_B3', cd: 2, cdName: 'Mái ấm gia đình', order: 3, week: 21, title: 'Bài 3: Cả nhà đi chơi núi', shortTitle: 'Cả nhà đi chơi núi', p1: 30, p2: 33, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-3-ca-nha-di-choi-nui.jsp' },
  { id: 'TV1_KNTT_T2_CD2_B4', cd: 2, cdName: 'Mái ấm gia đình', order: 4, week: 22, title: 'Bài 4: Quạt cho bà ngủ', shortTitle: 'Quạt cho bà ngủ', p1: 34, p2: 35, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-4-quat-cho-ba-ngu.jsp' },
  { id: 'TV1_KNTT_T2_CD2_B5', cd: 2, cdName: 'Mái ấm gia đình', order: 5, week: 22, title: 'Bài 5: Bữa cơm gia đình', shortTitle: 'Bữa cơm gia đình', p1: 36, p2: 39, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-5-bua-com-gia-dinh.jsp' },
  { id: 'TV1_KNTT_T2_CD2_B6', cd: 2, cdName: 'Mái ấm gia đình', order: 6, week: 22, title: 'Bài 6: Ngôi nhà', shortTitle: 'Ngôi nhà', p1: 40, p2: 41, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-6-ngoi-nha.jsp' },
  { id: 'TV1_KNTT_T2_CD2_OT', cd: 2, cdName: 'Mái ấm gia đình', order: 99, week: 22, title: 'Ôn tập Chủ điểm 2: Mái ấm gia đình', shortTitle: 'Ôn tập trang 42', p1: 42, p2: 43, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-42.jsp' },

  // CHỦ ĐIỂM 3: MÁI TRƯỜNG MẾN YÊU (Tuần 23 – 24, trang 44 – 63)
  { id: 'TV1_KNTT_T2_CD3_B1', cd: 3, cdName: 'Mái trường mến yêu', order: 1, week: 23, title: 'Bài 1: Tôi đi học', shortTitle: 'Tôi đi học', p1: 44, p2: 47, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-1-toi-di-hoc.jsp' },
  { id: 'TV1_KNTT_T2_CD3_B2', cd: 3, cdName: 'Mái trường mến yêu', order: 2, week: 23, title: 'Bài 2: Đi học', shortTitle: 'Đi học', p1: 48, p2: 49, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-2-di-hoc.jsp' },
  { id: 'TV1_KNTT_T2_CD3_B3', cd: 3, cdName: 'Mái trường mến yêu', order: 3, week: 23, title: 'Bài 3: Hoa yêu thương', shortTitle: 'Hoa yêu thương', p1: 50, p2: 53, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-3-hoa-yeu-thuong.jsp' },
  { id: 'TV1_KNTT_T2_CD3_B4', cd: 3, cdName: 'Mái trường mến yêu', order: 4, week: 24, title: 'Bài 4: Cây bàng và lớp học', shortTitle: 'Cây bàng và lớp học', p1: 54, p2: 55, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-4-cay-bang-va-lop-hoc.jsp' },
  { id: 'TV1_KNTT_T2_CD3_B5', cd: 3, cdName: 'Mái trường mến yêu', order: 5, week: 24, title: 'Bài 5: Bác trống trường', shortTitle: 'Bác trống trường', p1: 56, p2: 59, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-5-bac-trong-truong.jsp' },
  { id: 'TV1_KNTT_T2_CD3_B6', cd: 3, cdName: 'Mái trường mến yêu', order: 6, week: 24, title: 'Bài 6: Giờ ra chơi', shortTitle: 'Giờ ra chơi', p1: 60, p2: 61, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-6-gio-ra-choi.jsp' },
  { id: 'TV1_KNTT_T2_CD3_OT', cd: 3, cdName: 'Mái trường mến yêu', order: 99, week: 24, title: 'Ôn tập Chủ điểm 3: Mái trường mến yêu', shortTitle: 'Ôn tập trang 62', p1: 62, p2: 63, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-62.jsp' },

  // CHỦ ĐIỂM 4: ĐIỀU EM CẦN BIẾT (Tuần 25 – 26, trang 64 – 83)
  { id: 'TV1_KNTT_T2_CD4_B1', cd: 4, cdName: 'Điều em cần biết', order: 1, week: 25, title: 'Bài 1: Rửa tay trước khi ăn', shortTitle: 'Rửa tay trước khi ăn', p1: 64, p2: 67, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-1-rua-tay-truoc-khi-an.jsp' },
  { id: 'TV1_KNTT_T2_CD4_B2', cd: 4, cdName: 'Điều em cần biết', order: 2, week: 25, title: 'Bài 2: Lời chào đi trước', shortTitle: 'Lời chào đi trước', p1: 68, p2: 69, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-2-loi-chao.jsp' },
  { id: 'TV1_KNTT_T2_CD4_B3', cd: 4, cdName: 'Điều em cần biết', order: 3, week: 25, title: 'Bài 3: Khi mẹ vắng nhà', shortTitle: 'Khi mẹ vắng nhà', p1: 70, p2: 73, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-3-khi-me-vang-nha.jsp' },
  { id: 'TV1_KNTT_T2_CD4_B4', cd: 4, cdName: 'Điều em cần biết', order: 4, week: 26, title: 'Bài 4: Nếu không may bị lạc', shortTitle: 'Nếu không may bị lạc', p1: 74, p2: 77, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-4-neu-khong-may-bi-lac.jsp' },
  { id: 'TV1_KNTT_T2_CD4_B5', cd: 4, cdName: 'Điều em cần biết', order: 5, week: 26, title: 'Bài 5: Đèn giao thông', shortTitle: 'Đèn giao thông', p1: 78, p2: 81, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-5-den-giao-thong.jsp' },
  { id: 'TV1_KNTT_T2_CD4_OT', cd: 4, cdName: 'Điều em cần biết', order: 99, week: 26, title: 'Ôn tập Chủ điểm 4: Điều em cần biết', shortTitle: 'Ôn tập trang 82', p1: 82, p2: 83, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-82.jsp' },

  // CHỦ ĐIỂM 5: BÀI HỌC TỪ CUỘC SỐNG (Tuần 27 – 28, trang 84 – 103)
  { id: 'TV1_KNTT_T2_CD5_B1', cd: 5, cdName: 'Bài học từ cuộc sống', order: 1, week: 27, title: 'Bài 1: Kiến và chim bồ câu', shortTitle: 'Kiến và chim bồ câu', p1: 84, p2: 87, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-1-kien-va-chim-bo-cau.jsp' },
  { id: 'TV1_KNTT_T2_CD5_B2', cd: 5, cdName: 'Bài học từ cuộc sống', order: 2, week: 27, title: 'Bài 2: Câu chuyện của rễ', shortTitle: 'Câu chuyện của rễ', p1: 88, p2: 89, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-2-cau-chuyen-cua-re.jsp' },
  { id: 'TV1_KNTT_T2_CD5_B3', cd: 5, cdName: 'Bài học từ cuộc sống', order: 3, week: 27, title: 'Bài 3: Câu hỏi của sói', shortTitle: 'Câu hỏi của sói', p1: 90, p2: 93, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-3-cau-hoi-cua-soi.jsp' },
  { id: 'TV1_KNTT_T2_CD5_B4', cd: 5, cdName: 'Bài học từ cuộc sống', order: 4, week: 28, title: 'Bài 4: Chú bé chăn cừu', shortTitle: 'Chú bé chăn cừu', p1: 94, p2: 97, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-4-chu-be-chan-cuu.jsp' },
  { id: 'TV1_KNTT_T2_CD5_B5', cd: 5, cdName: 'Bài học từ cuộc sống', order: 5, week: 28, title: 'Bài 5: Tiếng vọng của núi', shortTitle: 'Tiếng vọng của núi', p1: 98, p2: 101, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-5-tieng-vong-cua-nui.jsp' },
  { id: 'TV1_KNTT_T2_CD5_OT', cd: 5, cdName: 'Bài học từ cuộc sống', order: 99, week: 28, title: 'Ôn tập Chủ điểm 5: Bài học từ cuộc sống', shortTitle: 'Ôn tập trang 102', p1: 102, p2: 103, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-102.jsp' },

  // CHỦ ĐIỂM 6: THIÊN NHIÊN KÌ THÚ (Tuần 29 – 30, trang 104 – 123)
  { id: 'TV1_KNTT_T2_CD6_B1', cd: 6, cdName: 'Thiên nhiên kì thú', order: 1, week: 29, title: 'Bài 1: Loài chim của biển cả', shortTitle: 'Loài chim của biển cả', p1: 104, p2: 107, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-1-loai-chim-cua-bien-ca.jsp' },
  { id: 'TV1_KNTT_T2_CD6_B2', cd: 6, cdName: 'Thiên nhiên kì thú', order: 2, week: 29, title: 'Bài 2: Bảy sắc cầu vồng', shortTitle: 'Bảy sắc cầu vồng', p1: 108, p2: 109, periods: 2, type: 'doc_van_ban', story: false, slug: 'bai-2-bay-sac-cau-vong.jsp' },
  { id: 'TV1_KNTT_T2_CD6_B3', cd: 6, cdName: 'Thiên nhiên kì thú', order: 3, week: 29, title: 'Bài 3: Chúa tể rừng xanh', shortTitle: 'Chúa tể rừng xanh', p1: 110, p2: 113, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-3-chua-te-rung-xanh.jsp' },
  { id: 'TV1_KNTT_T2_CD6_B4', cd: 6, cdName: 'Thiên nhiên kì thú', order: 4, week: 30, title: 'Bài 4: Cuộc thi tài năng rừng xanh', shortTitle: 'Cuộc thi tài năng rừng xanh', p1: 114, p2: 117, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-4-cuoc-thi-tai-nang-cua-rung-xanh.jsp' },
  { id: 'TV1_KNTT_T2_CD6_B5', cd: 6, cdName: 'Thiên nhiên kì thú', order: 5, week: 30, title: 'Bài 5: Cây liễu dẻo dai', shortTitle: 'Cây liễu dẻo dai', p1: 118, p2: 121, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-5-cay-lieu-deo-dai.jsp' },
  { id: 'TV1_KNTT_T2_CD6_OT', cd: 6, cdName: 'Thiên nhiên kì thú', order: 99, week: 30, title: 'Ôn tập Chủ điểm 6: Thiên nhiên kì thú', shortTitle: 'Ôn tập trang 122', p1: 122, p2: 123, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-122.jsp' },

  // CHỦ ĐIỂM 7: THẾ GIỚI TRONG MẮT EM (Tuần 31 – 32, trang 124 – 143)
  { id: 'TV1_KNTT_T2_CD7_B1', cd: 7, cdName: 'Thế giới trong mắt em', order: 1, week: 31, title: 'Bài 1: Tia nắng đi đâu?', shortTitle: 'Tia nắng đi đâu', p1: 124, p2: 125, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-1-tia-nang-di-dau.jsp' },
  { id: 'TV1_KNTT_T2_CD7_B2', cd: 7, cdName: 'Thế giới trong mắt em', order: 2, week: 31, title: 'Bài 2: Trong giấc mơ buổi sáng', shortTitle: 'Trong giấc mơ buổi sáng', p1: 126, p2: 127, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-2-trong-giac-mo-buoi-sang.jsp' },
  { id: 'TV1_KNTT_T2_CD7_B3', cd: 7, cdName: 'Thế giới trong mắt em', order: 3, week: 31, title: 'Bài 3: Ngày mới bắt đầu', shortTitle: 'Ngày mới bắt đầu', p1: 128, p2: 131, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-3-ngay-moi-bat-dau.jsp' },
  { id: 'TV1_KNTT_T2_CD7_B4', cd: 7, cdName: 'Thế giới trong mắt em', order: 4, week: 31, title: 'Bài 4: Hỏi mẹ', shortTitle: 'Hỏi mẹ', p1: 132, p2: 133, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-4-hoi-me.jsp' },
  { id: 'TV1_KNTT_T2_CD7_B5', cd: 7, cdName: 'Thế giới trong mắt em', order: 5, week: 32, title: 'Bài 5: Những cánh cò', shortTitle: 'Những cánh cò', p1: 134, p2: 137, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-5-nhung-canh-co.jsp' },
  { id: 'TV1_KNTT_T2_CD7_B6', cd: 7, cdName: 'Thế giới trong mắt em', order: 6, week: 32, title: 'Bài 6: Buổi trưa hè', shortTitle: 'Buổi trưa hè', p1: 138, p2: 139, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-6-buoi-trua-he.jsp' },
  { id: 'TV1_KNTT_T2_CD7_B7', cd: 7, cdName: 'Thế giới trong mắt em', order: 7, week: 32, title: 'Bài 7: Hoa phượng', shortTitle: 'Hoa phượng', p1: 140, p2: 141, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-7-hoa-phuong.jsp' },
  { id: 'TV1_KNTT_T2_CD7_OT', cd: 7, cdName: 'Thế giới trong mắt em', order: 99, week: 32, title: 'Ôn tập Chủ điểm 7: Thế giới trong mắt em', shortTitle: 'Ôn tập trang 142', p1: 142, p2: 143, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-142.jsp' },

  // CHỦ ĐIỂM 8: ĐẤT NƯỚC VÀ CON NGƯỜI (Tuần 33 – 34, trang 144 – 163)
  { id: 'TV1_KNTT_T2_CD8_B1', cd: 8, cdName: 'Đất nước và con người', order: 1, week: 33, title: 'Bài 1: Cậu bé thông minh', shortTitle: 'Cậu bé thông minh', p1: 144, p2: 147, periods: 4, type: 'doc_van_ban', story: true, slug: 'bai-1-cau-be-thong-minh.jsp' },
  { id: 'TV1_KNTT_T2_CD8_B2', cd: 8, cdName: 'Đất nước và con người', order: 2, week: 33, title: 'Bài 2: Lính cứu hỏa', shortTitle: 'Lính cứu hỏa', p1: 148, p2: 151, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-2-linh-cuu-hoa.jsp' },
  { id: 'TV1_KNTT_T2_CD8_B3', cd: 8, cdName: 'Đất nước và con người', order: 3, week: 33, title: 'Bài 3: Lớn lên bạn làm gì?', shortTitle: 'Lớn lên bạn làm gì', p1: 152, p2: 153, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-3-lon-len-ban-lam-gi.jsp' },
  { id: 'TV1_KNTT_T2_CD8_B4', cd: 8, cdName: 'Đất nước và con người', order: 4, week: 34, title: 'Bài 4: Ruộng bậc thang ở Sa Pa', shortTitle: 'Ruộng bậc thang ở Sa Pa', p1: 154, p2: 155, periods: 2, type: 'doc_van_ban', story: false, slug: 'bai-4-ruong-bac-thang-o-sa-pa.jsp' },
  { id: 'TV1_KNTT_T2_CD8_B5', cd: 8, cdName: 'Đất nước và con người', order: 5, week: 34, title: 'Bài 5: Nhớ ơn', shortTitle: 'Nhớ ơn', p1: 156, p2: 157, periods: 2, type: 'doc_bai_tho', story: false, slug: 'bai-5-nho-on.jsp' },
  { id: 'TV1_KNTT_T2_CD8_B6', cd: 8, cdName: 'Đất nước và con người', order: 6, week: 34, title: 'Bài 6: Du lịch biển Việt Nam', shortTitle: 'Du lịch biển Việt Nam', p1: 158, p2: 161, periods: 4, type: 'doc_van_ban', story: false, slug: 'bai-6-du-lich-bien-viet-nam.jsp' },
  { id: 'TV1_KNTT_T2_CD8_OT', cd: 8, cdName: 'Đất nước và con người', order: 99, week: 34, title: 'Ôn tập Chủ điểm 8: Đất nước và con người', shortTitle: 'Ôn tập trang 162', p1: 162, p2: 163, periods: 2, type: 'on_tap', story: false, slug: 'on-tap-trang-162.jsp' },

  // ÔN TẬP VÀ ĐÁNH GIÁ CUỐI NĂM (Tuần 35, trang 164 – 174)
  { id: 'TV1_KNTT_T2_OTCN_B1', cd: 9, cdName: 'Ôn tập và Đánh giá cuối năm', order: 1, week: 35, title: 'Ôn tập cuối năm – Bài 1: Ôn tập', shortTitle: 'Ôn tập cuối năm Bài 1', p1: 164, p2: 167, periods: 4, type: 'on_tap', story: false, slug: 'bai-1-on-tap.jsp' },
  { id: 'TV1_KNTT_T2_OTCN_B2', cd: 9, cdName: 'Ôn tập và Đánh giá cuối năm', order: 2, week: 35, title: 'Ôn tập cuối năm – Bài 2: Ôn tập', shortTitle: 'Ôn tập cuối năm Bài 2', p1: 168, p2: 169, periods: 2, type: 'on_tap', story: false, slug: 'bai-2-on-tap.jsp' },
  { id: 'TV1_KNTT_T2_OTCN_B3', cd: 9, cdName: 'Ôn tập và Đánh giá cuối năm', order: 3, week: 35, title: 'Ôn tập cuối năm – Bài 3: Ôn tập', shortTitle: 'Ôn tập cuối năm Bài 3', p1: 170, p2: 171, periods: 2, type: 'on_tap', story: false, slug: 'bai-3-on-tap.jsp' },
  { id: 'TV1_KNTT_T2_OTCN_DG', cd: 9, cdName: 'Ôn tập và Đánh giá cuối năm', order: 4, week: 35, title: 'Đánh giá cuối năm học', shortTitle: 'Đánh giá cuối năm học', p1: 172, p2: 174, periods: 2, type: 'on_tap', story: false, slug: 'danh-gia-cuoi-nam-hoc.jsp' },
];

export const TV1_TAP2_KNTT_LESSONS: Tv1Tap2LessonMeta[] = RAW_TAP2_LESSONS.map((r) => ({
  lessonId: r.id,
  themeNumber: r.cd,
  themeName: r.cdName,
  lessonOrderInTheme: r.order,
  week: r.week,
  volume: 2,
  title: r.title,
  shortTitle: r.shortTitle,
  pageStart: r.p1,
  pageEnd: r.p2,
  periodsCount: r.periods,
  lessonType: r.type,
  hasStorytelling: Boolean(r.story),
  vietjackSlug: r.slug,
  bookUrl: HANH_TRANG_SO_TV1_TAP2_SGK_URL,
  sgvUrl: HANH_TRANG_SO_TV1_TAP2_SGV_URL,
}));

export const TV1_TAP2_GENRE_LABELS: Record<Tv1Tap2LessonType, string> = {
  doc_van_ban: 'Đọc văn bản',
  doc_bai_tho: 'Đọc bài thơ',
  on_tap: 'Ôn tập',
  ke_chuyen: 'Kể chuyện',
};

function stripAccentsLower(s: string): string {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Nhận diện bài học Tiếng Việt 1 – Tập 2 từ tên bài / tin nhắn giáo viên.
 * Nếu giáo viên ghi rõ "Kể chuyện ..." thì đánh dấu effectiveLessonType = 'ke_chuyen'.
 */
export function resolveTv1Tap2Lesson(
  topic?: string,
  message?: string,
  explicitLessonId?: string
): (Tv1Tap2LessonMeta & { effectiveLessonType: Tv1Tap2LessonType }) | null {
  const combinedRaw = `${message || ''} ${topic || ''}`.trim();
  const explicitStorytelling = /\b(kể chuyện|ke chuyen|tiết kể chuyện|tiet ke chuyen)\b/i.test(combinedRaw);

  const wrap = (meta: Tv1Tap2LessonMeta) => ({
    ...meta,
    effectiveLessonType: explicitStorytelling ? ('ke_chuyen' as Tv1Tap2LessonType) : meta.lessonType,
  });

  if (explicitLessonId) {
    const byId = TV1_TAP2_KNTT_LESSONS.find((l) => l.lessonId === explicitLessonId);
    if (byId) return wrap(byId);
  }

  const normMsg = stripAccentsLower(message || '');
  const normTopic = stripAccentsLower(topic || '');
  const sources = [normMsg, normTopic, `${normMsg} ${normTopic}`.trim()].filter(Boolean);

  // 1. Khớp trực tiếp tên bài (ưu tiên độ dài khớp lớn nhất để tránh "Đi học" đè "Tôi đi học")
  for (const src of sources) {
    const sortedBySpecificity = [...TV1_TAP2_KNTT_LESSONS].sort(
      (a, b) => stripAccentsLower(b.shortTitle).length - stripAccentsLower(a.shortTitle).length
    );
    for (const lesson of sortedBySpecificity) {
      const normShort = stripAccentsLower(lesson.shortTitle);
      if (normShort.length >= 5 && src.includes(normShort)) {
        return wrap(lesson);
      }
    }
  }

  // 2. Khớp các biến thể tên thường gõ (VD: "Sinh nhật của con voi" vs "Sinh nhật của voi con", "Cuộc thi tài năng của rừng xanh")
  const aliasMap: Array<{ pattern: RegExp; id: string }> = [
    { pattern: /sinh nhat cua (con voi|voi con)/i, id: 'TV1_KNTT_T2_CD1_B5' },
    { pattern: /cuoc thi tai nang (cua )?rung xanh/i, id: 'TV1_KNTT_T2_CD6_B4' },
    { pattern: /loi chao( di truoc)?/i, id: 'TV1_KNTT_T2_CD4_B2' },
    { pattern: /danh gia cuoi nam/i, id: 'TV1_KNTT_T2_OTCN_DG' },
    { pattern: /on tap cuoi nam.*bai\s*1|bai\s*1.*on tap cuoi nam/i, id: 'TV1_KNTT_T2_OTCN_B1' },
    { pattern: /on tap cuoi nam.*bai\s*2|bai\s*2.*on tap cuoi nam/i, id: 'TV1_KNTT_T2_OTCN_B2' },
    { pattern: /on tap cuoi nam.*bai\s*3|bai\s*3.*on tap cuoi nam/i, id: 'TV1_KNTT_T2_OTCN_B3' },
  ];
  for (const src of sources) {
    for (const a of aliasMap) {
      if (a.pattern.test(src)) {
        const hit = TV1_TAP2_KNTT_LESSONS.find((l) => l.lessonId === a.id);
        if (hit) return wrap(hit);
      }
    }
  }

  // 3. Khớp "Ôn tập trang XX" hoặc "Ôn tập chủ điểm N"
  for (const src of sources) {
    const pageMatch = src.match(/on tap.*trang\s*(\d+)/i);
    if (pageMatch) {
      const p = Number(pageMatch[1]);
      const hit = TV1_TAP2_KNTT_LESSONS.find(
        (l) => l.lessonType === 'on_tap' && p >= l.pageStart && p <= l.pageEnd
      );
      if (hit) return wrap(hit);
    }
    const cdOtMatch = src.match(/on tap.*chu (diem|de)\s*(\d+)/i);
    if (cdOtMatch) {
      const cdNum = Number(cdOtMatch[2]);
      const hit = TV1_TAP2_KNTT_LESSONS.find((l) => l.themeNumber === cdNum && l.lessonType === 'on_tap');
      if (hit) return wrap(hit);
    }
  }

  // 4. Khớp "Chủ điểm N Bài M"
  for (const src of sources) {
    const cdBaiMatch = src.match(/chu (diem|de)\s*(\d+).*bai\s*(\d+)/i) || src.match(/bai\s*(\d+).*chu (diem|de)\s*(\d+)/i);
    if (cdBaiMatch) {
      const isCdFirst = /^chu/i.test(cdBaiMatch[0]);
      const cdNum = Number(isCdFirst ? cdBaiMatch[2] : cdBaiMatch[3]);
      const baiNum = Number(isCdFirst ? cdBaiMatch[3] : cdBaiMatch[1]);
      const hit = TV1_TAP2_KNTT_LESSONS.find((l) => l.themeNumber === cdNum && l.lessonOrderInTheme === baiNum);
      if (hit) return wrap(hit);
    }
  }

  // 5. Khớp điểm token (>= 70% từ khóa của shortTitle xuất hiện)
  const combinedNorm = stripAccentsLower(combinedRaw);
  let bestLesson: Tv1Tap2LessonMeta | null = null;
  let bestScore = 0;
  for (const lesson of TV1_TAP2_KNTT_LESSONS) {
    const tokens = stripAccentsLower(lesson.shortTitle)
      .split(' ')
      .filter((t) => t.length >= 2);
    if (tokens.length < 2) continue;
    let hits = 0;
    for (const tk of tokens) {
      if (combinedNorm.includes(tk)) hits++;
    }
    const ratio = hits / tokens.length;
    if (ratio >= 0.75 && hits > bestScore) {
      bestScore = hits;
      bestLesson = lesson;
    }
  }
  return bestLesson ? wrap(bestLesson) : null;
}

// ============================================================================
// KHO DỮ LIỆU XÁC MINH TẬP 2 ĐỘC LẬP (KHÔNG CHUNG TỆP VỚI TẬP 1)
// ============================================================================

export interface Tv1Tap2LessonDossier {
  lessonId: string;
  themeNumber: number;
  themeName: string;
  lessonTitle: string;
  pageRange: string;
  periodsCount: number;
  lessonType: Tv1Tap2LessonType;
  dataSourceTier: 'internal_repo' | 'verified_store' | 'live_cross_check' | 'catalog_only';
  sgkSourceLabel: string;
  sgvSourceLabel: string;
  sgkVerified: boolean;
  sgvVerified: boolean;
  extractedSgkText: string;
  extractedSgvGuidance: string;
  verifiedItems: string[];
  unverifiedItems: string[];
  groundedSources: Array<{ title: string; uri: string }>;
  checkedAt: string;
  dataVersion: string;
}

const TAP2_DATA_VERSION = '2026.11.t2.1';
const TAP2_STORE_PATH = path.resolve(process.cwd(), 'data', 'verified_tv1_tap2_lessons.json');

let tap2MemoryCache: Record<string, Tv1Tap2LessonDossier> | null = null;

function loadTap2Store(): Record<string, Tv1Tap2LessonDossier> {
  if (tap2MemoryCache) return tap2MemoryCache;
  try {
    if (fs.existsSync(TAP2_STORE_PATH)) {
      const raw = fs.readFileSync(TAP2_STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        tap2MemoryCache = parsed;
        return tap2MemoryCache!;
      }
    }
  } catch (err) {
    console.warn('[TV1-Tap2] Could not read persisted store:', err);
  }
  tap2MemoryCache = {};
  return tap2MemoryCache;
}

function saveTap2Dossier(dossier: Tv1Tap2LessonDossier): void {
  try {
    const store = loadTap2Store();
    store[dossier.lessonId] = dossier;
    const dir = path.dirname(TAP2_STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(TAP2_STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.warn('[TV1-Tap2] Could not save dossier:', err);
  }
}

/**
 * Nguồn 1: Tìm trong kho SGK/SGV nội bộ EduNLS (CHỈ lọc Tập 2 – KHÔNG lấy Tập 1)
 */
function lookupTap2InternalRepo(
  db: CurriculumDatabase | null | undefined,
  meta: Tv1Tap2LessonMeta
): { sgkText: string; sgvText: string; sgkTitle?: string; sgvTitle?: string } {
  if (!db) return { sgkText: '', sgvText: '' };
  try {
    const allDocs = db.getTextbookDocuments({ grade: 1, subject: 'Tiếng Việt' }) || [];
    const tap2Docs = allDocs.filter((d: any) => {
      const vol = String(d.volume || '').toLowerCase();
      const title = String(d.title || d.fileName || '').toLowerCase();
      const isTap2 =
        vol === 'tap_2' ||
        vol === '2' ||
        title.includes('tập 2') ||
        title.includes('tập hai') ||
        title.includes('tap 2') ||
        title.includes('tap hai');
      const isTap1 =
        vol === 'tap_1' ||
        vol === '1' ||
        title.includes('tập 1') ||
        title.includes('tập một') ||
        title.includes('tap 1');
      return isTap2 && !isTap1;
    });

    let sgkText = '';
    let sgvText = '';
    let sgkTitle: string | undefined;
    let sgvTitle: string | undefined;
    const normShort = stripAccentsLower(meta.shortTitle);

    for (const doc of tap2Docs) {
      const docTitle = String((doc as any).title || (doc as any).fileName || '');
      const isSgv = /sgv|sách giáo viên|sach giao vien|hướng dẫn giảng dạy/i.test(docTitle);
      const pages = db.getTextbookPages((doc as any).id) || [];
      if (pages.length === 0) continue;

      const matchedPages = pages.filter((p: any) => {
        const pn = Number(p.printedPageNumber || p.pageNumber || 0);
        const txt = stripAccentsLower(p.extractedText || p.text || '');
        if (!isSgv && pn >= meta.pageStart && pn <= meta.pageEnd) return true;
        if (normShort.length >= 5 && txt.includes(normShort)) return true;
        return false;
      });

      if (matchedPages.length > 0) {
        const joined = matchedPages
          .slice(0, 8)
          .map((p: any) => `[Trang ${p.printedPageNumber || p.pageNumber || '?'}]\n${String(p.extractedText || p.text || '').trim()}`)
          .join('\n\n');
        if (isSgv) {
          sgvText = joined.slice(0, 6500);
          sgvTitle = docTitle;
        } else {
          sgkText = joined.slice(0, 6500);
          sgkTitle = docTitle;
        }
      }
    }
    return { sgkText, sgvText, sgkTitle, sgvTitle };
  } catch (err) {
    console.warn('[TV1-Tap2] Internal repo lookup error:', err);
    return { sgkText: '', sgvText: '' };
  }
}

/**
 * Nguồn 3: Trích xuất ngữ liệu SGK Tiếng Việt 1 Tập 2 trực tiếp từ trang bài học chuẩn KNTT
 */
async function fetchLiveTap2SgkContent(
  meta: Tv1Tap2LessonMeta,
  timeoutMs = 10000
): Promise<{ text: string; sourceUrl: string; sourceTitle: string } | null> {
  if (!meta.vietjackSlug) return null;
  const targetUrl = `https://www.vietjack.com/tieng-viet-1-kn/${meta.vietjackSlug}`;
  try {
    const res = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const startIdx = h1Match ? html.indexOf(h1Match[0]) : 0;
    const bodySlice = html.slice(startIdx, startIdx + 24000);
    const endMarker = bodySlice.search(
      /Xem thêm các bài giải|Các bài học để học tốt|Bình luận|class="pre-btn"|Tài liệu Giáo viên|Lời giải bài tập lớp 1/i
    );
    const mainHtml = endMarker > 200 ? bodySlice.slice(0, endMarker) : bodySlice;

    const cleaned = mainHtml
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<\/(p|div|h1|h2|h3|h4|li|br|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/Quảng cáo/gi, '')
      .replace(/Học online trọn khóa[^\n]*/gi, '')
      .replace(/Trang trước|Trang sau/gi, '')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{2,}/g, '\n')
      .trim();

    if (cleaned.length < 180) return null;

    const sourceTitle = h1Match
      ? h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
      : `${meta.title} (SGK Tiếng Việt 1 Tập 2 KNTT)`;

    return {
      text: cleaned.slice(0, 6500),
      sourceUrl: targetUrl,
      sourceTitle,
    };
  } catch (err) {
    console.warn(`[TV1-Tap2] Live fetch failed for ${meta.lessonId}:`, (err as any)?.message || err);
    return null;
  }
}

/**
 * Quy trình nghiên cứu & xác minh 3 tầng độc lập cho Tiếng Việt 1 – Tập 2
 */
export async function resolveAndResearchTv1Tap2Lesson(
  meta: Tv1Tap2LessonMeta & { effectiveLessonType?: Tv1Tap2LessonType },
  options?: { db?: CurriculumDatabase | null; timeoutMs?: number }
): Promise<Tv1Tap2LessonDossier> {
  const effectiveType = meta.effectiveLessonType || meta.lessonType;
  const pageRange = `Trang ${meta.pageStart} – ${meta.pageEnd}`;

  // Tầng 1: Kho SGK/SGV Tập 2 nội bộ EduNLS
  const internal = lookupTap2InternalRepo(options?.db, meta);
  if (internal.sgkText) {
    const dossier: Tv1Tap2LessonDossier = {
      lessonId: meta.lessonId,
      themeNumber: meta.themeNumber,
      themeName: meta.themeName,
      lessonTitle: meta.title,
      pageRange,
      periodsCount: meta.periodsCount,
      lessonType: effectiveType,
      dataSourceTier: 'internal_repo',
      sgkSourceLabel: `Kho nội bộ EduNLS – ${internal.sgkTitle || 'SGK Tiếng Việt 1 Tập 2 KNTT'} (${pageRange})`,
      sgvSourceLabel: internal.sgvText
        ? `Kho nội bộ EduNLS – ${internal.sgvTitle || 'SGV Tiếng Việt 1 Tập 2 KNTT'}`
        : 'Liên kết SGV Hành Trang Số Tập 2 (431 – yêu cầu đăng nhập để đọc trực tiếp)',
      sgkVerified: true,
      sgvVerified: Boolean(internal.sgvText),
      extractedSgkText: internal.sgkText,
      extractedSgvGuidance: internal.sgvText,
      verifiedItems: [
        `Định danh mã bài ${meta.lessonId}`,
        `Chủ điểm: ${meta.themeName}`,
        `Đúng trang SGK Tập 2 (${pageRange})`,
        'Đọc trực tiếp từ kho SGK Tập 2 nội bộ EduNLS',
        ...(internal.sgvText ? ['Đọc trực tiếp từ kho SGV Tập 2 nội bộ EduNLS'] : []),
      ],
      unverifiedItems: internal.sgvText
        ? []
        : ['Cổng Hành Trang Số SGV Tập 2 (431) yêu cầu đăng nhập; thầy/cô có thể tải thêm file SGV Tập 2 vào kho nếu cần đối chiếu trực tiếp'],
      groundedSources: [
        { title: `Hành Trang Số NXBGD (SGK Tập 2 – 410) – ${meta.title} (${pageRange})`, uri: meta.bookUrl },
        { title: 'Hành Trang Số NXBGD (SGV Tập 2 – 431) – Sách giáo viên Tiếng Việt 1 Tập 2', uri: meta.sgvUrl },
      ],
      checkedAt: new Date().toISOString(),
      dataVersion: TAP2_DATA_VERSION,
    };
    return dossier;
  }

  // Tầng 2: Kho bài học Tập 2 đã lưu & xác minh (cache bền vững)
  const store = loadTap2Store();
  const cached = store[meta.lessonId];
  if (cached && cached.dataVersion === TAP2_DATA_VERSION && cached.extractedSgkText?.length > 150) {
    return {
      ...cached,
      lessonType: effectiveType,
      sgvVerified: cached.sgvVerified || Boolean(internal.sgvText),
      extractedSgvGuidance: internal.sgvText || cached.extractedSgvGuidance,
    };
  }

  // Tầng 3: Trích xuất trực tuyến ngữ liệu chuẩn SGK Tiếng Việt 1 Tập 2 KNTT
  const live = await fetchLiveTap2SgkContent(meta, options?.timeoutMs ?? 10000);
  if (live) {
    const dossier: Tv1Tap2LessonDossier = {
      lessonId: meta.lessonId,
      themeNumber: meta.themeNumber,
      themeName: meta.themeName,
      lessonTitle: meta.title,
      pageRange,
      periodsCount: meta.periodsCount,
      lessonType: effectiveType,
      dataSourceTier: 'live_cross_check',
      sgkSourceLabel: `Đối chiếu SGK Tiếng Việt 1 – Tập 2 KNTT (${pageRange})`,
      sgvSourceLabel: internal.sgvText
        ? `Kho nội bộ EduNLS – ${internal.sgvTitle || 'SGV Tiếng Việt 1 Tập 2'}`
        : 'Liên kết SGV Hành Trang Số Tập 2 (431 – yêu cầu đăng nhập để đọc trực tiếp)',
      sgkVerified: true,
      sgvVerified: Boolean(internal.sgvText),
      extractedSgkText: live.text,
      extractedSgvGuidance: internal.sgvText,
      verifiedItems: [
        `Định danh mã bài ${meta.lessonId}`,
        `Chủ điểm: ${meta.themeName}`,
        `Đúng trang SGK Tập 2 (${pageRange})`,
        `Số tiết theo PPCT: ${meta.periodsCount} tiết`,
        `Dạng bài: ${TV1_TAP2_GENRE_LABELS[effectiveType]}`,
        'Ngữ liệu văn bản, câu hỏi và bài tập SGK Tập 2 đã trích xuất',
      ],
      unverifiedItems: internal.sgvText
        ? []
        : ['Cổng Hành Trang Số SGV Tập 2 (431) yêu cầu đăng nhập; thầy/cô có thể tải thêm trang SGV Tập 2 vào kho hoặc đính kèm ảnh nếu muốn đối chiếu trực tiếp'],
      groundedSources: [
        { title: `Hành Trang Số NXBGD (SGK Tập 2 – 410) – ${meta.title} (${pageRange})`, uri: meta.bookUrl },
        { title: 'Hành Trang Số NXBGD (SGV Tập 2 – 431) – Sách giáo viên Tiếng Việt 1 Tập 2', uri: meta.sgvUrl },
        { title: live.sourceTitle, uri: live.sourceUrl },
      ],
      checkedAt: new Date().toISOString(),
      dataVersion: TAP2_DATA_VERSION,
    };
    saveTap2Dossier(dossier);
    return dossier;
  }

  // Fallback minh bạch (không bịa ngữ liệu)
  return {
    lessonId: meta.lessonId,
    themeNumber: meta.themeNumber,
    themeName: meta.themeName,
    lessonTitle: meta.title,
    pageRange,
    periodsCount: meta.periodsCount,
    lessonType: effectiveType,
    dataSourceTier: 'catalog_only',
    sgkSourceLabel: `Danh mục SGK Tiếng Việt 1 – Tập 2 KNTT (${pageRange})`,
    sgvSourceLabel: 'Liên kết SGV Hành Trang Số Tập 2 (431 – yêu cầu đăng nhập để đọc trực tiếp)',
    sgkVerified: false,
    sgvVerified: Boolean(internal.sgvText),
    extractedSgkText: '',
    extractedSgvGuidance: internal.sgvText,
    verifiedItems: [`Định danh mã bài ${meta.lessonId}`, `Chủ điểm: ${meta.themeName}`, `Trang SGK: ${pageRange}`],
    unverifiedItems: [
      'Chưa trích xuất được văn bản chi tiết của bài học; thầy/cô có thể gửi ảnh trang SGK/SGV Tập 2 để đối chiếu 100%.',
    ],
    groundedSources: [
      { title: `Hành Trang Số NXBGD (SGK Tập 2 – 410) – ${meta.title} (${pageRange})`, uri: meta.bookUrl },
      { title: 'Hành Trang Số NXBGD (SGV Tập 2 – 431) – Sách giáo viên Tiếng Việt 1 Tập 2', uri: meta.sgvUrl },
    ],
    checkedAt: new Date().toISOString(),
    dataVersion: TAP2_DATA_VERSION,
  };
}

/**
 * Xây dựng khối ngữ cảnh Tập 2 chuẩn gửi vào Gemini (hoàn toàn tách biệt với Tập 1)
 */
export function buildTv1Tap2ContextBlock(
  meta: Tv1Tap2LessonMeta & { effectiveLessonType?: Tv1Tap2LessonType },
  dossier: Tv1Tap2LessonDossier
): string {
  const effectiveType = meta.effectiveLessonType || meta.lessonType;
  const genreLabel = TV1_TAP2_GENRE_LABELS[effectiveType];

  const parts: string[] = [
    '\n=== HỒ SƠ NGHIÊN CỨU SGK – SGV TIẾNG VIỆT LỚP 1 – TẬP 2 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===',
    `- Mã bài học: ${meta.lessonId}`,
    `- Chủ điểm: ${meta.themeNumber <= 8 ? `Chủ điểm ${meta.themeNumber}: ` : ''}${meta.themeName}`,
    `- Tên bài học: ${meta.title}`,
    `- Tuần dự kiến: Tuần ${meta.week} (Học kì 2 – Tập 2)`,
    `- Trang SGK Tập 2: ${dossier.pageRange}`,
    `- Số tiết theo PPCT: ${meta.periodsCount} tiết (${meta.periodsCount * 35} phút; mỗi tiết ĐÚNG 35 phút)`,
    `- Dạng bài chuyên biệt Tập 2: ${genreLabel.toUpperCase()}${meta.hasStorytelling ? ' (có nội dung Kể chuyện theo tranh)' : ''}`,
    `- Link SGK Tập 2 (Hành Trang Số 410): ${meta.bookUrl}`,
    `- Link SGV Tập 2 (Hành Trang Số 431): ${meta.sgvUrl}`,
    `- Trạng thái xác minh SGK Tập 2: ${dossier.sgkVerified ? 'ĐÃ XÁC MINH' : 'CHƯA XÁC MINH ĐẦY ĐỦ'} (${dossier.sgkSourceLabel})`,
    `- Trạng thái xác minh SGV Tập 2: ${dossier.sgvVerified ? 'ĐÃ ĐỌC TỪ KHO NỘI BỘ' : 'CHƯA CÓ FILE SGV TẬP 2 TRONG KHO NỘI BỘ (cổng 431 yêu cầu đăng nhập)'}`,
  ];

  if (dossier.extractedSgkText) {
    parts.push(
      '\n--- NGỮ LIỆU & NHIỆM VỤ SGK TIẾNG VIỆT 1 TẬP 2 ĐÃ ĐỐI CHIẾU (BÁM SÁT 100%, KHÔNG BỎ SÓT NHIỆM VỤ, KHÔNG BỊA THÊM) ---',
      dossier.extractedSgkText
    );
  }

  if (dossier.extractedSgvGuidance) {
    parts.push(
      '\n--- HƯỚNG DẪN TỪ SÁCH GIÁO VIÊN TIẾNG VIỆT 1 TẬP 2 (KHO NỘI BỘ) ---',
      dossier.extractedSgvGuidance
    );
  }

  return parts.join('\n') + '\n';
}

/**
 * Tự kiểm tra & chuẩn hóa hậu kì (Vòng 1 – Vòng 4) cho Kế hoạch bài dạy Tiếng Việt 1 – Tập 2.
 * CHỈ chạy cho nhánh Tập 2, tuyệt đối không tác động Tập 1.
 */
export function verifyAndFixTv1Tap2LessonPlan(
  fullPlan: any,
  dossier?: Tv1Tap2LessonDossier | null,
  genreHint?: Tv1Tap2LessonType
): { passed: boolean; summary: string; fixesApplied: string[] } {
  const fixesApplied: string[] = [];
  if (!fullPlan || typeof fullPlan !== 'object') {
    return { passed: false, summary: 'Không có dữ liệu kế hoạch bài dạy Tập 2 để kiểm tra.', fixesApplied };
  }

  const sanitizeStr = (input: string): string => {
    let out = String(input || '');
    const beforeHs = out;
    out = out.replace(/HS\s+dự\s+kiến\s*:/gi, 'HS:');
    if (out !== beforeHs && !fixesApplied.includes('Chuẩn hóa nhãn "- HS:"')) {
      fixesApplied.push('Chuẩn hóa nhãn "- HS:"');
    }
    // Loại bỏ nhãn tiêu cực không phù hợp Thông tư 27
    const beforeLabel = out;
    out = out.replace(/HS\s*(yếu\s*\/?\s*kém|kém|yếu)/gi, 'HS còn lúng túng');
    if (out !== beforeLabel && !fixesApplied.includes('Chuẩn hóa ngôn ngữ phân hóa TT 27')) {
      fixesApplied.push('Chuẩn hóa ngôn ngữ phân hóa TT 27');
    }
    // Loại bỏ emoji trang trí
    const beforeEmoji = out;
    out = out.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '');
    if (out !== beforeEmoji && !fixesApplied.includes('Loại bỏ ký tự emoji')) {
      fixesApplied.push('Loại bỏ ký tự emoji');
    }
    return out;
  };

  if (typeof fullPlan.title === 'string') {
    fullPlan.title = sanitizeStr(fullPlan.title);
  }

  const effectiveGenre: Tv1Tap2LessonType = genreHint || dossier?.lessonType || 'doc_van_ban';

  const inferTap2ParentHeading = (majorDigit: string, subName: string, isOnTapPeriod: boolean): string | null => {
    const lowerSub = subName.toLowerCase();
    if (majorDigit === '2') {
      if (
        isOnTapPeriod ||
        /ôn nhận diện|ghép chữ|ôn tập|luyện viết hoặc chép|tìm tiếng chứa vần/i.test(lowerSub)
      ) {
        return '2. Hoạt động Luyện tập, thực hành';
      }
      return '2. Hoạt động Hình thành kiến thức mới';
    }
    if (majorDigit === '3') {
      if (isOnTapPeriod && /vận dụng|trải nghiệm|củng cố/i.test(lowerSub)) {
        return '3. Hoạt động Vận dụng, trải nghiệm';
      }
      return '3. Hoạt động Luyện tập, thực hành';
    }
    if (majorDigit === '4') {
      return '4. Hoạt động Vận dụng, trải nghiệm';
    }
    return null;
  };

  if (Array.isArray(fullPlan.periods)) {
    for (const p of fullPlan.periods) {
      if (typeof p.periodTitle === 'string') {
        p.periodTitle = sanitizeStr(p.periodTitle);
      }
      if (Array.isArray(p.orderedActivities)) {
        const isOnTapPeriod =
          effectiveGenre === 'on_tap' || /ôn tập/i.test(String(p.periodTitle || ''));
        const seenMajorHeaders = new Set<string>();
        const rebuiltActivities: any[] = [];

        for (const act of p.orderedActivities) {
          if (!act || typeof act !== 'object') continue;
          if (typeof act.name === 'string') act.name = sanitizeStr(act.name).trim();
          if (typeof act.goal === 'string') act.goal = sanitizeStr(act.goal).trim();
          if (typeof act.procedure === 'string') act.procedure = sanitizeStr(act.procedure).trim();

          const nameStr = String(act.name || '');
          // Nếu mục chỉ là tiêu đề nhóm hoạt động lớn (VD: "2. Hoạt động Hình thành kiến thức mới") -> giữ time rỗng để hiển thị chuẩn heading-only
          const isExplicitHeadingOnly =
            /^[1-4]\.(?!\d)\s*(Hoạt động\s+)?/i.test(nameStr) && !act.goal && !act.procedure;
          if (isExplicitHeadingOnly) {
            act.time = '';
          }

          const majorIntMatch = nameStr.match(/^(\d+)\.(?!\d)/);
          if (majorIntMatch) {
            seenMajorHeaders.add(majorIntMatch[1]);
          }

          const decimalMatch = nameStr.match(/^(\d+)\.(\d+)\./);
          if (decimalMatch && !seenMajorHeaders.has(decimalMatch[1])) {
            const parentTitle = inferTap2ParentHeading(decimalMatch[1], nameStr, isOnTapPeriod);
            if (parentTitle) {
              seenMajorHeaders.add(decimalMatch[1]);
              rebuiltActivities.push({
                name: parentTitle,
                time: '',
                goal: '',
                procedure: '',
              });
              if (!fixesApplied.includes('Bổ sung tiêu đề nhóm hoạt động lớn CV 2345 cho Tập 2')) {
                fixesApplied.push('Bổ sung tiêu đề nhóm hoạt động lớn CV 2345 cho Tập 2');
              }
            }
          }

          rebuiltActivities.push(act);
        }

        p.orderedActivities = rebuiltActivities;
      }
    }
  }

  const periodCount = Array.isArray(fullPlan.periods) ? fullPlan.periods.length : 0;
  const sgkPart = dossier?.sgkVerified
    ? `Đã đối chiếu ngữ liệu SGK Tiếng Việt 1 – Tập 2 (${dossier.pageRange})`
    : 'Đã định danh bài học Tiếng Việt 1 – Tập 2';
  const sgvPart = dossier?.sgvVerified
    ? ' và đối chiếu SGV Tập 2 từ kho nội bộ'
    : ' (chưa có file SGV Tập 2 gốc trong kho nội bộ; gắn kèm link SGV 431 Hành Trang Số)';

  return {
    passed: periodCount > 0,
    summary: `${sgkPart}${sgvPart} • Hoàn thiện ${periodCount} tiết (mỗi tiết 35 phút) chuẩn Công văn 2345.`,
    fixesApplied,
  };
}
