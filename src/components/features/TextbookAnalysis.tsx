import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Sparkles,
  FileText,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
  Clock,
  Eye,
  AlertCircle,
  Download,
} from 'lucide-react';
import { GradeLevel } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { aiService } from '../../services/aiService';
import { exportService } from '../../services/exportService';

interface TextbookAnalysisProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
}

export const TextbookAnalysis: React.FC<TextbookAnalysisProps> = ({
  selectedGrade,
  hasAiKey,
}) => {
  const [selectedSample, setSelectedSample] = useState<string>('sample-1');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [analysisOrigin, setAnalysisOrigin] = useState<'sample' | 'ai'>('sample');

  const [analysisResult, setAnalysisResult] = useState<{
    textbookName: string;
    lessonName: string;
    ocrExtracted: string[];
    yccdGoals: string[];
    suggestedQuestions: string[];
    teachingActivity: string;
  }>({
    textbookName: 'Toán 2 - Sách Cánh Diều (Trang 34)',
    lessonName: 'Phép cộng (có nhớ) trong phạm vi 100 (tiếp theo)',
    ocrExtracted: [
      'Bài toán: Có 28 que tính, thêm 5 que tính. Hỏi có tất cả bao nhiêu que tính?',
      'Thao tác mẫu: 28 + 5 = ?',
      'Bước 1: 8 + 5 = 13, viết 3 nhớ 1.',
      'Bước 2: 2 thêm 1 bằng 3, viết 3. Kết quả bằng 33.',
      'Bài tập 1: Đặt tính rồi tính: 35 + 7; 48 + 4; 69 + 6.',
    ],
    yccdGoals: [
      'Biết thực hiện phép cộng dạng 28 + 5 (cộng số có hai chữ số với số có một chữ số có nhớ).',
      'Vận dụng giải bài toán thực tế đơn giản có liên quan đến phép cộng.',
      'Rèn luyện tính cẩn thận khi thực hiện thao tác nhớ 1 sang hàng chục.',
    ],
    suggestedQuestions: [
      '1. (Gợi mở trực quan): "Nhìn vào bó que tính trên trang sách, các con thấy bạn nhỏ làm thao tác gì trước?"',
      '2. (Hình thành quy tắc): "Khi lấy 8 que cộng 5 que được 13 que, chúng ta bó thành 1 chục que tính và còn dư mấy que rời?"',
      '3. (Vận dụng nâng cao): "Nếu cô có 29 quả cam và mua thêm 4 quả nữa, ai có thể nhẩm nhanh số cam giúp cô?"',
    ],
    teachingActivity:
      'Tổ chức trò chơi "Tiếp sức bó que tính": Chia lớp thành 4 đội. Mỗi lượt học sinh lên bảng gắn bó chục và que rời để hoàn thành phép cộng nhanh nhất.',
  });

  const sampleImages = [
    {
      id: 'sample-1',
      title: 'Toán 2: Phép cộng có nhớ',
      series: 'Cánh Diều',
      previewColor: 'from-amber-100 to-amber-200 border-amber-300',
    },
    {
      id: 'sample-2',
      title: 'Tiếng Việt 1: Bài vần "an - at"',
      series: 'Kết nối tri thức',
      previewColor: 'from-blue-100 to-blue-200 border-blue-300',
    },
    {
      id: 'sample-3',
      title: 'TNXH 3: Cơ quan bài tiết nước tiểu',
      series: 'Chân trời sáng tạo',
      previewColor: 'from-emerald-100 to-emerald-200 border-emerald-300',
    },
  ];

  const handleSelectSample = (id: string) => {
    setSelectedSample(id);
    setUploadedImage(null);
    setAnalysisOrigin('sample');
    setAiError(null);

    if (id === 'sample-1') {
      setAnalysisResult({
        textbookName: 'Toán 2 - Sách Cánh Diều (Trang 34)',
        lessonName: 'Phép cộng (có nhớ) trong phạm vi 100 (tiếp theo)',
        ocrExtracted: [
          'Bài toán: Có 28 que tính, thêm 5 que tính. Hỏi có tất cả bao nhiêu que tính?',
          'Thao tác mẫu: 28 + 5 = 33.',
          'Bài tập 1: Đặt tính rồi tính: 35 + 7; 48 + 4; 69 + 6.',
          'Bài tập 2: Giải toán có lời văn về vườn cam của bác Tư.',
        ],
        yccdGoals: [
          'Thực hiện thành thạo phép tính cộng có nhớ dạng 28 + 5.',
          'Nêu đúng câu trả lời và viết phép tính trong bài toán thực tế.',
        ],
        suggestedQuestions: [
          '8 cộng 5 bằng bao nhiêu? Ta viết mấy và nhớ mấy?',
          'Tại sao số 5 phải đặt thẳng cột với số 8?',
        ],
        teachingActivity: 'Trò chơi "Ong non tìm mật": Nối đúng phép tính với kết quả.',
      });
    } else if (id === 'sample-2') {
      setAnalysisResult({
        textbookName: 'Tiếng Việt 1 - Sách Kết nối tri thức (Trang 48)',
        lessonName: 'Bài 22: Vần an - at',
        ocrExtracted: [
          'Vần an: a - n - an.',
          'Vần at: a - t - at.',
          'Từ ngữ ứng dụng: hoa sen, đàn gà, bãi cát, quạt nan.',
          'Câu ứng dụng: Đàn gà con đi lon ton tìm mồi trên bãi cát.',
        ],
        yccdGoals: [
          'Nhận biết và đọc đúng các vần an, at; đọc trơn các từ ngữ và câu ứng dụng.',
          'Viết đúng chữ ghi vần an, at và từ ngữ tương ứng vào vở.',
        ],
        suggestedQuestions: [
          'Hai vần "an" và "at" giống nhau ở chữ gì và khác nhau ở chữ gì?',
          'Tìm trong bức tranh những con vật nào có tên chứa vần "an"?',
        ],
        teachingActivity: 'Trò chơi "Ghép vần thần tốc" với bộ thẻ chữ cái nhựa.',
      });
    } else {
      setAnalysisResult({
        textbookName: 'Tự nhiên và Xã hội 3 - Chân trời sáng tạo (Trang 62)',
        lessonName: 'Cơ quan bài tiết nước tiểu',
        ocrExtracted: [
          'Hình 1: Sơ đồ cơ quan bài tiết nước tiểu.',
          'Các bộ phận: Hai quả thận, hai ống dẫn nước tiểu, bóng đái, ống đái.',
          'Câu hỏi thảo luận: Nước tiểu được tạo ra ở đâu và thải ra ngoài theo con đường nào?',
        ],
        yccdGoals: [
          'Chỉ và nói được tên các bộ phận chính của cơ quan bài tiết nước tiểu trên sơ đồ.',
          'Hình thành thói quen uống đủ nước và không nhịn tiểu để bảo vệ sức khỏe.',
        ],
        suggestedQuestions: [
          'Thận có hình dáng giống hạt gì mà chúng ta thường thấy?',
          'Điều gì sẽ xảy ra nếu chúng ta có thói quen nhịn đi tiểu?',
        ],
        teachingActivity: 'Sử dụng mô hình 3D tương tác hoặc đất nặn mô phỏng 2 quả thận.',
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 15 * 1024 * 1024) {
        setAiError('Ảnh quá lớn (>15MB). Vui lòng chọn ảnh nhỏ hơn.');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setUploadedImage(base64);
        triggerAiAnalysis(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerAiAnalysis = async (imgData: string) => {
    setIsAnalyzing(true);
    setAiError(null);

    const promptText = `Bạn là trợ lý giáo viên tiểu học EDUNLS AI. Hãy phân tích trang sách giáo khoa này:
1. Trích xuất chính xác toàn bộ văn bản, bài tập, đề toán hoặc hình ảnh (OCR)
2. Xác định các Yêu cầu cần đạt (mục tiêu) tương ứng theo Chương trình GDPT 2018
3. Đề xuất 3-4 câu hỏi gợi mở sư phạm cho giáo viên
4. Đề xuất 1 trò chơi học tập hoặc hoạt động tích hợp năng lực số sinh động.`;

    try {
      const response = await aiService.analyzeTextbookImage(imgData, promptText);

      setAnalysisResult({
        textbookName: 'Ảnh trang sách do Giáo viên tải lên',
        lessonName: 'Phân tích tự động bởi Gemini AI Vision',
        ocrExtracted: [response.text],
        yccdGoals: [
          'Mục tiêu được xây dựng dựa trên hình ảnh thực tế trang sách do AI phân tích.',
          'Bám sát chuẩn kiến thức, kĩ năng Chương trình GDPT 2018.',
        ],
        suggestedQuestions: [
          'Giáo viên sử dụng nội dung phân tích chi tiết của AI để đặt câu hỏi tương tác với học sinh.',
        ],
        teachingActivity: 'Hoạt động trải nghiệm gợi ý từ Gemini AI Vision.',
      });
      setAnalysisOrigin('ai');
    } catch (err: any) {
      console.error('Error analyzing image:', err);
      setAiError(err.message || 'Không thể phân tích ảnh bằng AI Vision. Vui lòng kiểm tra định dạng ảnh và thử lại.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleExportWord = () => {
    const htmlContent = `
      <h2>KẾT QUẢ PHÂN TÍCH TRANG SÁCH GIÁO KHOA</h2>
      <p><b>Bộ sách / Trang:</b> ${analysisResult.textbookName}</p>
      <p><b>Bài học:</b> ${analysisResult.lessonName}</p>

      <h3>1. Văn bản & Bài tập trích xuất (OCR)</h3>
      ${analysisResult.ocrExtracted.map((t) => `<p style="white-space: pre-line;">${t}</p>`).join('')}

      <h3>2. Yêu cầu cần đạt đề xuất</h3>
      <ul>
        ${analysisResult.yccdGoals.map((g) => `<li>${g}</li>`).join('')}
      </ul>

      <h3>3. Hệ thống câu hỏi gợi mở</h3>
      ${analysisResult.suggestedQuestions.map((q) => `<p>${q}</p>`).join('')}

      <h3>4. Gợi ý hoạt động trải nghiệm / Trò chơi học tập</h3>
      <p>${analysisResult.teachingActivity}</p>
    `;

    exportService.exportToWord('Phan_tich_SGK_EDUNLS_AI', analysisResult.lessonName, htmlContent);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
              <ImageIcon className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Phân tích ảnh Sách giáo khoa (AI Vision)
            </h2>
            <StatusBadge status="active" label="Đã kiểm thử hoạt động" />
          </div>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Sử dụng thị giác máy tính AI nhận diện nhanh hình ảnh trang sách (Kết nối tri thức, Cánh Diều, Chân trời sáng tạo) để tự động trích xuất nội dung, phân tích Yêu cầu cần đạt và gợi ý câu hỏi gợi mở sư phạm.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 shrink-0 max-w-sm">
          <div className="font-bold flex items-center gap-1.5 text-amber-800 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Trạng thái xử lý thị giác:
          </div>
          <p className="text-[11px] leading-relaxed text-amber-950">
            {analysisOrigin === 'ai'
              ? '✓ Kết quả phân tích ảnh chụp thực tế bằng mô hình Gemini AI Vision.'
              : '• Đang hiển thị kết quả phân tích mẫu. Thầy Cô có thể tải ảnh chụp trang sách từ máy tính hoặc điện thoại.'}
          </p>
        </div>
      </div>

      {aiError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{aiError}</span>
        </div>
      )}

      {/* Main Grid: Upload & Preview Left (5 cols), Analysis Results Right (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Image Selector */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
            <Upload className="w-4 h-4 text-blue-600" />
            Chọn ảnh trang sách hoặc tải ảnh mới
          </h3>

          {/* Sample images buttons */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-600 block">
              Trang sách mẫu thử nghiệm nhanh:
            </span>
            <div className="grid grid-cols-1 gap-2">
              {sampleImages.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleSelectSample(s.id)}
                  className={`p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                    selectedSample === s.id && !uploadedImage
                      ? 'border-blue-500 bg-blue-50/70 shadow-xs font-bold text-blue-900'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-lg bg-gradient-to-tr ${s.previewColor} flex items-center justify-center font-bold text-[10px] text-slate-800`}
                    >
                      SGK
                    </div>
                    <div>
                      <div>{s.title}</div>
                      <div className="text-[10px] text-slate-500 font-normal">{s.series}</div>
                    </div>
                  </div>
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Upload Area */}
          <div>
            <span className="text-xs font-semibold text-slate-600 block mb-1.5">
              Hoặc tải ảnh chụp từ điện thoại / máy tính:
            </span>
            <label className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-6 text-center block cursor-pointer bg-slate-50/50 hover:bg-blue-50/30 transition-all">
              <Upload className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <span className="text-xs font-bold text-slate-800 block">
                Bấm để chọn ảnh trang sách
              </span>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                Hỗ trợ định dạng JPG, PNG, WEBP (tối đa 15MB)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Visual Display */}
          <div className="p-3 bg-slate-100 rounded-xl border border-slate-200 text-center">
            {uploadedImage ? (
              <img
                src={uploadedImage}
                alt="Ảnh tải lên"
                className="max-h-56 mx-auto rounded-lg object-contain shadow-xs"
              />
            ) : (
              <div className="py-8 px-4 text-xs text-slate-500">
                <ImageIcon className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <span>Đang hiển thị phân tích theo mẫu: <strong>{selectedSample}</strong></span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Analysis Results */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase">
                {analysisResult.textbookName}
              </span>
              <h3 className="text-base font-bold text-slate-900">
                {analysisResult.lessonName}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {isAnalyzing ? (
                <div className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold bg-blue-50 px-2.5 py-1 rounded-full animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  AI Vision đang phân tích...
                </div>
              ) : (
                <button
                  onClick={handleExportWord}
                  className="px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Xuất Word (.doc)
                </button>
              )}
            </div>
          </div>

          {/* 1. OCR text extraction */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-1.5 mb-2">
              <FileText className="w-4 h-4 text-blue-600" />
              1. Văn bản & Bài tập trích xuất từ trang sách (OCR)
            </h4>
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5 text-xs text-slate-700 max-h-64 overflow-y-auto">
              {analysisResult.ocrExtracted.map((line, idx) => (
                <div key={idx} className="whitespace-pre-line leading-relaxed">
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* 2. YCCD Goals */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-1.5 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              2. Mục tiêu & Yêu cầu cần đạt tương ứng (CT GDPT 2018)
            </h4>
            <div className="space-y-1.5 text-xs text-slate-700">
              {analysisResult.yccdGoals.map((goal, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-emerald-50/60 border border-emerald-100 rounded-lg flex items-start gap-2"
                >
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>{goal}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Pedagogical Questions */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-1.5 mb-2">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              3. Hệ thống câu hỏi gợi mở đề xuất cho giáo viên
            </h4>
            <div className="space-y-2 text-xs text-slate-700">
              {analysisResult.suggestedQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-amber-50/60 border border-amber-100 rounded-xl leading-relaxed font-medium"
                >
                  {q}
                </div>
              ))}
            </div>
          </div>

          {/* 4. Teaching Activity */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-xs">
            <h4 className="font-bold text-blue-900 uppercase flex items-center gap-1.5 mb-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              4. Gợi ý hoạt động trải nghiệm / trò chơi tương tác:
            </h4>
            <p className="text-slate-700 leading-relaxed">
              {analysisResult.teachingActivity}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
