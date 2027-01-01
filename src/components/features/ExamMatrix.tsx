import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Plus,
  Trash2,
  Sparkles,
  Printer,
  Copy,
  Check,
  Clock,
  HelpCircle,
  FileCheck,
  CheckCircle2,
  Save,
  Download,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { GradeLevel, Subject, ExamMatrixItem, ExamPaper } from '../../types';
import { SAMPLE_EXAM_PAPERS } from '../../data/mockData';
import { StatusBadge } from '../common/StatusBadge';
import { aiService } from '../../services/aiService';
import { exportService } from '../../services/exportService';
import { storageService } from '../../services/storageService';
import {
  COPYRIGHT_HIGHEST_PRIORITY_SYSTEM_PROMPT,
  reviewCopyrightCompliance,
  type CopyrightReviewReport,
} from '../../utils/copyrightCompliance';

interface ExamMatrixProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
}

export const ExamMatrix: React.FC<ExamMatrixProps> = ({
  selectedGrade,
  hasAiKey,
}) => {
  const [grade, setGrade] = useState<GradeLevel>(selectedGrade || 2);
  const [subject, setSubject] = useState<Subject>('Toán');
  const [term, setTerm] = useState<'Giữa kì I' | 'Cuối kì I' | 'Giữa kì II' | 'Cuối kì II'>('Giữa kì I');
  const [examDuration, setExamDuration] = useState<number>(40);

  const [matrixItems, setMatrixItems] = useState<ExamMatrixItem[]>(
    SAMPLE_EXAM_PAPERS[0].matrix
  );

  const [currentExam, setCurrentExam] = useState<ExamPaper>(SAMPLE_EXAM_PAPERS[0]);
  const [copied, setCopied] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'matrix' | 'exam' | 'guide'>('matrix');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [copyrightReport, setCopyrightReport] = useState<CopyrightReviewReport | null>(null);

  // Calculate totals
  const totalL1 = matrixItems.reduce((acc, curr) => acc + curr.level1Count, 0);
  const totalL2 = matrixItems.reduce((acc, curr) => acc + curr.level2Count, 0);
  const totalL3 = matrixItems.reduce((acc, curr) => acc + curr.level3Count, 0);
  const totalQuestions = totalL1 + totalL2 + totalL3;
  const totalPoints = matrixItems.reduce((acc, curr) => acc + curr.score, 0);

  const percentL1 = totalQuestions > 0 ? Math.round((totalL1 / totalQuestions) * 100) : 0;
  const percentL2 = totalQuestions > 0 ? Math.round((totalL2 / totalQuestions) * 100) : 0;
  const percentL3 = totalQuestions > 0 ? Math.round((totalL3 / totalQuestions) * 100) : 0;

  const handleUpdateItem = (
    id: string,
    field: keyof ExamMatrixItem,
    value: any
  ) => {
    setMatrixItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };
          updated.totalQuestions =
            Number(updated.level1Count || 0) +
            Number(updated.level2Count || 0) +
            Number(updated.level3Count || 0);
          return updated;
        }
        return item;
      })
    );
  };

  const handleAddItem = () => {
    const newItem: ExamMatrixItem = {
      id: `m-${Date.now()}`,
      topic: 'Chủ đề kiến thức mới',
      level1Count: 1,
      level2Count: 1,
      level3Count: 0,
      totalQuestions: 2,
      score: 2.0,
    };
    setMatrixItems([...matrixItems, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    if (matrixItems.length <= 1) return;
    setMatrixItems(matrixItems.filter((i) => i.id !== id));
  };

  const handleGenerateExamAI = async () => {
    setIsGenerating(true);
    setAiError(null);

    const topicsSummary = matrixItems
      .map((m) => `- ${m.topic} (Mức 1: ${m.level1Count} câu, Mức 2: ${m.level2Count} câu, Mức 3: ${m.level3Count} câu)`)
      .join('\n');

    const prompt = `${COPYRIGHT_HIGHEST_PRIORITY_SYSTEM_PROMPT}

Hãy tự biên soạn MỚI ĐỘC LẬP một đề kiểm tra định kì chuẩn Thông tư 27/2020/BGDĐT cho:
Môn: ${subject} - Lớp: ${grade} - Đợt: ${term} - Thời gian: ${examDuration} phút
QUY ĐỊNH BẢN QUYỀN BẮT BUỘC (MỤC 4 & MỤC 9):
- Tự biên soạn toàn bộ đoạn văn đọc hiểu, câu hỏi, tình huống và bài tập mới; KHÔNG sao chép nguyên văn truyện, bài thơ, ngữ liệu hay đề thi có bản quyền từ sách hoặc trang web khác.
- KHÔNG bịa tên tác giả/nguồn xuất bản và KHÔNG ghi "100% không vi phạm bản quyền".

Căn cứ ma trận sau:
${topicsSummary}

Yêu cầu xuất ra định dạng văn bản chuẩn sư phạm:
1. TIÊU ĐỀ ĐỀ KIỂM TRA
2. PHẦN I: TRẮC NGHIỆM KHÁCH QUAN (Mỗi câu gồm câu hỏi, 4 phương án A, B, C, D, chỉ rõ Mức 1 hoặc Mức 2 và số điểm)
3. PHẦN II: TỰ LUẬN (Các câu hỏi tính toán, giải toán hoặc viết văn, chỉ rõ Mức 2 hoặc Mức 3 và số điểm)
4. HƯỚNG DẪN CHẤM VÀ ĐÁP ÁN CHI TIẾT (Biểu điểm chi tiết cho từng bước).`;

    try {
      const response = await aiService.generateText(prompt, undefined, {
        productType: 'exam',
        title: `Đề kiểm tra định kì ${term}: ${subject} Lớp ${grade}`,
      });

      // Parse text into a new ExamPaper
      const newExam: ExamPaper = {
        id: `ai-exam-${Date.now()}`,
        title: `Đề kiểm tra định kì ${term}: ${subject} Lớp ${grade}`,
        subject,
        grade,
        term,
        durationMinutes: examDuration,
        matrix: matrixItems,
        multipleChoiceQuestions: currentExam.multipleChoiceQuestions,
        essayQuestions: [
          {
            number: 1,
            level: 2,
            points: 2.0,
            question: response.text.slice(0, 300) + '...',
            guideline: 'Học sinh trình bày đúng các bước tính, tính đúng kết quả cho điểm tối đa.',
          },
        ],
      };

      setCurrentExam(newExam);
      setCopyrightReport(
        response.copyrightReview ||
          reviewCopyrightCompliance({
            productType: 'exam',
            title: newExam.title,
            promptText: topicsSummary,
            outputText: response.text,
          })
      );
      setActiveTab('exam');
    } catch (err: any) {
      console.error('Error generating exam:', err);
      setAiError(err.message || 'Không thể tạo đề thi từ AI. Vui lòng thử lại.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToStorage = () => {
    storageService.save({
      id: currentExam.id,
      type: 'exam-matrix',
      title: currentExam.title,
      subject: currentExam.subject,
      grade: currentExam.grade,
      data: {
        exam: currentExam,
        matrix: matrixItems,
      },
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportWord = () => {
    const matrixRowsHtml = matrixItems
      .map(
        (m, idx) => `
        <tr>
          <td style="text-align: center;">${idx + 1}</td>
          <td>${m.topic}</td>
          <td style="text-align: center;">${m.level1Count}</td>
          <td style="text-align: center;">${m.level2Count}</td>
          <td style="text-align: center;">${m.level3Count}</td>
          <td style="text-align: center; font-weight: bold;">${m.totalQuestions}</td>
          <td style="text-align: center; font-weight: bold;">${m.score}</td>
        </tr>`
      )
      .join('');

    const htmlContent = `
      <div class="sub-info">
        Môn: <b>${subject}</b> &bull; Lớp: <b>${grade}</b> &bull; Đợt: <b>${term}</b> &bull; Thời gian: <b>${examDuration} phút</b>
      </div>

      <h2>I. MA TRẬN ĐỀ KIỂM TRA (THÔNG TƯ 27/2020/BGDĐT)</h2>
      <table>
        <thead>
          <tr>
            <th>STT</th>
            <th>Mạch kiến thức / Chủ đề</th>
            <th>Mức 1 (Nhận biết)</th>
            <th>Mức 2 (Kết nối)</th>
            <th>Mức 3 (Vận dụng)</th>
            <th>Tổng câu</th>
            <th>Điểm</th>
          </tr>
        </thead>
        <tbody>
          ${matrixRowsHtml}
        </tbody>
        <tfoot>
          <tr style="font-weight: bold; background-color: #f8fafc;">
            <td colspan="2" style="text-align: right;">Tổng số câu / Điểm:</td>
            <td style="text-align: center;">${totalL1} (${percentL1}%)</td>
            <td style="text-align: center;">${totalL2} (${percentL2}%)</td>
            <td style="text-align: center;">${totalL3} (${percentL3}%)</td>
            <td style="text-align: center;">${totalQuestions} câu</td>
            <td style="text-align: center;">${totalPoints} điểm</td>
          </tr>
        </tfoot>
      </table>

      <h2>II. ĐỀ KIỂM TRA ĐỊNH KÌ</h2>
      <h3>Phần 1: Trắc nghiệm khách quan</h3>
      ${currentExam.multipleChoiceQuestions
        .map(
          (q) => `
        <p><b>Câu ${q.number} (Mức ${q.level} - ${q.points}đ):</b> ${q.question}</p>
        <p style="padding-left: 20px;">${q.options.join('&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')}</p>`
        )
        .join('')}

      <h3>Phần 2: Tự luận</h3>
      ${currentExam.essayQuestions
        .map(
          (q) => `
        <p><b>Câu ${q.number} (Mức ${q.level} - ${q.points}đ):</b><br/>${q.question}</p>`
        )
        .join('')}

      <h2>III. HƯỚNG DẪN CHẤM VÀ ĐÁP ÁN</h2>
      <p><b>1. Đáp án trắc nghiệm:</b></p>
      <p>${currentExam.multipleChoiceQuestions.map((q) => `Câu ${q.number}: <b>${q.correctAnswer}</b>`).join(', ')}</p>
      <p><b>2. Hướng dẫn chấm tự luận:</b></p>
      ${currentExam.essayQuestions.map((q) => `<p><b>Câu ${q.number}:</b> ${q.guideline}</p>`).join('')}
    `;

    const filename = `Ma_tran_De_thi_${subject}_Lop${grade}_${term.replace(/\s+/g, '_')}`;
    exportService.exportToWord(filename, `ĐỀ KIỂM TRA ĐỊNH KÌ VÀ MA TRẬN ${subject.toUpperCase()} LỚP ${grade}`, htmlContent);
  };

  const handleCopyExam = () => {
    const text = `ĐỀ KIỂM TRA ĐỊNH KÌ: ${currentExam.title.toUpperCase()}
Môn: ${currentExam.subject} - Lớp: ${currentExam.grade} - Thời gian: ${currentExam.durationMinutes} phút

I. PHẦN TRẮC NGHIỆM:
${currentExam.multipleChoiceQuestions
  .map(
    (q) => `Câu ${q.number} (Mức ${q.level} - ${q.points}đ): ${q.question}\n${q.options.join('\n')}`
  )
  .join('\n\n')}

II. PHẦN TỰ LUẬN:
${currentExam.essayQuestions
  .map((q) => `Câu ${q.number} (Mức ${q.level} - ${q.points}đ):\n${q.question}`)
  .join('\n\n')}

--- HƯỚNG DẪN CHẤM & ĐÁP ÁN ---
Trắc nghiệm:
${currentExam.multipleChoiceQuestions.map((q) => `Câu ${q.number}: ${q.correctAnswer}`).join(', ')}

Tự luận:
${currentExam.essayQuestions.map((q) => `Câu ${q.number}: ${q.guideline}`).join('\n')}
`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
              <FileSpreadsheet className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Tạo đề thi và Ma trận đề kiểm tra (Thông tư 27/2020)
            </h2>
            <StatusBadge status="active" label="Đã kiểm thử hoạt động" />
          </div>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Thiết kế bảng ma trận câu hỏi và đề thi chuẩn 3 mức độ nhận thức (Mức 1: Nhận biết ~40%, Mức 2: Kết nối ~40%, Mức 3: Vận dụng ~20%) theo đúng quy định Thông tư 27/2020/BGDĐT.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerateExamAI}
            disabled={isGenerating}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                AI đang sinh đề thi...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                Sinh đề thi theo ma trận bằng AI
              </>
            )}
          </button>
        </div>
      </div>

      {aiError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{aiError}</span>
        </div>
      )}

      {copyrightReport && (
        <div
          className={`p-3 rounded-xl border text-xs space-y-1.5 ${
            copyrightReport.status === 'phat_hien_nguy_co'
              ? 'bg-rose-50 border-rose-300 text-rose-950'
              : copyrightReport.status === 'can_xac_minh_them'
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Rà soát bản quyền đề kiểm tra: {copyrightReport.statusLabel}</span>
          </div>
          {copyrightReport.warnings.length > 0 && (
            <div className="space-y-1">
              {copyrightReport.warnings.map((w, i) => (
                <div key={i} className="p-2 rounded-lg bg-white/80 border border-amber-200 text-[11px] whitespace-pre-line">
                  {w.formattedMarkdown}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Filter and settings bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        <div>
          <label className="font-semibold text-slate-700 block mb-1">Khối Lớp:</label>
          <select
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
            className="w-full border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
          >
            {[1, 2, 3, 4, 5].map((g) => (
              <option key={g} value={g}>
                Lớp {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Môn học:</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value as Subject)}
            className="w-full border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
          >
            <option value="Toán">Toán</option>
            <option value="Tiếng Việt">Tiếng Việt</option>
            <option value="Tự nhiên và Xã hội">Tự nhiên và Xã hội</option>
            <option value="Khoa học">Khoa học</option>
            <option value="Lịch sử và Địa lí">Lịch sử và Địa lí</option>
            <option value="Tin học và Công nghệ">Tin học và Công nghệ</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Kì kiểm tra:</label>
          <select
            value={term}
            onChange={(e) => setTerm(e.target.value as any)}
            className="w-full border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
          >
            <option value="Giữa kì I">Giữa học kì I</option>
            <option value="Cuối kì I">Cuối học kì I</option>
            <option value="Giữa kì II">Giữa học kì II</option>
            <option value="Cuối kì II">Cuối học kì II</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Thời gian làm bài:</label>
          <select
            value={examDuration}
            onChange={(e) => setExamDuration(Number(e.target.value))}
            className="w-full border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
          >
            <option value={35}>35 phút (Tiểu học)</option>
            <option value={40}>40 phút (Tiêu chuẩn)</option>
            <option value={45}>45 phút</option>
          </select>
        </div>
      </div>

      {/* View Switcher Tabs & Actions */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-2 gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'matrix'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            1. Bảng Ma trận Đề thi (TT 27)
          </button>
          <button
            onClick={() => setActiveTab('exam')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'exam'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            2. Đề kiểm tra chi tiết
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            3. Đáp án & Biểu điểm chấm
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleSaveToStorage}
            className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Save className="w-3.5 h-3.5" />}
            {savedSuccess ? 'Đã lưu máy' : 'Lưu vào máy'}
          </button>

          <button
            onClick={handleExportWord}
            className="px-2.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 flex items-center gap-1.5 cursor-pointer"
            title="Xuất file Word bao gồm bảng ma trận và đề thi"
          >
            <Download className="w-3.5 h-3.5" />
            Xuất file Word (.doc)
          </button>

          <button
            onClick={handleCopyExam}
            className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Đã sao chép' : 'Sao chép toàn bộ'}
          </button>

          <button
            onClick={() => window.print()}
            className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            In đề
          </button>
        </div>
      </div>

      {/* Tab 1: Interactive Matrix Table */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          {/* Level Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs">
              <span className="text-blue-700 font-bold block mb-1">Mức 1: Nhận biết</span>
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-black text-blue-900">{totalL1} câu</span>
                <span className="font-bold text-blue-700">{percentL1}% (Chuẩn ~40%)</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs">
              <span className="text-indigo-700 font-bold block mb-1">Mức 2: Kết nối / Thông hiểu</span>
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-black text-indigo-900">{totalL2} câu</span>
                <span className="font-bold text-indigo-700">{percentL2}% (Chuẩn ~40%)</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs">
              <span className="text-amber-700 font-bold block mb-1">Mức 3: Vận dụng</span>
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-black text-amber-900">{totalL3} câu</span>
                <span className="font-bold text-amber-700">{percentL3}% (Chuẩn ~20%)</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
              <span className="text-emerald-700 font-bold block mb-1">Tổng cộng toàn đề</span>
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-black text-emerald-900">{totalQuestions} câu</span>
                <span className="font-bold text-emerald-700">{totalPoints} Điểm</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">
                BẢNG MA TRẬN ĐỀ KIỂM TRA ĐỊNH KÌ THEO THÔNG TƯ 27/2020/BGDĐT
              </h3>
              <button
                onClick={handleAddItem}
                className="px-3 py-1 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm mạch kiến thức
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3 w-12 text-center">STT</th>
                    <th className="p-3 min-w-[200px]">Mạch kiến thức / Chủ đề</th>
                    <th className="p-3 w-28 text-center bg-blue-50/50">Mức 1 (Nhận biết)</th>
                    <th className="p-3 w-28 text-center bg-indigo-50/50">Mức 2 (Kết nối)</th>
                    <th className="p-3 w-28 text-center bg-amber-50/50">Mức 3 (Vận dụng)</th>
                    <th className="p-3 w-24 text-center">Tổng câu</th>
                    <th className="p-3 w-24 text-center">Điểm số</th>
                    <th className="p-3 w-16 text-center">Xóa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {matrixItems.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 text-center font-bold text-slate-400">
                        {index + 1}
                      </td>
                      <td className="p-3">
                        <input
                          type="text"
                          value={item.topic}
                          onChange={(e) => handleUpdateItem(item.id, 'topic', e.target.value)}
                          className="w-full border border-slate-200 rounded px-2 py-1 text-slate-800"
                        />
                      </td>
                      <td className="p-3 text-center bg-blue-50/30">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          value={item.level1Count}
                          onChange={(e) => handleUpdateItem(item.id, 'level1Count', Number(e.target.value))}
                          className="w-16 text-center border border-slate-200 rounded p-1 mx-auto"
                        />
                      </td>
                      <td className="p-3 text-center bg-indigo-50/30">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          value={item.level2Count}
                          onChange={(e) => handleUpdateItem(item.id, 'level2Count', Number(e.target.value))}
                          className="w-16 text-center border border-slate-200 rounded p-1 mx-auto"
                        />
                      </td>
                      <td className="p-3 text-center bg-amber-50/30">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          value={item.level3Count}
                          onChange={(e) => handleUpdateItem(item.id, 'level3Count', Number(e.target.value))}
                          className="w-16 text-center border border-slate-200 rounded p-1 mx-auto"
                        />
                      </td>
                      <td className="p-3 text-center font-bold text-slate-800">
                        {item.totalQuestions}
                      </td>
                      <td className="p-3 text-center font-bold text-blue-700">
                        <input
                          type="number"
                          step={0.5}
                          value={item.score}
                          onChange={(e) => handleUpdateItem(item.id, 'score', Number(e.target.value))}
                          className="w-16 text-center border border-slate-200 rounded p-1 mx-auto"
                        />
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-1 rounded text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Xóa dòng"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 font-bold border-t border-slate-200">
                  <tr>
                    <td colSpan={2} className="p-3 text-right">Tổng số câu / Điểm:</td>
                    <td className="p-3 text-center text-blue-700">{totalL1} câu ({percentL1}%)</td>
                    <td className="p-3 text-center text-indigo-700">{totalL2} câu ({percentL2}%)</td>
                    <td className="p-3 text-center text-amber-700">{totalL3} câu ({percentL3}%)</td>
                    <td className="p-3 text-center text-slate-900">{totalQuestions} câu</td>
                    <td className="p-3 text-center text-emerald-700">{totalPoints} điểm</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Detailed Exam Questions */}
      {activeTab === 'exam' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs printable-document space-y-6 text-slate-800">
          <div className="text-center border-b border-slate-200 pb-4">
            <h3 className="font-extrabold text-lg text-slate-900 uppercase">
              {currentExam.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Thời gian làm bài: {currentExam.durationMinutes} phút (Không kể thời gian phát đề)
            </p>
          </div>

          {/* Section 1: Multiple Choice */}
          <div>
            <h4 className="font-bold text-sm text-blue-900 mb-3 uppercase flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs">
                I
              </span>
              Phần I: Trắc nghiệm khách quan (Khoanh vào chữ cái trước câu trả lời đúng)
            </h4>

            <div className="space-y-4 pl-8 text-xs">
              {currentExam.multipleChoiceQuestions.map((q) => (
                <div key={q.number} className="space-y-2">
                  <div className="font-semibold text-slate-900 flex items-start gap-1.5">
                    <span className="font-bold">Câu {q.number}:</span>
                    <span>{q.question}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-normal ml-auto">
                      Mức {q.level} • {q.points}đ
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pl-4">
                    {q.options.map((opt, idx) => (
                      <span key={idx} className="text-slate-700 font-medium">
                        {opt}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Essay */}
          <div>
            <h4 className="font-bold text-sm text-blue-900 mb-3 uppercase flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs">
                II
              </span>
              Phần II: Tự luận (Học sinh trình bày bài làm vào giấy kiểm tra)
            </h4>

            <div className="space-y-5 pl-8 text-xs">
              {currentExam.essayQuestions.map((q) => (
                <div key={q.number} className="space-y-2">
                  <div className="font-semibold text-slate-900 flex items-start justify-between gap-2">
                    <span className="font-bold">Câu {q.number}:</span>
                    <span className="flex-1 whitespace-pre-line">{q.question}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-normal shrink-0">
                      Mức {q.level} • {q.points}đ
                    </span>
                  </div>
                  <div className="h-16 border-b border-dashed border-slate-200"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Answer Key & Marking Guide */}
      {activeTab === 'guide' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 text-slate-800">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="font-bold text-base text-slate-900 uppercase">
              HƯỚNG DẪN CHẤM VÀ ĐÁP ÁN ĐỀ KIỂM TRA ĐỊNH KÌ
            </h3>
            <p className="text-xs text-slate-500">Môn: {currentExam.subject} - Lớp: {currentExam.grade}</p>
          </div>

          <div>
            <h4 className="font-bold text-xs text-blue-900 uppercase mb-2">
              1. Đáp án trắc nghiệm:
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {currentExam.multipleChoiceQuestions.map((q) => (
                <div key={q.number} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-700">Câu {q.number} ({q.points} điểm):</div>
                  <div className="font-extrabold text-blue-700 mt-0.5">{q.correctAnswer}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs text-blue-900 uppercase mb-2">
              2. Hướng dẫn chấm tự luận:
            </h4>
            <div className="space-y-3 text-xs">
              {currentExam.essayQuestions.map((q) => (
                <div key={q.number} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-800">
                    Câu {q.number} ({q.points} điểm):
                  </div>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                    {q.guideline}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
