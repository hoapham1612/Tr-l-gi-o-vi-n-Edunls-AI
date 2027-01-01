import React, { useState } from 'react';
import {
  Cpu,
  Sparkles,
  BookOpen,
  Monitor,
  Search,
  MessageSquare,
  Palette,
  ShieldAlert,
  GraduationCap,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  RefreshCw,
  Info,
  Layers,
  Award,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { GradeLevel, Subject } from '../../types';
import {
  DIGITAL_COMPETENCY_DOMAINS,
  PROFICIENCY_LEVELS_TT02,
} from '../../data/mockData';
import { StatusBadge } from '../common/StatusBadge';
import { aiService } from '../../services/aiService';

interface DigitalCompetencyProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
}

export const DigitalCompetency: React.FC<DigitalCompetencyProps> = ({
  selectedGrade,
  hasAiKey,
}) => {
  const [activeGrade, setActiveGrade] = useState<GradeLevel>(selectedGrade || 3);
  const [selectedDomainId, setSelectedDomainId] = useState<string>('dom-1');
  const [showLevelsModal, setShowLevelsModal] = useState<boolean>(false);
  const [targetSubject, setTargetSubject] = useState<Subject>('Toán');
  const [targetTopic, setTargetTopic] = useState<string>('Hình tam giác, hình tứ giác');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const [generatedSuggestion, setGeneratedSuggestion] = useState<{
    activityName: string;
    domainCode: string;
    description: string;
    tool: string;
    safetyAdvice: string;
    source: 'sample' | 'ai';
  } | null>({
    activityName: 'Khám phá hình học qua góc nhìn kỹ thuật số',
    domainCode: 'M5: Sáng tạo nội dung số (NLTP 5.1 & 5.4)',
    description:
      'Học sinh sử dụng phần mềm Paint hoặc máy tính bảng để dùng công cụ vẽ đường thẳng nối các điểm tạo thành hình tam giác, tô màu các góc và lưu ảnh vào thư mục bài tập của nhóm.',
    tool: 'MS Paint / Bảng tương tác',
    safetyAdvice:
      'Nhắc nhở học sinh ngồi thẳng lưng, cách màn hình 40cm, thực hiện quy tắc 20-20-20 bảo vệ mắt.',
    source: 'sample',
  });

  const getDomainIcon = (domainNumber: number) => {
    switch (domainNumber) {
      case 1:
        return Monitor;
      case 2:
        return Search;
      case 3:
        return MessageSquare;
      case 4:
        return ShieldAlert;
      case 5:
        return Palette;
      case 6:
        return GraduationCap;
      default:
        return Cpu;
    }
  };

  const currentDomainObj =
    DIGITAL_COMPETENCY_DOMAINS.find((d) => d.id === selectedDomainId) ||
    DIGITAL_COMPETENCY_DOMAINS[0];

  const handleGenerateNLS = async () => {
    setIsGenerating(true);
    setAiError(null);

    const prompt = `Bạn là chuyên gia sư phạm tiểu học. Hãy gợi ý 1 hoạt động tích hợp Năng lực số (NLS) cụ thể, thiết thực cho học sinh Lớp ${activeGrade} theo đúng Thông tư 02/2025/TT-BGDĐT:
- Môn học: ${targetSubject}
- Tên bài dạy: ${targetTopic}
- Miền năng lực lựa chọn: ${currentDomainObj.code} - ${currentDomainObj.name}
- Yêu cầu cấp Tiểu học: Đạt mức Bậc 1 (Lớp 1-3) hoặc Bậc 2 (Lớp 4-5) trong khung 8 bậc Thông tư 02/2025/TT-BGDĐT.

Hãy trình bày cụ thể:
1. Tên hoạt động số hấp dẫn
2. Mã năng lực thành phần cụ thể (trong số 24 năng lực của TT 02)
3. Các bước học sinh thao tác trên lớp
4. Thiết bị/phần mềm đề xuất
5. Lưu ý an toàn công nghệ và công thái học bảo vệ thị giác trẻ em.`;

    try {
      const response = await aiService.generateText(prompt);

      setGeneratedSuggestion({
        activityName: `Tích hợp NLS (${currentDomainObj.code}): ${targetTopic}`,
        domainCode: `${currentDomainObj.code}: ${currentDomainObj.name} (Bậc ${activeGrade <= 3 ? 1 : 2})`,
        description: response.text,
        tool: currentDomainObj.suggestedTools[0]?.name || 'Thiết bị số dạy học tiểu học',
        safetyAdvice: 'Thực hiện quy tắc 20-20-20 bảo vệ mắt và giữ khoảng cách màn hình 40-50cm cho học sinh.',
        source: 'ai',
      });
    } catch (err: any) {
      console.error('Error generating NLS:', err);
      setAiError(err.message || 'Không thể tạo gợi ý năng lực số từ AI. Vui lòng thử lại.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopySuggestion = () => {
    if (!generatedSuggestion) return;
    const text = `${generatedSuggestion.activityName}
Miền năng lực: ${generatedSuggestion.domainCode}
Công cụ: ${generatedSuggestion.tool}

Chi tiết hoạt động:
${generatedSuggestion.description}

Lưu ý an toàn:
${generatedSuggestion.safetyAdvice}`;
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
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
              <Cpu className="w-5 h-5" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              Tích hợp Năng lực số (NLS) theo Thông tư 02/2025/TT-BGDĐT
            </h2>
            <StatusBadge status="active" label="Đã kiểm thử hoạt động" />
          </div>
          <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
            Chuẩn hóa thống nhất <strong>6 miền năng lực</strong>, <strong>24 năng lực thành phần</strong> và <strong>8 bậc năng lực</strong> theo Thông tư 02/2025/TT-BGDĐT. Cấp Tiểu học (Lớp 1–5) hình thành nền tảng <strong>Bậc 1 và Bậc 2</strong> trải rộng cả 6 miền, trang bị kỹ năng số an toàn, lành mạnh cho học sinh.
          </p>
        </div>

        <button
          onClick={() => setShowLevelsModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer shrink-0 shadow-2xs"
        >
          <Award className="w-4 h-4 text-indigo-600" />
          Bảng 8 Bậc Năng lực số (TT 02)
        </button>
      </div>

      {/* Grade Selector Strip */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 flex-wrap">
          <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Yêu cầu Năng lực số cho học sinh:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {([1, 2, 3, 4, 5] as GradeLevel[]).map((g) => (
              <button
                key={g}
                onClick={() => setActiveGrade(g)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeGrade === g
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Lớp {g} (Bậc {g <= 3 ? 1 : 2})
              </button>
            ))}
          </div>
        </div>

        <span className="text-xs text-indigo-700 font-semibold bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">
          Tiểu học: Bậc 1 (Lớp 1-3) & Bậc 2 (Lớp 4-5)
        </span>
      </div>

      {/* 6 Domains Grid (Exactly 6 domains per Circular 02/2025/TT-BGDDT) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
            6 Miền Năng lực số chuẩn hóa (Thông tư 02/2025/TT-BGDĐT)
          </h3>
          <span className="text-xs text-indigo-600 font-semibold">
            Đầy đủ 6 miền • 24 NLTP
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {DIGITAL_COMPETENCY_DOMAINS.map((domain) => {
            const Icon = getDomainIcon(domain.domainNumber);
            const isSelected = selectedDomainId === domain.id;
            return (
              <button
                key={domain.id}
                onClick={() => setSelectedDomainId(domain.id)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-indigo-50 text-indigo-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded uppercase">
                      {domain.code}
                    </span>
                  </div>

                  <h4 className="font-bold text-xs text-slate-900 mb-1 leading-snug break-words">
                    {domain.name}
                  </h4>

                  <p className="text-[11px] text-slate-500 leading-snug break-words">
                    {domain.shortDesc}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] font-semibold text-indigo-600 flex items-center justify-between">
                  <span>Chi tiết Lớp {activeGrade}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Domain Details & AI Integrator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 4 Sub-Competencies of this Domain + Grade Recommendations (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase">
                {currentDomainObj.code} • THÔNG TƯ 02/2025/TT-BGDĐT
              </span>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {currentDomainObj.name}
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700">
              Trọng tâm Lớp {activeGrade} (Bậc {activeGrade <= 3 ? 1 : 2})
            </span>
          </div>

          {/* Primary Focus */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase mb-1.5">
              Trọng tâm sư phạm tiểu học:
            </h4>
            <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
              {currentDomainObj.primaryFocus}
            </p>
          </div>

          {/* 4 Sub-Competencies */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-1.5 mb-2.5">
              <Layers className="w-4 h-4 text-indigo-600" />
              4 Năng lực thành phần của {currentDomainObj.code}:
            </h4>
            <div className="space-y-2.5">
              {currentDomainObj.subCompetencies.map((sub) => (
                <div
                  key={sub.code}
                  className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1 hover:border-indigo-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-indigo-900">
                      {sub.code}. {sub.name}
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 whitespace-nowrap">
                      NLTP {sub.code}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {sub.description}
                  </p>
                  <p className="text-[11px] text-emerald-800 font-medium bg-emerald-50/60 px-2 py-1 rounded mt-1">
                    🎯 <strong>Yêu cầu tiểu học:</strong> {sub.primaryTarget}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Grade specific recommendations */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase mb-2">
              Hoạt động cụ thể cho học sinh Lớp {activeGrade}:
            </h4>
            <div className="space-y-2">
              {currentDomainObj.gradeRecommendations[activeGrade]?.map((rec, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50/50 border border-emerald-100 text-xs text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{rec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Tools */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase mb-2">
              Công cụ số đề xuất phù hợp học sinh tiểu học:
            </h4>
            <div className="grid sm:grid-cols-2 gap-2">
              {currentDomainObj.suggestedTools.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 transition-colors"
                >
                  <div className="font-bold text-xs text-slate-900 flex items-center justify-between">
                    <span>{tool.name}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {tool.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: AI Suggestion Generator (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Tạo ý tưởng tích hợp NLS vào bài dạy
            </h3>
            <span className="text-[10px] bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded">
              Gemini AI
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Môn học:
              </label>
              <select
                value={targetSubject}
                onChange={(e) => setTargetSubject(e.target.value as Subject)}
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 bg-white text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Toán">Toán</option>
                <option value="Tiếng Việt">Tiếng Việt</option>
                <option value="Tự nhiên và Xã hội">Tự nhiên và Xã hội</option>
                <option value="Khoa học">Khoa học</option>
                <option value="Lịch sử và Địa lí">Lịch sử và Địa lí</option>
                <option value="Tin học và Công nghệ">Tin học và Công nghệ</option>
                <option value="Đạo đức">Đạo đức</option>
                <option value="Hoạt động trải nghiệm">Hoạt động trải nghiệm</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Tên bài dạy:
              </label>
              <input
                type="text"
                value={targetTopic}
                onChange={(e) => setTargetTopic(e.target.value)}
                placeholder="VD: Cây xanh quanh em, Ôn tập bảng nhân 2..."
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              onClick={handleGenerateNLS}
              disabled={isGenerating}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang phân tích ý tưởng NLS Thông tư 02...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Gợi ý hoạt động số chuẩn TT 02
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

          {/* Generated Result Card */}
          {generatedSuggestion && (
            <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50/70 to-blue-50/70 border border-indigo-200 space-y-3 text-xs text-slate-700">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-bold text-indigo-900 leading-snug">
                  {generatedSuggestion.activityName}
                </span>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                      generatedSuggestion.source === 'ai'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-white text-indigo-700'
                    }`}
                  >
                    {generatedSuggestion.source === 'ai' ? 'Sinh bởi AI' : 'Mẫu tham khảo'}
                  </span>
                  <button
                    onClick={handleCopySuggestion}
                    className="p-1 rounded bg-white text-slate-600 hover:text-indigo-600 border border-slate-200"
                    title="Sao chép gợi ý"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="text-[11px] font-semibold text-indigo-800 bg-white/80 p-2 rounded-lg border border-indigo-100">
                📌 {generatedSuggestion.domainCode}
              </div>

              <div className="text-[11px] text-slate-800 whitespace-pre-line leading-relaxed max-h-72 overflow-y-auto">
                {generatedSuggestion.description}
              </div>

              <div className="pt-2 border-t border-indigo-200/60 text-[11px] text-amber-900 bg-amber-50/80 p-2.5 rounded-lg flex items-start gap-1.5">
                <Info className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong>An toàn số & Thể chất:</strong> {generatedSuggestion.safetyAdvice}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal: 8 Proficiency Levels under TT 02/2025/TT-BGDĐT */}
      {showLevelsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-gradient-to-r from-indigo-700 to-blue-800 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-base">
                  8 Bậc Năng lực số chuẩn hóa (Thông tư 02/2025/TT-BGDĐT)
                </h3>
              </div>
              <button
                onClick={() => setShowLevelsModal(false)}
                className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-3 text-xs">
              <p className="text-slate-600 leading-relaxed mb-3">
                Thông tư 02/2025/TT-BGDĐT quy định 8 bậc năng lực liên thông xuyên suốt từ mầm non, phổ thông đến đại học. Cấp Tiểu học (Lớp 1 đến Lớp 5) có mục tiêu trọng tâm là <strong>Bậc 1 và Bậc 2</strong> trên cả 6 miền năng lực:
              </p>

              <div className="space-y-2.5">
                {PROFICIENCY_LEVELS_TT02.map((lvl) => (
                  <div
                    key={lvl.levelNumber}
                    className={`p-3.5 rounded-xl border ${
                      lvl.levelNumber <= 2
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                      <span className="font-bold text-slate-900 text-xs">
                        {lvl.title}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          lvl.levelNumber <= 2
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {lvl.scope}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      {lvl.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setShowLevelsModal(false)}
                className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
