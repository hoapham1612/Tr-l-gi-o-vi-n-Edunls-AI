import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Printer,
  Copy,
  Check,
  HeartHandshake,
  Clock,
  Layers,
  HelpCircle,
  FileText,
  Save,
  Download,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { GradeLevel, Subject } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { aiService } from '../../services/aiService';
import { exportService } from '../../services/exportService';
import { storageService } from '../../services/storageService';

interface ReviewGuideProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
}

export const ReviewGuide: React.FC<ReviewGuideProps> = ({
  selectedGrade,
  hasAiKey,
}) => {
  const [grade, setGrade] = useState<GradeLevel>(selectedGrade || 2);
  const [subject, setSubject] = useState<Subject>('Toán');
  const [term, setTerm] = useState<string>('Giữa học kì I');
  const [copied, setCopied] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [guideOrigin, setGuideOrigin] = useState<'sample' | 'ai'>('sample');

  const [reviewData, setReviewData] = useState<{
    title: string;
    term: string;
    theoryPoints: string[];
    multipleChoiceTasks: { q: string; options: string[]; ans: string }[];
    essayTasks: { q: string; details: string }[];
    parentTips: string[];
  }>({
    title: `ĐỀ CƯƠNG ÔN TẬP ĐỊNH KÌ: TOÁN - LỚP 2`,
    term: 'Giữa học kì I',
    theoryPoints: [
      'Nắm chắc bảng cộng, trừ có nhớ trong phạm vi 20 và thực hiện đặt tính thẳng cột phạm vi 100.',
      'Nhớ rõ đơn vị đo độ dài: 1 dm = 10 cm; 10 cm = 1 dm. Biết dùng thước thẳng có vạch chia cm để đo và vẽ đoạn thẳng.',
      'Nhận biết số liền trước (bằng số đã cho trừ 1) và số liền sau (bằng số đã cho cộng 1).',
      'Quy tắc giải toán có lời văn: Đọc kĩ đề, xác định bài toán cho biết gì, hỏi gì; lựa chọn phép tính phù hợp và ghi đáp số.',
    ],
    multipleChoiceTasks: [
      {
        q: '1. Số liền sau của số bé nhất có hai chữ số là:',
        options: ['A. 10', 'B. 11', 'C. 9', 'D. 12'],
        ans: 'B. 11 (Số bé nhất có hai chữ số là 10, liền sau là 11)',
      },
      {
        q: '2. Đoạn thẳng AB dài 1 dm, đoạn thẳng CD dài 8 cm. Đoạn thẳng nào dài hơn?',
        options: [
          'A. Đoạn thẳng AB dài hơn',
          'B. Đoạn thẳng CD dài hơn',
          'C. Hai đoạn thẳng bằng nhau',
          'D. Không so sánh được',
        ],
        ans: 'A. Đoạn thẳng AB dài hơn (1 dm = 10 cm > 8 cm)',
      },
      {
        q: '3. Phép tính nào dưới đây có kết quả bằng 54?',
        options: ['A. 28 + 26', 'B. 37 + 18', 'C. 46 + 9', 'D. 19 + 34'],
        ans: 'A. 28 + 26 = 54',
      },
    ],
    essayTasks: [
      {
        q: 'Bài 1: Đặt tính rồi tính (Chú ý đặt các chữ số cùng hàng thẳng cột với nhau):',
        details: 'a) 47 + 28           b) 65 + 19           c) 84 - 36           d) 52 - 17',
      },
      {
        q: 'Bài 2: Giải bài toán có lời văn:',
        details:
          'Mẹ mua về 45 bông hoa hồng và hoa cúc, trong đó có 27 bông hoa hồng. Hỏi mẹ mua bao nhiêu bông hoa cúc?',
      },
      {
        q: 'Bài 3 (Thử thách nâng cao):',
        details:
          'Tìm một số, biết rằng lấy số đó cộng với 18 rồi trừ đi 9 thì được kết quả là 35.',
      },
    ],
    parentTips: [
      'Không tạo áp lực điểm số cho con: Khích lệ tinh thần tự giác, mỗi ngày cùng con ôn tập từ 25 đến 35 phút.',
      'Sử dụng đồ dùng trực quan trong gia đình (hạt đỗ, que tính, đồ chơi) khi con gặp khó khăn trong việc trừ có nhớ.',
      'Rèn cho con thói quen tự kiểm tra lại bài làm từ trên xuống dưới trước khi gấp vở.',
      'Đảm bảo con ngủ đủ giấc và ăn uống đầy đủ trước các buổi kiểm tra định kì.',
    ],
  });

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    setAiError(null);

    const prompt = `Soạn đề cương ôn tập định kì cho học sinh tiểu học:
Môn: ${subject} - Lớp: ${grade} - Đợt kiểm tra: ${term}
Chương trình GDPT 2018.

Hãy soạn đầy đủ 4 phần rõ ràng:
I. TRỌNG TÂM KIẾN THỨC CẦN GHI NHỚ (4-5 ý chính, gạch đầu dòng ngắn gọn, dễ thuộc)
II. HỆ THỐNG CÂU HỎI TRẮC NGHIỆM ÔN LUYỆN (3 câu hỏi trắc nghiệm chuẩn kèm phương án và đáp án)
III. BÀI TẬP TỰ LUẬN TỰ RÈN Ở NHÀ (3 bài tập từ cơ bản đến nâng cao)
IV. LỜI KHUYÊN SƯ PHẠM DÀNH CHO PHỤ HUYNH ĐỒNG HÀNH (4 lời khuyên thiết thực).`;

    try {
      const response = await aiService.generateText(prompt);

      setReviewData({
        title: `ĐỀ CƯƠNG ÔN TẬP ĐỊNH KÌ: ${subject.toUpperCase()} - LỚP ${grade}`,
        term,
        theoryPoints: [
          `Nội dung trọng tâm ôn luyện ${subject} Lớp ${grade} đợt ${term}.`,
          'Học sinh ôn tập kĩ các dạng toán/tiếng Việt trọng tâm đã học.',
          'Rèn luyện kĩ năng trình bày bài cẩn thận, sạch đẹp.',
        ],
        multipleChoiceTasks: [
          {
            q: 'Câu hỏi ôn tập tổng hợp:',
            options: ['A. Phương án 1', 'B. Phương án 2', 'C. Phương án 3', 'D. Phương án 4'],
            ans: 'Tham khảo lời giải chi tiết bên dưới',
          },
        ],
        essayTasks: [
          {
            q: 'Hệ thống bài tập do AI biên soạn:',
            details: response.text,
          },
        ],
        parentTips: [
          'Duy trì thời gian biểu học tập và nghỉ ngơi hợp lý cho con.',
          'Động viên, khích lệ sự tiến bộ từng ngày của học sinh.',
        ],
      });
      setGuideOrigin('ai');
    } catch (err: any) {
      console.error('Error generating review guide:', err);
      setAiError(err.message || 'Không thể tạo đề cương từ AI. Vui lòng thử lại.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToStorage = () => {
    storageService.save({
      id: `review-${subject}-${grade}-${term}`,
      type: 'review-guide',
      title: reviewData.title,
      subject,
      grade,
      data: reviewData,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportWord = () => {
    const htmlContent = `
      <h2>${reviewData.title}</h2>
      <p style="text-align: center; font-style: italic;">Đợt: ${reviewData.term} &bull; Lớp: ${grade} &bull; Môn: ${subject}</p>

      <h3>I. TRỌNG TÂM KIẾN THỨC CẦN GHI NHỚ</h3>
      <ul>
        ${reviewData.theoryPoints.map((p) => `<li>${p}</li>`).join('')}
      </ul>

      <h3>II. HỆ THỐNG CÂU HỎI TRẮC NGHIỆM</h3>
      ${reviewData.multipleChoiceTasks
        .map(
          (t) => `
        <p><b>${t.q}</b></p>
        <p style="padding-left: 15px;">${t.options.join('&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')}</p>
        <p style="color: #15803d; font-size: 11pt;"><i>&rarr; Đáp án: ${t.ans}</i></p>`
        )
        .join('')}

      <h3>III. BÀI TẬP TỰ LUẬN TỰ RÈN Ở NHÀ</h3>
      ${reviewData.essayTasks
        .map(
          (t) => `
        <p><b>${t.q}</b></p>
        <p style="white-space: pre-line; padding-left: 15px;">${t.details}</p>`
        )
        .join('')}

      <h3>IV. LỜI KHUYÊN SƯ PHẠM DÀNH CHO PHỤ HUYNH</h3>
      <ul>
        ${reviewData.parentTips.map((tip) => `<li>${tip}</li>`).join('')}
      </ul>
    `;

    exportService.exportToWord(`De_cuong_on_tap_${subject}_Lop${grade}`, reviewData.title, htmlContent);
  };

  const handleCopy = () => {
    const text = `${reviewData.title} (${reviewData.term})
I. TRỌNG TÂM LÝ THUYẾT:
${reviewData.theoryPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}

II. BÀI TẬP TRẮC NGHIỆM TỰ LUYỆN:
${reviewData.multipleChoiceTasks.map((t) => `${t.q}\n${t.options.join('   ')}\n-> Đáp án: ${t.ans}`).join('\n\n')}

III. BÀI TẬP TỰ LUẬN:
${reviewData.essayTasks.map((t) => `${t.q}\n${t.details}`).join('\n\n')}

IV. LỜI KHUYÊN DÀNH CHO PHỤ HUYNH:
${reviewData.parentTips.map((p, i) => `- ${p}`).join('\n')}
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
              <GraduationCap className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Tạo Đề cương ôn tập Giữa kì & Cuối kì
            </h2>
            <StatusBadge status="active" label="Đã kiểm thử hoạt động" />
          </div>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Hỗ trợ giáo viên xây dựng đề cương củng cố kiến thức khoa học, dễ hiểu, kết hợp lý thuyết sơ đồ hóa, bài tập thực hành phân hóa và cẩm nang phối hợp cùng phụ huynh học sinh.
          </p>
        </div>

        <button
          onClick={handleGenerateAI}
          disabled={isGenerating}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              AI đang tạo đề cương...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              Tạo đề cương bằng AI
            </>
          )}
        </button>
      </div>

      {aiError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{aiError}</span>
        </div>
      )}

      {/* Control Strip */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Khối Lớp:</label>
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
              className="border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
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
              className="border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
            >
              <option value="Toán">Toán</option>
              <option value="Tiếng Việt">Tiếng Việt</option>
              <option value="Tự nhiên và Xã hội">Tự nhiên và Xã hội</option>
              <option value="Khoa học">Khoa học</option>
              <option value="Lịch sử và Địa lí">Lịch sử và Địa lí</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Đợt ôn tập:</label>
            <select
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
            >
              <option value="Giữa học kì I">Giữa học kì I</option>
              <option value="Cuối học kì I">Cuối học kì I</option>
              <option value="Giữa học kì II">Giữa học kì II</option>
              <option value="Cuối học kì II">Cuối học kì II</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleSaveToStorage}
            className="px-2.5 py-1.5 font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Save className="w-3.5 h-3.5" />}
            {savedSuccess ? 'Đã lưu máy' : 'Lưu vào máy'}
          </button>

          <button
            onClick={handleExportWord}
            className="px-2.5 py-1.5 font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Xuất Word (.doc)
          </button>

          <button
            onClick={handleCopy}
            className="px-2.5 py-1.5 font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Đã sao chép' : 'Sao chép đề cương'}
          </button>

          <button
            onClick={() => window.print()}
            className="px-2.5 py-1.5 font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            In đề cương
          </button>
        </div>
      </div>

      {/* Review Document Sheet */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs printable-document space-y-6 text-slate-800">
        <div className="text-center border-b border-slate-200 pb-4">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            TÀI LIỆU CỦNG CỐ KIẾN THỨC TIỂU HỌC
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
            {reviewData.title}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Đợt kiểm tra: <strong>{reviewData.term}</strong> • {guideOrigin === 'ai' ? 'Biên soạn bởi AI' : 'Mẫu tham khảo'}
          </p>
        </div>

        {/* Part 1: Theory */}
        <div>
          <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wide border-l-3 border-blue-600 pl-2.5 mb-3">
            I. TRỌNG TÂM KIẾN THỨC CẦN GHI NHỚ
          </h3>
          <div className="space-y-2 text-xs pl-3">
            {reviewData.theoryPoints.map((point, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-blue-50/50 border border-blue-100 flex items-start gap-2.5 leading-relaxed"
              >
                <span className="font-bold text-blue-700 shrink-0">{idx + 1}.</span>
                <span className="text-slate-700">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Multiple Choice */}
        <div>
          <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wide border-l-3 border-blue-600 pl-2.5 mb-3">
            II. HỆ THỐNG CÂU HỎI TRẮC NGHIỆM ÔN LUYỆN
          </h3>
          <div className="space-y-3 pl-3 text-xs">
            {reviewData.multipleChoiceTasks.map((task, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2"
              >
                <p className="font-bold text-slate-900">{task.q}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pl-2 text-slate-700">
                  {task.options.map((opt, i) => (
                    <span key={i} className="font-medium">
                      {opt}
                    </span>
                  ))}
                </div>
                <div className="text-[11px] text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md font-medium mt-1">
                  ✓ {task.ans}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Essay Exercises */}
        <div>
          <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wide border-l-3 border-blue-600 pl-2.5 mb-3">
            III. BÀI TẬP TỰ LUẬN TỰ RÈN Ở NHÀ
          </h3>
          <div className="space-y-3 pl-3 text-xs">
            {reviewData.essayTasks.map((task, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5"
              >
                <p className="font-bold text-slate-900">{task.q}</p>
                <p className="text-slate-700 whitespace-pre-line pl-2 leading-relaxed">
                  {task.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 4: Parent Tips */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs">
          <div className="flex items-center gap-2 font-bold text-amber-900 mb-2">
            <HeartHandshake className="w-4 h-4 text-amber-700" />
            IV. LỜI KHUYÊN SƯ PHẠM DÀNH CHO PHỤ HUYNH ĐỒNG HÀNH
          </div>
          <ul className="space-y-1.5 text-slate-700 pl-4 list-disc">
            {reviewData.parentTips.map((tip, idx) => (
              <li key={idx} className="leading-relaxed">
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
