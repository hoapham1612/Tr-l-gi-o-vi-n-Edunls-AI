import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  RefreshCw,
  Wrench,
  Download,
  BookOpen,
  FileText,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Printer,
  Check,
} from 'lucide-react';
import { LessonPlan } from '../../types';
import {
  AuditReport,
  AuditIssue,
  AuditStageResult,
  auditLessonPlan,
  autoFixLessonPlan,
} from '../../utils/tv1LessonPlanAuditor';

interface LessonPlanAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: LessonPlan;
  onPlanUpdate: (updatedPlan: LessonPlan) => void;
  onExportWord: () => void;
  onExportPdf?: () => void;
}

export const LessonPlanAuditModal: React.FC<LessonPlanAuditModalProps> = ({
  isOpen,
  onClose,
  plan,
  onPlanUpdate,
  onExportWord,
  onExportPdf,
}) => {
  const [report, setReport] = useState<AuditReport | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [isFixing, setIsFixing] = useState(false);
  const [expandedStage, setExpandedStage] = useState<number | null>(null);
  const [autoFixSuccessMsg, setAutoFixSuccessMsg] = useState<string | null>(null);

  // Chạy kiểm định khi mở modal hoặc khi plan thay đổi
  useEffect(() => {
    if (isOpen && plan) {
      runAudit();
    }
  }, [isOpen, plan]);

  const runAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      const rep = auditLessonPlan(plan);
      setReport(rep);
      const firstIssueStage = rep.stages.find((s) => s.issues.length > 0);
      setExpandedStage(firstIssueStage ? firstIssueStage.stageNumber : null);
      setIsAuditing(false);
    }, 200);
  };

  const handleRunAutoFix = () => {
    setIsFixing(true);
    setAutoFixSuccessMsg(null);
    setTimeout(() => {
      const { fixedPlan, finalReport, roundsRun, fixedIssueIds } = autoFixLessonPlan(plan, 3);
      onPlanUpdate(fixedPlan);
      setReport(finalReport);
      setIsFixing(false);
      setAutoFixSuccessMsg(
        `Đã tự động sửa thành công ${fixedIssueIds.length} vấn đề qua ${roundsRun} vòng kiểm tra tự động!`
      );
      setTimeout(() => setAutoFixSuccessMsg(null), 4000);
    }, 450);
  };

  if (!isOpen) return null;

  const isBlocked = report ? report.overallStatus === 'blocked' : false;
  const canExport = report ? report.canExportWord : false;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto no-print">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200 animate-fade-in">
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/25 text-emerald-400 rounded-2xl border border-blue-400/30">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-base sm:text-lg tracking-wide uppercase">
                  HỆ THỐNG KIỂM ĐỊNH CHẤT LƯỢNG KẾ HOẠCH BÀI DẠY (9 GIAI ĐOẠN)
                </h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full font-bold">
                  Chuẩn Công văn 2345 &amp; Bản quyền SHTT
                </span>
              </div>
              <p className="text-xs text-blue-200 mt-0.5">
                {plan.title} &bull; Môn {plan.subject} &bull; Lớp {plan.grade}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-xl hover:bg-white/10 text-xl font-bold cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Status Overview Banner */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 flex-wrap shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-700">Trạng thái tổng thể:</span>
            {isBlocked ? (
              <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1.5 shadow-xs">
                <XCircle className="w-4 h-4 text-rose-600" />
                BỊ KHÓA XUẤT WORD (CÓ LỖI NGHIÊM TRỌNG)
              </span>
            ) : report?.needsFixCount && report.needsFixCount > 0 ? (
              <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5 shadow-xs">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                CẦN SỬA ĐỔI ĐỂ ĐẠT CHUẨN TỐI ƯU
              </span>
            ) : (
              <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1.5 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ĐẠT CHUẨN XUẤT WORD & IN ẤN (100%)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-600">
              Tổng số vấn đề: <strong className="text-slate-900">{report?.totalIssues ?? 0}</strong>
            </span>
            {report && report.criticalCount > 0 && (
              <span className="text-[11px] font-bold bg-rose-600 text-white px-2 py-0.5 rounded-full">
                {report.criticalCount} nghiêm trọng
              </span>
            )}
            {report && report.needsFixCount > 0 && (
              <span className="text-[11px] font-bold bg-amber-600 text-white px-2 py-0.5 rounded-full">
                {report.needsFixCount} cần sửa
              </span>
            )}
            {report && report.warningCount > 0 && (
              <span className="text-[11px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                {report.warningCount} cảnh báo
              </span>
            )}
          </div>
        </div>

        {/* Toast Alert */}
        {autoFixSuccessMsg && (
          <div className="mx-5 mt-3 p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-950 text-xs flex items-center gap-2 animate-fade-in shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">{autoFixSuccessMsg}</span>
          </div>
        )}

        {/* Mục 9: Kết quả phân loại rà soát bản quyền thực tế */}
        {report?.copyrightReview && (
          <div
            className={`mx-5 mt-3 p-3 rounded-xl border text-xs space-y-1.5 shrink-0 ${
              report.copyrightReview.status === 'phat_hien_nguy_co'
                ? 'bg-rose-50 border-rose-300 text-rose-950'
                : report.copyrightReview.status === 'can_xac_minh_them'
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-emerald-50 border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Phân loại bản quyền &amp; SHTT (Mục 9): {report.copyrightReview.statusLabel}
              </span>
            </div>
            <p className="text-[11px] leading-snug opacity-90">{report.copyrightReview.summaryNote}</p>
          </div>
        )}

        {/* 9 Stages Accordion List */}
        <div className="p-5 space-y-3 overflow-y-auto flex-1">
          {report?.stages.map((stage) => {
            const isStagePassed = stage.status === 'passed';
            const isStageNeedsFix = stage.status === 'needs_fix';
            const isExpanded = expandedStage === stage.stageNumber;

            return (
              <div
                key={stage.stageNumber}
                className={`rounded-2xl border transition-all ${
                  isStageNeedsFix
                    ? 'border-amber-300 bg-amber-50/40'
                    : isStagePassed
                    ? 'border-emerald-200 bg-white'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div
                  className="p-3.5 flex items-center justify-between gap-3 cursor-pointer select-none"
                  onClick={() => setExpandedStage(isExpanded ? null : stage.stageNumber)}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                        isStagePassed
                          ? 'bg-emerald-600 text-white'
                          : isStageNeedsFix
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-300 text-slate-700'
                      }`}
                    >
                      {stage.stageNumber}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-2">
                        <span>Giai đoạn {stage.stageNumber}: {stage.stageName}</span>
                        {isStagePassed && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                            Đạt
                          </span>
                        )}
                        {isStageNeedsFix && (
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                            {stage.issues.length} cần sửa
                          </span>
                        )}
                      </h4>
                      <p className="text-[11px] text-slate-600 mt-0.5">{stage.summary}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="text-slate-500 hover:text-slate-800 p-1 rounded-lg"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {/* Expanded Stage Details */}
                {isExpanded && (
                  <div className="p-4 pt-1 border-t border-slate-200 space-y-2.5 text-xs">
                    {stage.issues.length === 0 ? (
                      <div className="p-3 bg-emerald-50 rounded-xl text-emerald-900 text-xs flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Giai đoạn này đã kiểm tra hoàn tất và đạt chuẩn 100%. Không có lỗi.</span>
                      </div>
                    ) : (
                      stage.issues.map((issue) => (
                        <div
                          key={issue.id}
                          className={`p-3 rounded-xl border space-y-1.5 ${
                            issue.severity === 'critical'
                              ? 'bg-rose-50 border-rose-300 text-rose-950'
                              : issue.severity === 'needs_fix'
                              ? 'bg-amber-50 border-amber-300 text-amber-950'
                              : 'bg-blue-50 border-blue-200 text-blue-950'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-extrabold text-xs flex items-center gap-1.5">
                              {issue.severity === 'critical' && <XCircle className="w-4 h-4 text-rose-600" />}
                              {issue.severity === 'needs_fix' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
                              <span>[{issue.id}] {issue.location}</span>
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                issue.severity === 'critical'
                                  ? 'bg-rose-600 text-white'
                                  : issue.severity === 'needs_fix'
                                  ? 'bg-amber-600 text-white'
                                  : 'bg-blue-600 text-white'
                              }`}
                            >
                              {issue.severity === 'critical'
                                ? 'Nghiêm trọng (Chặn xuất)'
                                : issue.severity === 'needs_fix'
                                ? 'Cần sửa'
                                : 'Cảnh báo'}
                            </span>
                          </div>

                          <p className="text-[11.5px] font-medium leading-snug">{issue.content}</p>

                          <div className="text-[11px] text-slate-700 bg-white/80 p-2 rounded-lg border border-slate-200/80 space-y-0.5">
                            <div>
                              <strong>Căn cứ sư phạm:</strong> <em>{issue.rationale}</em>
                            </div>
                            <div className="text-blue-900 font-semibold pt-0.5">
                              👉 <strong>Đề xuất khắc phục:</strong> {issue.suggestion}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Modal Action Bar (Sticky Footer) */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between gap-2.5 flex-wrap shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRunAutoFix}
              disabled={isFixing || (report?.totalIssues ?? 0) === 0}
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
            >
              <Wrench className={`w-3.5 h-3.5 ${isFixing ? 'animate-spin' : ''}`} />
              <span>{isFixing ? 'Đang tự sửa lỗi (3 vòng)...' : 'Tự động sửa lỗi (Auto-Fix)'}</span>
            </button>

            <button
              type="button"
              onClick={runAudit}
              disabled={isAuditing}
              className="px-3.5 py-2 bg-white hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-xs rounded-xl cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAuditing ? 'animate-spin' : ''}`} />
              <span>Kiểm tra lại</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 bg-white hover:bg-slate-200 border border-slate-300 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
            >
              Chỉnh sửa thủ công
            </button>

            <button
              type="button"
              disabled={!canExport}
              onClick={() => {
                onExportWord();
                onClose();
              }}
              className={`px-5 py-2 font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer ${
                canExport
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
              }`}
              title={
                canExport
                  ? 'Kế hoạch đã đạt chuẩn, sẵn sàng xuất Word'
                  : 'Vui lòng khắc phục các lỗi nghiêm trọng trước khi xuất'
              }
            >
              <Download className="w-4 h-4" />
              <span>Xác nhận & Xuất Word (.docx)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
