import React, { useState, useEffect } from 'react';
import {
  FileText,
  Cpu,
  FileSpreadsheet,
  GraduationCap,
  Image as ImageIcon,
  Presentation,
  CheckCircle2,
  FolderOpen,
  ArrowRight,
  Sparkles,
  Award,
  BookOpen,
  Clock,
  Compass,
  Check,
  AlertCircle,
  Database,
  ShieldCheck,
} from 'lucide-react';
import { GradeLevel } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { aiService, AiHealthStatus } from '../../services/aiService';

interface DashboardProps {
  setActiveTab: (tab: any) => void;
  selectedGrade: GradeLevel | null;
  setSelectedGrade: (grade: GradeLevel | null) => void;
  hasAiKey: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  setActiveTab,
  selectedGrade,
  setSelectedGrade,
  hasAiKey,
}) => {
  const [aiHealth, setAiHealth] = useState<AiHealthStatus | null>(null);

  useEffect(() => {
    aiService.checkHealth().then((status) => {
      setAiHealth(status);
    });
  }, []);

  const features: {
    id: string;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
    tag: string;
    status: 'active' | 'beta' | 'developing';
    statusLabel: string;
    highlight: string;
    details: string;
  }[] = [
    {
      id: 'lesson-plan',
      title: 'Kế hoạch dạy học',
      desc: 'Thiết kế Kế hoạch bài dạy chuẩn CV 2345 chi tiết từng hoạt động, câu hỏi phân hóa, câu trả lời dự kiến và liên hệ thực tế.',
      icon: FileText,
      tag: 'Chuẩn 2345',
      status: 'active',
      statusLabel: 'Đã kiểm thử hoạt động',
      highlight: 'Đầy đủ YCCĐ & Đồ dùng dạy học',
      details: 'Xem trước chuẩn 4 bước, sao chép và tải văn bản Word (.doc)',
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-6 sm:p-8 shadow-xl shadow-blue-900/10 border border-blue-500/20">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-20 -bottom-16 w-80 h-80 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-blue-100 mb-4 border border-white/20 flex-wrap">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Nền tảng Trợ lý Giáo viên Tiểu học chuẩn Thông tư 02/2025/TT-BGDĐT & CV 2345</span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-3 leading-tight">
            Chào mừng Thầy Cô đến với <span className="text-sky-200">EDUNLS AI</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-blue-100 font-normal leading-relaxed mb-6">
            Trợ lý AI chuyên nghiệp hỗ trợ giáo viên Tiểu học từ <strong>Lớp 1 đến Lớp 5</strong> soạn thảo Kế hoạch bài dạy (Giáo án) chuẩn Công văn 2345, bám sát SGK và SGV Kết nối tri thức.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('lesson-plan')}
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-2 group cursor-pointer"
            >
              <FileText className="w-4 h-4 text-slate-950" />
              Soạn Kế hoạch bài dạy CV 2345 ngay
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Quick status bar */}
        <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-blue-200 block mb-0.5">Khối lớp hỗ trợ</span>
            <span className="font-bold text-white text-sm sm:text-base">Lớp 1, 2, 3, 4, 5</span>
          </div>
          <div>
            <span className="text-blue-200 block mb-0.5">Khung Năng lực số</span>
            <span className="font-bold text-white text-sm sm:text-base">Thông tư 02/2025/TT-BGDĐT</span>
          </div>
          <div>
            <span className="text-blue-200 block mb-0.5">Quy chuẩn sư phạm</span>
            <span className="font-bold text-white text-sm sm:text-base">CV 2345 & TT 27</span>
          </div>
          <div>
            <span className="text-blue-200 block mb-0.5">Kết nối AI Máy chủ</span>
            <span className="font-bold text-white text-sm sm:text-base flex items-center gap-1.5">
              {aiHealth?.ok ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Trực tuyến ({aiHealth.latencyMs}ms)
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  Đang khởi động
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Grade Selector Strip */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-700 font-semibold text-xs sm:text-sm">
          <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
          <span>Thầy cô đang phụ trách giảng dạy:</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setSelectedGrade(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedGrade === null
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tất cả khối lớp
          </button>
          {[1, 2, 3, 4, 5].map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGrade(g as GradeLevel)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedGrade === g
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Lớp {g}
            </button>
          ))}
        </div>
      </div>

      {/* 8 Core Feature Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Compass className="w-5 h-5 text-blue-600" />
              8 Chức năng Trợ lý Giáo viên Tiểu học
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Bấm vào từng tính năng để bắt đầu sử dụng ngay lập tức
            </p>
          </div>
          <span className="text-xs text-blue-700 font-bold bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Hệ sinh thái EDUNLS AI
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                onClick={() => setActiveTab(feature.id)}
                className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200 flex flex-col justify-between cursor-pointer relative"
              >
                <div>
                  <div className="flex items-start justify-between mb-3 gap-2">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center transition-colors shadow-xs shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] font-bold text-slate-400">
                        0{idx + 1}
                      </span>
                      <StatusBadge status={feature.status} label={feature.statusLabel} />
                    </div>
                  </div>

                  <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1.5 group-hover:text-blue-600 transition-colors leading-snug break-words">
                    {feature.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed mb-3 break-words">
                    {feature.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 mt-2">
                  <div className="text-[11px] font-semibold text-slate-700 mb-2 flex items-center gap-1 flex-wrap">
                    <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{feature.highlight}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
                    <span>Mở công cụ</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature Status & Roadmap Section */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-sm sm:text-base">
            Bảng theo dõi trạng thái kiểm thử & Kiến trúc hệ thống
          </h3>
        </div>
        <p className="text-xs text-slate-500 mb-5 leading-relaxed">
          Báo cáo trung thực tình trạng thực tế của từng phân hệ: Phân biệt rõ các tính năng đã kiểm thử hoạt động thật với AI, tính năng xử lý giao diện/xuất tệp, và các hạng mục mở rộng trong tương lai.
        </p>

        <div className="grid md:grid-cols-3 gap-4 text-xs">
          {/* Column 1: Hoạt động thật và đã kiểm thử */}
          <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-xs">
            <div className="flex items-center gap-2 text-emerald-800 font-bold mb-3 pb-2 border-b border-emerald-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Hoạt động thật và đã kiểm thử
            </div>
            <ul className="space-y-2 text-slate-700 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span><strong>Soạn giáo án CV 2345:</strong> Sinh bài dạy chuẩn 4 bước qua Gemini AI, xuất file Word (.doc), lưu máy cục bộ.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span><strong>Khung Năng lực số TT 02/2025/TT-BGDĐT:</strong> 6 miền, 24 năng lực, 8 bậc năng lực và sinh gợi ý hoạt động số bằng AI.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span><strong>Ma trận đề thi Thông tư 27:</strong> Bảng ma trận 3 mức độ nhận thức tính % điểm tự động, xuất Word (.doc) và đề kiểm tra kèm đáp án.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span><strong>Phân tích ảnh SGK (AI Vision):</strong> Tải ảnh trang sách thực tế và trích xuất OCR, YCCĐ qua Gemini 3.1 Flash Lite.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span><strong>Tạo PowerPoint:</strong> Trình diễn slide tương tác 16:9 trên web, kịch bản sư phạm giáo viên, xuất dàn ý Word (.doc).</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span><strong>Kiểm tra tài liệu CV 2345:</strong> Chấm điểm thể thức tự động, chỉ rõ lỗi mục tiêu và đề xuất sửa chữa từ AI.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span><strong>Kho học liệu số:</strong> Lọc 5 khối lớp, tìm kiếm nhanh và xem trước/tải tài liệu mẫu.</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Xử lý Tệp & Lưu trữ */}
          <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-xs">
            <div className="flex items-center gap-2 text-blue-800 font-bold mb-3 pb-2 border-b border-blue-100">
              <Database className="w-4 h-4 text-blue-600" />
              Lưu trữ & Xuất tệp Sư phạm
            </div>
            <ul className="space-y-2 text-slate-700 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-blue-600 font-bold shrink-0">📁</span>
                <span><strong>Xuất file Word (.doc):</strong> Định dạng HTML Word XML tương thích 100% với Microsoft Word, giữ nguyên bảng ma trận và tiêu đề chuẩn Sở GD&ĐT.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-blue-600 font-bold shrink-0">📁</span>
                <span><strong>Lưu trữ cục bộ (Local Storage):</strong> Quản lý kho bài giảng và ma trận cá nhân của giáo viên mà không lo mất dữ liệu.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-blue-600 font-bold shrink-0">📁</span>
                <span><strong>Chế độ In trang sư phạm:</strong> Tối ưu hóa CSS `@media print` cho giáo án và đề thi rõ nét khi in trên giấy A4.</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Kế hoạch mở rộng */}
          <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-xs">
            <div className="flex items-center gap-2 text-amber-800 font-bold mb-3 pb-2 border-b border-amber-100">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              Đang phát triển (Chưa hoàn thiện)
            </div>
            <ul className="space-y-2 text-slate-700 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold shrink-0">⏳</span>
                <span>
                  <strong>Tải tệp .pptx hiệu ứng Canva</strong>: Cần tích hợp thư viện pptxgenjs để tạo tệp binary .pptx trực tiếp.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold shrink-0">⏳</span>
                <span>
                  <strong>Chấm bài viết tay học sinh</strong>: Đang chuẩn bị dữ liệu nhận diện nét chữ tiểu học Việt Nam.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold shrink-0">⏳</span>
                <span>
                  <strong>Đồng bộ Firebase Cloud</strong>: Kiến trúc `storageService` đã sẵn sàng, có thể nâng cấp lên Firestore khi người dùng yêu cầu đồng bộ liên thiết bị.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
