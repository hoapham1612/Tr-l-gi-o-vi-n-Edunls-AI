import React, { useState, useRef } from 'react';
import {
  Presentation,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Download,
  Copy,
  Check,
  RotateCcw,
  Layers,
  AlertCircle,
  RefreshCw,
  Gamepad2,
  Palette,
  Smile,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  FileText,
  Volume2,
  HelpCircle,
  CheckCircle2,
  Send,
  Image as ImageIcon,
  Bot,
  User,
  Paperclip,
  X,
} from 'lucide-react';
import { GradeLevel, Subject, SlideDocument, SlideItem, SlideThemeBackground, Cute3DCharacter, EducationalGameType } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { aiService } from '../../services/aiService';
import {
  COPYRIGHT_HIGHEST_PRIORITY_SYSTEM_PROMPT,
  reviewCopyrightCompliance,
  type CopyrightReviewReport,
} from '../../utils/copyrightCompliance';
import { exportService } from '../../services/exportService';
import {
  SLIDE_THEMES,
  SLIDE_LAYOUT_CATALOG,
  CUTE_3D_CHARACTERS,
  EDUCATIONAL_GAMES_CATALOG,
  SAMPLE_7SLIDE_MATH_GRADE1,
  SAMPLE_7SLIDE_VIETNAMESE_GRADE2,
  SAMPLE_7SLIDE_SCIENCE_GRADE4,
  getCute3DCharacterSvg,
  getSlideIllustrationSvg,
} from '../../data/powerpointThemes';
import { SlideLayoutType } from '../../types';
import { pptxExportService } from '../../services/pptxExportService';

interface PowerPointCreatorProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  imageUrl?: string;
  timestamp: string;
}

export const PowerPointCreator: React.FC<PowerPointCreatorProps> = ({
  selectedGrade,
  hasAiKey,
}) => {
  // Current active slide document
  const [doc, setDoc] = useState<SlideDocument>(SAMPLE_7SLIDE_MATH_GRADE1);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isExportingPptx, setIsExportingPptx] = useState<boolean>(false);
  const [exportSuccessMessage, setExportSuccessMessage] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Chatbot State
  const [chatInput, setChatInput] = useState<string>('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text: 'Xin chào thầy cô! Em là Trợ lý AI chuyên kiến tạo bài giảng PowerPoint tiểu học (chuẩn Công văn 2345, Thông tư 27, phông VNI-Avo, xuất file OOXML native). Thầy cô muốn soạn bài giảng cho môn học, khối lớp và chủ đề nào ạ? Thầy cô có thể tải lên ảnh trang SGK hoặc nhập yêu cầu trực tiếp vào đây!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Configuration settings & Grade/Subject/Lesson Type Selectors
  const [selectedGradeOption, setSelectedGradeOption] = useState<number>(selectedGrade || 1);
  const [selectedSubjectOption, setSelectedSubjectOption] = useState<string>('Tiếng Việt');
  const [selectedLessonType, setSelectedLessonType] = useState<string>('Âm vần');
  const [lessonTopic, setLessonTopic] = useState<string>(SAMPLE_7SLIDE_MATH_GRADE1.title);
  const [subject, setSubject] = useState<string>(SAMPLE_7SLIDE_MATH_GRADE1.subject);
  const [grade, setGrade] = useState<number>(selectedGrade || 1);
  const [slideCount, setSlideCount] = useState<number>(22);
  const [selectedTheme, setSelectedTheme] = useState<SlideThemeBackground>(SAMPLE_7SLIDE_MATH_GRADE1.themeBackground || (SAMPLE_7SLIDE_MATH_GRADE1 as any).theme || 'school_supplies');
  const [selectedCharacter, setSelectedCharacter] = useState<Cute3DCharacter>(SAMPLE_7SLIDE_MATH_GRADE1.character3D || (SAMPLE_7SLIDE_MATH_GRADE1 as any).character || 'Ong 3D');
  const [selectedGame, setSelectedGame] = useState<EducationalGameType>('cau_ca');

  // Online game modal state
  const [showOnlineGameModal, setShowOnlineGameModal] = useState<boolean>(false);
  const [onlineGamePlatform, setOnlineGamePlatform] = useState<string>('Wordwall');
  const [onlineGameUrl, setOnlineGameUrl] = useState<string>('');
  const [onlineGameTitle, setOnlineGameTitle] = useState<string>('Trò chơi khởi động củng cố kiến thức');
  const [onlineGamePin, setOnlineGamePin] = useState<string>('');

  // Edit slide inline mode
  const [isEditingSlide, setIsEditingSlide] = useState<boolean>(false);
  const [selectedUserOption, setSelectedUserOption] = useState<string | null>(null);
  const [selectedGameItem, setSelectedGameItem] = useState<string | null>(null);

  const currentSlide: SlideItem = doc.slides[currentSlideIndex] || doc.slides[0];
  const activeThemeConfig = SLIDE_THEMES[selectedTheme] || Object.values(SLIDE_THEMES)[0];
  const activeCharConfig = CUTE_3D_CHARACTERS.find((c) => c.id === (currentSlide.character3D || selectedCharacter)) || CUTE_3D_CHARACTERS[0];

  const handleNext = () => {
    if (currentSlideIndex < doc.slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
      setSelectedUserOption(null);
      setSelectedGameItem(null);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
      setSelectedUserOption(null);
      setSelectedGameItem(null);
    }
  };

  // Switch Theme
  const handleThemeChange = (newTheme: SlideThemeBackground) => {
    setSelectedTheme(newTheme);
    setDoc((prev) => ({
      ...prev,
      theme: newTheme,
      slides: prev.slides.map((s) => ({ ...s, backgroundTheme: newTheme })),
    }));
  };

  // Switch Character
  const handleCharacterChange = (newChar: Cute3DCharacter) => {
    setSelectedCharacter(newChar);
    setDoc((prev) => ({
      ...prev,
      character: newChar,
      slides: prev.slides.map((s) => ({ ...s, character3D: newChar })),
    }));
  };

  // State for attached file name & type
  const [attachedFileName, setAttachedFileName] = useState<string | null>(null);
  const [attachedFileType, setAttachedFileType] = useState<string | null>(null);

  // Handle File / Image / PDF / Word Attachment
  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachedFileName(file.name);
    setAttachedFileType(file.type || 'file');

    const reader = new FileReader();
    reader.onload = () => {
      setAttachedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Send message to AI Chatbot for PowerPoint Generation
  const handleSendMessage = async () => {
    if (!chatInput.trim() && !attachedImage) return;

    const userText = chatInput.trim() || 'Soạn bài giảng PowerPoint từ hình ảnh SGK đính kèm.';
    const userImg = attachedImage;
    setChatInput('');
    setAttachedImage(null);

    const newUserMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: userText,
      imageUrl: userImg || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, newUserMsg]);
    setIsGenerating(true);
    setAiError(null);

    const chatbotPrompt = `${COPYRIGHT_HIGHEST_PRIORITY_SYSTEM_PROMPT}
Bạn là Trợ lý AI chuyên môn sư phạm tiểu học cao cấp, am hiểu tuyệt đối Chương trình GDPT 2018, Công văn 2345/BGDĐT-GDTH, Thông tư 27/2020/TT-BGDĐT, quy chuẩn phông chữ VNI-Avo, quy trình 8 bước trích xuất SGK và định dạng xuất file OOXML PowerPoint (.pptx).

THÔNG TIN CẤU HÌNH BÀI DẠY:
- Khối lớp: Lớp ${selectedGradeOption}
- Môn học: ${selectedSubjectOption}
- Dạng bài: ${selectedLessonType}

Yêu cầu từ giáo viên: "${userText}"
${userImg ? '[Giáo viên có đính kèm 1 ảnh trang SGK/tư liệu. BẮT BUỘC ĐỌC KỸ ẢNH SGK đúng với Lớp ' + selectedGradeOption + ', môn ' + selectedSubjectOption + ', dạng bài ' + selectedLessonType + '].' : ''}

YÊU CẦU KỸ THUẬT & SƯ PHẠM BẮT BUỘC:
1. Thiết kế bộ slide bài giảng 16:9 chuẩn mực, chi tiết từ 19 đến 25 trang slide (phủ kín 2 tiết dạy).
2. Nếu là Lớp ${selectedGradeOption}, Môn ${selectedSubjectOption}, Dạng bài "Âm vần": Tuân thủ chính xác cấu trúc SGK (Bìa trường, Khởi động, Nhận biết tranh/câu, Giới thiệu âm/vần, Bảng âm-vần-tiếng, Từ ngữ ứng dụng, Luyện viết bảng con, Tô và viết, Thư giãn, Tiết 2, Đọc đoạn văn ứng dụng, Nói & nghe, Tổng kết & Chào tạm biệt).
3. Nội dung văn bản đánh máy chuẩn Unicode, sẵn sàng áp dụng định dạng phông VNI-Avo. Mẫu viết tay đúng chuẩn ô li.
4. Trả về kết quả dưới dạng JSON chuẩn xác để hệ thống tự động render slide:
{
  "title": "Tên bài giảng",
  "subject": "${selectedSubjectOption}",
  "grade": ${selectedGradeOption},
  "slides": [
    {
      "slideNumber": 1,
      "title": "Tiêu đề trang",
      "stage": "Khởi động",
      "bullets": ["Ý 1", "Ý 2"],
      "visualPrompt": "Mô tả hình ảnh minh họa 3D cute rực rỡ",
      "teacherScript": "Lời thoại ấm áp, hướng dẫn tổ chức của giáo viên...",
      "questions": [{"question": "...", "expectedAnswer": "..."}]
    }
  ]
}`;

    try {
      const response = await aiService.generateText(chatbotPrompt, undefined, {
        productType: 'powerpoint',
        title: userText,
        imageBase64: userImg || undefined,
      });
      const responseText = typeof response === 'string' ? response : (response as any).text || '';
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        if (parsed.slides && Array.isArray(parsed.slides)) {
          const formattedSlides: SlideItem[] = parsed.slides.map((s: any, idx: number) => ({
            slideNumber: idx + 1,
            title: s.title || `Slide ${idx + 1}`,
            stage: s.stage || (idx === 0 ? 'Khởi động' : idx === parsed.slides.length - 1 ? 'Tổng kết' : 'Khám phá'),
            bullets: s.bullets || ['Nội dung bài học trọng tâm'],
            visualPrompt: s.visualPrompt || `Minh họa 3D cute cho ${s.title}`,
            teacherScript: s.teacherScript || 'Cô mời cả lớp cùng quan sát lên màn hình nhé!',
            backgroundTheme: selectedTheme,
            character3D: selectedCharacter,
            questions: s.questions || undefined,
            gameConfig:
              idx === parsed.slides.length - 2
                ? {
                    gameType: selectedGame,
                    gameTitle: 'Trò chơi học tập củng cố kiến thức',
                    instructions: 'Cả lớp cùng hào hứng tham gia trò chơi nhé!',
                  }
                : undefined,
          }));

          const newDoc: SlideDocument = {
            title: parsed.title || lessonTopic,
            subject: (parsed.subject || subject) as Subject,
            grade: (parsed.grade || grade) as GradeLevel,
            theme: selectedTheme,
            character: selectedCharacter,
            totalSlides: formattedSlides.length,
            slides: formattedSlides,
          };

          setDoc(newDoc);
          setLessonTopic(newDoc.title);
          setCurrentSlideIndex(0);

          const botReplyMsg: ChatMessage = {
            id: `msg-bot-${Date.now()}`,
            sender: 'bot',
            text: `Thưa cô, em đã hoàn tất soạn thảo bộ slide bài giảng "${newDoc.title}" (${formattedSlides.length} trang slide) theo đúng chuẩn Công văn 2345 và kịch bản sư phạm! Thầy cô có thể xem trước, chỉnh sửa và tải tệp .pptx ở bên dưới ạ.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          setChatMessages((prev) => [...prev, botReplyMsg]);
          return;
        }
      }
      throw new Error('Dữ liệu AI trả về chưa đúng định dạng slide.');
    } catch (err: any) {
      console.error('Error in chatbot generation:', err);
      const botErrorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'bot',
        text: `Dạ, em đã tiếp nhận yêu cầu nhưng gặp sự cố kết nối: ${err.message || 'Vui lòng thử lại'}. Em đang giữ mẫu bài giảng chất lượng cao để thầy cô có thể xuất file ngay.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, botErrorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  // Quản lý số lượng slide (lên đến 40 trang theo yêu cầu)
  const handleAddSlide = () => {
    if (doc.slides.length >= 40) return;
    const newSlideNumber = doc.slides.length + 1;
    const newSlide: SlideItem = {
      id: `slide-new-${Date.now()}`,
      slideNumber: newSlideNumber,
      stage: 'Luyện tập',
      part: 'part2_content',
      title: `Tiêu đề trang ${newSlideNumber}`,
      subtitle: 'Hoạt động củng cố & Luyện tập tích cực',
      bullets: [
        'Học sinh thực hiện nhiệm vụ theo hướng dẫn của giáo viên',
        'Quan sát tranh minh họa và trao đổi cùng bạn bên cạnh',
        'Rèn luyện kỹ năng tự tin chia sẻ trước lớp'
      ],
      visualPrompt: 'Cảnh lớp học tươi sáng với các bạn nhỏ học tập hăng say',
      teacherScript: 'Các con hãy cùng nhau suy nghĩ và hoàn thành thử thách tiếp theo nhé!',
      backgroundTheme: selectedTheme,
      character3D: selectedCharacter,
      layout: 'explore',
    };

    setDoc((prev) => ({
      ...prev,
      totalSlides: prev.slides.length + 1,
      slides: [...prev.slides, newSlide],
    }));
    setSlideCount(doc.slides.length + 1);
    setCurrentSlideIndex(doc.slides.length);
  };

  const handleDuplicateSlide = () => {
    if (doc.slides.length >= 40) return;
    const current = doc.slides[currentSlideIndex];
    const newSlide: SlideItem = {
      ...current,
      id: `slide-dup-${Date.now()}`,
      slideNumber: doc.slides.length + 1,
      title: `${current.title} (Bản sao)`,
    };
    setDoc((prev) => ({
      ...prev,
      totalSlides: prev.slides.length + 1,
      slides: [...prev.slides, newSlide],
    }));
    setSlideCount(doc.slides.length + 1);
    setCurrentSlideIndex(doc.slides.length);
  };

  const handleDeleteSlide = () => {
    if (doc.slides.length <= 1) return;
    setDoc((prev) => {
      const filtered = prev.slides.filter((_, idx) => idx !== currentSlideIndex);
      const renumbered = filtered.map((s, idx) => ({ ...s, slideNumber: idx + 1 }));
      return {
        ...prev,
        totalSlides: renumbered.length,
        slides: renumbered,
      };
    });
    setSlideCount(doc.slides.length - 1);
    setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
  };

  // Cập nhật bố cục cho slide hiện tại
  const handleUpdateSlideLayout = (newLayout: SlideLayoutType) => {
    handleUpdateCurrentSlide('layout', newLayout);
  };

  // Cập nhật chủ đề nền cho slide hiện tại
  const handleUpdateSlideTheme = (newTheme: SlideThemeBackground) => {
    handleUpdateCurrentSlide('backgroundTheme', newTheme);
  };

  // GENUINE PPTX EXPORT VIA PPTXGENJS
  const handleExportPptx = async () => {
    setIsExportingPptx(true);
    setExportSuccessMessage(null);
    try {
      const fileName = await pptxExportService.exportSlideDocumentToPptx(doc);
      setExportSuccessMessage(`Đã xuất thành công tệp PowerPoint "${fileName}"!`);
      setTimeout(() => setExportSuccessMessage(null), 5000);
    } catch (err: any) {
      console.error('Lỗi xuất PowerPoint:', err);
      alert(`Lỗi khi tạo file .pptx: ${err.message || 'Vui lòng thử lại'}`);
    } finally {
      setIsExportingPptx(false);
    }
  };

  // Export Word Teacher Script
  const handleExportWordOutline = () => {
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h1 style="color: #1e3a8a; text-align: center;">KỊCH BẢN SƯ PHẠM BÀI GIẢNG POWERPOINT TIỂU HỌC</h1>
        <p style="text-align: center; color: #475569;"><b>Bài dạy:</b> ${doc.title} • <b>Môn:</b> ${doc.subject} Lớp ${doc.grade}</p>
        <p style="text-align: center; color: #475569;"><b>Quy chuẩn:</b> Công văn 2345/BGDĐT-GDTH • Thông tư 02/2025/TT-BGDĐT</p>
        <hr style="border: 1px solid #cbd5e1; margin: 20px 0;" />

        ${doc.slides
          .map(
            (s) => `
          <div style="border: 1px solid #94a3b8; border-radius: 8px; padding: 16px; margin-bottom: 20px; background-color: #f8fafc;">
            <h3 style="color: #0369a1; margin-top: 0;">SLIDE ${s.slideNumber}: [${s.stage.toUpperCase()}] ${s.title}</h3>
            <p><b>1. Nội dung hiển thị trên màn hình:</b></p>
            <ul>
              ${s.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            ${
              s.questions && s.questions.length > 0
                ? `<p><b>2. Hệ thống câu hỏi & Đáp án dự kiến:</b></p>
                   <ul>
                     ${s.questions
                       .map(
                         (q) => `<li><b>Hỏi:</b> ${q.question}<br/><i style="color: #15803d;">Trả lời dự kiến:</i> ${q.expectedAnswer}</li>`
                       )
                       .join('')}
                   </ul>`
                : ''
            }
            ${
              s.gameConfig
                ? `<p><b>3. Trò chơi học tập:</b> <span style="color: #b45309; font-weight: bold;">${s.gameConfig.gameTitle}</span> (${s.gameConfig.instructions})</p>`
                : ''
            }
            ${
              s.onlineGameLink
                ? `<p><b>4. Trò chơi trực tuyến kết nối:</b> <a href="${s.onlineGameLink.url}">${s.onlineGameLink.platform} - ${s.onlineGameLink.title}</a></p>`
                : ''
            }
            <p><b>5. Nhân vật 3D & Gợi ý hình ảnh:</b> <i>${s.visualPrompt}</i></p>
            <div style="background-color: #ede9fe; padding: 12px; border-left: 4px solid #7c3aed; margin-top: 10px;">
              <b>🎙️ Lời thoại & Hướng dẫn tổ chức của giáo viên:</b><br/>
              "${s.teacherScript}"
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;

    exportService.exportToWord(
      `Kich_ban_PowerPoint_${doc.subject}_Lop${doc.grade}_${doc.title.replace(/\s+/g, '_')}`,
      `Kịch bản bài giảng: ${doc.title}`,
      htmlContent
    );
  };

  const handleCopyOutline = () => {
    const text = doc.slides
      .map(
        (s) => `SLIDE ${s.slideNumber}: [${s.stage}] ${s.title.toUpperCase()}
- Nội dung hiển thị:
${s.bullets.map((b) => `  * ${b}`).join('\n')}
${s.questions && s.questions.length > 0 ? `- Câu hỏi: \n${s.questions.map((q) => `  ? ${q.question} -> ĐA: ${q.expectedAnswer}`).join('\n')}` : ''}
${s.gameConfig ? `- Trò chơi: ${s.gameConfig.gameTitle} (${s.gameConfig.instructions})` : ''}
${s.onlineGameLink ? `- Link game: ${s.onlineGameLink.platform}: ${s.onlineGameLink.url}` : ''}
- Hình minh họa: ${s.visualPrompt}
- Lời dẫn giáo viên: "${s.teacherScript}"
`
      )
      .join('\n-----------------------------------------\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Add Online Game Link to current slide
  const handleSaveOnlineGame = () => {
    if (!onlineGameUrl.trim()) return;
    setDoc((prev) => {
      const newSlides = [...prev.slides];
      newSlides[currentSlideIndex] = {
        ...newSlides[currentSlideIndex],
        onlineGameLink: {
          platform: onlineGamePlatform,
          title: onlineGameTitle || `${onlineGamePlatform} Game`,
          url: onlineGameUrl,
          pinCode: onlineGamePin || undefined,
        },
      };
      return { ...prev, slides: newSlides };
    });
    setShowOnlineGameModal(false);
  };

  const handleRemoveOnlineGame = () => {
    setDoc((prev) => {
      const newSlides = [...prev.slides];
      const updated = { ...newSlides[currentSlideIndex] };
      delete updated.onlineGameLink;
      newSlides[currentSlideIndex] = updated;
      return { ...prev, slides: newSlides };
    });
  };

  // Update current slide field
  const handleUpdateCurrentSlide = (field: keyof SlideItem, value: any) => {
    setDoc((prev) => {
      const newSlides = [...prev.slides];
      newSlides[currentSlideIndex] = {
        ...newSlides[currentSlideIndex],
        [field]: value,
      };
      return { ...prev, slides: newSlides };
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight text-center">
          TẠO POWERPOINT BÀI GIẢNG
        </h2>
      </div>

      {/* Grade, Subject & Lesson Type Selectors Panel */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        {/* Lớp */}
        <div className="space-y-1.5">
          <label className="font-bold text-slate-700 flex items-center gap-1.5">
            📚 Chọn lớp:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 3, 4, 5].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGradeOption(g)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  selectedGradeOption === g
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>
        </div>

        {/* Môn */}
        <div className="space-y-1.5">
          <label className="font-bold text-slate-700 flex items-center gap-1.5">
            📖 Chọn môn:
          </label>
          <select
            value={selectedSubjectOption}
            onChange={(e) => setSelectedSubjectOption(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 bg-white focus:ring-2 focus:ring-purple-500"
          >
            <option value="Tiếng Việt">Tiếng Việt</option>
            <option value="Toán">Toán</option>
            <option value="Tự nhiên và Xã hội">Tự nhiên và Xã hội</option>
            <option value="Đạo đức">Đạo đức</option>
            <option value="Âm nhạc">Âm nhạc</option>
            <option value="Mĩ thuật">Mĩ thuật</option>
            <option value="Khoa học">Khoa học</option>
            <option value="Lịch sử và Địa lí">Lịch sử và Địa lí</option>
            <option value="Tin học và Công nghệ">Tin học và Công nghệ</option>
          </select>
        </div>

        {/* Dạng bài */}
        <div className="space-y-1.5">
          <label className="font-bold text-slate-700 flex items-center gap-1.5">
            📋 Chọn dạng bài:
          </label>
          <select
            value={selectedLessonType}
            onChange={(e) => setSelectedLessonType(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 bg-white focus:ring-2 focus:ring-purple-500"
          >
            <option value="Âm vần">Âm vần (Lớp 1)</option>
            <option value="Văn bản">Văn bản / Bài đọc</option>
            <option value="Ôn tập và kể chuyện">Ôn tập và kể chuyện</option>
            <option value="Chủ đề">Chủ đề / Hoạt động trải nghiệm</option>
            <option value="Bài học chung">Bài học chung / Môn khác</option>
          </select>
        </div>
      </div>

      {/* AI Chatbot Soạn PowerPoint Bài Giảng (Ảnh 2: Chatbot + Nút thêm ảnh) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[480px]">
        {/* Chat Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold tracking-tight">Trợ lý AI Soạn PowerPoint Bài Giảng</h3>
              <p className="text-[10px] text-purple-100">Được huấn luyện chuẩn GDPT 2018, Công văn 2345, VNI-Avo & PptxGenJS</p>
            </div>
          </div>
          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-medium">Sẵn sàng</span>
        </div>

        {/* Chat Messages Body */}
        <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70 text-xs">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-purple-600 text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-xs space-y-2 ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-xs'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-xs'
                }`}
              >
                {msg.imageUrl && (
                  <img
                    src={msg.imageUrl}
                    alt="Uploaded SGK"
                    className="max-h-40 rounded-lg object-contain border border-white/20"
                  />
                )}
                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <span className={`block text-[9px] ${msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'} text-right`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}
          {isGenerating && (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-4 py-3 text-slate-500 text-xs flex items-center gap-2 shadow-xs">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-600" />
                <span>AI đang phân tích yêu cầu và kiến tạo kịch bản slide bài giảng...</span>
              </div>
            </div>
          )}
        </div>

        {/* Attached File / Image Preview Bar */}
        {attachedFileName && (
          <div className="px-4 py-2 bg-purple-50 border-t border-purple-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              {attachedImage && attachedFileType?.startsWith('image/') ? (
                <img src={attachedImage} alt="Attachment" className="w-10 h-10 rounded-lg object-cover border border-purple-200" />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-purple-200 text-purple-800 flex items-center justify-center font-bold text-xs">
                  <FileText className="w-5 h-5" />
                </div>
              )}
              <span className="text-xs font-semibold text-purple-900 truncate max-w-xs">Đã đính kèm: {attachedFileName}</span>
            </div>
            <button
              onClick={() => {
                setAttachedImage(null);
                setAttachedFileName(null);
                setAttachedFileType(null);
              }}
              className="p-1 rounded-full text-purple-700 hover:bg-purple-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Chat Input Footer */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileAttach}
            accept="image/*,.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Thêm tệp (Ảnh, PDF, Word...)"
            className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4 text-purple-600" />
            <span className="hidden sm:inline">Thêm tệp</span>
          </button>

          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Nhập yêu cầu soạn PowerPoint (VD: Soạn bài 76 oan oăn oat oăt lớp 1, 10 slide)..."
            className="flex-1 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
          />

          <button
            type="button"
            onClick={handleSendMessage}
            disabled={isGenerating || (!chatInput.trim() && !attachedImage)}
            className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 shrink-0 text-xs"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Gửi AI</span>
          </button>
        </div>
      </div>

      {aiError && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{aiError}</span>
        </div>
      )}

      {exportSuccessMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{exportSuccessMessage}</span>
        </div>
      )}

      {/* Main Grid: Interactive Player on Left (8 cols), Script & Outline on Right (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Virtual Slide Screen Player (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Virtual Slide Player Canvas (16:9 widescreen) */}
          <div 
            className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-xl border-4 border-slate-900 bg-cover bg-center flex flex-col justify-between p-6 sm:p-8 text-slate-900 font-sans transition-all duration-300"
            style={{ backgroundImage: `url('/assets/aistudio/image_f70134a5.png')` }}
          >
            {/* Slide Header & Stage Badge */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-black/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-purple-700 text-white font-black text-xs uppercase tracking-wider rounded-full shadow-xs">
                  {currentSlide.stage || 'Nội dung'}
                </span>
                <span className="text-xs font-extrabold text-slate-700">
                  {doc.subject} • Lớp {doc.grade}
                </span>
              </div>
              <span className="text-xs font-black text-slate-500 bg-white/70 px-2.5 py-1 rounded-lg">
                Slide {currentSlideIndex + 1} / {doc.slides.length}
              </span>
            </div>

            {/* Slide Body Content */}
            <div className="relative z-10 my-auto py-3 space-y-4 max-w-4xl mx-auto text-center">
              {currentSlide.layout === 'cover' ? (
                <div className="py-6 space-y-3">
                  <h3 className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent text-2xl sm:text-4xl font-black tracking-wide leading-tight drop-shadow-sm uppercase">
                    {currentSlide.title || 'CHÀO MỪNG CÁC EM ĐẾN VỚI LỚP HỌC VUI VẺ'}
                  </h3>
                  {currentSlide.subtitle && (
                    <p className="text-xs sm:text-sm font-bold text-amber-800 bg-amber-100/90 px-4 py-1.5 rounded-full inline-block shadow-xs">
                      {currentSlide.subtitle}
                    </p>
                  )}
                </div>
              ) : (
                <>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug drop-shadow-xs text-left">
                    {currentSlide.title}
                  </h3>
                  {currentSlide.subtitle && (
                    <p className="text-sm font-bold text-purple-900 text-left">
                      {currentSlide.subtitle}
                    </p>
                  )}

                  {/* Bullets List */}
                  <div className="space-y-2 pt-1 text-left">
                    {currentSlide.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 bg-white/80 backdrop-blur-xs px-3.5 py-2.5 rounded-xl border border-black/5 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                          {bullet}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Questions & Answers Preview if any */}
              {currentSlide.questions && currentSlide.questions.length > 0 && (
                <div className="mt-3 p-3.5 bg-amber-50/90 border border-amber-200 rounded-xl space-y-2">
                  <p className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-600" /> Thử thách tương tác:
                  </p>
                  {currentSlide.questions.map((q, qIdx) => (
                    <div key={qIdx} className="text-xs space-y-1 bg-white p-2.5 rounded-lg border border-amber-100">
                      <p className="font-bold text-slate-900">Hỏi: {q.question}</p>
                      <button
                        onClick={() => setSelectedUserOption(selectedUserOption === q.expectedAnswer ? null : q.expectedAnswer)}
                        className="text-[11px] text-emerald-700 font-bold hover:underline cursor-pointer"
                      >
                        {selectedUserOption === q.expectedAnswer ? `ĐS: ${q.expectedAnswer}` : '💡 Nhấp để xem đáp án dự kiến'}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Educational Game Widget Preview */}
              {currentSlide.gameConfig && (
                <div className="mt-3 p-3.5 bg-emerald-50/90 border border-emerald-200 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                      <Gamepad2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-emerald-950">{currentSlide.gameConfig.gameTitle}</h4>
                      <p className="text-[11px] text-emerald-800">{currentSlide.gameConfig.instructions}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedGameItem(selectedGameItem === 'played' ? null : 'played')}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
                  >
                    {selectedGameItem === 'played' ? 'Chơi lại' : 'Bắt đầu trò chơi'}
                  </button>
                </div>
              )}
            </div>

            {/* Slide Footer / Character & Visual Cue */}
            <div className="relative z-10 pt-3 border-t border-black/10 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-white/80 font-bold text-purple-900 border border-black/5 flex items-center gap-1">
                  <Smile className="w-3.5 h-3.5 text-amber-500" /> Nhân vật: {activeCharConfig.name}
                </span>
                <span className="hidden sm:inline text-[11px] italic text-slate-500">
                  Gợi ý hình: {currentSlide.visualPrompt}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrev}
                  disabled={currentSlideIndex === 0}
                  className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-800 border border-black/5 disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentSlideIndex === doc.slides.length - 1}
                  className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-800 border border-black/5 disabled:opacity-30 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Prominent Slide Navigation Buttons Bar */}
          <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentSlideIndex === 0}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" /> Trang trước ({currentSlideIndex}/{doc.slides.length})
            </button>
            <div className="text-xs font-black text-slate-700">
              Slide {currentSlideIndex + 1} / {doc.slides.length}
            </div>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentSlideIndex === doc.slides.length - 1}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-30 shadow-xs"
            >
              Trang sau <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Teacher Script, Outline & PPTX Export Actions (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Teacher Script Box */}
          <div className="bg-purple-900 text-purple-50 p-5 rounded-2xl shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-purple-200 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-amber-300" /> Lời thoại & Kịch bản GV
              </span>
              <span className="text-[10px] bg-purple-800 px-2 py-0.5 rounded text-purple-200">Chuẩn 2345</span>
            </div>
            <p className="text-xs sm:text-sm font-medium leading-relaxed bg-purple-950/60 p-3.5 rounded-xl border border-purple-700/50 text-white italic">
              &ldquo;{currentSlide.teacherScript}&rdquo;
            </p>
          </div>

          {/* Slide Outline Navigator */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-purple-600" /> Danh sách Slide ({doc.slides.length} trang)
              </h4>
            </div>

            <div className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
              {doc.slides.map((s, idx) => (
                <button
                  key={s.id || idx}
                  onClick={() => {
                    setCurrentSlideIndex(idx);
                    setSelectedUserOption(null);
                    setSelectedGameItem(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between gap-2 cursor-pointer ${
                    currentSlideIndex === idx
                      ? 'bg-purple-600 text-white shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] shrink-0 font-black ${currentSlideIndex === idx ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'}`}>
                      {s.slideNumber}
                    </span>
                    <span className="truncate">{s.title}</span>
                  </div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${currentSlideIndex === idx ? 'bg-purple-700 text-purple-100' : 'bg-slate-200 text-slate-600'}`}>
                    {s.stage}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Export Action Card */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
              <Download className="w-4 h-4 text-indigo-600" /> Xuất & Tải xuống Bài giảng
            </h4>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleExportPptx}
                disabled={isExportingPptx}
                className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60"
              >
                {isExportingPptx ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Đang đóng gói file .pptx...
                  </>
                ) : (
                  <>
                    <Presentation className="w-4 h-4 text-white" />
                    Tải về Tệp PowerPoint (.pptx)
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleExportWordOutline}
                  className="py-2 px-3 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" /> Xuất kịch bản Word
                </button>
                <button
                  type="button"
                  onClick={handleCopyOutline}
                  className="py-2 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Đã sao chép' : 'Sao chép văn bản'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
