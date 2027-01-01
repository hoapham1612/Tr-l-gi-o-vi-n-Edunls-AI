import React from 'react';
import {
  FileText,
  Presentation,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
} from 'lucide-react';
import { TabType, GradeLevel } from '../../types';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  selectedGrade: GradeLevel | null;
  setSelectedGrade: (grade: GradeLevel | null) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  hasAiKey: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  selectedGrade,
  setSelectedGrade,
  collapsed,
  setCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  hasAiKey,
}) => {
  const menuItems: {
    id: TabType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
    badgeColor?: string;
    statusText: string;
  }[] = [
    {
      id: 'lesson-plan',
      label: 'Kế hoạch dạy học',
      icon: FileText,
      badge: 'Chuẩn 2345',
      badgeColor: 'bg-emerald-100 text-emerald-900',
      statusText: 'Soạn bài & Trợ lý AI',
    },
    {
      id: 'powerpoint-creator',
      label: 'AI Kiến tạo PowerPoint',
      icon: Presentation,
      badge: 'Mới / PPTX',
      badgeColor: 'bg-amber-100 text-amber-900',
      statusText: 'Trực quan & Xuất OOXML',
    },
  ];

  const handleItemClick = (id: TabType) => {
    setActiveTab(id);
    if (isMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-emerald-950/45 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:relative inset-y-0 left-0 flex flex-col bg-[#fffef9]/90 backdrop-blur-md border-r border-[#cde6c4] transition-all duration-300 z-50 shrink-0 h-full no-print ${
          isMobileOpen
            ? 'translate-x-0 w-80 shadow-2xl'
            : '-translate-x-full md:translate-x-0'
        } ${collapsed ? 'md:w-20' : 'md:w-72'}`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-[#e0f0d8] flex items-center justify-between">
          {!collapsed || isMobileOpen ? (
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-lime-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-extrabold text-base text-emerald-950 tracking-tight">
                    EDUNLS <span className="text-amber-600">AI</span>
                  </span>
                  <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 whitespace-nowrap">
                    Tiểu học
                  </span>
                </div>
                <p className="text-xs text-emerald-800/75 font-medium whitespace-normal leading-tight mt-0.5">
                  Trợ lý Giáo viên Lớp 1–5
                </p>
              </div>
            </div>
          ) : (
            <div className="mx-auto w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-lime-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <BookOpen className="w-5 h-5" />
            </div>
          )}

          {/* Close button for mobile, collapse toggle for desktop */}
          <div className="flex items-center">
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-1.5 rounded-lg text-emerald-700 hover:text-emerald-950 hover:bg-emerald-100/70 md:hidden cursor-pointer"
              title="Đóng menu"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:inline-flex p-1.5 rounded-lg text-emerald-700/70 hover:text-emerald-950 hover:bg-emerald-100/70 transition-colors cursor-pointer"
              title={collapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Main Navigation Menu */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          <div className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-emerald-800/60">
            {!collapsed || isMobileOpen ? 'Phân hệ & Chức năng' : 'Menu'}
          </div>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                title={collapsed && !isMobileOpen ? `${item.label} (${item.statusText})` : undefined}
                className={`w-full group flex items-start gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all text-left relative cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'text-[#14331d] hover:bg-emerald-50/80 hover:text-emerald-950'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 mt-0.5 transition-transform group-hover:scale-105 ${
                    isActive ? 'text-white' : 'text-emerald-700'
                  }`}
                />

                {(!collapsed || isMobileOpen) && (
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 flex-wrap">
                      <span className="font-semibold break-words leading-snug">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md whitespace-nowrap ${
                            isActive ? 'bg-white/20 text-white' : item.badgeColor
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[11px] mt-0.5 leading-tight ${
                        isActive ? 'text-emerald-50' : 'text-emerald-900/65'
                      }`}
                    >
                      {item.statusText}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

      </aside>
    </>
  );
};
