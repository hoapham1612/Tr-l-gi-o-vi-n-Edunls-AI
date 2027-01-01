/**
 * EDUNLS AI - Lesson Plan Word Export Integrity Modal
 * Modal cảnh báo và kiểm tra tính toàn vẹn nội dung hoạt động trước khi xuất Word / DOCX.
 * Ngăn chặn tuyệt đối việc tạo file Word rỗng hoặc mất nội dung "Cách tiến hành".
 */

import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileCheck,
  RefreshCw,
  Download,
  X,
  Sparkles,
  HelpCircle,
  MessageSquare,
} from 'lucide-react';
import { ExportIntegrityAudit } from '../../utils/wordExportIntegrityGuard';
import { LessonPlan } from '../../types';

interface LessonPlanIntegrityModalProps {
  isOpen: boolean;
  onClose: () => void;
  audit: ExportIntegrityAudit | null;
  plan: LessonPlan;
  onAutoRepair: () => void;
  onProceedExport: () => void;
}

export const LessonPlanIntegrityModal: React.FC<LessonPlanIntegrityModalProps> = ({
  isOpen,
  onClose,
  audit,
  plan,
  onAutoRepair,
  onProceedExport,
}) => {
  if (!isOpen || !audit) return null;

  const canExport = audit.canExport;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className={`p-5 border-b flex items-center justify-between text-white ${
          canExport ? 'bg-gradient-to-r from-emerald-600 to-teal-700' : 'bg-gradient-to-r from-rose-700 via-red-600 to-amber-600'
        }`}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-md">
              {canExport ? (
                <FileCheck className="w-6 h-6 text-white" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-white animate-pulse" />
              )}
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg">
                {canExport
                  ? 'KẾ HOẠCH BÀI DẠY ĐẠT CHUẨN XUẤT WORD'
                  : 'CẢNH BÁO TÍNH TOÀN VẸN NỘI DUNG HOẠT ĐỘNG'}
              </h3>
              <p className="text-xs text-white/90">
                Kiểm định trước khi xuất file DOCX • Không được mất nội dung Cách tiến hành
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-800 text-sm">
          {/* Main Notice */}
          {!canExport ? (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 space-y-2">
              <div className="flex items-center gap-2 font-bold text-rose-800 text-sm md:text-base">
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>Không thể xuất Word vì phát hiện nội dung hoạt động bị thiếu.</span>
              </div>
              <p className="text-xs md:text-sm text-rose-900 leading-relaxed">
                Hệ thống đang kiểm tra dữ liệu để tránh tạo file không đầy đủ. Một số hoạt động sau “* Cách tiến hành:” hiện không có nội dung hoặc bị thiếu dữ liệu sư phạm cần thiết.
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1">
              <div className="flex items-center gap-2 font-bold text-emerald-800 text-sm md:text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Dữ liệu kế hoạch bài dạy toàn vẹn 100%</span>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                Tất cả các hoạt động dạy học đều có đầy đủ mục tiêu, thời gian, các bước tổ chức thực hiện và câu hỏi - câu trả lời chi tiết. Sẵn sàng tạo file DOCX chuẩn A4!
              </p>
            </div>
          )}

          {/* Metrics summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-medium block">Tổng số tiết</span>
              <span className="text-lg font-bold text-slate-800">{audit.totalPeriods} tiết</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-medium block">Số hoạt động</span>
              <span className="text-lg font-bold text-blue-700">{audit.totalActivities} hoạt động</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-medium block">Câu hỏi của GV</span>
              <span className="text-lg font-bold text-indigo-700 flex items-center justify-center gap-1">
                <HelpCircle className="w-4 h-4 text-indigo-500" />
                {audit.totalQuestions}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-medium block">Dự kiến HS trả lời</span>
              <span className="text-lg font-bold text-teal-700 flex items-center justify-center gap-1">
                <MessageSquare className="w-4 h-4 text-teal-500" />
                {audit.totalStudentResponses}
              </span>
            </div>
          </div>

          {/* Critical Issues List if any */}
          {audit.criticalIssues.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Chi tiết các điểm lỗi cần khắc phục ({audit.criticalIssues.length}):
              </h4>
              <ul className="space-y-1.5">
                {audit.criticalIssues.map((issue, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-200 text-rose-900 text-xs flex items-start gap-2"
                  >
                    <span className="w-4 h-4 rounded-full bg-rose-200 text-rose-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Activity Checks Checklist */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
              Danh sách đối chiếu từng hoạt động dạy học:
            </h4>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
              {audit.activityChecks.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 flex items-center justify-between gap-3 ${
                    item.hasProcedure ? 'bg-white hover:bg-slate-50/50' : 'bg-rose-50/40'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900">
                        Tiết {item.periodIndex} &bull; {item.activityName}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-3">
                      <span>Độ dài tiến trình: <b>{item.procedureLength} ký tự</b></span>
                      <span>{item.hasPedagogicalSteps ? '✓ Có bước a, b, c, d' : '⚠ Chưa chia bước'}</span>
                      <span>{item.hasTeacherOrStudentActions ? '✓ Đủ GV & HS' : '⚠ Thiếu GV/HS'}</span>
                    </div>
                  </div>
                  <div>
                    {item.hasProcedure ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Đầy đủ
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-100 text-rose-800">
                        <XCircle className="w-3.5 h-3.5 text-rose-600" />
                        Bị rỗng
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between flex-wrap gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 border border-slate-300 rounded-xl transition-all cursor-pointer"
          >
            Đóng
          </button>

          <div className="flex items-center gap-2">
            {!canExport ? (
              <button
                type="button"
                onClick={onAutoRepair}
                className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Tự động khôi phục nội dung từ SGK chuẩn
              </button>
            ) : null}

            <button
              type="button"
              disabled={!canExport}
              onClick={() => {
                onProceedExport();
                onClose();
              }}
              className={`px-5 py-2 font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer ${
                canExport
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              <Download className="w-4 h-4" />
              Xác nhận & Tải file Word (.docx chuẩn A4)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
