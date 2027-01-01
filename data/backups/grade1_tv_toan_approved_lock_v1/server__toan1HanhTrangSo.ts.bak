/**
 * EDUNLS AI – NGUỒN DỮ LIỆU & CƠ CHẾ TRA CỨU MÔN TOÁN LỚP 1 (TẬP 1 & TẬP 2)
 * BỘ SÁCH: KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (NXB GIÁO DỤC VIỆT NAM)
 *
 * PHẠM VI ĐỘC LẬP TUYỆT ĐỐI:
 * - Chỉ phục vụ môn Toán lớp 1 (Tập 1 và Tập 2).
 * - TUYỆT ĐỐI KHÔNG can thiệp, ghi đè hoặc dùng chung kho dữ liệu với Tiếng Việt lớp 1 (Tập 1 & Tập 2).
 * - SGV Toán 1 (mã 436) dùng chung duy nhất 1 đường dẫn chính thức cho cả Tập 1 và Tập 2,
 *   nhưng tra cứu đối chiếu đúng bài theo tập sách giáo viên đang chọn.
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { curriculumDb } from './curriculumDb';

export const HANH_TRANG_SO_TOAN1_TAP1_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-1-tap-mot-407';
export const HANH_TRANG_SO_TOAN1_TAP2_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-1-tap-hai-408';
export const HANH_TRANG_SO_TOAN1_SGV_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-1-sach-giao-vien-436';

export const HANH_TRANG_SO_TOAN1_TAP1_TITLE =
  'Toán 1 – Tập 1 (Kết nối tri thức với cuộc sống – NXBGDVN)';
export const HANH_TRANG_SO_TOAN1_TAP2_TITLE =
  'Toán 1 – Tập 2 (Kết nối tri thức với cuộc sống – NXBGDVN)';
export const HANH_TRANG_SO_TOAN1_SGV_TITLE =
  'Toán 1 – Sách giáo viên dùng chung Tập 1 & Tập 2 (Kết nối tri thức với cuộc sống – NXBGDVN)';

export type Toan1Volume = 'tap_1' | 'tap_2';

export type Toan1ActivityOrientation =
  | 'hinh_thanh_kien_thuc'
  | 'luyen_tap_thuc_hanh'
  | 'on_tap'
  | 'thuc_hanh_trai_nghiem';

export interface Toan1OfficialBookLink {
  id: string;
  bookTitle: string;
  grade: number;
  subject: string;
  textbook: string;
  volume: 1 | 2 | '1_va_2';
  sharedAcrossVolumes?: boolean;
  bookType: 'SGK' | 'SGV';
  publisher: string;
  url: string;
  accessNote: string;
}

/**
 * ĐÚNG 3 NGUỒN SÁCH CHÍNH THỨC MÔN TOÁN LỚP 1 (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
 * - Không tự tạo 2 đường dẫn SGV riêng cho Tập 1 và Tập 2.
 */
export const EDUNLS_TOAN1_OFFICIAL_LINKS: Toan1OfficialBookLink[] = [
  {
    id: 'HTS_TOAN1_KNTT_T1_SGK_407',
    bookTitle: 'Toán 1 – Tập 1 (Sách giáo khoa)',
    grade: 1,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    volume: 1,
    bookType: 'SGK',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
    url: HANH_TRANG_SO_TOAN1_TAP1_URL,
    accessNote:
      'Nguồn tham chiếu chính thức SGK Toán 1 – Tập 1 (Bài 1 – Bài 20). Cổng Hành Trang Số tải nội dung phía trình duyệt; ưu tiên bản SGK đã tải lên kho nội bộ EduNLS.',
  },
  {
    id: 'HTS_TOAN1_KNTT_T2_SGK_408',
    bookTitle: 'Toán 1 – Tập 2 (Sách giáo khoa)',
    grade: 1,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    volume: 2,
    bookType: 'SGK',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
    url: HANH_TRANG_SO_TOAN1_TAP2_URL,
    accessNote:
      'Nguồn tham chiếu chính thức SGK Toán 1 – Tập 2 (Bài 21 – Bài 41). Cổng Hành Trang Số tải nội dung phía trình duyệt; ưu tiên bản SGK đã tải lên kho nội bộ EduNLS.',
  },
  {
    id: 'HTS_TOAN1_KNTT_SGV_436',
    bookTitle: 'Toán 1 – Sách giáo viên (dùng chung Tập 1 & Tập 2)',
    grade: 1,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    volume: '1_va_2',
    sharedAcrossVolumes: true,
    bookType: 'SGV',
    publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
    url: HANH_TRANG_SO_TOAN1_SGV_URL,
    accessNote:
      'Nguồn tham chiếu chính thức duy nhất cho SGV Toán 1 cả Tập 1 và Tập 2. Hệ thống tự lọc đối chiếu theo đúng tập sách và bài học giáo viên đang chọn.',
  },
];

export interface Toan1CatalogLesson {
  lessonId: string;
  lessonNumber: number;
  title: string;
  volume: Toan1Volume;
  themeNumber: number;
  themeName: string;
  week: number | null;
  /** Không tự suy đoán số tiết từ tên bài; chỉ điền khi đã xác minh từ SGV/PPCT */
  periodsCount: number | null;
  sgkPageRange: string | null;
  sgvPageRange: string | null;
  orientationHint: Toan1ActivityOrientation;
  bookUrl: string;
  sgvUrl: string;
  vietjackSlug?: string;
}

export interface Toan1ExerciseItem {
  label: string;
  pageNote?: string;
  sectionType?: 'kham_pha' | 'hoat_dong' | 'luyen_tap' | 'thuc_hanh' | 'van_dung';
  promptText: string;
  answerOrMethod?: string;
}

export interface Toan1VerificationStatus {
  sgkVerified: boolean;
  sgvVerified: boolean;
  dataSourceTier: 'internal_repo' | 'verified_store' | 'live_cross_check' | 'catalog_only';
  unverifiedItems: string[];
  checkedAt: string;
  groundedSources: { title: string; uri: string }[];
}

/**
 * Cấu trúc dữ liệu chuẩn cho mỗi bài học Toán lớp 1 (theo PHẦN III – Bước 6)
 */
export interface Toan1LessonDossier {
  lessonId: string;
  lessonNumber: number;
  title: string;
  volume: Toan1Volume;
  themeNumber: number;
  themeName: string;
  week: number | null;
  periodsCount: number | null;
  sgkPageRange: string | null;
  sgvPageRange: string | null;
  coreKnowledge: string[];
  exercises: Toan1ExerciseItem[];
  verifiedVisuals: string[];
  answersAndMethods: string[];
  extractedSgkText: string;
  extractedSgvGuidance: string;
  bookUrl: string;
  sgvUrl: string;
  verificationStatus: Toan1VerificationStatus;
}

const makeTap1 = (
  lessonNumber: number,
  title: string,
  themeNumber: number,
  themeName: string,
  orientationHint: Toan1ActivityOrientation
): Toan1CatalogLesson => ({
  lessonId: `TOAN1_KNTT_T1_B${String(lessonNumber).padStart(2, '0')}`,
  lessonNumber,
  title: `Bài ${lessonNumber}: ${title}`,
  volume: 'tap_1',
  themeNumber,
  themeName,
  week: null,
  periodsCount: null,
  sgkPageRange: null,
  sgvPageRange: null,
  orientationHint,
  bookUrl: HANH_TRANG_SO_TOAN1_TAP1_URL,
  sgvUrl: HANH_TRANG_SO_TOAN1_SGV_URL,
});

const makeTap2 = (
  lessonNumber: number,
  title: string,
  themeNumber: number,
  themeName: string,
  orientationHint: Toan1ActivityOrientation,
  vietjackSlug: string
): Toan1CatalogLesson => ({
  lessonId: `TOAN1_KNTT_T2_B${String(lessonNumber).padStart(2, '0')}`,
  lessonNumber,
  title: `Bài ${lessonNumber}: ${title}`,
  volume: 'tap_2',
  themeNumber,
  themeName,
  week: null,
  periodsCount: null,
  sgkPageRange: null,
  sgvPageRange: null,
  orientationHint,
  bookUrl: HANH_TRANG_SO_TOAN1_TAP2_URL,
  sgvUrl: HANH_TRANG_SO_TOAN1_SGV_URL,
  vietjackSlug,
});

/**
 * DANH MỤC ĐẦY ĐỦ 41 BÀI HỌC TOÁN LỚP 1 – KẾT NỐI TRI THỨC VỚI CUỘC SỐNG
 * - Tập 1: Chủ đề 1 – 5 (Bài 1 – Bài 20)
 * - Tập 2: Chủ đề 6 – 10 (Bài 21 – Bài 41)
 */
export const TOAN1_KNTT_LESSONS: Toan1CatalogLesson[] = [
  // === TẬP 1 – CHỦ ĐỀ 1: CÁC SỐ TỪ 0 ĐẾN 10 ===
  makeTap1(1, 'Các số 0, 1, 2, 3, 4, 5', 1, 'Chủ đề 1: Các số từ 0 đến 10', 'hinh_thanh_kien_thuc'),
  makeTap1(2, 'Các số 6, 7, 8, 9, 10', 1, 'Chủ đề 1: Các số từ 0 đến 10', 'hinh_thanh_kien_thuc'),
  makeTap1(3, 'Nhiều hơn, ít hơn, bằng nhau', 1, 'Chủ đề 1: Các số từ 0 đến 10', 'hinh_thanh_kien_thuc'),
  makeTap1(4, 'So sánh số', 1, 'Chủ đề 1: Các số từ 0 đến 10', 'hinh_thanh_kien_thuc'),
  makeTap1(5, 'Mấy và mấy', 1, 'Chủ đề 1: Các số từ 0 đến 10', 'hinh_thanh_kien_thuc'),
  makeTap1(6, 'Luyện tập chung', 1, 'Chủ đề 1: Các số từ 0 đến 10', 'luyen_tap_thuc_hanh'),

  // === TẬP 1 – CHỦ ĐỀ 2: LÀM QUEN VỚI MỘT SỐ HÌNH PHẲNG ===
  makeTap1(
    7,
    'Hình vuông, hình tròn, hình tam giác, hình chữ nhật',
    2,
    'Chủ đề 2: Làm quen với một số hình phẳng',
    'hinh_thanh_kien_thuc'
  ),
  makeTap1(8, 'Thực hành lắp ghép, xếp hình', 2, 'Chủ đề 2: Làm quen với một số hình phẳng', 'thuc_hanh_trai_nghiem'),
  makeTap1(9, 'Luyện tập chung', 2, 'Chủ đề 2: Làm quen với một số hình phẳng', 'luyen_tap_thuc_hanh'),

  // === TẬP 1 – CHỦ ĐỀ 3: PHÉP CỘNG, PHÉP TRỪ TRONG PHẠM VI 10 ===
  makeTap1(10, 'Phép cộng trong phạm vi 10', 3, 'Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10', 'hinh_thanh_kien_thuc'),
  makeTap1(11, 'Phép trừ trong phạm vi 10', 3, 'Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10', 'hinh_thanh_kien_thuc'),
  makeTap1(
    12,
    'Bảng cộng, bảng trừ trong phạm vi 10',
    3,
    'Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10',
    'hinh_thanh_kien_thuc'
  ),
  makeTap1(13, 'Luyện tập chung', 3, 'Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10', 'luyen_tap_thuc_hanh'),

  // === TẬP 1 – CHỦ ĐỀ 4: LÀM QUEN VỚI MỘT SỐ HÌNH KHỐI ===
  makeTap1(14, 'Khối lập phương, khối hộp chữ nhật', 4, 'Chủ đề 4: Làm quen với một số hình khối', 'hinh_thanh_kien_thuc'),
  makeTap1(15, 'Vị trí, định hướng trong không gian', 4, 'Chủ đề 4: Làm quen với một số hình khối', 'hinh_thanh_kien_thuc'),
  makeTap1(16, 'Luyện tập chung', 4, 'Chủ đề 4: Làm quen với một số hình khối', 'luyen_tap_thuc_hanh'),

  // === TẬP 1 – CHỦ ĐỀ 5: ÔN TẬP HỌC KÌ 1 ===
  makeTap1(17, 'Ôn tập các số trong phạm vi 10', 5, 'Chủ đề 5: Ôn tập học kì 1', 'on_tap'),
  makeTap1(18, 'Ôn tập phép cộng, phép trừ trong phạm vi 10', 5, 'Chủ đề 5: Ôn tập học kì 1', 'on_tap'),
  makeTap1(19, 'Ôn tập hình học', 5, 'Chủ đề 5: Ôn tập học kì 1', 'on_tap'),
  makeTap1(20, 'Ôn tập chung', 5, 'Chủ đề 5: Ôn tập học kì 1', 'on_tap'),

  // === TẬP 2 – CHỦ ĐỀ 6: CÁC SỐ ĐẾN 100 ===
  makeTap2(21, 'Số có hai chữ số', 6, 'Chủ đề 6: Các số đến 100', 'hinh_thanh_kien_thuc', 'bai-21-so-co-hai-chu-so.jsp'),
  makeTap2(
    22,
    'So sánh số có hai chữ số',
    6,
    'Chủ đề 6: Các số đến 100',
    'hinh_thanh_kien_thuc',
    'bai-22-so-sanh-so-co-hai-chu-so.jsp'
  ),
  makeTap2(
    23,
    'Bảng các số từ 1 đến 100',
    6,
    'Chủ đề 6: Các số đến 100',
    'hinh_thanh_kien_thuc',
    'bai-23-bang-cac-so-tu-1-den-100.jsp'
  ),
  makeTap2(24, 'Luyện tập chung', 6, 'Chủ đề 6: Các số đến 100', 'luyen_tap_thuc_hanh', 'bai-24-luyen-tap-chung.jsp'),

  // === TẬP 2 – CHỦ ĐỀ 7: ĐỘ DÀI VÀ ĐO ĐỘ DÀI ===
  makeTap2(25, 'Dài hơn, ngắn hơn', 7, 'Chủ đề 7: Độ dài và đo độ dài', 'hinh_thanh_kien_thuc', 'bai-25-dai-hon-ngan-hon.jsp'),
  makeTap2(26, 'Đơn vị đo độ dài', 7, 'Chủ đề 7: Độ dài và đo độ dài', 'hinh_thanh_kien_thuc', 'bai-26-don-vi-do-do-dai.jsp'),
  makeTap2(
    27,
    'Thực hành ước lượng và đo độ dài',
    7,
    'Chủ đề 7: Độ dài và đo độ dài',
    'thuc_hanh_trai_nghiem',
    'bai-27-thuc-hanh-uoc-luong-va-do-do-dai.jsp'
  ),
  makeTap2(28, 'Luyện tập chung', 7, 'Chủ đề 7: Độ dài và đo độ dài', 'luyen_tap_thuc_hanh', 'bai-28-luyen-tap-chung.jsp'),

  // === TẬP 2 – CHỦ ĐỀ 8: PHÉP CỘNG, PHÉP TRỪ (KHÔNG NHỚ) TRONG PHẠM VI 100 ===
  makeTap2(
    29,
    'Phép cộng số có hai chữ số với số có một chữ số',
    8,
    'Chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100',
    'hinh_thanh_kien_thuc',
    'bai-29-phep-cong-so-co-hai-chu-so-voi-so-co-mot-chu-so.jsp'
  ),
  makeTap2(
    30,
    'Phép cộng số có hai chữ số với số có hai chữ số',
    8,
    'Chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100',
    'hinh_thanh_kien_thuc',
    'bai-30-phep-cong-so-co-hai-chu-so-voi-so-co-hai-chu-so.jsp'
  ),
  makeTap2(
    31,
    'Phép trừ số có hai chữ số cho số có một chữ số',
    8,
    'Chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100',
    'hinh_thanh_kien_thuc',
    'bai-31-phep-tru-so-co-hai-chu-so-cho-so-co-mot-chu-so.jsp'
  ),
  makeTap2(
    32,
    'Phép trừ số có hai chữ số cho số có hai chữ số',
    8,
    'Chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100',
    'hinh_thanh_kien_thuc',
    'bai-32-phep-tru-so-co-hai-chu-so-cho-so-co-hai-chu-so.jsp'
  ),
  makeTap2(
    33,
    'Luyện tập chung',
    8,
    'Chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100',
    'luyen_tap_thuc_hanh',
    'bai-33-luyen-tap-chung.jsp'
  ),

  // === TẬP 2 – CHỦ ĐỀ 9: THỜI GIAN, GIỜ VÀ LỊCH ===
  makeTap2(
    34,
    'Xem giờ đúng trên đồng hồ',
    9,
    'Chủ đề 9: Thời gian, giờ và lịch',
    'hinh_thanh_kien_thuc',
    'bai-34-xem-gio-dung-tren-dong-ho.jsp'
  ),
  makeTap2(
    35,
    'Các ngày trong tuần',
    9,
    'Chủ đề 9: Thời gian, giờ và lịch',
    'hinh_thanh_kien_thuc',
    'bai-35-cac-ngay-trong-tuan.jsp'
  ),
  makeTap2(
    36,
    'Thực hành xem lịch và giờ',
    9,
    'Chủ đề 9: Thời gian, giờ và lịch',
    'thuc_hanh_trai_nghiem',
    'bai-36-thuc-hanh-xem-lich-va-gio.jsp'
  ),
  makeTap2(37, 'Luyện tập chung', 9, 'Chủ đề 9: Thời gian, giờ và lịch', 'luyen_tap_thuc_hanh', 'bai-37-luyen-tap-chung.jsp'),

  // === TẬP 2 – CHỦ ĐỀ 10: ÔN TẬP CUỐI NĂM ===
  makeTap2(
    38,
    'Ôn tập các số và phép tính trong phạm vi 10',
    10,
    'Chủ đề 10: Ôn tập cuối năm',
    'on_tap',
    'bai-38-on-tap-cac-so-va-phep-tinh-trong-pham-vi-10.jsp'
  ),
  makeTap2(
    39,
    'Ôn tập các số và phép tính trong phạm vi 100',
    10,
    'Chủ đề 10: Ôn tập cuối năm',
    'on_tap',
    'bai-39-on-tap-cac-so-va-phep-tinh-trong-pham-vi-100.jsp'
  ),
  makeTap2(
    40,
    'Ôn tập hình học và đo lường',
    10,
    'Chủ đề 10: Ôn tập cuối năm',
    'on_tap',
    'bai-40-on-tap-hinh-hoc-va-do-luong.jsp'
  ),
  makeTap2(41, 'Ôn tập chung', 10, 'Chủ đề 10: Ôn tập cuối năm', 'on_tap', 'bai-41-on-tap-chung.jsp'),
];

const TOAN1_STORE_PATH = path.join(process.cwd(), 'data', 'verified_toan1_lessons.json');
const TV1_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'tv1_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

function normalizeTextForMatch(input: string): string {
  return String(input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeToan1Volume(rawVolume?: string | number | null): Toan1Volume | null {
  if (rawVolume === undefined || rawVolume === null || rawVolume === '') return null;
  const s = String(rawVolume).toLowerCase().trim();
  if (s === 'tap_1' || s === '1' || s.includes('tập 1') || s.includes('tap 1')) return 'tap_1';
  if (s === 'tap_2' || s === '2' || s.includes('tập 2') || s.includes('tap 2')) return 'tap_2';
  return null;
}

/**
 * Bước 1 & Bước 2: Tra cứu chính xác bài học Toán 1 theo ĐÚNG tập sách (không bao giờ nhầm Tập 1 <-> Tập 2).
 */
export function resolveToan1Lesson(
  query: string,
  volume?: string | number | null,
  explicitLessonId?: string
): {
  lesson: Toan1CatalogLesson | null;
  volumeMismatchWarning?: string;
} {
  const lockedVolume = normalizeToan1Volume(volume);

  if (explicitLessonId) {
    const byId = TOAN1_KNTT_LESSONS.find((l) => l.lessonId.toUpperCase() === explicitLessonId.toUpperCase());
    if (byId) {
      if (lockedVolume && byId.volume !== lockedVolume) {
        return {
          lesson: null,
          volumeMismatchWarning: `Bài "${byId.title}" thuộc Toán 1 – ${byId.volume === 'tap_1' ? 'Tập 1' : 'Tập 2'}, không nằm trong ${lockedVolume === 'tap_1' ? 'Tập 1' : 'Tập 2'} đang chọn.`,
        };
      }
      return { lesson: byId };
    }
  }

  const cleanQuery = String(query || '').trim();
  if (!cleanQuery) return { lesson: null };

  const candidates = lockedVolume
    ? TOAN1_KNTT_LESSONS.filter((l) => l.volume === lockedVolume)
    : TOAN1_KNTT_LESSONS;

  // 1. Khớp theo số bài tường minh: "Bài 10", "Bài 21"...
  const numMatch = cleanQuery.match(/\bbài\s*(\d{1,2})\b/i);
  if (numMatch) {
    const num = Number(numMatch[1]);
    const inVolume = candidates.find((l) => l.lessonNumber === num);
    if (inVolume) return { lesson: inVolume };

    const anywhere = TOAN1_KNTT_LESSONS.find((l) => l.lessonNumber === num);
    if (anywhere && lockedVolume && anywhere.volume !== lockedVolume) {
      return {
        lesson: null,
        volumeMismatchWarning: `Bài ${num} (${anywhere.title}) thuộc Toán 1 – ${anywhere.volume === 'tap_1' ? 'Tập 1' : 'Tập 2'}, không nằm trong ${lockedVolume === 'tap_1' ? 'Tập 1' : 'Tập 2'} đang chọn.`,
      };
    }
  }

  // 2. Khớp theo tên bài (ưu tiên độ khớp dài nhất để tránh nhầm "Luyện tập chung" / "Ôn tập chung")
  const normQuery = normalizeTextForMatch(cleanQuery);
  let best: { lesson: Toan1CatalogLesson; score: number } | null = null;
  for (const l of candidates) {
    const normTitle = normalizeTextForMatch(l.title.replace(/^Bài\s*\d+\s*:\s*/i, ''));
    if (!normTitle) continue;
    if (normQuery === normTitle || normQuery.includes(normTitle)) {
      const score = normTitle.length * 10;
      if (!best || score > best.score) best = { lesson: l, score };
    } else if (normTitle.includes(normQuery) && normQuery.length >= 6) {
      const score = normQuery.length * 5;
      if (!best || score > best.score) best = { lesson: l, score };
    }
  }

  if (best) return { lesson: best.lesson };

  // Kiểm tra xem có khớp ở tập còn lại không để báo cảnh báo nhầm tập rõ ràng
  if (lockedVolume) {
    const otherVolume = TOAN1_KNTT_LESSONS.filter((l) => l.volume !== lockedVolume);
    for (const l of otherVolume) {
      const normTitle = normalizeTextForMatch(l.title.replace(/^Bài\s*\d+\s*:\s*/i, ''));
      if (normTitle.length >= 8 && normQuery.includes(normTitle)) {
        return {
          lesson: null,
          volumeMismatchWarning: `Bài "${l.title}" thuộc Toán 1 – ${l.volume === 'tap_1' ? 'Tập 1' : 'Tập 2'}, không thuộc tập sách đang chọn.`,
        };
      }
    }
  }

  return { lesson: null };
}

function readToan1VerifiedStore(): Record<string, Toan1LessonDossier> {
  try {
    if (!fs.existsSync(TOAN1_STORE_PATH)) return {};
    const raw = fs.readFileSync(TOAN1_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveToan1VerifiedDossier(dossier: Toan1LessonDossier): void {
  try {
    const dir = path.dirname(TOAN1_STORE_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const store = readToan1VerifiedStore();
    store[dossier.lessonId] = dossier;
    fs.writeFileSync(TOAN1_STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.warn('[TOAN1] Không thể lưu kho xác minh Toán 1:', err);
  }
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchPublicToan1CrossCheck(
  lesson: Toan1CatalogLesson,
  timeoutMs: number = 10000
): Promise<{
  sgkPageRange: string | null;
  exercises: Toan1ExerciseItem[];
  answersAndMethods: string[];
  extractedSgkText: string;
  sourceUrl: string;
} | null> {
  if (!lesson.vietjackSlug) return null;
  const url = `https://www.vietjack.com/toan-1-ket-noi/${lesson.vietjackSlug}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: controller.signal,
    });
    if (!resp.ok) return null;
    const html = await resp.text();
    const contentMatch = html.match(/<div[^>]*class="[^"]*content[^"]*"[^>]*>([\s\S]*)/i);
    const body = contentMatch ? contentMatch[1].slice(0, 45000) : html.slice(0, 45000);

    // Xác định dãy trang SGK từ phần giới thiệu trang
    let sgkPageRange: string | null = null;
    const pageListMatch = body.match(/trang\s+([\d,\s–-]{1,45})\s+sách\s+Kết\s+nối\s+tri\s+thức/i);
    if (pageListMatch) {
      const nums = pageListMatch[1]
        .split(/[^0-9]+/)
        .map((n) => Number(n))
        .filter((n) => n > 0 && n < 200);
      if (nums.length > 0) {
        const minP = Math.min(...nums);
        const maxP = Math.max(...nums);
        sgkPageRange = minP === maxP ? `Trang ${minP}` : `Trang ${minP} – ${maxP}`;
      }
    }

    const lines = [...body.matchAll(/<(?:p|h[1-4]|li)[^>]*>([\s\S]*?)<\/(?:p|h[1-4]|li)>/gi)]
      .map((m) => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, ' ')))
      .filter((t) => t.length > 3 && !/Quảng cáo|Học online trọn khóa|adsbygoogle|VietJack/i.test(t));

    const exercises: Toan1ExerciseItem[] = [];
    const answersAndMethods: string[] = [];
    let currentPageNote = '';
    let currentSection: Toan1ExerciseItem['sectionType'] = 'hoat_dong';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^Toán lớp 1 trang\s+[\d,\s]+(Hoạt động|Luyện tập|Thực hành|Khám phá)/i.test(line)) {
        currentPageNote = line;
        currentSection = /Luyện tập/i.test(line)
          ? 'luyen_tap'
          : /Thực hành/i.test(line)
          ? 'thuc_hanh'
          : /Khám phá/i.test(line)
          ? 'kham_pha'
          : 'hoat_dong';
        continue;
      }
      const exMatch = line.match(/^(?:Giải\s+Toán\s+lớp\s+1\s+Tập\s+[12]\s+trang\s+[\d,\s]+)?(Bài\s+\d+)\s*:\s*(.+)$/i);
      if (exMatch) {
        const label = exMatch[1].trim();
        const promptText = exMatch[2].trim();
        // Gom ngắn gọn phần hướng dẫn giải ngay phía sau (nếu có)
        let answerSnippet = '';
        for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
          if (/^(?:Giải\s+Toán|Bài\s+\d+\s*:)/i.test(lines[j])) break;
          if (/^Hướng dẫn giải$/i.test(lines[j])) continue;
          answerSnippet += (answerSnippet ? ' ' : '') + lines[j];
        }
        exercises.push({
          label,
          pageNote: currentPageNote || undefined,
          sectionType: currentSection,
          promptText,
          answerOrMethod: answerSnippet.slice(0, 400) || undefined,
        });
        if (answerSnippet) {
          answersAndMethods.push(`${label}: ${answerSnippet.slice(0, 350)}`);
        }
      }
    }

    const extractedSgkText = lines.slice(0, 45).join('\n').slice(0, 5000);
    return {
      sgkPageRange,
      exercises: exercises.slice(0, 30),
      answersAndMethods: answersAndMethods.slice(0, 30),
      extractedSgkText,
      sourceUrl: url,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Cơ chế tra cứu 3 tầng cho môn Toán lớp 1 (Tập 1 & Tập 2):
 * - Tầng 1: Kho nội bộ EduNLS (tài liệu SGK đúng tập & SGV Toán 1 dùng chung giáo viên đã tải lên)
 * - Tầng 2: Kho dữ liệu bài học Toán 1 đã xác minh (data/verified_toan1_lessons.json)
 * - Tầng 3: Đối chiếu nguồn công khai KNTT (chỉ cập nhật phần thực sự đọc được, báo rõ phần chưa xác minh)
 */
export async function resolveAndResearchToan1Lesson(
  lesson: Toan1CatalogLesson,
  options?: { allowLiveLookup?: boolean; timeoutMs?: number }
): Promise<Toan1LessonDossier> {
  const nowIso = new Date().toISOString();
  const groundedSources: { title: string; uri: string }[] = [
    {
      title: lesson.volume === 'tap_1' ? HANH_TRANG_SO_TOAN1_TAP1_TITLE : HANH_TRANG_SO_TOAN1_TAP2_TITLE,
      uri: lesson.bookUrl,
    },
    {
      title: HANH_TRANG_SO_TOAN1_SGV_TITLE,
      uri: lesson.sgvUrl,
    },
  ];

  // Tầng 1: Kiểm tra kho tài liệu nội bộ EduNLS (lọc chặt môn Toán lớp 1 + đúng tập cho SGK, dùng chung cho SGV)
  let internalSgkText = '';
  let internalSgvText = '';
  try {
    const internalDocs = curriculumDb.getTextbookDocuments({
      grade: 1,
      subject: 'Toán',
      textbookSeries: 'Kết nối tri thức với cuộc sống',
    });
    const normTitle = normalizeTextForMatch(lesson.title);
    const targetVolToken = lesson.volume === 'tap_1' ? '1' : '2';

    for (const doc of internalDocs || []) {
      const docTitleNorm = normalizeTextForMatch(String((doc as any).title || (doc as any).fileName || ''));
      const isSgvDoc = /giao vien|sgv/i.test(docTitleNorm) || String((doc as any).bookType || '').toUpperCase() === 'SGV';
      const isOtherVolumeSgk =
        !isSgvDoc &&
        ((lesson.volume === 'tap_1' && /tap\s*2|tap_2/i.test(docTitleNorm)) ||
          (lesson.volume === 'tap_2' && /tap\s*1|tap_1/i.test(docTitleNorm)));
      if (isOtherVolumeSgk) continue;

      const pages = curriculumDb.getTextbookPages(doc.id) || [];
      const matchedPages = pages.filter((pg: any) => {
        const t = normalizeTextForMatch(String(pg.extractedText || pg.text || ''));
        return (
          t.includes(`bai ${lesson.lessonNumber} `) ||
          t.includes(normTitle) ||
          (isSgvDoc && t.includes(`tap ${targetVolToken}`) && t.includes(`bai ${lesson.lessonNumber}`))
        );
      });

      if (matchedPages.length > 0) {
        const combined = matchedPages
          .slice(0, 12)
          .map((pg: any) => `[Trang ${pg.printedPageNumber || pg.pageNumber || '?'}]\n${String(pg.extractedText || pg.text || '').trim()}`)
          .join('\n\n');
        if (isSgvDoc) {
          internalSgvText += (internalSgvText ? '\n\n' : '') + combined;
        } else {
          internalSgkText += (internalSgkText ? '\n\n' : '') + combined;
        }
      }
    }
  } catch {
    // Bỏ qua nếu kho nội bộ chưa có dữ liệu Toán 1
  }

  // Tầng 2: Kiểm tra kho bài học Toán 1 đã xác minh trước đó
  const store = readToan1VerifiedStore();
  const cached = store[lesson.lessonId];

  if (internalSgkText || internalSgvText) {
    const unverified: string[] = [];
    if (!internalSgkText) unverified.push(`Trang SGK Toán 1 – ${lesson.volume === 'tap_1' ? 'Tập 1' : 'Tập 2'} chưa có trong kho nội bộ`);
    if (!internalSgvText) unverified.push('Trang SGV Toán 1 (nguồn 436) và số tiết PPCT chuẩn theo SGV chưa có trong kho nội bộ');

    const dossier: Toan1LessonDossier = {
      lessonId: lesson.lessonId,
      lessonNumber: lesson.lessonNumber,
      title: lesson.title,
      volume: lesson.volume,
      themeNumber: lesson.themeNumber,
      themeName: lesson.themeName,
      week: cached?.week ?? lesson.week,
      periodsCount: cached?.periodsCount ?? lesson.periodsCount,
      sgkPageRange: cached?.sgkPageRange ?? lesson.sgkPageRange,
      sgvPageRange: cached?.sgvPageRange ?? lesson.sgvPageRange,
      coreKnowledge: cached?.coreKnowledge || [],
      exercises: cached?.exercises || [],
      verifiedVisuals: cached?.verifiedVisuals || [],
      answersAndMethods: cached?.answersAndMethods || [],
      extractedSgkText: internalSgkText || cached?.extractedSgkText || '',
      extractedSgvGuidance: internalSgvText || cached?.extractedSgvGuidance || '',
      bookUrl: lesson.bookUrl,
      sgvUrl: lesson.sgvUrl,
      verificationStatus: {
        sgkVerified: Boolean(internalSgkText || cached?.verificationStatus?.sgkVerified),
        sgvVerified: Boolean(internalSgvText || cached?.verificationStatus?.sgvVerified),
        dataSourceTier: 'internal_repo',
        unverifiedItems: unverified,
        checkedAt: nowIso,
        groundedSources,
      },
    };
    saveToan1VerifiedDossier(dossier);
    return dossier;
  }

  if (cached && cached.verificationStatus?.sgkVerified) {
    return cached;
  }

  // Tầng 3: Đối chiếu công khai (nếu được bật và có slug công khai đã xác minh)
  if (options?.allowLiveLookup !== false && lesson.vietjackSlug) {
    const live = await fetchPublicToan1CrossCheck(lesson, options?.timeoutMs || 10000);
    if (live && live.exercises.length > 0) {
      groundedSources.push({
        title: `Đối chiếu bài tập SGK ${lesson.title} (Kết nối tri thức)`,
        uri: live.sourceUrl,
      });
      const dossier: Toan1LessonDossier = {
        lessonId: lesson.lessonId,
        lessonNumber: lesson.lessonNumber,
        title: lesson.title,
        volume: lesson.volume,
        themeNumber: lesson.themeNumber,
        themeName: lesson.themeName,
        week: lesson.week,
        periodsCount: lesson.periodsCount, // Không tự suy đoán số tiết khi chưa đối chiếu SGV
        sgkPageRange: live.sgkPageRange || lesson.sgkPageRange,
        sgvPageRange: null,
        coreKnowledge: [],
        exercises: live.exercises,
        verifiedVisuals: [],
        answersAndMethods: live.answersAndMethods,
        extractedSgkText: live.extractedSgkText,
        extractedSgvGuidance: '',
        bookUrl: lesson.bookUrl,
        sgvUrl: lesson.sgvUrl,
        verificationStatus: {
          sgkVerified: true,
          sgvVerified: false,
          dataSourceTier: 'live_cross_check',
          unverifiedItems: [
            'SGV Toán 1 (nguồn 436 trên Hành Trang Số yêu cầu truy cập trực tiếp/bản nội bộ) chưa được tải lên kho EduNLS',
            'Số tiết PPCT và trang SGV chính xác cần đối chiếu từ SGV Toán 1 (436)',
            'Hình ảnh minh họa gốc trong SGK chưa trích xuất trực tiếp từ file sách',
          ],
          checkedAt: nowIso,
          groundedSources,
        },
      };
      saveToan1VerifiedDossier(dossier);
      return dossier;
    }
  }

  // Mức danh mục chuẩn (trung thực báo rõ các mục chưa xác minh từ SGK/SGV gốc)
  return {
    lessonId: lesson.lessonId,
    lessonNumber: lesson.lessonNumber,
    title: lesson.title,
    volume: lesson.volume,
    themeNumber: lesson.themeNumber,
    themeName: lesson.themeName,
    week: lesson.week,
    periodsCount: lesson.periodsCount,
    sgkPageRange: lesson.sgkPageRange,
    sgvPageRange: lesson.sgvPageRange,
    coreKnowledge: [],
    exercises: [],
    verifiedVisuals: [],
    answersAndMethods: [],
    extractedSgkText: '',
    extractedSgvGuidance: '',
    bookUrl: lesson.bookUrl,
    sgvUrl: lesson.sgvUrl,
    verificationStatus: {
      sgkVerified: false,
      sgvVerified: false,
      dataSourceTier: 'catalog_only',
      unverifiedItems: [
        `Nội dung chi tiết & hình ảnh SGK Toán 1 – ${lesson.volume === 'tap_1' ? 'Tập 1 (407)' : 'Tập 2 (408)'} chưa có bản PDF/ảnh trong kho nội bộ EduNLS`,
        'Nội dung hướng dẫn, số tiết PPCT và trang SGV Toán 1 (436) chưa có bản PDF/ảnh trong kho nội bộ EduNLS',
      ],
      checkedAt: nowIso,
      groundedSources,
    },
  };
}

/**
 * Kiểm tra trạng thái khóa bảo vệ & tính toàn vẹn SHA-256 của module Tiếng Việt lớp 1 (Tập 1 & Tập 2)
 */
export function getEdunlsTv1LockStatus(): {
  tv1Tap1Status: string;
  tv1Tap2Status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
} {
  try {
    if (!fs.existsSync(TV1_LOCK_MANIFEST_PATH)) {
      return {
        tv1Tap1Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
        tv1Tap2Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
      };
    }
    const manifest = JSON.parse(fs.readFileSync(TV1_LOCK_MANIFEST_PATH, 'utf8'));
    const files: Array<{ path: string; sha256: string }> = Array.isArray(manifest.files) ? manifest.files : [];
    let allMatch = files.length > 0;
    for (const f of files) {
      const abs = path.join(process.cwd(), f.path);
      if (!fs.existsSync(abs)) {
        allMatch = false;
        break;
      }
      const currentHash = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
      if (currentHash !== f.sha256) {
        allMatch = false;
        break;
      }
    }
    return {
      tv1Tap1Status: manifest.status?.tv1_tap_1 || 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      tv1Tap2Status: manifest.status?.tv1_tap_2 || 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      backupAvailable: true,
      lockedAt: manifest.lockedAt || null,
      integrityVerified: allMatch,
      checkedFilesCount: files.length,
    };
  } catch {
    return {
      tv1Tap1Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      tv1Tap2Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
    };
  }
}

export interface Toan1KnowledgeLockLike {
  stageName: string;
  numberRange: string;
  priorLearnedKnowledge: string[];
  permittedQuestionPhrases: string[];
  forbiddenTermsAndConcepts: string[];
}

/**
 * Xây dựng khối ngữ liệu đối chiếu chuẩn 3 tầng + Khóa kiến thức theo tiến độ học (PHẦN III & IV)
 * dành riêng cho Môn Toán lớp 1 (Tập 1 & Tập 2 – Kết nối tri thức với cuộc sống).
 */
export function buildToan1ContextBlock(
  lesson: Toan1CatalogLesson | null,
  dossier: Toan1LessonDossier | null,
  progressLock: Toan1KnowledgeLockLike,
  targetPeriodsCount: number
): string {
  const volLabel = lesson?.volume === 'tap_2' ? 'Tập 2' : 'Tập 1';
  const sgkUrl = lesson?.bookUrl || (volLabel === 'Tập 2' ? HANH_TRANG_SO_TOAN1_TAP2_URL : HANH_TRANG_SO_TOAN1_TAP1_URL);
  const sgvUrl = lesson?.sgvUrl || HANH_TRANG_SO_TOAN1_SGV_URL;

  const lines: string[] = [
    '\n\n=== HỒ SƠ ĐỐI CHIẾU SGK & SGV TOÁN LỚP 1 – KẾT NỐI TRI THỨC VỚI CUỘC SỐNG ===',
    `- Tập sách đang chọn: Toán 1 – ${volLabel} (TUYỆT ĐỐI không trộn dữ liệu tập còn lại)`,
    lesson ? `- Mã bài học: ${lesson.lessonId} • ${lesson.title} (${lesson.themeName})` : '- Bài học: Theo yêu cầu và tư liệu đính kèm của giáo viên',
    `- Nguồn SGK chính thức: ${sgkUrl}`,
    `- Nguồn SGV chính thức (dùng chung Tập 1 & Tập 2, lọc đúng bài): ${sgvUrl}`,
    `- Số tiết đang biên soạn: ${targetPeriodsCount} tiết × 35 phút (theo ${
      dossier?.periodsCount
        ? `SGV/PPCT đã xác minh: ${dossier.periodsCount} tiết`
        : 'phân bổ giáo viên lựa chọn; lưu ý số tiết PPCT chuẩn từ SGV 436 chưa có bản nội bộ để đối chiếu trực tiếp'
    })`,
  ];

  if (dossier?.sgkPageRange) {
    lines.push(`- Trang SGK đối chiếu: ${dossier.sgkPageRange}`);
  }
  if (dossier?.sgvPageRange) {
    lines.push(`- Trang SGV đối chiếu: ${dossier.sgvPageRange}`);
  }

  lines.push(
    '\n=== KHÓA KIẾN THỨC THEO TIẾN ĐỘ HỌC (PHẦN IV – BẮT BUỘC TUÂN THỦ 100%) ===',
    `- Giai đoạn học tập: ${progressLock.stageName}`,
    `- Phạm vi số / kiến thức cho phép: ${progressLock.numberRange}`,
    `- Kiến thức HS ĐÃ HỌC trước bài này:\n  + ${progressLock.priorLearnedKnowledge.join('\n  + ')}`,
    `- Cách đặt câu hỏi ưu tiên cho HS lớp 1 ở giai đoạn này:\n  + ${progressLock.permittedQuestionPhrases.join('\n  + ')}`,
    `- THUẬT NGỮ & NỘI DUNG TUYỆT ĐỐI CẤM DÙNG TRONG BÀI NÀY:\n  + ${progressLock.forbiddenTermsAndConcepts.join('\n  + ')}`
  );

  if (dossier?.exercises && dossier.exercises.length > 0) {
    lines.push('\n=== DANH SÁCH BÀI TẬP & ĐÁP ÁN / CÁCH LÀM ĐÃ ĐỐI CHIẾU TỪ SGK ===');
    for (const ex of dossier.exercises.slice(0, 24)) {
      const tag = ex.pageNote ? `[${ex.pageNote}] ` : '';
      lines.push(`* ${tag}${ex.label}: ${ex.promptText}`);
      if (ex.answerOrMethod) {
        lines.push(`  → Đáp án / Cách làm đối chiếu: ${ex.answerOrMethod}`);
      }
    }
  }

  if (dossier?.extractedSgkText) {
    lines.push('\n=== TRÍCH ĐOẠN NỘI DUNG SGK ĐÃ XÁC MINH ===', dossier.extractedSgkText.slice(0, 4200));
  }

  if (dossier?.extractedSgvGuidance) {
    lines.push('\n=== HƯỚNG DẪN TỪ SGV TOÁN 1 (436) TRONG KHO NỘI BỘ ===', dossier.extractedSgvGuidance.slice(0, 3200));
  }

  if (dossier?.verificationStatus?.unverifiedItems?.length) {
    lines.push(
      '\n=== CÁC MỤC CHƯA CÓ BẢN GỐC TRONG KHO NỘI BỘ (TRUNG THỰC – KHÔNG BỊA ĐẶT) ===',
      ...dossier.verificationStatus.unverifiedItems.map((u) => `- ${u}`),
      'LƯU Ý BẮT BUỘC: Nếu có ảnh trang sách/PDF giáo viên đính kèm thì ưu tiên 100% ảnh/PDF đó; nếu không có hình ảnh gốc chi tiết thì hướng dẫn quan sát tranh theo đúng dữ kiện chuẩn SGK Toán 1 KNTT đã xác minh, KHÔNG tự bịa tên nhân vật hoặc số liệu mâu thuẫn với SGK.'
    );
  }

  return lines.join('\n');
}

const EMOJI_STRIP_REGEX =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu;

function sanitizeToan1Text(raw: string, fixesApplied: string[]): string {
  let out = String(raw || '');
  const beforeEmoji = out;
  out = out.replace(EMOJI_STRIP_REGEX, '');
  if (out !== beforeEmoji && !fixesApplied.includes('Loại bỏ biểu tượng/emoji không chuẩn Word')) {
    fixesApplied.push('Loại bỏ biểu tượng/emoji không chuẩn Word');
  }

  // Không dùng nhãn "HS dự kiến:" (PHẦN VI.3)
  const beforeHsLabel = out;
  out = out
    .replace(/(^|\n)\s*[-+•]?\s*HS\s+dự\s+kiến\s*:/gi, '$1- HS:')
    .replace(/\bHS\s+dự\s+kiến\s*:/gi, 'HS:')
    .replace(/(^|\n)\s*[-+•]?\s*Dự\s+kiến\s+trả\s+lời\s+của\s+HS\s*:/gi, '$1- HS:');
  if (out !== beforeHsLabel && !fixesApplied.includes('Chuẩn hóa nhãn "- HS:" (bỏ "HS dự kiến")')) {
    fixesApplied.push('Chuẩn hóa nhãn "- HS:" (bỏ "HS dự kiến")');
  }

  // Không gắn nhãn phân biệt "HS yếu/kém" (PHẦN XVI.1)
  const beforeBias = out;
  out = out
    .replace(/\b(học\s+sinh|hs)\s+(yếu\s*\/?\s*kém|yếu\s*kém|yếu|kém)\b/gi, '$1 còn lúng túng')
    .replace(/\bnhóm\s+(yếu|kém|trung\s+bình|khá|giỏi)\b/gi, 'nhóm');
  if (out !== beforeBias && !fixesApplied.includes('Chuẩn hóa ngôn ngữ đánh giá TT 27 (bỏ nhãn HS yếu/kém)')) {
    fixesApplied.push('Chuẩn hóa ngôn ngữ đánh giá TT 27 (bỏ nhãn HS yếu/kém)');
  }

  // Khóa thuật ngữ Toán lớp 1 (PHẦN IV.1): tuyệt đối không dùng số hạng, tổng, số bị trừ, số trừ, hiệu
  const beforeTerms = out;
  out = out
    .replace(/(?<![A-Za-zÀ-ỹ])số\s+bị\s+trừ(?![A-Za-zÀ-ỹ])/gi, 'số ban đầu')
    .replace(/(?<![A-Za-zÀ-ỹ])số\s+trừ(?![A-Za-zÀ-ỹ])/gi, 'số bớt đi')
    .replace(/(?<![A-Za-zÀ-ỹ])số\s+hạng\s+thứ\s+nhất(?![A-Za-zÀ-ỹ])/gi, 'số thứ nhất')
    .replace(/(?<![A-Za-zÀ-ỹ])số\s+hạng\s+thứ\s+hai(?![A-Za-zÀ-ỹ])/gi, 'số thứ hai')
    .replace(/(?<![A-Za-zÀ-ỹ])số\s+hạng(?![A-Za-zÀ-ỹ])/gi, 'số')
    .replace(/(?<![A-Za-zÀ-ỹ])tổng\s+của\s+hai\s+số(?![A-Za-zÀ-ỹ])/gi, 'kết quả phép cộng hai số')
    .replace(/(?<![A-Za-zÀ-ỹ])hiệu\s+của\s+hai\s+số(?![A-Za-zÀ-ỹ])/gi, 'kết quả phép trừ hai số')
    .replace(/(?<![A-Za-zÀ-ỹ])tìm\s+tổng(?![A-Za-zÀ-ỹ])/gi, 'tìm xem có tất cả bao nhiêu')
    .replace(/(?<![A-Za-zÀ-ỹ])tính\s+tổng(?![A-Za-zÀ-ỹ])/gi, 'tính kết quả phép cộng')
    .replace(/(?<![A-Za-zÀ-ỹ])tìm\s+hiệu(?![A-Za-zÀ-ỹ])/gi, 'tìm phần còn lại')
    .replace(/(?<![A-Za-zÀ-ỹ])tính\s+hiệu(?![A-Za-zÀ-ỹ])/gi, 'tính kết quả phép trừ')
    .replace(/(?<![A-Za-zÀ-ỹ])tổng\s+là\s+bao\s+nhiêu(?![A-Za-zÀ-ỹ])/gi, 'có tất cả bao nhiêu')
    .replace(/(?<![A-Za-zÀ-ỹ])hiệu\s+là\s+bao\s+nhiêu(?![A-Za-zÀ-ỹ])/gi, 'còn lại bao nhiêu');
  if (out !== beforeTerms && !fixesApplied.includes('Khóa thuật ngữ Toán lớp 1 (loại bỏ số hạng/tổng/số bị trừ/số trừ/hiệu)')) {
    fixesApplied.push('Khóa thuật ngữ Toán lớp 1 (loại bỏ số hạng/tổng/số bị trừ/số trừ/hiệu)');
  }

  // Chuẩn hóa mỗi thao tác GV / HS / GV chốt nằm trên một dòng riêng
  out = out
    .replace(/([^\n])\s+(-\s*(?:GV\s+chốt|GV|HS)\s*:)/g, '$1\n$2')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return out;
}

function parseMinutesFromTimeStr(timeStr: string): number {
  const m = String(timeStr || '').match(/(\d{1,2})/);
  return m ? Number(m[1]) : 0;
}

/**
 * PHẦN XIX – CƠ CHẾ RÀ SOÁT 5 VÒNG TRƯỚC KHI XUẤT CHO MÔN TOÁN LỚP 1:
 * Vòng 1: Kiểm tra nguồn (Toán 1 KNTT, đúng tập, 35 phút/tiết)
 * Vòng 2: Kiểm tra bài tập (tách riêng từng bài tập, đủ tiêu đề nhóm lớn CV 2345)
 * Vòng 3: Kiểm tra sư phạm & khóa thuật ngữ (không dùng thuật ngữ lớp trên, không nhãn HS dự kiến / HS yếu)
 * Vòng 4: Kiểm tra câu chốt riêng sau mỗi bài tập (đúng lời GV lớp 1, không khẩu hiệu/hàn lâm)
 * Vòng 5: Kiểm tra quy chuẩn Word (không tự chèn nội dung tích hợp khi chưa yêu cầu, không emoji)
 */
export function verifyAndFixToan1LessonPlan(
  fullPlan: any,
  dossier: Toan1LessonDossier | null,
  lesson: Toan1CatalogLesson | null,
  options?: { allowIntegrationNotes?: boolean }
): {
  passed: boolean;
  summary: string;
  fixesApplied: string[];
  warnings: string[];
} {
  const fixesApplied: string[] = [];
  const warnings: string[] = [];

  if (!fullPlan || typeof fullPlan !== 'object') {
    return {
      passed: false,
      summary: 'Không có dữ liệu kế hoạch bài dạy Toán lớp 1 để rà soát.',
      fixesApplied,
      warnings: ['Thiếu đối tượng fullPlan.'],
    };
  }

  // Vòng 5: Không tự thêm nội dung tích hợp khi giáo viên chưa yêu cầu (PHẦN VI.9)
  if (!options?.allowIntegrationNotes && fullPlan.digitalIntegrationNotes) {
    fullPlan.digitalIntegrationNotes = '';
    fixesApplied.push('Giữ sạch mục tích hợp theo quy định không tự thêm khi chưa có yêu cầu');
  }

  const cleanList = (arr: any): string[] =>
    Array.isArray(arr) ? arr.map((x) => sanitizeToan1Text(String(x || ''), fixesApplied)).filter(Boolean) : [];

  fullPlan.specializedCompetence = cleanList(fullPlan.specializedCompetence);
  fullPlan.generalCompetence = cleanList(fullPlan.generalCompetence);
  fullPlan.qualities = cleanList(fullPlan.qualities);
  fullPlan.equipmentTeacher = cleanList(fullPlan.equipmentTeacher);
  fullPlan.equipmentStudents = cleanList(fullPlan.equipmentStudents);

  let totalExerciseActivities = 0;
  let exerciseActivitiesWithChot = 0;

  if (Array.isArray(fullPlan.periods)) {
    for (let pIdx = 0; pIdx < fullPlan.periods.length; pIdx++) {
      const p = fullPlan.periods[pIdx];
      p.periodIndex = Number(p.periodIndex) || pIdx + 1;
      p.duration = '35 phút';
      const rawPeriodTitle = sanitizeToan1Text(String(p.periodTitle || `TIẾT ${p.periodIndex}`), fixesApplied);
      p.periodTitle = /^TIẾT\s+\d+/i.test(rawPeriodTitle)
        ? rawPeriodTitle.replace(/^TIẾT\s+\d+/i, `TIẾT ${p.periodIndex}`)
        : `TIẾT ${p.periodIndex}`;

      if (Array.isArray(p.orderedActivities) && p.orderedActivities.length > 0) {
        // Làm sạch từng hoạt động & kiểm tra câu chốt sau từng bài tập
        const seenMajorHeaders = new Set<string>();
        const hasDecimal2 = p.orderedActivities.some((a: any) => /^2\.\d+\./.test(String(a?.name || '').trim()));
        const hasDecimal3 = p.orderedActivities.some((a: any) => /^3\.\d+\./.test(String(a?.name || '').trim()));

        // Xác định tiết này có Hình thành kiến thức mới hay là tiết Luyện tập / Ôn tập thuần
        const isDiscoveryInGroup2 =
          hasDecimal3 ||
          p.orderedActivities.some((a: any) =>
            /^2\./.test(String(a?.name || '').trim()) &&
            /hình thành|khám phá|quan sát tranh|thao tác|kiến thức mới/i.test(String(a?.name || ''))
          );

        const rebuilt: any[] = [];
        const previousChotLines = new Set<string>();

        for (const act of p.orderedActivities) {
          if (!act || typeof act !== 'object') continue;
          const cleanName = sanitizeToan1Text(String(act.name || '').trim(), fixesApplied);
          const cleanTime = sanitizeToan1Text(String(act.time || '').trim(), fixesApplied);
          const cleanGoal = sanitizeToan1Text(String(act.goal || '').trim(), fixesApplied);
          let cleanProc = sanitizeToan1Text(String(act.procedure || '').trim(), fixesApplied);

          const isHeadingOnly = !cleanTime && !cleanGoal && !cleanProc;
          const majorIntMatch = cleanName.match(/^(\d+)\.(?!\d)/);
          if (majorIntMatch) {
            seenMajorHeaders.add(majorIntMatch[1]);
          }

          const decimalMatch = cleanName.match(/^(\d+)\.(\d+)\./);
          if (decimalMatch && !seenMajorHeaders.has(decimalMatch[1])) {
            const majorDigit = decimalMatch[1];
            let parentTitle: string | null = null;
            if (majorDigit === '2') {
              parentTitle = isDiscoveryInGroup2
                ? '2. Hoạt động Hình thành kiến thức mới'
                : '2. Hoạt động Luyện tập, thực hành';
            } else if (majorDigit === '3') {
              parentTitle = hasDecimal3
                ? '3. Hoạt động Luyện tập, thực hành'
                : '3. Hoạt động Vận dụng, trải nghiệm';
            } else if (majorDigit === '4') {
              parentTitle = '4. Hoạt động Vận dụng, trải nghiệm';
            }
            if (parentTitle) {
              seenMajorHeaders.add(majorDigit);
              rebuilt.push({
                name: parentTitle,
                time: '',
                goal: '',
                procedure: '',
              });
              if (!fixesApplied.includes('Bổ sung tiêu đề nhóm hoạt động lớn CV 2345 chuẩn Toán 1')) {
                fixesApplied.push('Bổ sung tiêu đề nhóm hoạt động lớn CV 2345 chuẩn Toán 1');
              }
            }
          }

          // Vòng 4: Kiểm tra bài tập có câu chốt "- GV chốt:" riêng & không sáo rỗng
          if (!isHeadingOnly) {
            const isExerciseAct = /\b(bài\s*\d+|bài\s+tập\s*\d+|luyện\s+tập|thực\s+hành)\b/i.test(cleanName);
            if (isExerciseAct) {
              totalExerciseActivities++;
              const chotMatch = cleanProc.match(/(?:^|\n)-\s*GV\s+chốt\s*:\s*([^\n]+)/i);
              if (chotMatch) {
                exerciseActivitiesWithChot++;
                const chotSentence = chotMatch[1].trim();
                // Loại bỏ câu chốt sáo rỗng/hàn lâm (PHẦN XI)
                if (
                  /phát\s+triển\s+năng\s+lực\s+tư\s+duy|vận\s+dụng\s+linh\s+hoạt\s+các\s+kiến\s+thức\s+toán\s+học\s+vào\s+thực\s+tiễn/i.test(
                    chotSentence
                  )
                ) {
                  cleanProc = cleanProc.replace(
                    chotMatch[0],
                    `\n- GV chốt: Các con đã làm đúng yêu cầu ${cleanName.replace(/^\d+(?:\.\d+)?\.\s*/, '')}; hãy ghi nhớ cách làm vừa rồi để thực hiện bài tiếp theo thật cẩn thận nhé!`
                  );
                  fixesApplied.push(`Thay thế câu chốt hàn lâm tại "${cleanName}" bằng lời chốt gần gũi HS lớp 1`);
                }
                const normChot = chotSentence.toLowerCase();
                if (previousChotLines.has(normChot)) {
                  warnings.push(`Câu chốt tại "${cleanName}" có dấu hiệu trùng lặp với bài trước.`);
                } else {
                  previousChotLines.add(normChot);
                }
              } else {
                // Tự động bổ sung câu chốt ngắn gọn gắn đúng tên bài tập nếu AI lỡ thiếu
                const shortExLabel = cleanName.replace(/^\d+(?:\.\d+)?\.\s*/, '');
                cleanProc = `${cleanProc}\n- GV chốt: Các con đã hoàn thành tốt ${shortExLabel}, nhớ kiểm tra kĩ kết quả của mình nhé!`;
                exerciseActivitiesWithChot++;
                fixesApplied.push(`Bổ sung dòng "- GV chốt:" riêng sau "${shortExLabel}"`);
              }
            }
          }

          rebuilt.push({
            name: cleanName,
            time: cleanTime,
            goal: cleanGoal,
            procedure: cleanProc,
          });
        }

        // Kiểm tra tổng thời lượng tiết = đúng 35 phút (PHẦN XVII.2)
        const timedActs = rebuilt.filter((a) => Boolean(a.time));
        const totalMins = timedActs.reduce((sum, a) => sum + parseMinutesFromTimeStr(a.time), 0);
        if (timedActs.length > 0 && totalMins > 0 && totalMins !== 35) {
          const diff = 35 - totalMins;
          // Ưu tiên cân chỉnh vào hoạt động có thời lượng lớn nhất để tổng đúng 35 phút mà không làm lệch hoạt động ngắn
          let adjustTarget = timedActs[0];
          for (const a of timedActs) {
            if (parseMinutesFromTimeStr(a.time) > parseMinutesFromTimeStr(adjustTarget.time)) {
              adjustTarget = a;
            }
          }
          const newMins = Math.max(2, parseMinutesFromTimeStr(adjustTarget.time) + diff);
          if (newMins >= 2) {
            adjustTarget.time = `${newMins} phút`;
            fixesApplied.push(`Cân chỉnh thời lượng Tiết ${p.periodIndex} về đúng 35 phút`);
          }
        }

        p.orderedActivities = rebuilt;
      }

      // Làm sạch đồng bộ p.activities (warmup/exploration/practice/application) để không lọt thuật ngữ cấm
      if (p.activities && typeof p.activities === 'object') {
        for (const k of ['warmup', 'exploration', 'practice', 'application'] as const) {
          const a = p.activities[k];
          if (a && typeof a === 'object') {
            a.name = sanitizeToan1Text(String(a.name || ''), fixesApplied);
            a.goal = sanitizeToan1Text(String(a.goal || ''), fixesApplied);
            a.procedure = sanitizeToan1Text(String(a.procedure || ''), fixesApplied);
          }
        }
      }
    }
  }

  for (const k of ['warmup', 'exploration', 'practice', 'application'] as const) {
    const a = fullPlan[k];
    if (a && typeof a === 'object') {
      a.name = sanitizeToan1Text(String(a.name || ''), fixesApplied);
      a.goal = sanitizeToan1Text(String(a.goal || ''), fixesApplied);
      a.procedure = sanitizeToan1Text(String(a.procedure || ''), fixesApplied);
    }
  }

  const periodCount = Array.isArray(fullPlan.periods) ? fullPlan.periods.length : 0;
  const volLabel = lesson?.volume === 'tap_2' ? 'Tập 2 (408)' : 'Tập 1 (407)';
  const sgkPart = dossier?.verificationStatus?.sgkVerified
    ? `Đã đối chiếu SGK Toán 1 – ${volLabel}${dossier.sgkPageRange ? ` (${dossier.sgkPageRange})` : ''}`
    : `Đã định danh bài Toán 1 – ${volLabel} (chưa có bản SGK gốc trong kho nội bộ)`;
  const sgvPart = dossier?.verificationStatus?.sgvVerified
    ? ' và đối chiếu SGV Toán 1 (436) từ kho nội bộ'
    : ' • gắn kèm link SGV Toán 1 dùng chung (436)';
  const chotPart =
    totalExerciseActivities > 0
      ? ` • Rà soát 5 vòng: ${exerciseActivitiesWithChot}/${totalExerciseActivities} bài tập có câu chốt riêng`
      : ' • Đã rà soát 5 vòng chuẩn Công văn 2345';

  return {
    passed: periodCount > 0,
    summary: `${sgkPart}${sgvPart}${chotPart} • ${periodCount} tiết × 35 phút.`,
    fixesApplied,
    warnings,
  };
}

