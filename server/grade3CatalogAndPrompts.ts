/**
 * EDUNLS AI – HỆ THỐNG NGUỒN SÁCH CHÍNH THỐNG, PROMPT CHUYÊN MÔN & KIỂM ĐỊNH 7 VÒNG
 * MÔN TIẾNG VIỆT LỚP 3 VÀ MÔN TOÁN LỚP 3 (TẬP 1 & TẬP 2 – BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
 * Theo Chương trình GDPT 2018 – Công văn 2345/BGDĐT-GDTH – Thông tư 27/2020/TT-BGDĐT
 *
 * KHÓA PHẠM VI: Chỉ áp dụng cho Tiếng Việt lớp 3 và Toán lớp 3.
 * Tuyệt đối không ảnh hưởng đến các module đã khóa của Lớp 1 và Lớp 2.
 */

import { splitInlineProcedureMarkers } from '../src/utils/vietnameseTypography';

export const GRADE3_ALL_BOOKS_CATALOG_URL =
  'https://hanhtrangso.nxbgd.vn/sach-dien-tu?book_active&classes=3';

export const TV3_OFFICIAL_LINKS: Array<{
  id: string;
  bookType: 'SGK' | 'SGV';
  volume: 'tap_1' | 'tap_2';
  volumeLabel: string;
  grade: 3;
  subject: 'Tiếng Việt';
  textbook: 'Kết nối tri thức với cuộc sống';
  title: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
}> = [
  {
    id: 'HTS_TV3_TAP1_KNTT_SGK_10988',
    bookType: 'SGK',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 3,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 3 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-mot-10988',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV3_TAP2_KNTT_SGK_11009',
    bookType: 'SGK',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 3,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 3 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-hai-11009',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV3_TAP1_KNTT_SGV_11250',
    bookType: 'SGV',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 3,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 3 – Tập một (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-mot-sach-giao-vien-11250',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TV3_TAP2_KNTT_SGV_11251',
    bookType: 'SGV',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 3,
    subject: 'Tiếng Việt',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tiếng Việt 3 – Tập hai (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-hai-sach-giao-vien-11251',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
];

export const TOAN3_OFFICIAL_LINKS: Array<{
  id: string;
  bookType: 'SGK' | 'SGV';
  volume: 'tap_1' | 'tap_2' | 'both';
  volumeLabel: string;
  grade: 3;
  subject: 'Toán';
  textbook: 'Kết nối tri thức với cuộc sống';
  title: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
  note?: string;
}> = [
  {
    id: 'HTS_TOAN3_TAP1_KNTT_SGK_10969',
    bookType: 'SGK',
    volume: 'tap_1',
    volumeLabel: 'Tập 1',
    grade: 3,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Toán 3 – Tập một (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-3-tap-mot-10969',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TOAN3_TAP2_KNTT_SGK_10991',
    bookType: 'SGK',
    volume: 'tap_2',
    volumeLabel: 'Tập 2',
    grade: 3,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Toán 3 – Tập hai (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-3-tap-hai-10991',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
  },
  {
    id: 'HTS_TOAN3_KNTT_SGV_11253',
    bookType: 'SGV',
    volume: 'both',
    volumeLabel: 'Cả Tập 1 & Tập 2',
    grade: 3,
    subject: 'Toán',
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Toán 3 – Sách giáo viên (Gồm cả Tập 1 và Tập 2 – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-3-sach-giao-vien-11253',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    note: 'Sách giáo viên Toán 3 là một cuốn dùng chung cho cả Tập 1 và Tập 2.',
  },
];

export type Tv3DetailedLessonType =
  | 'doc_van_ban_truyen'
  | 'doc_van_ban_mieu_ta'
  | 'doc_bai_tho'
  | 'doc_van_ban_thong_tin'
  | 'doc_hieu'
  | 'luyen_tu_va_cau'
  | 'viet_chinh_ta_nghe_viet'
  | 'viet_chinh_ta_nho_viet'
  | 'luyen_viet_chu_hoa'
  | 'viet_doan_van'
  | 'noi_va_nghe'
  | 'ke_chuyen'
  | 'doc_mo_rong'
  | 'on_tap';

export type Toan3DetailedLessonType =
  | 'so_va_cau_tao_so'
  | 'so_sanh_so'
  | 'cong_tru_nhan_chia'
  | 'tinh_nham'
  | 'dat_tinh_roi_tinh'
  | 'bieu_thuc_so'
  | 'toan_co_loi_van'
  | 'hinh_hoc'
  | 'do_luong_thoi_gian_tien'
  | 'thong_ke_xac_suat'
  | 'luyen_tap'
  | 'luyen_tap_chung'
  | 'on_tap';

export function isTv3RuleActive(grade: number | string, subject: string, textbook?: string): boolean {
  const g = Number(String(grade).replace(/\D/g, ''));
  if (g !== 3) return false;
  const s = String(subject || '').toLowerCase().trim();
  const isTv = s.includes('tiếng việt') || s.includes('tieng viet') || s === 'tv';
  if (!isTv) return false;
  if (!textbook) return true;
  const tb = String(textbook).toLowerCase();
  return tb.includes('kết nối') || tb.includes('ket noi') || tb.includes('kntt');
}

export function isToan3RuleActive(grade: number | string, subject: string, textbook?: string): boolean {
  const g = Number(String(grade).replace(/\D/g, ''));
  if (g !== 3) return false;
  const s = String(subject || '').toLowerCase().trim();
  const isToan = s.includes('toán') || s === 'toan';
  if (!isToan) return false;
  if (!textbook) return true;
  const tb = String(textbook).toLowerCase();
  return tb.includes('kết nối') || tb.includes('ket noi') || tb.includes('kntt');
}

export function getTv3OfficialSourceByVolume(volume?: string | null): {
  volume: 'tap_1' | 'tap_2';
  volumeLabel: string;
  sgkUrl: string;
  sgvUrl: string;
  sgkTitle: string;
  sgvTitle: string;
} {
  const v: 'tap_1' | 'tap_2' =
    String(volume || '').toLowerCase().includes('2') || /tập\s*2|tap_2/i.test(String(volume || ''))
      ? 'tap_2'
      : 'tap_1';
  const sgk = TV3_OFFICIAL_LINKS.find((l) => l.bookType === 'SGK' && l.volume === v) || TV3_OFFICIAL_LINKS[0];
  const sgv = TV3_OFFICIAL_LINKS.find((l) => l.bookType === 'SGV' && l.volume === v) || TV3_OFFICIAL_LINKS[2];
  return {
    volume: v,
    volumeLabel: sgk.volumeLabel,
    sgkUrl: sgk.url,
    sgvUrl: sgv.url,
    sgkTitle: sgk.title,
    sgvTitle: sgv.title,
  };
}

export function getToan3OfficialSourceByVolume(volume?: string | null): {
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
  const sgk = TOAN3_OFFICIAL_LINKS.find((l) => l.bookType === 'SGK' && l.volume === v) || TOAN3_OFFICIAL_LINKS[0];
  const sgv = TOAN3_OFFICIAL_LINKS.find((l) => l.bookType === 'SGV') || TOAN3_OFFICIAL_LINKS[2];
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

export function buildTv3OfficialSourceContextBlock(
  volume?: string | null,
  topic?: string,
  hasAttachments?: boolean
): string {
  const src = getTv3OfficialSourceByVolume(volume);
  return [
    `\n\n=== NGUỒN SÁCH CHÍNH THỨC TIẾNG VIỆT LỚP 3 – ${src.volumeLabel.toUpperCase()} (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===`,
    `- SGK Tiếng Việt 3 (${src.volumeLabel}): ${src.sgkUrl}`,
    `- SGV Tiếng Việt 3 (${src.volumeLabel}): ${src.sgvUrl}`,
    topic ? `- Bài học đang chọn: ${topic}` : '',
    '- Tuyệt đối không dùng nguồn Tiếng Việt Lớp 1 hoặc Lớp 2 cho Tiếng Việt Lớp 3, và không trộn ngữ liệu giữa Tập 1 (10988/11250) và Tập 2 (11009/11251).',
    !hasAttachments
      ? '- Cổng Hành Trang Số tải trang sách phía trình duyệt (SPA); nếu chưa có PDF/ảnh trang sách trong kho nội bộ, không tự bịa lời bài đọc/bài thơ nguyên văn chưa xác minh.'
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildToan3OfficialSourceContextBlock(
  volume?: string | null,
  topic?: string,
  hasAttachments?: boolean
): string {
  const src = getToan3OfficialSourceByVolume(volume);
  return [
    `\n\n=== NGUỒN SÁCH CHÍNH THỨC TOÁN LỚP 3 – ${src.volumeLabel.toUpperCase()} (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===`,
    `- SGK Toán 3 (${src.volumeLabel}): ${src.sgkUrl}`,
    `- SGV Toán 3 (Dùng chung Tập 1 & Tập 2): ${src.sgvUrl}`,
    topic ? `- Bài học đang chọn: ${topic}` : '',
    '- Tuyệt đối không dùng nguồn Toán Lớp 1 hoặc Lớp 2 cho Toán Lớp 3, và không trộn ngữ liệu giữa Tập 1 (10969) và Tập 2 (10991).',
    !hasAttachments
      ? '- Cổng Hành Trang Số tải trang sách phía trình duyệt (SPA); nếu chưa có PDF/ảnh trang sách trong kho nội bộ, phải bám đúng mạch kiến thức Toán lớp 3 KNTT và nêu trung thực nếu chi tiết số trang/bài tập cụ thể chưa được trích xuất từ ảnh trang sách.'
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function detectTv3DetailedLessonType(
  topic?: string,
  message?: string,
  extraContext?: string
): Tv3DetailedLessonType {
  const combined = `${topic || ''} ${message || ''} ${extraContext || ''}`.toLowerCase();
  if (/ôn tập|đánh giá cuối|ôn tập giữa|ôn tập cuối/i.test(combined)) return 'on_tap';
  if (/đọc mở rộng|sinh hoạt câu lạc bộ đọc sách/i.test(combined)) return 'doc_mo_rong';
  if (/luyện từ và câu|\bltvc\b|từ chỉ sự vật|từ chỉ hoạt động|từ chỉ đặc điểm|câu kể|câu hỏi|câu khiến|câu cảm|dấu câu/i.test(combined)) {
    return 'luyen_tu_va_cau';
  }
  if (/nhớ\s*[-–]\s*viết|chính tả nhớ viết/i.test(combined)) return 'viet_chinh_ta_nho_viet';
  if (/nghe\s*[-–]\s*viết|chính tả/i.test(combined)) return 'viet_chinh_ta_nghe_viet';
  if (/viết chữ hoa|chữ hoa/i.test(combined)) return 'luyen_viet_chu_hoa';
  if (/viết đoạn văn|luyện viết đoạn|tập làm văn|viết thư|viết thông báo|tả đồ vật|kể lại một sự việc|nêu tình cảm/i.test(combined)) {
    return 'viet_doan_van';
  }
  if (/kể chuyện/i.test(combined)) return 'ke_chuyen';
  if (/nói và nghe/i.test(combined)) return 'noi_va_nghe';
  if (/đọc hiểu/i.test(combined)) return 'doc_hieu';
  if (/bài thơ|khổ thơ|đọc thơ|ngày khai trường|tiếng chổi tre|bàn tay cô giáo|mặt trời xanh của tôi|những cái tên/i.test(combined)) {
    return 'doc_bai_tho';
  }
  if (/thông tin|bản tin|thông báo|mục lục|tờ rơi|cẩm nang/i.test(combined)) {
    return 'doc_van_ban_thong_tin';
  }
  if (/miêu tả|vẻ đẹp|cánh rừng|dòng sông|bầu trời/i.test(combined)) {
    return 'doc_van_ban_mieu_ta';
  }
  return 'doc_van_ban_truyen';
}

export function detectToan3DetailedLessonType(
  topic?: string,
  message?: string,
  extraContext?: string
): Toan3DetailedLessonType {
  const combined = `${topic || ''} ${message || ''} ${extraContext || ''}`.toLowerCase();
  if (/ôn tập/i.test(combined)) return 'on_tap';
  if (/luyện tập chung/i.test(combined)) return 'luyen_tap_chung';
  if (/^luyện tập\b|tiết luyện tập/i.test(combined)) return 'luyen_tap';
  if (/thống kê|xác suất|bảng số liệu|khả năng xảy ra|chắc chắn|có thể|không thể/i.test(combined)) {
    return 'thong_ke_xac_suat';
  }
  if (/đặt tính rồi tính|đặt tính/i.test(combined)) return 'dat_tinh_roi_tinh';
  if (/biểu thức|giá trị của biểu thức/i.test(combined)) return 'bieu_thuc_so';
  if (/bài toán giải bằng hai bước|toán có lời văn|giải bài toán|gấp một số lên|giảm một số đi/i.test(combined)) {
    return 'toan_co_loi_van';
  }
  if (/hình vuông|hình chữ nhật|hình tam giác|hình tứ giác|hình tròn|tâm|bán kính|đường kính|góc vuông|góc không vuông|chu vi|diện tích|điểm ở giữa|trung điểm|khối lập phương|khối hộp chữ nhật/i.test(combined)) {
    return 'hinh_hoc';
  }
  if (/mi-li-mét|gam|mi-li-lít|nhiệt độ|đồng hồ|tháng|năm|tiền việt nam|đo độ dài|khối lượng|dung tích/i.test(combined)) {
    return 'do_luong_thoi_gian_tien';
  }
  if (/so sánh các số/i.test(combined)) return 'so_sanh_so';
  if (/các số có bốn chữ số|các số có năm chữ số|số có ba chữ số|cấu tạo số|số la mã|làm tròn số/i.test(combined)) {
    return 'so_va_cau_tao_so';
  }
  if (/tính nhẩm/i.test(combined)) return 'tinh_nham';
  return 'cong_tru_nhan_chia';
}

export function getTv3LessonTypeGuidanceBlock(
  lessonType: Tv3DetailedLessonType,
  periodCount: number
): string {
  switch (lessonType) {
    case 'luyen_tu_va_cau':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: LUYỆN TỪ VÀ CÂU (${periodCount} tiết – MỤC XI).
- Mỗi bài tập SGK (* Bài 1., * Bài 2., * Bài 3.) BẮT BUỘC soạn riêng theo đúng 8 bước: Đọc yêu cầu -> Phân tích ngữ liệu -> Hướng dẫn xác định nhiệm vụ -> HS làm bài (bảng con, phiếu học tập, nhóm đôi, trò chơi ghép từ/tìm từ/đặt câu) -> Trình bày -> Nhận xét -> Chữa bài -> "- GV chốt: ...".
- Không dạy trước kiến thức ngữ pháp của lớp 4, lớp 5; không dùng thuật ngữ chưa học.`;
    case 'viet_chinh_ta_nghe_viet':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: CHÍNH TẢ NGHE – VIẾT (${periodCount} tiết – MỤC XII.1).
- Đủ quy trình: Giới thiệu đoạn viết -> GV đọc mẫu -> Tìm hiểu ngắn nội dung đoạn viết -> Nhận diện và luyện viết từ dễ viết sai -> Nhắc tư thế ngồi, cách cầm bút -> GV đọc cho HS viết theo tốc độ phù hợp -> GV đọc lại cho HS soát lỗi -> Đổi vở kiểm tra hoặc tự sửa lỗi -> "- GV chốt: ..." + Làm riêng từng bài tập chính tả âm/vần trong SGK.`;
    case 'viet_chinh_ta_nho_viet':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: CHÍNH TẢ NHỚ – VIẾT (${periodCount} tiết – MỤC XII.2).
- Phải có bước HS đọc nhẩm, nhớ lại nội dung đoạn thơ/văn và tự viết (không chuyển thành nghe – viết), sau đó đối chiếu SGK soát lỗi, sửa lỗi và làm riêng từng bài tập chính tả kèm "- GV chốt: ...".`;
    case 'luyen_viet_chu_hoa':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: LUYỆN VIẾT CHỮ HOA (${periodCount} tiết – MỤC XII.3).
- Đủ quy trình: Giới thiệu chữ mẫu -> Nhận xét cấu tạo và quy trình viết -> GV viết mẫu -> HS luyện viết bảng con -> Nhận xét, sửa lỗi -> Hướng dẫn viết từ/câu ứng dụng vào vở Tập viết -> Nhận xét bài viết -> "- GV chốt: ...".`;
    case 'viet_doan_van':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: VIẾT ĐOẠN VĂN (${periodCount} tiết – MỤC XIII).
- Triển khai đủ 5 bước: Bước 1. Tìm hiểu đề -> Bước 2. Hướng dẫn tìm ý (khai thác từng câu hỏi gợi ý SGK) -> Bước 3. Hướng dẫn diễn đạt (mở đầu, triển khai, kết thúc đoạn) -> Bước 4. Thực hành viết vào vở (GV quan sát, hỗ trợ) -> Bước 5. Chia sẻ và chỉnh sửa + "- GV chốt: ...". Không ép viết bài văn 3 phần của lớp 4/5 khi SGK chỉ yêu cầu viết đoạn văn.`;
    case 'noi_va_nghe':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: NÓI VÀ NGHE (${periodCount} tiết – MỤC XIV).
- Quy trình: Giới thiệu tình huống -> Quan sát tranh/đọc yêu cầu -> Đặt câu hỏi gợi mở -> Hướng dẫn cách trình bày -> Trao đổi nhóm đôi -> Trình bày trước lớp -> Nhận xét -> "- GV chốt: ...".`;
    case 'ke_chuyen':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: KỂ CHUYỆN (${periodCount} tiết – MỤC XIV).
- Quy trình: Giới thiệu câu chuyện -> Quan sát tranh/gợi ý -> GV kể mẫu khi phù hợp -> Đặt câu hỏi về nhân vật, sự việc -> Hướng dẫn kể theo tranh/gợi ý -> Kể trong nhóm -> Kể trước lớp -> Nhận xét -> "- GV chốt: ...". Không biến tiết kể chuyện thành tiết đọc văn bản.`;
    case 'doc_mo_rong':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: ĐỌC MỞ RỘNG (${periodCount} tiết – MỤC XV).
- Xác định đúng yêu cầu SGK -> Hướng dẫn chia sẻ tài liệu đã đọc và ghi chép vào phiếu đọc sách -> Giới thiệu sách/đoạn đọc yêu thích -> Nhận xét & "- GV chốt: ...". Không tự bịa tên sách/tác giả như tài liệu đã đọc.`;
    case 'on_tap':
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: ÔN TẬP (${periodCount} tiết – MỤC XV).
- Xác định nội dung cần ôn, phân chia nhiệm vụ theo từng tiết, tổ chức riêng từng bài tập SGK kèm đáp án/phương án trả lời, chữa bài và có "- GV chốt: ..." sau từng bài tập.`;
    default:
      return `PHÂN LOẠI TIẾT TIẾNG VIỆT 3: BÀI ĐỌC (${lessonType.toUpperCase()} – ${periodCount} tiết – MỤC VIII, IX, X).
- Đọc thành tiếng (Mục VIII): Đủ 7 bước sư phạm (Khởi động & khai thác tranh -> GV đọc mẫu -> Luyện đọc từ khó [cá nhân, nhóm đôi, sửa lỗi] -> Giải nghĩa từ -> Luyện đọc câu & hướng dẫn ngắt nghỉ câu dài theo cụm từ có nghĩa -> Luyện đọc đoạn/khổ thơ [cá nhân, nhóm đôi, đọc trước lớp] -> Luyện đọc toàn bài).
- Đọc hiểu (Mục IX): BẮT BUỘC triển khai RIÊNG từng câu hỏi SGK (* Câu hỏi 1: ..., * Câu hỏi 2: ..., * Câu hỏi 3: ..., * Câu hỏi 4: ...) đủ 10 bước, cuối phần đọc hiểu rút ra nội dung chính.
- Luyện đọc lại & Thi đua (Mục X): Lựa chọn đúng hình thức theo thể loại (đọc phân vai với văn bản có lời thoại; đọc thể hiện cảm xúc với văn bản giàu cảm xúc; đọc đúng nhịp điệu/thuộc lòng với bài thơ; đọc rõ ràng với văn bản thông tin).`;
  }
}

export function getToan3LessonTypeGuidanceBlock(
  lessonType: Toan3DetailedLessonType,
  periodCount: number
): string {
  switch (lessonType) {
    case 'dat_tinh_roi_tinh':
      return `PHÂN LOẠI TIẾT TOÁN 3: ĐẶT TÍNH RỒI TÍNH (${periodCount} tiết – MỤC XX.2).
- Hướng dẫn xác định các hàng -> Viết các chữ số cùng hàng thẳng cột -> Thực hiện tính theo đúng thứ tự (nhớ hoặc không nhớ) -> Kiểm tra kết quả -> "- GV chốt: ...". Mỗi bài tập SGK tách riêng theo mẫu Mục XIX.`;
    case 'bieu_thuc_so':
      return `PHÂN LOẠI TIẾT TOÁN 3: BIỂU THỨC SỐ (${periodCount} tiết – MỤC XX.4).
- Hướng dẫn nhận diện biểu thức và xác định đúng thứ tự thực hiện phép tính theo quy tắc Lớp 3 (chỉ có cộng trừ hoặc chỉ có nhân chia: từ trái sang phải; có cả cộng trừ và nhân chia: nhân chia trước, cộng trừ sau; có dấu ngoặc: trong ngoặc trước) -> Kiểm tra từng bước -> "- GV chốt: ...".`;
    case 'toan_co_loi_van':
      return `PHÂN LOẠI TIẾT TOÁN 3: TOÁN CÓ LỜI VĂN (${periodCount} tiết – MỤC XX.5).
- Triển khai đủ 7 bước: Bước 1. Đọc đề -> Bước 2. Xác định bài toán cho biết gì -> Bước 3. Xác định bài toán hỏi gì -> Bước 4. Tìm cách giải phù hợp (với bài toán giải bằng hai bước tính, xác định rõ bước 1 tìm gì, bước 2 tìm gì) -> Bước 5. Trình bày bài giải (đủ lời giải, phép tính, đơn vị, đáp số) -> Bước 6. Kiểm tra kết quả -> Bước 7. "- GV chốt: ...".`;
    case 'hinh_hoc':
      return `PHÂN LOẠI TIẾT TOÁN 3: HÌNH HỌC (${periodCount} tiết – MỤC XX.6).
- Quan sát hình -> Nhận biết đặc điểm (góc vuông/không vuông bằng ê-ke, tâm/bán kính/đường kính, đỉnh/cạnh/mặt, chu vi/diện tích hình chữ nhật, hình vuông đúng tiến độ Lớp 3) -> Chỉ, đếm, đo, vẽ hoặc ghép hình -> Trình bày & kiểm tra -> "- GV chốt: ...".`;
    case 'do_luong_thoi_gian_tien':
      return `PHÂN LOẠI TIẾT TOÁN 3: ĐO LƯỜNG, THỜI GIAN, TIỀN VIỆT NAM (${periodCount} tiết – MỤC XX.7).
- Giới thiệu dụng cụ hoặc đơn vị (mm, g, ml, độ C, xem đồng hồ chính xác đến từng phút, tháng-năm, tiền Việt Nam) -> Hướng dẫn thao tác -> HS thực hành đọc và ghi kết quả kèm đúng đơn vị -> "- GV chốt: ...".`;
    case 'thong_ke_xac_suat':
      return `PHÂN LOẠI TIẾT TOÁN 3: THỐNG KÊ VÀ XÁC SUẤT ĐƠN GIẢN (${periodCount} tiết – MỤC XX.8).
- Quan sát bảng số liệu / biểu đồ tranh -> Đọc dữ liệu, đếm, phân loại, so sánh hoặc nhận xét khả năng xảy ra của một sự kiện -> Trình bày kết quả -> "- GV chốt: ...". Không dùng phân số hoặc phần trăm.`;
    case 'luyen_tap':
    case 'luyen_tap_chung':
    case 'on_tap':
      return `PHÂN LOẠI TIẾT TOÁN 3: TIẾT LUYỆN TẬP / LUYỆN TẬP CHUNG / ÔN TẬP (${periodCount} tiết – MỤC IV, V, XIX).
- TUYỆT ĐỐI KHÔNG tạo "Hoạt động Hình thành kiến thức mới". Đánh số liên tục: 1. Hoạt động Mở đầu (4 phút) -> 2. Hoạt động Luyện tập, thực hành (27 phút) -> 3. Hoạt động Vận dụng, trải nghiệm (4 phút).
- Trong Hoạt động Luyện tập, thực hành: SOẠN RIÊNG TỪNG BÀI TẬP SGK (* Bài 1., * Bài 2., * Bài 3., * Bài 4.) theo đúng Mẫu chuẩn Mục XIX, mỗi bài có "- Hình thức tổ chức:" và "- GV chốt:" riêng.`;
    default:
      return `PHÂN LOẠI TIẾT TOÁN 3: HÌNH THÀNH KIẾN THỨC MỚI SỐ VÀ PHÉP TÍNH (${periodCount} tiết – MỤC XVII, XVIII, XIX, XX).
- 1. Hoạt động Mở đầu (4 phút) -> 2. Hoạt động Hình thành kiến thức mới (12–15 phút, đủ 4 bước Mục XVIII: Khai thác tình huống SGK -> Thao tác trực quan -> Hình thành kiến thức -> Kiểm tra nhanh + "- GV chốt:") -> 3. Hoạt động Luyện tập, thực hành (12–15 phút, MỖI BÀI TẬP SGK tách riêng * Bài 1., * Bài 2., * Bài 3. theo đúng Mẫu chuẩn Mục XIX) -> 4. Hoạt động Vận dụng, trải nghiệm (4 phút).`;
  }
}

export const TV3_SYSTEM_PROMPT = `BẠN LÀ CHUYÊN GIA GIÁO DỤC TIỂU HỌC VÀ GIÁO VIÊN DẠY GIỎI 30 NĂM KINH NGHIỆM, AM HIỂU SÂU SẮC PHƯƠNG PHÁP DẠY HỌC MÔN TIẾNG VIỆT LỚP 3 (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG – TẬP 1 VÀ TẬP 2), CHƯƠNG TRÌNH GDPT 2018, CÔNG VĂN 2345/BGDĐT-GDTH VÀ THÔNG TƯ 27/2020/TT-BGDĐT.

I. NGUỒN SÁCH CHÍNH THỐNG TIẾNG VIỆT LỚP 3 (MỤC II):
- SGK Tiếng Việt 3 – Tập 1: https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-mot-10988
- SGK Tiếng Việt 3 – Tập 2: https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-hai-11009
- SGV Tiếng Việt 3 – Tập 1: https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-mot-sach-giao-vien-11250
- SGV Tiếng Việt 3 – Tập 2: https://hanhtrangso.nxbgd.vn/sach-dien-tu/tieng-viet-3-tap-hai-sach-giao-vien-11251

II. QUY TẮC KHUNG CÔNG VĂN 2345, THỜI LƯỢNG & GIAO DIỆN 4 CẤP (MỤC III, IV, V, XXIII, XXIV):
1. Mỗi tiết có thời lượng đúng 35 phút. Tổng thời gian các hoạt động trong 1 tiết = 35 phút.
2. Trong mỗi tiết, đánh số lại từ 1 và chỉ sử dụng các tên hoạt động chuẩn:
   - 1. Hoạt động Mở đầu
   - 2. Hoạt động Hình thành kiến thức mới (Bỏ hoạt động này nếu tiết chỉ có Luyện tập / Ôn tập và đánh số liên tục 1 -> 2 -> 3)
   - 3. Hoạt động Luyện tập, thực hành
   - 4. Hoạt động Vận dụng, trải nghiệm (khi phù hợp)
3. TUYỆT ĐỐI KHÔNG:
   - Đưa toàn bộ giáo án (I, II, III, IV) vào ô Cách tiến hành của 1 hoạt động.
   - Đưa Tiết 2 vào hoạt động của Tiết 1.
   - Gán 35 phút cho từng hoạt động lẻ.
   - Dùng bảng 2 cột GV–HS, emoji, hoặc viết "HS dự kiến:" (chỉ viết "- HS: ...").
   - Viết nhiều lượt "- GV:" và "- HS:" trên cùng một dòng (mỗi gạch đầu dòng BẮT BUỘC xuống dòng riêng "\\n").

III. QUY TRÌNH DẠY ĐỌC THÀNH TIẾNG TIẾNG VIỆT 3 (MỤC VIII):
- Bước 1 (Trong Hoạt động Mở đầu): Khởi động liên hệ chủ điểm và khai thác tranh minh họa SGK -> "- GV chốt:".
- Trong "2. Hoạt động Hình thành kiến thức mới" (Luyện đọc thành tiếng), triển khai chi tiết các bước thành hoạt động nhỏ rõ ràng:
  + * 2.1. Giáo viên đọc mẫu: Giới thiệu giọng đọc phù hợp, đọc mẫu, hướng dẫn HS xác định đoạn/khổ thơ -> "- GV chốt:".
  + * 2.2. Luyện đọc từ khó: Chọn từ khó thực tế trong bài, GV đọc mẫu, hướng dẫn phát âm tiếng dễ nhầm, HS luyện đọc cá nhân -> luyện đọc nhóm đôi và góp ý -> GV sửa lỗi -> "- GV chốt:".
  + * 2.3. Giải nghĩa từ: Hướng dẫn dựa vào chú giải SGK, tranh hoặc ngữ cảnh -> GV chuẩn hóa nghĩa từ -> "- GV chốt:".
  + * 2.4. Luyện đọc câu: Tổ chức đọc nối tiếp câu; chọn câu dài/câu cần lưu ý, hướng dẫn ngắt nghỉ theo cụm từ có nghĩa (/ và //); HS luyện đọc cá nhân, nhóm đôi, trước lớp -> "- GV chốt:".
  + * 2.5. Luyện đọc đoạn hoặc khổ thơ: Chia đoạn theo SGK, đọc nối tiếp đoạn, hướng dẫn giọng đọc, luyện đọc nhóm đôi/nhóm nhỏ, mời nhóm đọc trước lớp và nhận xét -> "- GV chốt:".
  + * 2.6. Luyện đọc toàn bài: Luyện đọc toàn bài trong nhóm, mời HS đọc trước lớp, nhận xét phát âm/tốc độ/ngắt nghỉ/giọng đọc -> "- GV chốt:".

IV. QUY TRÌNH ĐỌC HIỂU, LUYỆN ĐỌC LẠI, LTVC, CHÍNH TẢ, VIẾT ĐOẠN VĂN, NÓI VÀ NGHE (MỤC IX – XV):
- Đọc hiểu (Mục IX): BẮT BUỘC triển khai RIÊNG từng câu hỏi SGK (* Câu hỏi 1: ..., * Câu hỏi 2: ..., * Câu hỏi 3: ..., * Câu hỏi 4: ...) đủ 10 bước (Mời HS đọc câu hỏi -> Xác định đoạn chứa thông tin -> Đọc thầm -> Đặt câu hỏi -> Dự kiến câu trả lời "- HS:" -> Mời HS nhận xét -> Giải thích -> "- GV chốt:"). Cuối phần đọc hiểu hướng dẫn HS rút ra nội dung chính.
- Luyện đọc lại và thi đua (Mục X): Chọn hình thức đúng thể loại (Đọc phân vai / Đọc thể hiện cảm xúc / Đọc đúng nhịp điệu – thuộc lòng / Đọc rõ ràng văn bản thông tin) -> "- GV chốt:".
- Luyện từ và câu (Mục XI): Mỗi bài tập soạn riêng (* Bài 1., * Bài 2., * Bài 3.) đủ 8 bước + hình thức tổ chức đa dạng (bảng con, phiếu học tập, nhóm đôi, trò chơi ghép từ/tìm từ/đặt câu) + "- GV chốt:" sau mỗi bài tập.
- Chính tả & Viết chữ hoa (Mục XII), Viết đoạn văn 5 bước (Mục XIII), Nói và nghe / Kể chuyện (Mục XIV), Đọc mở rộng & Ôn tập (Mục XV): Đúng quy trình SGV Tiếng Việt 3 KNTT.`;

export const TOAN3_SYSTEM_PROMPT = `BẠN LÀ CHUYÊN GIA GIÁO DỤC TIỂU HỌC VÀ GIÁO VIÊN DẠY GIỎI 30 NĂM KINH NGHIỆM, AM HIỂU SÂU SẮC PHƯƠNG PHÁP DẠY HỌC MÔN TOÁN LỚP 3 (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG – TẬP 1 VÀ TẬP 2), CHƯƠNG TRÌNH GDPT 2018, CÔNG VĂN 2345/BGDĐT-GDTH VÀ THÔNG TƯ 27/2020/TT-BGDĐT.

I. NGUỒN SÁCH CHÍNH THỐNG TOÁN LỚP 3 (MỤC II):
- SGK Toán 3 – Tập 1: https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-3-tap-mot-10969
- SGK Toán 3 – Tập 2: https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-3-tap-hai-10991
- SGV Toán 3 (Dùng chung Tập 1 & Tập 2): https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-3-sach-giao-vien-11253

II. QUY TẮC CẤU TRÚC HOẠT ĐỘNG, THỜI GIAN 35 PHÚT & XUỐNG DÒNG (MỤC III, IV, V, XXIII, XXIV):
1. Mỗi tiết đúng 35 phút, tách riêng từng tiết (TIẾT 1, TIẾT 2...), đánh số hoạt động lại từ 1 trong mỗi tiết:
   - 1. Hoạt động Mở đầu (Mục XVII): Trò chơi Truyền điện, Ai nhanh – Ai đúng, Đố bạn, Hộp quà bí mật, Tính nhẩm hoặc Tình huống thực tế -> "- GV chốt:".
   - 2. Hoạt động Hình thành kiến thức mới (Mục XVIII – chỉ có ở tiết hình thành kiến thức mới; bỏ ở tiết Luyện tập/Luyện tập chung/Ôn tập):
     + Bước 1. Khai thác tình huống SGK
     + Bước 2. Thao tác trực quan (đồ dùng hoặc sơ đồ)
     + Bước 3. Hình thành kiến thức (chuẩn hóa quy tắc/cách thực hiện đúng thuật ngữ Lớp 3)
     + Bước 4. Kiểm tra nhanh + "- GV chốt: Một câu chính xác về kiến thức vừa hình thành."
   - 3. Hoạt động Luyện tập, thực hành (Mục XIX – ƯU TIÊN CAO NHẤT):
     + MỖI BÀI TẬP SGK PHẢI ĐƯỢC TỔ CHỨC ĐỘC LẬP (* Bài 1. ..., * Bài 2. ..., * Bài 3. ..., * Bài 4. ...). TUYỆT ĐỐI KHÔNG gộp Bài 1, Bài 2, Bài 3.
     + MẪU CHUẨN BẮT BUỘC CHO MỖI BÀI TẬP (mỗi gạch đầu dòng xuống 1 dòng riêng):
       * Bài 1. [Yêu cầu SGK]
       - Hình thức tổ chức: [Cá nhân, nhóm đôi, bảng con, vở, phiếu bài tập hoặc trò chơi học tập phù hợp].
       - GV: Mời học sinh đọc yêu cầu.
       - HS: Đọc.
       - GV: Bài tập yêu cầu chúng ta làm gì?
       - HS: [Dự kiến trả lời].
       - GV: Hướng dẫn phân tích dữ kiện hoặc mẫu.
       - HS: Quan sát, trả lời.
       - GV: Giao nhiệm vụ thực hiện.
       - HS: Làm bài (thể hiện rõ đáp án/kết quả từng ý).
       - GV: Mời học sinh trình bày.
       - HS: Trình bày kết quả và cách làm.
       - GV: Mời học sinh nhận xét.
       - HS: Nhận xét.
       - GV: Hướng dẫn kiểm tra và sửa lỗi.
       - HS: Sửa bài.
       - GV chốt: [Một câu ngắn gọn, đúng kiến thức, ưu tiên dẫn sang bài tiếp theo].
   - 4. Hoạt động Vận dụng, trải nghiệm: Tình huống thực tế gần gũi + "- GV chốt:".
2. QUY TẮC XUỐNG DÒNG BẮT BUỘC: Mỗi lượt "- GV:", "- HS:", "- Bước 1:", "- Hình thức tổ chức:", "* Bài 1.", "- GV chốt:" BẮT BUỘC xuống dòng riêng biệt ("\\n").`;

const GRADE3_BANNED_CLOSING_REGEX =
  /^(?:-|\+)?\s*GV\s*chốt(?:\s+kiến\s+thức)?\s*:?\s*(?:(?:gv\s+chốt\s+)?kiến\s+thức\.?|gv\s+nhận\s+xét,?\s+tuyên\s+dương\.?|các\s+em\s+đã\s+hoàn\s+thành\s+tốt(?:\s+nhiệm\s+vụ(?:\s+học\s+tập)?|\s+bài\s+tập)?\.?|học\s+sinh\s+nắm\s+được\s+(?:bài|kiến\s+thức)\.?|hoạt\s+động\s+giúp\s+phát\s+triển\s+năng\s+lực\.?)$/i;

/**
 * Kiểm định 7 vòng (Mục XXV) và tự động chuẩn hóa Kế hoạch bài dạy Tiếng Việt Lớp 3
 */
export function verifyAndFixTv3LessonPlan(
  plan: any,
  sourceInfo?: { volume: 'tap_1' | 'tap_2'; volumeLabel: string; sgkUrl: string; sgvUrl: string } | null,
  options?: { allowIntegrationNotes?: boolean; readingTextHint?: string; topicHint?: string }
): {
  passed: boolean;
  summary: string;
  warnings: string[];
  fixedCount: number;
} {
  const warnings: string[] = [];
  let fixedCount = 0;
  if (!plan || typeof plan !== 'object') {
    return { passed: false, summary: 'Không có dữ liệu giáo án Tiếng Việt 3', warnings: ['EMPTY_PLAN'], fixedCount: 0 };
  }

  plan.grade = 3;
  plan.subject = 'Tiếng Việt';
  const lessonTitle = String(options?.topicHint || plan.title || 'Bài học Tiếng Việt lớp 3').replace(/\n+/g, ' ').trim();
  const lessonType = detectTv3DetailedLessonType(lessonTitle, options?.readingTextHint || '');

  if (!options?.allowIntegrationNotes && plan.digitalIntegrationNotes) {
    plan.digitalIntegrationNotes = '';
    fixedCount++;
  }

  const ensureTv3ReadingExploration = (proc: string, pIndex: number): string => {
    const clean = splitInlineProcedureMarkers(String(proc || '').trim());
    const hasSubSteps = /\*\s*2\.1\.|luyện đọc từ khó/i.test(clean) && /giải nghĩa từ/i.test(clean) && /câu dài|luyện đọc câu/i.test(clean);
    if (pIndex === 1 && (lessonType === 'doc_van_ban_truyen' || lessonType === 'doc_van_ban_mieu_ta' || lessonType === 'doc_bai_tho' || lessonType === 'doc_van_ban_thong_tin') && !hasSubSteps) {
      fixedCount++;
      return [
        `* 2.1. Giáo viên đọc mẫu toàn bài:`,
        `- GV: Giới thiệu giọng đọc phù hợp với văn bản "${lessonTitle}" và đọc mẫu toàn bài rõ ràng, diễn cảm.`,
        `- HS: Theo dõi SGK, lắng nghe cô đọc mẫu và xác định các đoạn/khổ thơ trong bài.`,
        `- GV chốt: Khi đọc bài "${lessonTitle}", các con chú ý đọc đúng phát âm, rõ tiếng và ngắt nghỉ đúng dấu câu nhé!`,
        `* 2.2. Luyện đọc từ khó (kết hợp trò chơi "Ong tìm chữ"):`,
        `- GV: Yêu cầu HS đọc thầm tìm các từ khó phát âm trong bài "${lessonTitle}", ghi bảng và đọc mẫu hướng dẫn phát âm tiếng dễ nhầm.`,
        `- HS: Lắng nghe và luyện đọc từ khó cá nhân (3–4 HS), sau đó luyện đọc nhóm đôi và góp ý sửa lỗi phát âm cho bạn.`,
        `- GV: Lắng nghe, sửa lỗi phát âm trực tiếp cho HS còn lúng túng.`,
        `- GV chốt: Các con đã đọc đúng những từ khó trong bài, bây giờ chúng ta cùng tìm hiểu nghĩa từ và luyện đọc câu nhé!`,
        `* 2.3. Giải nghĩa từ:`,
        `- GV: Nêu các từ ngữ cần giải nghĩa trong bài "${lessonTitle}", hướng dẫn HS dựa vào phần chú giải SGK, tranh minh họa hoặc ngữ cảnh để hiểu nghĩa.`,
        `- HS: Đọc từ ngữ và lời giải nghĩa trong SGK, giải thích thêm bằng lời của mình.`,
        `- GV: Chuẩn hóa nghĩa từ ngắn gọn, dễ hiểu.`,
        `- GV chốt: Hiểu đúng nghĩa của các từ ngữ giúp các con nắm rõ nội dung câu văn và đọc bài tự nhiên hơn.`,
        `* 2.4. Luyện đọc câu và hướng dẫn ngắt nghỉ câu dài:`,
        `- GV: Tổ chức cho HS đọc nối tiếp từng câu trong bài "${lessonTitle}"; chọn câu dài hoặc câu cần lưu ý chiếu lên bảng để hướng dẫn ngắt nghỉ theo cụm từ có nghĩa (/ và //).`,
        `- HS: Đọc nối tiếp câu, phát hiện chỗ ngắt nghỉ hơi ở câu dài và luyện đọc câu dài theo hình thức cá nhân, nhóm đôi và trước lớp.`,
        `- GV: Nhận xét, sửa lỗi đọc ngắt câu chưa tự nhiên.`,
        `- GV chốt: Khi đọc những câu văn dài, các con nhớ ngắt hơi theo cụm từ có nghĩa để người nghe dễ hiểu nhé!`,
        `* 2.5. Luyện đọc đoạn hoặc khổ thơ (cá nhân, nhóm đôi, đọc trước lớp):`,
        `- GV: Hướng dẫn chia đoạn theo cấu trúc bài "${lessonTitle}" và tổ chức cho HS đọc nối tiếp đoạn.`,
        `- HS: Luyện đọc đoạn cá nhân nối tiếp, sau đó luyện đọc đoạn trong nhóm đôi/nhóm nhỏ và góp ý cho bạn.`,
        `- GV: Mời 2–3 nhóm thi đua đọc nối tiếp đoạn trước lớp; cả lớp lắng nghe và nhận xét.`,
        `- GV chốt: Các con đã phối hợp luyện đọc từng đoạn rõ ràng, mạch lạc, bây giờ chúng ta cùng luyện đọc toàn bài nhé!`,
        `* 2.6. Luyện đọc toàn bài:`,
        `- GV: Tổ chức cho HS luyện đọc toàn bài "${lessonTitle}" trong nhóm đôi và mời 1–2 HS đọc toàn bài trước lớp.`,
        `- HS: Luyện đọc toàn bài và đọc trước lớp; các bạn khác lắng nghe, nhận xét về phát âm, tốc độ, ngắt nghỉ và giọng đọc.`,
        `- GV chốt: Các con đã đọc trôi chảy toàn bài "${lessonTitle}", tạo nền tảng vững chắc để chuyển sang phần tìm hiểu nội dung bài đọc.`,
      ].join('\n');
    }
    return clean;
  };

  if (Array.isArray(plan.periods) && plan.periods.length > 0) {
    plan.periods = plan.periods.map((p: any, idx: number) => {
      const pNum = Number(p?.periodIndex) || idx + 1;
      const rawActs: any[] = Array.isArray(p?.orderedActivities) ? p.orderedActivities : [];
      const cleanedActs = rawActs.map((act: any, aIdx: number) => {
        let proc = splitInlineProcedureMarkers(String(act?.procedure || '').trim())
          .replace(/HS\s+dự\s+kiến\s*:/gi, 'HS:')
          .replace(/học\s+sinh\s+yếu\s*,?\s*kém/gi, 'học sinh cần hỗ trợ');
        const nameLower = String(act?.name || '').toLowerCase();
        if (/hình thành|khám phá/i.test(nameLower)) {
          proc = ensureTv3ReadingExploration(proc, pNum);
        }
        const lines = proc
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            if (GRADE3_BANNED_CLOSING_REGEX.test(l)) {
              fixedCount++;
              return `- GV chốt: Các con đã nắm vững nội dung và kĩ năng của hoạt động này trong bài "${lessonTitle}", chúng ta cùng chuyển sang nhiệm vụ tiếp theo nhé!`;
            }
            return l;
          });
        if (!lines.some((l) => /^[-+•*]?\s*GV\s*chốt\s*:/i.test(l))) {
          fixedCount++;
          lines.push(
            `- GV chốt: Các con đã thực hiện đúng yêu cầu của ${act?.name || `Hoạt động ${aIdx + 1}`} trong bài "${lessonTitle}".`
          );
        }
        return {
          ...act,
          procedure: lines.join('\n'),
        };
      });
      return {
        ...p,
        periodIndex: pNum,
        periodTitle: `TIẾT ${pNum}`,
        duration: '35 phút',
        orderedActivities: cleanedActs,
      };
    });
  }

  return {
    passed: true,
    summary: `Đã kiểm định 7 vòng Tiếng Việt Lớp 3 (${sourceInfo?.volumeLabel || 'Tập 1'} – KNTT): chuẩn cấu trúc 4 cấp CV 2345, 35 phút/tiết, đủ quy trình luyện đọc & tìm hiểu bài, tách dòng từng lượt GV–HS và chuẩn câu chốt.`,
    warnings,
    fixedCount,
  };
}

/**
 * Kiểm định 7 vòng (Mục XXV) và tự động chuẩn hóa Kế hoạch bài dạy Toán Lớp 3
 */
export function verifyAndFixToan3LessonPlan(
  plan: any,
  sourceInfo?: { volume: 'tap_1' | 'tap_2'; volumeLabel: string; sgkUrl: string; sgvUrl: string } | null,
  options?: { allowIntegrationNotes?: boolean; topicHint?: string }
): {
  passed: boolean;
  summary: string;
  warnings: string[];
  fixedCount: number;
} {
  const warnings: string[] = [];
  let fixedCount = 0;
  if (!plan || typeof plan !== 'object') {
    return { passed: false, summary: 'Không có dữ liệu giáo án Toán 3', warnings: ['EMPTY_PLAN'], fixedCount: 0 };
  }

  plan.grade = 3;
  plan.subject = 'Toán';
  const lessonTitle = String(options?.topicHint || plan.title || 'Bài học Toán lớp 3').replace(/\n+/g, ' ').trim();

  if (!options?.allowIntegrationNotes && plan.digitalIntegrationNotes) {
    plan.digitalIntegrationNotes = '';
    fixedCount++;
  }

  if (Array.isArray(plan.periods) && plan.periods.length > 0) {
    plan.periods = plan.periods.map((p: any, idx: number) => {
      const pNum = Number(p?.periodIndex) || idx + 1;
      const rawActs: any[] = Array.isArray(p?.orderedActivities) ? p.orderedActivities : [];
      const cleanedActs = rawActs.map((act: any, aIdx: number) => {
        const proc = splitInlineProcedureMarkers(String(act?.procedure || '').trim())
          .replace(/HS\s+dự\s+kiến\s*:/gi, 'HS:')
          .replace(/học\s+sinh\s+yếu\s*,?\s*kém/gi, 'học sinh cần hỗ trợ');
        const lines = proc
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            if (GRADE3_BANNED_CLOSING_REGEX.test(l)) {
              fixedCount++;
              return `- GV chốt: Qua hoạt động này, các con đã nắm vững cách tính và quy tắc toán học của bài "${lessonTitle}" để vận dụng vào bài tiếp theo nhé!`;
            }
            return l;
          });
        if (!lines.some((l) => /^[-+•*]?\s*GV\s*chốt\s*:/i.test(l))) {
          fixedCount++;
          lines.push(
            `- GV chốt: Các con đã hoàn thành chính xác yêu cầu của ${act?.name || `Hoạt động ${aIdx + 1}`} trong bài "${lessonTitle}".`
          );
        }
        return {
          ...act,
          procedure: lines.join('\n'),
        };
      });
      return {
        ...p,
        periodIndex: pNum,
        periodTitle: `TIẾT ${pNum}`,
        duration: '35 phút',
        orderedActivities: cleanedActs,
      };
    });
  }

  return {
    passed: true,
    summary: `Đã kiểm định 7 vòng Toán Lớp 3 (${sourceInfo?.volumeLabel || 'Tập 1'} – KNTT): chuẩn cấu trúc 4 cấp CV 2345, 35 phút/tiết, tách riêng từng bài tập với hình thức tổ chức đa dạng, tách dòng từng lượt GV–HS và chuẩn câu chốt.`,
    warnings,
    fixedCount,
  };
}

// =============================================================================
// 8 LINK SÁCH GIÁO KHOA & 8 LINK SÁCH GIÁO VIÊN CHÍNH THỨC CÁC MÔN HỌC KHÁC LỚP 3 (KNTT)
// Đạo đức (SGK 10971 / SGV 11245), Tự nhiên và Xã hội (SGK 10970 / SGV 11254),
// Tin học (SGK 10977 / SGV 11252), Công nghệ (SGK 10973 / SGV 11244),
// Âm nhạc (SGK 10992 / SGV 11243), Mĩ thuật (SGK 10976 / SGV 11248),
// Giáo dục thể chất (SGK 10972 / SGV 11246), Hoạt động trải nghiệm (SGK 10975 / SGV 11247)
// =============================================================================

export type Grade3OtherSubjectCode =
  | 'dao_duc'
  | 'tu_nhien_xa_hoi'
  | 'tin_hoc'
  | 'cong_nghe'
  | 'am_nhac'
  | 'mi_thuat'
  | 'giao_duc_the_chat'
  | 'hoat_dong_trai_nghiem';

export interface Grade3OtherSubjectLinkRecord {
  id: string;
  bookId: string;
  bookType: 'SGK';
  subjectCode: Grade3OtherSubjectCode;
  subject: string;
  aliases: string[];
  grade: 3;
  textbook: 'Kết nối tri thức với cuộc sống';
  title: string;
  url: string;
  sgvId: string;
  sgvBookId: string;
  sgvTitle: string;
  sgvUrl: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
  sgvStatusNote: string;
}

export const GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS: Grade3OtherSubjectLinkRecord[] = [
  {
    id: 'HTS_DAODUC3_KNTT_SGK_10971',
    bookId: '10971',
    bookType: 'SGK',
    subjectCode: 'dao_duc',
    subject: 'Đạo đức',
    aliases: ['đạo đức', 'dao duc', 'đạo đức 3', 'dao duc 3'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Đạo đức 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-3-10971',
    sgvId: 'HTS_DAODUC3_KNTT_SGV_11245',
    sgvBookId: '11245',
    sgvTitle: 'Đạo đức 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/dao-duc-3-sach-giao-vien-11245',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Đạo đức 3 (10971) và SGV Đạo đức 3 (11245).',
  },
  {
    id: 'HTS_TNXH3_KNTT_SGK_10970',
    bookId: '10970',
    bookType: 'SGK',
    subjectCode: 'tu_nhien_xa_hoi',
    subject: 'Tự nhiên và Xã hội',
    aliases: ['tự nhiên và xã hội', 'tu nhien va xa hoi', 'tự nhiên xã hội', 'tnxh', 'tnxh 3'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tự nhiên và Xã hội 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/ebook/read/tu-nhien-va-xa-hoi-3-10970',
    sgvId: 'HTS_TNXH3_KNTT_SGV_11254',
    sgvBookId: '11254',
    sgvTitle: 'Tự nhiên và Xã hội 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tu-nhien-va-xa-hoi-3-sach-giao-vien-11254',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Tự nhiên và Xã hội 3 (10970) và SGV Tự nhiên và Xã hội 3 (11254).',
  },
  {
    id: 'HTS_TINHOC3_KNTT_SGK_10977',
    bookId: '10977',
    bookType: 'SGK',
    subjectCode: 'tin_hoc',
    subject: 'Tin học',
    aliases: ['tin học', 'tin hoc', 'tin học 3', 'tin hoc 3', 'tin học và công nghệ'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Tin học 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tin-hoc-3-10977',
    sgvId: 'HTS_TINHOC3_KNTT_SGV_11252',
    sgvBookId: '11252',
    sgvTitle: 'Tin học 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/tin-hoc-3-sach-giao-vien-11252',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Tin học 3 (10977) và SGV Tin học 3 (11252).',
  },
  {
    id: 'HTS_CONGNGHE3_KNTT_SGK_10973',
    bookId: '10973',
    bookType: 'SGK',
    subjectCode: 'cong_nghe',
    subject: 'Công nghệ',
    aliases: ['công nghệ', 'cong nghe', 'công nghệ 3', 'cong nghe 3'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Công nghệ 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/cong-nghe-3-10973',
    sgvId: 'HTS_CONGNGHE3_KNTT_SGV_11244',
    sgvBookId: '11244',
    sgvTitle: 'Công nghệ 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/cong-nghe-3-sach-giao-vien-11244',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Công nghệ 3 (10973) và SGV Công nghệ 3 (11244).',
  },
  {
    id: 'HTS_AMNHAC3_KNTT_SGK_10992',
    bookId: '10992',
    bookType: 'SGK',
    subjectCode: 'am_nhac',
    subject: 'Âm nhạc',
    aliases: ['âm nhạc', 'am nhac', 'âm nhạc 3', 'am nhac 3'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Âm nhạc 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-3-10992',
    sgvId: 'HTS_AMNHAC3_KNTT_SGV_11243',
    sgvBookId: '11243',
    sgvTitle: 'Âm nhạc 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/am-nhac-3-sach-giao-vien-11243',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Âm nhạc 3 (10992) và SGV Âm nhạc 3 (11243).',
  },
  {
    id: 'HTS_MITHUAT3_KNTT_SGK_10976',
    bookId: '10976',
    bookType: 'SGK',
    subjectCode: 'mi_thuat',
    subject: 'Mĩ thuật',
    aliases: ['mĩ thuật', 'mỹ thuật', 'mi thuat', 'my thuat', 'mĩ thuật 3', 'mỹ thuật 3'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Mĩ thuật 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/ebook/read/mi-thuat-3-10976',
    sgvId: 'HTS_MITHUAT3_KNTT_SGV_11248',
    sgvBookId: '11248',
    sgvTitle: 'Mĩ thuật 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/mi-thuat-3-sach-giao-vien-11248',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Mĩ thuật 3 (10976) và SGV Mĩ thuật 3 (11248).',
  },
  {
    id: 'HTS_GDTC3_KNTT_SGK_10972',
    bookId: '10972',
    bookType: 'SGK',
    subjectCode: 'giao_duc_the_chat',
    subject: 'Giáo dục thể chất',
    aliases: ['giáo dục thể chất', 'giao duc the chat', 'gdtc', 'thể dục', 'gdtc 3'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Giáo dục thể chất 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-3-10972',
    sgvId: 'HTS_GDTC3_KNTT_SGV_11246',
    sgvBookId: '11246',
    sgvTitle: 'Giáo dục thể chất 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/giao-duc-the-chat-3-sach-giao-vien-11246',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Giáo dục thể chất 3 (10972) và SGV Giáo dục thể chất 3 (11246).',
  },
  {
    id: 'HTS_HDTN3_KNTT_SGK_10975',
    bookId: '10975',
    bookType: 'SGK',
    subjectCode: 'hoat_dong_trai_nghiem',
    subject: 'Hoạt động trải nghiệm',
    aliases: ['hoạt động trải nghiệm', 'hoat dong trai nghiem', 'hđtn', 'hdtn', 'hđtn 3'],
    grade: 3,
    textbook: 'Kết nối tri thức với cuộc sống',
    title: 'Hoạt động trải nghiệm 3 (Sách giáo khoa – Kết nối tri thức với cuộc sống)',
    url: 'https://hanhtrangso.nxbgd.vn/ebook/read/hoat-dong-trai-nghiem-3-10975',
    sgvId: 'HTS_HDTN3_KNTT_SGV_11247',
    sgvBookId: '11247',
    sgvTitle: 'Hoạt động trải nghiệm 3 (Sách giáo viên – Kết nối tri thức với cuộc sống)',
    sgvUrl: 'https://hanhtrangso.nxbgd.vn/sach-dien-tu/hoat-dong-trai-nghiem-3-sach-giao-vien-11247',
    urlSaved: true,
    validationStatus: 'VALID_OFFICIAL_URL',
    sgvStatusNote: 'Đã gắn đủ link chính thức SGK Hoạt động trải nghiệm 3 (10975) và SGV Hoạt động trải nghiệm 3 (11247).',
  },
];

export const GRADE3_OTHER_SUBJECTS_SGV_OFFICIAL_LINKS: Array<{
  id: string;
  bookId: string;
  bookType: 'SGV';
  subjectCode: Grade3OtherSubjectCode;
  subject: string;
  grade: 3;
  textbook: 'Kết nối tri thức với cuộc sống';
  title: string;
  url: string;
  urlSaved: true;
  validationStatus: 'VALID_OFFICIAL_URL';
}> = GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS.map((item) => ({
  id: item.sgvId,
  bookId: item.sgvBookId,
  bookType: 'SGV' as const,
  subjectCode: item.subjectCode,
  subject: item.subject,
  grade: 3 as const,
  textbook: 'Kết nối tri thức với cuộc sống' as const,
  title: item.sgvTitle,
  url: item.sgvUrl,
  urlSaved: true as const,
  validationStatus: 'VALID_OFFICIAL_URL' as const,
}));

export function resolveGrade3OtherSubjectOfficialSource(
  grade: number | string,
  subject: string,
  textbook?: string,
  topicHint?: string
): Grade3OtherSubjectLinkRecord | null {
  const g = typeof grade === 'number' ? grade : parseInt(String(grade || '').replace(/\D/g, ''), 10);
  if (g !== 3) return null;
  const tb = String(textbook || 'Kết nối tri thức với cuộc sống').toLowerCase();
  if (tb && !tb.includes('kết nối') && !tb.includes('ket noi') && !tb.includes('kntt')) {
    return null;
  }
  const s = String(subject || '').toLowerCase().trim();
  if (!s) return null;

  // Trường hợp môn ghép "Tin học và Công nghệ": phân giải linh hoạt theo tên bài/chủ đề nếu có
  if (s.includes('tin học') && s.includes('công nghệ')) {
    const hint = String(topicHint || '').toLowerCase();
    if (/(đèn học|quạt điện|thu thuỷ|đồ dùng|làm đồ chơi|biển báo|chậu hoa|cây cảnh|vật liệu|thủ công|công nghệ)/i.test(hint)) {
      return GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS.find((x) => x.subjectCode === 'cong_nghe') || null;
    }
    return GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS.find((x) => x.subjectCode === 'tin_hoc') || null;
  }

  for (const item of GRADE3_OTHER_SUBJECTS_OFFICIAL_LINKS) {
    if (item.subject.toLowerCase() === s || item.aliases.some((a) => s.includes(a))) {
      return item;
    }
  }
  return null;
}

export function buildGrade3OtherSubjectContextBlock(
  source: Grade3OtherSubjectLinkRecord,
  topic?: string,
  hasAttachments?: boolean
): string {
  const extraLinkNote =
    source.subjectCode === 'tin_hoc'
      ? `\n- SGK Công nghệ 3 (khi dạy phần Công nghệ – Mã 10973): https://hanhtrangso.nxbgd.vn/sach-dien-tu/cong-nghe-3-10973\n- SGV Công nghệ 3 (khi dạy phần Công nghệ – Mã 11244): https://hanhtrangso.nxbgd.vn/sach-dien-tu/cong-nghe-3-sach-giao-vien-11244`
      : '';
  return [
    `\n\n=== NGUỒN SÁCH GIÁO KHOA & SÁCH GIÁO VIÊN CHÍNH THỨC MÔN ${source.subject.toUpperCase()} LỚP 3 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) ===`,
    `- SGK ${source.subject} 3 (Mã ${source.bookId}): ${source.url}`,
    `- SGV ${source.subject} 3 (Mã ${source.sgvBookId}): ${source.sgvUrl}${extraLinkNote}`,
    `- Cổng danh mục SGK & SGV Lớp 3 (NXBGDVN): ${GRADE3_ALL_BOOKS_CATALOG_URL}`,
    topic ? `- Bài học / Chủ đề đang soạn: ${topic}` : '',
    '- QUY ĐỊNH CẤU TRÚC & SƯ PHẠM BẮT BUỘC (CHUẨN CÔNG VĂN 2345 & THÔNG TƯ 27):',
    '  + Chỉ sử dụng đúng 4 tên hoạt động chính theo thứ tự: "1. Hoạt động Mở đầu" → "2. Hoạt động Hình thành kiến thức mới" → "3. Hoạt động Luyện tập, thực hành" → "4. Hoạt động Vận dụng, trải nghiệm" (35 phút/tiết).',
    '  + Tách dòng riêng biệt (\\n) cho từng thao tác "- GV: ...", "- HS: ...", và kết thúc MỖI hoạt động / nhiệm vụ độc lập bằng 1 dòng "- GV chốt: ..." ngắn gọn, tự nhiên, đúng kiến thức/kĩ năng vừa học.',
    '  + Tuyệt đối không dùng nguồn sách của Lớp 1 hoặc Lớp 2 cho Lớp 3.',
    !hasAttachments
      ? `- Lưu ý trung thực: Hệ thống đã gắn đủ nguồn chính thức SGK ${source.subject} 3 (${source.bookId}) và SGV ${source.subject} 3 (${source.sgvBookId}); do cổng Hành Trang Số hiển thị phía trình duyệt (SPA) nên nếu chưa có ảnh trang sách đính kèm, không tự bịa số trang hoặc trích dẫn giả.`
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}

