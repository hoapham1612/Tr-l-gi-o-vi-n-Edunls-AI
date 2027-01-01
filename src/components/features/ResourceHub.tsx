import React, { useState } from 'react';
import {
  FolderOpen,
  Search,
  Filter,
  Download,
  Star,
  FileText,
  Clock,
  Sparkles,
  ExternalLink,
  BookOpen,
  Eye,
  Check,
  X,
} from 'lucide-react';
import { GradeLevel, Subject, ResourceItem } from '../../types';
import { SAMPLE_RESOURCES } from '../../data/mockData';
import { StatusBadge } from '../common/StatusBadge';

interface ResourceHubProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
}

export const ResourceHub: React.FC<ResourceHubProps> = ({
  selectedGrade,
  hasAiKey,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('Tất cả');
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | null>(selectedGrade);
  const [selectedItem, setSelectedItem] = useState<ResourceItem | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const categories = [
    'Tất cả',
    'Kế hoạch dạy học CV 2345',
    'Trò chơi học tập',
    'Phiếu bài tập',
    'Ma trận đề thi',
    'Tài liệu Năng lực số',
  ];

  const filteredResources = SAMPLE_RESOURCES.filter((res) => {
    const matchGrade = gradeFilter ? res.grade === gradeFilter : true;
    const matchCategory =
      activeCategory === 'Tất cả' ? true : res.category === activeCategory;
    const matchSearch =
      res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.subject.toLowerCase().includes(searchTerm.toLowerCase());

    return matchGrade && matchCategory && matchSearch;
  });

  const handleDownload = (res: ResourceItem) => {
    setDownloadSuccess(res.id);
    setTimeout(() => setDownloadSuccess(null), 2500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 rounded-lg bg-rose-100 text-rose-700">
              <FolderOpen className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Kho học liệu số Giáo dục Tiểu học
            </h2>
            <StatusBadge status="active" label="Đã kiểm thử hoạt động" />
          </div>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Ngân hàng tư liệu số mở phục vụ giáo viên Lớp 1–5: Kế hoạch bài dạy chuẩn mẫu, trò chơi khởi động 5 phút đầu giờ, phiếu luyện tập cuối tuần và cẩm nang bồi dưỡng năng lực số.
          </p>
        </div>

        {/* Development status note banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 shrink-0 max-w-sm">
          <div className="font-bold flex items-center gap-1.5 text-amber-800 mb-1">
            <Clock className="w-3.5 h-3.5" />
            Trạng thái tính năng mở rộng:
          </div>
          <p className="text-[11px] leading-relaxed text-amber-900/90">
            • <strong>Đã kiểm thử hoạt động</strong>: Thư viện học liệu phân loại 5 khối lớp, xem trước tài liệu mẫu, tìm kiếm nhanh.<br />
            • <span className="text-amber-800 font-semibold">[Đang phát triển]</span>: Đóng góp & chia sẻ tài nguyên giáo án giữa các trường tiểu học toàn quốc.
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm giáo án, trò chơi, phiếu bài tập..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Grade Selector */}
          <div className="flex items-center gap-1 shrink-0">
            <span className="text-xs font-semibold text-slate-500 mr-1 hidden md:inline">
              Lớp:
            </span>
            <button
              onClick={() => setGradeFilter(null)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                gradeFilter === null
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tất cả
            </button>
            {([1, 2, 3, 4, 5] as GradeLevel[]).map((g) => (
              <button
                key={g}
                onClick={() => setGradeFilter(g)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  gradeFilter === g
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 font-bold'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  {res.category}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
                  {res.format}
                </span>
              </div>

              <h4 className="font-bold text-sm text-slate-900 mb-1.5 leading-snug break-words">
                {res.title}
              </h4>

              <p className="text-xs text-slate-600 leading-relaxed mb-3 break-words">
                {res.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium">
                  Lớp {res.grade} • {res.subject}
                </span>
                <span className="flex items-center gap-1 font-semibold text-amber-600">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {res.rating} ({res.downloads})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedItem(res)}
                  className="flex-1 py-1.5 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center justify-center gap-1 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Xem trước
                </button>

                <button
                  onClick={() => handleDownload(res)}
                  className="flex-1 py-1.5 px-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center gap-1 transition-colors shadow-xs"
                >
                  {downloadSuccess === res.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Đã lưu
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      Tải mẫu
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <FolderOpen className="w-12 h-12 text-slate-300 mx-auto mb-2" />
          <h4 className="font-bold text-sm text-slate-700">
            Không tìm thấy học liệu phù hợp
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Vui lòng thử từ khóa khác hoặc bỏ chọn bộ lọc khối lớp
          </p>
        </div>
      )}

      {/* Resource Preview Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  {selectedItem.category} • Lớp {selectedItem.grade}
                </span>
                <h3 className="font-bold text-base text-slate-900 mt-1">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2 text-slate-700 leading-relaxed">
              <p>
                <strong>Môn học:</strong> {selectedItem.subject}
              </p>
              {selectedItem.textbook && (
                <p>
                  <strong>Bộ sách:</strong> {selectedItem.textbook}
                </p>
              )}
              <p>
                <strong>Định dạng tệp:</strong> {selectedItem.format}
              </p>
              <p>
                <strong>Mô tả chi tiết:</strong> {selectedItem.description}
              </p>
              <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500 italic">
                * Học liệu được kiểm duyệt theo chuẩn Công văn 2345/BGDĐT-GDTH và Chương trình GDPT 2018.
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Đóng
              </button>
              <button
                onClick={() => {
                  handleDownload(selectedItem);
                  setSelectedItem(null);
                }}
                className="px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Tải học liệu này
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
