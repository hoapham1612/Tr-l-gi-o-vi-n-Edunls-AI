/**
 * EDUNLS AI – KHÓA BẢO VỆ 5 MÔN LỚP 2 & LƯU NGUỒN DANH MỤC TẤT CẢ SGK/SGV LỚP 2
 *
 * PHẠM VI:
 * 1. Kiểm tra toàn vẹn SHA-256 khóa bảo vệ cho 5 môn Lớp 2 đã hoàn thiện:
 *    Đạo đức 2, Tự nhiên và Xã hội 2, Âm nhạc 2, Mĩ thuật 2, Giáo dục thể chất 2.
 * 2. Lưu trữ & xác thực trung thực liên kết danh mục tất cả SGK & SGV Lớp 2 trên Hành Trang Số:
 *    https://hanhtrangso.nxbgd.vn/sach-dien-tu?book_active&classes=2
 * 3. Tuyệt đối KHÔNG chỉnh sửa bất kỳ module Lớp 1 hoặc 5 môn Lớp 2 đã khóa nào.
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const GRADE2_FIVE_SUBJECTS_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'grade2_five_subjects_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

const TV2_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'tv2_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

export interface Grade2CatalogLinkRecord {
  id: string;
  bookType: 'SGK_CATALOG' | 'SGV_CATALOG';
  grade: 2;
  textbook: 'Kết nối tri thức với cuộc sống';
  title: string;
  url: string;
  urlSaved: true;
  accessState: 'catalog_portal_spa_only';
  note: string;
}

export const GRADE2_ALL_BOOKS_CATALOG_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu?book_active&classes=2';

export const GRADE2_ALL_CATALOG_LINKS: Grade2CatalogLinkRecord[] = [
  {
    id: 'HTS_LOP2_ALL_SGK_CATALOG',
    bookType: 'SGK_CATALOG',
    grade: 2,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Danh mục tất cả Sách giáo khoa Lớp 2 – Hành Trang Số (NXBGDVN)',
    url: GRADE2_ALL_BOOKS_CATALOG_URL,
    urlSaved: true,
    accessState: 'catalog_portal_spa_only',
    note: 'Đường dẫn danh mục chung toàn bộ SGK Lớp 2 (classes=2). Khi triển khai chi tiết từng môn còn lại (Tiếng Việt 2, Toán 2, Hoạt động trải nghiệm 2...), cần bổ sung link từng đầu sách riêng hoặc tải bản PDF/ảnh trang sách lên kho nội bộ EduNLS.',
  },
  {
    id: 'HTS_LOP2_ALL_SGV_CATALOG',
    bookType: 'SGV_CATALOG',
    grade: 2,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Danh mục tất cả Sách giáo viên Lớp 2 – Hành Trang Số (NXBGDVN)',
    url: GRADE2_ALL_BOOKS_CATALOG_URL,
    urlSaved: true,
    accessState: 'catalog_portal_spa_only',
    note: 'Đường dẫn danh mục chung toàn bộ SGV Lớp 2 (classes=2). Cổng Hành Trang Số tải giao diện phía trình duyệt SPA nên server không tự đọc trực tiếp mục lục từng cuốn từ link danh mục này.',
  },
];

export const TV2_OFFICIAL_LINKS: Array<{
  id: string;
  bookType: 'SGK' | 'SGV';
  volume: 'tap_1' | 'tap_2';
  volumeLabel: string;
  grade: 2;
  subject: 'Tiếng Việt';
  textbook: 'Kết nối tri thức với cuộc sống';
  title: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
}> = [
  {
    id: 'HTS_TV2_TAP1_KNTT_SGK_10752',
    bookType: 'SGK',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 2,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 2 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-2-tap-mot-10752',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV2_TAP2_KNTT_SGK_10753',
    bookType: 'SGK',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 2,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 2 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-2-tap-hai-10753',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV2_TAP1_KNTT_SGV_10848',
    bookType: 'SGV',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 2,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 2 – Tập một (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-2-tap-mot-sach-giao-vien-10848',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV2_TAP2_KNTT_SGV_10849',
    bookType: 'SGV',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 2,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 2 – Tập hai (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-2-tap-hai-sach-giao-vien-10849',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
];

export const TOAN2_OFFICIAL_LINKS: Array<{
  id: string;
  bookType: 'SGK' | 'SGV';
  volume: 'tap_1' | 'tap_2' | 'both';
  volumeLabel: string;
  grade: 2;
  subject: 'Toán';
  textbook: 'Kết nối tri thức với cuộc sống';
  title: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
  note?: string;
}> = [
  {
    id: 'HTS_TOAN2_TAP1_KNTT_SGK_10727',
    bookType: 'SGK',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 2,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Toán 2 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-2-tap-mot-10727',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TOAN2_TAP2_KNTT_SGK_10728',
    bookType: 'SGK',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 2,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Toán 2 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-2-tap-hai-10728',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TOAN2_KNTT_SGV_10850',
    bookType: 'SGV',
    volume: 'both',
    volumeLabel: 'Cả Tập 1 & Tập 2',
    grade: 2,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Toán 2 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-2-sach-giao-vien-10850',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    note: 'Sách giáo viên Toán 2 là một cuốn dùng chung cho cả Tập 1 và Tập 2.',
  },
];

export const GRADE2_REMAINING_SUBJECTS_PENDING_PER_BOOK_LINKS = [
  'Hoạt động trải nghiệm 2 (SGK & SGV)',
  'Tiếng Anh 2 / Tin học hoặc các môn tự chọn Lớp 2 nếu triển khai',
];

export function getToan2OfficialSourceByVolume(
  volume?: string | null
): {
  volume: 'tap_1' | 'tap_2';
  volumeLabel: string;
  sgkUrl: string;
  sgvUrl: string;
  sgkTitle: string;
  sgvTitle: string;
  sgvCoversBothVolumes: true;
} {
  const v: 'tap_1' | 'tap_2' =
    String(volume || '').toLowerCase().includes('2') || /tập\s*2|tap_2/i.test(String(volume || ''))
      ? 'tap_2'
      : 'tap_1';
  const sgk = TOAN2_OFFICIAL_LINKS.find((l) => l.bookType === 'SGK' && l.volume === v) || TOAN2_OFFICIAL_LINKS[0];
  const sgv = TOAN2_OFFICIAL_LINKS.find((l) => l.bookType === 'SGV') || TOAN2_OFFICIAL_LINKS[2];
  return {
    volume: v,
    volumeLabel: sgk.volumeLabel,
    sgkUrl: sgk.url,
    sgvUrl: sgv.url,
    sgkTitle: sgk.title,
    sgvTitle: sgv.title,
    sgvCoversBothVolumes: true,
  };
}

export function buildToan2OfficialSourceContextBlock(
  volume?: string | null,
  topic?: string,
  hasAttachments?: boolean
): string {
  const src = getToan2OfficialSourceByVolume(volume);
  return [
    `\n\n=== NGUỒN SÁCH CHÍNH THỨC TOÁN LỚP 2 – ${src.volumeLabel.toUpperCase()} (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===`,
    `- SGK Toán 2 (${src.volumeLabel}): ${src.sgkUrl}`,
    `- SGV Toán 2 (Dùng chung Tập 1 & Tập 2): ${src.sgvUrl}`,
    topic ? `- Bài học đang chọn: ${topic}` : '',
    '- Tuyệt đối không dùng nguồn Toán lớp 1 (407/408/436) cho Toán lớp 2 và không trộn ngữ liệu giữa Tập 1 (10727) và Tập 2 (10728).',
    !hasAttachments
      ? '- Cổng Hành Trang Số tải trang sách phía trình duyệt (SPA); nếu chưa có PDF/ảnh trang sách trong kho nội bộ, phải bám đúng mạch kiến thức Toán lớp 2 KNTT và nêu trung thực nếu chi tiết số trang/bài tập cụ thể chưa được trích xuất từ ảnh trang sách.'
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function validateToan2OfficialSources(options?: { probeHttp?: boolean }): Promise<{
  checkedAt: string;
  grade: 2;
  subject: 'Toán';
  textbook: 'Kết nối tri thức với cuộc sống';
  sgvCombinedForBothVolumes: true;
  duplicateDetections: Array<{ duplicateUrl: string; owners: string[] }>;
  links: Array<
    (typeof TOAN2_OFFICIAL_LINKS)[number] & {
      httpStatus: number | null;
      spaShellOnly: boolean;
    }
  >;
}> {
  const urlOwners = new Map<string, string[]>();
  for (const item of TOAN2_OFFICIAL_LINKS) {
    const arr = urlOwners.get(item.url) || [];
    arr.push(`${item.bookType} ${item.volumeLabel}`);
    urlOwners.set(item.url, arr);
  }
  const duplicateDetections = [...urlOwners.entries()]
    .filter(([, owners]) => owners.length > 1)
    .map(([duplicateUrl, owners]) => ({ duplicateUrl, owners }));

  const links = await Promise.all(
    TOAN2_OFFICIAL_LINKS.map(async (item) => {
      let httpStatus: number | null = null;
      let spaShellOnly = true;
      if (options?.probeHttp) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 7000);
          const res = await fetch(item.url, { method: 'GET', redirect: 'follow', signal: controller.signal });
          clearTimeout(timer);
          httpStatus = res.status;
          const html = await res.text();
          spaShellOnly = /<div id=(?:"app"|app)><\/div>/i.test(html) || html.length < 4000;
        } catch {
          httpStatus = null;
        }
      }
      return { ...item, httpStatus, spaShellOnly };
    })
  );

  return {
    checkedAt: new Date().toISOString(),
    grade: 2,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    sgvCombinedForBothVolumes: true,
    duplicateDetections,
    links,
  };
}

export function getTv2OfficialSourceByVolume(
  volume?: string | null
): {
  volume: 'tap_1' | 'tap_2';
  volumeLabel: string;
  sgkUrl: string;
  sgvUrl: string;
  sgkTitle: string;
  sgvTitle: string;
} {
  const v: 'tap_1' | 'tap_2' = String(volume || '').toLowerCase().includes('2') || /tập\s*2|tap_2/i.test(String(volume || ''))
    ? 'tap_2'
    : 'tap_1';
  const sgk = TV2_OFFICIAL_LINKS.find((l) => l.bookType === 'SGK' && l.volume === v) || TV2_OFFICIAL_LINKS[0];
  const sgv = TV2_OFFICIAL_LINKS.find((l) => l.bookType === 'SGV' && l.volume === v) || TV2_OFFICIAL_LINKS[2];
  return {
    volume: v,
    volumeLabel: sgk.volumeLabel,
    sgkUrl: sgk.url,
    sgvUrl: sgv.url,
    sgkTitle: sgk.title,
    sgvTitle: sgv.title,
  };
}

export function buildTv2OfficialSourceContextBlock(
  volume?: string | null,
  topic?: string,
  hasAttachments?: boolean
): string {
  const src = getTv2OfficialSourceByVolume(volume);
  return [
    `\n\n=== NGUỒN SÁCH CHÍNH THỨC TIẾNG VIỆT LỚP 2 – ${src.volumeLabel.toUpperCase()} (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===`,
    `- SGK Tiếng Việt 2 (${src.volumeLabel}): ${src.sgkUrl}`,
    `- SGV Tiếng Việt 2 (${src.volumeLabel}): ${src.sgvUrl}`,
    topic ? `- Bài học đang chọn: ${topic}` : '',
    '- Tuyệt đối không dùng nguồn Tiếng Việt 1 (409/410/431/434) cho Tiếng Việt 2.',
    !hasAttachments
      ? '- Cổng Hành Trang Số tải trang sách phía trình duyệt (SPA); nếu chưa có PDF/ảnh trang sách trong kho nội bộ, không tự bịa lời bài đọc/bài thơ nguyên văn chưa xác minh.'
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function validateTv2OfficialSources(options?: { probeHttp?: boolean }): Promise<{
  checkedAt: string;
  grade: 2;
  subject: 'Tiếng Việt';
  textbook: 'Kết nối tri thức với cuộc sống';
  duplicateDetections: Array<{ duplicateUrl: string; owners: string[] }>;
  links: Array<
    (typeof TV2_OFFICIAL_LINKS)[number] & {
      httpStatus: number | null;
      spaShellOnly: boolean;
    }
  >;
}> {
  const urlOwners = new Map<string, string[]>();
  for (const item of TV2_OFFICIAL_LINKS) {
    const arr = urlOwners.get(item.url) || [];
    arr.push(`${item.bookType} ${item.volumeLabel}`);
    urlOwners.set(item.url, arr);
  }
  const duplicateDetections = [...urlOwners.entries()]
    .filter(([, owners]) => owners.length > 1)
    .map(([duplicateUrl, owners]) => ({ duplicateUrl, owners }));

  const links = await Promise.all(
    TV2_OFFICIAL_LINKS.map(async (item) => {
      let httpStatus: number | null = null;
      let spaShellOnly = true;
      if (options?.probeHttp) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 7000);
          const res = await fetch(item.url, { method: 'GET', redirect: 'follow', signal: controller.signal });
          clearTimeout(timer);
          httpStatus = res.status;
          const html = await res.text();
          spaShellOnly = /<div id=(?:"app"|app)><\/div>/i.test(html) || html.length < 4000;
        } catch {
          httpStatus = null;
        }
      }
      return { ...item, httpStatus, spaShellOnly };
    })
  );

  return {
    checkedAt: new Date().toISOString(),
    grade: 2,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    duplicateDetections,
    links,
  };
}

export function getEdunlsGrade2FiveSubjectsLockStatus(): {
  status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
  mismatchedFiles: string[];
  protectedSubjects: string[];
} {
  const protectedSubjects = [
    'Đạo đức 2',
    'Tự nhiên và Xã hội 2',
    'Âm nhạc 2',
    'Mĩ thuật 2',
    'Giáo dục thể chất 2',
  ];

  try {
    if (!fs.existsSync(GRADE2_FIVE_SUBJECTS_LOCK_MANIFEST_PATH)) {
      return {
        status: 'CHƯA TẠO KHÓA BẢO VỆ',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
        mismatchedFiles: ['LOCK_MANIFEST_MISSING'],
        protectedSubjects,
      };
    }

    const manifest = JSON.parse(fs.readFileSync(GRADE2_FIVE_SUBJECTS_LOCK_MANIFEST_PATH, 'utf8'));
    const files: Array<{ path: string; sha256: string }> = Array.isArray(manifest.files) ? manifest.files : [];
    const mismatchedFiles: string[] = [];

    for (const f of files) {
      const abs = path.join(process.cwd(), f.path);
      if (!fs.existsSync(abs)) {
        mismatchedFiles.push(`${f.path} (MISSING)`);
        continue;
      }
      const currentHash = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
      if (currentHash !== f.sha256) {
        mismatchedFiles.push(`${f.path} (HASH_CHANGED)`);
      }
    }

    return {
      status: manifest.status || 'ĐÃ HOÀN THIỆN – ĐÃ CHỐT & KHÓA BẢO VỆ – GIỮ NGUYÊN',
      backupAvailable: true,
      lockedAt: manifest.lockedAt || null,
      integrityVerified: files.length > 0 && mismatchedFiles.length === 0,
      checkedFilesCount: files.length,
      mismatchedFiles,
      protectedSubjects,
    };
  } catch {
    return {
      status: 'LỖI KIỂM TRA KHÓA BẢO VỆ',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
      mismatchedFiles: ['LOCK_CHECK_ERROR'],
      protectedSubjects,
    };
  }
}

export function getEdunlsTv2LockStatus(): {
  status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
  mismatchedFiles: string[];
  protectedSubject: string;
} {
  const protectedSubject = 'Tiếng Việt lớp 2 (Tập 1 & Tập 2 – Kết nối tri thức với cuộc sống)';
  try {
    if (!fs.existsSync(TV2_LOCK_MANIFEST_PATH)) {
      return {
        status: 'CHƯA TẠO KHÓA BẢO VỆ',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
        mismatchedFiles: ['LOCK_MANIFEST_MISSING'],
        protectedSubject,
      };
    }

    const manifest = JSON.parse(fs.readFileSync(TV2_LOCK_MANIFEST_PATH, 'utf8'));
    const files: Array<{ path: string; sha256: string }> = Array.isArray(manifest.files) ? manifest.files : [];
    const mismatchedFiles: string[] = [];

    for (const f of files) {
      const abs = path.join(process.cwd(), f.path);
      if (!fs.existsSync(abs)) {
        mismatchedFiles.push(`${f.path} (MISSING)`);
        continue;
      }
      const currentHash = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
      if (currentHash !== f.sha256) {
        mismatchedFiles.push(`${f.path} (HASH_CHANGED)`);
      }
    }

    return {
      status: manifest.status || 'ĐÃ HOÀN THIỆN – ĐÃ CHỐT & KHÓA BẢO VỆ – GIỮ NGUYÊN',
      backupAvailable: true,
      lockedAt: manifest.lockedAt || null,
      integrityVerified: files.length > 0 && mismatchedFiles.length === 0,
      checkedFilesCount: files.length,
      mismatchedFiles,
      protectedSubject,
    };
  } catch {
    return {
      status: 'LỖI KIỂM TRA KHÓA BẢO VỆ',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
      mismatchedFiles: ['LOCK_CHECK_ERROR'],
      protectedSubject,
    };
  }
}

const TOAN2_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'toan2_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

export function getEdunlsToan2LockStatus(): {
  status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
  mismatchedFiles: string[];
  protectedSubject: string;
} {
  const protectedSubject = 'Toán lớp 2 (Tập 1 & Tập 2 – Kết nối tri thức với cuộc sống)';
  try {
    if (!fs.existsSync(TOAN2_LOCK_MANIFEST_PATH)) {
      return {
        status: 'CHƯA TẠO KHÓA BẢO VỆ',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
        mismatchedFiles: ['LOCK_MANIFEST_MISSING'],
        protectedSubject,
      };
    }

    const manifest = JSON.parse(fs.readFileSync(TOAN2_LOCK_MANIFEST_PATH, 'utf8'));
    const files: Array<{ path: string; sha256: string }> = Array.isArray(manifest.files) ? manifest.files : [];
    const mismatchedFiles: string[] = [];

    for (const f of files) {
      const abs = path.join(process.cwd(), f.path);
      if (!fs.existsSync(abs)) {
        mismatchedFiles.push(`${f.path} (MISSING)`);
        continue;
      }
      const currentHash = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
      if (currentHash !== f.sha256) {
        mismatchedFiles.push(`${f.path} (HASH_CHANGED)`);
      }
    }

    return {
      status: manifest.status || 'ĐÃ HOÀN THIỆN – ĐÃ CHỐT & KHÓA BẢO VỆ – GIỮ NGUYÊN',
      backupAvailable: true,
      lockedAt: manifest.lockedAt || null,
      integrityVerified: files.length > 0 && mismatchedFiles.length === 0,
      checkedFilesCount: files.length,
      mismatchedFiles,
      protectedSubject,
    };
  } catch {
    return {
      status: 'LỖI KIỂM TRA KHÓA BẢO VỆ',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
      mismatchedFiles: ['LOCK_CHECK_ERROR'],
      protectedSubject,
    };
  }
}

export async function validateGrade2AllCatalogPortal(options?: { probeHttp?: boolean }): Promise<{
  checkedAt: string;
  grade: 2;
  catalogUrl: string;
  httpStatus: number | null;
  spaShellOnly: boolean;
  note: string;
  links: Grade2CatalogLinkRecord[];
  remainingSubjectsNeedingPerBookIds: string[];
}> {
  let httpStatus: number | null = null;
  let spaShellOnly = true;

  if (options?.probeHttp) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(GRADE2_ALL_BOOKS_CATALOG_URL, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
      });
      clearTimeout(timer);
      httpStatus = res.status;
      const html = await res.text();
      spaShellOnly = /<div id=(?:"app"|app)><\/div>/i.test(html) || html.length < 4000;
    } catch {
      httpStatus = null;
    }
  }

  return {
    checkedAt: new Date().toISOString(),
    grade: 2,
    catalogUrl: GRADE2_ALL_BOOKS_CATALOG_URL,
    httpStatus,
    spaShellOnly,
    note:
      'Đã lưu link danh mục tất cả SGK & SGV Lớp 2 trên Hành Trang Số (classes=2), 4 link riêng Tiếng Việt 2 (10752/10753/10848/10849), và 3 link riêng Toán 2 Tập 1 & Tập 2 + SGV chung (10727/10728/10850). Các môn còn lại (Hoạt động trải nghiệm 2...) cần gắn thêm link chi tiết từng đầu sách hoặc tải PDF/ảnh trang sách vào kho nội bộ.',
    links: GRADE2_ALL_CATALOG_LINKS,
    remainingSubjectsNeedingPerBookIds: GRADE2_REMAINING_SUBJECTS_PENDING_PER_BOOK_LINKS,
  };
}
