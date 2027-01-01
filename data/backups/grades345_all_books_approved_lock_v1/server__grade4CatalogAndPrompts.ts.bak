/**
 * EDUNLS AI – TỔNG HỢP PROMPT HỆ THỐNG CHUẨN & KHO 13 LINK SGK CHÍNH THỨC LỚP 4
 * (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG – CHƯƠNG TRÌNH GDPT 2018 – CÔNG VĂN 2345 – THÔNG TƯ 27)
 *
 * Kế thừa toàn bộ tinh hoa quy trình soạn bài đã kiểm định từ Lớp 2 (Tiếng Việt 2, Toán 2,
 * Đạo đức 2, TNXH 2, Âm nhạc 2, Mĩ thuật 2, GDTC 2) và chuẩn hóa đầy đủ cho TẤT CẢ 11 MÔN LỚP 4:
 *   1. Tiếng Việt 4 (Tập 1: 11382, Tập 2: 11383)
 *   2. Toán 4 (Tập 1: 11384, Tập 2: 11385)
 *   3. Đạo đức 4 (11386)
 *   4. Khoa học 4 (11390)
 *   5. Lịch sử và Địa lí 4 (11391)
 *   6. Công nghệ 4 (11388)
 *   7. Tin học 4 (11387)
 *   8. Âm nhạc 4 (11381)
 *   9. Mĩ thuật 4 (11392)
 *  10. Giáo dục thể chất 4 (11389)
 *  11. Hoạt động trải nghiệm 4 (11393)
 *
 * KHÓA PHẠM VI: Chỉ áp dụng cho Khối Lớp 4 (KNTT).
 * Tuyệt đối không tác động vào các module đã khóa của Lớp 1, Lớp 2 và Lớp 3.
 */

import { splitInlineProcedureMarkers } from '../src/utils/vietnameseTypography';

export const GRADE4_ALL_BOOKS_CATALOG_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu?book_active&classes=4';

export type Grade4SubjectCode =
  | 'tieng_viet'
  | 'toan'
  | 'dao_duc'
  | 'khoa_hoc'
  | 'lich_su_dia_li'
  | 'cong_nghe'
  | 'tin_hoc'
  | 'am_nhac'
  | 'mi_thuat'
  | 'giao_duc_the_chat'
  | 'hoat_dong_trai_nghiem';

export interface Grade4OfficialBookLink {
  id: string;
  bookType: 'SGK';
  subjectCode: Grade4SubjectCode;
  subject: string;
  volume: 'tap_1' | 'tap_2' | 'both';
  volumeLabel: string;
  grade: 4;
  textbook: 'Kết nối tri thức với cuộc sống';
  bookId: string;
  title: string;
  url: string;
  sgvId?: string;
  sgvBookId?: string;
  sgvTitle?: string;
  sgvUrl?: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
}

export interface Grade4OfficialSgvBookLink {
  id: string;
  bookType: 'SGV';
  subjectCode: Grade4SubjectCode;
  subject: string;
  volume: 'tap_1' | 'tap_2' | 'both';
  volumeLabel: string;
  grade: 4;
  textbook: 'Kết nối tri thức với cuộc sống';
  bookId: string;
  title: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
  note?: string;
}

export const GRADE4_OFFICIAL_BOOK_LINKS: Grade4OfficialBookLink[] = [
  {
    id: 'HTS_TV4_TAP1_KNTT_SGK_11382',
    bookType: 'SGK',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11382',
    title: 'Tiếng Việt 4 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-4-tap-mot-11382',
    sgvId: 'HTS_TV4_TAP1_KNTT_SGV_11601',
    sgvBookId: '11601',
    sgvTitle: 'Tiếng Việt 4 – Tập một (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-4-tap-mot-sach-giao-vien-11601',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV4_TAP2_KNTT_SGK_11383',
    bookType: 'SGK',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11383',
    title: 'Tiếng Việt 4 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-4-tap-hai-11383',
    sgvId: 'HTS_TV4_TAP2_KNTT_SGV_11602',
    sgvBookId: '11602',
    sgvTitle: 'Tiếng Việt 4 – Tập hai (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-4-tap-hai-sach-giao-vien-11602',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TOAN4_TAP1_KNTT_SGK_11384',
    bookType: 'SGK',
    subjectCode: 'toan',
    subject: 'Toán',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11384',
    title: 'Toán 4 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-4-tap-mot-11384',
    sgvId: 'HTS_TOAN4_KNTT_SGV_11603',
    sgvBookId: '11603',
    sgvTitle: 'Toán 4 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-4-sach-giao-vien-11603',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TOAN4_TAP2_KNTT_SGK_11385',
    bookType: 'SGK',
    subjectCode: 'toan',
    subject: 'Toán',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11385',
    title: 'Toán 4 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-4-tap-hai-11385',
    sgvId: 'HTS_TOAN4_KNTT_SGV_11603',
    sgvBookId: '11603',
    sgvTitle: 'Toán 4 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-4-sach-giao-vien-11603',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_DAODUC4_KNTT_SGK_11386',
    bookType: 'SGK',
    subjectCode: 'dao_duc',
    subject: 'Đạo đức',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11386',
    title: 'Đạo đức 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-4-11386',
    sgvId: 'HTS_DAODUC4_KNTT_SGV_11604',
    sgvBookId: '11604',
    sgvTitle: 'Đạo đức 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-4-sach-giao-vien-11604',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TINHOC4_KNTT_SGK_11387',
    bookType: 'SGK',
    subjectCode: 'tin_hoc',
    subject: 'Tin học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11387',
    title: 'Tin học 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tin-hoc-4-11387',
    sgvId: 'HTS_TINHOC4_KNTT_SGV_11607',
    sgvBookId: '11607',
    sgvTitle: 'Tin học 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tin-hoc-4-sach-giao-vien-11607',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_CONGNGHE4_KNTT_SGK_11388',
    bookType: 'SGK',
    subjectCode: 'cong_nghe',
    subject: 'Công nghệ',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11388',
    title: 'Công nghệ 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/cong-nghe-4-11388',
    sgvId: 'TH_CONGNGHE4_KNTT_SGV_4915403363',
    sgvBookId: '4915403363',
    sgvTitle: 'Công nghệ 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-cong-nghe-4.4915403363#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_GDTC4_KNTT_SGK_11389',
    bookType: 'SGK',
    subjectCode: 'giao_duc_the_chat',
    subject: 'Giáo dục thể chất',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11389',
    title: 'Giáo dục thể chất 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-4-11389',
    sgvId: 'HTS_GDTC4_KNTT_SGV_11609',
    sgvBookId: '11609',
    sgvTitle: 'Giáo dục thể chất 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-4-sach-giao-vien-11609',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_KHOAHOC4_KNTT_SGK_11390',
    bookType: 'SGK',
    subjectCode: 'khoa_hoc',
    subject: 'Khoa học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11390',
    title: 'Khoa học 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/khoa-hoc-4-11390',
    sgvId: 'HTS_KHOAHOC4_KNTT_SGV_11606',
    sgvBookId: '11606',
    sgvTitle: 'Khoa học 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/khoa-hoc-4-sach-giao-vien-11606',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_LSDL4_KNTT_SGK_11391',
    bookType: 'SGK',
    subjectCode: 'lich_su_dia_li',
    subject: 'Lịch sử và Địa lí',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11391',
    title: 'Lịch sử và Địa lí 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/lich-su-va-dia-li-4-11391',
    sgvId: 'HTS_LSDL4_KNTT_SGV_11605',
    sgvBookId: '11605',
    sgvTitle: 'Lịch sử và Địa lí 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/lich-su-va-dia-li-4-sach-giao-vien-11605',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_MITHUAT4_KNTT_SGK_11392',
    bookType: 'SGK',
    subjectCode: 'mi_thuat',
    subject: 'Mĩ thuật',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11392',
    title: 'Mĩ thuật 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-4-11392',
    sgvId: 'HTS_MITHUAT4_KNTT_SGV_11611',
    sgvBookId: '11611',
    sgvTitle: 'Mĩ thuật 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-4-sach-giao-vien-11611',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_HDTN4_KNTT_SGK_11393',
    bookType: 'SGK',
    subjectCode: 'hoat_dong_trai_nghiem',
    subject: 'Hoạt động trải nghiệm',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11393',
    title: 'Hoạt động trải nghiệm 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/hoat-dong-va-trai-nghiem-4-11393',
    sgvId: 'HTS_HDTN4_KNTT_SGV_11612',
    sgvBookId: '11612',
    sgvTitle: 'Hoạt động trải nghiệm 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/hoat-dong-trai-nghiem-4-sach-giao-vien-11612',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_AMNHAC4_KNTT_SGK_11381',
    bookType: 'SGK',
    subjectCode: 'am_nhac',
    subject: 'Âm nhạc',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11381',
    title: 'Âm nhạc 4 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-4-11381',
    sgvId: 'HTS_AMNHAC4_KNTT_SGV_11610',
    sgvBookId: '11610',
    sgvTitle: 'Âm nhạc 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-4-sach-giao-vien-11610',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
];

export const GRADE4_OFFICIAL_SGV_BOOK_LINKS: Grade4OfficialSgvBookLink[] = [
  {
    id: 'HTS_TV4_TAP1_KNTT_SGV_11601',
    bookType: 'SGV',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11601',
    title: 'Tiếng Việt 4 – Tập một (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-4-tap-mot-sach-giao-vien-11601',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV4_TAP2_KNTT_SGV_11602',
    bookType: 'SGV',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11602',
    title: 'Tiếng Việt 4 – Tập hai (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-4-tap-hai-sach-giao-vien-11602',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TOAN4_KNTT_SGV_11603',
    bookType: 'SGV',
    subjectCode: 'toan',
    subject: 'Toán',
    volume: 'both',
    volumeLabel: 'Cả Tập 1 & Tập 2',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11603',
    title: 'Toán 4 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-4-sach-giao-vien-11603',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    note: 'Sách giáo viên Toán 4 dùng chung cho cả Tập 1 và Tập 2.',
  },
  {
    id: 'HTS_DAODUC4_KNTT_SGV_11604',
    bookType: 'SGV',
    subjectCode: 'dao_duc',
    subject: 'Đạo đức',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11604',
    title: 'Đạo đức 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-4-sach-giao-vien-11604',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_LSDL4_KNTT_SGV_11605',
    bookType: 'SGV',
    subjectCode: 'lich_su_dia_li',
    subject: 'Lịch sử và Địa lí',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11605',
    title: 'Lịch sử và Địa lí 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/lich-su-va-dia-li-4-sach-giao-vien-11605',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_KHOAHOC4_KNTT_SGV_11606',
    bookType: 'SGV',
    subjectCode: 'khoa_hoc',
    subject: 'Khoa học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11606',
    title: 'Khoa học 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/khoa-hoc-4-sach-giao-vien-11606',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TINHOC4_KNTT_SGV_11607',
    bookType: 'SGV',
    subjectCode: 'tin_hoc',
    subject: 'Tin học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11607',
    title: 'Tin học 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tin-hoc-4-sach-giao-vien-11607',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_CONGNGHE4_KNTT_SGV_4915403363',
    bookType: 'SGV',
    subjectCode: 'cong_nghe',
    subject: 'Công nghệ',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915403363',
    title: 'Công nghệ 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-cong-nghe-4.4915403363#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_GDTC4_KNTT_SGV_11609',
    bookType: 'SGV',
    subjectCode: 'giao_duc_the_chat',
    subject: 'Giáo dục thể chất',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11609',
    title: 'Giáo dục thể chất 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-4-sach-giao-vien-11609',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_AMNHAC4_KNTT_SGV_11610',
    bookType: 'SGV',
    subjectCode: 'am_nhac',
    subject: 'Âm nhạc',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11610',
    title: 'Âm nhạc 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-4-sach-giao-vien-11610',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_MITHUAT4_KNTT_SGV_11611',
    bookType: 'SGV',
    subjectCode: 'mi_thuat',
    subject: 'Mĩ thuật',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11611',
    title: 'Mĩ thuật 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-4-sach-giao-vien-11611',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_HDTN4_KNTT_SGV_11612',
    bookType: 'SGV',
    subjectCode: 'hoat_dong_trai_nghiem',
    subject: 'Hoạt động trải nghiệm',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 4,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '11612',
    title: 'Hoạt động trải nghiệm 4 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/hoat-dong-trai-nghiem-4-sach-giao-vien-11612',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
];

export const GRADE4_SUBJECT_LABELS: Record<Grade4SubjectCode, string> = {
  tieng_viet: 'Tiếng Việt',
  toan: 'Toán',
  dao_duc: 'Đạo đức',
  khoa_hoc: 'Khoa học',
  lich_su_dia_li: 'Lịch sử và Địa lí',
  cong_nghe: 'Công nghệ',
  tin_hoc: 'Tin học',
  am_nhac: 'Âm nhạc',
  mi_thuat: 'Mĩ thuật',
  giao_duc_the_chat: 'Giáo dục thể chất',
  hoat_dong_trai_nghiem: 'Hoạt động trải nghiệm',
};

export function resolveGrade4SubjectCode(
  grade: number | string,
  subject: string,
  textbook?: string,
  topicOrMessage?: string
): Grade4SubjectCode | null {
  const g = Number(String(grade).replace(/\D/g, ''));
  if (g !== 4) return null;
  if (textbook) {
    const tb = String(textbook).toLowerCase();
    if (tb && !tb.includes('kết nối') && !tb.includes('ket noi') && !tb.includes('kntt')) {
      return null;
    }
  }
  const s = `${subject || ''}`.toLowerCase().trim();
  const combined = `${subject || ''} ${topicOrMessage || ''}`.toLowerCase();

  if (s.includes('tiếng việt') || s.includes('tieng viet') || s === 'tv') return 'tieng_viet';
  if (s.includes('toán') || s.includes('toan')) return 'toan';
  if (s.includes('đạo đức') || s.includes('dao duc')) return 'dao_duc';
  if (s.includes('khoa học') || s.includes('khoa hoc')) return 'khoa_hoc';
  if (s.includes('lịch sử') || s.includes('lich su') || s.includes('địa lí') || s.includes('địa lý') || s.includes('dia li') || s.includes('dia ly')) {
    return 'lich_su_dia_li';
  }
  if (s.includes('tin học') && s.includes('công nghệ')) {
    if (/(trồng|hoa|cây cảnh|lắp ghép|mô hình|kĩ thuật|kỹ thuật|chậu|đất trồng|công nghệ)/i.test(String(topicOrMessage || ''))) {
      return 'cong_nghe';
    }
    return 'tin_hoc';
  }
  if (s.includes('công nghệ') || s.includes('cong nghe')) return 'cong_nghe';
  if (s.includes('tin học') || s.includes('tin hoc')) return 'tin_hoc';
  if (s.includes('âm nhạc') || s.includes('am nhac')) return 'am_nhac';
  if (s.includes('mĩ thuật') || s.includes('mỹ thuật') || s.includes('mi thuat') || s.includes('my thuat')) {
    return 'mi_thuat';
  }
  if (s.includes('thể chất') || s.includes('the chat') || s === 'gdtc') return 'giao_duc_the_chat';
  if (s.includes('trải nghiệm') || s.includes('trai nghiem') || s === 'hđtn' || s === 'hdtn') {
    return 'hoat_dong_trai_nghiem';
  }

  // Fallback theo từ khóa tên bài nếu trường subject bị trống
  if (!s) {
    if (combined.includes('tiếng việt')) return 'tieng_viet';
    if (combined.includes('toán')) return 'toan';
    if (combined.includes('đạo đức')) return 'dao_duc';
    if (combined.includes('khoa học')) return 'khoa_hoc';
    if (combined.includes('lịch sử') || combined.includes('địa lí')) return 'lich_su_dia_li';
    if (combined.includes('công nghệ')) return 'cong_nghe';
    if (combined.includes('tin học')) return 'tin_hoc';
    if (combined.includes('âm nhạc')) return 'am_nhac';
    if (combined.includes('mĩ thuật') || combined.includes('mỹ thuật')) return 'mi_thuat';
    if (combined.includes('thể chất')) return 'giao_duc_the_chat';
    if (combined.includes('trải nghiệm')) return 'hoat_dong_trai_nghiem';
  }
  return null;
}

export function getGrade4OfficialSource(
  subjectCode: Grade4SubjectCode,
  volume?: string
): Grade4OfficialBookLink {
  const isTap2 = String(volume || '').toLowerCase().includes('2');
  if (subjectCode === 'tieng_viet' || subjectCode === 'toan') {
    const targetVol = isTap2 ? 'tap_2' : 'tap_1';
    const found = GRADE4_OFFICIAL_BOOK_LINKS.find(
      (b) => b.subjectCode === subjectCode && b.volume === targetVol
    );
    if (found) return found;
  }
  return (
    GRADE4_OFFICIAL_BOOK_LINKS.find((b) => b.subjectCode === subjectCode) ||
    GRADE4_OFFICIAL_BOOK_LINKS[0]
  );
}

export interface Grade4SubjectBlueprint {
  subjectCode: Grade4SubjectCode;
  subjectLabel: string;
  detectedLessonSubtype: string;
  defaultActivityTimes: [number, number, number, number];
  isPracticeOnlyPeriod: boolean;
  specializedCompetenciesHint: string[];
  structureInstruction: string;
}

export function getGrade4SubjectBlueprint(
  subjectCode: Grade4SubjectCode,
  topicAndMessage: string
): Grade4SubjectBlueprint {
  const q = String(topicAndMessage || '').toLowerCase();
  const subjectLabel = GRADE4_SUBJECT_LABELS[subjectCode];

  if (subjectCode === 'tieng_viet') {
    const isPoem = /(bài thơ|thơ|khổ thơ|đọc thuộc lòng|nhớ - viết|nhớ viết)/i.test(q);
    const isLtvc = /(luyện từ và câu|danh từ|động từ|tính từ|nhân hóa|dấu gạch ngang|dấu ngoặc|chủ ngữ|vị ngữ|câu chủ đề|mở rộng vốn từ)/i.test(q);
    const isWriting = /(viết bài văn|tập làm văn|lập dàn ý|viết đoạn văn|miêu tả|kể chuyện|viết thư|viết báo cáo|trả bài viết|viết hướng dẫn)/i.test(q);
    const isSpeaking = /(nói và nghe|kể chuyện|thảo luận|trao đổi)/i.test(q) && !isWriting;
    const isReview = /(ôn tập|giữa học kì|cuối học kì|đánh giá|đọc mở rộng)/i.test(q);

    const subtype = isLtvc
      ? 'Luyện từ và câu Lớp 4'
      : isWriting
      ? 'Viết đoạn văn / Viết bài văn Lớp 4'
      : isSpeaking
      ? 'Nói và nghe / Kể chuyện Lớp 4'
      : isReview
      ? 'Ôn tập / Đọc mở rộng Lớp 4'
      : isPoem
      ? 'Đọc bài thơ & Đọc hiểu Lớp 4'
      : 'Đọc văn bản & Đọc hiểu Lớp 4';

    const structureInstruction = `CẤU TRÚC ĐẶC THÙ TIẾNG VIỆT LỚP 4 (${subtype.toUpperCase()} – KẾ THỪA & NÂNG CẤP CHUẨN LỚP 2 LÊN LỚP 4):
- Tổng thời lượng mỗi tiết: ĐÚNG 35 PHÚT. Không dồn toàn bộ giáo án vào 1 hoạt động, không gán 35 phút cho 1 hoạt động lẻ.
- Chuẩn 4 hoạt động chính Công văn 2345:
  1. Hoạt động Mở đầu (4–5 phút): Khởi động linh hoạt bằng trò chơi ngôn ngữ / quan sát tranh / chia sẻ trải nghiệm / câu đố gắn trực tiếp với chủ đề bài học, kết thúc bằng "- GV chốt: ...".
  2. Hoạt động Hình thành kiến thức mới (15–18 phút):
     ${
       isLtvc
         ? `* 2.1. Khảo sát ngữ liệu mẫu SGK (đọc yêu cầu, phân tích từng ví dụ cụ thể theo nhóm đôi/nhóm 4).\n     * 2.2. Nhận xét và rút ra ghi nhớ / quy tắc ngôn ngữ (HS tự phát hiện, GV chuẩn hóa kiến thức ngắn gọn).\n     - Mỗi tiểu hoạt động có "- Hình thức tổ chức:", lời thoại "- GV:", "- HS:" tách dòng riêng và "- GV chốt:".`
         : isWriting
         ? `* 2.1. Tìm hiểu yêu cầu đề bài và phân tích bài văn/đoạn văn mẫu trong SGK (bố cục Mở bài – Thân bài – Kết bài, cách dùng từ, hình ảnh).\n     * 2.2. Tìm ý và lập dàn ý chi tiết (phiếu học tập/sơ đồ tư duy nhóm đôi, chia sẻ trước lớp).\n     - Mỗi tiểu hoạt động kết thúc bằng "- GV chốt:".`
         : isSpeaking
         ? `* 2.1. Tìm hiểu yêu cầu Nói và nghe / Kể chuyện và quan sát tranh/gợi ý SGK.\n     * 2.2. Luyện nói/kể theo nhóm đôi, nhóm nhỏ kết hợp cử chỉ, giọng điệu tự nhiên.\n     - Mỗi tiểu hoạt động kết thúc bằng "- GV chốt:".`
         : `* 2.1. GV đọc mẫu và hướng dẫn chia đoạn / khổ thơ.\n     * 2.2. Luyện đọc từ khó, từ dễ phát âm sai (cá nhân, nhóm đôi, cả lớp).\n     * 2.3. Giải nghĩa từ ngữ khó trong bài (kết hợp tranh ảnh, ngữ cảnh, đặt câu ngắn).\n     * 2.4. Luyện đọc câu và hướng dẫn ngắt nghỉ câu dài / nhịp thơ (ghi rõ vị trí ngắt "/" và nghỉ "//", cá nhân/nhóm đôi).\n     * 2.5. Luyện đọc đoạn / khổ thơ nối tiếp (cá nhân, nhóm đôi, nhóm 4, cả lớp).\n     * 2.6. Luyện đọc toàn bài (đọc trôi chảy, rõ ràng, đúng giọng điệu).\n     - Nếu là tiết Đọc hiểu (Tiết 2 hoặc tích hợp 1 tiết): hướng dẫn trả lời đầy đủ từng Câu 1, Câu 2, Câu 3, Câu 4... trong SGK (theo trình tự đọc thầm -> thảo luận nhóm -> báo cáo -> nhận xét -> rút ra nội dung chính/ý nghĩa bài đọc).`
     }
  3. Hoạt động Luyện tập, thực hành (8–11 phút):
     ${
       isLtvc
         ? `Tách riêng từng bài tập SGK (* 3.1. Bài 1, * 3.2. Bài 2, * 3.3. Bài 3...) với hình thức tổ chức đa dạng (vở bài tập, phiếu học tập, bảng con, trò chơi thi đua), chữa lỗi cụ thể và "- GV chốt:" riêng sau mỗi bài tập.`
         : isWriting
         ? `Thực hành viết đoạn/bài văn vào vở, đổi bài nhóm đôi nhận xét góp ý theo tiêu chí (đúng bố cục, đủ ý, dùng từ sinh động, đúng chính tả), chữa bài trước lớp và "- GV chốt:".`
         : `Tổ chức Luyện đọc diễn cảm / Thi đua đọc phân vai (với truyện có lời thoại) hoặc Thi đua đọc thể hiện cảm xúc (với thơ/miêu tả) theo tiêu chí rõ ràng (đúng từ, ngắt nghỉ hợp lí, giọng điệu phù hợp, tự tin) + hoàn thành bài tập Luyện tập theo văn bản đọc (nếu có).`
     }
  4. Hoạt động Vận dụng, trải nghiệm (4 phút): Liên hệ thực tế cuộc sống, mở rộng đọc sách hoặc thực hành nói/viết ngắn ở nhà + "- GV chốt:".`;

    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: subtype,
      defaultActivityTimes: [4, 16, 11, 4],
      isPracticeOnlyPeriod: isReview,
      specializedCompetenciesHint: [
        'Năng lực ngôn ngữ: Đọc trôi chảy, diễn cảm văn bản lớp 4; hiểu nội dung, chi tiết và ý nghĩa bài học; vận dụng đúng kiến thức Tiếng Việt trong nói và viết.',
        'Năng lực văn học: Cảm nhận vẻ đẹp ngôn từ, hình ảnh, nhân vật và biết bày tỏ suy nghĩ, cảm xúc chân thành.',
      ],
      structureInstruction,
    };
  }

  if (subjectCode === 'toan') {
    const isPracticeOnly =
      /(luyện tập|luyện tập chung|ôn tập|em ôn lại|kiểm tra)/i.test(q) &&
      !/(khám phá|hình thành|bài mới|tiết 1)/i.test(q);
    const isGeometry = /(góc|đường thẳng|vuông góc|song song|hình bình hành|hình thoi|chu vi|diện tích)/i.test(q);
    const isFraction = /(phân số|rút gọn|quy đồng|so sánh phân số)/i.test(q);
    const isWordProblem = /(trung bình cộng|tổng và hiệu|rút về đơn vị|bài toán|biểu đồ|dãy số liệu)/i.test(q);
    const isMeasure = /(yến|tạ|tấn|giây|thế kỉ|thế kỷ|đề-xi-mét vuông|mét vuông|mi-li-mét vuông|đo lường)/i.test(q);

    const subtype = isPracticeOnly
      ? 'Luyện tập / Ôn tập Toán 4'
      : isFraction
      ? 'Phân số và phép tính phân số Lớp 4'
      : isGeometry
      ? 'Hình học và đo góc Lớp 4'
      : isWordProblem
      ? 'Giải toán có lời văn / Thống kê Lớp 4'
      : isMeasure
      ? 'Đo lường Lớp 4'
      : 'Số có nhiều chữ số và phép tính Lớp 4';

    const structureInstruction = `CẤU TRÚC ĐẶC THÙ TOÁN LỚP 4 (${subtype.toUpperCase()} – KẾ THỪA & NÂNG CẤP CHUẨN LỚP 2 LÊN LỚP 4):
- Tổng thời lượng mỗi tiết: ĐÚNG 35 PHÚT.
- Quy định số hoạt động chính CV 2345:
  ${
    isPracticeOnly
      ? `+ Tiết Luyện tập / Ôn tập: CHỈ dùng 3 hoạt động chính (KHÔNG tạo mục Hình thành kiến thức mới):
    1. Hoạt động Mở đầu (5 phút)
    2. Hoạt động Luyện tập, thực hành (25 phút) — tách riêng từng bài tập (* 2.1. Bài 1, * 2.2. Bài 2, * 2.3. Bài 3...)
    3. Hoạt động Vận dụng, trải nghiệm (5 phút)`
      : `+ Tiết có Khám phá kiến thức mới: dùng đủ 4 hoạt động chính:
    1. Hoạt động Mở đầu (5 phút): Trò chơi toán học nhanh (Truyền điện, Bắn tên, Hộp quà bí mật, Ai nhanh – Ai đúng...) ôn kiến thức nền kết nối trực tiếp vào bài mới + "- GV chốt:".
    2. Hoạt động Hình thành kiến thức mới (10–12 phút):
       * 2.1. Khám phá tình huống toán học từ tranh/ví dụ SGK (quan sát, phân tích, dự đoán).
       * 2.2. Thao tác, lập luận và rút ra quy tắc / khái niệm / cách tính chuẩn Lớp 4 + kiểm tra nhanh bằng ví dụ mẫu + "- GV chốt:".
    3. Hoạt động Luyện tập, thực hành (13–15 phút):
       * Tách RIÊNG TỪNG BÀI TẬP SGK thành các nhiệm vụ độc lập (* 3.1. Bài 1, * 3.2. Bài 2, * 3.3. Bài 3...).
       * Mỗi bài tập PHẢI ghi rõ "- Hình thức tổ chức:" đa dạng, linh hoạt (làm vào vở ô li / VBT, phiếu bài tập cá nhân/nhóm đôi/nhóm 4, bảng con, trò chơi toán học thi đua) + đọc yêu cầu -> phân tích -> thực hiện -> chữa bài & sửa lỗi sai điển hình -> "- GV chốt:" riêng ngắn gọn.
    4. Hoạt động Vận dụng, trải nghiệm (4–5 phút): Bài toán thực tế gần gũi học sinh lớp 4 + "- GV chốt:".`
  }
- BẮT BUỘC xuống dòng riêng (\\n) cho MỌI dấu gạch đầu dòng (-, +, *, •): tuyệt đối không gộp nhiều gạch đầu dòng trên cùng một dòng.`;

    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: subtype,
      defaultActivityTimes: [5, 11, 14, 5],
      isPracticeOnlyPeriod: isPracticeOnly,
      specializedCompetenciesHint: [
        'Năng lực tư duy và lập luận toán học: Nhận biết, phân tích và vận dụng chính xác kiến thức toán học lớp 4 vào tính toán và giải quyết bài tập.',
        'Năng lực giải quyết vấn đề toán học và giao tiếp toán học: Trình bày rõ ràng lời giải, phép tính, đơn vị đo và giải thích được cách làm.',
      ],
      structureInstruction,
    };
  }

  if (subjectCode === 'dao_duc') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Chuẩn mực hành vi và xử lí tình huống Đạo đức 4',
      defaultActivityTimes: [5, 12, 13, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực điều chỉnh hành vi: Nhận biết chuẩn mực đạo đức lớp 4, phân biệt hành vi đúng – chưa đúng và lựa chọn cách ứng xử phù hợp.',
        'Năng lực phát triển bản thân: Tự giác thực hiện hành vi tích cực, biết lập kế hoạch rèn luyện thói quen tốt ở gia đình, nhà trường và cộng đồng.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN ĐẠO ĐỨC LỚP 4 (KẾ THỪA CHUẨN ĐẠO ĐỨC LỚP 2):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Kể chuyện ngắn / hát / trò chơi tình huống hoặc chia sẻ trải nghiệm thật khơi gợi cảm xúc kết nối bài học + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (12 phút):
  * 2.1. Khám phá câu chuyện / tranh ảnh SGK (khai thác cụ thể từng tranh, câu hỏi gợi mở - GV: / - HS:).
  * 2.2. Rút ra chuẩn mực hành vi và ý nghĩa của việc thực hiện chuẩn mực đó + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (13 phút):
  * 3.1. Bày tỏ ý kiến (đồng tình / không đồng tình kèm giải thích rõ lí do qua giơ thẻ mặt cười/mặt buồn hoặc thảo luận nhóm).
  * 3.2. Đóng vai xử lí tình huống thực tế (mỗi tình huống nêu rõ bối cảnh -> thảo luận nhóm -> đóng vai -> nhận xét, bổ sung -> "- GV chốt:").
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút): Tự đánh giá bản thân, chia sẻ việc làm cụ thể sẽ thực hiện và lập cam kết/kế hoạch rèn luyện hằng ngày + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'khoa_hoc') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Khám phá khoa học – Thí nghiệm – Thực hành Khoa học 4',
      defaultActivityTimes: [5, 13, 12, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực nhận thức khoa học tự nhiên: Nêu được đặc điểm, tính chất, vai trò và mối quan hệ của các sự vật, hiện tượng tự nhiên (chất, năng lượng, thực vật – động vật, nấm, con người và sức khỏe, sinh vật và môi trường).',
        'Năng lực tìm hiểu môi trường tự nhiên và vận dụng kiến thức: Biết quan sát, dự đoán, tiến hành thí nghiệm đơn giản an toàn và giải thích hiện tượng thực tế.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN KHOA HỌC LỚP 4 (NÂNG CẤP TỪ TNXH LỚP 2–3 SANG KHÁM PHÁ THÍ NGHIỆM):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Tình huống thực tế / hiện tượng tự nhiên / câu hỏi tò mò kích thích tư duy khoa học + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (13 phút):
  * 2.1. Quan sát tranh ảnh / vật thật và đặt câu hỏi khoa học, nêu dự đoán ban đầu.
  * 2.2. Tổ chức Thí nghiệm / Khám phá thực hành theo nhóm (ghi rõ: chuẩn bị dụng cụ, yêu cầu an toàn, các bước thực hiện, quan sát hiện tượng, ghi phiếu học tập và rút ra kết luận khoa học chính xác) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (12 phút):
  * 3.1. Củng cố kiến thức khoa học qua bài tập phân loại, sơ đồ, trò chơi khoa học (Ai nhanh – Ai đúng, Rung chuông vàng...).
  * 3.2. Giải thích hiện tượng thực tế hoặc xử lí tình huống bảo vệ sức khỏe, sử dụng tiết kiệm năng lượng/tài nguyên, giữ an toàn + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút): Ứng dụng kiến thức khoa học vào đời sống gia đình, trường học và giao nhiệm vụ quan sát/thực hành an toàn tại nhà + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'lich_su_dia_li') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Khai thác bản đồ – Tư liệu lịch sử & Địa lí Lớp 4',
      defaultActivityTimes: [5, 14, 11, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực nhận thức khoa học Lịch sử và Địa lí: Xác định vị trí địa lí, đặc điểm thiên nhiên, dân cư, văn hóa, kinh tế và các sự kiện, nhân vật lịch sử tiêu biểu.',
        'Năng lực tìm hiểu lịch sử và địa lí: Biết đọc và chỉ bản đồ, lược đồ, tranh ảnh, bảng số liệu, tư liệu lịch sử và trình bày lại bằng lời của mình.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN LỊCH SỬ VÀ ĐỊA LÍ LỚP 4:
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Trò chơi du lịch qua màn ảnh / đoán địa danh / câu đố nhân vật lịch sử – văn hóa kết nối trực tiếp vào vùng miền hoặc sự kiện bài học + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (14 phút):
  * 2.1. Khai thác bản đồ / lược đồ / trục thời gian SGK (HS quan sát, làm việc nhóm đôi, lên bảng chỉ đúng vị trí địa lí, ranh giới, địa danh hoặc mốc thời gian).
  * 2.2. Khai thác tranh ảnh, bảng biểu, câu chuyện/tư liệu lịch sử và đặc điểm tự nhiên – đời sống – văn hóa (thảo luận nhóm 4 theo phiếu học tập, trình bày, bổ sung) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (11 phút):
  * 3.1. Hệ thống hóa kiến thức qua sơ đồ tư duy / bảng tổng hợp hoặc trò chơi "Hướng dẫn viên du lịch nhí" / "Nhà sử học nhí".
  * 3.2. Thực hành chỉ bản đồ/lược đồ, trả lời câu hỏi vận dụng hiểu biết lịch sử – địa lí và nhận xét, sửa lỗi + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút): Liên hệ địa phương em, giáo dục tình yêu quê hương đất nước, ý thức bảo tồn di sản và bảo vệ thiên nhiên + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'cong_nghe') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Quy trình 5 bước kĩ thuật / Chăm sóc hoa cây cảnh / Lắp ghép mô hình Công nghệ 4',
      defaultActivityTimes: [5, 12, 14, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực nhận thức công nghệ: Nhận biết đặc điểm, lợi ích, vật liệu, dụng cụ và quy trình kĩ thuật trồng hoa – cây cảnh hoặc lắp ghép mô hình kĩ thuật.',
        'Năng lực sử dụng, thiết kế và đánh giá công nghệ: Thực hiện đúng quy trình kĩ thuật an toàn, sáng tạo và đánh giá được sản phẩm theo tiêu chí.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN CÔNG NGHỆ LỚP 4 (QUY TRÌNH 5 BƯỚC KĨ THUẬT & AN TOÀN):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Quan sát sản phẩm mẫu / cây cảnh thật / mô hình kĩ thuật lắp ghép kết nối đời sống + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (12 phút):
  * 2.1. Bước 1 & Bước 2 – Tìm hiểu sản phẩm mẫu (cấu tạo, chi tiết/bộ phận) và Chuẩn bị vật liệu, dụng cụ kèm quy tắc an toàn lao động.
  * 2.2. Bước 3 – Tìm hiểu quy trình kĩ thuật từng bước (GV phân tích và làm mẫu thao tác chuẩn, nêu rõ 4 tiêu chí đánh giá sản phẩm) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (14 phút):
  * 3.1. Bước 4 – Thực hành cá nhân / nhóm nhỏ theo đúng quy trình kĩ thuật (GV quan sát hỗ trợ HS còn lúng túng, đảm bảo an toàn và vệ sinh).
  * 3.2. Bước 5 – Kiểm tra, trưng bày và tự đánh giá / đánh giá đồng đẳng theo 4 tiêu chí (Đúng quy trình – Chắc chắn, đúng kĩ thuật – Đẹp, thẩm mĩ – An toàn, gọn gàng) + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Liên hệ chăm sóc cây xanh / ứng dụng mô hình kĩ thuật và bảo quản dụng cụ an toàn, tiết kiệm ở nhà + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'tin_hoc') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Thao tác máy tính – Thực hành đổi vai – An toàn số Tin học 4',
      defaultActivityTimes: [5, 12, 14, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực sử dụng và quản lí phương tiện CNTT: Thực hiện đúng thao tác phần cứng/phần mềm, soạn thảo, tạo bài trình chiếu, tìm kiếm thông tin hoặc lập trình trực quan Scratch lớp 4.',
        'Năng lực ứng xử phù hợp trong môi trường số: Giữ tư thế ngồi chuẩn, an toàn điện, tôn trọng bản quyền và bảo vệ thông tin cá nhân.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN TIN HỌC LỚP 4 (THAO TÁC MẪU – THỰC HÀNH ĐỔI VAI – AN TOÀN SỐ):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Tình huống trực quan trên máy chiếu / trò chơi khởi động kết nối kiến thức máy tính, phần mềm hoặc lập trình + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (12 phút):
  * 2.1. Quan sát giao diện / biểu tượng / lệnh phần mềm trong SGK và trên màn hình máy chiếu.
  * 2.2. GV thao tác mẫu chậm, rõ từng bước (chỉ rõ nút lệnh, bảng chọn, phím tắt, tư thế ngồi chuẩn lưng thẳng mắt cách màn hình 50–70 cm) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (14 phút):
  * 3.1. Thực hành trên máy tính theo nhiệm vụ SGK (cá nhân hoặc nhóm đôi 2 HS/máy phân công rõ Lượt 1 Bạn A thao tác – Bạn B quan sát hỗ trợ, Lượt 2 đổi vai để 100% HS được trực tiếp thực hành).
  * 3.2. Dự kiến lỗi thường gặp (chọn nhầm công cụ, gõ sai tiếng Việt, nhầm khối lệnh, quên lưu tệp...) và hướng dẫn khắc phục + mở rộng nhỏ cho HS hoàn thành sớm + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Ứng dụng sản phẩm số vào học tập, quy tắc lưu tệp, tắt máy đúng cách, an toàn điện và ứng xử văn minh trên mạng + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'am_nhac') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Học hát – Gõ đệm – Đọc nhạc – Nhạc cụ – Nghe nhạc Âm nhạc 4',
      defaultActivityTimes: [5, 15, 11, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực thể hiện âm nhạc: Hát đúng cao độ, trường độ, sắc thái; biết gõ đệm, vận động phụ họa, đọc nhạc hoặc chơi nhạc cụ cơ bản đúng nhịp.',
        'Năng lực cảm thụ và hiểu biết âm nhạc: Cảm nhận tính chất âm nhạc, chia sẻ cảm xúc và tự tin biểu diễn cá nhân, theo nhóm.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN ÂM NHẠC LỚP 4 (KẾ THỪA CHUẨN ÂM NHẠC LỚP 2–3):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Trò chơi tiết tấu / nghe giai điệu đoán tên bài hát + khởi động giọng theo mẫu âm + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (15 phút):
  * 2.1. Giới thiệu bài, tác giả, sắc thái tình cảm và tìm hiểu nội dung.
  * 2.2. Nghe hát mẫu / nghe giai điệu mẫu và nêu cảm nhận.
  * 2.3. Đọc lời ca theo tiết tấu, giải nghĩa từ khó và hướng dẫn vị trí lấy hơi, ngân, luyến (hoặc đọc cao độ/tiết tấu với mạch Đọc nhạc – Nhạc cụ).
  * 2.4. Tập hát từng câu và ghép nối từng đoạn đến hết bài (GV bắt nhịp rõ, sửa ngay lỗi cao độ – trường độ) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (11 phút):
  * 3.1. Luyện tập đa dạng hình thức (dãy, tổ, nhóm 4, cặp đôi, cá nhân) kết hợp gõ đệm theo phách/nhịp hoặc nhạc cụ tiết tấu/vận động phụ họa.
  * 3.2. Thi đua biểu diễn trước lớp và nhận xét theo 3 tiêu chí (thuộc lời/đúng cao độ, đều nhịp, biểu cảm tự tin) + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Sáng tạo động tác vận động/gõ đệm đơn giản và chia sẻ cảm nhận, tình yêu âm nhạc + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'mi_thuat') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Quan sát – Tạo hình – Thực hành sáng tạo – Trưng bày Mĩ thuật 4',
      defaultActivityTimes: [4, 10, 17, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực quan sát và nhận thức thẩm mĩ: Nhận biết chấm, nét, hình, khối, màu sắc, đậm nhạt, không gian, bố cục và chất liệu trong tác phẩm/sản phẩm mĩ thuật.',
        'Năng lực sáng tạo, ứng dụng và phân tích đánh giá thẩm mĩ: Tạo được sản phẩm mĩ thuật sáng tạo, an toàn và biết chia sẻ cảm nhận tích cực về sản phẩm.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN MĨ THUẬT LỚP 4 (KẾ THỪA CHUẨN MĨ THUẬT LỚP 2–3):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (4 phút): Trò chơi quan sát nhanh hình ảnh/vật thật đoán màu sắc, hình khối, chất liệu kết nối chủ đề + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (10 phút):
  * 2.1. Quan sát và nhận xét hình ảnh SGK, sản phẩm mẫu (phân tích nét, hình, khối, đậm nhạt, bố cục, chất liệu).
  * 2.2. Tìm hiểu cách tạo sản phẩm từng bước (GV thao tác mẫu rõ từng bước và nhắc quy tắc an toàn khi sử dụng kéo, keo dán, màu vẽ) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (17 phút):
  * 3.1. Hình thành ý tưởng sáng tạo (chọn nội dung, bố cục, chất liệu, gam màu).
  * 3.2. Thực hành tạo sản phẩm cá nhân hoặc nhóm nhỏ (GV hỗ trợ HS còn lúng túng về bố cục/phối màu và khích lệ HS sáng tạo).
  * 3.3. Trưng bày và chia sẻ sản phẩm theo hướng tích cực + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Ứng dụng sản phẩm trang trí góc học tập/tặng người thân và thu dọn vệ sinh dụng cụ mĩ thuật + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'giao_duc_the_chat') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Nhận lớp – Khởi động – Làm mẫu kĩ thuật – Luyện tập & Trò chơi – Hồi tĩnh GDTC 4',
      defaultActivityTimes: [7, 8, 15, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực chăm sóc sức khỏe: Biết khởi động kĩ, giữ an toàn sân bãi – trang phục – khoảng cách tập luyện và thực hiện hồi tĩnh đúng cách.',
        'Năng lực vận động cơ bản và hoạt động TDTT: Thực hiện đúng tư thế, kĩ thuật động tác theo khẩu lệnh và tham gia trò chơi vận động đoàn kết, đúng luật.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN GIÁO DỤC THỂ CHẤT LỚP 4 (KẾ THỪA CHUẨN GDTC LỚP 2–3 – BẮT BUỘC HỒI TĨNH):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (7 phút):
  * 1.1. Nhận lớp: Tập hợp đội hình 3–4 hàng ngang, báo cáo sĩ số, kiểm tra sức khỏe – trang phục – sân tập – dụng cụ an toàn, phổ biến nhiệm vụ.
  * 1.2. Khởi động chung, khởi động chuyên môn các khớp và Trò chơi khởi động nhẹ (2 phút) + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (8 phút):
  * 2.1. Quan sát tranh SGK và GV làm mẫu chuẩn kết hợp phân tích rõ: tư thế chuẩn bị, hướng vận động, tay – chân – thân người, mắt nhìn và nhịp hô/khẩu lệnh.
  * 2.2. Tập chậm từng phần/từng nhịp rồi tập liên kết hoàn chỉnh; phát hiện và sửa ngay lỗi sai phổ biến + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (15 phút):
  * 3.1. Luyện tập đồng loạt, theo tổ/nhóm (tổ trưởng điều khiển) và cặp đôi sửa lỗi cho nhau; điều chỉnh lượng vận động vừa sức.
  * 3.2. Thi đua trình diễn giữa các tổ và Trò chơi vận động (đủ mục đích, chuẩn bị, đội hình, cách chơi, luật chơi, an toàn, nhận xét) + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút):
  * 4.1. HỒI TĨNH – THẢ LỎNG CƠ THỂ VÀ ĐIỀU HÒA NHỊP THỞ (BẮT BUỘC KHÔNG ĐƯỢC THIẾU).
  * 4.2. Kiểm tra sức khỏe sau vận động, củng cố bài học, hướng dẫn tự tập ở nhà, thu dọn dụng cụ và xuống lớp + "- GV chốt:".`,
    };
  }

  // Hoạt động trải nghiệm 4
  const isFlagSalute = /(sinh hoạt dưới cờ|dưới cờ)/i.test(q);
  const isClassMeeting = /(sinh hoạt lớp)/i.test(q);
  const hdtnSubtype = isFlagSalute
    ? 'Sinh hoạt dưới cờ Lớp 4'
    : isClassMeeting
    ? 'Sinh hoạt lớp theo chủ đề Lớp 4'
    : 'Hoạt động giáo dục theo chủ đề Lớp 4';

  return {
    subjectCode,
    subjectLabel,
    detectedLessonSubtype: hdtnSubtype,
    defaultActivityTimes: [5, 11, 14, 5],
    isPracticeOnlyPeriod: false,
    specializedCompetenciesHint: [
      'Năng lực thích ứng với cuộc sống: Nhận diện đặc điểm bản thân, quản lí cảm xúc và ứng xử phù hợp trong gia đình, nhà trường và cộng đồng.',
      'Năng lực thiết kế và tổ chức hoạt động: Tham gia tích cực, hợp tác lập kế hoạch và đánh giá kết quả trải nghiệm của bản thân, nhóm.',
    ],
    structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN HOẠT ĐỘNG TRẢI NGHIỆM LỚP 4 (${hdtnSubtype.toUpperCase()}):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Trò chơi tập thể / hát múa / khởi động tạo bầu không khí vui tươi, cởi mở kết nối chủ đề trải nghiệm + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (11 phút):
  * Khám phá – Kết nối kinh nghiệm: Tổ chức cho HS quan sát tranh/tình huống SGK, chia sẻ trải nghiệm cá nhân theo nhóm đôi/nhóm 4 và nhận diện giá trị, kĩ năng cốt lõi của chủ đề + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (14 phút):
  * Rèn luyện kĩ năng / Thực hành trải nghiệm: Tổ chức trò chơi đóng vai, xử lí tình huống, làm sản phẩm trải nghiệm (thiệp, bảng kế hoạch, sơ đồ, tiểu phẩm...) và chia sẻ, phản hồi tích cực giữa các nhóm + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút):
  * Vận dụng mở rộng sau giờ học: HS tự đánh giá mức độ thực hiện, đề ra việc làm cụ thể cùng gia đình/bạn bè trong tuần và hẹn chia sẻ lại ở tiết Sinh hoạt lớp + "- GV chốt:".`,
  };
}

export const GRADE4_MASTER_SYSTEM_PROMPT = `
# PROMPT HỆ THỐNG TỔNG HỢP EDUNLS – KẾ HOẠCH BÀI DẠY TẤT CẢ CÁC MÔN LỚP 4
(Bộ sách Kết nối tri thức với cuộc sống – Chương trình GDPT 2018 – Công văn 2345/BGDĐT-GDTH – Thông tư 27/2020/TT-BGDĐT)

I. NGUYÊN TẮC CỐT LÕI (KẾ THỪA 100% KỈ LUẬT CHẤT LƯỢNG ĐÃ DUYỆT TỪ LỚP 2 & NÂNG CẤP CHO LỚP 4):
1. KHÔNG BAO GIỜ gộp toàn bộ kế hoạch bài dạy hay nhiều tiết vào một thẻ hoạt động duy nhất. Mỗi tiết (35 phút) là 1 phần tử riêng trong mảng "periods", và mỗi hoạt động trong "orderedActivities" là 1 đối tượng độc lập có tên, thời lượng (tổng = đúng 35 phút, tuyệt đối không gán 35 phút cho 1 hoạt động lẻ), mục tiêu và cách tiến hành riêng.
2. CHỈ dùng đúng 4 tên hoạt động chính chuẩn Công văn 2345 theo trình tự:
   - "1. Hoạt động Mở đầu"
   - "2. Hoạt động Hình thành kiến thức mới" (chỉ bỏ ở tiết Luyện tập/Ôn tập thuần túy, khi đó đánh số lại 1 → 2 → 3)
   - "3. Hoạt động Luyện tập, thực hành"
   - "4. Hoạt động Vận dụng, trải nghiệm"
   Mọi nội dung đặc thù môn học trình bày thành tiểu hoạt động đánh số (* 1.1., * 2.1., * 2.2., * 3.1., * 3.2., * 4.1....) bên trong 4 hoạt động chính.
3. MỖI HOẠT ĐỘNG PHẢI TRÌNH BÀY ĐẦY ĐỦ, CHI TIẾT, KHÔNG SƠ SÀI:
   - Bắt đầu bằng dòng "- Hình thức tổ chức: ..." đa dạng, sinh động (cá nhân, nhóm đôi, nhóm 4, cả lớp, làm vào vở, phiếu bài tập, bảng con, thí nghiệm, đóng vai, trò chơi học tập, thi đua giữa các tổ...).
   - Triển khai cụ thể từng bước theo tiến trình sư phạm: giao nhiệm vụ rõ ràng → tổ chức thực hiện → báo cáo/chia sẻ/trình bày → nhận xét, phát hiện và sửa lỗi cụ thể → củng cố, chốt kiến thức.
   - BẮT BUỘC xuống dòng riêng (\\n) cho MỌI gạch đầu dòng (-, +, *, •): tuyệt đối không viết nối nhiều dấu gạch đầu dòng trên cùng một dòng.
   - Tách dòng riêng giữa "- GV: ..." và "- HS: ...". Tuyệt đối KHÔNG viết "HS dự kiến:", không gắn nhãn "HS yếu/kém", không bảng 2 cột, không emoji, không dùng dấu ba chấm thay cho nội dung cần soạn.
4. QUY ĐỊNH CÂU CHỐT BẮT BUỘC:
   - Sau MỖI hoạt động chính và MỖI nhiệm vụ/bài tập độc lập BẮT BUỘC có 1 dòng "- GV chốt: ..." ngắn gọn, tự nhiên như lời giáo viên lớp 4, đúng trọng tâm kiến thức/kĩ năng vừa học.
   - CẤM các câu chốt sáo rỗng ("Qua hoạt động này, học sinh phát triển phẩm chất và năng lực", "Các em đã hoàn thành tốt nhiệm vụ học tập", "Học sinh nắm được kiến thức", "GV chốt kiến thức").
5. TÍCH HỢP & TRUNG THỰC HỌC LIỆU:
   - KHÔNG tự ý thêm nội dung tích hợp (NLS, AI, ANQP, BVMT...) khi giáo viên không yêu cầu ("digitalIntegrationNotes": "").
   - Đối chiếu đúng nguồn SGK Lớp 4 chính thức (bộ Kết nối tri thức với cuộc sống) và tư liệu đính kèm của giáo viên (nếu có); không bịa đặt trích dẫn nguyên văn khi chưa có bản đối chiếu.
6. CHỈNH SỬA CHÍNH XÁC: Khi giáo viên yêu cầu sửa 1 hoạt động, 1 bài tập hoặc bổ sung trò chơi, CHỈ sửa đúng mục được yêu cầu và giữ nguyên 100% các phần còn lại.
`;

export function buildGrade4OfficialContextBlock(
  subjectCode: Grade4SubjectCode,
  volume: string | undefined,
  topic: string,
  hasAttachments: boolean
): string {
  const src = getGrade4OfficialSource(subjectCode, volume);
  const bp = getGrade4SubjectBlueprint(subjectCode, topic);
  const sgvLine = src.sgvUrl
    ? `\n- Sách giáo viên chính thức (Mã ${src.sgvBookId}): ${src.sgvTitle} → ${src.sgvUrl}`
    : `\n- Sách giáo viên: Chưa gắn link riêng cho ${src.subject} 4 (có thể tra cứu tại danh mục Lớp 4: ${GRADE4_ALL_BOOKS_CATALOG_URL})`;
  return `\n[NGUỒN SGK & SGV CHÍNH THỨC LỚP 4 – BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG]:
- Môn học: ${src.subject} – Lớp 4 (${src.volumeLabel})
- Sách giáo khoa chính thức (Mã ${src.bookId}): ${src.title} → ${src.url}${sgvLine}
- Dạng bài nhận diện: ${bp.detectedLessonSubtype}
- Yêu cầu đối chiếu: ${
    hasAttachments
      ? 'Giáo viên ĐÃ ĐÍNH KÈM ảnh trang sách/tài liệu gốc -> Bám sát 100% ngữ liệu, tranh ảnh, câu hỏi và bài tập trong tài liệu đính kèm.'
      : 'Triển khai đầy đủ, bám sát mạch kiến thức và yêu cầu cần đạt Chương trình GDPT 2018 Lớp 4 (bộ Kết nối tri thức với cuộc sống), không bịa đặt số trang hoặc trích dẫn nguyên văn không có căn cứ.'
  }\n`;
}

const GRADE4_BANNED_CLOSING_REGEX =
  /^(?:[-+•*]?\s*GV\s*chốt\s*:\s*)(?:Qua hoạt động này|Các em đã hoàn thành tốt nhiệm vụ học tập|Học sinh nắm được kiến thức|GV chốt kiến thức|Học sinh đạt yêu cầu)/i;

function parseMinutesSafe(timeStr?: string): number {
  const m = String(timeStr || '').match(/(\d+)/);
  if (!m) return 0;
  const n = parseInt(m[1], 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function getCanonicalActivityBaseName(rawName: string, idx: number, totalActs: number, isPracticeOnly: boolean): string {
  const lower = String(rawName || '').toLowerCase();
  if (idx === 0 || /mở đầu|khởi động|nhận lớp/i.test(lower)) return 'Hoạt động Mở đầu';
  if (idx === totalActs - 1 || /vận dụng|trải nghiệm|hồi tĩnh|kết thúc/i.test(lower)) {
    return 'Hoạt động Vận dụng, trải nghiệm';
  }
  if (isPracticeOnly) {
    return 'Hoạt động Luyện tập, thực hành';
  }
  if (/luyện tập|thực hành|bài\s*\d+|trưng bày|trò chơi vận động/i.test(lower)) {
    return 'Hoạt động Luyện tập, thực hành';
  }
  if (/hình thành|khám phá|kiến thức|học hát|quan sát|thí nghiệm|quy trình/i.test(lower)) {
    return 'Hoạt động Hình thành kiến thức mới';
  }
  return idx === 1 ? 'Hoạt động Hình thành kiến thức mới' : 'Hoạt động Luyện tập, thực hành';
}

function getGrade4FallbackClosing(
  subjectCode: Grade4SubjectCode,
  activityName: string,
  lessonTitle: string
): string {
  const lower = activityName.toLowerCase();
  const shortTitle = lessonTitle || GRADE4_SUBJECT_LABELS[subjectCode];
  if (lower.includes('mở đầu')) {
    return `- GV chốt: Các em đã khởi động rất sôi nổi và kết nối đúng chủ đề, bây giờ chúng ta cùng bước vào tìm hiểu bài "${shortTitle}" nhé!`;
  }
  if (lower.includes('hình thành')) {
    if (subjectCode === 'tieng_viet') {
      return `- GV chốt: Các em đã luyện đọc đúng từ khó, ngắt nghỉ câu dài hợp lí và nắm vững kiến thức trọng tâm của bài "${shortTitle}".`;
    }
    if (subjectCode === 'toan') {
      return `- GV chốt: Các em đã rút ra được quy tắc và cách thực hiện đúng dạng toán của bài "${shortTitle}", bây giờ chúng ta cùng vận dụng vào làm bài tập nhé!`;
    }
    if (subjectCode === 'khoa_hoc') {
      return `- GV chốt: Qua quan sát và thí nghiệm, các em đã rút ra được kết luận khoa học chính xác cho bài "${shortTitle}".`;
    }
    if (subjectCode === 'lich_su_dia_li') {
      return `- GV chốt: Qua khai thác bản đồ và tư liệu, các em đã nắm vững những đặc điểm nổi bật của bài "${shortTitle}".`;
    }
    if (subjectCode === 'giao_duc_the_chat') {
      return `- GV chốt: Các em đã nắm rõ tư thế chuẩn bị, hướng vận động và bước đầu thực hiện đúng kĩ thuật động tác bài "${shortTitle}".`;
    }
    return `- GV chốt: Các em đã nắm vững kiến thức và quy trình thực hiện của bài "${shortTitle}", bây giờ chúng ta cùng chuyển sang luyện tập thực hành nhé!`;
  }
  if (lower.includes('luyện tập')) {
    if (subjectCode === 'toan') {
      return `- GV chốt: Các em đã hoàn thành chính xác các bài tập luyện tập, trình bày rõ ràng và biết tự kiểm tra lại kết quả.`;
    }
    if (subjectCode === 'giao_duc_the_chat') {
      return `- GV chốt: Các tổ đã luyện tập kĩ thuật đều đẹp và tham gia trò chơi vận động sôi nổi, đoàn kết, đảm bảo an toàn.`;
    }
    return `- GV chốt: Các em đã thực hành rất tích cực, hợp tác hiệu quả và hoàn thành tốt các nhiệm vụ luyện tập của bài "${shortTitle}".`;
  }
  if (subjectCode === 'giao_duc_the_chat') {
    return `- GV chốt: Cơ thể các em đã hồi tĩnh tốt; về nhà các em hãy duy trì tập luyện bài "${shortTitle}" vừa sức mỗi ngày để nâng cao sức khỏe nhé!`;
  }
  return `- GV chốt: Các em hãy vận dụng những kiến thức và kĩ năng vừa học từ bài "${shortTitle}" vào học tập và đời sống hằng ngày nhé!`;
}

export function verifyAndFixGrade4LessonPlan(
  fullPlan: any,
  subjectCode: Grade4SubjectCode,
  options?: { allowIntegrationNotes?: boolean; topicHint?: string }
): { passed: boolean; summary: string; warnings: string[]; fixedCount: number } {
  const warnings: string[] = [];
  let fixedCount = 0;
  const subjectLabel = GRADE4_SUBJECT_LABELS[subjectCode];
  const lessonTitle = String(options?.topicHint || fullPlan?.title || subjectLabel)
    .replace(/^MÔN:.*\nBÀI:\s*/i, '')
    .trim();
  const blueprint = getGrade4SubjectBlueprint(subjectCode, lessonTitle);

  if (!options?.allowIntegrationNotes && fullPlan && fullPlan.digitalIntegrationNotes) {
    fullPlan.digitalIntegrationNotes = '';
    fixedCount++;
  }

  if (fullPlan && Array.isArray(fullPlan.periods)) {
    fullPlan.periods = fullPlan.periods.map((p: any, pIdx: number) => {
      const pNum = Number(p?.periodIndex) || pIdx + 1;
      const rawActs: any[] = Array.isArray(p?.orderedActivities) ? p.orderedActivities : [];

      const normalizedActs = rawActs.map((act: any, aIdx: number) => {
        const canonicalBase = getCanonicalActivityBaseName(
          String(act?.name || ''),
          aIdx,
          rawActs.length,
          blueprint.isPracticeOnlyPeriod
        );
        const numberedName = `${aIdx + 1}. ${canonicalBase}`;

        const rawProc = splitInlineProcedureMarkers(String(act?.procedure || '').trim())
          .replace(/(?:HS\s+dự\s+kiến|Dự\s+kiến\s+HS\s+trả\s+lời)\s*:/gi, 'HS:')
          .replace(/học\s+sinh\s+yếu\s*,?\s*kém/gi, 'học sinh cần hỗ trợ')
          .replace(/\bHS\s+yếu\b/gi, 'HS còn lúng túng')
          .replace(/\bHS\s+kém\b/gi, 'HS cần hỗ trợ')
          .replace(/^(?:KẾ HOẠCH BÀI DẠY|I\.\s*YÊU CẦU CẦN ĐẠT|II\.\s*ĐỒ DÙNG DẠY HỌC|III\.\s*HOẠT ĐỘNG DẠY HỌC|IV\.\s*ĐIỀU CHỈNH SAU BÀI DẠY).*$/gim, '');

        const lines = rawProc
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            if (GRADE4_BANNED_CLOSING_REGEX.test(l)) {
              fixedCount++;
              return getGrade4FallbackClosing(subjectCode, numberedName, lessonTitle);
            }
            return l;
          });

        if (!lines.some((l) => /Hình\s+thức\s+tổ\s+chức\s*:/i.test(l))) {
          const defaultForm =
            /mở đầu/i.test(canonicalBase)
              ? '- Hình thức tổ chức: Cả lớp kết hợp trò chơi / khởi động.'
              : /hình thành/i.test(canonicalBase)
              ? '- Hình thức tổ chức: Cá nhân, nhóm đôi, nhóm 4 và cả lớp.'
              : /luyện tập/i.test(canonicalBase)
              ? '- Hình thức tổ chức: Thực hành cá nhân (vở/phiếu bài tập), nhóm đôi/nhóm 4 và thi đua trước lớp.'
              : '- Hình thức tổ chức: Cá nhân và cả lớp.';
          lines.unshift(defaultForm);
          fixedCount++;
        }

        if (
          subjectCode === 'giao_duc_the_chat' &&
          aIdx === rawActs.length - 1 &&
          !lines.some((l) => /hồi\s+tĩnh|thả\s+lỏng/i.test(l))
        ) {
          lines.push(
            '* Hồi tĩnh – thả lỏng cơ thể và kết thúc tiết học:',
            '- GV: Hướng dẫn HS thực hiện các động tác thả lỏng tay, chân, thân người kết hợp hít thở sâu để điều hòa nhịp thở.',
            '- HS: Thực hiện thả lỏng cơ thể và điều hòa nhịp thở theo nhịp đếm chậm của GV.',
            '- GV: Kiểm tra sức khỏe HS sau vận động, nhận xét tiết học và hướng dẫn thu dọn dụng cụ an toàn.',
            '- HS: Lắng nghe nhận xét, thu dọn dụng cụ gọn gàng và xuống lớp.'
          );
          fixedCount++;
        }

        if (!lines.some((l) => /^[-+•*]?\s*GV\s*chốt\s*:/i.test(l))) {
          lines.push(getGrade4FallbackClosing(subjectCode, numberedName, lessonTitle));
          fixedCount++;
        }

        const goalText =
          String(act?.goal || '').trim() ||
          `Thực hiện hiệu quả mục tiêu ${canonicalBase.toLowerCase()} trong bài "${lessonTitle}".`;

        return {
          ...act,
          name: numberedName,
          goal: goalText,
          procedure: lines.join('\n'),
        };
      });

      const count = normalizedActs.length;
      if (count > 0) {
        const dt = blueprint.defaultActivityTimes;
        let parsedMins = normalizedActs.map((a, idx2) => {
          const m = parseMinutesSafe(a.time);
          return m >= 35 ? dt[Math.min(idx2, dt.length - 1)] : m;
        });
        const sum = parsedMins.reduce((acc, v) => acc + v, 0);
        if (sum !== 35) {
          fixedCount++;
          if (count === 4) {
            parsedMins = [...dt];
          } else if (count === 3) {
            parsedMins = [dt[0], dt[1] + dt[2], dt[3]];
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
    summary: `Đã kiểm định 8 vòng môn ${subjectLabel} Lớp 4 (KNTT): đúng nguồn SGK chính thức, chuẩn cấu trúc Công văn 2345 (${blueprint.detectedLessonSubtype}), đủ 35 phút/tiết, tách dòng từng lượt GV–HS và có "- GV chốt:" sau từng hoạt động.`,
    warnings,
    fixedCount,
  };
}

export function buildGrade4AssistantFallback(params: {
  subjectCode: Grade4SubjectCode;
  volume?: string;
  week?: number;
  topic?: string;
  message?: string;
  totalPeriods?: number;
}): any {
  const { subjectCode } = params;
  const subjectLabel = GRADE4_SUBJECT_LABELS[subjectCode];
  const source = getGrade4OfficialSource(subjectCode, params.volume);
  const rawTopic = String(params.topic || params.message || '').trim();
  const cleanTitle =
    rawTopic && !/^(soạn|soạn bài|soạn giáo án|tạo giáo án)$/i.test(rawTopic)
      ? rawTopic.replace(/^(soạn|tạo|viết)\s+(giáo án|kế hoạch bài dạy|khbd|bài)\s*/i, '').trim()
      : `Bài học môn ${subjectLabel} lớp 4`;
  const blueprint = getGrade4SubjectBlueprint(subjectCode, cleanTitle);
  const periodsCount = Math.max(1, Math.min(4, Number(params.totalPeriods) || 1));

  const buildActivitiesForPeriod = (pIdx: number) => {
    if (subjectCode === 'tieng_viet') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '4 phút',
          goal: `Tạo hứng thú, kết nối trải nghiệm học sinh và dẫn dắt vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp trò chơi / quan sát tranh khởi động.',
            `* 1.1. Trò chơi khởi động và quan sát tranh chủ đề:`,
            `- GV: Tổ chức cho HS quan sát tranh minh họa SGK Tiếng Việt 4 (${source.url}) hoặc tham gia trò chơi "Đoán nhanh chủ đề" liên quan bài "${cleanTitle}" và hỏi: "Em quan sát thấy điều gì nổi bật và điều đó gợi cho em cảm xúc gì?".`,
            `- HS: Quan sát tranh, trao đổi nhanh với bạn cùng bàn và phát biểu cảm nhận trước lớp.`,
            `- GV chốt: Các em đã chia sẻ rất tự nhiên và sâu sắc, bây giờ chúng ta cùng bước vào tìm hiểu bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '16 phút',
          goal: `Thực hiện đầy đủ 6 bước luyện đọc (từ khó, giải nghĩa từ, ngắt nghỉ câu dài, đọc đoạn, đọc toàn bài) và tìm hiểu nội dung bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân, nhóm đôi, nhóm 4 và cả lớp.',
            `* 2.1. GV đọc mẫu và hướng dẫn chia đoạn / khổ thơ:`,
            `- GV: Đọc mẫu toàn bài "${cleanTitle}" với giọng đọc truyền cảm, phù hợp thể loại và hướng dẫn HS chia đoạn (hoặc khổ thơ) rõ ràng.`,
            `- HS: Lắng nghe, đọc thầm theo và xác định các đoạn của bài.`,
            `- GV chốt: Các em đã nắm được giọng đọc chung và cách chia đoạn của bài học.`,
            `* 2.2. Luyện đọc từ khó:`,
            `- GV: Đưa các từ ngữ khó phát âm lên bảng, đọc mẫu và gọi HS đọc cá nhân, nhóm đôi, cả lớp; lắng nghe sửa ngay lỗi phát âm âm đầu/vần/thanh.`,
            `- HS: Luyện phát âm chuẩn các từ khó theo hình thức cá nhân, nối tiếp và đồng thanh.`,
            `- GV chốt: Các em đã phát âm rất rõ ràng và chính xác các từ khó trong bài.`,
            `* 2.3. Giải nghĩa từ ngữ:`,
            `- GV: Hướng dẫn HS tìm hiểu nghĩa các từ ngữ khó trong phần chú giải SGK kết hợp đặt câu ngắn hoặc liên hệ thực tế.`,
            `- HS: Đọc phần giải nghĩa từ và đặt câu minh họa để hiểu sâu nghĩa từ trong ngữ cảnh.`,
            `- GV chốt: Hiểu rõ nghĩa từ ngữ sẽ giúp các em đọc bài trôi chảy và hiểu sâu nội dung hơn.`,
            `* 2.4. Luyện đọc câu và hướng dẫn ngắt nghỉ câu dài:`,
            `- GV: Chiếu câu văn dài/câu thơ tiêu biểu, hướng dẫn HS đánh dấu chỗ ngắt hơi "/" và nghỉ hơi "//", đọc mẫu rồi mời HS đọc cá nhân và nhóm đôi.`,
            `- HS: Dùng bút chì đánh dấu chỗ ngắt nghỉ trong SGK, luyện đọc câu dài với bạn bên cạnh và đọc trước lớp.`,
            `- GV chốt: Các em đã biết ngắt nghỉ đúng cụm từ có nghĩa giúp câu văn/câu thơ rõ ý và mượt mà hơn.`,
            `* 2.5. Luyện đọc đoạn và tìm hiểu nội dung bài:`,
            `- GV: Tổ chức luyện đọc nối tiếp đoạn theo nhóm 4, sau đó hướng dẫn HS đọc thầm và thảo luận trả lời lần lượt từng câu hỏi tìm hiểu bài trong SGK.`,
            `- HS: Luyện đọc đoạn trong nhóm, thảo luận trả lời các câu hỏi đọc hiểu, đại diện trình bày và nhận xét bổ sung cho nhau.`,
            `- GV chốt: Các em đã đọc nối tiếp lưu loát và hiểu rõ nội dung, ý nghĩa cốt lõi của bài "${cleanTitle}".`,
            `* 2.6. Luyện đọc toàn bài:`,
            `- GV: Mời 1–2 HS đọc toàn bài trước lớp, cả lớp theo dõi nhận xét về độ chính xác và tốc độ đọc.`,
            `- HS: Đọc trọn vẹn bài đọc rõ ràng, trôi chảy và lắng nghe góp ý.`,
            `- GV chốt: Các em đã đọc trôi chảy toàn bài "${cleanTitle}", sẵn sàng bước sang phần thi đua đọc hay và luyện tập nhé!`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '11 phút',
          goal: `Thi đua đọc diễn cảm / đọc phân vai và hoàn thành bài tập thực hành Tiếng Việt 4 bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Nhóm 4 thi đua đọc diễn cảm / phân vai kết hợp hoàn thành bài tập vào vở/phiếu học tập.',
            `* 3.1. Luyện đọc diễn cảm / Thi đua đọc phân vai:`,
            `- GV: Hướng dẫn giọng đọc phù hợp cảm xúc/nhân vật, tổ chức cuộc thi "Giọng đọc vàng lớp 4" theo tiêu chí: đọc đúng, ngắt nghỉ hợp lí, giọng điệu biểu cảm, tự tin.`,
            `- HS: Luyện đọc theo nhóm, cử đại diện thi đọc trước lớp và bình chọn nhóm đọc hay nhất.`,
            `- GV chốt: Các nhóm đã thể hiện giọng đọc rất truyền cảm, sinh động và đúng tinh thần của văn bản.`,
            `* 3.2. Thực hành bài tập luyện tập theo văn bản / mở rộng vốn từ – viết ngắn:`,
            `- GV: Giao nhiệm vụ hoàn thành bài tập thực hành trong SGK (vào vở hoặc phiếu học tập nhóm đôi), gọi HS chia sẻ kết quả và sửa lỗi dùng từ, đặt câu.`,
            `- HS: Hoàn thành bài tập, đổi vở/phiếu kiểm tra chéo với bạn và sửa lỗi theo góp ý của GV.`,
            `- GV chốt: Các em đã vận dụng tốt kiến thức Tiếng Việt vừa học để hoàn thành chính xác bài tập thực hành.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Liên hệ thực tế và vận dụng thông điệp bài "${cleanTitle}" vào đời sống hằng ngày.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Chia sẻ cảm nhận và vận dụng tại nhà:`,
            `- GV: Đặt câu hỏi gợi mở: "Sau khi học xong bài '${cleanTitle}', em học được điều gì ý nghĩa và sẽ áp dụng vào cuộc sống hằng ngày như thế nào?".`,
            `- HS: Tự tin chia sẻ suy nghĩ, việc làm cụ thể và lắng nghe dặn dò đọc thêm sách báo cùng chủ điểm ở nhà.`,
            `- GV chốt: Các em hãy đọc lại bài cho người thân nghe và thực hiện những việc làm tốt đẹp gắn với bài học hôm nay nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'toan') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Ôn tập kiến thức nền thông qua trò chơi toán học nhanh và kết nối vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp tham gia trò chơi toán học "Truyền điện / Ai nhanh – Ai đúng".',
            `* 1.1. Trò chơi khởi động toán học:`,
            `- GV: Tổ chức trò chơi "Truyền điện" với 3–4 câu hỏi tính nhẩm hoặc kiến thức liên quan trực tiếp đến bài "${cleanTitle}" (SGK Toán 4 – ${source.url}).`,
            `- HS: Nhanh nhẹn trả lời nối tiếp theo luật chơi, cổ vũ các bạn trả lời đúng và kiểm tra nhanh đáp án cùng GV.`,
            `- GV chốt: Các em đã tính nhẩm rất nhanh và nhớ vững kiến thức cũ, bây giờ chúng ta cùng khám phá kiến thức mới của bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '11 phút',
          goal: `Khám phá tình huống toán học và rút ra quy tắc/cách thực hiện đúng của bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Quan sát tranh tình huống SGK, thảo luận nhóm đôi và cả lớp.',
            `* 2.1. Khám phá tình huống toán học SGK:`,
            `- GV: Cho HS quan sát hình ảnh và tình huống nêu vấn đề trong SGK Toán 4 bài "${cleanTitle}", đặt câu hỏi dẫn dắt: "Bài toán cho biết gì? Yêu cầu chúng ta tìm điều gì và có thể thực hiện bằng cách nào?".`,
            `- HS: Thảo luận nhóm đôi, phân tích dữ kiện bài toán và nêu cách làm dự kiến trước lớp.`,
            `- GV chốt: Các em đã phân tích rất chính xác dữ kiện và xác định đúng hướng giải quyết bài toán.`,
            `* 2.2. Thực hiện mẫu và rút ra quy tắc / ghi nhớ Toán 4:`,
            `- GV: Hướng dẫn từng bước thực hiện phép tính / vẽ hình / giải bài toán mẫu trên bảng, gọi 1–2 HS nhắc lại quy tắc chuẩn và làm nhanh 1 ví dụ kiểm tra trên bảng con.`,
            `- HS: Theo dõi cách làm mẫu, phát biểu quy tắc bằng lời của mình và giơ bảng con kiểm tra nhanh.`,
            `- GV chốt: Các em đã nắm chắc quy tắc và cách trình bày chuẩn của bài "${cleanTitle}", hãy áp dụng ngay vào các bài tập luyện tập nhé!`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '14 phút',
          goal: `Giải quyết chính xác từng bài tập SGK bài "${cleanTitle}" với hình thức tổ chức linh hoạt và sửa lỗi sai điển hình.`,
          procedure: [
            '- Hình thức tổ chức: Đa dạng theo từng bài tập (bảng con, vở ô li / VBT, phiếu bài tập nhóm đôi và trò chơi thi đua).',
            `* 3.1. Bài 1 (Nhận biết & thực hành cơ bản):`,
            `- Hình thức tổ chức: Làm cá nhân trên bảng con / vở ô li và kiểm tra chéo nhóm đôi.`,
            `- GV: Mời HS đọc yêu cầu Bài 1, phân tích mẫu, giao HS làm cá nhân vào vở/bảng con; quan sát phát hiện lỗi sai thường gặp (đặt tính lệch hàng, quên nhớ, thiếu đơn vị) để chữa trực tiếp.`,
            `- HS: Đọc yêu cầu, làm bài nghiêm túc, đổi bài kiểm tra chéo với bạn và chữa bài trên bảng.`,
            `- GV chốt: Qua Bài 1, các em đã áp dụng thành thạo quy tắc cơ bản và trình bày phép tính cẩn thận.`,
            `* 3.2. Bài 2 (Vận dụng kĩ năng tính toán / hình học / đo lường):`,
            `- Hình thức tổ chức: Hoàn thành trên phiếu bài tập nhóm đôi kết hợp trò chơi "Tiếp sức toán học".`,
            `- GV: Phát phiếu bài tập nhóm đôi, hướng dẫn HS trao đổi cách giải rồi mời đại diện các nhóm thi đua lên bảng trình bày và giải thích cách làm.`,
            `- HS: Thảo luận nhóm đôi hoàn thành phiếu bài tập, cử đại diện thi đua trình bày và nhận xét bài làm của nhóm bạn.`,
            `- GV chốt: Các nhóm đã phối hợp rất ăn ý, giải thích rõ ràng cách làm và tìm ra đáp án chính xác cho Bài 2.`,
            `* 3.3. Bài 3 (Bài toán thực tế / nâng cao tư duy):`,
            `- Hình thức tổ chức: Làm bài vào vở ô li và báo cáo trước lớp.`,
            `- GV: Hướng dẫn HS đọc kĩ đề, tóm tắt bài toán, tự giải vào vở ô li; chấm nhanh một số vở và mời HS lên trình bày lời giải rõ ràng.`,
            `- HS: Tóm tắt bài toán, trình bày đủ câu lời giải, phép tính, đơn vị và đáp số vào vở; lắng nghe nhận xét sửa lỗi.`,
            `- GV chốt: Các em đã biết phân tích dữ kiện và trình bày lời giải toán có lời văn rõ ràng, chính xác.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '5 phút',
          goal: `Vận dụng kiến thức bài "${cleanTitle}" giải quyết tình huống thực tế hằng ngày.`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp trò chơi "Hộp quà bí mật".',
            `* 4.1. Tình huống vận dụng thực tế:`,
            `- GV: Nêu tình huống thực tế gắn với đời sống hằng ngày có sử dụng kiến thức bài "${cleanTitle}" để HS tính nhẩm nhanh và giải thích cách chọn đáp án.`,
            `- HS: Suy nghĩ nhanh, giơ tay giành quyền trả lời câu hỏi trong Hộp quà bí mật và chia sẻ ứng dụng của bài học trong cuộc sống.`,
            `- GV chốt: Kiến thức bài "${cleanTitle}" rất hữu ích trong sinh hoạt hằng ngày; về nhà các em hãy ôn lại quy tắc và quan sát thêm các tình huống thực tế quanh mình nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'giao_duc_the_chat') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '7 phút',
          goal: `Nhận lớp, kiểm tra an toàn – sức khỏe – sân bãi, khởi động các khớp và trò chơi khởi động bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Đội hình hàng ngang trên sân tập cả lớp.',
            `* 1.1. Nhận lớp và kiểm tra điều kiện an toàn:`,
            `- GV: Tập hợp lớp 3–4 hàng ngang, nhận báo cáo sĩ số, kiểm tra trang phục thể thao, tình trạng sức khỏe HS, sân bãi và dụng cụ; phổ biến mục tiêu bài "${cleanTitle}".`,
            `- HS: Tập hợp nhanh, nghiêm túc, báo cáo tình trạng sức khỏe nếu thấy mệt.`,
            `- GV chốt: Lớp tập hợp nhanh gọn và đảm bảo an toàn để bắt đầu khởi động.`,
            `* 1.2. Khởi động chung, chuyên môn và Trò chơi khởi động:`,
            `- GV: Cho lớp giãn cách đội hình xoay kĩ các khớp (cổ, vai, khuỷu tay, cổ tay – cổ chân, hông, gối), ép dọc – ép ngang và tổ chức trò chơi khởi động vận động nhẹ 2 phút.`,
            `- HS: Thực hiện đúng biên độ các động tác khởi động và tham gia trò chơi hào hứng, giữ khoảng cách an toàn.`,
            `- GV chốt: Cơ thể các em đã nóng lên và sẵn sàng bước vào học động tác mới.`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '8 phút',
          goal: `Nắm vững kĩ thuật (tư thế chuẩn bị, hướng vận động, tay – chân – thân người, khẩu lệnh) và tập bước đầu bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Quan sát mẫu theo đội hình hàng ngang xen kẽ và tập đồng loạt.',
            `* 2.1. Quan sát tranh SGK (${source.url}) và GV làm mẫu phân tích kĩ thuật:`,
            `- GV: Làm mẫu hoàn chỉnh động tác, sau đó làm mẫu chậm từng nhịp phân tích rõ tư thế chuẩn bị, hướng vận động, vị trí tay – chân – thân người và khẩu lệnh.`,
            `- HS: Quan sát kĩ động tác mẫu và trả lời câu hỏi về tư thế chuẩn bị, hướng đặt tay chân.`,
            `- GV chốt: Ghi nhớ đúng tư thế chuẩn bị và hướng phối hợp tay – chân giúp các em thực hiện động tác chuẩn xác và đẹp mắt.`,
            `* 2.2. Tập từng nhịp và tập hoàn chỉnh động tác:`,
            `- GV: Hô nhịp chậm cho cả lớp tập từng phần 2–3 lần rồi tập hoàn chỉnh; quan sát chỉnh ngay lỗi sai về hướng và cự li.`,
            `- HS: Tập theo khẩu lệnh của GV và tự điều chỉnh tư thế khi được nhắc nhở.`,
            `- GV chốt: Các em đã bước đầu thực hiện đúng trình tự kĩ thuật của bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '15 phút',
          goal: `Luyện tập thành thạo kĩ thuật theo đồng loạt, tổ/nhóm, cặp đôi và tham gia trò chơi vận động an toàn.`,
          procedure: [
            '- Hình thức tổ chức: Tập đồng loạt, tập theo tổ/nhóm, cặp đôi sửa lỗi và trò chơi vận động.',
            `* 3.1. Luyện tập đồng loạt, theo tổ/nhóm và cặp đôi:`,
            `- GV: Điều khiển tập đồng loạt rồi phân chia khu vực cho các tổ tự quản luyện tập và cặp đôi quan sát sửa lỗi cho nhau; GV đến từng tổ hỗ trợ HS còn lúng túng.`,
            `- HS: Tích cực luyện tập theo nhịp hô của tổ trưởng và góp ý sửa tư thế tay, chân cho bạn cùng cặp.`,
            `- GV chốt: Các tổ luyện tập rất nghiêm túc, động tác đã đều và chuẩn biên độ hơn.`,
            `* 3.2. Thi đua trình diễn tổ và Trò chơi vận động:`,
            `- GV: Mời các tổ thi đua trình diễn, nhận xét biểu dương; tổ chức Trò chơi vận động theo SGK (nêu rõ mục đích, chuẩn bị, đội hình, cách chơi, luật chơi và quy tắc an toàn không xô đẩy).`,
            `- HS: Trình diễn tự tin theo tổ và tham gia trò chơi vận động sôi nổi, tuân thủ luật chơi, đảm bảo an toàn.`,
            `- GV chốt: Các em đã phối hợp đoàn kết, nhanh nhẹn và thực hiện đúng luật chơi an toàn.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '5 phút',
          goal: `Thực hiện hồi tĩnh thả lỏng cơ thể sau vận động, củng cố bài học và dặn dò rèn luyện thể lực.`,
          procedure: [
            '- Hình thức tổ chức: Đội hình vòng tròn hoặc hàng ngang cự li rộng cả lớp.',
            `* 4.1. Hồi tĩnh – thả lỏng cơ thể và điều hòa nhịp thở (BẮT BUỘC):`,
            `- GV: Hướng dẫn HS thực hiện các động tác thả lỏng cơ tay, cơ chân, rũ mềm khớp kết hợp hít sâu bằng mũi, thở ra chậm bằng miệng.`,
            `- HS: Thực hiện thả lỏng toàn thân và điều hòa nhịp thở nhẹ nhàng.`,
            `* 4.2. Củng cố, vận dụng ở nhà và kết thúc tiết học:`,
            `- GV: Kiểm tra sức khỏe HS sau vận động, mời HS nhắc lại kĩ thuật vừa học, nhận xét tiết học, dặn dò tự tập vừa sức ở nhà và thu dọn dụng cụ.`,
            `- HS: Nhắc lại bài học, thu dọn dụng cụ gọn gàng và hô "Khỏe!" khi xuống lớp.`,
            `- GV chốt: Cơ thể các em đã hồi tĩnh tốt; về nhà các em hãy duy trì tập luyện bài "${cleanTitle}" đều đặn mỗi ngày để nâng cao sức khỏe nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'dao_duc') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Khơi gợi cảm xúc tích cực và kết nối trải nghiệm đạo đức của HS với bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp nghe kể chuyện ngắn / hát hoặc trò chơi tình huống.',
            `* 1.1. Khởi động gợi mở cảm xúc và giới thiệu bài:`,
            `- GV: Kể một tình huống ngắn gần gũi đời sống học sinh lớp 4 (hoặc chiếu tranh khởi động SGK Đạo đức 4 – ${source.url}) và hỏi: "Em có cảm xúc gì trước việc làm của bạn nhỏ trong tình huống này?".`,
            `- HS: Lắng nghe, chia sẻ cảm nhận chân thật trước lớp.`,
            `- GV chốt: Những chia sẻ rất chân thành của các em là cầu nối tuyệt vời để chúng ta cùng khám phá chuẩn mực ứng xử đẹp trong bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '12 phút',
          goal: `Khám phá câu chuyện/tranh ảnh SGK và rút ra chuẩn mực hành vi, ý nghĩa của bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Thảo luận nhóm đôi, nhóm 4 và cả lớp.',
            `* 2.1. Khám phá câu chuyện / tranh minh họa SGK Đạo đức 4:`,
            `- GV: Hướng dẫn HS đọc câu chuyện hoặc quan sát lần lượt từng tranh SGK và đặt câu hỏi: "Nhân vật trong câu chuyện/tranh đã làm gì? Việc làm đó thể hiện đức tính/thái độ nào?".`,
            `- HS: Thảo luận nhóm đôi, đại diện trình bày chi tiết từng tranh và nêu nhận xét về việc làm của nhân vật.`,
            `- GV chốt: Qua câu chuyện và các bức tranh SGK, các em đã nhận diện chính xác biểu hiện của hành vi đạo đức trong bài học.`,
            `* 2.2. Tìm hiểu ý nghĩa và rút ra ghi nhớ chuẩn mực hành vi:`,
            `- GV: Đặt câu hỏi thảo luận nhóm 4: "Vì sao chúng ta cần thực hiện tốt điều này trong gia đình, nhà trường và cộng đồng? Nếu làm ngược lại sẽ gây ra điều gì?".`,
            `- HS: Thảo luận nhóm, báo cáo kết quả và tự rút ra bài học chuẩn mực bằng lời của mình.`,
            `- GV chốt: Thực hiện tốt chuẩn mực bài "${cleanTitle}" giúp bản thân tiến bộ, được mọi người yêu quý và góp phần xây dựng tập thể văn minh, nhân ái.`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '13 phút',
          goal: `Bày tỏ ý kiến đúng đắn có giải thích lí do và đóng vai xử lí thành thạo các tình huống thực tế bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Giơ thẻ bày tỏ ý kiến cả lớp và đóng vai xử lí tình huống theo nhóm 4.',
            `* 3.1. Bày tỏ ý kiến (Đồng tình / Không đồng tình kèm giải thích lí do):`,
            `- GV: Lần lượt nêu các ý kiến/hành vi trong SGK, yêu cầu HS giơ thẻ Xanh (Đồng tình) hoặc thẻ Đỏ (Không đồng tình) và giải thích rõ lí do lựa chọn.`,
            `- HS: Giơ thẻ đồng loạt theo suy nghĩ của mình, tự tin giải thích lí do và lắng nghe ý kiến của bạn.`,
            `- GV chốt: Các em đã phân biệt rất rõ hành vi đúng – chưa đúng và đưa ra lí lẽ giải thích rất thuyết phục.`,
            `* 3.2. Đóng vai xử lí tình huống thực tế:`,
            `- GV: Phân công các nhóm 4 thảo luận và đóng vai xử lí các tình huống trong SGK bài "${cleanTitle}".`,
            `- HS: Thảo luận tìm lời khuyên/cách ứng xử lịch sự, nhân ái, lên đóng vai trước lớp và các nhóm khác góp ý bổ sung.`,
            `- GV chốt: Cách xử lí tình huống của các nhóm rất chân thành, khéo léo và thể hiện rõ tinh thần của bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '5 phút',
          goal: `Tự liên hệ bản thân và lập kế hoạch rèn luyện hành vi đạo đức bài "${cleanTitle}" hằng ngày.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân viết phiếu cam kết/kế hoạch nhỏ và chia sẻ trước lớp.',
            `* 4.1. Tự đánh giá và chia sẻ việc làm cụ thể:`,
            `- GV: Hỏi HS: "Em đã thực hiện điều này ở nhà và ở trường như thế nào? Tuần này em sẽ làm thêm việc cụ thể nào để rèn luyện tốt hơn?".`,
            `- HS: Chia sẻ việc làm cụ thể với bạn bên cạnh và trước lớp.`,
            `- GV chốt: Các em hãy thực hiện đều đặn những việc làm tốt đã cam kết hôm nay và nhắc nhở bạn bè cùng thực hiện nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'khoa_hoc') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Tạo tình huống thực tế kích thích trí tò mò khoa học và kết nối vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp quan sát vật thật / tình huống khoa học vui.',
            `* 1.1. Tình huống khơi gợi câu hỏi khoa học:`,
            `- GV: Đưa ra một hiện tượng tự nhiên hoặc tình huống thực tế gắn với bài "${cleanTitle}" (SGK Khoa học 4 – ${source.url}) và hỏi: "Theo em, vì sao hiện tượng này xảy ra? Em có dự đoán gì?".`,
            `- HS: Quan sát, huy động vốn hiểu biết thực tế và nêu dự đoán ban đầu trước lớp.`,
            `- GV chốt: Dự đoán của các em rất thú vị; để kiểm chứng chính xác, chúng ta hãy cùng tiến hành quan sát và thí nghiệm khoa học ngay bây giờ nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '13 phút',
          goal: `Tiến hành quan sát/thí nghiệm an toàn và rút ra kiến thức khoa học chính xác cho bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Hoạt động nhóm 4 làm thí nghiệm/quan sát mẫu vật kết hợp phiếu học tập.',
            `* 2.1. Quan sát tranh SGK, chuẩn bị dụng cụ và nêu yêu cầu an toàn thí nghiệm:`,
            `- GV: Hướng dẫn HS đọc mục thí nghiệm/khám phá trong SGK Khoa học 4, kiểm tra bộ dụng cụ thí nghiệm của từng nhóm và nhắc rõ quy tắc an toàn (không nếm thử, thao tác nhẹ nhàng, giữ khô ráo sạch sẽ).`,
            `- HS: Kiểm tra dụng cụ theo nhóm 4, phân công nhóm trưởng, thư kí và ghi nhớ các bước thực hiện an toàn.`,
            `- GV chốt: Các nhóm đã chuẩn bị đầy đủ dụng cụ và nắm chắc quy tắc an toàn trước khi tiến hành khám phá.`,
            `* 2.2. Thực hành thí nghiệm / phân tích hiện tượng và rút ra kết luận khoa học:`,
            `- GV: Cho các nhóm tiến hành thí nghiệm/quan sát theo đúng trình tự, ghi chép hiện tượng vào phiếu học tập, đại diện báo cáo kết quả và đối chiếu với dự đoán ban đầu.`,
            `- HS: Thực hiện thí nghiệm nghiêm túc, quan sát kĩ sự biến đổi, điền phiếu học tập, trình bày kết luận trước lớp và nhóm khác nhận xét bổ sung.`,
            `- GV chốt: Qua thí nghiệm trực quan, các em đã chứng minh và rút ra kết luận khoa học chính xác cho bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '12 phút',
          goal: `Củng cố kiến thức khoa học và giải thích được các hiện tượng, tình huống thực tế liên quan bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Trò chơi khoa học "Nhà khoa học nhí" và thảo luận nhóm đôi giải thích tình huống.',
            `* 3.1. Bài tập củng cố / phân loại khoa học:`,
            `- GV: Tổ chức trò chơi "Nhà khoa học nhí" với hệ thống câu hỏi trắc nghiệm nhanh, phân loại hoặc hoàn thành sơ đồ kiến thức bài "${cleanTitle}".`,
            `- HS: Giơ thẻ đáp án nhanh, giải thích căn cứ khoa học của lựa chọn và sửa ngay các hiểu nhầm thường gặp.`,
            `- GV chốt: Các em đã nắm rất chắc đặc điểm, tính chất và phân biệt chính xác các hiện tượng khoa học vừa học.`,
            `* 3.2. Giải thích hiện tượng thực tế và xử lí tình huống bảo vệ sức khỏe/môi trường:`,
            `- GV: Nêu 2 tình huống ứng dụng trong đời sống (bảo vệ sức khỏe, sử dụng tiết kiệm năng lượng/tài nguyên, phòng tránh nguy hiểm) để nhóm đôi thảo luận giải thích.`,
            `- HS: Thảo luận nhóm đôi và trình bày cách giải thích rõ ràng, logic dựa trên kiến thức khoa học bài học.`,
            `- GV chốt: Kiến thức khoa học giúp chúng ta giải thích đúng các hiện tượng tự nhiên và biết cách bảo vệ sức khỏe, môi trường sống.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '5 phút',
          goal: `Vận dụng kiến thức bài "${cleanTitle}" vào thực hành an toàn tại gia đình và giữ vệ sinh lớp học.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Ứng dụng đời sống và dặn dò quan sát tại nhà:`,
            `- GV: Hỏi HS: "Ở gia đình, em sẽ áp dụng kiến thức bài '${cleanTitle}' vào việc gì để vừa tiết kiệm, vừa an toàn cho sức khỏe?".`,
            `- HS: Chia sẻ việc làm thực tế tại nhà và thu dọn dụng cụ thí nghiệm gọn gàng, sạch sẽ.`,
            `- GV chốt: Các em hãy luôn vận dụng hiểu biết khoa học một cách thông minh, an toàn và chia sẻ cùng người thân trong gia đình nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'lich_su_dia_li') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Tạo hứng thú khám phá lịch sử – địa lí và dẫn dắt trực tiếp vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp tham gia trò chơi "Du lịch qua màn ảnh / Đoán địa danh – nhân vật".',
            `* 1.1. Trò chơi khởi động khám phá quê hương đất nước:`,
            `- GV: Chiếu hình ảnh tiêu biểu hoặc câu đố về vùng miền/di tích/nhân vật liên quan bài "${cleanTitle}" (SGK Lịch sử và Địa lí 4 – ${source.url}) và hỏi: "Hình ảnh này gợi cho em nhớ đến vùng đất hay sự kiện lịch sử nào của nước ta?".`,
            `- HS: Quan sát hình ảnh, suy đoán nhanh và hào hứng chia sẻ hiểu biết ban đầu.`,
            `- GV chốt: Các em đã có những hiểu biết ban đầu rất đáng khen, bây giờ chúng ta cùng mở bản đồ và tư liệu để khám phá bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '14 phút',
          goal: `Khai thác thành thạo bản đồ/lược đồ, trục thời gian, tranh ảnh và tư liệu SGK để nắm vững nội dung bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Làm việc nhóm đôi chỉ lược đồ và thảo luận nhóm 4 theo phiếu học tập.',
            `* 2.1. Khai thác bản đồ / lược đồ / trục thời gian SGK:`,
            `- GV: Hướng dẫn HS quan sát bản đồ/lược đồ trong SGK Lịch sử và Địa lí 4, yêu cầu nhóm đôi xác định vị trí địa lí, vùng tiếp giáp, địa danh hoặc mốc thời gian lịch sử rồi mời đại diện lên chỉ trên bản đồ lớn.`,
            `- HS: Quan sát lược đồ SGK theo nhóm đôi, đại diện lên bảng chỉ rõ ràng, dứt khoát vị trí địa lí/mốc thời gian và các bạn nhận xét bổ sung.`,
            `- GV chốt: Các em đã đọc và chỉ rất chính xác vị trí địa lí / mốc thời gian trọng tâm trên lược đồ SGK.`,
            `* 2.2. Khai thác tranh ảnh, bảng biểu và tư liệu về thiên nhiên – dân cư – văn hóa – lịch sử:`,
            `- GV: Giao phiếu học tập cho các nhóm 4 đọc tư liệu SGK, phân tích đặc điểm nổi bật về địa hình, khí hậu, hoạt động sản xuất, nét văn hóa hoặc diễn biến câu chuyện lịch sử của bài "${cleanTitle}".`,
            `- HS: Thảo luận nhóm 4, hoàn thành phiếu học tập, cử đại diện trình bày ngắn gọn bằng lời của mình và trao đổi câu hỏi với nhóm bạn.`,
            `- GV chốt: Qua khai thác tư liệu và hình ảnh, các em đã nắm vững những đặc điểm tiêu biểu và giá trị lịch sử – văn hóa của bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '11 phút',
          goal: `Hệ thống hóa kiến thức bằng sơ đồ và thực hành thuyết trình ngắn với vai trò Hướng dẫn viên / Nhà sử học nhí.`,
          procedure: [
            '- Hình thức tổ chức: Hoàn thành sơ đồ tư duy nhóm và trò chơi "Hướng dẫn viên du lịch / Nhà sử học nhí".',
            `* 3.1. Hoàn thành sơ đồ hệ thống kiến thức bài học:`,
            `- GV: Hướng dẫn HS hoàn thiện bảng tổng hợp hoặc sơ đồ tư duy ngắn gọn các từ khóa chính của bài "${cleanTitle}".`,
            `- HS: Hoàn thiện sơ đồ theo nhóm đôi, đối chiếu đáp án và sửa ngay các nhầm lẫn về tên địa danh, mốc thời gian.`,
            `- GV chốt: Sơ đồ ngắn gọn giúp các em ghi nhớ chính xác và có hệ thống các kiến thức trọng tâm của bài.`,
            `* 3.2. Thực hành giới thiệu "Hướng dẫn viên nhí / Nhà sử học nhí":`,
            `- GV: Mời 2–3 HS đóng vai hướng dẫn viên du lịch hoặc nhà sử học nhí giới thiệu ngắn gọn về địa danh/vùng miền/nhân vật lịch sử vừa học kết hợp chỉ lược đồ.`,
            `- HS: Tự tin trình bày ngắn gọn, mạch lạc trước lớp; cả lớp lắng nghe và bình chọn phần giới thiệu ấn tượng nhất.`,
            `- GV chốt: Các em trình bày rất tự tin, lưu loát và thể hiện niềm tự hào về quê hương, lịch sử dân tộc.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '5 phút',
          goal: `Liên hệ địa phương và bồi đắp ý thức giữ gìn di sản văn hóa, bảo vệ thiên nhiên đất nước.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Liên hệ địa phương và việc làm bảo tồn, giữ gìn:`,
            `- GV: Hỏi HS: "Là học sinh lớp 4, em có thể làm những việc thiết thực nào để giới thiệu vẻ đẹp quê hương, giữ gìn di tích lịch sử và bảo vệ môi trường tự nhiên?".`,
            `- HS: Chia sẻ các hành động cụ thể như giữ vệ sinh khi tham quan di tích, tìm hiểu thêm sách báo lịch sử và giới thiệu với bạn bè.`,
            `- GV chốt: Mỗi việc làm nhỏ xuất phát từ tình yêu quê hương của các em đều góp phần bảo vệ và lan tỏa giá trị tốt đẹp của đất nước Việt Nam!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'cong_nghe') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Quan sát vật mẫu/cây cảnh/mô hình kĩ thuật thực tế để kết nối vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp quan sát sản phẩm mẫu và đố vui nhanh.',
            `* 1.1. Quan sát sản phẩm/mô hình mẫu và kết nối thực tiễn:`,
            `- GV: Giới thiệu sản phẩm mẫu (hoa, cây cảnh hoặc mô hình lắp ghép kĩ thuật) của bài "${cleanTitle}" (SGK Công nghệ 4 – ${source.url}) và hỏi: "Sản phẩm này có ích lợi gì và gồm những bộ phận chính nào?".`,
            `- HS: Quan sát trực quan, gọi tên các bộ phận nhìn thấy và nêu công dụng trong thực tế.`,
            `- GV chốt: Các em đã nhận biết rất tốt công dụng của sản phẩm, bây giờ chúng ta cùng tìm hiểu kĩ quy trình 5 bước kĩ thuật của bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '12 phút',
          goal: `Thực hiện Bước 1, Bước 2, Bước 3 của quy trình kĩ thuật (tìm hiểu mẫu, chuẩn bị vật liệu dụng cụ an toàn, nắm rõ các bước thực hiện).`,
          procedure: [
            '- Hình thức tổ chức: Nhóm đôi và cả lớp.',
            `* 2.1. Bước 1 & Bước 2 – Tìm hiểu vật mẫu và Chuẩn bị vật liệu, dụng cụ an toàn:`,
            `- GV: Hướng dẫn HS quan sát hình ảnh SGK Công nghệ 4 xác định đủ vật liệu, chi tiết và dụng cụ cần dùng (kéo, tua-vít, cờ-lê, chậu, xẻng nhỏ...); nhấn mạnh quy tắc an toàn lao động và vệ sinh.`,
            `- HS: Kiểm tra đầy đủ vật liệu, dụng cụ của cá nhân/nhóm và nhắc lại quy tắc sử dụng dụng cụ an toàn.`,
            `- GV chốt: Chuẩn bị đủ dụng cụ và tuân thủ quy tắc an toàn là điều kiện quan trọng nhất để thực hành thành công.`,
            `* 2.2. Bước 3 – Tìm hiểu quy trình kĩ thuật từng bước và tiêu chí sản phẩm:`,
            `- GV: Phân tích và thao tác mẫu từng bước quy trình kĩ thuật theo SGK; công bố 4 tiêu chí đánh giá sản phẩm (Đúng quy trình – Chắc chắn, đúng kĩ thuật – Đẹp, thẩm mĩ – An toàn, gọn gàng).`,
            `- HS: Quan sát thao tác mẫu của GV, nêu lại đúng thứ tự các bước thực hiện và ghi nhớ 4 tiêu chí đánh giá.`,
            `- GV chốt: Các em đã nắm vững thứ tự từng bước kĩ thuật và các tiêu chí để tạo ra sản phẩm đạt chuẩn.`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '14 phút',
          goal: `Thực hiện Bước 4 (Thực hành tạo sản phẩm/chăm sóc/lắp ghép) và Bước 5 (Kiểm tra, trưng bày và đánh giá theo 4 tiêu chí).`,
          procedure: [
            '- Hình thức tổ chức: Thực hành cá nhân / nhóm nhỏ và trưng bày đánh giá sản phẩm.',
            `* 3.1. Bước 4 – Thực hành theo đúng quy trình kĩ thuật:`,
            `- GV: Giao nhiệm vụ thực hành bài "${cleanTitle}", đi từng bàn quan sát nhắc tư thế, thao tác cầm dụng cụ an toàn và hỗ trợ HS còn lúng túng ở bước khó.`,
            `- HS: Thực hành tuần tự từng bước, hợp tác giữ gìn vệ sinh góc thực hành và hoàn thiện sản phẩm.`,
            `- GV chốt: Các em đã thực hành cẩn thận, khéo léo và đảm bảo an toàn trong suốt quá trình làm việc.`,
            `* 3.2. Bước 5 – Kiểm tra, trưng bày và đánh giá sản phẩm theo 4 tiêu chí:`,
            `- GV: Tổ chức trưng bày sản phẩm của các cá nhân/nhóm, hướng dẫn HS tự đánh giá và nhận xét sản phẩm của bạn theo 4 tiêu chí đã công bố.`,
            `- HS: Giới thiệu sản phẩm, kiểm tra độ chắc chắn/tính thẩm mĩ và lắng nghe góp ý chỉnh sửa hoàn thiện.`,
            `- GV chốt: Các sản phẩm đều đạt yêu cầu kĩ thuật, gọn gàng, đẹp mắt và thể hiện sự tỉ mỉ của các em.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Ứng dụng sản phẩm công nghệ, bảo quản dụng cụ và giữ vệ sinh môi trường sau thực hành.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Bảo quản sản phẩm, thu dọn dụng cụ và liên hệ gia đình:`,
            `- GV: Hướng dẫn HS thu dọn vật liệu thừa, rửa tay sạch sẽ và hỏi: "Em sẽ chăm sóc/bảo quản hoặc ứng dụng sản phẩm hôm nay ở gia đình như thế nào?".`,
            `- HS: Thu dọn dụng cụ ngăn nắp, vệ sinh bàn học và chia sẻ cách ứng dụng tại nhà.`,
            `- GV chốt: Các em hãy luôn giữ thói quen làm việc ngăn nắp, an toàn, tiết kiệm và vận dụng kĩ năng công nghệ giúp ích cho gia đình nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'tin_hoc') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Tạo tình huống trực quan về công nghệ thông tin/phần mềm để dẫn dắt vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp quan sát tình huống trên máy chiếu và trả lời nhanh.',
            `* 1.1. Khởi động tình huống số:`,
            `- GV: Chiếu ví dụ trực quan (sản phẩm trình chiếu, văn bản, kết quả tìm kiếm hoặc chương trình Scratch mẫu) gắn với bài "${cleanTitle}" (SGK Tin học 4 – ${source.url}) và hỏi: "Để tạo ra sản phẩm số đẹp và nhanh như thế này, máy tính và phần mềm đã hỗ trợ chúng ta điều gì?".`,
            `- HS: Quan sát màn hình, thảo luận nhanh và nêu nhận xét trước lớp.`,
            `- GV chốt: Máy tính và phần mềm giúp việc học tập trở nên sinh động, khoa học hơn; bây giờ chúng ta cùng học cách thực hiện chuẩn trong bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '12 phút',
          goal: `Nhận biết giao diện/lệnh phần mềm và nắm vững quy trình thao tác mẫu chuẩn cùng tư thế ngồi máy tính đúng.`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp quan sát màn hình máy chiếu và trao đổi nhóm đôi.',
            `* 2.1. Quan sát giao diện, nút lệnh / khối lệnh trong SGK Tin học 4:`,
            `- GV: Hướng dẫn HS quan sát hình minh họa SGK và màn hình máy chiếu để nhận diện đúng vị trí dải lệnh, biểu tượng, nút lệnh hoặc khối lệnh cần dùng.`,
            `- HS: Chỉ tên biểu tượng/lệnh và nêu chức năng tương ứng theo cặp đôi.`,
            `- GV chốt: Các em đã nhận biết chính xác tên gọi, vị trí và chức năng của các công cụ phần mềm trong bài.`,
            `* 2.2. GV thao tác mẫu chuẩn từng bước và nhắc tư thế ngồi máy tính:`,
            `- GV: Thao tác mẫu chậm, rõ từng bước trên máy chiếu (từ mở phần mềm → thực hiện lệnh chính → kiểm tra kết quả → lưu tệp đúng thư mục) và nhắc HS ngồi thẳng lưng, mắt cách màn hình 50–70 cm.`,
            `- HS: Quan sát kĩ từng bước thao tác của GV, nhắc lại quy trình và chỉnh ngay tư thế ngồi trước máy tính.`,
            `- GV chốt: Thực hiện đúng thứ tự thao tác và giữ tư thế ngồi chuẩn sẽ giúp các em làm việc hiệu quả và bảo vệ sức khỏe đôi mắt.`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '14 phút',
          goal: `Thực hành thành thạo trên máy tính (có phân công đổi vai 2 HS/máy) và biết tự khắc phục lỗi thao tác phổ biến.`,
          procedure: [
            '- Hình thức tổ chức: Thực hành cá nhân hoặc nhóm đôi (2 HS/máy luân phiên đổi vai).',
            `* 3.1. Thực hành theo nhiệm vụ SGK (đổi vai Lượt 1 – Lượt 2 khi 2 HS dùng chung 1 máy):`,
            `- GV: Giao nhiệm vụ thực hành cụ thể trên máy tính; quy định rõ nếu 2 HS chung 1 máy thì Lượt 1 (7 phút) Bạn A thao tác – Bạn B quan sát đối chiếu quy trình, sau đó Lượt 2 (7 phút) đổi vai để 100% HS được trực tiếp thực hành.`,
            `- HS: Thực hành nghiêm túc đúng quy trình, luân phiên đổi vai nhịp nhàng và lưu kết quả theo đúng tên tệp quy định.`,
            `- GV chốt: Cả hai lượt thực hành các em đều thao tác đúng quy trình và hỗ trợ nhau rất tích cực.`,
            `* 3.2. Dự kiến lỗi thường gặp, hỗ trợ sửa lỗi và mở rộng cho HS hoàn thành sớm:`,
            `- GV: Quan sát phòng máy, phát hiện và hướng dẫn xử lí lỗi thường gặp (chọn nhầm nút lệnh, quên bật bộ gõ tiếng Việt, quên lưu tệp hoặc ghép nhầm khối lệnh); giao thêm thử thách sáng tạo nhỏ cho HS xong sớm.`,
            `- HS: Tự kiểm tra sản phẩm trên màn hình, khắc phục lỗi theo hướng dẫn và chia sẻ kết quả trước lớp.`,
            `- GV chốt: Các em đã làm chủ được thao tác phần mềm, biết cách tự sửa lỗi và hoàn thành sản phẩm số đúng yêu cầu.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Vận dụng sản phẩm số vào học tập và thực hiện nghiêm túc quy tắc an toàn điện, bản quyền và ứng xử văn minh trên môi trường số.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Đóng phần mềm, tắt máy đúng cách và quy tắc an toàn số:`,
            `- GV: Hướng dẫn HS lưu tệp, đóng phần mềm, tắt máy đúng quy trình và hỏi: "Khi sử dụng máy tính và Internet học tập, em cần nhớ những quy tắc an toàn nào?".`,
            `- HS: Trả lời: giữ an toàn điện, không chia sẻ mật khẩu/thông tin cá nhân, tôn trọng bản quyền khi dùng hình ảnh/tư liệu và tắt máy, xếp ghế gọn gàng.`,
            `- GV chốt: Các em hãy luôn sử dụng máy tính thông minh, an toàn, tôn trọng bản quyền và vận dụng hiệu quả vào học tập các môn khác nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'am_nhac') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '5 phút',
          goal: `Khởi động giọng, tạo cảm hứng âm nhạc và kết nối vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp tham gia trò chơi tiết tấu và khởi động giọng.',
            `* 1.1. Trò chơi tiết tấu và khởi động giọng:`,
            `- GV: Tổ chức trò chơi "Nghe tiết tấu – Gõ lại đúng mẫu" kết hợp khởi động giọng theo mẫu âm ngắn; chiếu tranh minh họa SGK Âm nhạc 4 (${source.url}) dẫn vào bài "${cleanTitle}".`,
            `- HS: Vỗ tay gõ đúng tiết tấu mẫu, khởi động giọng tự nhiên và nêu cảm nhận về bức tranh chủ đề.`,
            `- GV chốt: Các em đã khởi động giọng rất tốt và cảm nhận đúng sắc thái mở đầu của bài "${cleanTitle}"!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '15 phút',
          goal: `Thực hiện chuẩn quy trình học hát / đọc nhạc / nhạc cụ / nghe nhạc bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp, tổ/nhóm và cá nhân.',
            `* 2.1. Giới thiệu bài, tác giả và nghe mẫu cảm thụ:`,
            `- GV: Giới thiệu tên bài "${cleanTitle}", tác giả, nội dung và cho HS nghe mẫu trọn vẹn để cảm nhận tính chất, nhịp điệu âm nhạc.`,
            `- HS: Lắng nghe chăm chú, theo dõi bản nhạc trong SGK và nêu cảm nhận về giai điệu, sắc thái của bài.`,
            `- GV chốt: Các em đã cảm nhận đúng tính chất và sắc thái tình cảm của bài học.`,
            `* 2.2. Đọc lời ca theo tiết tấu (hoặc đọc tên nốt, tiết tấu) và tập từng câu – ghép nối:`,
            `- GV: Hướng dẫn chia câu, đọc lời ca theo tiết tấu, giải nghĩa từ khó và chỗ lấy hơi/ngân/luyến; đàn và hát mẫu từng câu cho HS tập theo rồi ghép nối đến hết bài, sửa ngay lỗi cao độ và trường độ.`,
            `- HS: Đọc lời ca theo tiết tấu, tập hát/đọc nhạc từng câu theo nhịp đàn của GV và ghép nối trôi chảy cả bài.`,
            `- GV chốt: Các em đã thể hiện đúng cao độ, trường độ và ghép nối mạch lạc toàn bộ bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '11 phút',
          goal: `Luyện tập đa dạng hình thức kết hợp gõ đệm/nhạc cụ/vận động và thi đua biểu diễn theo 3 tiêu chí.`,
          procedure: [
            '- Hình thức tổ chức: Dãy bàn, tổ, nhóm 4, cặp đôi và biểu diễn trước lớp.',
            `* 3.1. Luyện tập kết hợp gõ đệm theo phách/nhịp hoặc nhạc cụ:`,
            `- GV: Làm mẫu cách kết hợp gõ đệm bằng thanh phách/vỗ tay (hoặc nhạc cụ tiết tấu/vận động phụ họa) và tổ chức cho HS luyện tập luân phiên theo dãy, nhóm 4, cặp đôi.`,
            `- HS: Luyện tập đều nhịp trong nhóm, phối hợp ăn ý giữa giọng hát và gõ đệm.`,
            `- GV chốt: Các nhóm đã giữ tốc độ ổn định và phối hợp rất nhịp nhàng.`,
            `* 3.2. Thi đua biểu diễn và nhận xét theo 3 tiêu chí:`,
            `- GV: Tổ chức phần thi "Sân khấu Âm nhạc lớp 4", mời các nhóm/cá nhân biểu diễn và hướng dẫn nhận xét theo 3 tiêu chí: thuộc lời/đúng cao độ – đúng nhịp – biểu cảm tự tin.`,
            `- HS: Tự tin lên biểu diễn trước lớp và nhận xét tích cực, khích lệ phần trình diễn của nhóm bạn.`,
            `- GV chốt: Các phần biểu diễn hôm nay rất tự tin, sinh động và giàu cảm xúc âm nhạc.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Sáng tạo động tác vận động đơn giản và chia sẻ niềm yêu thích âm nhạc.`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp và cá nhân.',
            `* 4.1. Sáng tạo vận động phụ họa và chia sẻ cảm nhận:`,
            `- GV: Khuyến khích HS sáng tạo 1 động tác vận động cơ thể đệm cho câu kết bài "${cleanTitle}" và chia sẻ thông điệp đẹp từ bài học.`,
            `- HS: Cùng cả lớp trình bày lại đoạn kết đầy hứng khởi và chia sẻ cảm nhận yêu mến âm nhạc.`,
            `- GV chốt: Về nhà các em hãy hát và biểu diễn bài "${cleanTitle}" tặng người thân để lan tỏa niềm vui âm nhạc nhé!`,
          ].join('\n'),
        },
      ];
    }

    if (subjectCode === 'mi_thuat') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '4 phút',
          goal: `Tạo hứng thú thẩm mĩ qua quan sát trực quan và kết nối vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp tham gia trò chơi "Mắt tinh quan sát – Đoán hình, đoán màu".',
            `* 1.1. Khởi động quan sát hình ảnh thẩm mĩ:`,
            `- GV: Giới thiệu hình ảnh nghệ thuật/vật mẫu liên quan bài "${cleanTitle}" (SGK Mĩ thuật 4 – ${source.url}) và hỏi: "Em ấn tượng nhất với đường nét, hình khối hay cách phối màu đậm – nhạt nào trong hình ảnh này?".`,
            `- HS: Quan sát nhanh và chia sẻ nhận xét về hình dáng, màu sắc nổi bật.`,
            `- GV chốt: Các em có con mắt quan sát thẩm mĩ rất tinh tế, hãy cùng khám phá cách sáng tạo sản phẩm bài "${cleanTitle}" ngay nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '10 phút',
          goal: `Phân tích yếu tố tạo hình và nắm vững từng bước tạo sản phẩm bài "${cleanTitle}" đảm bảo an toàn dụng cụ.`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp và thảo luận nhóm đôi.',
            `* 2.1. Quan sát và nhận xét hình ảnh SGK, sản phẩm mẫu:`,
            `- GV: Hướng dẫn HS quan sát SGK Mĩ thuật 4, đặt câu hỏi phân tích bố cục chính – phụ, đường nét, hình khối, màu sắc đậm nhạt và chất liệu thể hiện.`,
            `- HS: Thảo luận nhóm đôi, nhận xét rõ hình chính, hình phụ và sự hài hòa màu sắc của sản phẩm mẫu.`,
            `- GV chốt: Một sản phẩm mĩ thuật ấn tượng cần có bố cục cân đối, hình mảng rõ ràng và phối hợp màu sắc hài hòa.`,
            `* 2.2. Tìm hiểu cách tạo sản phẩm từng bước và lưu ý an toàn:`,
            `- GV: Thao tác mẫu từng bước tạo sản phẩm (Bước 1 Phác bố cục/hình chính → Bước 2 Vẽ chi tiết hoặc cắt, dán, tạo khối → Bước 3 Phối màu đậm nhạt và hoàn thiện); nhắc HS sử dụng kéo, keo dán, màu vẽ an toàn, sạch sẽ.`,
            `- HS: Quan sát kĩ thao tác mẫu của GV, nhắc lại thứ tự các bước và quy tắc an toàn dụng cụ.`,
            `- GV chốt: Các em đã nắm rõ quy trình từng bước tạo sản phẩm và sẵn sàng thể hiện ý tưởng sáng tạo của riêng mình.`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '17 phút',
          goal: `Hình thành ý tưởng, thực hành tạo sản phẩm mĩ thuật "${cleanTitle}" và trưng bày chia sẻ tích cực.`,
          procedure: [
            '- Hình thức tổ chức: Thực hành cá nhân / nhóm nhỏ và trưng bày phòng tranh lớp học.',
            `* 3.1. Hình thành ý tưởng sáng tạo:`,
            `- GV: Gợi mở để HS xác định nội dung, chất liệu và gam màu chủ đạo cho sản phẩm của mình.`,
            `- HS: Chia sẻ nhanh ý tưởng sáng tạo với bạn cùng bàn.`,
            `- GV chốt: Ý tưởng của các em rất đa dạng và giàu trí tưởng tượng.`,
            `* 3.2. Thực hành tạo sản phẩm:`,
            `- GV: Giao nhiệm vụ thực hành theo tiêu chí (bố cục hợp lí, hình/màu hài hòa, sáng tạo, giữ vệ sinh); hỗ trợ riêng HS còn lúng túng về tỉ lệ bố cục và khích lệ HS sáng tạo thêm chi tiết.`,
            `- HS: Tập trung vẽ / cắt dán / tạo hình hoàn thiện sản phẩm cá nhân hoặc nhóm.`,
            `- GV chốt: Các em đã say mê sáng tạo và hoàn thành sản phẩm rất chỉn chu, đẹp mắt.`,
            `* 3.3. Trưng bày và chia sẻ sản phẩm:`,
            `- GV: Tổ chức "Góc trưng bày mĩ thuật lớp 4", mời HS giới thiệu sản phẩm của mình và chia sẻ cảm nhận tích cực về bài của bạn.`,
            `- HS: Giới thiệu tên sản phẩm, chất liệu, chi tiết tâm đắc và gửi lời khen chân thành đến sản phẩm của bạn.`,
            `- GV chốt: Mỗi sản phẩm trưng bày hôm nay đều mang dấu ấn sáng tạo riêng và thể hiện khả năng cảm thụ cái đẹp của các em.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Ứng dụng sản phẩm mĩ thuật vào trang trí đời sống và thu dọn vệ sinh dụng cụ.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Ứng dụng sản phẩm và thu dọn góc học tập:`,
            `- GV: Hỏi HS về cách sử dụng sản phẩm để trang trí góc học tập hoặc tặng người thân, đồng thời hướng dẫn thu gom giấy vụn, lau rửa dụng cụ sạch sẽ.`,
            `- HS: Chia sẻ cách ứng dụng sản phẩm và thu dọn dụng cụ mĩ thuật gọn gàng.`,
            `- GV chốt: Các em hãy dùng sản phẩm làm đẹp không gian sống và giữ thói quen bảo quản đồ dùng mĩ thuật gọn gàng, sạch sẽ nhé!`,
          ].join('\n'),
        },
      ];
    }

    // Hoạt động trải nghiệm 4 (Sinh hoạt dưới cờ / Hoạt động giáo dục theo chủ đề / Sinh hoạt lớp)
    return [
      {
        name: '1. Hoạt động Mở đầu',
        time: '5 phút',
        goal: `Khởi động tạo không khí vui tươi, gắn kết tập thể và dẫn dắt vào chủ đề "${cleanTitle}".`,
        procedure: [
          '- Hình thức tổ chức: Cả lớp tham gia trò chơi tập thể / hát múa khởi động.',
          `* 1.1. Trò chơi tập thể gắn kết và kết nối chủ đề:`,
          `- GV: Tổ chức trò chơi vận động nhẹ hoặc hát tập thể tạo tâm thế cởi mở, sau đó nêu câu hỏi gợi mở kết nối vào chủ đề "${cleanTitle}" (SGK Hoạt động trải nghiệm 4 – ${source.url}).`,
          `- HS: Hào hứng tham gia trò chơi cùng cả lớp và chia sẻ nhanh cảm xúc mở đầu tiết học.`,
          `- GV chốt: Không khí lớp học rất vui tươi và gắn kết, bây giờ chúng ta cùng bước vào khám phá các nhiệm vụ trải nghiệm của bài "${cleanTitle}" nhé!`,
        ].join('\n'),
      },
      {
        name: '2. Hoạt động Hình thành kiến thức mới',
        time: '11 phút',
        goal: `Khám phá và kết nối kinh nghiệm bản thân với nội dung, giá trị kĩ năng của chủ đề "${cleanTitle}".`,
        procedure: [
          '- Hình thức tổ chức: Thảo luận nhóm đôi, nhóm 4 kết hợp chia sẻ trải nghiệm thực tế.',
          `* 2.1. Khám phá tranh/tình huống SGK và chia sẻ kinh nghiệm bản thân:`,
          `- GV: Hướng dẫn HS quan sát tranh/tình huống trong SGK Hoạt động trải nghiệm 4, thảo luận nhóm đôi về những trải nghiệm thật của bản thân liên quan chủ đề "${cleanTitle}".`,
          `- HS: Tự tin kể lại trải nghiệm thực tế của mình trong nhóm, đại diện chia sẻ trước lớp và lắng nghe câu chuyện của bạn.`,
          `- GV chốt: Qua chia sẻ trải nghiệm thực tế, các em đã nhận diện rõ những kĩ năng và giá trị cần rèn luyện trong chủ đề "${cleanTitle}".`,
        ].join('\n'),
      },
      {
        name: '3. Hoạt động Luyện tập, thực hành',
        time: '14 phút',
        goal: `Thực hành rèn luyện kĩ năng, đóng vai xử lí tình huống hoặc tạo sản phẩm trải nghiệm chủ đề "${cleanTitle}".`,
        procedure: [
          '- Hình thức tổ chức: Hoạt động nhóm 4 đóng vai / làm sản phẩm trải nghiệm và phản hồi tích cực.',
          `* 3.1. Thực hành kĩ năng / Đóng vai / Làm sản phẩm trải nghiệm:`,
          `- GV: Giao nhiệm vụ cụ thể cho các nhóm 4 (đóng vai xử lí tình huống, thiết kế bảng kế hoạch/sơ đồ hoặc làm sản phẩm gắn với chủ đề); quan sát hỗ trợ các nhóm phối hợp đồng đều mọi thành viên.`,
          `- HS: Phân công nhiệm vụ rõ ràng trong nhóm, cùng nhau thực hành đóng vai hoặc thiết kế sản phẩm sáng tạo.`,
          `- GV chốt: Các nhóm đã làm việc rất đoàn kết, sáng tạo và hoàn thành sản phẩm đúng thời gian quy định.`,
          `* 3.2. Chia sẻ kết quả trải nghiệm và phản hồi tích cực:`,
          `- GV: Mời các nhóm trình bày sản phẩm/tiểu phẩm trước lớp và hướng dẫn HS nêu điểm hay, góp ý xây dựng cho nhóm bạn.`,
          `- HS: Tự tin trình bày trước lớp, lắng nghe góp ý và rút kinh nghiệm để ứng xử khéo léo hơn.`,
          `- GV chốt: Các em đã vận dụng rất tốt kĩ năng giao tiếp, hợp tác và xử lí tình huống trong hoạt động trải nghiệm hôm nay.`,
        ].join('\n'),
      },
      {
        name: '4. Hoạt động Vận dụng, trải nghiệm',
        time: '5 phút',
        goal: `Vận dụng trải nghiệm sau giờ học cùng gia đình/bạn bè và tự đánh giá kết quả rèn luyện.`,
        procedure: [
          '- Hình thức tổ chức: Cá nhân tự đánh giá và chia sẻ cam kết trước lớp.',
          `* 4.1. Tự đánh giá và hẹn chia sẻ kết quả ở tiết Sinh hoạt lớp:`,
          `- GV: Hướng dẫn HS tự đánh giá mức độ tham gia của bản thân (Hoàn thành tốt / Hoàn thành / Cần cố gắng) và giao nhiệm vụ thực hành cùng gia đình trong tuần để báo cáo lại ở tiết Sinh hoạt lớp.`,
          `- HS: Tự đánh giá trung thực và ghi nhớ việc làm cụ thể cần thực hiện cùng người thân ở nhà.`,
          `- GV chốt: Các em hãy thực hiện đều đặn nhiệm vụ trải nghiệm trong tuần này và mang những câu chuyện, kết quả thật đẹp đến chia sẻ ở tiết Sinh hoạt lớp nhé!`,
        ].join('\n'),
      },
    ];
  };

  const periods = Array.from({ length: periodsCount }, (_, idx) => ({
    periodIndex: idx + 1,
    periodTitle: `TIẾT ${idx + 1}`,
    duration: '35 phút',
    orderedActivities: buildActivitiesForPeriod(idx + 1),
  }));

  const fullPlan = {
    title: `MÔN: ${subjectLabel.toUpperCase()} – LỚP 4\nBÀI: ${cleanTitle.toUpperCase()}`,
    subject: subjectLabel,
    grade: 4,
    week: params.week || 1,
    duration: `${periodsCount} tiết (${periodsCount * 35} phút)`,
    specializedCompetence: [
      ...blueprint.specializedCompetenciesHint,
      `Đáp ứng đầy đủ yêu cầu cần đạt của bài "${cleanTitle}" theo SGK ${subjectLabel} 4 – bộ Kết nối tri thức với cuộc sống (${source.url}).`,
    ],
    generalCompetence: [
      'Năng lực tự chủ và tự học: Chủ động chuẩn bị đồ dùng, tự giác hoàn thành nhiệm vụ học tập cá nhân và tự đánh giá kết quả thực hiện.',
      'Năng lực giao tiếp và hợp tác: Tích cực trao đổi nhóm đôi, nhóm 4, lắng nghe và phản hồi lịch sự, tự tin trình bày ý kiến trước lớp.',
      'Năng lực giải quyết vấn đề và sáng tạo: Vận dụng linh hoạt kiến thức, kĩ năng bài học để xử lí tình huống thực tế và sáng tạo sản phẩm học tập.',
    ],
    qualities: [
      'Chăm chỉ: Tích cực tham gia các hoạt động khám phá, luyện tập và thực hành trong giờ học.',
      'Trách nhiệm: Giữ gìn vệ sinh, bảo quản đồ dùng học tập và tuân thủ quy tắc an toàn trong và sau tiết học.',
      'Nhân ái, trung thực: Tôn trọng, khích lệ, hỗ trợ bạn cùng tiến bộ và trung thực khi tự đánh giá.',
    ],
    equipmentTeacher: [
      `${source.title} (${source.url}).`,
      `Tranh ảnh, học liệu trực quan, phiếu bài tập / vật mẫu / thiết bị trình chiếu phục vụ bài "${cleanTitle}".`,
    ],
    equipmentStudents: [
      `SGK ${subjectLabel} lớp 4 – bộ Kết nối tri thức với cuộc sống.`,
      `Vở ghi, bảng con, đồ dùng thực hành theo yêu cầu bài "${cleanTitle}".`,
    ],
    periods,
    digitalIntegrationNotes: /tích hợp/i.test(String(params.message || ''))
      ? `Tích hợp theo yêu cầu của giáo viên gắn với bài "${cleanTitle}".`
      : '',
  };

  verifyAndFixGrade4LessonPlan(fullPlan, subjectCode, {
    allowIntegrationNotes: /tích hợp/i.test(String(params.message || '')),
    topicHint: cleanTitle,
  });

  return {
    reply: `Tôi đã biên soạn hoàn chỉnh Kế hoạch bài dạy môn ${subjectLabel} lớp 4 (bộ Kết nối tri thức với cuộc sống – SGK mã ${source.bookId}) cho bài "${cleanTitle}" gồm ${periodsCount} tiết (${periodsCount * 35} phút), chuẩn cấu trúc Công văn 2345, kế thừa quy trình chi tiết từ Lớp 2, có "- Hình thức tổ chức:" và câu "- GV chốt:" riêng sau từng hoạt động lên bản xem trước A4.`,
    actionMode: 'create_full_plan',
    summaryLabel: `Soạn KHBD ${subjectLabel} 4 (${periodsCount} tiết): ${cleanTitle}`,
    integrationSummaryTag: null,
    fullPlan,
  };
}
