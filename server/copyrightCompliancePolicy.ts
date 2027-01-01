import {
  COPYRIGHT_MANDATORY_POLICY,
  COPYRIGHT_HIGHEST_PRIORITY_SYSTEM_PROMPT,
  COPYRIGHT_LESSON_PLAN_PROMPT_BLOCK,
  COPYRIGHT_STATUS_LABELS,
  COPYRIGHT_PUBLIC_SHARE_CHECKLIST,
  formatCopyrightWarningMarkdown,
  sanitizeCopyrightOutputText,
  reviewCopyrightCompliance,
  type CopyrightProductType,
  type CopyrightReviewStatus,
  type CopyrightWarningItem,
  type CopyrightReviewInput,
  type CopyrightReviewReport,
} from '../src/utils/copyrightCompliance';

export {
  COPYRIGHT_MANDATORY_POLICY,
  COPYRIGHT_HIGHEST_PRIORITY_SYSTEM_PROMPT,
  COPYRIGHT_LESSON_PLAN_PROMPT_BLOCK,
  COPYRIGHT_STATUS_LABELS,
  COPYRIGHT_PUBLIC_SHARE_CHECKLIST,
  formatCopyrightWarningMarkdown,
  sanitizeCopyrightOutputText,
  reviewCopyrightCompliance,
  type CopyrightProductType,
  type CopyrightReviewStatus,
  type CopyrightWarningItem,
  type CopyrightReviewInput,
  type CopyrightReviewReport,
};

/**
 * Thu thập toàn bộ chuỗi văn bản từ đối tượng Kế hoạch bài dạy / operations / hoạt động
 * để thực hiện rà soát bản quyền thực tế trước khi xuất kết quả (Mục 9).
 */
export function extractTextForCopyrightReview(payload: unknown): string {
  const parts: string[] = [];
  const visit = (val: unknown, depth = 0) => {
    if (depth > 8 || val === null || val === undefined) return;
    if (typeof val === 'string') {
      const t = val.trim();
      if (t) parts.push(t);
      return;
    }
    if (Array.isArray(val)) {
      for (const item of val) visit(item, depth + 1);
      return;
    }
    if (typeof val === 'object') {
      for (const v of Object.values(val as Record<string, unknown>)) {
        visit(v, depth + 1);
      }
    }
  };
  visit(payload, 0);
  return parts.join('\n');
}

export function buildCopyrightPreCheckPromptNotice(
  preReview: CopyrightReviewReport
): string {
  if (!preReview.hasBlockingRisk && preReview.warnings.length === 0) {
    return '';
  }
  const warningText = preReview.warnings.map((w) => w.formattedMarkdown).join('\n\n');
  return [
    '\n\n=== [CẢNH BÁO BẢN QUYỀN PHÁT HIỆN TỪ YÊU CẦU / TƯ LIỆU ĐẦU VÀO – BẮT BUỘC XỬ LÍ THEO MỤC 7 & MỤC 8] ===',
    warningText,
    'CHỈ DẪN XỬ LÍ BẮT BUỘC:',
    '- TUYỆT ĐỐI KHÔNG sao chép, trích xuất hoặc tái tạo phần nội dung có nguy cơ vi phạm bản quyền nêu trên.',
    '- Nếu giáo viên yêu cầu hành vi có nguy cơ vi phạm (VD: chép nguyên văn SGK/truyện/thơ/giáo án, dùng nhân vật/nhạc thương mại có bản quyền, xóa watermark), PHẢI đưa nguyên văn cảnh báo "**CẢNH BÁO NGUY CƠ VI PHẠM BẢN QUYỀN**" vào phần đầu câu trả lời "reply" và thực hiện phương án thay thế an toàn (diễn đạt độc lập, tự biên soạn ngữ liệu/câu hỏi/nhân vật riêng) cho phần nội dung sư phạm.',
  ].join('\n');
}
