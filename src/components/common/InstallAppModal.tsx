import React from 'react';
import { X, Smartphone, Share2, PlusSquare, Download, CheckCircle2, Apple } from 'lucide-react';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#fffef9] border-2 border-[#bde0b1] rounded-3xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header background decoration */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-lime-500 to-teal-500"></div>

        <div className="flex items-center justify-between pb-4 border-b border-emerald-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-xs">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#14331d]">
                Cài đặt ứng dụng lên màn hình chính
              </h2>
              <p className="text-xs text-emerald-800/70">
                Sử dụng như ứng dụng di động gốc trên iPhone, iPad & Android
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-emerald-800 hover:text-emerald-950 hover:bg-emerald-100 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto pr-1 flex-1">
          {/* iOS Section */}
          <div className="bg-gradient-to-br from-emerald-50/80 to-lime-50/50 border border-emerald-200 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-xl bg-black text-white flex items-center justify-center">
                <Apple className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-[#14331d]">
                Dành cho điện thoại iPhone / iPad (iOS Safari)
              </h3>
            </div>
            <ol className="space-y-2.5 text-xs text-emerald-950/85">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                <span>Mở trang web này bằng trình duyệt <strong className="text-emerald-900 font-bold">Safari</strong> trên iPhone hoặc iPad của thầy cô.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                <span className="flex items-center gap-1.5 flex-wrap">
                  Nhấn vào nút <strong className="text-emerald-900 font-bold inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-emerald-300"><Share2 className="w-3.5 h-3.5 text-blue-600" /> Chia sẻ (Share)</strong> ở thanh công cụ dưới cùng của Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                <span className="flex items-center gap-1.5 flex-wrap">
                  Cuộn xuống và chọn <strong className="text-emerald-900 font-bold inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-emerald-300"><PlusSquare className="w-3.5 h-3.5 text-emerald-600" /> Thêm vào Màn hình chính (Add to Home Screen)</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">4</span>
                <span>Nhấn <strong className="text-emerald-900 font-bold">Thêm (Add)</strong> ở góc trên bên phải. Biểu tượng Edunls AI sẽ xuất hiện trên màn hình chính như một app chuyên nghiệp!</span>
              </li>
            </ol>
          </div>

          {/* Android Section */}
          <div className="bg-gradient-to-br from-teal-50/80 to-emerald-50/50 border border-teal-200 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                <Smartphone className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-[#14331d]">
                Dành cho điện thoại Android (Chrome / Samsung Internet)
              </h3>
            </div>
            <ol className="space-y-2.5 text-xs text-emerald-950/85">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                <span>Mở trang web này bằng trình duyệt <strong className="text-teal-900 font-bold">Google Chrome</strong> trên điện thoại.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                <span>Nhấn vào biểu tượng <strong className="text-teal-900 font-bold">3 dấu chấm</strong> ở góc trên bên phải màn hình.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                <span>Chọn <strong className="text-teal-900 font-bold">Thêm vào màn hình chính</strong> hoặc <strong className="text-teal-900 font-bold">Cài đặt ứng dụng</strong>.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">4</span>
                <span>Xác nhận để hoàn tất. Ứng dụng sẽ hoạt động toàn màn hình mượt mà không có thanh địa chỉ!</span>
              </li>
            </ol>
          </div>
        </div>

        <div className="pt-4 border-t border-emerald-100 mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
          >
            Đã hiểu, đóng hướng dẫn
          </button>
        </div>
      </div>
    </div>
  );
};
