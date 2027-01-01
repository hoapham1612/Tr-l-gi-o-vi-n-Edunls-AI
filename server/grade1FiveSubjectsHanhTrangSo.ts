/**
 * EDUNLS AI – NGUỒN DỮ LIỆU & CƠ CHẾ TRA CỨU ĐỘC LẬP CHO 5 MÔN HỌC LỚP 1
 * (Đạo đức, Tự nhiên và Xã hội, Giáo dục thể chất, Mĩ thuật, Âm nhạc)
 * BỘ SÁCH: KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (CHƯƠNG TRÌNH GDPT 2018 – CV 2345 – TT 27)
 *
 * PHẠM VI TUÂN THỦ TUYỆT ĐỐI:
 * - Giai đoạn hiện tại: Đã thiết lập nguồn SGK/SGV, kiểm tra hợp lệ nguồn, phát hiện link trùng,
 *   cấu trúc dữ liệu riêng, cơ chế tra cứu 8 bước VÀ áp dụng Prompt chuyên môn ĐÃ PHÊ DUYỆT cho 5 môn Lớp 1.
 * - TUYỆT ĐỐI KHÔNG chỉnh sửa, ghi đè hay tái cấu trúc Tiếng Việt lớp 1 (Tập 1 & Tập 2) và Toán lớp 1 (Tập 1 & Tập 2).
 * - TUYỆT ĐỐI KHÔNG tự tạo bài học, số tiết, nội dung sách hoặc đường dẫn SGK còn thiếu.
 * - TUYỆT ĐỐI KHÔNG gán link SGK Tự nhiên và Xã hội (411) làm SGK Giáo dục thể chất.
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { curriculumDb } from './curriculumDb';

export type Grade1FiveSubjectCode =
  | 'dao_duc'
  | 'tu_nhien_xa_hoi'
  | 'giao_duc_the_chat'
  | 'mi_thuat'
  | 'am_nhac';

export type Grade1SourceAccessState =
  | 'url_saved_spa_only'       // Đã có đường dẫn hợp lệ, cổng Hành Trang Số tải nội dung phía trình duyệt nên server chưa đọc được chữ/ảnh gốc
  | 'internal_repo_extracted'  // Đã có tài liệu tải lên kho nội bộ EduNLS và đọc được nội dung
  | 'sgk_sgv_cross_checked'    // Đã đối chiếu được cả nội dung SGK và SGV thực tế
  | 'pending_verification'     // Chờ xác minh (VD: SGK GDTC bị trùng link SGK TNXH 411)
  | 'insufficient_data';       // Chưa đủ dữ liệu

export interface Grade1SubjectSourceEndpoint {
  id: string;
  bookType: 'SGK' | 'SGV';
  subjectCode: Grade1FiveSubjectCode;
  subjectName: string;
  bookTitle: string;
  grade: 1;
  textbook: 'Kết nối tri thức với cuộc sống';
  publisher: string;
  url: string | null;
  urlSaved: boolean;
  validationStatus: 'VALID_OFFICIAL_URL' | 'CHỜ XÁC MINH';
  accessState: Grade1SourceAccessState;
  rejectedDuplicateUrl?: string;
  validationNote: string;
}

export interface Grade1SubjectRegistryConfig {
  subjectCode: Grade1FiveSubjectCode;
  subjectName: string;
  aliases: string[];
  pedagogicalFlowDirection: string;
  sgkSource: Grade1SubjectSourceEndpoint;
  sgvSource: Grade1SubjectSourceEndpoint;
  verifiedStoreFile: string;
  promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1';
}

// =============================================================================
// NGUỒN CHÍNH THỨC THEO ĐÚNG PHẦN IV & V CỦA LỆNH THIẾT LẬP
// =============================================================================

export const GRADE1_FIVE_SUBJECTS_REGISTRY: Record<
  Grade1FiveSubjectCode,
  Grade1SubjectRegistryConfig
> = {
  dao_duc: {
    subjectCode: 'dao_duc',
    subjectName: 'Đạo đức',
    aliases: ['đạo đức', 'dao duc', 'đạo đức 1'],
    pedagogicalFlowDirection:
      'Khởi động → Quan sát tranh → Khám phá tình huống → Nhận xét hành vi → Luyện tập xử lí tình huống → Thực hành → Vận dụng',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_daoduc1_lessons.json'),
    promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1',
    sgkSource: {
      id: 'HTS_DAODUC1_KNTT_SGK_412',
      bookType: 'SGK',
      subjectCode: 'dao_duc',
      subjectName: 'Đạo đức',
      bookTitle: 'Đạo đức 1 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-1-412',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Đạo đức 1 chính thức (mã 412). Trang Hành Trang Số hiển thị phía trình duyệt nên cần bản tải lên kho nội bộ EduNLS để đọc nguyên văn trang sách.',
    },
    sgvSource: {
      id: 'HTS_DAODUC1_KNTT_SGV_548',
      bookType: 'SGV',
      subjectCode: 'dao_duc',
      subjectName: 'Đạo đức',
      bookTitle: 'Đạo đức 1 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-1-sach-giao-vien-548',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Đạo đức 1 chính thức (mã 548). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ.',
    },
  },

  tu_nhien_xa_hoi: {
    subjectCode: 'tu_nhien_xa_hoi',
    subjectName: 'Tự nhiên và Xã hội',
    aliases: ['tự nhiên và xã hội', 'tu nhien va xa hoi', 'tnxh', 'tự nhiên xã hội'],
    pedagogicalFlowDirection:
      'Khởi động → Quan sát → Khám phá → Thảo luận → Thực hành → Vận dụng',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_tnxh1_lessons.json'),
    promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1',
    sgkSource: {
      id: 'HTS_TNXH1_KNTT_SGK_411',
      bookType: 'SGK',
      subjectCode: 'tu_nhien_xa_hoi',
      subjectName: 'Tự nhiên và Xã hội',
      bookTitle: 'Tự nhiên và Xã hội 1 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tu-nhien-va-xa-hoi-1-411',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Tự nhiên và Xã hội 1 chính thức (mã 411). Cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS để trích xuất tranh, câu hỏi và số tiết.',
    },
    sgvSource: {
      id: 'HTS_TNXH1_KNTT_SGV_435',
      bookType: 'SGV',
      subjectCode: 'tu_nhien_xa_hoi',
      subjectName: 'Tự nhiên và Xã hội',
      bookTitle: 'Tự nhiên và Xã hội 1 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tu-nhien-va-xa-hoi-1-sach-giao-vien-435',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Tự nhiên và Xã hội 1 chính thức (mã 435). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ.',
    },
  },

  giao_duc_the_chat: {
    subjectCode: 'giao_duc_the_chat',
    subjectName: 'Giáo dục thể chất',
    aliases: ['giáo dục thể chất', 'giao duc the chat', 'gdtc', 'thể chất'],
    pedagogicalFlowDirection:
      'Mở đầu → Khởi động → Hình thành động tác → Luyện tập → Trò chơi vận động → Hồi tĩnh → Nhận xét',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_gdtc1_lessons.json'),
    promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1',
    sgkSource: {
      id: 'HTS_GDTC1_KNTT_SGK_PENDING',
      bookType: 'SGK',
      subjectCode: 'giao_duc_the_chat',
      subjectName: 'Giáo dục thể chất',
      bookTitle: 'Giáo dục thể chất 1 (Sách giáo khoa – CHỜ XÁC MINH)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: null, // TUYỆT ĐỐI KHÔNG gán 411 làm SGK GDTC và KHÔNG tự tạo URL
      urlSaved: false,
      validationStatus: 'CHỜ XÁC MINH',
      accessState: 'pending_verification',
      rejectedDuplicateUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tu-nhien-va-xa-hoi-1-411',
      validationNote:
        'CHỜ XÁC MINH: Đường dẫn được cung cấp (tu-nhien-va-xa-hoi-1-411) trùng với SGK Tự nhiên và Xã hội lớp 1. Hệ thống từ chối gán thay thế và không tự tạo đường dẫn; cần giáo viên cung cấp đúng link SGK Giáo dục thể chất 1 hoặc tải bản PDF/ảnh sách lên kho nội bộ.',
    },
    sgvSource: {
      id: 'HTS_GDTC1_KNTT_SGV_546',
      bookType: 'SGV',
      subjectCode: 'giao_duc_the_chat',
      subjectName: 'Giáo dục thể chất',
      bookTitle: 'Giáo dục thể chất 1 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-1-sach-giao-vien-546',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Giáo dục thể chất 1 chính thức (mã 546). Chưa thể đối chiếu chéo với SGK cho đến khi xác minh được nguồn SGK Giáo dục thể chất 1.',
    },
  },

  mi_thuat: {
    subjectCode: 'mi_thuat',
    subjectName: 'Mĩ thuật',
    aliases: ['mĩ thuật', 'mỹ thuật', 'mi thuat', 'my thuat'],
    pedagogicalFlowDirection:
      'Khởi động → Quan sát, nhận biết → Khám phá → Thực hành sáng tạo → Trưng bày → Chia sẻ, nhận xét → Vận dụng',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_mithuat1_lessons.json'),
    promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1',
    sgkSource: {
      id: 'HTS_MITHUAT1_KNTT_SGK_414',
      bookType: 'SGK',
      subjectCode: 'mi_thuat',
      subjectName: 'Mĩ thuật',
      bookTitle: 'Mĩ thuật 1 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-1-414',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Mĩ thuật 1 chính thức (mã 414). Cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS để đọc sản phẩm mẫu, chất liệu và nhiệm vụ thực hành.',
    },
    sgvSource: {
      id: 'HTS_MITHUAT1_KNTT_SGV_547',
      bookType: 'SGV',
      subjectCode: 'mi_thuat',
      subjectName: 'Mĩ thuật',
      bookTitle: 'Mĩ thuật 1 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-1-sach-giao-vien-547',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Mĩ thuật 1 chính thức (mã 547). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ.',
    },
  },

  am_nhac: {
    subjectCode: 'am_nhac',
    subjectName: 'Âm nhạc',
    aliases: ['âm nhạc', 'am nhac', 'âm nhạc 1'],
    pedagogicalFlowDirection:
      'Khởi động âm nhạc → Khám phá → Nghe mẫu → Luyện tập từng phần → Thực hành → Biểu diễn hoặc trải nghiệm → Củng cố',
    verifiedStoreFile: path.join(process.cwd(), 'data', 'verified_amnhac1_lessons.json'),
    promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1',
    sgkSource: {
      id: 'HTS_AMNHAC1_KNTT_SGK_413',
      bookType: 'SGK',
      subjectCode: 'am_nhac',
      subjectName: 'Âm nhạc',
      bookTitle: 'Âm nhạc 1 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-1-413',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGK Âm nhạc 1 chính thức (mã 413). Cần bản PDF/ảnh trang sách trong kho nội bộ EduNLS để đọc nguyên văn lời ca, tên tác giả và nội dung nghe nhạc/nhạc cụ.',
    },
    sgvSource: {
      id: 'HTS_AMNHAC1_KNTT_SGV_429',
      bookType: 'SGV',
      subjectCode: 'am_nhac',
      subjectName: 'Âm nhạc',
      bookTitle: 'Âm nhạc 1 – Sách giáo viên (Kết nối tri thức với cuộc sống)',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      publisher: 'Nhà xuất bản Giáo dục Việt Nam (Hành Trang Số)',
      url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-1-sach-giao-vien-429',
      urlSaved: true,
      validationStatus: 'VALID_OFFICIAL_URL',
      accessState: 'url_saved_spa_only',
      validationNote:
        'Đã lưu URL SGV Âm nhạc 1 chính thức (mã 429). Chỉ đánh dấu đã đọc/đối chiếu khi có dữ liệu trích xuất thực tế trong kho nội bộ.',
    },
  },
};

// =============================================================================
// CẤU TRÚC DỮ LIỆU ĐỘC LẬP CHO TỪNG MÔN (KHÔNG DÙNG CHUNG VỚI TOÁN / TIẾNG VIỆT)
// =============================================================================

export interface Grade1SubjectBaseDossier {
  lessonId: string;
  subjectCode: Grade1FiveSubjectCode;
  subjectName: string;
  grade: 1;
  textbook: 'Kết nối tri thức với cuộc sống';
  themeName: string | null;
  lessonTitle: string | null;
  week: number | null;
  periodsCount: number | null;
  sgkPageRange: string | null;
  sgvPageRange: string | null;
  learningObjectives: string[];
  perPeriodBreakdown: Array<{
    periodIndex: number;
    focusTitle: string;
    activities: string[];
  }>;
  practiceTasks: string[];
  applicationTasks: string[];
  extractedSgkText: string;
  extractedSgvGuidance: string;
  statusReport: {
    hasValidSgkUrl: boolean;
    hasValidSgvUrl: boolean;
    sgkStatus: Grade1SourceAccessState;
    sgvStatus: Grade1SourceAccessState;
    sgkSgvCrossChecked: boolean;
    readinessForPromptBuild: 'CHỜ_XÁC_MINH_SGK' | 'ĐÃ_CÓ_URL_CHỜ_TƯ_LIỆU_NỘI_BỘ' | 'ĐỦ_DỮ_LIỆU_SẴN_SÀNG';
    missingItems: string[];
    checkedAt: string;
  };
}

export interface DaoDuc1LessonDossier extends Grade1SubjectBaseDossier {
  subjectCode: 'dao_duc';
  picturesAndSituations: string[];
  sgkQuestions: string[];
  appropriateBehaviors: string[];
  inappropriateBehaviors: string[];
  rolePlayScenarios: string[];
}

export interface Tnxh1LessonDossier extends Grade1SubjectBaseDossier {
  subjectCode: 'tu_nhien_xa_hoi';
  observationPictures: string[];
  charactersAndActions: string[];
  observationQuestions: string[];
  realObjectsSuggested: string[];
}

export interface Gdtc1LessonDossier extends Grade1SubjectBaseDossier {
  subjectCode: 'giao_duc_the_chat';
  sgkVerificationAlert: string;
  courtAndEquipment: string[];
  safetyRequirements: string[];
  startingPosture: string[];
  movementTechniques: string[];
  movementGames: string[];
}

export interface MiThuat1LessonDossier extends Grade1SubjectBaseDossier {
  subjectCode: 'mi_thuat';
  sampleProductsAndImages: string[];
  visualElements: string[]; // hình, màu sắc, đường nét
  materialsRequired: string[];
  creativeSteps: string[];
  exhibitionAndSharingCriteria: string[];
}

export interface AmNhac1LessonDossier extends Grade1SubjectBaseDossier {
  subjectCode: 'am_nhac';
  musicalActivitiesPresent: Array<
    'hoc_hat' | 'nghe_nhac' | 'doc_nhac' | 'nhac_cu' | 'thuong_thuc_am_nhac' | 'van_dung_sang_tao'
  >;
  songTitle: string | null;
  authorName: string | null;
  movementAndClappingTasks: string[];
  performanceTasks: string[];
}

export type AnyGrade1FiveSubjectDossier =
  | DaoDuc1LessonDossier
  | Tnxh1LessonDossier
  | Gdtc1LessonDossier
  | MiThuat1LessonDossier
  | AmNhac1LessonDossier;

// =============================================================================
// BỘ NHẬN DIỆN & KIỂM TRA HỢP LỆ NGUỒN SÁCH
// =============================================================================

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

export function resolveGrade1FiveSubjectCode(rawSubject?: string | null): Grade1FiveSubjectCode | null {
  const norm = normalizeForMatch(rawSubject || '');
  if (!norm) return null;
  for (const cfg of Object.values(GRADE1_FIVE_SUBJECTS_REGISTRY)) {
    if (cfg.subjectCode === rawSubject) return cfg.subjectCode;
    for (const alias of cfg.aliases) {
      if (norm === normalizeForMatch(alias) || norm.includes(normalizeForMatch(alias))) {
        return cfg.subjectCode;
      }
    }
  }
  return null;
}

export interface Grade1SourceValidationReport {
  checkedAt: string;
  duplicateDetections: Array<{
    duplicateUrl: string;
    affectedSubjects: string[];
    actionTaken: string;
  }>;
  subjects: Array<{
    subjectCode: Grade1FiveSubjectCode;
    subjectName: string;
    sgk: {
      url: string | null;
      urlSaved: boolean;
      validationStatus: 'VALID_OFFICIAL_URL' | 'CHỜ XÁC MINH';
      httpStatus: number | null;
      spaShellOnly: boolean;
      internalDocsCount: number;
      accessState: Grade1SourceAccessState;
      note: string;
    };
    sgv: {
      url: string | null;
      urlSaved: boolean;
      validationStatus: 'VALID_OFFICIAL_URL' | 'CHỜ XÁC MINH';
      httpStatus: number | null;
      spaShellOnly: boolean;
      internalDocsCount: number;
      accessState: Grade1SourceAccessState;
      note: string;
    };
    sgkSgvCrossChecked: boolean;
    readyToBuildPromptFromExtractedData: boolean;
    canStartDesigningPromptStructureFromFramework: boolean;
    missingRequirements: string[];
    promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1';
  }>;
}

async function probeUrlStatus(url: string | null, timeoutMs = 8000): Promise<{ httpStatus: number | null; spaShellOnly: boolean }> {
  if (!url) return { httpStatus: null, spaShellOnly: false };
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

function countInternalDocsForSubject(subjectName: string): { sgkDocs: number; sgvDocs: number } {
  try {
    const docs = curriculumDb.getTextbookDocuments({
      grade: 1,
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

/**
 * Kiểm tra hợp lệ toàn bộ nguồn SGK & SGV của 5 môn mới (phát hiện link trùng GDTC 411, kiểm tra kho nội bộ & HTTP thực tế).
 */
export async function validateGrade1FiveSubjectsSources(
  options?: { probeHttp?: boolean }
): Promise<Grade1SourceValidationReport> {
  const checkedAt = new Date().toISOString();
  const urlOwners = new Map<string, string[]>();

  for (const cfg of Object.values(GRADE1_FIVE_SUBJECTS_REGISTRY)) {
    const candidateUrls = [
      { label: `${cfg.subjectName} (SGK)`, url: cfg.sgkSource.url || cfg.sgkSource.rejectedDuplicateUrl },
      { label: `${cfg.subjectName} (SGV)`, url: cfg.sgvSource.url },
    ];
    for (const item of candidateUrls) {
      if (!item.url) continue;
      const list = urlOwners.get(item.url) || [];
      list.push(item.label);
      urlOwners.set(item.url, list);
    }
  }

  const duplicateDetections: Grade1SourceValidationReport['duplicateDetections'] = [];
  for (const [dupUrl, owners] of urlOwners.entries()) {
    if (owners.length > 1) {
      duplicateDetections.push({
        duplicateUrl: dupUrl,
        affectedSubjects: owners,
        actionTaken:
          'Đã phát hiện đường dẫn SGK Giáo dục thể chất (tu-nhien-va-xa-hoi-1-411) trùng với SGK Tự nhiên và Xã hội lớp 1; hệ thống CHẶN gán thay thế và đặt trạng thái SGK Giáo dục thể chất = CHỜ XÁC MINH.',
      });
    }
  }

  const subjectResults: Grade1SourceValidationReport['subjects'] = [];

  for (const cfg of Object.values(GRADE1_FIVE_SUBJECTS_REGISTRY)) {
    const internalCounts = countInternalDocsForSubject(cfg.subjectName);
    const [sgkProbe, sgvProbe] = options?.probeHttp
      ? await Promise.all([probeUrlStatus(cfg.sgkSource.url), probeUrlStatus(cfg.sgvSource.url)])
      : [
          { httpStatus: null, spaShellOnly: Boolean(cfg.sgkSource.url) },
          { httpStatus: null, spaShellOnly: Boolean(cfg.sgvSource.url) },
        ];

    const sgkState: Grade1SourceAccessState = !cfg.sgkSource.url
      ? 'pending_verification'
      : internalCounts.sgkDocs > 0
      ? 'internal_repo_extracted'
      : 'url_saved_spa_only';

    const sgvState: Grade1SourceAccessState = !cfg.sgvSource.url
      ? 'pending_verification'
      : internalCounts.sgvDocs > 0
      ? 'internal_repo_extracted'
      : 'url_saved_spa_only';

    const crossChecked = internalCounts.sgkDocs > 0 && internalCounts.sgvDocs > 0 && Boolean(cfg.sgkSource.url);
    const missingRequirements: string[] = [];

    if (!cfg.sgkSource.url) {
      missingRequirements.push(
        `Thiếu đường dẫn SGK ${cfg.subjectName} lớp 1 hợp lệ (link được cung cấp trùng với SGK Tự nhiên và Xã hội 411) hoặc bản PDF/ảnh SGK trong kho nội bộ`
      );
    } else if (internalCounts.sgkDocs === 0) {
      missingRequirements.push(
        `Chưa có bản PDF/ảnh SGK ${cfg.subjectName} lớp 1 trong kho nội bộ EduNLS (link Hành Trang Số chỉ tải SPA phía trình duyệt)`
      );
    }

    if (internalCounts.sgvDocs === 0) {
      missingRequirements.push(
        `Chưa có bản PDF/ảnh SGV ${cfg.subjectName} lớp 1 trong kho nội bộ EduNLS (link Hành Trang Số chỉ tải SPA phía trình duyệt)`
      );
    }

    subjectResults.push({
      subjectCode: cfg.subjectCode,
      subjectName: cfg.subjectName,
      sgk: {
        url: cfg.sgkSource.url,
        urlSaved: cfg.sgkSource.urlSaved,
        validationStatus: cfg.sgkSource.validationStatus,
        httpStatus: sgkProbe.httpStatus,
        spaShellOnly: sgkProbe.spaShellOnly,
        internalDocsCount: internalCounts.sgkDocs,
        accessState: sgkState,
        note: cfg.sgkSource.validationNote,
      },
      sgv: {
        url: cfg.sgvSource.url,
        urlSaved: cfg.sgvSource.urlSaved,
        validationStatus: cfg.sgvSource.validationStatus,
        httpStatus: sgvProbe.httpStatus,
        spaShellOnly: sgvProbe.spaShellOnly,
        internalDocsCount: internalCounts.sgvDocs,
        accessState: sgvState,
        note: cfg.sgvSource.validationNote,
      },
      sgkSgvCrossChecked: crossChecked,
      readyToBuildPromptFromExtractedData: crossChecked,
      canStartDesigningPromptStructureFromFramework: Boolean(cfg.sgkSource.url && cfg.sgvSource.url),
      missingRequirements,
      promptApprovalStatus: cfg.promptApprovalStatus,
    });
  }

  return {
    checkedAt,
    duplicateDetections,
    subjects: subjectResults,
  };
}

// =============================================================================
// CƠ CHẾ TRA CỨU 8 BƯỚC CHO NĂM MÔN (PHẦN VI)
// =============================================================================

function readSubjectVerifiedStore(storePath: string): Record<string, AnyGrade1FiveSubjectDossier> {
  try {
    if (!fs.existsSync(storePath)) return {};
    const parsed = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveGrade1SubjectDossier(
  subjectCode: Grade1FiveSubjectCode,
  dossier: AnyGrade1FiveSubjectDossier
): void {
  const cfg = GRADE1_FIVE_SUBJECTS_REGISTRY[subjectCode];
  try {
    const dir = path.dirname(cfg.verifiedStoreFile);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const store = readSubjectVerifiedStore(cfg.verifiedStoreFile);
    store[dossier.lessonId] = dossier;
    fs.writeFileSync(cfg.verifiedStoreFile, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.warn(`[GRADE1-5SUBJ] Không thể lưu hồ sơ cho ${cfg.subjectName}:`, err);
  }
}

export interface EightStepLookupResult {
  stepsExecuted: Array<{
    step: number;
    name: string;
    status: 'completed' | 'warning' | 'pending';
    detail: string;
  }>;
  subjectConfig: {
    subjectCode: Grade1FiveSubjectCode;
    subjectName: string;
    pedagogicalFlowDirection: string;
    sgkUrl: string | null;
    sgvUrl: string | null;
    promptApprovalStatus: 'ĐÃ PHÊ DUYỆT – ÁP DỤNG CHO 5 MÔN LỚP 1';
  };
  dossier: AnyGrade1FiveSubjectDossier;
}

/**
 * Thực thi đầy đủ 8 bước tra cứu SGK – SGV cho 5 môn mới lớp 1 (PHẦN VI):
 * Bước 1: Xác định môn học (chỉ truy xuất dữ liệu môn được chọn)
 * Bước 2: Xác định nguồn SGK
 * Bước 3: Xác định nguồn SGV
 * Bước 4: Xác định thông tin bài học từ kho nội bộ / kho đã xác minh
 * Bước 5: Phân tích đặc điểm môn học
 * Bước 6: Đối chiếu SGK – SGV
 * Bước 7: Chuẩn bị dữ liệu soạn bài vào module riêng của môn học
 * Bước 8: Báo cáo trạng thái trung thực
 */
export function lookupGrade1SubjectSourceAndLesson(
  rawSubject: string,
  query: string
): EightStepLookupResult | null {
  // Bước 1: Xác định môn học
  const subjectCode = resolveGrade1FiveSubjectCode(rawSubject);
  if (!subjectCode) return null;
  const cfg = GRADE1_FIVE_SUBJECTS_REGISTRY[subjectCode];
  const cleanQuery = String(query || '').trim();
  const normQuery = normalizeForMatch(cleanQuery);
  const nowIso = new Date().toISOString();

  const steps: EightStepLookupResult['stepsExecuted'] = [
    {
      step: 1,
      name: 'Xác định môn học',
      status: 'completed',
      detail: `Đã xác định độc lập môn ${cfg.subjectName} – Lớp 1 (Bộ Kết nối tri thức với cuộc sống).`,
    },
  ];

  // Bước 2: Xác định nguồn SGK
  if (!cfg.sgkSource.url) {
    steps.push({
      step: 2,
      name: 'Xác định nguồn SGK',
      status: 'pending',
      detail: cfg.sgkSource.validationNote,
    });
  } else {
    steps.push({
      step: 2,
      name: 'Xác định nguồn SGK',
      status: 'completed',
      detail: `Đã xác định URL SGK chính thức: ${cfg.sgkSource.url}`,
    });
  }

  // Bước 3: Xác định nguồn SGV
  steps.push({
    step: 3,
    name: 'Xác định nguồn SGV',
    status: 'completed',
    detail: `Đã xác định URL SGV chính thức: ${cfg.sgvSource.url}`,
  });

  // Bước 4: Truy xuất thông tin bài học từ kho nội bộ EduNLS (lọc chặt đúng môn & lớp 1) + kho môn học riêng
  let extractedSgkText = '';
  let extractedSgvGuidance = '';
  try {
    const internalDocs = curriculumDb.getTextbookDocuments({
      grade: 1,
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
    // Kho nội bộ chưa có tài liệu môn này
  }

  const store = readSubjectVerifiedStore(cfg.verifiedStoreFile);
  const existingCached = normQuery
    ? Object.values(store).find((item) =>
        normalizeForMatch(item.lessonTitle || '').includes(normQuery)
      )
    : undefined;

  const hasExtractedSgk = Boolean(extractedSgkText || existingCached?.extractedSgkText);
  const hasExtractedSgv = Boolean(extractedSgvGuidance || existingCached?.extractedSgvGuidance);

  steps.push({
    step: 4,
    name: 'Xác định thông tin bài học',
    status: hasExtractedSgk || hasExtractedSgv ? 'completed' : 'warning',
    detail:
      hasExtractedSgk || hasExtractedSgv
        ? `Tìm thấy tư liệu trích xuất trong kho nội bộ/đã xác minh cho "${cleanQuery || cfg.subjectName}".`
        : `Chưa có bản PDF/ảnh trang sách của môn ${cfg.subjectName} lớp 1 trong kho nội bộ; không tự suy đoán tên bài/số tiết/trang sách.`,
  });

  // Bước 5: Phân tích đặc điểm môn học
  steps.push({
    step: 5,
    name: 'Phân tích đặc điểm môn học',
    status: 'completed',
    detail: `Định hướng tiến trình đặc thù: ${cfg.pedagogicalFlowDirection}`,
  });

  // Bước 6: Đối chiếu SGK – SGV
  const crossChecked = Boolean(cfg.sgkSource.url && hasExtractedSgk && hasExtractedSgv);
  steps.push({
    step: 6,
    name: 'Đối chiếu SGK – SGV',
    status: crossChecked ? 'completed' : 'warning',
    detail: crossChecked
      ? 'Đã đối chiếu nội dung SGK và SGV từ tài liệu thực tế.'
      : !cfg.sgkSource.url
      ? 'Chưa thể đối chiếu chéo vì SGK Giáo dục thể chất 1 đang CHỜ XÁC MINH.'
      : 'Đã có URL chính thức nhưng chưa truy xuất được văn bản/hình ảnh gốc SGK và SGV từ kho nội bộ để đối chiếu chéo.',
  });

  // Bước 7: Chuẩn bị dữ liệu riêng theo đúng cấu trúc từng môn
  const missingItems: string[] = [];
  if (!cfg.sgkSource.url) {
    missingItems.push('Đường dẫn SGK chính thức hoặc bản PDF/ảnh SGK (hiện đang CHỜ XÁC MINH do link cung cấp trùng SGK TNXH 411)');
  } else if (!hasExtractedSgk) {
    missingItems.push(`Nội dung trang SGK ${cfg.subjectName} lớp 1 (cần tải bản PDF/ảnh lên kho nội bộ EduNLS)`);
  }
  if (!hasExtractedSgv) {
    missingItems.push(`Nội dung hướng dẫn SGV ${cfg.subjectName} lớp 1 (cần tải bản PDF/ảnh lên kho nội bộ EduNLS)`);
  }

  const sgkStatus: Grade1SourceAccessState = !cfg.sgkSource.url
    ? 'pending_verification'
    : hasExtractedSgk
    ? crossChecked
      ? 'sgk_sgv_cross_checked'
      : 'internal_repo_extracted'
    : 'url_saved_spa_only';

  const sgvStatus: Grade1SourceAccessState = hasExtractedSgv
    ? crossChecked
      ? 'sgk_sgv_cross_checked'
      : 'internal_repo_extracted'
    : 'url_saved_spa_only';

  const readinessForPromptBuild: Grade1SubjectBaseDossier['statusReport']['readinessForPromptBuild'] =
    !cfg.sgkSource.url
      ? 'CHỜ_XÁC_MINH_SGK'
      : crossChecked
      ? 'ĐỦ_DỮ_LIỆU_SẴN_SÀNG'
      : 'ĐÃ_CÓ_URL_CHỜ_TƯ_LIỆU_NỘI_BỘ';

  const baseFields: Grade1SubjectBaseDossier = {
    lessonId:
      existingCached?.lessonId ||
      `${subjectCode.toUpperCase()}_L1_${cleanQuery ? normalizeForMatch(cleanQuery).replace(/\s+/g, '_').slice(0, 28) : 'CHUA_XAC_DINH'}`,
    subjectCode,
    subjectName: cfg.subjectName,
    grade: 1,
    textbook: 'Kết nối tri thức với cuộc sống',
    themeName: existingCached?.themeName ?? null,
    lessonTitle: existingCached?.lessonTitle ?? (cleanQuery || null),
    week: existingCached?.week ?? null,
    periodsCount: existingCached?.periodsCount ?? null,
    sgkPageRange: existingCached?.sgkPageRange ?? null,
    sgvPageRange: existingCached?.sgvPageRange ?? null,
    learningObjectives: existingCached?.learningObjectives ?? [],
    perPeriodBreakdown: existingCached?.perPeriodBreakdown ?? [],
    practiceTasks: existingCached?.practiceTasks ?? [],
    applicationTasks: existingCached?.applicationTasks ?? [],
    extractedSgkText: extractedSgkText || existingCached?.extractedSgkText || '',
    extractedSgvGuidance: extractedSgvGuidance || existingCached?.extractedSgvGuidance || '',
    statusReport: {
      hasValidSgkUrl: Boolean(cfg.sgkSource.url),
      hasValidSgvUrl: Boolean(cfg.sgvSource.url),
      sgkStatus,
      sgvStatus,
      sgkSgvCrossChecked: crossChecked,
      readinessForPromptBuild,
      missingItems,
      checkedAt: nowIso,
    },
  };

  let dossier: AnyGrade1FiveSubjectDossier;
  if (subjectCode === 'dao_duc') {
    const prev = existingCached as DaoDuc1LessonDossier | undefined;
    dossier = {
      ...baseFields,
      subjectCode: 'dao_duc',
      picturesAndSituations: prev?.picturesAndSituations ?? [],
      sgkQuestions: prev?.sgkQuestions ?? [],
      appropriateBehaviors: prev?.appropriateBehaviors ?? [],
      inappropriateBehaviors: prev?.inappropriateBehaviors ?? [],
      rolePlayScenarios: prev?.rolePlayScenarios ?? [],
    };
  } else if (subjectCode === 'tu_nhien_xa_hoi') {
    const prev = existingCached as Tnxh1LessonDossier | undefined;
    dossier = {
      ...baseFields,
      subjectCode: 'tu_nhien_xa_hoi',
      observationPictures: prev?.observationPictures ?? [],
      charactersAndActions: prev?.charactersAndActions ?? [],
      observationQuestions: prev?.observationQuestions ?? [],
      realObjectsSuggested: prev?.realObjectsSuggested ?? [],
    };
  } else if (subjectCode === 'giao_duc_the_chat') {
    const prev = existingCached as Gdtc1LessonDossier | undefined;
    dossier = {
      ...baseFields,
      subjectCode: 'giao_duc_the_chat',
      sgkVerificationAlert: cfg.sgkSource.validationNote,
      courtAndEquipment: prev?.courtAndEquipment ?? [],
      safetyRequirements: prev?.safetyRequirements ?? [],
      startingPosture: prev?.startingPosture ?? [],
      movementTechniques: prev?.movementTechniques ?? [],
      movementGames: prev?.movementGames ?? [],
    };
  } else if (subjectCode === 'mi_thuat') {
    const prev = existingCached as MiThuat1LessonDossier | undefined;
    dossier = {
      ...baseFields,
      subjectCode: 'mi_thuat',
      sampleProductsAndImages: prev?.sampleProductsAndImages ?? [],
      visualElements: prev?.visualElements ?? [],
      materialsRequired: prev?.materialsRequired ?? [],
      creativeSteps: prev?.creativeSteps ?? [],
      exhibitionAndSharingCriteria: prev?.exhibitionAndSharingCriteria ?? [],
    };
  } else {
    const prev = existingCached as AmNhac1LessonDossier | undefined;
    dossier = {
      ...baseFields,
      subjectCode: 'am_nhac',
      musicalActivitiesPresent: prev?.musicalActivitiesPresent ?? [],
      songTitle: prev?.songTitle ?? null,
      authorName: prev?.authorName ?? null,
      movementAndClappingTasks: prev?.movementAndClappingTasks ?? [],
      performanceTasks: prev?.performanceTasks ?? [],
    };
  }

  steps.push({
    step: 7,
    name: 'Chuẩn bị dữ liệu soạn bài vào module riêng',
    status: 'completed',
    detail: `Đã chuẩn hóa cấu trúc dữ liệu riêng cho môn ${cfg.subjectName} (không dùng chung bộ dữ liệu Toán/Tiếng Việt).`,
  });

  // Bước 8: Báo cáo trạng thái
  steps.push({
    step: 8,
    name: 'Báo cáo trạng thái',
    status: crossChecked ? 'completed' : !cfg.sgkSource.url ? 'pending' : 'warning',
    detail: `Trạng thái SGK: ${sgkStatus} • Trạng thái SGV: ${sgvStatus} • Sẵn sàng dữ liệu đối chiếu chéo: ${crossChecked ? 'CÓ' : 'CHƯA'} • Prompt chuyên môn: ${cfg.promptApprovalStatus}`,
  });

  return {
    stepsExecuted: steps,
    subjectConfig: {
      subjectCode: cfg.subjectCode,
      subjectName: cfg.subjectName,
      pedagogicalFlowDirection: cfg.pedagogicalFlowDirection,
      sgkUrl: cfg.sgkSource.url,
      sgvUrl: cfg.sgvSource.url,
      promptApprovalStatus: cfg.promptApprovalStatus,
    },
    dossier,
  };
}

/**
 * Danh sách phẳng liên kết nguồn sách 5 môn mới để đồng bộ vào /api/edunls/book-links
 * (loại bỏ/không gán URL sai của GDTC SGK; chỉ đưa các URL chính thức hợp lệ).
 */
export function listGrade1FiveSubjectsBookLinks(): Grade1SubjectSourceEndpoint[] {
  const list: Grade1SubjectSourceEndpoint[] = [];
  for (const cfg of Object.values(GRADE1_FIVE_SUBJECTS_REGISTRY)) {
    list.push(cfg.sgkSource);
    list.push(cfg.sgvSource);
  }
  return list;
}

// =============================================================================
// KIỂM TRA KHÓA BẢO VỆ & TOÀN VẸN SHA-256 CHO CẢ TIẾNG VIỆT 1 VÀ TOÁN 1
// =============================================================================

const GRADE1_TV_TOAN_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'grade1_tv_toan_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

export function getEdunlsGrade1TvAndToanLockStatus(): {
  tv1Tap1Status: string;
  tv1Tap2Status: string;
  toan1Tap1Status: string;
  toan1Tap2Status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
  mismatchedFiles: string[];
} {
  try {
    if (!fs.existsSync(GRADE1_TV_TOAN_LOCK_MANIFEST_PATH)) {
      return {
        tv1Tap1Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
        tv1Tap2Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
        toan1Tap1Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
        toan1Tap2Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
        mismatchedFiles: ['LOCK_MANIFEST_MISSING'],
      };
    }

    const manifest = JSON.parse(fs.readFileSync(GRADE1_TV_TOAN_LOCK_MANIFEST_PATH, 'utf8'));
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
      tv1Tap1Status: manifest.status?.tv1_tap_1 || 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      tv1Tap2Status: manifest.status?.tv1_tap_2 || 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      toan1Tap1Status: manifest.status?.toan1_tap_1 || 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      toan1Tap2Status: manifest.status?.toan1_tap_2 || 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      backupAvailable: true,
      lockedAt: manifest.lockedAt || null,
      integrityVerified: files.length > 0 && mismatchedFiles.length === 0,
      checkedFilesCount: files.length,
      mismatchedFiles,
    };
  } catch {
    return {
      tv1Tap1Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      tv1Tap2Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      toan1Tap1Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      toan1Tap2Status: 'ĐÃ HOÀN THIỆN – GIỮ NGUYÊN',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
      mismatchedFiles: ['LOCK_CHECK_ERROR'],
    };
  }
}

// =============================================================================
// KHỐI NGỮ CẢNH SÁCH & BỘ RÀ SOÁT 5 VÒNG (PHẦN IV, XII, XIII, XV, XVI)
// =============================================================================

export function buildGrade1FiveSubjectContextBlock(
  lookup: EightStepLookupResult,
  targetPeriodsCount: number,
  hasTeacherAttachments: boolean
): string {
  const { subjectConfig, dossier, stepsExecuted } = lookup;
  const isGdtc = subjectConfig.subjectCode === 'giao_duc_the_chat';
  const lines: string[] = [
    `\n\n=== HỒ SƠ ĐỐI CHIẾU NGUỒN SÁCH & DỮ LIỆU CHUYÊN BIỆT: ${subjectConfig.subjectName.toUpperCase()} – LỚP 1 (KNTT) ===`,
    `- Bộ sách: Kết nối tri thức với cuộc sống (GDPT 2018 – Công văn 2345 – Thông tư 27)`,
    `- Định hướng quy trình đặc thù: ${subjectConfig.pedagogicalFlowDirection}`,
    `- Nguồn SGK chính thức: ${
      subjectConfig.sgkUrl
        ? subjectConfig.sgkUrl
        : 'CHỜ XÁC MINH ĐƯỜNG DẪN CHÍNH XÁC (TUYỆT ĐỐI KHÔNG dùng link tu-nhien-va-xa-hoi-1-411 và KHÔNG tự tạo đường dẫn mới)'
    }`,
    `- Nguồn SGV chính thức: ${subjectConfig.sgvUrl}`,
    `- Số tiết đang biên soạn: ${targetPeriodsCount} tiết × 35 phút`,
    `- Trạng thái kho dữ liệu 8 bước: ${stepsExecuted[stepsExecuted.length - 1]?.detail || ''}`,
  ];

  if (dossier.themeName) lines.push(`- Chủ đề: ${dossier.themeName}`);
  if (dossier.lessonTitle) lines.push(`- Tên bài: ${dossier.lessonTitle}`);
  if (dossier.sgkPageRange) lines.push(`- Trang SGK: ${dossier.sgkPageRange}`);
  if (dossier.sgvPageRange) lines.push(`- Trang SGV: ${dossier.sgvPageRange}`);

  if (dossier.extractedSgkText) {
    lines.push('\n=== NỘI DUNG SGK ĐÃ TRÍCH XUẤT TRONG KHO NỘI BỘ ===', dossier.extractedSgkText.slice(0, 4200));
  }
  if (dossier.extractedSgvGuidance) {
    lines.push('\n=== HƯỚNG DẪN SGV ĐÃ TRÍCH XUẤT TRONG KHO NỘI BỘ ===', dossier.extractedSgvGuidance.slice(0, 3200));
  }

  if (isGdtc && !hasTeacherAttachments && !dossier.extractedSgkText) {
    lines.push(
      '\n=== CẢNH BÁO TRUNG THỰC BẮT BUỘC VỚI GIÁO DỤC THỂ CHẤT 1 ===',
      '- Hiện chưa xác minh được URL SGK Giáo dục thể chất 1 (link cũ bị trùng SGK Tự nhiên và Xã hội 411 đã bị chặn) và chưa có bản PDF/ảnh SGK trong kho nội bộ.',
      '- KHÔNG được tự bịa số trang SGK hay dẫn đường dẫn tu-nhien-va-xa-hoi-1-411.',
      '- Hãy soạn chuẩn tiến trình GDTC 1 theo ĐÚNG 4 tên hoạt động chính chuẩn (1. Hoạt động Mở đầu [Tập hợp – Nhận lớp, Khởi động] → 2. Hoạt động Hình thành kiến thức mới [Quan sát – Học động tác mới, nếu có] → 3. Hoạt động Luyện tập, thực hành [Luyện tập, Trò chơi vận động] → 4. Hoạt động Vận dụng, trải nghiệm [Hồi tĩnh – Thả lỏng, Nhận xét – Củng cố cuối tiết]), bám sát yêu cầu giáo viên + SGV 546 và thông báo trung thực phần SGK cần thầy/cô xác minh hoặc đính kèm trang sách nếu muốn đối chiếu từng hình ảnh.'
    );
  } else if (dossier.statusReport.missingItems.length > 0 && !hasTeacherAttachments) {
    lines.push(
      '\n=== LƯU Ý TRUNG THỰC KHI CHƯA CÓ FILE GỐC TRONG KHO NỘI BỘ ===',
      ...dossier.statusReport.missingItems.map((m) => `- ${m}`),
      '- Hành Trang Số tải nội dung phía trình duyệt nên server không tự đọc trực tiếp URL; KHÔNG được bịa đặt số trang cụ thể, lời bài hát nguyên văn chưa xác minh, tên nhân vật bịa hay số liệu mâu thuẫn SGK. Nếu cần chi tiết trang sách, nêu rõ phần chưa xác minh để giáo viên đối chiếu hoặc tải ảnh/PDF trang sách lên.'
    );
  }

  return lines.join('\n');
}

const FIVE_SUBJECT_EMOJI_REGEX =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu;

const BANNED_CHOT_REGEX =
  /^(?:qua hoạt động này,?\s*học sinh phát triển phẩm chất và năng lực|các em đã hoàn thành tốt nhiệm vụ học tập|hoạt động giúp phát triển tư duy sáng tạo|các em đã vận dụng kiến thức một cách linh hoạt|giáo viên củng cố nội dung|học sinh nắm được kiến thức|gv chốt kiến thức)[.!?\s]*$/i;

function sanitizeGrade1FiveSubjectText(
  raw: string,
  subjectCode: Grade1FiveSubjectCode,
  fixesApplied: string[]
): string {
  let out = String(raw || '');

  const beforeEmoji = out;
  out = out.replace(FIVE_SUBJECT_EMOJI_REGEX, '');
  if (out !== beforeEmoji && !fixesApplied.includes('Loại bỏ biểu tượng/emoji không chuẩn Word')) {
    fixesApplied.push('Loại bỏ biểu tượng/emoji không chuẩn Word');
  }

  // Không dùng nhãn "HS dự kiến:" (PHẦN VI & XV)
  const beforeHsLabel = out;
  out = out
    .replace(/(^|\n)\s*[-+•]?\s*HS\s+dự\s+kiến\s*:/gi, '$1- HS:')
    .replace(/\bHS\s+dự\s+kiến\s*:/gi, 'HS:')
    .replace(/(^|\n)\s*[-+•]?\s*Dự\s+kiến\s+trả\s+lời\s+của\s+HS\s*:/gi, '$1- HS:');
  if (out !== beforeHsLabel && !fixesApplied.includes('Chuẩn hóa nhãn "- HS:" (bỏ "HS dự kiến")')) {
    fixesApplied.push('Chuẩn hóa nhãn "- HS:" (bỏ "HS dự kiến")');
  }

  // Không gắn nhãn phân biệt "HS yếu/kém" (PHẦN XIII.3)
  const beforeBias = out;
  out = out
    .replace(/\b(học\s+sinh|hs)\s+(yếu\s*\/?\s*kém|yếu\s*kém|yếu|kém)\b/gi, '$1 còn lúng túng')
    .replace(/\bnhóm\s+(yếu|kém|trung\s+bình|khá|giỏi)\b/gi, 'nhóm');
  if (out !== beforeBias && !fixesApplied.includes('Chuẩn hóa ngôn ngữ đánh giá TT 27 (bỏ nhãn HS yếu/kém)')) {
    fixesApplied.push('Chuẩn hóa ngôn ngữ đánh giá TT 27 (bỏ nhãn HS yếu/kém)');
  }

  // Không chỉ ghi "GV tuyên dương" trơ (PHẦN XIII.3)
  const beforePraise = out;
  out = out.replace(
    /(^|\n)\s*[-–•]?\s*(?:GV\s*:\s*)?GV\s+tuyên\s+dương\.?\s*(?=\n|$)/gi,
    '$1- GV: Nhận xét cụ thể phần thực hiện đạt yêu cầu của HS và động viên các bạn còn lúng túng.'
  );
  if (out !== beforePraise && !fixesApplied.includes('Thay thế nhận xét chung "GV tuyên dương" bằng nhận xét cụ thể TT 27')) {
    fixesApplied.push('Thay thế nhận xét chung "GV tuyên dương" bằng nhận xét cụ thể TT 27');
  }

  // Bảo vệ tuyệt đối GDTC không bị lẫn URL SGK Tự nhiên và Xã hội 411
  if (subjectCode === 'giao_duc_the_chat' && /tu-nhien-va-xa-hoi-1-411/i.test(out)) {
    out = out.replace(/https?:\/\/hanhtrangso\.nxbgd\.vn\/sach-dien-tu\/tu-nhien-va-xa-hoi-1-411/gi, '[SGK GDTC 1 chờ xác minh]');
    if (!fixesApplied.includes('Loại bỏ đường dẫn trùng SGK TNXH 411 khỏi kế hoạch GDTC 1')) {
      fixesApplied.push('Loại bỏ đường dẫn trùng SGK TNXH 411 khỏi kế hoạch GDTC 1');
    }
  }

  // Mỗi thao tác - GV: / - HS: / - GV chốt: trên một dòng riêng (PHẦN XV)
  out = out
    .replace(/([^\n])\s+(-\s*(?:GV\s+chốt|GV|HS)\s*:)/g, '$1\n$2')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return out;
}

function buildFallbackChildFriendlyChot(
  subjectCode: Grade1FiveSubjectCode,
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
      return 'Hôm nay chúng mình cùng tìm hiểu cách cư xử ngoan và đúng mực qua từng tình huống nhé!';
    }
    if (/vận dụng/i.test(cleanLabel)) {
      return 'Các con hãy nhớ thực hiện đúng điều vừa học mỗi ngày ở nhà và ở trường nhé!';
    }
    return `Các con đã nhận ra việc làm phù hợp trong phần ${cleanLabel}; hãy ghi nhớ để cư xử thật đúng nhé!`;
  }
  if (subjectCode === 'tu_nhien_xa_hoi') {
    if (/mở đầu|khởi động/i.test(cleanLabel)) {
      return 'Các con đã chia sẻ trải nghiệm rất gần gũi, bây giờ chúng ta cùng quan sát để khám phá bài học mới nhé!';
    }
    if (/vận dụng/i.test(cleanLabel)) {
      return 'Các con hãy áp dụng những điều vừa khám phá vào sinh hoạt hằng ngày cho thật an toàn và sạch sẽ nhé!';
    }
    return `Qua phần ${cleanLabel}, các con đã quan sát và nhận biết được điều quan trọng cần ghi nhớ trong đời sống hằng ngày.`;
  }
  if (subjectCode === 'am_nhac') {
    if (/mở đầu|khởi động/i.test(cleanLabel)) {
      return 'Các con đã khởi động rất vui tươi, bây giờ chúng ta cùng bước vào hoạt động âm nhạc hôm nay nhé!';
    }
    if (/hát|câu|lời/i.test(cleanLabel)) {
      return 'Các con chú ý hát rõ lời, đúng nhịp để giọng hát hòa nhịp cùng cả lớp nhé!';
    }
    if (/gõ|nhạc cụ|tiết tấu|vận động/i.test(cleanLabel)) {
      return 'Các con cần giữ đều nhịp khi gõ đệm hoặc vận động để phần thể hiện thật nhịp nhàng nhé!';
    }
    if (/nghe/i.test(cleanLabel)) {
      return 'Khi nghe nhạc, các con hãy lắng nghe chăm chú để cảm nhận giai điệu vui hay nhẹ nhàng của bản nhạc nhé!';
    }
    return `Các con đã thực hành phần ${cleanLabel} rất tích cực, hãy giữ nhịp đều và tự tin khi biểu diễn nhé!`;
  }
  if (subjectCode === 'mi_thuat') {
    if (/mở đầu|khởi động/i.test(cleanLabel)) {
      return 'Các con đã quan sát màu sắc và hình ảnh rất nhanh, bây giờ chúng ta cùng khám phá bài học mới nhé!';
    }
    if (/quan sát|khám phá/i.test(cleanLabel)) {
      return 'Các con đã nhận ra hình dạng, đường nét và màu sắc cần dùng; bây giờ hãy bắt tay thực hiện sản phẩm của mình nhé!';
    }
    if (/thực hành|sáng tạo/i.test(cleanLabel)) {
      return 'Các con đã biết chọn màu và tạo hình theo ý thích của mình để hoàn thành sản phẩm.';
    }
    if (/trưng bày|chia sẻ/i.test(cleanLabel)) {
      return 'Mỗi bạn đều có sản phẩm mang nét riêng đáng khen, các con hãy biết trân trọng bài làm của mình và của bạn nhé!';
    }
    return 'Các con có thể dùng sản phẩm và cách phối màu vừa học để trang trí góc học tập thật đẹp nhé!';
  }
  // giao_duc_the_chat
  if (/tập hợp|nhận lớp/i.test(cleanLabel)) {
    return 'Các con chú ý xếp hàng ngay ngắn, giữ khoảng cách an toàn và lắng nghe hiệu lệnh trong suốt giờ tập nhé!';
  }
  if (/khởi động/i.test(cleanLabel)) {
    return 'Khởi động kĩ các khớp giúp cơ thể nóng lên và tránh bị đau khi tập luyện đấy các con ạ!';
  }
  if (/hồi tĩnh/i.test(cleanLabel)) {
    return 'Thả lỏng nhẹ nhàng giúp nhịp thở và cơ thể các con trở lại thoải mái sau khi vận động.';
  }
  if (/trò chơi/i.test(cleanLabel)) {
    return 'Khi chơi trò chơi vận động, các con cần thực hiện đúng luật và giữ an toàn cho mình và bạn nhé!';
  }
  if (/nhận xét|củng cố/i.test(cleanLabel)) {
    return 'Các con nhớ tập lại đúng tư thế động tác vừa học và giữ thói quen vận động hằng ngày nhé!';
  }
  return indexInPeriod <= 3
    ? 'Khi thực hiện động tác, các con cần giữ đúng tư thế và làm theo nhịp đếm, hiệu lệnh của thầy cô nhé!'
    : 'Các con đã tập luyện chăm chỉ, hãy giữ tư thế đúng và đảm bảo khoảng cách an toàn khi vận động nhé!';
}

type CanonicalFiveStage = 'open' | 'discovery' | 'practice' | 'apply';

const CANONICAL_STAGE_ORDER: CanonicalFiveStage[] = ['open', 'discovery', 'practice', 'apply'];

const CANONICAL_STAGE_NAMES: Record<CanonicalFiveStage, string> = {
  open: 'Hoạt động Mở đầu',
  discovery: 'Hoạt động Hình thành kiến thức mới',
  practice: 'Hoạt động Luyện tập, thực hành',
  apply: 'Hoạt động Vận dụng, trải nghiệm',
};

function stripLeadingActivityNumber(raw: string): string {
  return String(raw || '')
    .trim()
    .replace(/^(?:hoạt\s+động|phần)\s+\d+(?:\.\d+)?\s*[:.\-–]\s*/i, '')
    .replace(/^\d+(?:\.\d+)?\s*[.):\-–]\s*/, '')
    .trim();
}

function isGenericStageTitle(title: string): boolean {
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

function cleanSubTaskLabel(title: string, stage: CanonicalFiveStage, subIdx: number): string {
  const raw = String(title || '').trim();
  const isGeneric = isGenericStageTitle(raw) || /^vận\s+dụng$/i.test(raw);
  if (!raw || isGeneric) {
    if (stage === 'apply' && subIdx > 0) return 'Ứng dụng vào đời sống';
    return `Nhiệm vụ ${subIdx + 1}`;
  }
  return raw.replace(/^hoạt\s+động\s+/i, '').trim() || `Nhiệm vụ ${subIdx + 1}`;
}

function classifyFiveSubjectParentHint(rawTitle: string): CanonicalFiveStage | null {
  const t = stripLeadingActivityNumber(rawTitle).toLowerCase();
  if (!t) return null;
  if (/^(?:hoạt\s+động\s+)?mở\s+đầu\b|^phần\s+mở\s+đầu\b|^khởi\s+động\b/i.test(t)) return 'open';
  if (/^(?:hoạt\s+động\s+)?hình\s+thành\s+kiến\s+thức\s+mới\b|^(?:hoạt\s+động\s+)?(?:quan\s+sát\s*[–-]\s*)?khám\s+phá\b/i.test(t)) {
    return 'discovery';
  }
  if (/^(?:hoạt\s+động\s+)?(?:luyện\s+tập|thực\s+hành)/i.test(t)) return 'practice';
  if (/^(?:hoạt\s+động\s+)?(?:vận\s+dụng|trưng\s+bày)|^phần\s+kết\s+thúc\b/i.test(t)) return 'apply';
  // "Phần Cơ bản" hoặc "Hoạt động Học hát – Thực hành âm nhạc" có thể chứa cả Hình thành kiến thức mới lẫn Luyện tập
  return null;
}

function classifyFiveSubjectActivityStage(
  cleanName: string,
  cleanGoal: string,
  cleanProc: string,
  subjectCode: Grade1FiveSubjectCode,
  parentHint: CanonicalFiveStage | null
): CanonicalFiveStage {
  const titleOnly = stripLeadingActivityNumber(cleanName).toLowerCase();
  const combined = `${titleOnly} ${cleanGoal.toLowerCase()}`.trim();
  const fullHint = `${combined} ${cleanProc.slice(0, 260).toLowerCase()}`;

  // 1. Tiêu đề tường minh của 4 hoạt động chuẩn
  if (/^(?:hoạt\s+động\s+)?mở\s+đầu\b|^phần\s+mở\s+đầu\b/i.test(titleOnly)) return 'open';
  if (/^(?:hoạt\s+động\s+)?hình\s+thành\s+kiến\s+thức\s+mới\b/i.test(titleOnly)) return 'discovery';
  if (/^(?:hoạt\s+động\s+)?luyện\s+tập\s*,\s*thực\s+hành\b/i.test(titleOnly)) return 'practice';
  if (/^(?:hoạt\s+động\s+)?vận\s+dụng\s*,\s*trải\s+nghiệm\b/i.test(titleOnly)) return 'apply';

  // 2. Mở đầu (bao gồm Tập hợp – Nhận lớp & Khởi động của GDTC)
  if (
    /\b(tập hợp|nhận lớp|ổn định|khởi động|mở đầu)\b/i.test(titleOnly) &&
    !/\b(hồi tĩnh|thả lỏng|cuối tiết)\b/i.test(titleOnly)
  ) {
    return 'open';
  }

  // 3. Vận dụng, trải nghiệm (bao gồm Trưng bày – Chia sẻ của Mĩ thuật, Hồi tĩnh & Nhận xét – Củng cố của GDTC)
  if (
    /\b(vận dụng|liên hệ thực tế|liên hệ đời sống|ứng dụng|trưng bày|chia sẻ sản phẩm|hồi tĩnh|thả lỏng|nhận xét cuối tiết|củng cố cuối tiết|dặn dò|phần kết thúc)\b/i.test(
      titleOnly
    ) ||
    (/\b(nhận xét\s*[–-]\s*củng cố|củng cố)\b/i.test(titleOnly) &&
      !/\b(nhận xét hành vi)\b/i.test(titleOnly))
  ) {
    return 'apply';
  }
  if (subjectCode === 'am_nhac' && /\b(biểu diễn)\b/i.test(titleOnly) && !/\b(ôn|luyện tập|luyện hát)\b/i.test(titleOnly)) {
    if (parentHint === 'apply' || /\b(vận dụng|tổng kết|cuối tiết|trình diễn)\b/i.test(fullHint)) {
      return 'apply';
    }
  }

  // 4. Luyện tập, thực hành (ưu tiên bắt đúng ôn tập / thực hành / gõ đệm / trò chơi vận động / xử lí tình huống)
  if (
    /\b(luyện tập|ôn tập|ôn hát|ôn lại|luyện hát|gõ đệm|vỗ tay theo nhịp|kết hợp vận động|thực hành sáng tạo|hoàn thiện sản phẩm|nhận xét hành vi|xử lí tình huống|xử lý tình huống|trò chơi vận động|luyện động tác)\b/i.test(
      titleOnly
    )
  ) {
    return 'practice';
  }

  // Với Âm nhạc: phân biệt Học hát mới / Nghe nhạc mới (Hình thành kiến thức mới) với Thực hành nhạc cụ/luyện hát (Luyện tập, thực hành)
  if (subjectCode === 'am_nhac') {
    if (/\b(ôn|luyện|tập gõ|gõ đệm|thực hành)\b/i.test(titleOnly)) {
      return 'practice';
    }
    if (/\b(giới thiệu bài hát|nghe hát mẫu|học hát|từng câu|khám phá|tìm hiểu|nghe nhạc|làm quen)\b/i.test(titleOnly)) {
      return 'discovery';
    }
  }

  // 5. Hình thành kiến thức mới
  if (
    /\b(khám phá|hình thành|quan sát tranh|quan sát hình ảnh|nhận biết tình huống|cách ứng xử|vật thật|học động tác|quan sát\s*[–-]\s*học động tác|khám phá cách thực hiện|tìm hiểu|làm quen)\b/i.test(
      titleOnly
    )
  ) {
    return 'discovery';
  }

  if (/\b(thực hành|trò chơi)\b/i.test(titleOnly)) {
    return 'practice';
  }

  if (parentHint) {
    return parentHint;
  }

  if (/\b(vận dụng|liên hệ cuộc sống|ứng dụng)\b/i.test(combined)) return 'apply';
  if (/\b(khám phá|hình thành|quan sát)\b/i.test(combined)) return 'discovery';
  return 'practice';
}

function ensurePerTaskChotInProcedure(
  proc: string,
  subjectCode: Grade1FiveSubjectCode,
  activityLabel: string,
  indexInPeriod: number,
  fixesApplied: string[]
): string {
  const chotMatches = proc.match(/(?:^|\n)-\s*GV\s+chốt\s*:/gi) || [];
  if (chotMatches.length === 0) return proc;

  // Nếu trong cùng một mục có >= 2 "Nhiệm vụ 1/2..." độc lập mà chỉ có 1 câu chốt ở cuối -> chèn câu chốt cho từng nhiệm vụ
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
        const fallback = buildFallbackChildFriendlyChot(subjectCode, taskTitle || activityLabel, indexInPeriod + i);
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

function parseMinutesSafe(timeStr: string): number {
  const m = String(timeStr || '').match(/(\d{1,2})/);
  return m ? Number(m[1]) : 0;
}

/**
 * PHẦN XVI – RÀ SOÁT 5 VÒNG CHẤT LƯỢNG CHO 5 MÔN LỚP 1:
 * Vòng 1: Kiểm tra nguồn (đúng môn, lớp 1, KNTT, đủ số tiết, GDTC không dùng nhầm link 411)
 * Vòng 2: Kiểm tra nội dung & chuẩn hóa ĐÚNG 4 tên hoạt động chính theo thứ tự chuẩn, đánh số liên tục từ 1
 * Vòng 3: Kiểm tra sư phạm (mục tiêu, thời gian, lời dẫn - GV:, - HS:, không HS dự kiến, không HS yếu/kém)
 * Vòng 4: Kiểm tra câu chốt bắt buộc sau từng hoạt động chính & từng nhiệm vụ độc lập
 * Vòng 5: Kiểm tra Word (35 phút/tiết, không emoji, không tự chèn tích hợp khi chưa yêu cầu, 1 mục IV cuối bài)
 */
export function verifyAndFixGrade1FiveSubjectLessonPlan(
  fullPlan: any,
  subjectCode: Grade1FiveSubjectCode,
  lookup: EightStepLookupResult | null,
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
      summary: 'Không có dữ liệu kế hoạch bài dạy để rà soát.',
      fixesApplied,
      warnings: ['Thiếu đối tượng fullPlan.'],
    };
  }

  // Vòng 5: Không tự thêm tích hợp khi giáo viên chưa yêu cầu
  if (!options?.allowIntegrationNotes && fullPlan.digitalIntegrationNotes) {
    fullPlan.digitalIntegrationNotes = '';
    fixesApplied.push('Giữ sạch mục tích hợp khi giáo viên chưa yêu cầu');
  }

  const cleanList = (arr: any): string[] =>
    Array.isArray(arr)
      ? arr.map((x) => sanitizeGrade1FiveSubjectText(String(x || ''), subjectCode, fixesApplied)).filter(Boolean)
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
      const rawPeriodTitle = sanitizeGrade1FiveSubjectText(
        String(p.periodTitle || `TIẾT ${p.periodIndex}`),
        subjectCode,
        fixesApplied
      );
      p.periodTitle = /^TIẾT\s+\d+/i.test(rawPeriodTitle)
        ? rawPeriodTitle.replace(/^TIẾT\s+\d+/i, `TIẾT ${p.periodIndex}`)
        : `TIẾT ${p.periodIndex}`;

      if (Array.isArray(p.orderedActivities) && p.orderedActivities.length > 0) {
        const buckets: Record<
          CanonicalFiveStage,
          Array<{ origTitle: string; time: string; goal: string; procedure: string }>
        > = {
          open: [],
          discovery: [],
          practice: [],
          apply: [],
        };

        let currentParentHint: CanonicalFiveStage | null = null;
        let hadNonCanonicalOrderOrName = false;

        for (let aIdx = 0; aIdx < p.orderedActivities.length; aIdx++) {
          const act = p.orderedActivities[aIdx];
          if (!act || typeof act !== 'object') continue;

          const cleanName = sanitizeGrade1FiveSubjectText(String(act.name || '').trim(), subjectCode, fixesApplied);
          const cleanTime = sanitizeGrade1FiveSubjectText(String(act.time || '').trim(), subjectCode, fixesApplied);
          const cleanGoal = sanitizeGrade1FiveSubjectText(String(act.goal || '').trim(), subjectCode, fixesApplied);
          const cleanProc = sanitizeGrade1FiveSubjectText(String(act.procedure || '').trim(), subjectCode, fixesApplied);

          const isHeadingOnly = !cleanTime && !cleanGoal && !cleanProc;
          const isMajorInt = /^\d+\.(?!\d)/.test(cleanName);

          if (isHeadingOnly) {
            currentParentHint = classifyFiveSubjectParentHint(cleanName);
            continue;
          }

          // Nếu AI đặt nội dung trực tiếp vào một nhóm cha dù đã có các mục con cùng số đầu (tránh double-count)
          const majorIntMatch = cleanName.match(/^(\d+)\.(?!\d)/);
          if (majorIntMatch) {
            const hasDecimalSiblings = p.orderedActivities.some((other: any) =>
              new RegExp(`^${majorIntMatch[1]}\\.\\d+\\.`).test(String(other?.name || '').trim())
            );
            if (hasDecimalSiblings) {
              currentParentHint = classifyFiveSubjectParentHint(cleanName);
              hadNonCanonicalOrderOrName = true;
              continue;
            }
          }

          const stage = classifyFiveSubjectActivityStage(
            cleanName,
            cleanGoal,
            cleanProc,
            subjectCode,
            isMajorInt ? null : currentParentHint
          );

          const origSubTitle = stripLeadingActivityNumber(cleanName);
          if (isMajorInt && !new RegExp(`^${CANONICAL_STAGE_NAMES[stage]}$`, 'i').test(origSubTitle)) {
            hadNonCanonicalOrderOrName = true;
          }

          buckets[stage].push({
            origTitle: origSubTitle,
            time: cleanTime,
            goal: cleanGoal,
            procedure: cleanProc,
          });
        }

        const activeStages = CANONICAL_STAGE_ORDER.filter((st) => buckets[st].length > 0);
        const rebuilt: any[] = [];
        const previousChotLines = new Set<string>();
        const stageSummaryByKey: Record<CanonicalFiveStage, any> = {
          open: undefined,
          discovery: undefined,
          practice: undefined,
          apply: undefined,
        };

        let runningActCounter = 0;

        activeStages.forEach((stage, stageIdx) => {
          const stageNum = stageIdx + 1;
          const canonicalName = CANONICAL_STAGE_NAMES[stage];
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
              const subLabel = cleanSubTaskLabel(item.origTitle, stage, subIdx);
              finalName = `${stageNum}.${subIdx + 1}. ${subLabel}`;
            } else {
              finalName = `${stageNum}. ${canonicalName}`;
              if (
                item.origTitle &&
                !isGenericStageTitle(item.origTitle) &&
                !finalProc.toLowerCase().includes(item.origTitle.toLowerCase())
              ) {
                finalProc = finalProc
                  ? `Nhiệm vụ 1: ${item.origTitle}\n${finalProc}`
                  : `Nhiệm vụ 1: ${item.origTitle}`;
              }
            }

            // Vòng 4: Bắt buộc có câu "- GV chốt: ..." sau mỗi hoạt động có nội dung (PHẦN XII) và từng nhiệm vụ độc lập
            totalContentActivities++;
            const chotMatch = finalProc.match(/(?:^|\n)-\s*GV\s+chốt\s*:\s*([^\n]+)/i);
            if (chotMatch) {
              activitiesWithChot++;
              let chotSentence = chotMatch[1].trim();
              if (
                BANNED_CHOT_REGEX.test(chotSentence) ||
                /phát\s+triển\s+phẩm\s+chất\s+và\s+năng\s+lực/i.test(chotSentence)
              ) {
                const replacementChot = buildFallbackChildFriendlyChot(
                  subjectCode,
                  item.origTitle || finalName,
                  runningActCounter
                );
                finalProc = finalProc.replace(chotMatch[0], `\n- GV chốt: ${replacementChot}`);
                chotSentence = replacementChot;
                fixesApplied.push(`Thay thế câu chốt rập khuôn tại "${finalName}" bằng lời chốt gần gũi lớp 1`);
              }
              const normChot = chotSentence.toLowerCase();
              if (previousChotLines.has(normChot)) {
                warnings.push(`Câu chốt tại "${finalName}" trùng nguyên văn với hoạt động trước.`);
              } else {
                previousChotLines.add(normChot);
              }
            } else {
              const appendedChot = buildFallbackChildFriendlyChot(
                subjectCode,
                item.origTitle || finalName,
                runningActCounter
              );
              finalProc = finalProc ? `${finalProc}\n- GV chốt: ${appendedChot}` : `- GV chốt: ${appendedChot}`;
              activitiesWithChot++;
              fixesApplied.push(`Bổ sung dòng "- GV chốt:" sau "${finalName}"`);
            }

            finalProc = ensurePerTaskChotInProcedure(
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
              prevStageObj.time = `${parseMinutesSafe(prevStageObj.time) + parseMinutesSafe(normalizedObj.time)} phút`;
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
          fixesApplied.push(
            'Chuẩn hóa tên 4 hoạt động dạy học chuẩn và đánh số liên tục từ 1 cho môn học lớp 1'
          );
        }

        // Cân chỉnh tổng thời lượng tiết về đúng 35 phút (PHẦN XIV.2)
        const timedActs = rebuilt.filter((a) => Boolean(a.time));
        let totalMins = timedActs.reduce((sum, a) => sum + parseMinutesSafe(a.time), 0);
        if (timedActs.length > 0 && totalMins > 0 && totalMins !== 35) {
          let safetyIter = 0;
          while (totalMins !== 35 && safetyIter < 60) {
            safetyIter++;
            const diff = 35 - totalMins;
            if (diff > 0) {
              let minTarget = timedActs[0];
              for (const a of timedActs) {
                if (parseMinutesSafe(a.time) > parseMinutesSafe(minTarget.time)) {
                  minTarget = a;
                }
              }
              const nextVal = parseMinutesSafe(minTarget.time) + diff;
              minTarget.time = `${nextVal} phút`;
              totalMins += diff;
            } else {
              // Giảm dần từ hoạt động lớn nhất, giữ tối thiểu 2 phút/hoạt động
              const sortedDesc = [...timedActs].sort(
                (a, b) => parseMinutesSafe(b.time) - parseMinutesSafe(a.time)
              );
              const candidate = sortedDesc.find((a) => parseMinutesSafe(a.time) > 2);
              if (!candidate) break;
              const cur = parseMinutesSafe(candidate.time);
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
            a.name = sanitizeGrade1FiveSubjectText(String(a.name || ''), subjectCode, fixesApplied);
            a.goal = sanitizeGrade1FiveSubjectText(String(a.goal || ''), subjectCode, fixesApplied);
            a.procedure = sanitizeGrade1FiveSubjectText(String(a.procedure || ''), subjectCode, fixesApplied);
          }
        }
      }
    }
  }

  // Đồng bộ top-level fallback từ Tiết 1 sau khi đã chuẩn hóa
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
        a.name = sanitizeGrade1FiveSubjectText(String(a.name || ''), subjectCode, fixesApplied);
        a.goal = sanitizeGrade1FiveSubjectText(String(a.goal || ''), subjectCode, fixesApplied);
        a.procedure = sanitizeGrade1FiveSubjectText(String(a.procedure || ''), subjectCode, fixesApplied);
      }
    }
  }

  const cfg = GRADE1_FIVE_SUBJECTS_REGISTRY[subjectCode];
  const periodCount = Array.isArray(fullPlan.periods) ? fullPlan.periods.length : 0;
  const sgkNote = cfg.sgkSource.url
    ? lookup?.dossier?.statusReport?.sgkStatus === 'internal_repo_extracted' ||
      lookup?.dossier?.statusReport?.sgkStatus === 'sgk_sgv_cross_checked'
      ? `Đã đối chiếu SGK ${cfg.subjectName} 1`
      : `Gắn nguồn SGK chính thức ${cfg.subjectName} 1 (cần file nội bộ hoặc ảnh trang sách nếu muốn đối chiếu nguyên văn)`
    : 'SGK Giáo dục thể chất 1 đang CHỜ XÁC MINH (không dùng link 411)';

  return {
    passed: periodCount > 0 && activitiesWithChot === totalContentActivities,
    summary: `${sgkNote} • Rà soát 5 vòng: ${activitiesWithChot}/${totalContentActivities} hoạt động có câu chốt riêng • ${periodCount} tiết × 35 phút.`,
    fixesApplied,
    warnings,
  };
}

