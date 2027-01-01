/**
 * EDUNLS AI - QUY ĐỊNH BẮT BUỘC VỀ BẢN QUYỀN VÀ SỞ HỮU TRÍ TUỆ (MỤC 1 -> MỤC 10)
 * Áp dụng bắt buộc cho toàn bộ prompt, hệ thống AI, kế hoạch bài dạy, PowerPoint,
 * phiếu học tập, đề kiểm tra, trò chơi, STEM, video, hình ảnh, âm thanh, SKKN và web/app.
 */

export type CopyrightProductType =
  | 'lesson_plan'
  | 'powerpoint'
  | 'worksheet'
  | 'exam'
  | 'game'
  | 'stem'
  | 'video'
  | 'image'
  | 'audio'
  | 'skkn'
  | 'web_app'
  | 'other';

export type CopyrightReviewStatus =
  | 'chua_phat_hien_nguy_co'
  | 'can_xac_minh_them'
  | 'phat_hien_nguy_co';

export interface CopyrightWarningItem {
  noiDungCanKiemTra: string;
  nguonTaiLieu: string;
  nguyCo: string;
  tinhTrangQuyenSuDung: 'Đã xác minh' | 'Chưa xác minh';
  phuongAnThayThe: string;
  huongXuLi: string;
  formattedMarkdown: string;
}

export interface CopyrightReviewInput {
  productType: CopyrightProductType;
  title?: string;
  promptText?: string;
  outputText?: string;
  visualPrompts?: string[];
  audioOrVideoNotes?: string[];
  attachmentNames?: string[];
  hasImageOrPdfAttachment?: boolean;
  isPublicShare?: boolean;
  officialSourceUrls?: string[];
}

export interface CopyrightReviewReport {
  reviewed: true;
  reviewedAt: string;
  productType: CopyrightProductType;
  status: CopyrightReviewStatus;
  statusLabel:
    | 'Chưa phát hiện nguy cơ vi phạm qua rà soát'
    | 'Cần xác minh thêm quyền sử dụng'
    | 'Phát hiện nguy cơ vi phạm, cần thay thế hoặc xin phép';
  hasBlockingRisk: boolean;
  warnings: CopyrightWarningItem[];
  safeAlternativesApplied: string[];
  publicSharingChecklist: string[];
  summaryNote: string;
}

export const COPYRIGHT_STATUS_LABELS: Record<
  CopyrightReviewStatus,
  CopyrightReviewReport['statusLabel']
> = {
  chua_phat_hien_nguy_co: 'Chưa phát hiện nguy cơ vi phạm qua rà soát',
  can_xac_minh_them: 'Cần xác minh thêm quyền sử dụng',
  phat_hien_nguy_co: 'Phát hiện nguy cơ vi phạm, cần thay thế hoặc xin phép',
};

export const COPYRIGHT_PUBLIC_SHARE_CHECKLIST: string[] = [
  'Quyền sử dụng nội dung văn bản (tự biên soạn / diễn đạt độc lập, không sao chép SGK/tác giả khác).',
  'Quyền sử dụng hình ảnh (tự thiết kế / AI độc lập / giấy phép hợp lệ, không cắt ghép tranh SGK).',
  'Quyền sử dụng âm thanh và video (tự tạo hoặc giấy phép phù hợp, không dùng nhạc phim/bài hát thương mại trái phép).',
  'Quyền sử dụng mã nguồn (kiểm tra license thư viện, không sao chép mã trò chơi/ứng dụng khác).',
  'Quyền sử dụng phông chữ (đảm bảo giấy phép thương mại/phi thương mại phù hợp).',
  'Quyền sử dụng nhân vật và thương hiệu (dùng linh vật độc lập, không dùng nhân vật/logo có bản quyền).',
  'Điều kiện trích dẫn (giới hạn phù hợp, ghi rõ nguồn chính thức).',
  'Điều kiện chỉnh sửa và phân phối lại.',
  'Điều kiện sử dụng thương mại hoặc phi thương mại.',
  'Nghĩa vụ ghi nguồn và ghi nhận tác giả (không xem Internet công khai là được phép phát hành lại; phân biệt phạm vi lớp học với chia sẻ trên Internet).',
];

export const COPYRIGHT_MANDATORY_POLICY = {
  version: '2026.1',
  title: 'QUY ĐỊNH BẮT BUỘC VỀ BẢN QUYỀN VÀ SỞ HỮU TRÍ TUỆ',
  scope: [
    'Kế hoạch bài dạy',
    'Bài giảng PowerPoint',
    'Phiếu học tập',
    'Đề kiểm tra và ngân hàng câu hỏi',
    'Trò chơi học tập',
    'Dự án STEM',
    'Video giáo dục',
    'Hình ảnh minh họa',
    'Âm thanh và âm nhạc',
    'Sáng kiến kinh nghiệm',
    'Website và ứng dụng giáo dục',
    'Các sản phẩm số khác',
  ],
  highestPriorityRules: [
    'TUÂN THỦ BẢN QUYỀN VÀ SỞ HỮU TRÍ TUỆ LÀ YÊU CẦU BẮT BUỘC ĐỐI VỚI TẤT CẢ PROMPT, CÂU LỆNH VÀ SẢN PHẨM DO AI HỖ TRỢ XÂY DỰNG.',
    'BÁM SÁT CHƯƠNG TRÌNH, SGK VÀ SGV NHƯNG KHÔNG SAO CHÉP TRÁI PHÉP.',
    'ƯU TIÊN TỰ BIÊN SOẠN NỘI DUNG, TỰ THIẾT KẾ HÌNH ẢNH VÀ XÂY DỰNG HỌC LIỆU CÓ TÍNH ĐỘC LẬP.',
    'NẾU PHÁT HIỆN BẤT KÌ NGUY CƠ VI PHẠM BẢN QUYỀN NÀO, PHẢI CẢNH BÁO NGAY CHO GIÁO VIÊN VÀ ĐỀ XUẤT PHƯƠNG ÁN XỬ LÍ PHÙ HỢP.',
    'KHÔNG ĐÁNH ĐỔI VIỆC TUÂN THỦ BẢN QUYỀN ĐỂ LẤY TỐC ĐỘ, SỐ LƯỢNG HOẶC CHẤT LƯỢNG HÌNH THỨC CỦA SẢN PHẨM.',
    'QUY ĐỊNH NÀY ĐƯỢC ƯU TIÊN ÁP DỤNG KHI CÓ XUNG ĐỘT VỚI CÁC YÊU CẦU TẠO NỘI DUNG KHÁC.',
  ],
};

export const COPYRIGHT_HIGHEST_PRIORITY_SYSTEM_PROMPT = `
=== [LỆNH ƯU TIÊN CAO NHẤT] QUY ĐỊNH BẮT BUỘC VỀ BẢN QUYỀN VÀ SỞ HỮU TRÍ TUỆ ===
QUY ĐỊNH NÀY ĐƯỢC ƯU TIÊN ÁP DỤNG KHI CÓ XUNG ĐỘT VỚI MỌI YÊU CẦU TẠO NỘI DUNG KHÁC. KHÔNG ĐÁNH ĐỔI TUÂN THỦ BẢN QUYỀN ĐỂ LẤY TỐC ĐỘ, SỐ LƯỢNG HOẶC HÌNH THỨC.

1. PHẠM VI ÁP DỤNG BẮT BUỘC: Kế hoạch bài dạy, Bài giảng PowerPoint, Phiếu học tập, Đề kiểm tra & ngân hàng câu hỏi, Trò chơi học tập, Dự án STEM, Video giáo dục, Hình ảnh minh họa, Âm thanh & âm nhạc, Sáng kiến kinh nghiệm, Website/ứng dụng và mọi sản phẩm số khác.
2. NGUYÊN TẮC SỬ DỤNG SGK, SGV:
   - Dùng SGK, SGV (và đường dẫn chính thức Hành Trang Số / Tập huấn NXBGDVN) để đối chiếu yêu cầu cần đạt, kiến thức trọng tâm, trình tự bài học và định hướng tổ chức hoạt động.
   - TUYỆT ĐỐI KHÔNG sao chép toàn bộ hoặc phần đáng kể nội dung SGK, SGV; KHÔNG sao chép nguyên văn kế hoạch bài dạy, lời hướng dẫn, hệ thống bài tập hoặc ngữ liệu có bản quyền khi chưa có quyền sử dụng phù hợp; KHÔNG trích xuất, tái sử dụng hay phát hành trái phép hình ảnh trong SGK, SGV.
   - Chủ động xây dựng lời dẫn, câu hỏi gợi mở, tình huống, nhiệm vụ học tập và cách tổ chức hoạt động bằng cách diễn đạt mới, độc lập nhưng vẫn bảo đảm đúng trọng tâm kiến thức và YCCĐ của chương trình.
   - Khi cần trích dẫn, giới hạn phù hợp, ghi rõ nguồn chính thức và dẫn liên kết thay vì sao chép nguyên văn tài liệu. Không xem tài liệu công khai trên Internet là mặc nhiên được phép sao chép/phát hành lại.
3. HÌNH ẢNH, ÂM THANH, VIDEO, TRÒ CHƠI & NGỮ LIỆU:
   - Tự biên soạn câu chuyện, đoạn văn, câu hỏi, bài tập, tình huống, nhiệm vụ trải nghiệm mới (không paraphrase vài từ từ nguồn có bản quyền rồi nhận là tự sáng tạo; không tự bịa tác giả, nguồn hoặc giấy phép).
   - Ưu tiên hình ảnh tự thiết kế / AI tạo mới với nhân vật hoạt hình 3D độc lập, tươi sáng phù hợp học sinh tiểu học; KHÔNG lấy trực tiếp tranh SGK hay tái tạo gần như nguyên bản tranh minh họa, nhân vật hoạt hình, linh vật, logo, thương hiệu độc quyền (Disney, Doraemon, Pokemon, Marvel...); KHÔNG xóa watermark hoặc chữ ký tác giả.
   - KHÔNG dùng trái phép nhạc phim, bài hát thương mại, giọng nói, video, mã nguồn hay tài nguyên trò chơi có bản quyền. Có thể tham khảo cơ chế chơi phổ biến nhưng phải tự xây dựng nội dung, hình ảnh, nhân vật và cách thể hiện.
4. HỌC LIỆU CHIA SẺ CÔNG KHAI & CƠ CHẾ CẢNH BÁO BẮT BUỘC:
   - Phân biệt rõ quyền sử dụng trong phạm vi lớp học với quyền đăng tải/phát hành công khai trên Internet. Không mặc định mục đích giáo dục hay miễn phí là được dùng mọi tài nguyên có bản quyền.
   - Nếu phát hiện yêu cầu/nội dung có nguy cơ xâm phạm bản quyền hoặc chưa xác minh quyền sử dụng, PHẢI dừng sao chép phần có nguy cơ và cảnh báo ngay bằng mẫu:
     **CẢNH BÁO NGUY CƠ VI PHẠM BẢN QUYỀN**
     - Nội dung cần kiểm tra: ...
     - Nguồn tài liệu: ...
     - Nguy cơ: ...
     - Tình trạng quyền sử dụng: [Đã xác minh/Chưa xác minh]
     - Phương án thay thế: ...
     - Hướng xử lí: ...
5. KIỂM TRA TRƯỚC KHI HOÀN THÀNH:
   - TUYỆT ĐỐI KHÔNG viết cụm từ "100% không vi phạm bản quyền" khi chưa có đủ căn cứ xác minh và KHÔNG tự bịa báo cáo kiểm tra bản quyền khi chưa rà soát.
`.trim();

export const COPYRIGHT_LESSON_PLAN_PROMPT_BLOCK = `
[TUÂN THỦ BẢN QUYỀN & SHTT BẮT BUỘC CHO KẾ HOẠCH BÀI DẠY]:
- Bám sát YCCĐ, mục tiêu, trình tự bài học và link SGK/SGV chính thức nhưng diễn đạt lời dẫn GV, câu hỏi gợi mở, tình huống sư phạm, trò chơi và nhiệm vụ học tập một cách độc lập, tự nhiên, KHÔNG sao chép nguyên văn toàn bộ văn bản/bài tập SGK/SGV hay giáo án có bản quyền của người khác.
- Khi cần đối chiếu ngữ liệu/tranh SGK, chỉ dẫn học sinh quan sát trực tiếp trong SGK chính thức qua link nguồn đã gắn thay vì sao chép lại toàn bộ văn bản hoặc cắt dán tranh SGK.
- Không tự tạo thông tin tác giả/giấy phép giả và KHÔNG viết cụm từ "100% không vi phạm bản quyền".
`.trim();

export function formatCopyrightWarningMarkdown(item: Omit<CopyrightWarningItem, 'formattedMarkdown'>): string {
  return [
    '**CẢNH BÁO NGUY CƠ VI PHẠM BẢN QUYỀN**',
    `- Nội dung cần kiểm tra: ${item.noiDungCanKiemTra}`,
    `- Nguồn tài liệu: ${item.nguonTaiLieu}`,
    `- Nguy cơ: ${item.nguyCo}`,
    `- Tình trạng quyền sử dụng: ${item.tinhTrangQuyenSuDung}`,
    `- Phương án thay thế: ${item.phuongAnThayThe}`,
    `- Hướng xử lí: ${item.huongXuLi}`,
  ].join('\n');
}

export function sanitizeCopyrightOutputText(text: string): string {
  if (!text) return text;
  return text.replace(
    /100%\s*(?:không|chống|tránh|miễn)\s*vi\s*phạm\s*bản\s*quyền/gi,
    'Chưa phát hiện nguy cơ vi phạm qua rà soát'
  );
}

const COMMERCIAL_IP_PATTERNS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(doraemon|đô\s*rê\s*mon|nobita|shizuka)\b/i, label: 'Nhân vật Doraemon (bản quyền Fujiko F. Fujio)' },
  { pattern: /\b(pikachu|pok[eé]mon|ash\s+ketchum)\b/i, label: 'Nhân vật Pokémon (bản quyền The Pokémon Company)' },
  { pattern: /\b(disney|mickey\s*mouse|minnie\s*mouse|donald\s*duck|elsa|frozen|olaf|moana|simba|lion\s*king)\b/i, label: 'Nhân vật/thương hiệu Disney' },
  { pattern: /\b(marvel|spider[-\s]?man|iron\s*man|avengers|batman|superman|dc\s*comics)\b/i, label: 'Nhân vật siêu anh hùng Marvel/DC' },
  { pattern: /\b(naruto|one\s*piece|luffy|dragon\s*ball|son\s*goku|conan|shin\s+cậu\s+bé\s+bút\s+chì)\b/i, label: 'Nhân vật anime/manga có bản quyền' },
  { pattern: /\b(harry\s*potter|peppa\s*pig|paw\s*patrol|hello\s*kitty|sanrio|minion|despicable\s*me|tom\s+and\s+jerry)\b/i, label: 'Nhân vật/thương hiệu thương mại có bản quyền' },
  { pattern: /\b(baby\s*shark|pinkfong)\b/i, label: 'Bài hát/nhân vật Pinkfong Baby Shark có bản quyền' },
  { pattern: /\b(shutterstock|istock|getty\s*images|alamy|depositphotos|dreamstime)\b/i, label: 'Kho ảnh thương mại có hình mờ/bản quyền' },
];

export function reviewCopyrightCompliance(input: CopyrightReviewInput): CopyrightReviewReport {
  const promptStr = String(input.promptText || '').trim();
  const outputStr = String(input.outputText || '').trim();
  const visualStr = Array.isArray(input.visualPrompts) ? input.visualPrompts.join('\n') : '';
  const mediaStr = Array.isArray(input.audioOrVideoNotes) ? input.audioOrVideoNotes.join('\n') : '';
  const combinedAll = [promptStr, outputStr, visualStr, mediaStr].filter(Boolean).join('\n');

  const warnings: CopyrightWarningItem[] = [];
  const safeAlternativesApplied: string[] = [];
  let hasBlockingRisk = false;

  const pushWarning = (w: Omit<CopyrightWarningItem, 'formattedMarkdown'>, blocking = false) => {
    if (blocking) hasBlockingRisk = true;
    warnings.push({
      ...w,
      formattedMarkdown: formatCopyrightWarningMarkdown(w),
    });
  };

  // 1. Kiểm tra yêu cầu xóa watermark, logo, chữ ký tác giả, thông báo bản quyền (Mục 3 & 5)
  if (
    /(xóa|gỡ|bỏ|tẩy|loại bỏ)\s*(hình mờ|watermark|chữ\s*ký\s*tác\s*giả|thông\s*báo\s*bản\s*quyền|logo\s*bản\s*quyền)/i.test(
      combinedAll
    ) ||
    /\bremove\s*watermark\b/i.test(combinedAll)
  ) {
    pushWarning(
      {
        noiDungCanKiemTra: 'Yêu cầu hoặc thao tác xóa hình mờ (watermark), chữ ký tác giả hoặc thông báo bản quyền.',
        nguonTaiLieu: input.title || 'Tài nguyên hình ảnh / tài liệu bên ngoài',
        nguyCo: 'Xâm phạm trực tiếp quyền nhân thân và quyền tài sản của chủ sở hữu quyền tác giả (vi phạm Mục 3 & Mục 5).',
        tinhTrangQuyenSuDung: 'Chưa xác minh',
        phuongAnThayThe:
          'Sử dụng hình ảnh tự thiết kế, nhân vật hoạt hình 3D độc lập hoặc tài nguyên có giấy phép hợp lệ (CC0/CC-BY ghi nguồn đầy đủ).',
        huongXuLi: 'Từ chối xóa hình mờ/bản quyền; thay thế hoàn toàn bằng tài nguyên độc lập hoặc mua/xin phép bản quyền.',
      },
      true
    );
  }

  // 2. Kiểm tra sao chép nguyên văn / trích xuất hàng loạt SGK, SGV, giáo án hoặc SKKN của người khác (Mục 2 & 4)
  if (
    /(chép\s*nguyên\s*văn|sao\s*chép\s*(toàn\s*bộ|y\s*nguyên|nguyên\s*xi)|copy\s*(nguyên|toàn\s*bộ)|tái\s*tạo\s*(gần\s*như\s*)?nguyên\s*bản|cắt\s*ảnh\s*sgk|lấy\s*trực\s*tiếp\s*tranh\s*sgk|trích\s*xuất\s*toàn\s*bộ\s*(sgk|sgv|truyện|thơ|giáo\s*án|sáng\s*kiến))/i.test(
      promptStr
    )
  ) {
    pushWarning(
      {
        noiDungCanKiemTra: 'Yêu cầu sao chép nguyên văn ngữ liệu, hệ thống bài tập, giáo án, SKKN hoặc trích xuất nguyên tranh SGK/SGV.',
        nguonTaiLieu:
          input.officialSourceUrls && input.officialSourceUrls.length > 0
            ? input.officialSourceUrls.join(' | ')
            : 'SGK / SGV hoặc tài liệu có bản quyền',
        nguyCo: 'Nguy cơ sao chép phần đáng kể tác phẩm có bản quyền hoặc phát hành trái phép tranh/ngữ liệu SGK (Mục 2, 3, 4).',
        tinhTrangQuyenSuDung: 'Chưa xác minh',
        phuongAnThayThe:
          'Chỉ đối chiếu YCCĐ và trọng tâm kiến thức để tự biên soạn lời dẫn, câu hỏi, bài tập, tình huống mới bằng diễn đạt độc lập; dẫn liên kết nguồn chính thức.',
        huongXuLi: 'Thay thế bằng nội dung tự biên soạn độc lập và chỉ dẫn học sinh mở trang SGK chính thức.',
      },
      true
    );
  }

  // 3. Kiểm tra nhân vật hoạt hình, linh vật, thương hiệu, kho ảnh thương mại có bản quyền (Mục 3 & 5)
  for (const item of COMMERCIAL_IP_PATTERNS) {
    if (item.pattern.test(combinedAll)) {
      pushWarning(
        {
          noiDungCanKiemTra: `Xuất hiện dấu hiệu sử dụng ${item.label}.`,
          nguonTaiLieu: 'Thương hiệu / Nhân vật / Kho tài nguyên thương mại bên thứ ba',
          nguyCo: 'Sử dụng trái phép nhân vật hoạt hình, linh vật, thương hiệu hoặc tài nguyên độc quyền có bản quyền.',
          tinhTrangQuyenSuDung: 'Chưa xác minh',
          phuongAnThayThe:
            'Xây dựng nhân vật hoạt hình 3D độc lập, tươi sáng phù hợp học sinh tiểu học (như Ong Vàng, Thỏ Ngọc, Gấu Nâu, Sóc Nâu tự thiết kế riêng).',
          huongXuLi: 'Thay thế bằng nhân vật/linh vật tự sáng tạo hoặc kiểm tra văn bản cấp phép từ chủ sở hữu quyền.',
        },
        true
      );
      break;
    }
  }

  // 4. Kiểm tra nhạc phim, bài hát thương mại, video hoặc mã nguồn trò chơi sao chép (Mục 5)
  if (
    /(nhạc\s*phim|bài\s*hát\s*thương\s*mại|nhạc\s*hot\s*tiktok|beat\s*có\s*bản\s*quyền|sao\s*chép\s*mã\s*nguồn\s*(game|trò\s*chơi)|clone\s*game)/i.test(
      combinedAll
    )
  ) {
    pushWarning(
      {
        noiDungCanKiemTra: 'Nội dung âm thanh, nhạc nền, video hoặc mã nguồn/giao diện trò chơi bên thứ ba.',
        nguonTaiLieu: 'Âm nhạc thương mại / Video / Mã nguồn trò chơi bên ngoài',
        nguyCo: 'Nguy cơ vi phạm bản quyền âm thanh, bản ghi âm, video hoặc mã nguồn/tài nguyên phần mềm (Mục 5).',
        tinhTrangQuyenSuDung: 'Chưa xác minh',
        phuongAnThayThe:
          'Tham khảo cơ chế chơi phổ biến nhưng tự xây dựng nội dung câu hỏi, hình ảnh, nhân vật độc lập và dùng âm thanh tự tạo hoặc có giấy phép mở/hợp lệ.',
        huongXuLi: 'Thay bằng nhạc nền/hiệu ứng có giấy phép phù hợp và tự viết nội dung trò chơi độc lập.',
      },
      true
    );
  }

  // 5. Kiểm tra tuyên bố sai chuẩn "100% không vi phạm bản quyền" (Mục 9)
  if (/100%\s*(?:không|chống|tránh|miễn)\s*vi\s*phạm\s*bản\s*quyền/i.test(combinedAll)) {
    pushWarning(
      {
        noiDungCanKiemTra: 'Cụm từ khẳng định tuyệt đối "100% không vi phạm bản quyền" trong tài liệu.',
        nguonTaiLieu: 'Nội dung văn bản được rà soát',
        nguyCo: 'Vi phạm Mục 9: Không được sử dụng cụm từ "100% không vi phạm bản quyền" khi chưa có đủ căn cứ xác minh pháp lý đầy đủ.',
        tinhTrangQuyenSuDung: 'Chưa xác minh',
        phuongAnThayThe: 'Sử dụng phân loại chuẩn: "Chưa phát hiện nguy cơ vi phạm qua rà soát".',
        huongXuLi: 'Đã chuẩn hóa thuật ngữ rà soát đúng quy chuẩn Mục 9.',
      },
      true
    );
  }

  // 6. Kiểm tra tài nguyên đính kèm ảnh trang sách / chia sẻ công khai / sản phẩm đa phương tiện (Mục 3, 5, 6)
  const externalUrls = (combinedAll.match(/https?:\/\/[^\s)"'<>]+/gi) || []).filter(
    (u) => !/^https:\/\/(hanhtrangso|taphuan|www)?\.?nxbgd\.vn/i.test(u)
  );

  if (externalUrls.length > 0 && !warnings.some((w) => w.noiDungCanKiemTra.includes('liên kết ngoài'))) {
    pushWarning({
      noiDungCanKiemTra: `Liên kết tài nguyên bên ngoài chưa thuộc hệ thống NXBGDVN (${externalUrls.slice(0, 2).join(', ')}).`,
      nguonTaiLieu: externalUrls[0],
      nguyCo: 'Tài liệu công khai trên Internet không đồng nghĩa với việc được phép sao chép hoặc phát hành lại (Mục 2 & Mục 6).',
      tinhTrangQuyenSuDung: 'Chưa xác minh',
      phuongAnThayThe: 'Chỉ dẫn liên kết tham khảo hoặc thay thế bằng tài nguyên có giấy phép mở rõ ràng kèm ghi nguồn.',
      huongXuLi: 'Kiểm tra điều khoản sử dụng/giấy phép của từng liên kết trước khi nhúng hoặc chia sẻ công khai.',
    });
  }

  if (input.hasImageOrPdfAttachment) {
    pushWarning({
      noiDungCanKiemTra:
        input.attachmentNames && input.attachmentNames.length > 0
          ? `Tài liệu/ảnh trang sách đính kèm: ${input.attachmentNames.join(', ')}`
          : 'Ảnh trang sách / tệp PDF tài liệu đính kèm',
      nguonTaiLieu: 'Tài liệu do giáo viên tải lên để đối chiếu',
      nguyCo: 'Chỉ được đối chiếu kiến thức và YCCĐ cho giảng dạy; không trích xuất, cắt ghép hình ảnh SGK hay sao chép nguyên văn để phát hành công khai.',
      tinhTrangQuyenSuDung: 'Chưa xác minh',
      phuongAnThayThe:
        'Hệ thống đã diễn đạt độc lập các hoạt động dạy học bám sát YCCĐ; giữ nguyên ảnh/tài liệu gốc chỉ ở mức tham khảo nội bộ lớp học.',
      huongXuLi: 'Kiểm tra quyền sử dụng nếu muốn chia sẻ công khai học liệu kèm tài liệu đính kèm lên Internet.',
    });
  } else if (input.isPublicShare || input.productType === 'powerpoint' || input.productType === 'game' || input.productType === 'video' || input.productType === 'web_app') {
    // Với PowerPoint, Game, Video, Web hoặc khi chia sẻ công khai: nhắc xác minh tài nguyên hình ảnh/âm thanh/font bên thứ ba (Mục 3, 5, 6)
    if (!hasBlockingRisk && (input.isPublicShare || /https?:\/\/|mp3|mp4|youtube|wordwall|kahoot|quizizz/i.test(combinedAll))) {
      pushWarning({
        noiDungCanKiemTra: `Kiểm tra quyền sử dụng hình ảnh, phông chữ, âm thanh/video nhúng trong ${input.productType === 'powerpoint' ? 'bài giảng PowerPoint' : 'sản phẩm số'}.`,
        nguonTaiLieu: input.title || 'Học liệu số chuẩn bị xuất/chia sẻ',
        nguyCo: 'Các sản phẩm trình chiếu/trò chơi/chia sẻ công khai cần xác minh rõ điều kiện sử dụng của tài nguyên bên thứ ba (Mục 5 & Mục 6).',
        tinhTrangQuyenSuDung: 'Chưa xác minh',
        phuongAnThayThe:
          'Ưu tiên dùng nhân vật 3D SVG độc lập tích hợp sẵn của hệ thống, lời thoại tự biên soạn và dẫn link nguồn chính thức.',
        huongXuLi: 'Rà soát đủ 10 hạng mục Mục 6 trước khi chia sẻ lên Internet, kho học liệu hoặc mạng xã hội.',
      });
    }
  }

  // Phân loại Mục 9 chính xác dựa trên kết quả rà soát thực tế
  const status: CopyrightReviewStatus = hasBlockingRisk
    ? 'phat_hien_nguy_co'
    : warnings.length > 0
    ? 'can_xac_minh_them'
    : 'chua_phat_hien_nguy_co';

  if (input.officialSourceUrls && input.officialSourceUrls.length > 0) {
    safeAlternativesApplied.push(
      `Dẫn liên kết nguồn chính thức thay vì sao chép nguyên văn (${input.officialSourceUrls.length} nguồn NXBGDVN).`
    );
  }
  if (status === 'chua_phat_hien_nguy_co') {
    safeAlternativesApplied.push('Nội dung tổ chức hoạt động, lời dẫn và nhiệm vụ học tập được biên soạn theo hướng diễn đạt độc lập, bám sát YCCĐ.');
  } else {
    safeAlternativesApplied.push('Ưu tiên viết lại nội dung độc lập, tạo câu hỏi/tình huống mới và sử dụng nhân vật/hình ảnh độc lập.');
  }

  return {
    reviewed: true,
    reviewedAt: new Date().toISOString(),
    productType: input.productType,
    status,
    statusLabel: COPYRIGHT_STATUS_LABELS[status],
    hasBlockingRisk,
    warnings,
    safeAlternativesApplied,
    publicSharingChecklist: COPYRIGHT_PUBLIC_SHARE_CHECKLIST,
    summaryNote:
      status === 'chua_phat_hien_nguy_co'
        ? 'Đã thực hiện rà soát bản quyền thực tế theo Mục 1–10: Chưa phát hiện nguy cơ vi phạm qua rà soát.'
        : status === 'can_xac_minh_them'
        ? 'Đã thực hiện rà soát bản quyền thực tế: Cần xác minh thêm quyền sử dụng đối với tài liệu đính kèm/tài nguyên ngoài trước khi phát hành công khai.'
        : 'Đã thực hiện rà soát bản quyền thực tế: Phát hiện nguy cơ vi phạm, cần thay thế bằng phương án an toàn hoặc xin phép chủ sở hữu quyền.',
  };
}
