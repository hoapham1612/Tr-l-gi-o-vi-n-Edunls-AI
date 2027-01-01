import React from 'react';
import { X, BookCheck, ShieldCheck, FileText, CheckCircle2, Cpu } from 'lucide-react';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-700 to-indigo-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookCheck className="w-5 h-5 text-blue-200" />
            <div>
              <h3 className="font-bold text-base">Cẩm nang Quy chuẩn Sư phạm Tiểu học</h3>
              <p className="text-xs text-blue-100">
                Thông tư 02/2025/TT-BGDĐT • Công văn 2345/BGDĐT-GDTH • Thông tư 27/2020/BGDĐT
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700">
          {/* Section 1: Thông tư 02/2025/TT-BGDĐT */}
          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-indigo-950">
              <Cpu className="w-4 h-4 text-indigo-700" />
              1. Khung Năng lực số theo Thông tư số 02/2025/TT-BGDĐT
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Theo Thông tư 02/2025/TT-BGDĐT của Bộ GD&ĐT, Khung năng lực số cho người học gồm <strong>6 miền</strong>, <strong>24 năng lực thành phần</strong> và <strong>8 bậc năng lực</strong> thống nhất cho toàn bộ hệ thống giáo dục quốc dân:
            </p>

            <div className="grid sm:grid-cols-2 gap-2 text-xs pt-1">
              <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                <span className="font-bold text-indigo-900 block">Miền 1: Vận hành thiết bị & phần mềm (4 NLTP)</span>
                <span className="text-slate-600 text-[11px]">Sử dụng thiết bị, ứng dụng học tập, kết nối mạng và xử lý sự cố cơ bản.</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                <span className="font-bold text-indigo-900 block">Miền 2: Thông tin và dữ liệu (4 NLTP)</span>
                <span className="text-slate-600 text-[11px]">Tìm kiếm, lọc, đánh giá tính xác thực và lưu trữ dữ liệu an toàn.</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                <span className="font-bold text-indigo-900 block">Miền 3: Giao tiếp & hợp tác số (4 NLTP)</span>
                <span className="text-slate-600 text-[11px]">Tương tác trực tuyến, chia sẻ tài liệu và văn hóa ứng xử số (Netiquette).</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                <span className="font-bold text-indigo-900 block">Miền 4: An toàn số (4 NLTP)</span>
                <span className="text-slate-600 text-[11px]">Bảo mật dữ liệu, quyền riêng tư, thị lực (20-20-20) và phòng chống lừa đảo.</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                <span className="font-bold text-indigo-900 block">Miền 5: Sáng tạo nội dung số (4 NLTP)</span>
                <span className="text-slate-600 text-[11px]">Soạn thảo văn bản, vẽ tranh, tạo bài trình chiếu và tư duy lập trình khối lệnh.</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-indigo-100">
                <span className="font-bold text-indigo-900 block">Miền 6: Học tập & phát triển số (4 NLTP)</span>
                <span className="text-slate-600 text-[11px]">Tự học qua bài giảng số, giải quyết vấn đề và tiếp cận công nghệ mới (AI).</span>
              </div>
            </div>

            <div className="p-3 bg-white rounded-lg border border-indigo-100 text-xs">
              <span className="font-bold text-indigo-900">8 Bậc năng lực chuẩn hóa:</span>
              <p className="text-slate-600 mt-1">
                • <strong>Bậc 1 & Bậc 2 (Cơ bản):</strong> Trọng tâm của học sinh Tiểu học (Lớp 1–5 trải đều cả 6 miền, không cắt giảm còn 5 miền).<br />
                • <strong>Bậc 3 & Bậc 4 (Trung cấp):</strong> Cấp THCS.<br />
                • <strong>Bậc 5 & Bậc 6 (Nâng cao):</strong> Cấp THPT.<br />
                • <strong>Bậc 7 & Bậc 8 (Chuyên sâu):</strong> Đại học và Chuyên gia.
              </p>
            </div>
          </div>

          {/* Section 2: CV 2345 */}
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
            <div className="flex items-center gap-2 font-bold text-blue-900 mb-2">
              <FileText className="w-4 h-4 text-blue-700" />
              2. Công văn số 2345/BGDĐT-GDTH về Xây dựng Kế hoạch bài dạy
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Mỗi kế hoạch bài dạy ở cấp tiểu học phải bảo đảm chuỗi 4 hoạt động học tập cơ bản:
            </p>
            <div className="grid sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-white rounded-lg border border-blue-100">
                <span className="font-bold text-blue-800">Hoạt động 1: Mở đầu / Khởi động</span>
                <p className="text-slate-600 mt-1">
                  Tạo tâm thế hứng thú thông qua bài hát, trò chơi ngắn, câu đố hoặc tình huống gợi mở.
                </p>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-blue-100">
                <span className="font-bold text-blue-800">Hoạt động 2: Hình thành kiến thức mới</span>
                <p className="text-slate-600 mt-1">
                  Tổ chức cho học sinh thao tác trên đồ dùng trực quan, quan sát tranh ảnh để tự rút ra kiến thức.
                </p>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-blue-100">
                <span className="font-bold text-blue-800">Hoạt động 3: Luyện tập, thực hành</span>
                <p className="text-slate-600 mt-1">
                  Làm việc cá nhân hoặc cặp đôi trên bảng con, phiếu bài tập để củng cố kỹ năng vừa học.
                </p>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-blue-100">
                <span className="font-bold text-blue-800">Hoạt động 4: Vận dụng, trải nghiệm</span>
                <p className="text-slate-600 mt-1">
                  Liên hệ thực tế đời sống gia đình, môi trường xung quanh, giáo dục thái độ và phẩm chất.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Thông tư 27 */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
            <div className="flex items-center gap-2 font-bold text-emerald-950 mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              3. Đánh giá học sinh theo Thông tư số 27/2020/BGDĐT
            </div>
            <p className="text-xs text-slate-600 mb-2">
              Đề kiểm tra định kì được xây dựng theo 3 mức độ nhận thức đo lường chính xác:
            </p>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Mức 1 (Nhận biết - chiếm khoảng 40%):</strong> Học sinh nhắc lại hoặc mô tả được kiến thức, kĩ năng đã học; thực hiện được theo mẫu.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Mức 2 (Kết nối/Thông hiểu - chiếm khoảng 40%):</strong> Kết nối, sắp xếp được các kiến thức đã học để giải quyết vấn đề tương tự.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Mức 3 (Vận dụng - chiếm khoảng 20%):</strong> Vận dụng kiến thức, kĩ năng để giải quyết các vấn đề mới trong học tập hoặc tình huống thực tế.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Đã hiểu & Tiếp tục
          </button>
        </div>
      </div>
    </div>
  );
};
