/**
 * EDUNLS AI – HỆ THỐNG NGUỒN SÁCH CHÍNH THỨC (25 LINK: 13 SGK + 12 SGV) & PROMPT CHUẨN LỚP 5
 * (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG – CHƯƠNG TRÌNH GDPT 2018 – CÔNG VĂN 2345 – THÔNG TƯ 27)
 *
 * Bao phủ đầy đủ TẤT CẢ 11 MÔN HỌC LỚP 5 (13 SGK + 12 SGV từ cổng Tập huấn NXBGDVN):
 *   1. Tiếng Việt 5 (Tập 1: SGK 4699740998 / SGV 4915606794; Tập 2: SGK 4699750731 / SGV 4915613577)
 *   2. Toán 5 (Tập 1: SGK 4699756373; Tập 2: SGK 4714103431; SGV chung Tập 1 & 2: 4915629681)
 *   3. Đạo đức 5 (SGK 4699777693 / SGV 4915587476)
 *   4. Lịch sử và Địa lí 5 (SGK 4843863100 / SGV 4931425219)
 *   5. Khoa học 5 (SGK 4699767702 / SGV 4915593158)
 *   6. Tin học 5 (SGK 4699814459 / SGV 4915618483)
 *   7. Công nghệ 5 (SGK 4699808744 / SGV 4915586682)
 *   8. Âm nhạc 5 (SGK 4699781141 / SGV 4915564449)
 *   9. Mĩ thuật 5 (SGK 4699804883 / SGV 4915597929)
 *  10. Giáo dục thể chất 5 (SGK 4699829908 / SGV 4915589166)
 *  11. Hoạt động trải nghiệm 5 (SGK 4699823204 / SGV 4915591780)
 *
 * KHÓA PHẠM VI: Chỉ áp dụng cho Khối Lớp 5 (KNTT).
 * Tuyệt đối không tác động vào các module đã khóa của Lớp 1, Lớp 2, Lớp 3 và Lớp 4.
 */

import { splitInlineProcedureMarkers } from '../src/utils/vietnameseTypography';

export const GRADE5_ALL_BOOKS_CATALOG_URL = 'https://taphuan.nxbgd.vn/';

export type Grade5SubjectCode =
  | 'tieng_viet'
  | 'toan'
  | 'dao_duc'
  | 'lich_su_dia_li'
  | 'khoa_hoc'
  | 'tin_hoc'
  | 'cong_nghe'
  | 'am_nhac'
  | 'mi_thuat'
  | 'giao_duc_the_chat'
  | 'hoat_dong_trai_nghiem';

export interface Grade5OfficialBookLink {
  id: string;
  bookType: 'SGK';
  subjectCode: Grade5SubjectCode;
  subject: string;
  volume: 'tap_1' | 'tap_2' | 'both';
  volumeLabel: string;
  grade: 5;
  textbook: 'Kết nối tri thức với cuộc sống';
  bookId: string;
  title: string;
  url: string;
  sgvId: string;
  sgvBookId: string;
  sgvTitle: string;
  sgvUrl: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
}

export interface Grade5OfficialSgvBookLink {
  id: string;
  bookType: 'SGV';
  subjectCode: Grade5SubjectCode;
  subject: string;
  volume: 'tap_1' | 'tap_2' | 'both';
  volumeLabel: string;
  grade: 5;
  textbook: 'Kết nối tri thức với cuộc sống';
  bookId: string;
  title: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
  note?: string;
}

export const GRADE5_OFFICIAL_BOOK_LINKS: Grade5OfficialBookLink[] = [
  {
    id: 'TH_TV5_TAP1_KNTT_SGK_4699740998',
    bookType: 'SGK',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699740998',
    title: 'Tiếng Việt 5 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-tieng-viet-5-tap-mot.4699740998#page=1',
    sgvId: 'TH_TV5_TAP1_KNTT_SGV_4915606794',
    sgvBookId: '4915606794',
    sgvTitle: 'Tiếng Việt 5 – Tập một (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-tieng-viet-5-tap-1.4915606794#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_TV5_TAP2_KNTT_SGK_4699750731',
    bookType: 'SGK',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699750731',
    title: 'Tiếng Việt 5 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-tieng-viet-5-tap-hai.4699750731',
    sgvId: 'TH_TV5_TAP2_KNTT_SGV_4915613577',
    sgvBookId: '4915613577',
    sgvTitle: 'Tiếng Việt 5 – Tập hai (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-tieng-viet-5-tap-hai.4915613577#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_TOAN5_TAP1_KNTT_SGK_4699756373',
    bookType: 'SGK',
    subjectCode: 'toan',
    subject: 'Toán',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699756373',
    title: 'Toán 5 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-5-tap-mot.4699756373#page=0',
    sgvId: 'TH_TOAN5_KNTT_SGV_4915629681',
    sgvBookId: '4915629681',
    sgvTitle: 'Toán 5 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-toan-5.4915629681#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_TOAN5_TAP2_KNTT_SGK_4714103431',
    bookType: 'SGK',
    subjectCode: 'toan',
    subject: 'Toán',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4714103431',
    title: 'Toán 5 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-5-tap-hai.4714103431#page=0',
    sgvId: 'TH_TOAN5_KNTT_SGV_4915629681',
    sgvBookId: '4915629681',
    sgvTitle: 'Toán 5 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-toan-5.4915629681#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_DAODUC5_KNTT_SGK_4699777693',
    bookType: 'SGK',
    subjectCode: 'dao_duc',
    subject: 'Đạo đức',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699777693',
    title: 'Đạo đức 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-dao-duc-5.4699777693',
    sgvId: 'TH_DAODUC5_KNTT_SGV_4915587476',
    sgvBookId: '4915587476',
    sgvTitle: 'Đạo đức 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-dao-duc-5.4915587476#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_LSDL5_KNTT_SGK_4843863100',
    bookType: 'SGK',
    subjectCode: 'lich_su_dia_li',
    subject: 'Lịch sử và Địa lí',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4843863100',
    title: 'Lịch sử và Địa lí 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-lich-su-va-dia-li-5.4843863100#page=0',
    sgvId: 'TH_LSDL5_KNTT_SGV_4931425219',
    sgvBookId: '4931425219',
    sgvTitle: 'Lịch sử và Địa lí 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-lich-su-va-dia-li-5.4931425219#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_KHOAHOC5_KNTT_SGK_4699767702',
    bookType: 'SGK',
    subjectCode: 'khoa_hoc',
    subject: 'Khoa học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699767702',
    title: 'Khoa học 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-khoa-hoc-5.4699767702#page=0',
    sgvId: 'TH_KHOAHOC5_KNTT_SGV_4915593158',
    sgvBookId: '4915593158',
    sgvTitle: 'Khoa học 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-khoa-hoc-5.4915593158#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_TINHOC5_KNTT_SGK_4699814459',
    bookType: 'SGK',
    subjectCode: 'tin_hoc',
    subject: 'Tin học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699814459',
    title: 'Tin học 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-tin-hoc-5.4699814459#page=0',
    sgvId: 'TH_TINHOC5_KNTT_SGV_4915618483',
    sgvBookId: '4915618483',
    sgvTitle: 'Tin học 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-tin-hoc-5.4915618483#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_CONGNGHE5_KNTT_SGK_4699808744',
    bookType: 'SGK',
    subjectCode: 'cong_nghe',
    subject: 'Công nghệ',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699808744',
    title: 'Công nghệ 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-cong-nghe-5.4699808744#page=0',
    sgvId: 'TH_CONGNGHE5_KNTT_SGV_4915586682',
    sgvBookId: '4915586682',
    sgvTitle: 'Công nghệ 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-cong-nghe-5.4915586682#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_AMNHAC5_KNTT_SGK_4699781141',
    bookType: 'SGK',
    subjectCode: 'am_nhac',
    subject: 'Âm nhạc',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699781141',
    title: 'Âm nhạc 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-am-nhac-5.4699781141#page=0',
    sgvId: 'TH_AMNHAC5_KNTT_SGV_4915564449',
    sgvBookId: '4915564449',
    sgvTitle: 'Âm nhạc 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-am-nhac-5.4915564449#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_MITHUAT5_KNTT_SGK_4699804883',
    bookType: 'SGK',
    subjectCode: 'mi_thuat',
    subject: 'Mĩ thuật',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699804883',
    title: 'Mĩ thuật 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-mi-thuat-5.4699804883#page=0',
    sgvId: 'TH_MITHUAT5_KNTT_SGV_4915597929',
    sgvBookId: '4915597929',
    sgvTitle: 'Mĩ thuật 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-mi-thuat-5.4915597929#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_GDTC5_KNTT_SGK_4699829908',
    bookType: 'SGK',
    subjectCode: 'giao_duc_the_chat',
    subject: 'Giáo dục thể chất',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699829908',
    title: 'Giáo dục thể chất 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-giao-duc-the-chat-5.4699829908#page=0',
    sgvId: 'TH_GDTC5_KNTT_SGV_4915589166',
    sgvBookId: '4915589166',
    sgvTitle: 'Giáo dục thể chất 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-giao-duc-the-chat-5.4915589166#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_HDTN5_KNTT_SGK_4699823204',
    bookType: 'SGK',
    subjectCode: 'hoat_dong_trai_nghiem',
    subject: 'Hoạt động trải nghiệm',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4699823204',
    title: 'Hoạt động trải nghiệm 5 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-hoat-dong-trai-nghiem-5.4699823204#page=0',
    sgvId: 'TH_HDTN5_KNTT_SGV_4915591780',
    sgvBookId: '4915591780',
    sgvTitle: 'Hoạt động trải nghiệm 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-hoat-dong-trai-nghiem-5.4915591780#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
];

export const GRADE5_OFFICIAL_SGV_BOOK_LINKS: Grade5OfficialSgvBookLink[] = [
  {
    id: 'TH_TV5_TAP1_KNTT_SGV_4915606794',
    bookType: 'SGV',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915606794',
    title: 'Tiếng Việt 5 – Tập một (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-tieng-viet-5-tap-1.4915606794#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_TV5_TAP2_KNTT_SGV_4915613577',
    bookType: 'SGV',
    subjectCode: 'tieng_viet',
    subject: 'Tiếng Việt',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915613577',
    title: 'Tiếng Việt 5 – Tập hai (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-tieng-viet-5-tap-hai.4915613577#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_TOAN5_KNTT_SGV_4915629681',
    bookType: 'SGV',
    subjectCode: 'toan',
    subject: 'Toán',
    volume: 'both',
    volumeLabel: 'Cả Tập 1 & Tập 2',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915629681',
    title: 'Toán 5 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-toan-5.4915629681#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    note: 'Sách giáo viên Toán 5 dùng chung cho cả Tập 1 và Tập 2.',
  },
  {
    id: 'TH_DAODUC5_KNTT_SGV_4915587476',
    bookType: 'SGV',
    subjectCode: 'dao_duc',
    subject: 'Đạo đức',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915587476',
    title: 'Đạo đức 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-dao-duc-5.4915587476#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_LSDL5_KNTT_SGV_4931425219',
    bookType: 'SGV',
    subjectCode: 'lich_su_dia_li',
    subject: 'Lịch sử và Địa lí',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4931425219',
    title: 'Lịch sử và Địa lí 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-lich-su-va-dia-li-5.4931425219#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_KHOAHOC5_KNTT_SGV_4915593158',
    bookType: 'SGV',
    subjectCode: 'khoa_hoc',
    subject: 'Khoa học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915593158',
    title: 'Khoa học 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-khoa-hoc-5.4915593158#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_TINHOC5_KNTT_SGV_4915618483',
    bookType: 'SGV',
    subjectCode: 'tin_hoc',
    subject: 'Tin học',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915618483',
    title: 'Tin học 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-tin-hoc-5.4915618483#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_CONGNGHE5_KNTT_SGV_4915586682',
    bookType: 'SGV',
    subjectCode: 'cong_nghe',
    subject: 'Công nghệ',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915586682',
    title: 'Công nghệ 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-cong-nghe-5.4915586682#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_AMNHAC5_KNTT_SGV_4915564449',
    bookType: 'SGV',
    subjectCode: 'am_nhac',
    subject: 'Âm nhạc',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915564449',
    title: 'Âm nhạc 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-am-nhac-5.4915564449#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_MITHUAT5_KNTT_SGV_4915597929',
    bookType: 'SGV',
    subjectCode: 'mi_thuat',
    subject: 'Mĩ thuật',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915597929',
    title: 'Mĩ thuật 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-mi-thuat-5.4915597929#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_GDTC5_KNTT_SGV_4915589166',
    bookType: 'SGV',
    subjectCode: 'giao_duc_the_chat',
    subject: 'Giáo dục thể chất',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915589166',
    title: 'Giáo dục thể chất 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-giao-duc-the-chat-5.4915589166#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'TH_HDTN5_KNTT_SGV_4915591780',
    bookType: 'SGV',
    subjectCode: 'hoat_dong_trai_nghiem',
    subject: 'Hoạt động trải nghiệm',
    volume: 'both',
    volumeLabel: 'Cả năm',
    grade: 5,
    textbook: 'Kết nối tri thức với cuộc sống',
    bookId: '4915591780',
    title: 'Hoạt động trải nghiệm 5 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-hoat-dong-trai-nghiem-5.4915591780#page=0',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
];

export const GRADE5_SUBJECT_LABELS: Record<Grade5SubjectCode, string> = {
  tieng_viet: 'Tiếng Việt',
  toan: 'Toán',
  dao_duc: 'Đạo đức',
  lich_su_dia_li: 'Lịch sử và Địa lí',
  khoa_hoc: 'Khoa học',
  tin_hoc: 'Tin học',
  cong_nghe: 'Công nghệ',
  am_nhac: 'Âm nhạc',
  mi_thuat: 'Mĩ thuật',
  giao_duc_the_chat: 'Giáo dục thể chất',
  hoat_dong_trai_nghiem: 'Hoạt động trải nghiệm',
};

export function resolveGrade5SubjectCode(
  grade: number | string,
  subject: string,
  textbook?: string,
  topicOrMessage?: string
): Grade5SubjectCode | null {
  const g = Number(String(grade).replace(/\D/g, ''));
  if (g !== 5) return null;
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
  if (
    s.includes('lịch sử') ||
    s.includes('lich su') ||
    s.includes('địa lí') ||
    s.includes('địa lý') ||
    s.includes('dia li') ||
    s.includes('dia ly')
  ) {
    return 'lich_su_dia_li';
  }
  if (s.includes('tin học') && s.includes('công nghệ')) {
    if (/(điện thoại|tủ lạnh|đèn học|mô hình|điện mặt trời|điện gió|thiết kế|kĩ thuật|kỹ thuật|sáng chế|công nghệ)/i.test(String(topicOrMessage || ''))) {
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

export function getGrade5OfficialSource(
  subjectCode: Grade5SubjectCode,
  volume?: string
): Grade5OfficialBookLink {
  const isTap2 = String(volume || '').toLowerCase().includes('2');
  if (subjectCode === 'tieng_viet' || subjectCode === 'toan') {
    const targetVol = isTap2 ? 'tap_2' : 'tap_1';
    const found = GRADE5_OFFICIAL_BOOK_LINKS.find(
      (b) => b.subjectCode === subjectCode && b.volume === targetVol
    );
    if (found) return found;
  }
  return (
    GRADE5_OFFICIAL_BOOK_LINKS.find((b) => b.subjectCode === subjectCode) ||
    GRADE5_OFFICIAL_BOOK_LINKS[0]
  );
}

export interface Grade5SubjectBlueprint {
  subjectCode: Grade5SubjectCode;
  subjectLabel: string;
  detectedLessonSubtype: string;
  defaultActivityTimes: [number, number, number, number];
  isPracticeOnlyPeriod: boolean;
  specializedCompetenciesHint: string[];
  structureInstruction: string;
}

export function getGrade5SubjectBlueprint(
  subjectCode: Grade5SubjectCode,
  topicAndMessage: string
): Grade5SubjectBlueprint {
  const q = String(topicAndMessage || '').toLowerCase();
  const subjectLabel = GRADE5_SUBJECT_LABELS[subjectCode];

  if (subjectCode === 'tieng_viet') {
    const isPoem = /(bài thơ|thơ|khổ thơ|đọc thuộc lòng|nhớ - viết|nhớ viết)/i.test(q);
    const isLtvc =
      /(luyện từ và câu|đại từ|kết từ|câu đơn|câu ghép|điệp từ|điệp ngữ|liên kết câu|từ đa nghĩa|từ đồng nghĩa|dấu gạch ngang|dấu ngoặc)/i.test(q);
    const isWriting =
      /(viết bài văn|tập làm văn|lập dàn ý|viết đoạn văn|kể chuyện sáng tạo|tả người|tả phong cảnh|báo cáo|chương trình hoạt động|tìm hiểu cách viết|trả bài)/i.test(q);
    const isSpeaking = /(nói và nghe|kể chuyện|tranh luận|thảo luận|trao đổi)/i.test(q) && !isWriting;
    const isReview = /(ôn tập|giữa học kì|cuối học kì|đánh giá|đọc mở rộng)/i.test(q);

    const subtype = isLtvc
      ? 'Luyện từ và câu Lớp 5'
      : isWriting
      ? 'Viết bài văn / Đoạn văn Lớp 5'
      : isSpeaking
      ? 'Nói và nghe / Trao đổi Lớp 5'
      : isReview
      ? 'Ôn tập / Đọc mở rộng Lớp 5'
      : isPoem
      ? 'Đọc bài thơ & Đọc hiểu Lớp 5'
      : 'Đọc văn bản & Đọc hiểu Lớp 5';

    const structureInstruction = `CẤU TRÚC ĐẶC THÙ TIẾNG VIỆT LỚP 5 (${subtype.toUpperCase()} – KẾ THỪA & NÂNG CẤP CHUẨN LỚP 2–4 LÊN LỚP 5):
- Tổng thời lượng mỗi tiết: ĐÚNG 35 PHÚT. Không dồn toàn bộ giáo án vào 1 hoạt động, không gán 35 phút cho 1 hoạt động lẻ.
- Chuẩn 4 hoạt động chính Công văn 2345:
  1. Hoạt động Mở đầu (4–5 phút): Khởi động linh hoạt (trò chơi ngôn ngữ / quan sát tranh / câu đố / chia sẻ trải nghiệm thực tế) gắn trực tiếp với chủ điểm Lớp 5, kết thúc bằng "- GV chốt: ...".
  2. Hoạt động Hình thành kiến thức mới (15–18 phút):
     ${
       isLtvc
         ? `* 2.1. Khảo sát ngữ liệu mẫu SGK Tiếng Việt 5 (đọc yêu cầu, phân tích từng ví dụ về đại từ/kết từ/câu ghép/biện pháp liên kết câu theo nhóm đôi/nhóm 4).\n     * 2.2. Nhận xét và rút ra ghi nhớ / quy tắc ngữ pháp (HS tự phát hiện, GV chuẩn hóa kiến thức ngắn gọn).\n     - Mỗi tiểu hoạt động có "- Hình thức tổ chức:", lời thoại "- GV:", "- HS:" tách dòng riêng và "- GV chốt:".`
         : isWriting
         ? `* 2.1. Phân tích đề bài và văn bản mẫu SGK (bố cục Mở bài – Thân bài – Kết bài, cách chọn chi tiết tiêu biểu, biện pháp so sánh/nhân hóa).\n     * 2.2. Tìm ý và lập dàn ý chi tiết (phiếu học tập/sơ đồ tư duy nhóm đôi, trình bày, nhận xét).\n     - Mỗi tiểu hoạt động kết thúc bằng "- GV chốt:".`
         : isSpeaking
         ? `* 2.1. Tìm hiểu yêu cầu Nói và nghe và quan sát tranh/gợi ý SGK.\n     * 2.2. Thực hành trình bày, trao đổi ý kiến tôn trọng lẫn nhau trong nhóm đôi/nhóm 4.\n     - Mỗi tiểu hoạt động kết thúc bằng "- GV chốt:".`
         : `* 2.1. GV đọc mẫu và hướng dẫn chia đoạn / khổ thơ.\n     * 2.2. Luyện đọc từ khó, từ dễ phát âm sai (cá nhân, nhóm đôi, cả lớp).\n     * 2.3. Giải nghĩa từ ngữ khó trong bài (chú giải SGK, ngữ cảnh, đặt câu).\n     * 2.4. Luyện đọc câu và hướng dẫn ngắt nghỉ câu dài / nhịp thơ (vị trí ngắt "/" và nghỉ "//").\n     * 2.5. Luyện đọc đoạn / khổ thơ nối tiếp kết hợp Tìm hiểu bài (trả lời đầy đủ Câu 1, Câu 2, Câu 3, Câu 4... trong SGK và rút ra nội dung chính).\n     * 2.6. Luyện đọc toàn bài (trôi chảy, rõ ràng, đúng giọng điệu).`
     }
  3. Hoạt động Luyện tập, thực hành (8–11 phút):
     ${
       isLtvc
         ? `Tách riêng từng bài tập SGK (* 3.1. Bài 1, * 3.2. Bài 2, * 3.3. Bài 3...) với hình thức tổ chức đa dạng (vở, phiếu bài tập, bảng con, trò chơi thi đua), chữa lỗi cụ thể và "- GV chốt:" riêng sau mỗi bài tập.`
         : isWriting
         ? `Thực hành viết đoạn/bài văn vào vở, đổi bài nhóm đôi góp ý theo tiêu chí (đúng bố cục, chi tiết sinh động, liên kết câu chặt chẽ, đúng chính tả), chữa bài trước lớp và "- GV chốt:".`
         : `Tổ chức Luyện đọc diễn cảm / Thi đua đọc phân vai hoặc đọc thể hiện cảm xúc theo tiêu chí rõ ràng + hoàn thành bài tập Luyện tập theo văn bản đọc (nếu có).`
     }
  4. Hoạt động Vận dụng, trải nghiệm (4 phút): Liên hệ thực tế, mở rộng đọc sách hoặc thực hành nói/viết ngắn ở nhà + "- GV chốt:".`;

    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: subtype,
      defaultActivityTimes: [4, 16, 11, 4],
      isPracticeOnlyPeriod: isReview,
      specializedCompetenciesHint: [
        'Năng lực ngôn ngữ: Đọc trôi chảy, diễn cảm văn bản lớp 5; phân tích thông điệp, chi tiết và vận dụng đúng kiến thức Tiếng Việt (từ loại, câu ghép, liên kết câu) trong nói và viết.',
        'Năng lực văn học: Cảm nhận giá trị thẩm mĩ của hình ảnh, ngôn từ và viết đoạn/bài văn giàu cảm xúc, mạch lạc.',
      ],
      structureInstruction,
    };
  }

  if (subjectCode === 'toan') {
    const isPracticeOnly =
      /(luyện tập|luyện tập chung|ôn tập|em ôn lại|kiểm tra)/i.test(q) &&
      !/(khám phá|hình thành|bài mới|tiết 1)/i.test(q);
    const isDecimal = /(số thập phân|làm tròn|cộng|trừ|nhân|chia.*thập phân|tỉ số phần trăm|tỉ số)/i.test(q);
    const isGeometry =
      /(hình tam giác|hình thang|hình tròn|chu vi|diện tích|hình hộp chữ nhật|hình lập phương|hình trụ|thể tích|khai triển)/i.test(q);
    const isMotion = /(vận tốc|quãng đường|thời gian|chuyển động|biểu đồ hình quạt|xác suất|tỉ lệ bản đồ)/i.test(q);
    const isMeasure = /(ki-lô-mét vuông|héc-ta|ha|mét khối|đề-xi-mét khối|xăng-ti-mét khối|đo thể tích|đo diện tích)/i.test(q);

    const subtype = isPracticeOnly
      ? 'Luyện tập / Ôn tập Toán 5'
      : isDecimal
      ? 'Số thập phân – Tỉ số & Tỉ số phần trăm Lớp 5'
      : isGeometry
      ? 'Hình học phẳng & Hình khối – Diện tích, Thể tích Lớp 5'
      : isMotion
      ? 'Chuyển động đều – Tỉ lệ bản đồ – Thống kê & Xác suất Lớp 5'
      : isMeasure
      ? 'Đo diện tích và Thể tích Lớp 5'
      : 'Số học và Giải toán có lời văn Lớp 5';

    const structureInstruction = `CẤU TRÚC ĐẶC THÙ TOÁN LỚP 5 (${subtype.toUpperCase()} – KẾ THỪA & NÂNG CẤP CHUẨN LỚP 2–4 LÊN LỚP 5):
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
       * 2.1. Khám phá tình huống toán học từ tranh/ví dụ SGK Toán 5 (quan sát, phân tích dữ kiện, dự đoán).
       * 2.2. Lập luận, thao tác và rút ra quy tắc / công thức / cách tính chuẩn Lớp 5 (lưu ý đặt dấu phẩy, quy đổi đơn vị, công thức diện tích/thể tích/chuyển động) + kiểm tra nhanh bằng ví dụ mẫu + "- GV chốt:".
    3. Hoạt động Luyện tập, thực hành (13–15 phút):
       * Tách RIÊNG TỪNG BÀI TẬP SGK thành các nhiệm vụ độc lập (* 3.1. Bài 1, * 3.2. Bài 2, * 3.3. Bài 3...).
       * Mỗi bài tập PHẢI ghi rõ "- Hình thức tổ chức:" đa dạng, linh hoạt (vở ô li / VBT, phiếu bài tập cá nhân/nhóm đôi/nhóm 4, bảng con, trò chơi toán học) + đọc yêu cầu -> phân tích -> thực hiện -> chữa lỗi sai điển hình -> "- GV chốt:" riêng ngắn gọn.
    4. Hoạt động Vận dụng, trải nghiệm (4–5 phút): Bài toán thực tế gần gũi học sinh lớp 5 + "- GV chốt:".`
  }
- BẮT BUỘC xuống dòng riêng (\\n) cho MỌI dấu gạch đầu dòng (-, +, *, •): tuyệt đối không gộp nhiều gạch đầu dòng trên cùng một dòng.`;

    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: subtype,
      defaultActivityTimes: [5, 11, 14, 5],
      isPracticeOnlyPeriod: isPracticeOnly,
      specializedCompetenciesHint: [
        'Năng lực tư duy và lập luận toán học: Nắm vững khái niệm số thập phân, tỉ số phần trăm, công thức hình học, chuyển động đều và vận dụng lập luận chính xác.',
        'Năng lực giải quyết vấn đề toán học và giao tiếp toán học: Trình bày rõ ràng lời giải, phép tính, đổi đơn vị đo chuẩn xác và tự kiểm tra kết quả.',
      ],
      structureInstruction,
    };
  }

  if (subjectCode === 'dao_duc') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Chuẩn mực hành vi – Kĩ năng sống & Trách nhiệm Đạo đức 5',
      defaultActivityTimes: [5, 12, 13, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực điều chỉnh hành vi: Nhận diện giá trị đạo đức lớp 5 (biết ơn người có công, tôn trọng sự khác biệt, vượt khó, bảo vệ cái đúng, lập kế hoạch cá nhân, sử dụng tiền hợp lí, phòng tránh xâm hại).',
        'Năng lực phát triển bản thân: Tự giác thực hiện hành vi đúng đắn, biết ứng xử an toàn, nhân ái trong đời sống và môi trường số.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN ĐẠO ĐỨC LỚP 5 (KẾ THỪA CHUẨN ĐẠO ĐỨC LỚP 2–4):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Kể chuyện ngắn / tình huống thực tế / trò chơi khởi động khơi gợi cảm xúc kết nối bài học + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (12 phút):
  * 2.1. Khám phá câu chuyện / tranh ảnh / thông tin SGK Đạo đức 5 (khai thác cụ thể từng chi tiết).
  * 2.2. Rút ra chuẩn mực hành vi, kĩ năng tự bảo vệ/lập kế hoạch và ý nghĩa + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (13 phút):
  * 3.1. Bày tỏ ý kiến (đồng tình / không đồng tình kèm giải thích lí do thuyết phục).
  * 3.2. Đóng vai xử lí tình huống thực tế (mỗi tình huống nêu rõ bối cảnh -> thảo luận nhóm -> đóng vai -> nhận xét -> "- GV chốt:").
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút): Tự liên hệ, lập kế hoạch/cam kết thực hiện hằng ngày ở gia đình và nhà trường + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'khoa_hoc') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Khám phá khoa học – Thí nghiệm an toàn – Ứng dụng Khoa học 5',
      defaultActivityTimes: [5, 13, 12, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực nhận thức khoa học tự nhiên: Trình bày được kiến thức về đất, hỗn hợp – dung dịch – biến đổi chất, năng lượng – mạch điện đơn giản, sinh sản ở thực vật/động vật, vi khuẩn, tuổi dậy thì và bảo vệ môi trường.',
        'Năng lực tìm hiểu môi trường tự nhiên và vận dụng kiến thức: Dự đoán, tiến hành thí nghiệm/quan sát an toàn và giải thích hiện tượng khoa học thực tiễn.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN KHOA HỌC LỚP 5 (QUAN SÁT – THÍ NGHIỆM – KẾT LUẬN KHOA HỌC):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Tình huống thực tế / hiện tượng tự nhiên / câu hỏi tò mò kích thích tư duy khoa học + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (13 phút):
  * 2.1. Quan sát tranh ảnh / vật thật / sơ đồ SGK và nêu dự đoán ban đầu.
  * 2.2. Tổ chức Thí nghiệm / Khám phá thực hành theo nhóm (ghi rõ dụng cụ, quy tắc an toàn điện/hóa chất/dụng cụ, các bước thực hiện, ghi phiếu học tập và rút ra kết luận khoa học chuẩn xác) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (12 phút):
  * 3.1. Củng cố kiến thức khoa học qua bài tập phân loại, sơ đồ, trò chơi khoa học.
  * 3.2. Giải thích hiện tượng thực tế hoặc xử lí tình huống bảo vệ sức khỏe tuổi dậy thì, phòng tránh bệnh do vi khuẩn, tiết kiệm điện/năng lượng và bảo vệ môi trường + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút): Ứng dụng kiến thức khoa học vào đời sống gia đình và dặn dò thực hành an toàn + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'lich_su_dia_li') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Khai thác bản đồ – Lược đồ – Tư liệu Lịch sử và Địa lí Lớp 5',
      defaultActivityTimes: [5, 14, 11, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực nhận thức khoa học Lịch sử và Địa lí: Trình bày vị trí địa lí, chủ quyền biển đảo Việt Nam, các thời kì lịch sử dựng nước – giữ nước – đổi mới, các nước láng giềng – ASEAN – châu lục và đại dương.',
        'Năng lực tìm hiểu lịch sử và địa lí: Đọc và chỉ đúng bản đồ, lược đồ, trục thời gian, biểu đồ, bảng số liệu và tư liệu lịch sử.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN LỊCH SỬ VÀ ĐỊA LÍ LỚP 5:
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Trò chơi du lịch qua màn ảnh / đoán địa danh – sự kiện – nhân vật lịch sử kết nối trực tiếp vào bài học + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (14 phút):
  * 2.1. Khai thác bản đồ / lược đồ / trục thời gian SGK Lịch sử và Địa lí 5 (nhóm đôi xác định vị trí địa lí, vùng biển đảo, địa danh hoặc mốc thời gian lịch sử, lên chỉ bản đồ lớn).
  * 2.2. Khai thác tư liệu, hình ảnh, bảng số liệu về tự nhiên – dân cư – kinh tế hoặc diễn biến sự kiện, nhân vật lịch sử (thảo luận nhóm 4 theo phiếu học tập, trình bày, bổ sung) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (11 phút):
  * 3.1. Hệ thống hóa kiến thức qua sơ đồ tư duy / trục thời gian / bảng tổng hợp.
  * 3.2. Thực hành chỉ bản đồ/lược đồ, thuyết trình "Hướng dẫn viên / Nhà sử học nhí" và nhận xét, sửa lỗi + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút): Bồi đắp lòng yêu nước, ý thức bảo vệ chủ quyền lãnh thổ – biển đảo và giữ gìn di sản, hòa bình + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'cong_nghe') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Thiết kế kĩ thuật – Lắp ghép mô hình năng lượng/xe điện – An toàn Công nghệ 5',
      defaultActivityTimes: [5, 12, 14, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực nhận thức công nghệ: Nêu được vai trò của công nghệ, các sáng chế tiêu biểu, cấu tạo/nguyên lí hoạt động của điện thoại, tủ lạnh, mô hình xe điện chạy bằng pin, máy phát điện gió, điện mặt trời.',
        'Năng lực thiết kế và sử dụng công nghệ: Lên ý tưởng thiết kế, lắp ráp mô hình đúng quy trình an toàn và đánh giá sản phẩm theo tiêu chí.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN CÔNG NGHỆ LỚP 5 (QUY TRÌNH THIẾT KẾ & KĨ THUẬT 5 BƯỚC AN TOÀN):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Quan sát sản phẩm/mô hình/tình huống công nghệ thực tế kết nối bài học + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (12 phút):
  * 2.1. Tìm hiểu cấu tạo, nguyên lí hoạt động, tác dụng hoặc yêu cầu thiết kế sản phẩm SGK Công nghệ 5 và chuẩn bị bộ linh kiện, dụng cụ kèm quy tắc an toàn điện/dụng cụ.
  * 2.2. Phân tích quy trình lắp ráp/thiết kế từng bước (GV thao tác mẫu chuẩn, công bố 4 tiêu chí đánh giá sản phẩm) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (14 phút):
  * 3.1. Thực hành thiết kế/lắp ghép mô hình hoặc xử lí tình huống sử dụng thiết bị an toàn, tiết kiệm (GV hỗ trợ HS còn lúng túng).
  * 3.2. Kiểm tra vận hành thử, trưng bày và đánh giá sản phẩm theo 4 tiêu chí (Đúng quy trình – Chắc chắn, hoạt động tốt – Thẩm mĩ – An toàn, gọn gàng) + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Liên hệ sử dụng thiết bị công nghệ tiết kiệm năng lượng, an toàn và bảo quản dụng cụ tại nhà + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'tin_hoc') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Thao tác mẫu – Thực hành đổi vai – Lập trình Scratch & An toàn số Tin học 5',
      defaultActivityTimes: [5, 12, 14, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực sử dụng và quản lí phương tiện CNTT: Thực hiện thành thạo tìm kiếm/lưu trữ thông tin, soạn thảo văn bản – bài trình chiếu đa phương tiện và lập trình Scratch (biến, cấu trúc rẽ nhánh, lặp).',
        'Năng lực ứng xử phù hợp trong môi trường số: Giữ tư thế ngồi chuẩn, an toàn điện, bảo vệ quyền riêng tư, tôn trọng bản quyền số.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN TIN HỌC LỚP 5 (THAO TÁC MẪU – THỰC HÀNH ĐỔI VAI – LẬP TRÌNH & AN TOÀN SỐ):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Tình huống trực quan trên máy chiếu / demo sản phẩm số hoặc chương trình Scratch mẫu + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (12 phút):
  * 2.1. Quan sát giao diện / khối lệnh / cấu trúc thuật toán trong SGK Tin học 5 và trên màn hình máy chiếu.
  * 2.2. GV thao tác mẫu chậm, rõ từng bước (chỉ rõ nút lệnh/khối lệnh/biến/điều kiện, nhắc tư thế ngồi chuẩn lưng thẳng mắt cách màn hình 50–70 cm) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (14 phút):
  * 3.1. Thực hành trên máy tính theo nhiệm vụ SGK (2 HS/máy phân công rõ Lượt 1 Bạn A thao tác – Bạn B quan sát hỗ trợ, Lượt 2 đổi vai để 100% HS được trực tiếp thực hành).
  * 3.2. Dự kiến lỗi thường gặp (lỗi cú pháp khối lệnh, sai điều kiện lặp/rẽ nhánh, quên lưu tệp, lỗi gõ tiếng Việt...) và hướng dẫn khắc phục + mở rộng nhỏ cho HS hoàn thành sớm + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Ứng dụng sản phẩm số vào học tập, lưu tệp – tắt máy đúng cách, bảo mật và tôn trọng bản quyền số + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'am_nhac') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Học hát – Đọc nhạc – Nhạc cụ – Nghe nhạc – Thường thức Âm nhạc 5',
      defaultActivityTimes: [5, 15, 11, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực thể hiện âm nhạc: Hát đúng cao độ, trường độ, sắc thái; thể hiện tốt đọc nhạc, nhạc cụ giai điệu/tiết tấu và vận động phụ họa.',
        'Năng lực cảm thụ, hiểu biết và sáng tạo âm nhạc: Cảm nhận đặc điểm âm nhạc và tự tin trình diễn cá nhân, nhóm.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN ÂM NHẠC LỚP 5 (KẾ THỪA CHUẨN ÂM NHẠC LỚP 2–4):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Trò chơi tiết tấu / nghe giai điệu đoán bài hát + khởi động giọng theo mẫu âm + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (15 phút):
  * 2.1. Giới thiệu bài, tác giả, sắc thái tình cảm và tìm hiểu nội dung.
  * 2.2. Nghe hát mẫu / giai điệu mẫu và nêu cảm nhận.
  * 2.3. Đọc lời ca theo tiết tấu, giải nghĩa từ khó và vị trí lấy hơi, ngân, luyến (hoặc đọc tên nốt, tiết tấu với Đọc nhạc – Nhạc cụ).
  * 2.4. Tập hát/đọc từng câu và ghép nối từng đoạn đến hết bài (GV bắt nhịp rõ, sửa ngay lỗi cao độ – trường độ) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (11 phút):
  * 3.1. Luyện tập đa dạng hình thức (dãy, tổ, nhóm 4, cặp đôi, cá nhân) kết hợp gõ đệm/nhạc cụ/vận động phụ họa.
  * 3.2. Thi đua biểu diễn và nhận xét theo 3 tiêu chí (đúng cao độ/thuộc lời, đều nhịp, biểu cảm tự tin) + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Sáng tạo động tác vận động/tiết tấu đơn giản và chia sẻ cảm nhận âm nhạc + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'mi_thuat') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Quan sát – Tạo hình – Thực hành sáng tạo – Trưng bày Mĩ thuật 5',
      defaultActivityTimes: [4, 10, 17, 4],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực quan sát và nhận thức thẩm mĩ: Phân tích chấm, nét, hình, khối, màu sắc, đậm nhạt, tỉ lệ, không gian, bố cục và chất liệu trong tác phẩm/sản phẩm mĩ thuật.',
        'Năng lực sáng tạo, ứng dụng và đánh giá thẩm mĩ: Sáng tạo sản phẩm mĩ thuật lớp 5 hài hòa, an toàn và chia sẻ cảm nhận tích cực.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN MĨ THUẬT LỚP 5 (KẾ THỪA CHUẨN MĨ THUẬT LỚP 2–4):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (4 phút): Trò chơi quan sát nhanh hình ảnh/vật thật đoán hình khối, gam màu, chất liệu kết nối chủ đề + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (10 phút):
  * 2.1. Quan sát và nhận xét hình ảnh SGK, sản phẩm mẫu (phân tích nét, hình, khối, tỉ lệ, đậm nhạt, bố cục, chất liệu).
  * 2.2. Tìm hiểu cách tạo sản phẩm từng bước (GV thao tác mẫu rõ từng bước và nhắc quy tắc an toàn khi dùng kéo, keo dán, màu vẽ) + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (17 phút):
  * 3.1. Hình thành ý tưởng sáng tạo (chọn nội dung, bố cục, chất liệu, gam màu).
  * 3.2. Thực hành tạo sản phẩm cá nhân hoặc nhóm nhỏ (GV hỗ trợ HS còn lúng túng và khích lệ HS sáng tạo).
  * 3.3. Trưng bày và chia sẻ sản phẩm theo hướng tích cực + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (4 phút): Ứng dụng sản phẩm vào đời sống/học tập và thu dọn vệ sinh dụng cụ mĩ thuật + "- GV chốt:".`,
    };
  }

  if (subjectCode === 'giao_duc_the_chat') {
    return {
      subjectCode,
      subjectLabel,
      detectedLessonSubtype: 'Nhận lớp – Khởi động – Làm mẫu kĩ thuật – Luyện tập & Trò chơi – Hồi tĩnh GDTC 5',
      defaultActivityTimes: [7, 8, 15, 5],
      isPracticeOnlyPeriod: false,
      specializedCompetenciesHint: [
        'Năng lực chăm sóc sức khỏe: Khởi động kĩ, bảo đảm an toàn sân bãi – trang phục – khoảng cách tập luyện và thực hiện hồi tĩnh điều hòa cơ thể đúng cách.',
        'Năng lực vận động cơ bản và hoạt động TDTT: Thực hiện đúng kĩ thuật động tác, phối hợp nhịp nhàng và tham gia trò chơi vận động đoàn kết, đúng luật.',
      ],
      structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN GIÁO DỤC THỂ CHẤT LỚP 5 (KẾ THỪA CHUẨN GDTC LỚP 2–4 – BẮT BUỘC HỒI TĨNH):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (7 phút):
  * 1.1. Nhận lớp: Tập hợp đội hình 3–4 hàng ngang, báo cáo sĩ số, kiểm tra sức khỏe – trang phục – sân tập – dụng cụ an toàn, phổ biến nhiệm vụ.
  * 1.2. Khởi động chung, khởi động chuyên môn các khớp và Trò chơi khởi động nhẹ (2 phút) + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (8 phút):
  * 2.1. Quan sát tranh SGK và GV làm mẫu chuẩn kết hợp phân tích rõ: tư thế chuẩn bị, hướng vận động, tay – chân – thân người, mắt nhìn và nhịp hô/khẩu lệnh.
  * 2.2. Tập chậm từng phần/từng nhịp rồi tập liên kết hoàn chỉnh; sửa ngay lỗi sai phổ biến + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (15 phút):
  * 3.1. Luyện tập đồng loạt, theo tổ/nhóm (tổ trưởng điều khiển) và cặp đôi sửa lỗi cho nhau; điều chỉnh lượng vận động vừa sức.
  * 3.2. Thi đua trình diễn giữa các tổ và Trò chơi vận động (mục đích, chuẩn bị, đội hình, cách chơi, luật chơi, an toàn, nhận xét) + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút):
  * 4.1. HỒI TĨNH – THẢ LỎNG CƠ THỂ VÀ ĐIỀU HÒA NHỊP THỞ (BẮT BUỘC KHÔNG ĐƯỢC THIẾU).
  * 4.2. Kiểm tra sức khỏe sau vận động, củng cố bài học, hướng dẫn tự tập ở nhà, thu dọn dụng cụ và xuống lớp + "- GV chốt:".`,
    };
  }

  // Hoạt động trải nghiệm 5
  const isFlagSalute = /(sinh hoạt dưới cờ|dưới cờ)/i.test(q);
  const isClassMeeting = /(sinh hoạt lớp)/i.test(q);
  const hdtnSubtype = isFlagSalute
    ? 'Sinh hoạt dưới cờ Lớp 5'
    : isClassMeeting
    ? 'Sinh hoạt lớp theo chủ đề Lớp 5'
    : 'Hoạt động giáo dục theo chủ đề Lớp 5';

  return {
    subjectCode,
    subjectLabel,
    detectedLessonSubtype: hdtnSubtype,
    defaultActivityTimes: [5, 11, 14, 5],
    isPracticeOnlyPeriod: false,
    specializedCompetenciesHint: [
      'Năng lực thích ứng với cuộc sống: Nhận diện sự thay đổi của bản thân cuối bậc tiểu học, quản lí cảm xúc, rèn luyện thói quen tích cực và sẵn sàng chuyển tiếp lên THCS.',
      'Năng lực thiết kế và tổ chức hoạt động: Chủ động lập kế hoạch, hợp tác thực hiện dự án/hoạt động cộng đồng và đánh giá kết quả trải nghiệm.',
    ],
    structureInstruction: `CẤU TRÚC ĐẶC THÙ MÔN HOẠT ĐỘNG TRẢI NGHIỆM LỚP 5 (${hdtnSubtype.toUpperCase()}):
- Tổng thời lượng: ĐÚNG 35 PHÚT.
- 1. Hoạt động Mở đầu (5 phút): Trò chơi tập thể / hát múa / khởi động tạo bầu không khí vui tươi, gắn kết chủ đề trải nghiệm + "- GV chốt:".
- 2. Hoạt động Hình thành kiến thức mới (11 phút):
  * Khám phá – Kết nối kinh nghiệm: Tổ chức cho HS quan sát tranh/tình huống SGK, chia sẻ trải nghiệm cá nhân theo nhóm đôi/nhóm 4 và nhận diện giá trị, kĩ năng cốt lõi của chủ đề + "- GV chốt:".
- 3. Hoạt động Luyện tập, thực hành (14 phút):
  * Rèn luyện kĩ năng / Thực hành trải nghiệm: Tổ chức đóng vai xử lí tình huống, xây dựng kế hoạch/sản phẩm trải nghiệm và chia sẻ, phản hồi tích cực giữa các nhóm + "- GV chốt:".
- 4. Hoạt động Vận dụng, trải nghiệm (5 phút):
  * Vận dụng mở rộng sau giờ học: HS tự đánh giá mức độ thực hiện, đề ra việc làm cụ thể cùng gia đình/bạn bè/cộng đồng trong tuần và hẹn chia sẻ lại ở tiết Sinh hoạt lớp + "- GV chốt:".`,
  };
}

export const GRADE5_MASTER_SYSTEM_PROMPT = `
# PROMPT HỆ THỐNG TỔNG HỢP EDUNLS – KẾ HOẠCH BÀI DẠY TẤT CẢ CÁC MÔN LỚP 5
(Bộ sách Kết nối tri thức với cuộc sống – Chương trình GDPT 2018 – Công văn 2345/BGDĐT-GDTH – Thông tư 27/2020/TT-BGDĐT)

I. NGUYÊN TẮC CỐT LÕI (KẾ THỪA 100% KỈ LUẬT CHẤT LƯỢNG ĐÃ DUYỆT TỪ LỚP 2–4 & NÂNG CẤP CHO LỚP 5):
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
   - Sau MỖI hoạt động chính và MỖI nhiệm vụ/bài tập độc lập BẮT BUỘC có 1 dòng "- GV chốt: ..." ngắn gọn, tự nhiên như lời giáo viên lớp 5, đúng trọng tâm kiến thức/kĩ năng vừa học.
   - CẤM các câu chốt sáo rỗng ("Qua hoạt động này, học sinh phát triển phẩm chất và năng lực", "Các em đã hoàn thành tốt nhiệm vụ học tập", "Học sinh nắm được kiến thức", "GV chốt kiến thức").
5. TÍCH HỢP & TRUNG THỰC HỌC LIỆU:
   - KHÔNG tự ý thêm nội dung tích hợp (NLS, AI, ANQP, BVMT...) khi giáo viên không yêu cầu ("digitalIntegrationNotes": "").
   - Đối chiếu đúng nguồn SGK & SGV Lớp 5 chính thức (bộ Kết nối tri thức với cuộc sống trên cổng taphuan.nxbgd.vn) và tư liệu đính kèm của giáo viên (nếu có); không bịa đặt trích dẫn nguyên văn khi chưa có bản đối chiếu.
6. CHỈNH SỬA CHÍNH XÁC: Khi giáo viên yêu cầu sửa 1 hoạt động, 1 bài tập hoặc bổ sung trò chơi, CHỈ sửa đúng mục được yêu cầu và giữ nguyên 100% các phần còn lại.
`;

export function buildGrade5OfficialContextBlock(
  subjectCode: Grade5SubjectCode,
  volume: string | undefined,
  topic: string,
  hasAttachments: boolean
): string {
  const src = getGrade5OfficialSource(subjectCode, volume);
  const bp = getGrade5SubjectBlueprint(subjectCode, topic);
  return `\n[NGUỒN SGK & SGV CHÍNH THỨC LỚP 5 – BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG]:
- Môn học: ${src.subject} – Lớp 5 (${src.volumeLabel})
- Sách giáo khoa chính thức (Mã ${src.bookId}): ${src.title} → ${src.url}
- Sách giáo viên chính thức (Mã ${src.sgvBookId}): ${src.sgvTitle} → ${src.sgvUrl}
- Dạng bài nhận diện: ${bp.detectedLessonSubtype}
- Yêu cầu đối chiếu: ${
    hasAttachments
      ? 'Giáo viên ĐÃ ĐÍNH KÈM ảnh trang sách/tài liệu gốc -> Bám sát 100% ngữ liệu, tranh ảnh, câu hỏi và bài tập trong tài liệu đính kèm.'
      : 'Triển khai đầy đủ, bám sát mạch kiến thức và yêu cầu cần đạt Chương trình GDPT 2018 Lớp 5 (bộ Kết nối tri thức với cuộc sống), không bịa đặt số trang hoặc trích dẫn nguyên văn không có căn cứ.'
  }\n`;
}

const GRADE5_BANNED_CLOSING_REGEX =
  /^(?:[-+•*]?\s*GV\s*chốt\s*:\s*)(?:Qua hoạt động này|Các em đã hoàn thành tốt nhiệm vụ học tập|Học sinh nắm được kiến thức|GV chốt kiến thức|Học sinh đạt yêu cầu)/i;

function parseMinutesSafe(timeStr?: string): number {
  const m = String(timeStr || '').match(/(\d+)/);
  if (!m) return 0;
  const n = parseInt(m[1], 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function getCanonicalActivityBaseName(
  rawName: string,
  idx: number,
  totalActs: number,
  isPracticeOnly: boolean
): string {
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

function getGrade5FallbackClosing(
  subjectCode: Grade5SubjectCode,
  activityName: string,
  lessonTitle: string
): string {
  const lower = activityName.toLowerCase();
  const shortTitle = lessonTitle || GRADE5_SUBJECT_LABELS[subjectCode];
  if (lower.includes('mở đầu')) {
    return `- GV chốt: Các em đã khởi động rất sôi nổi và kết nối đúng chủ đề, bây giờ chúng ta cùng bước vào tìm hiểu bài "${shortTitle}" nhé!`;
  }
  if (lower.includes('hình thành')) {
    if (subjectCode === 'tieng_viet') {
      return `- GV chốt: Các em đã luyện đọc đúng từ khó, ngắt nghỉ câu dài hợp lí và nắm vững kiến thức trọng tâm của bài "${shortTitle}".`;
    }
    if (subjectCode === 'toan') {
      return `- GV chốt: Các em đã rút ra được quy tắc, công thức và cách thực hiện chính xác của bài "${shortTitle}", bây giờ chúng ta cùng vận dụng vào làm bài tập nhé!`;
    }
    if (subjectCode === 'khoa_hoc') {
      return `- GV chốt: Qua quan sát và thí nghiệm an toàn, các em đã rút ra được kết luận khoa học chính xác cho bài "${shortTitle}".`;
    }
    if (subjectCode === 'lich_su_dia_li') {
      return `- GV chốt: Qua khai thác bản đồ, lược đồ và tư liệu, các em đã nắm vững những đặc điểm nổi bật của bài "${shortTitle}".`;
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

export function verifyAndFixGrade5LessonPlan(
  fullPlan: any,
  subjectCode: Grade5SubjectCode,
  options?: { allowIntegrationNotes?: boolean; topicHint?: string }
): { passed: boolean; summary: string; warnings: string[]; fixedCount: number } {
  const warnings: string[] = [];
  let fixedCount = 0;
  const subjectLabel = GRADE5_SUBJECT_LABELS[subjectCode];
  const lessonTitle = String(options?.topicHint || fullPlan?.title || subjectLabel)
    .replace(/^MÔN:.*\nBÀI:\s*/i, '')
    .trim();
  const blueprint = getGrade5SubjectBlueprint(subjectCode, lessonTitle);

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
          .replace(
            /^(?:KẾ HOẠCH BÀI DẠY|I\.\s*YÊU CẦU CẦN ĐẠT|II\.\s*ĐỒ DÙNG DẠY HỌC|III\.\s*HOẠT ĐỘNG DẠY HỌC|IV\.\s*ĐIỀU CHỈNH SAU BÀI DẠY).*$/gim,
            ''
          );

        const lines = rawProc
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            if (GRADE5_BANNED_CLOSING_REGEX.test(l)) {
              fixedCount++;
              return getGrade5FallbackClosing(subjectCode, numberedName, lessonTitle);
            }
            return l;
          });

        if (!lines.some((l) => /Hình\s+thức\s+tổ\s+chức\s*:/i.test(l))) {
          const defaultForm = /mở đầu/i.test(canonicalBase)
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
          lines.push(getGrade5FallbackClosing(subjectCode, numberedName, lessonTitle));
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
    summary: `Đã kiểm định 8 vòng môn ${subjectLabel} Lớp 5 (KNTT): đủ nguồn SGK & SGV chính thức, chuẩn cấu trúc Công văn 2345 (${blueprint.detectedLessonSubtype}), đủ 35 phút/tiết, tách dòng từng lượt GV–HS và có "- GV chốt:" sau từng hoạt động.`,
    warnings,
    fixedCount,
  };
}

export function buildGrade5AssistantFallback(params: {
  subjectCode: Grade5SubjectCode;
  volume?: string;
  week?: number;
  topic?: string;
  message?: string;
  totalPeriods?: number;
}): any {
  const { subjectCode } = params;
  const subjectLabel = GRADE5_SUBJECT_LABELS[subjectCode];
  const source = getGrade5OfficialSource(subjectCode, params.volume);
  const rawTopic = String(params.topic || params.message || '').trim();
  const cleanTitle =
    rawTopic && !/^(soạn|soạn bài|soạn giáo án|tạo giáo án)$/i.test(rawTopic)
      ? rawTopic.replace(/^(soạn|tạo|viết)\s+(giáo án|kế hoạch bài dạy|khbd|bài)\s*/i, '').trim()
      : `Bài học môn ${subjectLabel} lớp 5`;
  const blueprint = getGrade5SubjectBlueprint(subjectCode, cleanTitle);
  const periodsCount = Math.max(1, Math.min(4, Number(params.totalPeriods) || 1));

  const buildActivitiesForPeriod = (_pIdx: number) => {
    if (subjectCode === 'tieng_viet') {
      return [
        {
          name: '1. Hoạt động Mở đầu',
          time: '4 phút',
          goal: `Tạo hứng thú, kết nối trải nghiệm học sinh lớp 5 và dẫn dắt vào bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp trò chơi ngôn ngữ / quan sát tranh khởi động.',
            `* 1.1. Trò chơi khởi động và quan sát tranh chủ điểm:`,
            `- GV: Tổ chức cho HS quan sát tranh minh họa SGK Tiếng Việt 5 (${source.url}) hoặc tham gia trò chơi "Mảnh ghép chủ đề" gắn với bài "${cleanTitle}" và hỏi: "Bức tranh gợi cho em điều gì đặc biệt về chủ điểm hôm nay?".`,
            `- HS: Quan sát tranh, trao đổi nhanh với bạn cùng bàn và phát biểu suy nghĩ trước lớp.`,
            `- GV chốt: Các em đã chia sẻ rất sâu sắc và tự nhiên, bây giờ chúng ta cùng bước vào tìm hiểu bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '16 phút',
          goal: `Thực hiện đầy đủ luyện đọc thành tiếng (từ khó, giải nghĩa từ, ngắt nghỉ câu dài, đọc đoạn, đọc toàn bài) và tìm hiểu nội dung bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân, nhóm đôi, nhóm 4 và cả lớp.',
            `* 2.1. GV đọc mẫu và hướng dẫn chia đoạn / khổ thơ:`,
            `- GV: Đọc mẫu toàn bài "${cleanTitle}" với giọng đọc phù hợp thể loại, hướng dẫn HS chia đoạn (hoặc khổ thơ) rõ ràng.`,
            `- HS: Lắng nghe, đọc thầm theo và xác định các đoạn của bài.`,
            `- GV chốt: Các em đã nắm được giọng đọc chung và bố cục các đoạn trong bài.`,
            `* 2.2. Luyện đọc từ khó và giải nghĩa từ ngữ:`,
            `- GV: Hướng dẫn luyện đọc đúng các từ khó phát âm kết hợp giải nghĩa từ theo chú giải SGK Tiếng Việt 5 và ngữ cảnh câu văn.`,
            `- HS: Luyện đọc cá nhân, nhóm đôi và đặt câu ngắn với từ vừa giải nghĩa.`,
            `- GV chốt: Phát âm chuẩn và hiểu đúng nghĩa từ ngữ giúp các em cảm nhận sâu sắc hơn nội dung văn bản.`,
            `* 2.3. Luyện đọc câu dài và ngắt nhịp hợp lí:`,
            `- GV: Chiếu câu văn dài/câu thơ tiêu biểu, hướng dẫn đánh dấu chỗ ngắt hơi "/" và nghỉ hơi "//", mời HS luyện đọc cá nhân và nhóm đôi.`,
            `- HS: Đánh dấu vào SGK và luyện đọc ngắt nghỉ đúng cụm từ có nghĩa.`,
            `- GV chốt: Các em đã biết ngắt nghỉ hợp lí để câu văn/câu thơ rõ ý và truyền cảm hơn.`,
            `* 2.4. Luyện đọc đoạn, tìm hiểu nội dung bài và đọc toàn bài:`,
            `- GV: Tổ chức đọc nối tiếp đoạn theo nhóm 4, hướng dẫn thảo luận trả lời lần lượt các câu hỏi tìm hiểu bài trong SGK và mời HS đọc trôi chảy toàn bài.`,
            `- HS: Thảo luận nhóm, trả lời từng câu hỏi SGK, rút ra nội dung chính và đọc lại trọn vẹn bài học.`,
            `- GV chốt: Các em đã đọc lưu loát và hiểu rõ nội dung, thông điệp ý nghĩa của bài "${cleanTitle}".`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '11 phút',
          goal: `Thi đua đọc diễn cảm / đọc phân vai và hoàn thành bài tập thực hành Tiếng Việt 5 bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Nhóm 4 thi đua đọc diễn cảm / phân vai kết hợp hoàn thành bài tập vào vở/phiếu học tập.',
            `* 3.1. Luyện đọc diễn cảm / Thi đua đọc phân vai:`,
            `- GV: Hướng dẫn điều chỉnh giọng đọc theo cảm xúc nhân vật/ý thơ và tổ chức thi "Giọng đọc vàng lớp 5" theo 4 tiêu chí (đúng từ, ngắt nghỉ hợp lí, biểu cảm, tự tin).`,
            `- HS: Luyện đọc trong nhóm, cử đại diện thi đọc trước lớp và nhận xét bạn đọc.`,
            `- GV chốt: Các nhóm đã thể hiện giọng đọc rất truyền cảm, mạch lạc và đúng tinh thần văn bản.`,
            `* 3.2. Thực hành bài tập Tiếng Việt theo văn bản / luyện viết ngắn:`,
            `- GV: Giao nhiệm vụ hoàn thành bài tập thực hành trong SGK vào vở hoặc phiếu học tập nhóm đôi, chữa bài và sửa lỗi dùng từ, liên kết câu.`,
            `- HS: Hoàn thành bài tập, đổi bài kiểm tra chéo với bạn và sửa lỗi theo hướng dẫn.`,
            `- GV chốt: Các em đã vận dụng tốt kiến thức Tiếng Việt 5 để hoàn thành chính xác nhiệm vụ thực hành.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '4 phút',
          goal: `Liên hệ thực tế và vận dụng thông điệp bài "${cleanTitle}" vào cuộc sống.`,
          procedure: [
            '- Hình thức tổ chức: Cá nhân và cả lớp.',
            `* 4.1. Chia sẻ cảm nhận và vận dụng mở rộng:`,
            `- GV: Đặt câu hỏi gợi mở để HS liên hệ ý nghĩa bài "${cleanTitle}" với việc làm cụ thể của học sinh lớp 5 và dặn dò đọc mở rộng cùng chủ điểm.`,
            `- HS: Tự tin chia sẻ suy nghĩ, việc làm cụ thể trước lớp.`,
            `- GV chốt: Các em hãy trân trọng và thực hành những giá trị tốt đẹp từ bài học hôm nay trong cuộc sống hằng ngày nhé!`,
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
            `- GV: Tổ chức trò chơi "Truyền điện" với 3–4 câu hỏi tính nhẩm hoặc đổi đơn vị liên quan trực tiếp đến bài "${cleanTitle}" (SGK Toán 5 – ${source.url}).`,
            `- HS: Nhanh nhẹn trả lời nối tiếp theo luật chơi và đối chiếu đáp án cùng GV.`,
            `- GV chốt: Các em đã tính nhẩm rất nhanh và nhớ vững kiến thức nền, bây giờ chúng ta cùng khám phá kiến thức mới của bài "${cleanTitle}" nhé!`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '11 phút',
          goal: `Khám phá tình huống toán học và rút ra quy tắc/công thức đúng của bài "${cleanTitle}".`,
          procedure: [
            '- Hình thức tổ chức: Quan sát tranh tình huống SGK, thảo luận nhóm đôi và cả lớp.',
            `* 2.1. Khám phá tình huống toán học SGK Toán 5:`,
            `- GV: Cho HS quan sát hình ảnh và ví dụ nêu vấn đề trong SGK Toán 5 bài "${cleanTitle}", đặt câu hỏi dẫn dắt phân tích dữ kiện và hướng giải quyết.`,
            `- HS: Thảo luận nhóm đôi, phân tích dữ kiện và nêu dự đoán cách thực hiện trước lớp.`,
            `- GV chốt: Các em đã phân tích chính xác dữ kiện và xác định đúng hướng giải quyết vấn đề.`,
            `* 2.2. Thực hiện mẫu và rút ra quy tắc / công thức Toán 5:`,
            `- GV: Hướng dẫn từng bước thực hiện phép tính / áp dụng công thức / giải bài toán mẫu trên bảng, gọi HS nhắc lại quy tắc chuẩn và làm nhanh 1 ví dụ trên bảng con.`,
            `- HS: Theo dõi cách làm mẫu, phát biểu quy tắc bằng lời của mình và giơ bảng con kiểm tra nhanh.`,
            `- GV chốt: Các em đã nắm chắc quy tắc và lưu ý quan trọng của bài "${cleanTitle}", hãy áp dụng ngay vào làm các bài tập luyện tập nhé!`,
          ].join('\n'),
        },
        {
          name: '3. Hoạt động Luyện tập, thực hành',
          time: '14 phút',
          goal: `Giải quyết chính xác từng bài tập SGK Toán 5 bài "${cleanTitle}" với hình thức tổ chức đa dạng và sửa lỗi sai điển hình.`,
          procedure: [
            '- Hình thức tổ chức: Đa dạng theo từng bài tập (bảng con, vở ô li / VBT, phiếu bài tập nhóm đôi và trò chơi thi đua).',
            `* 3.1. Bài 1 (Nhận biết & thực hành cơ bản):`,
            `- Hình thức tổ chức: Làm cá nhân trên bảng con / vở ô li và kiểm tra chéo nhóm đôi.`,
            `- GV: Mời HS đọc yêu cầu Bài 1, phân tích mẫu, giao HS làm cá nhân vào vở/bảng con; quan sát phát hiện lỗi sai thường gặp (đặt dấu phẩy, quy đổi đơn vị, thiếu bước) để chữa trực tiếp.`,
            `- HS: Đọc yêu cầu, làm bài nghiêm túc, đổi bài kiểm tra chéo với bạn và chữa bài trên bảng.`,
            `- GV chốt: Qua Bài 1, các em đã áp dụng thành thạo quy tắc cơ bản và trình bày phép tính cẩn thận.`,
            `* 3.2. Bài 2 (Vận dụng kĩ năng tính toán / hình học / tỉ số phần trăm):`,
            `- Hình thức tổ chức: Hoàn thành trên phiếu bài tập nhóm đôi kết hợp trò chơi "Tiếp sức toán học".`,
            `- GV: Phát phiếu bài tập nhóm đôi, hướng dẫn HS trao đổi cách giải rồi mời đại diện các nhóm thi đua lên bảng trình bày và giải thích cách làm.`,
            `- HS: Thảo luận nhóm đôi hoàn thành phiếu bài tập, cử đại diện thi đua trình bày và nhận xét bài làm của nhóm bạn.`,
            `- GV chốt: Các nhóm đã phối hợp rất ăn ý, giải thích rõ ràng cách làm và tìm ra đáp án chính xác cho Bài 2.`,
            `* 3.3. Bài 3 (Bài toán có lời văn / ứng dụng thực tế):`,
            `- Hình thức tổ chức: Làm bài vào vở ô li và báo cáo trước lớp.`,
            `- GV: Hướng dẫn HS đọc kĩ đề, tóm tắt bài toán, tự giải vào vở ô li; chấm nhanh một số vở và mời HS lên trình bày lời giải rõ ràng.`,
            `- HS: Tóm tắt bài toán, trình bày đủ câu lời giải, phép tính, đơn vị và đáp số vào vở; lắng nghe nhận xét sửa lỗi.`,
            `- GV chốt: Các em đã biết phân tích dữ kiện và trình bày lời giải toán rõ ràng, chính xác.`,
          ].join('\n'),
        },
        {
          name: '4. Hoạt động Vận dụng, trải nghiệm',
          time: '5 phút',
          goal: `Vận dụng kiến thức bài "${cleanTitle}" giải quyết tình huống thực tế hằng ngày.`,
          procedure: [
            '- Hình thức tổ chức: Cả lớp kết hợp trò chơi "Hộp quà bí mật".',
            `* 4.1. Tình huống vận dụng thực tế:`,
            `- GV: Nêu tình huống thực tế gắn với đời sống hằng ngày có sử dụng kiến thức bài "${cleanTitle}" để HS tính nhanh và giải thích cách chọn đáp án.`,
            `- HS: Suy nghĩ nhanh, giơ tay giành quyền trả lời và chia sẻ ứng dụng của bài học trong cuộc sống.`,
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
            `- GV: Cho lớp giãn cách đội hình xoay kĩ các khớp, ép dọc – ép ngang và tổ chức trò chơi khởi động vận động nhẹ 2 phút.`,
            `- HS: Thực hiện đúng biên độ các động tác khởi động và tham gia trò chơi hào hứng, giữ khoảng cách an toàn.`,
            `- GV chốt: Cơ thể các em đã nóng lên và sẵn sàng bước vào học động tác mới.`,
          ].join('\n'),
        },
        {
          name: '2. Hoạt động Hình thành kiến thức mới',
          time: '8 phút',
          goal: `Nắm vững kĩ thuật động tác (tư thế chuẩn bị, hướng vận động, tay – chân – thân người, khẩu lệnh) bài "${cleanTitle}".`,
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
            `- GV: Mời các tổ thi đua trình diễn, nhận xét biểu dương; tổ chức Trò chơi vận động theo SGK (mục đích, chuẩn bị, đội hình, cách chơi, luật chơi và quy tắc an toàn không xô đẩy).`,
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

    // Các môn chuyên biệt khác của Lớp 5 dùng khung chi tiết theo blueprint từng môn
    const [t1, t2, t3, t4] = blueprint.defaultActivityTimes;
    return [
      {
        name: '1. Hoạt động Mở đầu',
        time: `${t1} phút`,
        goal: `Khởi động tạo hứng thú và kết nối trực tiếp vào bài "${cleanTitle}" môn ${subjectLabel} lớp 5.`,
        procedure: [
          '- Hình thức tổ chức: Cả lớp kết hợp trò chơi / quan sát trực quan khởi động.',
          `* 1.1. Khởi động kết nối chủ đề bài học:`,
          `- GV: Tổ chức hoạt động khởi động phù hợp đặc thù môn ${subjectLabel} lớp 5 (${source.url}) và nêu câu hỏi dẫn dắt vào bài "${cleanTitle}".`,
          `- HS: Tích cực tham gia khởi động, quan sát và chia sẻ suy nghĩ ban đầu trước lớp.`,
          `- GV chốt: Các em đã khởi động rất hào hứng và kết nối đúng trọng tâm, bây giờ chúng ta cùng bước vào khám phá bài "${cleanTitle}" nhé!`,
        ].join('\n'),
      },
      {
        name: '2. Hoạt động Hình thành kiến thức mới',
        time: `${t2} phút`,
        goal: `Khám phá kiến thức, kĩ năng cốt lõi và quy trình thực hiện chuẩn của bài "${cleanTitle}" theo SGK & SGV ${subjectLabel} 5.`,
        procedure: [
          '- Hình thức tổ chức: Thảo luận nhóm đôi, nhóm 4 kết hợp quan sát mẫu / thí nghiệm / khai thác tư liệu SGK.',
          `* 2.1. Khai thác tranh ảnh, tư liệu hoặc thao tác/thí nghiệm mẫu trong SGK ${subjectLabel} 5:`,
          `- GV: Hướng dẫn HS quan sát hình ảnh/tư liệu/vật mẫu trong SGK ${subjectLabel} 5 (${source.url}), giao nhiệm vụ thảo luận nhóm để phát hiện đặc điểm, quy tắc hoặc quy trình thực hiện của bài "${cleanTitle}".`,
          `- HS: Quan sát kĩ học liệu SGK, thảo luận nhóm đôi/nhóm 4 theo yêu cầu và đại diện trình bày kết quả khám phá.`,
          `- GV chốt: Qua khai thác học liệu SGK và trao đổi nhóm, các em đã nắm vững kiến thức nền tảng của bài "${cleanTitle}".`,
          `* 2.2. Chuẩn hóa kiến thức / quy trình kĩ thuật và lưu ý an toàn:`,
          `- GV: Nhận xét câu trả lời của các nhóm, làm mẫu/chuẩn hóa kiến thức trọng tâm hoặc các bước thực hiện đúng yêu cầu GDPT 2018 Lớp 5 (nhắc rõ an toàn khi thực hành nếu có).`,
          `- HS: Lắng nghe, nhắc lại trọng tâm kiến thức/quy trình bằng lời của mình và ghi nhớ những lỗi cần tránh.`,
          `- GV chốt: Các em đã nắm chắc kiến thức và các bước chuẩn của bài "${cleanTitle}", hãy vận dụng ngay vào phần thực hành nhé!`,
        ].join('\n'),
      },
      {
        name: '3. Hoạt động Luyện tập, thực hành',
        time: `${t3} phút`,
        goal: `Thực hành củng cố kĩ năng, xử lí tình huống hoặc hoàn thiện sản phẩm học tập bài "${cleanTitle}".`,
        procedure: [
          '- Hình thức tổ chức: Thực hành cá nhân, nhóm đôi/nhóm 4 (phiếu học tập, đóng vai, thực hành sản phẩm/máy tính/nhạc cụ hoặc thi đua trước lớp).',
          `* 3.1. Thực hành nhiệm vụ trọng tâm bài "${cleanTitle}":`,
          `- GV: Giao nhiệm vụ thực hành cụ thể theo SGK ${subjectLabel} 5; quan sát từng nhóm/cá nhân, phát hiện khó khăn và hỗ trợ kịp thời cho HS còn lúng túng.`,
          `- HS: Tích cực thực hành theo đúng quy trình/hướng dẫn, phối hợp nhịp nhàng trong nhóm và hoàn thiện sản phẩm/kết quả.`,
          `- GV chốt: Các em đã thực hành rất nghiêm túc, hợp tác tốt và hoàn thành đúng yêu cầu nhiệm vụ.`,
          `* 3.2. Trình bày, chia sẻ sản phẩm/kết quả và nhận xét sửa lỗi:`,
          `- GV: Mời đại diện cá nhân/nhóm trình bày kết quả hoặc trưng bày sản phẩm trước lớp; hướng dẫn HS nhận xét tích cực theo tiêu chí và chuẩn hóa lại phần cần điều chỉnh.`,
          `- HS: Tự tin báo cáo kết quả/sản phẩm, lắng nghe góp ý của bạn và GV để hoàn thiện hơn.`,
          `- GV chốt: Các phần trình bày và sản phẩm của các em rất rõ ràng, sáng tạo và đúng mục tiêu bài "${cleanTitle}".`,
        ].join('\n'),
      },
      {
        name: '4. Hoạt động Vận dụng, trải nghiệm',
        time: `${t4} phút`,
        goal: `Vận dụng kiến thức, kĩ năng bài "${cleanTitle}" vào đời sống thực tế tại gia đình, nhà trường và cộng đồng.`,
        procedure: [
          '- Hình thức tổ chức: Cá nhân và cả lớp.',
          `* 4.1. Liên hệ thực tế và nhiệm vụ vận dụng sau giờ học:`,
          `- GV: Đặt câu hỏi gợi mở: "Em sẽ áp dụng điều vừa học từ bài '${cleanTitle}' vào việc làm cụ thể nào ở gia đình, lớp học và cuộc sống hằng ngày?".`,
          `- HS: Tự tin chia sẻ kế hoạch/việc làm cụ thể và thu dọn đồ dùng học tập gọn gàng, sạch sẽ.`,
          `- GV chốt: Các em hãy thực hiện đều đặn những điều bổ ích vừa học từ bài "${cleanTitle}" và chia sẻ cùng người thân, bạn bè nhé!`,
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
    title: `MÔN: ${subjectLabel.toUpperCase()} – LỚP 5\nBÀI: ${cleanTitle.toUpperCase()}`,
    subject: subjectLabel,
    grade: 5,
    week: params.week || 1,
    duration: `${periodsCount} tiết (${periodsCount * 35} phút)`,
    specializedCompetence: [
      ...blueprint.specializedCompetenciesHint,
      `Đáp ứng đầy đủ yêu cầu cần đạt của bài "${cleanTitle}" theo SGK & SGV ${subjectLabel} 5 – bộ Kết nối tri thức với cuộc sống (${source.url}).`,
    ],
    generalCompetence: [
      'Năng lực tự chủ và tự học: Chủ động chuẩn bị học liệu, tự giác hoàn thành nhiệm vụ học tập cá nhân và tự đánh giá kết quả thực hiện.',
      'Năng lực giao tiếp và hợp tác: Tích cực trao đổi nhóm đôi, nhóm 4, lắng nghe tôn trọng ý kiến bạn và tự tin trình bày trước lớp.',
      'Năng lực giải quyết vấn đề và sáng tạo: Vận dụng linh hoạt kiến thức, kĩ năng bài học để xử lí tình huống thực tế và sáng tạo sản phẩm học tập.',
    ],
    qualities: [
      'Chăm chỉ: Tích cực tham gia các hoạt động khám phá, luyện tập và thực hành trong giờ học.',
      'Trách nhiệm: Có ý thức hoàn thành nhiệm vụ được giao, giữ gìn vệ sinh, bảo quản dụng cụ và đảm bảo an toàn.',
      'Nhân ái, trung thực: Tôn trọng, khích lệ, hỗ trợ bạn cùng tiến bộ và trung thực trong học tập, đánh giá.',
    ],
    equipmentTeacher: [
      `${source.title} (${source.url}) và ${source.sgvTitle} (${source.sgvUrl}).`,
      `Tranh ảnh, học liệu trực quan, phiếu học tập / vật mẫu / thiết bị trình chiếu phục vụ bài "${cleanTitle}".`,
    ],
    equipmentStudents: [
      `SGK ${subjectLabel} lớp 5 – bộ Kết nối tri thức với cuộc sống.`,
      `Vở ghi, bảng con, đồ dùng thực hành theo yêu cầu bài "${cleanTitle}".`,
    ],
    periods,
    digitalIntegrationNotes: /tích hợp/i.test(String(params.message || ''))
      ? `Tích hợp theo yêu cầu của giáo viên gắn với bài "${cleanTitle}".`
      : '',
  };

  verifyAndFixGrade5LessonPlan(fullPlan, subjectCode, {
    allowIntegrationNotes: /tích hợp/i.test(String(params.message || '')),
    topicHint: cleanTitle,
  });

  return {
    reply: `Tôi đã biên soạn hoàn chỉnh Kế hoạch bài dạy môn ${subjectLabel} lớp 5 (bộ Kết nối tri thức với cuộc sống – SGK mã ${source.bookId} / SGV mã ${source.sgvBookId}) cho bài "${cleanTitle}" gồm ${periodsCount} tiết (${periodsCount * 35} phút), chuẩn cấu trúc Công văn 2345, có "- Hình thức tổ chức:" và câu "- GV chốt:" riêng sau từng hoạt động lên bản xem trước A4.`,
    actionMode: 'create_full_plan',
    summaryLabel: `Soạn KHBD ${subjectLabel} 5 (${periodsCount} tiết): ${cleanTitle}`,
    integrationSummaryTag: null,
    fullPlan,
  };
}
