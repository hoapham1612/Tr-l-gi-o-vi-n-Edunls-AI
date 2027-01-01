import React from 'react';
import {
  HelpCircle,
  Award,
  Filter,
  Menu,
  Smartphone,
} from 'lucide-react';
import { TabType, GradeLevel } from '../../types';

interface HeaderProps {
  activeTab: TabType;
  selectedGrade: GradeLevel | null;
  setSelectedGrade: (grade: GradeLevel | null) => void;
  onOpenCvModal: () => void;
  onOpenMobileMenu: () => void;
  onOpenInstallModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  selectedGrade,
  setSelectedGrade,
  onOpenCvModal,
  onOpenMobileMenu,
  onOpenInstallModal,
}) => {
  const getTabTitle = (tab: TabType) => {
    switch (tab) {
      case 'lesson-plan':
      default:
        return {
          title: 'Kế hoạch dạy học theo Công văn 2345/BGDĐT-GDTH',
          desc: 'Xây dựng kế hoạch bài dạy chuẩn CV 2345 chi tiết từng hoạt động, tích hợp phẩm chất & năng lực',
          tag: 'Công văn 2345',
        };
    }
  };

  const currentInfo = getTabTitle(activeTab);

  return (
    <header className="bg-[#fffef9]/85 backdrop-blur-md border-b border-[#cde6c4] px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xs sticky top-0 z-20 no-print">
      {/* Mobile Menu Button & Title */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 -ml-1 text-emerald-800 hover:text-emerald-950 hover:bg-emerald-100/70 rounded-xl md:hidden shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          title="Mở thanh menu điều hướng"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0 flex-1">
          {selectedGrade && (
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-lime-100 text-lime-900 border border-lime-300 inline-flex items-center gap-1 whitespace-nowrap">
                <Filter className="w-3 h-3" />
                Đang lọc: Lớp {selectedGrade}
              </span>
            </div>
          )}
          <h1 className="text-base sm:text-lg md:text-xl font-extrabold text-[#14331d] leading-snug break-words">
            {currentInfo.title}
          </h1>
          <p className="text-xs text-emerald-900/70 hidden sm:block mt-0.5 leading-normal">
            {currentInfo.desc}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2 shrink-0 ml-3">
        <button
          onClick={onOpenInstallModal}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-950 bg-gradient-to-r from-lime-200 to-emerald-200 border border-emerald-300 rounded-xl hover:from-lime-300 hover:to-emerald-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          title="Cài đặt ứng dụng lên màn hình chính điện thoại iOS / Android"
        >
          <Smartphone className="w-3.5 h-3.5 text-emerald-800" />
          <span className="hidden sm:inline">Cài đặt App iOS/Android</span>
          <span className="sm:hidden">Cài App</span>
        </button>

        <button
          onClick={onOpenCvModal}
          className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-900 bg-emerald-50/90 border border-[#bde0b1] rounded-xl hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          <HelpCircle className="w-3.5 h-3.5 text-emerald-700" />
          Quy chuẩn TT 02 & CV 2345
        </button>

        {/* School Digital Transformation Badge */}
        <div className="flex items-center gap-2 pl-2 border-l border-[#cde6c4] shrink-0">
          <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
            TP
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold text-[#14331d] flex items-center gap-1 whitespace-nowrap">
              Chuyển đổi số
              <Award className="w-3 h-3 text-amber-500" />
            </div>
            <div className="text-[10px] text-emerald-800/75 whitespace-nowrap">Trường tiểu học Tân Phong</div>
          </div>
        </div>
      </div>
    </header>
  );
};
