import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Scissors,
  Download,
  Copy,
  Check,
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Printer,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { LessonPlan } from '../../types';
import {
  estimateA4Pages,
  OFFICIAL_4_PAGE_CONDENSE_PROMPT,
  condenseLessonPlanTo4PagesLocally,
  PageEstimateResult,
} from '../../utils/planCondenser4Pages';
import { downloadLessonPlan4PagesDocx } from '../../services/docxExportService';
import { aiService } from '../../services/aiService';

interface LessonPlanCondenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: LessonPlan;
  schoolName?: string;
  onPlanUpdate: (condensedPlan: LessonPlan) => void;
  onExportWordDirect?: () => void;
}

export const LessonPlanCondenseModal: React.FC<LessonPlanCondenseModalProps> = ({
  isOpen,
  onClose,
  plan,
  schoolName,
  onPlanUpdate,
  onExportWordDirect,
}) => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showPromptBox, setShowPromptBox] = useState<boolean>(false);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  if (!isOpen) return null;

  const estimate: PageEstimateResult = estimateA4Pages(plan);

  const handleExecuteCondense = async () => {
    setIsProcessing(true);
    try {
      let finalPlan: LessonPlan;
      try {
        const response = await aiService.condenseLessonPlanTo4Pages(plan);
        finalPlan = response.plan;
      } catch (aiErr: any) {
        console.warn('AI condensing fallback to local pedagogical rules:', aiErr.message);
        finalPlan = condenseLessonPlanTo4PagesLocally(plan);
      }

      // Always guarantee 4-page local calibration
      finalPlan = condenseLessonPlanTo4PagesLocally(finalPlan);
      onPlanUpdate(finalPlan);

      const newEstimate = estimateA4Pages(finalPlan);
      setSuccessToast(
        `Đã rút gọn thành công kế hoạch bài dạy: Hiện tại ${newEstimate.wordCount} từ (~${newEstimate.estimatedPages} trang A4 chuẩn Word)`
      );
      setTimeout(() => setSuccessToast(null), 4000);
    } catch (err: any) {
      alert('Lỗi rút gọn kế hoạch bài dạy: ' + (err.message || err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(OFFICIAL_4_PAGE_CONDENSE_PROMPT);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 3000);
  };

  const handleDownloadDocx = async () => {
    try {
      await downloadLessonPlan4PagesDocx(plan, schoolName);
    } catch (err) {
      if (onExportWordDirect) {
        onExportWordDirect();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-indigo-100 max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-700/60 rounded-xl border border-indigo-400/30">
              <Scissors className="w-5 h-5 text-indigo-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg">
                  Rút Gọn Kế Hoạch Dạy Học Còn 4 Trang A4
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-indigo-500/40 text-indigo-100 border border-indigo-400/40">
                  CV 2345 / BGDĐT-GDTH
                </span>
              </div>
              <p className="text-xs text-indigo-200 mt-0.5">
                Thuật toán tinh gọn nội dung, giữ trọn 4 bước sư phạm và ngữ liệu chuẩn SGK
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-indigo-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Alert */}
        {successToast && (
          <div className="bg-emerald-50 border-b border-emerald-200 p-3 text-xs text-emerald-900 flex items-center gap-2 shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">{successToast}</span>
          </div>
        )}

        {/* Body Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Card 1: Estimated Page Count */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 block">
                Số trang Word A4 dự kiến
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-indigo-900">
                  {estimate.estimatedPages}
                </span>
                <span className="text-xs font-semibold text-slate-600">trang A4</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 mt-2 overflow-hidden">
                <div
                  className={`h-full transition-all rounded-full ${
                    estimate.status === 'optimal_4_pages'
                      ? 'bg-emerald-500'
                      : estimate.status === 'too_long'
                      ? 'bg-rose-500'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min(100, (estimate.estimatedPages / 4) * 100)}%` }}
                />
              </div>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border inline-block mt-1 ${estimate.badgeColor}`}>
                {estimate.statusText}
              </span>
            </div>

            {/* Card 2: Word Count & Target */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 block">
                Tổng số từ ngữ (Word count)
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-800">
                  {estimate.wordCount.toLocaleString('vi-VN')}
                </span>
                <span className="text-xs font-semibold text-slate-600">từ</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Ngưỡng chuẩn tối ưu: <strong>1.400 – 1.650 từ</strong> (Times New Roman 14pt, giãn dòng 1.15, lề 2-2-3-2cm)
              </p>
            </div>

            {/* Card 3: Pedagogical Steps Guard */}
            <div className="p-3.5 bg-indigo-50/60 border border-indigo-200 rounded-xl space-y-1.5">
              <span className="text-[11px] font-bold text-indigo-950 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-700" />
                Kiểm định Công văn 2345
              </span>
              <ul className="text-[10px] space-y-1 text-slate-700 font-medium">
                <li className="flex items-center gap-1 text-emerald-800">
                  <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>Đủ 4 bước: a) Giao nhiệm vụ, b) Thực hiện, c) Báo cáo, d) Nhận xét</span>
                </li>
                <li className="flex items-center gap-1 text-emerald-800">
                  <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>Giữ nguyên câu hỏi - câu trả lời: - GV hỏi: ..., - HS: ...</span>
                </li>
                <li className="flex items-center gap-1 text-emerald-800">
                  <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>Không dùng bảng 2 cột GV/HS, giữ nguyên các gạch đầu dòng</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Action Row */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/70 via-purple-50/40 to-slate-50 rounded-xl border border-indigo-200 space-y-3">
            <h4 className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Thao tác rút gọn và xuất bản
            </h4>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExecuteCondense}
                disabled={isProcessing}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center gap-2 disabled:opacity-50"
              >
                <Scissors className="w-4 h-4" />
                <span>{isProcessing ? 'Đang tinh gọn kế hoạch...' : 'Tự động rút gọn chuẩn 4 trang (AI)'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadDocx}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Xuất Word chuẩn 4 trang (.docx)</span>
              </button>

              <button
                type="button"
                onClick={handleCopyPrompt}
                className="px-3.5 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2"
              >
                {copiedPrompt ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
                <span>{copiedPrompt ? 'Đã sao chép Prompt' : 'Sao chép Prompt rút gọn'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPromptBox((prev) => !prev)}
                className="px-3 py-2 text-xs font-bold text-indigo-800 hover:text-indigo-950 flex items-center gap-1 cursor-pointer ml-auto"
              >
                <span>{showPromptBox ? 'Ẩn chi tiết Prompt' : 'Xem nội dung Prompt'}</span>
                {showPromptBox ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Collapsible Prompt Viewer */}
          {showPromptBox && (
            <div className="rounded-xl border border-indigo-200 bg-slate-900 text-slate-100 p-4 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-700">
                <span className="font-bold text-indigo-300 text-xs">
                  VĂN BẢN HỆ THỐNG PROMPT RÚT GỌN 4 TRANG A4
                </span>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-sans font-bold flex items-center gap-1 cursor-pointer"
                >
                  {copiedPrompt ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPrompt ? 'Đã chép' : 'Sao chép toàn bộ'}</span>
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-200 max-h-72 overflow-y-auto pr-1">
                {OFFICIAL_4_PAGE_CONDENSE_PROMPT}
              </pre>
            </div>
          )}

          {/* Quick Specifications Guide */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <h5 className="text-xs font-bold text-slate-800">
              Quy chuẩn kỹ thuật Word khi in ấn và lưu trữ:
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-600">
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-semibold">Khổ giấy</span>
                <strong className="text-slate-800">A4 Dọc (Portrait)</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-semibold">Phông & Cỡ chữ</span>
                <strong className="text-slate-800">Times New Roman 14pt</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-semibold">Giãn dòng</span>
                <strong className="text-slate-800">1.15 lines (line: 276)</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-semibold">Căn lề chuẩn CV</span>
                <strong className="text-slate-800">Trái 3cm, Trên-Dưới-Phải 2cm</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500">
            EduNLS AI &bull; Chuẩn hóa Kế hoạch bài dạy theo CV 2345/BGDĐT-GDTH
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
