import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  RefreshCw,
  Sparkles,
  Info,
  Clock,
  Check,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Download,
} from 'lucide-react';
import { GradeLevel } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { aiService, AuditResponse } from '../../services/aiService';
import { exportService } from '../../services/exportService';
import {
  reviewCopyrightCompliance,
  type CopyrightReviewReport,
} from '../../utils/copyrightCompliance';

interface DocumentAuditProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
}

export const DocumentAudit: React.FC<DocumentAuditProps> = ({
  selectedGrade,
  hasAiKey,
}) => {
  const [docContent, setDocContent] = useState<string>(`KẾ HOẠCH BÀI DẠY: TOÁN LỚP 2
BÀI: PHÉP CỘNG CÓ NHỚ TRONG PHẠM VI 100

I. MỤC TIÊU:
- Học sinh hiểu sâu sắc bản chất phép cộng và nắm vững công thức.
- Rèn luyện kĩ năng tính toán cẩn thận.

II. ĐỒ DÙNG:
- Bảng nhóm, que tính.

III. TIẾN TRÌNH DẠY HỌC:
- Giáo viên cho học sinh mở sách trang 35.
- Giáo viên viết bảng phép tính 28 + 5 và giảng giải cho học sinh ghi nhớ.
- Học sinh làm bài tập 1, 2 vào vở. Giáo viên chấm điểm.`);

  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [auditSource, setAuditSource] = useState<'sample' | 'ai'>('sample');
  const [isPublicShare, setIsPublicShare] = useState<boolean>(false);
  const [copyrightReport, setCopyrightReport] = useState<CopyrightReviewReport>(() =>
    reviewCopyrightCompliance({ productType: 'lesson_plan', outputText: docContent })
  );

  const [auditResult, setAuditResult] = useState<AuditResponse>({
    score: 62,
    verdict: 'Chưa đạt chuẩn đầy đủ theo Công văn 2345/BGDĐT-GDTH',
    passedPoints: [
      'Đã xác định được tên bài dạy và khối lớp cụ thể.',
      'Đã có chuẩn bị đồ dùng dạy học cơ bản (bảng nhóm, que tính).',
      'Có hoạt động luyện tập làm bài tập trong sách giáo khoa.',
    ],
    improvements: [
      {
        issue: 'Thiếu hoạt động Khởi động và Hoạt động Vận dụng trải nghiệm.',
        suggestion:
          'Bổ sung Hoạt động 1: Trò chơi khởi động 3-5 phút và Hoạt động 4: Tình huống thực tế đời sống để đủ 4 hoạt động chuẩn CV 2345.',
        severity: 'high',
      },
      {
        issue: 'Mục tiêu dùng động từ mơ hồ ("hiểu sâu sắc", "nắm vững").',
        suggestion:
          'Thay thế bằng động từ hành vi đo lường được: "Nêu được cách cộng có nhớ", "Thực hiện được phép tính 28 + 5 thẳng cột".',
        severity: 'high',
      },
      {
        issue: 'Chưa phân định rõ hoạt động của Giáo viên và sản phẩm của Học sinh.',
        suggestion:
          'Trình bày chi tiết tiến trình: Giáo viên giao nhiệm vụ gì và Học sinh thực hiện thao tác gì trên que tính.',
        severity: 'medium',
      },
    ],
  });

  const handleAudit = async () => {
    if (!docContent.trim()) {
      setAiError('Vui lòng dán hoặc nhập nội dung tài liệu trước khi kiểm tra.');
      return;
    }

    setIsAuditing(true);
    setAiError(null);

    try {
      const response = await aiService.auditDocument(docContent, {
        productType: 'lesson_plan',
        isPublicShare,
      });
      setAuditResult(response.audit);
      setCopyrightReport(
        response.copyrightReview ||
          reviewCopyrightCompliance({
            productType: 'lesson_plan',
            outputText: docContent,
            isPublicShare,
          })
      );
      setAuditSource('ai');
    } catch (err: any) {
      console.error('Error in document audit:', err);
      setCopyrightReport(
        reviewCopyrightCompliance({
          productType: 'lesson_plan',
          outputText: docContent,
          isPublicShare,
        })
      );
      setAiError(err.message || 'Không thể rà soát tài liệu bằng AI. Vui lòng thử lại.');
    } finally {
      setIsAuditing(false);
    }
  };

  const handleExportWord = () => {
    const htmlContent = `
      <h2>KẾT QUẢ RÀ SOÁT TÀI LIỆU SƯ PHẠM (CHUẨN CÔNG VĂN 2345)</h2>
      <p><b>Điểm đánh giá:</b> <span style="font-size: 16pt; font-weight: bold; color: ${
        auditResult.score >= 80 ? '#16a34a' : auditResult.score >= 60 ? '#d97706' : '#dc2626'
      }">${auditResult.score}/100</span></p>
      <p><b>Kết luận:</b> <i>${auditResult.verdict}</i></p>

      <h3>1. Các điểm đạt yêu cầu:</h3>
      <ul>
        ${auditResult.passedPoints.map((p) => `<li>${p}</li>`).join('')}
      </ul>

      <h3>2. Các điểm cần khắc phục:</h3>
      ${auditResult.improvements
        .map(
          (imp, idx) => `
        <div style="margin-bottom: 12px; padding: 8px; background-color: #fffbeb; border-left: 3px solid #f59e0b;">
          <p><b>${idx + 1}. ${imp.issue}</b> [Mức độ: ${imp.severity === 'high' ? 'Nghiêm trọng' : 'Cần sửa'}]</p>
          <p><i>Gợi ý khắc phục:</i> ${imp.suggestion}</p>
        </div>`
        )
        .join('')}

      <h3>3. Văn bản gốc đã rà soát:</h3>
      <pre style="white-space: pre-wrap; font-family: 'Times New Roman'; background-color: #f8fafc; padding: 10px; border: 1px solid #e2e8f0;">${docContent}</pre>
    `;

    exportService.exportToWord('Bao_cao_Ra_soat_Giao_an_CV2345', 'Báo cáo Rà soát Thể thức Giáo án', htmlContent);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="p-1.5 rounded-lg bg-teal-100 text-teal-700">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Kiểm tra tài liệu & Chuẩn mực Sư phạm CV 2345
            </h2>
            <StatusBadge status="active" label="Đã kiểm thử hoạt động" />
          </div>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Công cụ rà soát chuyên sâu kế hoạch bài dạy, đề thi và tài liệu dạy học: Đối chiếu chuỗi 4 hoạt động, chuẩn động từ đo lường Yêu cầu cần đạt, tính phù hợp tâm sinh lý lứa tuổi tiểu học và văn phong chính tả.
          </p>
        </div>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-xs text-teal-900 shrink-0 max-w-sm">
          <div className="font-bold flex items-center gap-1.5 text-teal-800 mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Trạng thái rà soát:
          </div>
          <p className="text-[11px] leading-relaxed text-teal-950">
            {auditSource === 'ai'
              ? '✓ Báo cáo rà soát trực tiếp từ mô hình Gemini AI theo chuẩn CV 2345.'
              : '• Đang hiển thị ví dụ mẫu rà soát. Bấm "Kiểm tra với AI" để phân tích tài liệu của Thầy Cô.'}
          </p>
        </div>
      </div>

      {aiError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{aiError}</span>
        </div>
      )}

      {/* Main Grid: Input Document Left (6 cols), Audit Results Right (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Input Textarea */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-teal-600" />
              Nội dung tài liệu cần kiểm tra:
            </h3>
            <span className="text-xs text-slate-500">Giáo án / Đề kiểm tra</span>
          </div>

          <textarea
            rows={14}
            value={docContent}
            onChange={(e) => {
              const val = e.target.value;
              setDocContent(val);
              setCopyrightReport(
                reviewCopyrightCompliance({
                  productType: 'lesson_plan',
                  outputText: val,
                  isPublicShare,
                })
              );
            }}
            placeholder="Dán nội dung giáo án hoặc tài liệu vào đây..."
            className="w-full text-xs font-mono rounded-xl border border-slate-200 p-3.5 text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500 leading-relaxed resize-none bg-slate-50/50"
          />

          <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isPublicShare}
              onChange={(e) => {
                const checked = e.target.checked;
                setIsPublicShare(checked);
                setCopyrightReport(
                  reviewCopyrightCompliance({
                    productType: 'lesson_plan',
                    outputText: docContent,
                    isPublicShare: checked,
                  })
                );
              }}
              className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <span>Dự kiến chia sẻ công khai lên Internet / kho học liệu (kiểm tra đủ Mục 6)</span>
          </label>

          <div className="flex items-center gap-3">
            <button
              onClick={handleAudit}
              disabled={isAuditing}
              className="flex-1 py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isAuditing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang rà soát đối chiếu thể thức...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-teal-200" />
                  Kiểm tra chuẩn mực sư phạm với AI
                </>
              )}
            </button>

            <button
              onClick={handleExportWord}
              className="py-2.5 px-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Xuất báo cáo kết quả rà soát sang file Word"
            >
              <Download className="w-3.5 h-3.5 text-teal-600" />
              Xuất Word (.doc)
            </button>
          </div>
        </div>

        {/* Right: Audit Report Card */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
          {/* Score Header */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase">
                Điểm đánh giá thể thức:
              </span>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                {auditResult.verdict}
              </h4>
            </div>

            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl text-white shadow-md ${
                auditResult.score >= 80
                  ? 'bg-emerald-600'
                  : auditResult.score >= 60
                  ? 'bg-amber-500'
                  : 'bg-rose-500'
              }`}
            >
              {auditResult.score}
            </div>
          </div>

          {/* Passed items */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-1.5 mb-2">
              <Check className="w-4 h-4 text-emerald-600" />
              Điểm đạt yêu cầu:
            </h4>
            <div className="space-y-1.5 text-xs text-slate-700">
              {auditResult.passedPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-100 flex items-start gap-2"
                >
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Need improvements */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-1.5 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Điểm cần khắc phục theo Công văn 2345:
            </h4>
            <div className="space-y-2.5 text-xs">
              {auditResult.improvements.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/40 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-950">
                      {idx + 1}. {item.issue}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                        item.severity === 'high'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.severity === 'high' ? 'Quan trọng' : 'Nên sửa'}
                    </span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    💡 <strong>Gợi ý sửa:</strong> {item.suggestion}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Copyright & Public Share Review Card (Mục 6, 7, 9) */}
          <div
            className={`p-4 rounded-xl border space-y-2.5 text-xs ${
              copyrightReport.status === 'phat_hien_nguy_co'
                ? 'bg-rose-50 border-rose-300 text-rose-950'
                : copyrightReport.status === 'can_xac_minh_them'
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h4 className="font-bold uppercase flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Kiểm tra Bản quyền &amp; SHTT (Mục 9):</span>
              </h4>
              <span className="font-extrabold px-2.5 py-0.5 rounded-full bg-white/80 border border-current/20">
                {copyrightReport.statusLabel}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed">{copyrightReport.summaryNote}</p>

            {copyrightReport.warnings.length > 0 && (
              <div className="space-y-1.5">
                {copyrightReport.warnings.map((w, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-white/90 border border-amber-200 text-[11px] whitespace-pre-line leading-relaxed"
                  >
                    {w.formattedMarkdown}
                  </div>
                ))}
              </div>
            )}

            {isPublicShare && (
              <div className="pt-2 border-t border-slate-200/70 space-y-1">
                <p className="font-bold text-[11px]">Danh mục 10 điểm bắt buộc trước khi chia sẻ công khai (Mục 6):</p>
                <ul className="space-y-1 text-[11px] text-slate-700">
                  {copyrightReport.publicSharingChecklist.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
