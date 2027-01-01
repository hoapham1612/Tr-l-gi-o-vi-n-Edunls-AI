/**
 * EDUNLS AI – NGUỒN DỮ LIỆU & CƠ CHẾ TRA CỨU ĐỘC LẬP CHO 5 MÔN HỌC LỚP 2
 * (Đạo đức, Tự nhiên và Xã hội, Giáo dục thể chất, Mĩ thuật, Âm nhạc)
 * BỘ SÁCH: KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (CHƯƠNG TRÌNH GDPT 2018 – CV 2345 – TT 27)
 *
 * PHẠM VI TUÂN THỦ TUYỆT ĐỐI:
 * - Tách biệt hoàn toàn khỏi Lớp 1 (Tiếng Việt 1, Toán 1 và 5 môn Lớp 1 đã khóa bảo vệ).
 * - Tách biệt khỏi Tiếng Việt 2 và Toán 2.
 * - Lưu đầy đủ 10 đường dẫn SGK & SGV chính thức trên Hành Trang Số (NXBGDVN).
 * - Không coi việc lưu đường dẫn SPA là đã đọc được nội dung trang sách; chỉ xác nhận đọc/đối chiếu
 *   khi có tài liệu trích xuất trong kho nội bộ Lớp 2 hoặc tệp giáo viên đính kèm.
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { curriculumDb } from './curriculumDb';

export type Grade2FiveSubjectCode =
  | 'dao_duc'
  | 'tu_nhien_xa_hoi'
  | 'giao_duc_the_chat'
  | 'mi_thuat'
  | 'am_nhac';

export type Grade2SourceAccessState =
  | 'url_saved_spa_only'       // Đã lưu URL Hành Trang Số hợp lệ (hiển thị phía trình duyệt SPA, server chưa tự đọc chữ/ảnh gốc)
  | 'internal_repo_extracted'  // Đã có tài liệu Lớp 2 tải lên kho nội bộ EduNLS và đọc được nội dung
  | 'sgk_sgv_cross_checked'    // Đã đối chiếu được cả nội dung SGK và SGV thực tế của Lớp 2
  | 'insufficient_data';

export interface Grade2SubjectSourceEndpoint {
  id: string;
  bookType: 'SGK' | 'SGV';
  subjectCode: Grade2FiveSubjectCode;
  subjectName: string;
  bookTitle: string;
  grade: 2;
  textbook: 'Kết nối tri thức với cuộc sống';
  publisher: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
  accessState: Grade2SourceAccessState;
  validationNote: string;
}

export interface Grade2SubjectRegistryConfig {
  subjectCode: Grade2FiveSubjectCode;
  subjectName: string;
  aliases: string[];
  pedagogicalFlowDirection: string;
  sgkSource: Grade2SubjectSourceEndpoint;
  sgvSource: Grade2SubjectSourceEndpoint;
  verifiedStoreFile: string;
  setupStatus: 'ĐÃ THIẾT LẬP NGUỒN SGK & SGV LỚP 2';
}

export const GRADE2_FIVE_SUBJECT_LABELS: Record<Grade2FiveSubjectCode, string> = {
  dao_duc: 'Đạo đức',
  tu_nhien_xa_hoi: 'Tự nhiên và Xã hội',
  giao_duc_the_chat: 'Giáo dục thể chất',
  mi_thuat: 'Mĩ thuật',
  am_nhac: 'Âm nhạc',
};

// =============================================================================
// NGUỒN CHÍNH THỨC LỚP 2 – BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (10 LINK ĐÃ CUNG CẤP)
// =============================================================================

export const GRADE2_FIVE_SUBJECTS_REGISTRY: Record<
  Grade2FiveSubjectCode,
  Grade2SubjectRegistryConfig
> = {
  dao_duc: {
    subjectCode: 'dao_duc',
    subjectName: 'Đạo đức',
    aliases: ['đạo đức', 'dao duc', 'đạo đức 2'],
    pedagogicalFlowDirection:
      '1. Hoạt động Mở đầu → 2. Hoạt động Hình thành kiến thức mới → 3. Hoạt động Luyện tập, thực hành → 4. Hoạt động Vận dụng, trải nghiệm',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_daoduc2_lessons.json'),
    setupStatus: 'ĐÃ THIẾT LẬP NGUỒN SGK & SGV LỚP 2',
    sgkSource: {
      id: 'HTS_DAODUC2_KNTT_SGK_10754',
      bookType: 'SGK',
      subjectCode: 'dao_duc',
      subjectName: 'Đạo đức',
      bookTitle: 'Đạo đức 2 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-2-10754',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Đạo đức 2 chính thức (mã 10754). Cổng Hành Trang Số tải nội dung phía trình duyệt nên cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS hoặc ảnh đính kèm để đối chiếu nguyên văn.',
    },
    sgvSource: {
      id: 'HTS_DAODUC2_KNTT_SGV_10845',
      bookType: 'SGV',
      subjectCode: 'dao_duc',
      subjectName: 'Đạo đức',
      bookTitle: 'Đạo đức 2 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-2-sach-giao-vien-10845',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Đạo đức 2 chính thức (mã 10845). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ Lớp 2.',
    },
  },

  tu_nhien_xa_hoi: {
    subjectCode: 'tu_nhien_xa_hoi',
    subjectName: 'Tự nhiên và Xã hội',
    aliases: ['tự nhiên và xã hội', 'tu nhien va xa hoi', 'tnxh', 'tự nhiên xã hội', 'tnxh 2'],
    pedagogicalFlowDirection:
      '1. Hoạt động Mở đầu → 2. Hoạt động Hình thành kiến thức mới → 3. Hoạt động Luyện tập, thực hành → 4. Hoạt động Vận dụng, trải nghiệm',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_tnxh2_lessons.json'),
    setupStatus: 'ĐÃ THIẾT LẬP NGUỒN SGK & SGV LỚP 2',
    sgkSource: {
      id: 'HTS_TNXH2_KNTT_SGK_10760',
      bookType: 'SGK',
      subjectCode: 'tu_nhien_xa_hoi',
      subjectName: 'Tự nhiên và Xã hội',
      bookTitle: 'Tự nhiên và Xã hội 2 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tu-nhien-va-xa-hoi-2-10760',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Tự nhiên và Xã hội 2 chính thức (mã 10760). Cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS để trích xuất tranh, câu hỏi và số tiết thực tế.',
    },
    sgvSource: {
      id: 'HTS_TNXH2_KNTT_SGV_10851',
      bookType: 'SGV',
      subjectCode: 'tu_nhien_xa_hoi',
      subjectName: 'Tự nhiên và Xã hội',
      bookTitle: 'Tự nhiên và Xã hội 2 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tu-nhien-va-xa-hoi-2-sach-giao-vien-10851',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Tự nhiên và Xã hội 2 chính thức (mã 10851). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ Lớp 2.',
    },
  },

  giao_duc_the_chat: {
    subjectCode: 'giao_duc_the_chat',
    subjectName: 'Giáo dục thể chất',
    aliases: ['giáo dục thể chất', 'giao duc the chat', 'gdtc', 'thể chất', 'gdtc 2'],
    pedagogicalFlowDirection:
      '1. Hoạt động Mở đầu (Tập hợp, Khởi động) → 2. Hoạt động Hình thành kiến thức mới (Học động tác) → 3. Hoạt động Luyện tập, thực hành (Luyện tập, Trò chơi vận động) → 4. Hoạt động Vận dụng, trải nghiệm (Hồi tĩnh, Nhận xét)',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_gdtc2_lessons.json'),
    setupStatus: 'ĐÃ THIẾT LẬP NGUỒN SGK & SGV LỚP 2',
    sgkSource: {
      id: 'HTS_GDTC2_KNTT_SGK_10757',
      bookType: 'SGK',
      subjectCode: 'giao_duc_the_chat',
      subjectName: 'Giáo dục thể chất',
      bookTitle: 'Giáo dục thể chất 2 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-2-10757',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Giáo dục thể chất 2 chính thức (mã 10757) – độc lập hoàn toàn với các môn khác. Cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS để đối chiếu nguyên văn động tác và hình ảnh.',
    },
    sgvSource: {
      id: 'HTS_GDTC2_KNTT_SGV_10846',
      bookType: 'SGV',
      subjectCode: 'giao_duc_the_chat',
      subjectName: 'Giáo dục thể chất',
      bookTitle: 'Giáo dục thể chất 2 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-2-sach-giao-vien-10846',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Giáo dục thể chất 2 chính thức (mã 10846). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ Lớp 2.',
    },
  },

  mi_thuat: {
    subjectCode: 'mi_thuat',
    subjectName: 'Mĩ thuật',
    aliases: ['mĩ thuật', 'mỹ thuật', 'mi thuat', 'my thuat', 'mĩ thuật 2'],
    pedagogicalFlowDirection:
      '1. Hoạt động Mở đầu → 2. Hoạt động Hình thành kiến thức mới (Quan sát, Khám phá) → 3. Hoạt động Luyện tập, thực hành (Thực hành sáng tạo) → 4. Hoạt động Vận dụng, trải nghiệm (Trưng bày – Chia sẻ, Ứng dụng)',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_mithuat2_lessons.json'),
    setupStatus: 'ĐÃ THIẾT LẬP NGUỒN SGK & SGV LỚP 2',
    sgkSource: {
      id: 'HTS_MITHUAT2_KNTT_SGK_10759',
      bookType: 'SGK',
      subjectCode: 'mi_thuat',
      subjectName: 'Mĩ thuật',
      bookTitle: 'Mĩ thuật 2 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-2-10759',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Mĩ thuật 2 chính thức (mã 10759). Cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS để đọc sản phẩm mẫu, chất liệu và nhiệm vụ thực hành.',
    },
    sgvSource: {
      id: 'HTS_MITHUAT2_KNTT_SGV_10847',
      bookType: 'SGV',
      subjectCode: 'mi_thuat',
      subjectName: 'Mĩ thuật',
      bookTitle: 'Mĩ thuật 2 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-2-sach-giao-vien-10847',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Mĩ thuật 2 chính thức (mã 10847). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ Lớp 2.',
    },
  },

  am_nhac: {
    subjectCode: 'am_nhac',
    subjectName: 'Âm nhạc',
    aliases: ['âm nhạc', 'am nhac', 'âm nhạc 2'],
    pedagogicalFlowDirection:
      '1. Hoạt động Mở đầu → 2. Hoạt động Hình thành kiến thức mới (nếu có bài hát/kiến thức mới) → 3. Hoạt động Luyện tập, thực hành → 4. Hoạt động Vận dụng, trải nghiệm',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_amnhac2_lessons.json'),
    setupStatus: 'ĐÃ THIẾT LẬP NGUỒN SGK & SGV LỚP 2',
    sgkSource: {
      id: 'HTS_AMNHAC2_KNTT_SGK_10758',
      bookType: 'SGK',
      subjectCode: 'am_nhac',
      subjectName: 'Âm nhạc',
      bookTitle: 'Âm nhạc 2 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-2-10758',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Âm nhạc 2 chính thức (mã 10758). Cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS để đọc nguyên văn lời ca, tên tác giả, bài đọc nhạc/nhạc cụ.',
    },
    sgvSource: {
      id: 'HTS_AMNHAC2_KNTT_SGV_10877',
      bookType: 'SGV',
      subjectCode: 'am_nhac',
      subjectName: 'Âm nhạc',
      bookTitle: 'Âm nhạc 2 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 2,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-2-sach-giao-vien-10877',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Âm nhạc 2 chính thức (mã 10877). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ Lớp 2.',
    },
  },
};

export interface Grade2SubjectDossier {
  lessonId: string;
  subjectCode: Grade2FiveSubjectCode;
  subjectName: string;
  grade: 2;
  textbook: 'Kết nối tri thức với cuộc sống';
  themeName: string | null;
  lessonTitle: string | null;
  week: number | null;
  periodsCount: number | null;
  sgkPageRange: string | null;
  sgvPageRange: string | null;
  extractedSgkText: string;
  extractedSgvGuidance: string;
  statusReport: {
    hasValidSgkUrl: boolean;
    hasValidSgvUrl: boolean;
    sgkStatus: Grade2SourceAccessState;
    sgvStatus: Grade2SourceAccessState;
    sgkSgvCrossChecked: boolean;
    missingItems: string[];
    checkedAt: string;
  };
}

function normalizeForMatch(input: string): string {
  return String(input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveGrade2FiveSubjectCode(rawSubject?: string | null): Grade2FiveSubjectCode | null {
  const norm = normalizeForMatch(rawSubject || '');
  if (!norm) return null;
  for (const cfg of Object.values(GRADE2_FIVE_SUBJECTS_REGISTRY)) {
    if (cfg.subjectCode === rawSubject) return cfg.subjectCode;
    for (const alias of cfg.aliases) {
      if (norm === normalizeForMatch(alias) || norm.includes(normalizeForMatch(alias))) {
        return cfg.subjectCode;
      }
    }
  }
  return null;
}

export function isGrade2FiveSubjectsContext(
  grade?: number | string | null,
  subject?: string | null,
  textbook?: string | null
): Grade2FiveSubjectCode | null {
  if (Number(grade) !== 2) return null;
  const subjLower = String(subject || '').toLowerCase();
  if (subjLower.includes('tiếng việt') || subjLower.includes('toán')) return null;

  const tb = String(textbook || '').toLowerCase();
  const isKntt = !tb || tb.includes('kết nối') || tb.includes('ket noi');
  if (!isKntt) return null;

  return resolveGrade2FiveSubjectCode(subject);
}

async function probeUrlStatus(
  url: string,
  timeoutMs = 8000
): Promise<{ httpStatus: number | null; spaShellOnly: boolean }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: controller.signal,
    });
    const html = await resp.text();
    const isHtsSpa =
      /Hành\s*trang\s*số|Hành\s*trang\s*số/i.test(html) &&
      html.length < 25000 &&
      !html.includes('Bài 1');
    return {
      httpStatus: resp.status,
      spaShellOnly: isHtsSpa,
    };
  } catch {
    return { httpStatus: null, spaShellOnly: false };
  } finally {
    clearTimeout(timer);
  }
}

function countInternalDocsForGrade2Subject(subjectName: string): { sgkDocs: number; sgvDocs: number } {
  try {
    const docs = curriculumDb.getTextbookDocuments({
      grade: 2,
      subject: subjectName,
      textbookSeries: 'Kết nối tri thức với cuộc sống',
    });
    let sgkDocs = 0;
    let sgvDocs = 0;
    for (const d of docs || []) {
      const titleNorm = normalizeForMatch(String((d as any).title || (d as any).fileName || ''));
      const bookType = String((d as any).bookType || '').toUpperCase();
      if (bookType === 'SGV' || /giao vien|sgv/i.test(titleNorm)) {
        sgvDocs++;
      } else {
        sgkDocs++;
      }
    }
    return { sgkDocs, sgvDocs };
  } catch {
    return { sgkDocs: 0, sgvDocs: 0 };
  }
}

export interface Grade2SourceValidationReport {
  checkedAt: string;
  grade: 2;
  textbook: 'Kết nối tri thức với cuộc sống';
  duplicateDetections: Array<{
    duplicateUrl: string;
    affectedSubjects: string[];
  }>;
  subjects: Array<{
    subjectCode: Grade2FiveSubjectCode;
    subjectName: string;
    sgk: {
      url: string;
      urlSaved: true;
      validationStatus: 'VALID_OFFICIAL_URL';
      httpStatus: number | null;
      spaShellOnly: boolean;
      internalDocsCount: number;
      accessState: Grade2SourceAccessState;
      note: string;
    };
    sgv: {
      url: string;
      urlSaved: true;
      validationStatus: 'VALID_OFFICIAL_URL';
      httpStatus: number | null;
      spaShellOnly: boolean;
      internalDocsCount: number;
      accessState: Grade2SourceAccessState;
      note: string;
    };
    sgkSgvCrossChecked: boolean;
    readyToBuildPromptFromExtractedData: boolean;
    missingRequirements: string[];
    setupStatus: 'ĐÃ THIẾT LẬP NGUỒN SGK & SGV LỚP 2';
  }>;
}

export async function validateGrade2FiveSubjectsSources(
  options?: { probeHttp?: boolean }
): Promise<Grade2SourceValidationReport> {
  const checkedAt = new Date().toISOString();
  const urlOwners = new Map<string, string[]>();

  for (const cfg of Object.values(GRADE2_FIVE_SUBJECTS_REGISTRY)) {
    const items = [
      { label: `${cfg.subjectName} 2 (SGK)`, url: cfg.sgkSource.url },
      { label: `${cfg.subjectName} 2 (SGV)`, url: cfg.sgvSource.url },
    ];
    for (const item of items) {
      const list = urlOwners.get(item.url) || [];
      list.push(item.label);
      urlOwners.set(item.url, list);
    }
  }

  const duplicateDetections: Grade2SourceValidationReport['duplicateDetections'] = [];
  for (const [dupUrl, owners] of urlOwners.entries()) {
    if (owners.length > 1) {
      duplicateDetections.push({ duplicateUrl: dupUrl, affectedSubjects: owners });
    }
  }

  const subjects: Grade2SourceValidationReport['subjects'] = [];

  for (const cfg of Object.values(GRADE2_FIVE_SUBJECTS_REGISTRY)) {
    const internalCounts = countInternalDocsForGrade2Subject(cfg.subjectName);
    const [sgkProbe, sgvProbe] = options?.probeHttp
      ? await Promise.all([probeUrlStatus(cfg.sgkSource.url), probeUrlStatus(cfg.sgvSource.url)])
      : [
          { httpStatus: null, spaShellOnly: true },
          { httpStatus: null, spaShellOnly: true },
        ];

    const sgkState: Grade2SourceAccessState =
      internalCounts.sgkDocs > 0 ? 'internal_repo_extracted' : 'url_saved_spa_only';
    const sgvState: Grade2SourceAccessState =
      internalCounts.sgvDocs > 0 ? 'internal_repo_extracted' : 'url_saved_spa_only';

    const crossChecked = internalCounts.sgkDocs > 0 && internalCounts.sgvDocs > 0;
    const missingRequirements: string[] = [];
    if (internalCounts.sgkDocs === 0) {
      missingRequirements.push(
        `Chưa có bản PDF/ảnh SGK ${cfg.subjectName} lớp 2 trong kho nội bộ EduNLS (link Hành Trang Số chỉ tải SPA phía trình duyệt)`
      );
    }
    if (internalCounts.sgvDocs === 0) {
      missingRequirements.push(
        `Chưa có bản PDF/ảnh SGV ${cfg.subjectName} lớp 2 trong kho nội bộ EduNLS (link Hành Trang Số chỉ tải SPA phía trình duyệt)`
      );
    }

    subjects.push({
      subjectCode: cfg.subjectCode,
      subjectName: cfg.subjectName,
      sgk: {
        url: cfg.sgkSource.url,
        urlSaved: true,
        validationStatus: cfg.sgkSource.validationStatus,
        httpStatus: sgkProbe.httpStatus,
        spaShellOnly: sgkProbe.spaShellOnly,
        internalDocsCount: internalCounts.sgkDocs,
        accessState: sgkState,
        note: cfg.sgkSource.validationNote,
      },
      sgv: {
        url: cfg.sgvSource.url,
        urlSaved: true,
        validationStatus: cfg.sgvSource.validationStatus,
        httpStatus: sgvProbe.httpStatus,
        spaShellOnly: sgvProbe.spaShellOnly,
        internalDocsCount: internalCounts.sgvDocs,
        accessState: sgvState,
        note: cfg.sgvSource.validationNote,
      },
      sgkSgvCrossChecked: crossChecked,
      readyToBuildPromptFromExtractedData: crossChecked,
      missingRequirements,
      setupStatus: cfg.setupStatus,
    });
  }

  return {
    checkedAt,
    grade: 2,
    textbook: 'Kết nối tri thức với cuộc sống',
    duplicateDetections,
    subjects,
  };
}

function readGrade2VerifiedStore(storePath: string): Record<string, Grade2SubjectDossier> {
  try {
    if (!fs.existsSync(storePath)) return {};
    const parsed = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export interface Grade2EightStepLookupResult {
  stepsExecuted: Array<{
    step: number;
    name: string;
    status: 'completed' | 'warning';
    detail: string;
  }>;
  subjectConfig: {
    subjectCode: Grade2FiveSubjectCode;
    subjectName: string;
    pedagogicalFlowDirection: string;
    sgkUrl: string;
    sgvUrl: string;
  };
  dossier: Grade2SubjectDossier;
}

export function lookupGrade2SubjectSourceAndLesson(
  rawSubject: string,
  query: string
): Grade2EightStepLookupResult | null {
  const subjectCode = resolveGrade2FiveSubjectCode(rawSubject);
  if (!subjectCode) return null;
  const cfg = GRADE2_FIVE_SUBJECTS_REGISTRY[subjectCode];
  const cleanQuery = String(query || '').trim();
  const normQuery = normalizeForMatch(cleanQuery);
  const nowIso = new Date().toISOString();

  const steps: Grade2EightStepLookupResult['stepsExecuted'] = [
    {
      step: 1,
      name: 'Xác định môn học & khối lớp',
      status: 'completed',
      detail: `Đã xác định độc lập môn ${cfg.subjectName} – Lớp 2 (Bộ Kết nối tri thức với cuộc sống).`,
    },
    {
      step: 2,
      name: 'Xác định nguồn SGK Lớp 2',
      status: 'completed',
      detail: `Đã xác định URL SGK chính thức: ${cfg.sgkSource.url}`,
    },
    {
      step: 3,
      name: 'Xác định nguồn SGV Lớp 2',
      status: 'completed',
      detail: `Đã xác định URL SGV chính thức: ${cfg.sgvSource.url}`,
    },
  ];

  let extractedSgkText = '';
  let extractedSgvGuidance = '';
  try {
    const internalDocs = curriculumDb.getTextbookDocuments({
      grade: 2,
      subject: cfg.subjectName,
      textbookSeries: 'Kết nối tri thức với cuộc sống',
    });
    for (const doc of internalDocs || []) {
      const docTitleNorm = normalizeForMatch(String((doc as any).title || (doc as any).fileName || ''));
      const isSgv =
        String((doc as any).bookType || '').toUpperCase() === 'SGV' ||
        /giao vien|sgv/i.test(docTitleNorm);
      const pages = curriculumDb.getTextbookPages(doc.id) || [];
      const matchedPages = normQuery
        ? pages.filter((pg: any) =>
            normalizeForMatch(String(pg.extractedText || pg.text || '')).includes(normQuery)
          )
        : pages.slice(0, 6);
      if (matchedPages.length > 0) {
        const chunk = matchedPages
          .slice(0, 10)
          .map(
            (pg: any) =>
              `[Trang ${pg.printedPageNumber || pg.pageNumber || '?'}]\n${String(pg.extractedText || pg.text || '').trim()}`
          )
          .join('\n\n');
        if (isSgv) {
          extractedSgvGuidance += (extractedSgvGuidance ? '\n\n' : '') + chunk;
        } else {
          extractedSgkText += (extractedSgkText ? '\n\n' : '') + chunk;
        }
      }
    }
  } catch {
    // Kho nội bộ Lớp 2 chưa có tài liệu môn này
  }

  const store = readGrade2VerifiedStore(cfg.verifiedStoreFile);
  const existingCached = normQuery
    ? Object.values(store).find((item) =>
        normalizeForMatch(item.lessonTitle || '').includes(normQuery)
      )
    : undefined;

  const hasExtractedSgk = Boolean(extractedSgkText || existingCached?.extractedSgkText);
  const hasExtractedSgv = Boolean(extractedSgvGuidance || existingCached?.extractedSgvGuidance);
  const crossChecked = hasExtractedSgk && hasExtractedSgv;

  steps.push({
    step: 4,
    name: 'Truy xuất thông tin bài học Lớp 2',
    status: hasExtractedSgk || hasExtractedSgv ? 'completed' : 'warning',
    detail:
      hasExtractedSgk || hasExtractedSgv
        ? `Tìm thấy tư liệu Lớp 2 trong kho nội bộ cho "${cleanQuery || cfg.subjectName}".`
        : `Chưa có bản PDF/ảnh trang sách Lớp 2 của môn ${cfg.subjectName} trong kho nội bộ; không tự suy đoán nội dung/trang sách.`,
  });

  const missingItems: string[] = [];
  if (!hasExtractedSgk) {
    missingItems.push(`Nội dung trang SGK ${cfg.subjectName} lớp 2 (cần tải bản PDF/ảnh lên kho nội bộ EduNLS)`);
  }
  if (!hasExtractedSgv) {
    missingItems.push(`Nội dung hướng dẫn SGV ${cfg.subjectName} lớp 2 (cần tải bản PDF/ảnh lên kho nội bộ EduNLS)`);
  }

  const sgkStatus: Grade2SourceAccessState = hasExtractedSgk
    ? crossChecked
      ? 'sgk_sgv_cross_checked'
      : 'internal_repo_extracted'
    : 'url_saved_spa_only';

  const sgvStatus: Grade2SourceAccessState = hasExtractedSgv
    ? crossChecked
      ? 'sgk_sgv_cross_checked'
      : 'internal_repo_extracted'
    : 'url_saved_spa_only';

  const dossier: Grade2SubjectDossier = {
    lessonId:
      existingCached?.lessonId ||
      `${subjectCode.toUpperCase()}_L2_${cleanQuery ? normalizeForMatch(cleanQuery).replace(/\s+/g, '_').slice(0, 28) : 'CHUA_XAC_DINH'}`,
    subjectCode,
    subjectName: cfg.subjectName,
    grade: 2,
    textbook: 'Kết nối tri thức với cuộc sống',
    themeName: existingCached?.themeName ?? null,
    lessonTitle: existingCached?.lessonTitle ?? (cleanQuery || null),
    week: existingCached?.week ?? null,
    periodsCount: existingCached?.periodsCount ?? null,
    sgkPageRange: existingCached?.sgkPageRange ?? null,
    sgvPageRange: existingCached?.sgvPageRange ?? null,
    extractedSgkText: extractedSgkText || existingCached?.extractedSgkText || '',
    extractedSgvGuidance: extractedSgvGuidance || existingCached?.extractedSgvGuidance || '',
    statusReport: {
      hasValidSgkUrl: true,
      hasValidSgvUrl: true,
      sgkStatus,
      sgvStatus,
      sgkSgvCrossChecked: crossChecked,
      missingItems,
      checkedAt: nowIso,
    },
  };

  return {
    stepsExecuted: steps,
    subjectConfig: {
      subjectCode: cfg.subjectCode,
      subjectName: cfg.subjectName,
      pedagogicalFlowDirection: cfg.pedagogicalFlowDirection,
      sgkUrl: cfg.sgkSource.url,
      sgvUrl: cfg.sgvSource.url,
    },
    dossier,
  };
}

export function buildGrade2FiveSubjectContextBlock(
  lookup: Grade2EightStepLookupResult,
  hasTeacherAttachments: boolean
): string {
  const { subjectConfig, dossier } = lookup;
  const lines: string[] = [
    `\n\n=== HỒ SƠ NGUỒN SÁCH CHÍNH THỨC: ${subjectConfig.subjectName.toUpperCase()} – LỚP 2 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===`,
    `- Nguồn SGK Lớp 2 chính thức: ${subjectConfig.sgkUrl}`,
    `- Nguồn SGV Lớp 2 chính thức: ${subjectConfig.sgvUrl}`,
    `- Tiến trình hoạt động chuẩn CV 2345 (đánh số liên tục từ 1, chỉ hiển thị hoạt động thực sự tổ chức): ${subjectConfig.pedagogicalFlowDirection}`,
    `- Bảo đảm không trộn ngữ liệu Lớp 1 sang Lớp 2.`,
  ];

  if (dossier.extractedSgkText) {
    lines.push('\n=== NỘI DUNG SGK LỚP 2 ĐÃ TRÍCH XUẤT ===', dossier.extractedSgkText.slice(0, 4000));
  }
  if (dossier.extractedSgvGuidance) {
    lines.push('\n=== HƯỚNG DẪN SGV LỚP 2 ĐÃ TRÍCH XUẤT ===', dossier.extractedSgvGuidance.slice(0, 3000));
  }
  if (dossier.statusReport.missingItems.length > 0 && !hasTeacherAttachments) {
    lines.push(
      '\n=== LƯU Ý TRUNG THỰC NGUỒN SÁCH LỚP 2 ===',
      ...dossier.statusReport.missingItems.map((m) => `- ${m}`),
      '- Cổng Hành Trang Số tải nội dung phía trình duyệt nên chưa đọc trực tiếp chữ/ảnh gốc từ URL; KHÔNG tự bịa số trang hay lời bài hát/tranh không xác minh.'
    );
  }
  return lines.join('\n');
}

export function listGrade2FiveSubjectsBookLinks(): Grade2SubjectSourceEndpoint[] {
  const list: Grade2SubjectSourceEndpoint[] = [];
  for (const cfg of Object.values(GRADE2_FIVE_SUBJECTS_REGISTRY)) {
    list.push(cfg.sgkSource);
    list.push(cfg.sgvSource);
  }
  return list;
}

// =============================================================================
// KIỂM TRA KHÓA BẢO VỆ SHA-256 CHO 5 MÔN LỚP 1 (ĐẠO ĐỨC, TNXH, ÂM NHẠC, MĨ THUẬT, GDTC)
// =============================================================================

const GRADE1_FIVE_SUBJECTS_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'grade1_five_subjects_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

export function getEdunlsGrade1FiveSubjectsLockStatus(): {
  status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
  mismatchedFiles: string[];
  protectedSubjects: string[];
} {
  const protectedSubjects = [
    'Đạo đức 1',
    'Tự nhiên và Xã hội 1',
    'Âm nhạc 1',
    'Mĩ thuật 1',
    'Giáo dục thể chất 1',
  ];
  try {
    if (!fs.existsSync(GRADE1_FIVE_SUBJECTS_LOCK_MANIFEST_PATH)) {
      return {
        status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
        mismatchedFiles: ['LOCK_MANIFEST_MISSING'],
        protectedSubjects,
      };
    }

    const manifest = JSON.parse(fs.readFileSync(GRADE1_FIVE_SUBJECTS_LOCK_MANIFEST_PATH, 'utf8'));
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
      status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
      mismatchedFiles: ['LOCK_CHECK_ERROR'],
      protectedSubjects,
    };
  }
}

// =============================================================================
// BỘ RÀ SOÁT 5 VÒNG CHẤT LƯỢNG CHO 5 MÔN LỚP 2 (PHẦN V, VI, XII, XIII, XV, XVI)
// =============================================================================

const G2_EMOJI_REGEX =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu;

const G2_BANNED_CHOT_REGEX =
  /^(?:qua hoạt động này,?\s*học sinh phát triển phẩm chất và năng lực|các em đã hoàn thành tốt nhiệm vụ học tập|hoạt động giúp phát triển tư duy sáng tạo|các em đã vận dụng kiến thức (?:một cách )?linh hoạt|giáo viên củng cố nội dung|học sinh nắm được kiến thức|gv chốt kiến thức)[.!?\s]*$/i;

const GRADE1_BOOK_URL_PATTERN =
  /https?:\/\/hanhtrangso\.nxbgd\.vn\/sach-dien-tu\/(?:dao-duc-1-412|dao-duc-1-sach-giao-vien-548|tu-nhien-va-xa-hoi-1-411|tu-nhien-va-xa-hoi-1-sach-giao-vien-435|giao-duc-the-chat-1-sach-giao-vien-546|mi-thuat-1-414|mi-thuat-1-sach-giao-vien-547|am-nhac-1-413|am-nhac-1-sach-giao-vien-429)\b/gi;

function sanitizeGrade2FiveSubjectText(
  raw: string,
  subjectCode: Grade2FiveSubjectCode,
  fixesApplied: string[]
): string {
  let out = String(raw || '');

  const beforeEmoji = out;
  out = out.replace(G2_EMOJI_REGEX, '');
  if (out !== beforeEmoji && !fixesApplied.includes('Loại bỏ biểu tượng/emoji không chuẩn Word')) {
    fixesApplied.push('Loại bỏ biểu tượng/emoji không chuẩn Word');
  }

  const beforeHsLabel = out;
  out = out
    .replace(/(^|\n)\s*[-+•]?\s*HS\s+dự\s+kiến\s*:/gi, '$1- HS:')
    .replace(/\bHS\s+dự\s+kiến\s*:/gi, 'HS:')
    .replace(/(^|\n)\s*[-+•]?\s*Dự\s+kiến\s+trả\s+lời\s+của\s+HS\s*:/gi, '$1- HS:');
  if (out !== beforeHsLabel && !fixesApplied.includes('Chuẩn hóa nhãn "- HS:" (bỏ "HS dự kiến")')) {
    fixesApplied.push('Chuẩn hóa nhãn "- HS:" (bỏ "HS dự kiến")');
  }

  const beforeBias = out;
  out = out
    .replace(/\b(học\s+sinh|hs)\s+(yếu\s*\/?\s*kém|yếu\s*kém|yếu|kém)\b/gi, '$1 còn lúng túng')
    .replace(/\bnhóm\s+(yếu|kém|trung\s+bình|khá|giỏi)\b/gi, 'nhóm');
  if (out !== beforeBias && !fixesApplied.includes('Chuẩn hóa ngôn ngữ đánh giá TT 27 (bỏ nhãn HS yếu/kém)')) {
    fixesApplied.push('Chuẩn hóa ngôn ngữ đánh giá TT 27 (bỏ nhãn HS yếu/kém)');
  }

  const beforePraise = out;
  out = out.replace(
    /(^|\n)\s*[-–•]?\s*(?:GV\s*:\s*)?GV\s+tuyên\s+dương\.?\s*(?=\n|$)/gi,
    '$1- GV: Nhận xét cụ thể biểu hiện đạt yêu cầu của HS và hỗ trợ bạn còn lúng túng.'
  );
  if (out !== beforePraise && !fixesApplied.includes('Thay thế nhận xét chung "GV tuyên dương" bằng nhận xét cụ thể TT 27')) {
    fixesApplied.push('Thay thế nhận xét chung "GV tuyên dương" bằng nhận xét cụ thể TT 27');
  }

  // Bảo vệ tuyệt đối không để URL sách Lớp 1 lọt vào giáo án Lớp 2
  if (GRADE1_BOOK_URL_PATTERN.test(out)) {
    const cfg = GRADE2_FIVE_SUBJECTS_REGISTRY[subjectCode];
    out = out.replace(GRADE1_BOOK_URL_PATTERN, cfg.sgkSource.url);
    if (!fixesApplied.includes('Thay thế URL sách Lớp 1 bị lẫn sang đúng nguồn Lớp 2')) {
      fixesApplied.push('Thay thế URL sách Lớp 1 bị lẫn sang đúng nguồn Lớp 2');
    }
  }

  out = out
    .replace(/([^\n])\s+(-\s*(?:GV\s+chốt|GV|HS)\s*:)/g, '$1\n$2')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return out;
}

type CanonicalG2Stage = 'open' | 'discovery' | 'practice' | 'apply';

const CANONICAL_G2_STAGE_ORDER: CanonicalG2Stage[] = ['open', 'discovery', 'practice', 'apply'];

const CANONICAL_G2_STAGE_NAMES: Record<CanonicalG2Stage, string> = {
  open: 'Hoạt động Mở đầu',
  discovery: 'Hoạt động Hình thành kiến thức mới',
  practice: 'Hoạt động Luyện tập, thực hành',
  apply: 'Hoạt động Vận dụng, trải nghiệm',
};

function stripLeadingG2Number(raw: string): string {
  return String(raw || '')
    .trim()
    .replace(/^(?:hoạt\s+động|phần)\s+\d+(?:\.\d+)?\s*[:.\-–]\s*/i, '')
    .replace(/^\d+(?:\.\d+)?\s*[.):\-–]\s*/, '')
    .trim();
}

function isGenericG2StageTitle(title: string): boolean {
  const t = title.toLowerCase().trim();
  return (
    !t ||
    /^(?:hoạt\s+động\s+)?(?:mở\s+đầu|hình\s+thành\s+kiến\s+thức\s+mới|luyện\s+tập\s*,\s*thực\s+hành|luyện\s+tập\s+âm\s+nhạc|vận\s+dụng\s*,\s*trải\s+nghiệm|khám\s+phá|quan\s+sát\s*[–-]\s*khám\s+phá|học\s+hát\s*[–-]\s*thực\s+hành\s+âm\s+nhạc|trải\s+nghiệm\s*[–-]\s*thực\s+hành\s+âm\s+nhạc)$/.test(
      t
    ) ||
    /^hoạt\s+động\s+(?:luyện\s+tập|vận\s+dụng|thực\s+hành\s+sáng\s+tạo)$/.test(t) ||
    /^phần\s+(?:mở\s+đầu|cơ\s+bản|kết\s+thúc)$/.test(t)
  );
}

function cleanG2SubTaskLabel(title: string, stage: CanonicalG2Stage, subIdx: number): string {
  const raw = String(title || '').trim();
  const isGeneric = isGenericG2StageTitle(raw) || /^vận\s+dụng$/i.test(raw);
  if (!raw || isGeneric) {
    if (stage === 'apply' && subIdx > 0) return 'Ứng dụng vào đời sống';
    return `Nhiệm vụ ${subIdx + 1}`;
  }
  return raw.replace(/^hoạt\s+động\s+/i, '').trim() || `Nhiệm vụ ${subIdx + 1}`;
}

function classifyG2ParentHint(rawTitle: string): CanonicalG2Stage | null {
  const t = stripLeadingG2Number(rawTitle).toLowerCase();
  if (!t) return null;
  if (/^(?:hoạt\s+động\s+)?mở\s+đầu\b|^phần\s+mở\s+đầu\b|^khởi\s+động\b/i.test(t)) return 'open';
  if (/^(?:hoạt\s+động\s+)?hình\s+thành\s+kiến\s+thức\s+mới\b|^(?:hoạt\s+động\s+)?(?:quan\s+sát\s*[–-]\s*)?khám\s+phá\b/i.test(t)) {
    return 'discovery';
  }
  if (/^(?:hoạt\s+động\s+)?(?:luyện\s+tập|thực\s+hành)/i.test(t)) return 'practice';
  if (/^(?:hoạt\s+động\s+)?(?:vận\s+dụng|trưng\s+bày)|^phần\s+kết\s+thúc\b/i.test(t)) return 'apply';
  return null;
}

function classifyG2ActivityStage(
  cleanName: string,
  cleanGoal: string,
  cleanProc: string,
  subjectCode: Grade2FiveSubjectCode,
  parentHint: CanonicalG2Stage | null
): CanonicalG2Stage {
  const titleOnly = stripLeadingG2Number(cleanName).toLowerCase();
  const combined = `${titleOnly} ${cleanGoal.toLowerCase()}`.trim();
  const fullHint = `${combined} ${cleanProc.slice(0, 260).toLowerCase()}`;

  if (/^(?:hoạt\s+động\s+)?mở\s+đầu\b|^phần\s+mở\s+đầu\b/i.test(titleOnly)) return 'open';
  if (/^(?:hoạt\s+động\s+)?hình\s+thành\s+kiến\s+thức\s+mới\b/i.test(titleOnly)) return 'discovery';
  if (/^(?:hoạt\s+động\s+)?luyện\s+tập\s*,\s*thực\s+hành\b/i.test(titleOnly)) return 'practice';
  if (/^(?:hoạt\s+động\s+)?vận\s+dụng\s*,\s*trải\s+nghiệm\b/i.test(titleOnly)) return 'apply';

  if (
    /\b(tập hợp|nhận lớp|ổn định|khởi động|mở đầu)\b/i.test(titleOnly) &&
    !/\b(hồi tĩnh|thả lỏng|cuối tiết)\b/i.test(titleOnly)
  ) {
    return 'open';
  }

  if (
    /\b(vận dụng|liên hệ thực tế|liên hệ đời sống|ứng dụng|trưng bày|chia sẻ sản phẩm|hồi tĩnh|thả lỏng|nhận xét cuối tiết|củng cố cuối tiết|dặn dò|phần kết thúc)\b/i.test(
      titleOnly
    ) ||
    (/\b(nhận xét\s*[–-]\s*củng cố|củng cố)\b/i.test(titleOnly) && !/\b(nhận xét hành vi)\b/i.test(titleOnly))
  ) {
    return 'apply';
  }
  if (subjectCode === 'am_nhac' && /\b(biểu diễn)\b/i.test(titleOnly) && !/\b(ôn|luyện tập|luyện hát)\b/i.test(titleOnly)) {
    if (parentHint === 'apply' || /\b(vận dụng|tổng kết|cuối tiết|trình diễn)\b/i.test(fullHint)) {
      return 'apply';
    }
  }

  if (
    /\b(luyện tập|ôn tập|ôn hát|ôn lại|luyện hát|gõ đệm|vỗ tay theo nhịp|kết hợp vận động|thực hành sáng tạo|hoàn thiện sản phẩm|nhận xét hành vi|xử lí tình huống|xử lý tình huống|trò chơi vận động|luyện động tác)\b/i.test(
      titleOnly
    )
  ) {
    return 'practice';
  }

  if (subjectCode === 'am_nhac') {
    if (/\b(ôn|luyện|tập gõ|gõ đệm|thực hành)\b/i.test(titleOnly)) return 'practice';
    if (/\b(giới thiệu bài hát|nghe mẫu|nghe hát mẫu|học hát|từng câu|khám phá|tìm hiểu|nghe nhạc|làm quen|đọc nhạc)\b/i.test(titleOnly)) {
      return 'discovery';
    }
  }

  if (
    /\b(khám phá|hình thành|quan sát tranh|quan sát hình ảnh|nhận biết tình huống|cách ứng xử|vật thật|học động tác|quan sát\s*[–-]\s*học động tác|khám phá cách thực hiện|tìm hiểu|làm quen)\b/i.test(
      titleOnly
    )
  ) {
    return 'discovery';
  }

  if (/\b(thực hành|trò chơi)\b/i.test(titleOnly)) return 'practice';
  if (parentHint) return parentHint;
  if (/\b(vận dụng|liên hệ cuộc sống|ứng dụng)\b/i.test(combined)) return 'apply';
  if (/\b(khám phá|hình thành|quan sát)\b/i.test(combined)) return 'discovery';
  return 'practice';
}

function buildGrade2FallbackChildFriendlyChot(
  subjectCode: Grade2FiveSubjectCode,
  activityName: string,
  indexInPeriod: number
): string {
  const cleanLabel = activityName
    .replace(/^\d+(?:\.\d+)?\.\s*/, '')
    .replace(/^(hoạt\s+động|phần)\s+/i, '')
    .trim()
    .toLowerCase();

  if (subjectCode === 'dao_duc') {
    if (/mở đầu|khởi động/i.test(cleanLabel)) {
      return 'Hôm nay chúng ta cùng tìm hiểu và thực hành cách ứng xử đúng mực qua từng tình huống quen thuộc nhé!';
    }
    if (/vận dụng/i.test(cleanLabel)) {
      return 'Các con hãy ghi nhớ và thực hiện đều đặn những việc làm phù hợp vừa học trong cuộc sống hằng ngày nhé!';
    }
    return `Qua phần ${cleanLabel}, các con đã nhận ra hành vi phù hợp và biết cách ứng xử đúng trong tình huống.`;
  }
  if (subjectCode === 'tu_nhien_xa_hoi') {
    if (/mở đầu|khởi động/i.test(cleanLabel)) {
      return 'Các con đã chia sẻ rất sôi nổi, bây giờ chúng ta cùng quan sát và khám phá nội dung bài học hôm nay nhé!';
    }
    if (/vận dụng/i.test(cleanLabel)) {
      return 'Các con hãy áp dụng những điều vừa tìm hiểu để giữ gìn an toàn và chăm sóc môi trường xung quanh nhé!';
    }
    return `Qua phần ${cleanLabel}, các con đã quan sát và rút ra được điều cần ghi nhớ gắn với đời sống hằng ngày.`;
  }
  if (subjectCode === 'am_nhac') {
    if (/mở đầu|khởi động/i.test(cleanLabel)) {
      return 'Các con đã khởi động rất nhịp nhàng, bây giờ chúng ta cùng bước vào nội dung âm nhạc hôm nay nhé!';
    }
    if (/hát|câu|lời/i.test(cleanLabel)) {
      return 'Các con chú ý hát rõ lời, đúng cao độ và giữ nhịp đều khi thể hiện bài hát nhé!';
    }
    if (/gõ|nhạc cụ|tiết tấu|vận động/i.test(cleanLabel)) {
      return 'Khi gõ đệm hoặc vận động theo nhạc, các con cần giữ đều nhịp để tiếng gõ hòa cùng bài hát nhé!';
    }
    if (/nghe/i.test(cleanLabel)) {
      return 'Khi nghe nhạc, các con hãy lắng nghe chăm chú để cảm nhận sắc thái và giai điệu của bản nhạc nhé!';
    }
    return `Các con đã thực hành phần ${cleanLabel} rất tích cực, hãy giữ nhịp đều và tự tin thể hiện trước lớp nhé!`;
  }
  if (subjectCode === 'mi_thuat') {
    if (/mở đầu|khởi động/i.test(cleanLabel)) {
      return 'Các con đã nhận diện hình ảnh và màu sắc rất nhanh, bây giờ chúng ta cùng khám phá bài học mới nhé!';
    }
    if (/quan sát|khám phá/i.test(cleanLabel)) {
      return 'Các con đã nhận ra hình, nét, màu sắc và cách thực hiện; bây giờ hãy bắt tay sáng tạo sản phẩm của mình nhé!';
    }
    if (/thực hành|sáng tạo/i.test(cleanLabel)) {
      return 'Các con đã biết kết hợp hình, màu và vật liệu để tạo nên sản phẩm theo ý tưởng riêng của mình.';
    }
    if (/trưng bày|chia sẻ/i.test(cleanLabel)) {
      return 'Mỗi sản phẩm đều mang nét sáng tạo riêng đáng khen, các con hãy trân trọng bài làm của mình và bạn nhé!';
    }
    return 'Các con có thể sử dụng sản phẩm và kĩ năng vừa học để trang trí hoặc ứng dụng thật đẹp trong đời sống nhé!';
  }
  // giao_duc_the_chat
  if (/tập hợp|nhận lớp/i.test(cleanLabel)) {
    return 'Các con giữ đội hình ngay ngắn, bảo đảm khoảng cách an toàn và lắng nghe hiệu lệnh trong suốt buổi tập nhé!';
  }
  if (/khởi động/i.test(cleanLabel)) {
    return 'Khởi động kĩ các khớp giúp cơ thể sẵn sàng vận động và phòng tránh chấn thương khi tập luyện.';
  }
  if (/hồi tĩnh/i.test(cleanLabel)) {
    return 'Hít thở sâu và thả lỏng nhẹ nhàng giúp cơ thể các con hồi phục thoải mái sau khi vận động.';
  }
  if (/trò chơi/i.test(cleanLabel)) {
    return 'Khi tham gia trò chơi vận động, các con cần tuân thủ đúng luật và giữ an toàn cho mình và bạn nhé!';
  }
  if (/nhận xét|củng cố/i.test(cleanLabel)) {
    return 'Các con nhớ luyện tập lại đúng tư thế động tác vừa học và duy trì thói quen rèn luyện thân thể hằng ngày nhé!';
  }
  return indexInPeriod <= 3
    ? 'Khi thực hiện động tác, các con cần giữ đúng tư thế và phối hợp nhịp nhàng theo hiệu lệnh của thầy cô nhé!'
    : 'Các con đã tập luyện rất cố gắng, hãy chú ý giữ đúng tư thế và bảo đảm an toàn khi vận động nhé!';
}

function ensureG2PerTaskChotInProcedure(
  proc: string,
  subjectCode: Grade2FiveSubjectCode,
  activityLabel: string,
  indexInPeriod: number,
  fixesApplied: string[]
): string {
  const chotMatches = proc.match(/(?:^|\n)-\s*GV\s+chốt\s*:/gi) || [];
  if (chotMatches.length === 0) return proc;

  const taskHeaderRegex = /(?:^|\n)(\s*(?:\*\*|###?\s*)?Nhiệm\s+vụ\s+\d+[^\n]*)/gi;
  const headers = [...proc.matchAll(taskHeaderRegex)];
  if (headers.length >= 2 && chotMatches.length < headers.length) {
    const segments: string[] = [];
    for (let i = 0; i < headers.length; i++) {
      const start = headers[i].index ?? 0;
      const end = i + 1 < headers.length ? (headers[i + 1].index ?? proc.length) : proc.length;
      const prefix = i === 0 && start > 0 ? proc.slice(0, start).trim() : '';
      let seg = proc.slice(start, end).trim();
      if (!/(?:^|\n)-\s*GV\s+chốt\s*:/i.test(seg)) {
        const taskTitle = headers[i][1].replace(/[*#]/g, '').trim();
        const fallback = buildGrade2FallbackChildFriendlyChot(subjectCode, taskTitle || activityLabel, indexInPeriod + i);
        seg = `${seg}\n- GV chốt: ${fallback}`;
        if (!fixesApplied.includes('Bổ sung câu "- GV chốt:" sau mỗi nhiệm vụ học tập độc lập')) {
          fixesApplied.push('Bổ sung câu "- GV chốt:" sau mỗi nhiệm vụ học tập độc lập');
        }
      }
      if (prefix) segments.push(prefix);
      segments.push(seg);
    }
    return segments.join('\n\n').trim();
  }

  return proc;
}

function parseG2MinutesSafe(timeStr: string): number {
  const m = String(timeStr || '').match(/(\d{1,2})/);
  return m ? Number(m[1]) : 0;
}

/**
 * PHẦN XVI – RÀ SOÁT 5 VÒNG CHẤT LƯỢNG CHO 5 MÔN LỚP 2 (KNTT):
 * Vòng 1: Kiểm tra nguồn Lớp 2 (đúng môn, lớp 2, KNTT, không lẫn link Lớp 1)
 * Vòng 2: Kiểm tra nội dung & chuẩn hóa ĐÚNG 4 tên hoạt động chính theo thứ tự chuẩn, đánh số liên tục từ 1
 * Vòng 3: Kiểm tra sư phạm (mục tiêu, thời gian, lời dẫn - GV:, - HS:, không HS dự kiến, không HS yếu/kém)
 * Vòng 4: Kiểm tra câu chốt bắt buộc sau từng hoạt động chính & từng nhiệm vụ độc lập
 * Vòng 5: Kiểm tra Word (35 phút/tiết, không emoji, không tự chèn tích hợp khi chưa yêu cầu, 1 mục IV cuối bài)
 */
export function verifyAndFixGrade2FiveSubjectLessonPlan(
  fullPlan: any,
  subjectCode: Grade2FiveSubjectCode,
  lookup: Grade2EightStepLookupResult | null,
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
      summary: 'Không có dữ liệu kế hoạch bài dạy Lớp 2 để rà soát.',
      fixesApplied,
      warnings: ['Thiếu đối tượng fullPlan.'],
    };
  }

  if (!options?.allowIntegrationNotes && fullPlan.digitalIntegrationNotes) {
    fullPlan.digitalIntegrationNotes = '';
    fixesApplied.push('Giữ sạch mục tích hợp khi giáo viên chưa yêu cầu');
  }

  const cleanList = (arr: any): string[] =>
    Array.isArray(arr)
      ? arr.map((x) => sanitizeGrade2FiveSubjectText(String(x || ''), subjectCode, fixesApplied)).filter(Boolean)
      : [];

  fullPlan.specializedCompetence = cleanList(fullPlan.specializedCompetence);
  fullPlan.generalCompetence = cleanList(fullPlan.generalCompetence);
  fullPlan.qualities = cleanList(fullPlan.qualities);
  fullPlan.equipmentTeacher = cleanList(fullPlan.equipmentTeacher);
  fullPlan.equipmentStudents = cleanList(fullPlan.equipmentStudents);

  let totalContentActivities = 0;
  let activitiesWithChot = 0;

  if (Array.isArray(fullPlan.periods)) {
    for (let pIdx = 0; pIdx < fullPlan.periods.length; pIdx++) {
      const p = fullPlan.periods[pIdx];
      p.periodIndex = Number(p.periodIndex) || pIdx + 1;
      p.duration = '35 phút';
      const rawPeriodTitle = sanitizeGrade2FiveSubjectText(
        String(p.periodTitle || `TIẾT ${p.periodIndex}`),
        subjectCode,
        fixesApplied
      );
      p.periodTitle = /^TIẾT\s+\d+/i.test(rawPeriodTitle)
        ? rawPeriodTitle.replace(/^TIẾT\s+\d+/i, `TIẾT ${p.periodIndex}`)
        : `TIẾT ${p.periodIndex}`;

      if (Array.isArray(p.orderedActivities) && p.orderedActivities.length > 0) {
        const buckets: Record<
          CanonicalG2Stage,
          Array<{ origTitle: string; time: string; goal: string; procedure: string }>
        > = {
          open: [],
          discovery: [],
          practice: [],
          apply: [],
        };

        let currentParentHint: CanonicalG2Stage | null = null;
        let hadNonCanonicalOrderOrName = false;

        for (let aIdx = 0; aIdx < p.orderedActivities.length; aIdx++) {
          const act = p.orderedActivities[aIdx];
          if (!act || typeof act !== 'object') continue;

          const cleanName = sanitizeGrade2FiveSubjectText(String(act.name || '').trim(), subjectCode, fixesApplied);
          const cleanTime = sanitizeGrade2FiveSubjectText(String(act.time || '').trim(), subjectCode, fixesApplied);
          const cleanGoal = sanitizeGrade2FiveSubjectText(String(act.goal || '').trim(), subjectCode, fixesApplied);
          const cleanProc = sanitizeGrade2FiveSubjectText(String(act.procedure || '').trim(), subjectCode, fixesApplied);

          const isHeadingOnly = !cleanTime && !cleanGoal && !cleanProc;
          const isMajorInt = /^\d+\.(?!\d)/.test(cleanName);

          if (isHeadingOnly) {
            currentParentHint = classifyG2ParentHint(cleanName);
            continue;
          }

          const majorIntMatch = cleanName.match(/^(\d+)\.(?!\d)/);
          if (majorIntMatch) {
            const hasDecimalSiblings = p.orderedActivities.some((other: any) =>
              new RegExp(`^${majorIntMatch[1]}\\.\\d+\\.`).test(String(other?.name || '').trim())
            );
            if (hasDecimalSiblings) {
              currentParentHint = classifyG2ParentHint(cleanName);
              hadNonCanonicalOrderOrName = true;
              continue;
            }
          }

          const stage = classifyG2ActivityStage(
            cleanName,
            cleanGoal,
            cleanProc,
            subjectCode,
            isMajorInt ? null : currentParentHint
          );

          const origSubTitle = stripLeadingG2Number(cleanName);
          if (isMajorInt && !new RegExp(`^${CANONICAL_G2_STAGE_NAMES[stage]}$`, 'i').test(origSubTitle)) {
            hadNonCanonicalOrderOrName = true;
          }

          buckets[stage].push({
            origTitle: origSubTitle,
            time: cleanTime,
            goal: cleanGoal,
            procedure: cleanProc,
          });
        }

        const activeStages = CANONICAL_G2_STAGE_ORDER.filter((st) => buckets[st].length > 0);
        const rebuilt: any[] = [];
        const previousChotLines = new Set<string>();
        const stageSummaryByKey: Record<CanonicalG2Stage, any> = {
          open: undefined,
          discovery: undefined,
          practice: undefined,
          apply: undefined,
        };

        let runningActCounter = 0;

        activeStages.forEach((stage, stageIdx) => {
          const stageNum = stageIdx + 1;
          const canonicalName = CANONICAL_G2_STAGE_NAMES[stage];
          const items = buckets[stage];

          if (items.length >= 2) {
            rebuilt.push({
              name: `${stageNum}. ${canonicalName}`,
              time: '',
              goal: '',
              procedure: '',
            });
          }

          items.forEach((item, subIdx) => {
            runningActCounter++;
            let finalName: string;
            let finalProc = item.procedure;

            if (items.length >= 2) {
              const subLabel = cleanG2SubTaskLabel(item.origTitle, stage, subIdx);
              finalName = `${stageNum}.${subIdx + 1}. ${subLabel}`;
            } else {
              finalName = `${stageNum}. ${canonicalName}`;
              if (
                item.origTitle &&
                !isGenericG2StageTitle(item.origTitle) &&
                !finalProc.toLowerCase().includes(item.origTitle.toLowerCase())
              ) {
                finalProc = finalProc
                  ? `Nhiệm vụ 1: ${item.origTitle}\n${finalProc}`
                  : `Nhiệm vụ 1: ${item.origTitle}`;
              }
            }

            totalContentActivities++;
            const chotMatch = finalProc.match(/(?:^|\n)-\s*GV\s+chốt\s*:\s*([^\n]+)/i);
            if (chotMatch) {
              activitiesWithChot++;
              let chotSentence = chotMatch[1].trim();
              if (
                G2_BANNED_CHOT_REGEX.test(chotSentence) ||
                /phát\s+triển\s+phẩm\s+chất\s+và\s+năng\s+lực/i.test(chotSentence)
              ) {
                const replacementChot = buildGrade2FallbackChildFriendlyChot(
                  subjectCode,
                  item.origTitle || finalName,
                  runningActCounter
                );
                finalProc = finalProc.replace(chotMatch[0], `\n- GV chốt: ${replacementChot}`);
                chotSentence = replacementChot;
                fixesApplied.push(`Thay thế câu chốt rập khuôn tại "${finalName}" bằng lời chốt gần gũi lớp 2`);
              }
              const normChot = chotSentence.toLowerCase();
              if (previousChotLines.has(normChot)) {
                warnings.push(`Câu chốt tại "${finalName}" trùng nguyên văn với hoạt động trước.`);
              } else {
                previousChotLines.add(normChot);
              }
            } else {
              const appendedChot = buildGrade2FallbackChildFriendlyChot(
                subjectCode,
                item.origTitle || finalName,
                runningActCounter
              );
              finalProc = finalProc ? `${finalProc}\n- GV chốt: ${appendedChot}` : `- GV chốt: ${appendedChot}`;
              activitiesWithChot++;
              fixesApplied.push(`Bổ sung dòng "- GV chốt:" sau "${finalName}"`);
            }

            finalProc = ensureG2PerTaskChotInProcedure(
              finalProc,
              subjectCode,
              item.origTitle || finalName,
              runningActCounter,
              fixesApplied
            );

            const normalizedObj = {
              name: finalName,
              time: item.time || '5 phút',
              goal: item.goal,
              procedure: finalProc,
            };
            rebuilt.push(normalizedObj);

            if (!stageSummaryByKey[stage]) {
              stageSummaryByKey[stage] = { ...normalizedObj, name: `${stageNum}. ${canonicalName}` };
            } else {
              const prevStageObj = stageSummaryByKey[stage];
              prevStageObj.time = `${parseG2MinutesSafe(prevStageObj.time) + parseG2MinutesSafe(normalizedObj.time)} phút`;
              prevStageObj.goal = [prevStageObj.goal, normalizedObj.goal].filter(Boolean).join(' ');
              prevStageObj.procedure = [
                prevStageObj.procedure,
                `${finalName}\n${normalizedObj.procedure}`,
              ]
                .filter(Boolean)
                .join('\n\n');
            }
          });
        });

        if (hadNonCanonicalOrderOrName) {
          fixesApplied.push('Chuẩn hóa tên 4 hoạt động dạy học chuẩn và đánh số liên tục từ 1 cho Lớp 2');
        }

        const timedActs = rebuilt.filter((a) => Boolean(a.time));
        let totalMins = timedActs.reduce((sum, a) => sum + parseG2MinutesSafe(a.time), 0);
        if (timedActs.length > 0 && totalMins > 0 && totalMins !== 35) {
          let safetyIter = 0;
          while (totalMins !== 35 && safetyIter < 60) {
            safetyIter++;
            const diff = 35 - totalMins;
            if (diff > 0) {
              let minTarget = timedActs[0];
              for (const a of timedActs) {
                if (parseG2MinutesSafe(a.time) > parseG2MinutesSafe(minTarget.time)) {
                  minTarget = a;
                }
              }
              const nextVal = parseG2MinutesSafe(minTarget.time) + diff;
              minTarget.time = `${nextVal} phút`;
              totalMins += diff;
            } else {
              const sortedDesc = [...timedActs].sort(
                (a, b) => parseG2MinutesSafe(b.time) - parseG2MinutesSafe(a.time)
              );
              const candidate = sortedDesc.find((a) => parseG2MinutesSafe(a.time) > 2);
              if (!candidate) break;
              const cur = parseG2MinutesSafe(candidate.time);
              const take = Math.min(cur - 2, -diff);
              candidate.time = `${cur - take} phút`;
              totalMins -= take;
            }
          }
          fixesApplied.push(`Cân chỉnh thời lượng Tiết ${p.periodIndex} về đúng 35 phút`);
        }

        p.orderedActivities = rebuilt;
        p.activities = {
          warmup: stageSummaryByKey.open || rebuilt[0],
          exploration: stageSummaryByKey.discovery || undefined,
          practice: stageSummaryByKey.practice || rebuilt[Math.min(1, rebuilt.length - 1)],
          application: stageSummaryByKey.apply || rebuilt[rebuilt.length - 1],
        };
      }

      if (p.activities && typeof p.activities === 'object') {
        for (const k of ['warmup', 'exploration', 'practice', 'application'] as const) {
          const a = p.activities[k];
          if (a && typeof a === 'object') {
            a.name = sanitizeGrade2FiveSubjectText(String(a.name || ''), subjectCode, fixesApplied);
            a.goal = sanitizeGrade2FiveSubjectText(String(a.goal || ''), subjectCode, fixesApplied);
            a.procedure = sanitizeGrade2FiveSubjectText(String(a.procedure || ''), subjectCode, fixesApplied);
          }
        }
      }
    }
  }

  if (Array.isArray(fullPlan.periods) && fullPlan.periods[0]?.activities) {
    const p0Acts = fullPlan.periods[0].activities;
    fullPlan.warmup = p0Acts.warmup || fullPlan.warmup;
    fullPlan.exploration = p0Acts.exploration || null;
    fullPlan.practice = p0Acts.practice || fullPlan.practice;
    fullPlan.application = p0Acts.application || fullPlan.application;
  } else {
    for (const k of ['warmup', 'exploration', 'practice', 'application'] as const) {
      const a = fullPlan[k];
      if (a && typeof a === 'object') {
        a.name = sanitizeGrade2FiveSubjectText(String(a.name || ''), subjectCode, fixesApplied);
        a.goal = sanitizeGrade2FiveSubjectText(String(a.goal || ''), subjectCode, fixesApplied);
        a.procedure = sanitizeGrade2FiveSubjectText(String(a.procedure || ''), subjectCode, fixesApplied);
      }
    }
  }

  const cfg = GRADE2_FIVE_SUBJECTS_REGISTRY[subjectCode];
  const periodCount = Array.isArray(fullPlan.periods) ? fullPlan.periods.length : 0;
  const sgkNote =
    lookup?.dossier?.statusReport?.sgkStatus === 'internal_repo_extracted' ||
    lookup?.dossier?.statusReport?.sgkStatus === 'sgk_sgv_cross_checked'
      ? `Đã đối chiếu SGK ${cfg.subjectName} 2`
      : `Gắn nguồn SGK chính thức ${cfg.subjectName} 2 (cần file nội bộ hoặc ảnh trang sách nếu muốn đối chiếu nguyên văn)`;

  return {
    passed: periodCount > 0 && activitiesWithChot === totalContentActivities,
    summary: `${sgkNote} • Rà soát 5 vòng Lớp 2: ${activitiesWithChot}/${totalContentActivities} hoạt động có câu chốt riêng • ${periodCount} tiết × 35 phút.`,
    fixesApplied,
    warnings,
  };
}

