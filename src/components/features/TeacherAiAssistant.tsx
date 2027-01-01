import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  AlertCircle,
  Loader2,
  Undo2,
  SlidersHorizontal,
  ArrowDownCircle,
  Zap,
  BookOpen,
  Video,
  FileText,
  X,
  Plus,
  PlusCircle,
  UploadCloud,
  ShieldCheck,
} from 'lucide-react';
import aiMascotImg from '../../assets/images/ai_teacher_mascot_1795087647304.jpg';
import { AttachedBookImage } from '../../types';
import type { CopyrightReviewReport } from '../../utils/copyrightCompliance';

export type AssistantPatchTarget =
  | 'meta_title'
  | 'objectives_specialized'
  | 'objectives_general'
  | 'objectives_qualities'
  | 'objectives_disabled'
  | 'equipment_teacher'
  | 'equipment_students'
  | 'warmup'
  | 'exploration'
  | 'practice'
  | 'application'
  | 'integration_notes'
  | 'reflection';

export interface AssistantPatchOperation {
  target: AssistantPatchTarget;
  mode: 'append' | 'replace';
  periodIndex?: number;
  activityIndex?: number;
  activityName?: string;
  activityTime?: string;
  activityGoal?: string;
  content: string;
}

export interface AssistantFullPlanPeriodPayload {
  periodIndex: number;
  periodTitle?: string;
  duration?: string;
  orderedActivities?: Array<{ name: string; time: string; goal: string; procedure: string }>;
  activities?: {
    warmup: { name: string; time: string; goal: string; procedure: string };
    exploration?: { name: string; time: string; goal: string; procedure: string } | null;
    practice: { name: string; time: string; goal: string; procedure: string };
    application: { name: string; time: string; goal: string; procedure: string };
  };
}

export interface AssistantFullPlanPayload {
  title: string;
  subject?: string;
  grade?: number;
  week?: number;
  duration?: string;
  specializedCompetence: string[];
  generalCompetence: string[];
  qualities: string[];
  disabledStudents?: string[];
  equipmentTeacher: string[];
  equipmentStudents: string[];
  warmup: { name: string; time: string; goal: string; procedure: string };
  exploration?: { name: string; time: string; goal: string; procedure: string } | null;
  practice: { name: string; time: string; goal: string; procedure: string };
  application: { name: string; time: string; goal: string; procedure: string };
  periods?: AssistantFullPlanPeriodPayload[];
  digitalIntegrationNotes?: string;
}

export interface AssistantExecutionPayload {
  actionMode: 'chat_only' | 'patch_sections' | 'create_full_plan';
  summaryLabel: string;
  integrationSummaryTag?: string | null;
  fullPlan?: AssistantFullPlanPayload | null;
  operations?: AssistantPatchOperation[];
}

export type AssistantAttachmentCategory = 'book_page' | 'image' | 'video' | 'pdf' | 'word';

export interface AssistantAttachmentItem {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  category: AssistantAttachmentCategory;
  file?: File;
  previewUrl?: string;
  dataUrl?: string;
  width?: number;
  height?: number;
}

export interface AssistantSgkReference {
  lessonId?: string;
  bookTitle: string;
  bookUrl: string;
  sgvUrl?: string;
  companionBookUrl?: string;
  lessonNum: number;
  lessonTitle: string;
  pageRange: string;
  soundsOrRhymes?: string[];
  usedLiveLookup?: boolean;
  dataSourceTier?: string;
  sgkVerified?: boolean;
  sgvVerified?: boolean;
  selfCheckPassed?: boolean;
  verificationSummary?: string;
  unverifiedItems?: string[];
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  attachments?: AssistantAttachmentItem[];
  execution?: AssistantExecutionPayload | null;
  sgkReference?: AssistantSgkReference | null;
  copyrightReview?: CopyrightReviewReport | null;
  applied?: boolean;
  undoToken?: string | null;
  modelUsed?: string;
}

interface TeacherAiAssistantProps {
  grade: number;
  subject: string;
  textbook: string;
  volume?: 'tap_1' | 'tap_2';
  week: number;
  periodNumber: number;
  duration: string;
  topic: string;
  hasExistingPlan: boolean;
  currentObjectives: string[];
  currentGeneralObjectives: string[];
  currentQualities: string[];
  currentEquipment: { teacher: string[]; students: string[] };
  currentIntegration: string;
  activitySummary: {
    warmup?: string;
    exploration?: string;
    practice?: string;
    application?: string;
  };
  isLocked: boolean;
  currentPeriodIndex?: number;
  totalPeriods?: number;
  selectedPeriodIndices?: number[];
  hdtnType?: string;
  onApplyChatAction: (payload: AssistantExecutionPayload) => string | null;
  onUndoChatAction: (undoToken: string) => void;
  onAttachBookImages?: (images: AttachedBookImage[]) => void;
  onExportWord?: () => void;
  onJumpToPreview?: () => void;
  onUserInstructionsChange?: (instructions: string[]) => void;
  onCustomRulesChange?: (rules: string) => void;
  onAppliedOperationsChange?: (ops: AssistantPatchOperation[]) => void;
  onUploadedFilesChange?: (files: AssistantAttachmentItem[]) => void;
}

const TARGET_LABELS: Record<AssistantPatchTarget, string> = {
  meta_title: 'Tiêu đề bài dạy',
  objectives_specialized: 'I.1 Năng lực đặc thù',
  objectives_general: 'I.2 Năng lực chung',
  objectives_qualities: 'I.3 Phẩm chất',
  objectives_disabled: 'I.4 Học sinh khuyết tật',
  equipment_teacher: 'II. Đồ dùng của GV',
  equipment_students: 'II. Đồ dùng của HS',
  warmup: 'HĐ 1: Khởi động',
  exploration: 'HĐ 2: Khám phá',
  practice: 'HĐ 3: Luyện tập',
  application: 'HĐ 4: Vận dụng',
  integration_notes: 'Nội dung tích hợp',
  reflection: 'Điều chỉnh sau bài dạy',
};

const CUSTOM_RULES_STORAGE_KEY = 'edunls_ai_teacher_custom_prompt_rules_v1';

function formatFileSize(bytes: number): string {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function resizeImageFileToDataUrl(
  file: File
): Promise<{ dataUrl: string; width: number; height: number; uploadFile: File }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hợp lệ.'));
      img.onload = () => {
        const maxWidth = 1600;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: rawUrl, width: img.width, height: img.height, uploadFile: file });
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const outMime = 'image/jpeg';
        const dataUrl = canvas.toDataURL(outMime, 0.9);
        if (file.size > 450 * 1024 && canvas.toBlob) {
          canvas.toBlob(
            (blob) => {
              if (blob && blob.size < file.size) {
                const baseName = (file.name || 'anh_trang_sach').replace(/\.[^.]+$/, '');
                const compactFile = new File([blob], `${baseName}.jpg`, {
                  type: outMime,
                  lastModified: file.lastModified || Date.now(),
                });
                resolve({ dataUrl, width: targetW, height: targetH, uploadFile: compactFile });
              } else {
                resolve({ dataUrl, width: targetW, height: targetH, uploadFile: file });
              }
            },
            outMime,
            0.9
          );
        } else {
          resolve({ dataUrl, width: targetW, height: targetH, uploadFile: file });
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function formatClientFriendlyError(raw: string): string {
  const msg = String(raw || '').trim();
  const lower = msg.toLowerCase();
  if (!msg) return 'Không thể kết nối tới Trợ lý AI. Thầy/cô vui lòng bấm "Thử gửi lại".';
  if (lower.includes('503') || lower.includes('unavailable') || lower.includes('high demand') || lower.includes('overloaded')) {
    return 'Hệ thống AI đang có lượng truy cập cao tạm thời. Thầy/cô vui lòng chờ vài giây rồi bấm "Thử gửi lại".';
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return 'Hệ thống AI đang tạm hết lượt xử lý nhanh. Thầy/cô vui lòng chờ khoảng 10–15 giây rồi bấm "Thử gửi lại".';
  }
  if (msg.startsWith('{')) {
    try {
      const parsed = JSON.parse(msg);
      const inner = parsed?.error?.message || parsed?.message;
      if (typeof inner === 'string' && inner.trim()) {
        return formatClientFriendlyError(inner);
      }
    } catch {
      // ignore
    }
    return 'Trợ lý AI gặp sự cố tạm thời. Thầy/cô vui lòng bấm "Thử gửi lại".';
  }
  return msg;
}

export const TeacherAiAssistant: React.FC<TeacherAiAssistantProps> = ({
  grade,
  subject,
  textbook,
  volume = 'tap_1',
  week,
  periodNumber,
  duration,
  topic,
  hasExistingPlan,
  currentObjectives,
  currentGeneralObjectives,
  currentQualities,
  currentEquipment,
  currentIntegration,
  activitySummary,
  isLocked,
  currentPeriodIndex = 1,
  totalPeriods = 1,
  selectedPeriodIndices = [],
  hdtnType,
  onApplyChatAction,
  onUndoChatAction,
  onAttachBookImages,
  onExportWord,
  onJumpToPreview,
  onUserInstructionsChange,
  onCustomRulesChange,
  onAppliedOperationsChange,
  onUploadedFilesChange,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [autoApply, setAutoApply] = useState<boolean>(true);
  const [showRulesDrawer, setShowRulesDrawer] = useState<boolean>(false);
  const [customPromptRules, setCustomPromptRules] = useState<string>(() => {
    try {
      return localStorage.getItem(CUSTOM_RULES_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [inputText, setInputText] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sendingStage, setSendingStage] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedRequest, setLastFailedRequest] = useState<{
    query: string;
    attachments: AssistantAttachmentItem[];
    userMsgId: string;
  } | null>(null);
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [pendingAttachments, setPendingAttachments] = useState<AssistantAttachmentItem[]>([]);
  const [sentSessionFiles, setSentSessionFiles] = useState<AssistantAttachmentItem[]>([]);
  const [attachedToPlanIds, setAttachedToPlanIds] = useState<Record<string, boolean>>({});
  const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);

  const threadEndRef = useRef<HTMLDivElement | null>(null);
  const universalFileInputRef = useRef<HTMLInputElement | null>(null);
  const createdObjectUrlsRef = useRef<string[]>([]);
  const lastAddedBatchRef = useRef<{ sig: string; at: number } | null>(null);

  useEffect(() => {
    return () => {
      createdObjectUrlsRef.current.forEach((url) => {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // ignore
        }
      });
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_RULES_STORAGE_KEY, customPromptRules);
    } catch {
      // Ignore storage errors
    }
    if (onCustomRulesChange) {
      onCustomRulesChange(customPromptRules);
    }
  }, [customPromptRules, onCustomRulesChange]);

  useEffect(() => {
    if (onUploadedFilesChange) {
      const combined = [...sentSessionFiles, ...pendingAttachments].filter((item) => Boolean(item.file));
      const uniqueMap = new Map<string, AssistantAttachmentItem>();
      combined.forEach((it) => uniqueMap.set(it.id, it));
      onUploadedFilesChange(Array.from(uniqueMap.values()).slice(-8));
    }
  }, [pendingAttachments, sentSessionFiles, onUploadedFilesChange]);

  useEffect(() => {
    if (messages.length > 0 && isExpanded) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, isExpanded, isSending]);

  useEffect(() => {
    if (onUserInstructionsChange) {
      const userReqs = messages.filter((m) => m.role === 'user').map((m) => m.text.trim()).filter(Boolean);
      onUserInstructionsChange(userReqs);
    }
    if (onAppliedOperationsChange) {
      const collectedOps: AssistantPatchOperation[] = [];
      messages.forEach((m) => {
        if (m.role !== 'assistant' || !m.execution) return;
        if (m.execution.actionMode === 'patch_sections' && Array.isArray(m.execution.operations)) {
          collectedOps.push(...m.execution.operations);
        } else if (m.execution.actionMode === 'create_full_plan' && m.execution.fullPlan) {
          const fp = m.execution.fullPlan;
          if (fp.warmup?.procedure) {
            collectedOps.push({
              target: 'warmup',
              mode: 'replace',
              activityName: fp.warmup.name,
              activityTime: fp.warmup.time,
              activityGoal: fp.warmup.goal,
              content: fp.warmup.procedure,
            });
          }
          if (fp.application?.procedure) {
            collectedOps.push({
              target: 'application',
              mode: 'replace',
              activityName: fp.application.name,
              activityTime: fp.application.time,
              activityGoal: fp.application.goal,
              content: fp.application.procedure,
            });
          }
        }
      });
      onAppliedOperationsChange(collectedOps);
    }
  }, [messages, onUserInstructionsChange, onAppliedOperationsChange]);

  const classifyFile = (file: File): AssistantAttachmentCategory => {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const mime = (file.type || '').toLowerCase();
    if (mime.startsWith('video/') || ['mp4', 'mov', 'webm', 'm4v', 'avi', 'mkv'].includes(ext)) {
      return 'video';
    }
    if (mime === 'application/pdf' || ext === 'pdf') {
      return 'pdf';
    }
    if (
      ['docx', 'doc', 'xlsx', 'xls', 'txt'].includes(ext) ||
      mime.includes('wordprocessingml') ||
      mime === 'application/msword' ||
      mime.includes('spreadsheetml')
    ) {
      return 'word';
    }
    if (mime.startsWith('image/') || ['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp'].includes(ext)) {
      return 'book_page';
    }
    return 'word';
  };

  const addFilesToPending = async (files: FileList | File[]) => {
    const arr = Array.from(files || []);
    if (arr.length === 0) return;

    // Chống lặp khi sự kiện dán (Ctrl+V) hoặc kéo thả kích hoạt 2 lần liên tiếp
    const batchSig = arr.map((f) => `${f.name}|${f.size}|${f.type}`).join(';;');
    const now = Date.now();
    if (
      lastAddedBatchRef.current &&
      lastAddedBatchRef.current.sig === batchSig &&
      now - lastAddedBatchRef.current.at < 1000
    ) {
      return;
    }
    lastAddedBatchRef.current = { sig: batchSig, at: now };

    setErrorMsg(null);
    const remainingSlots = Math.max(0, 8 - pendingAttachments.length);
    if (remainingSlots === 0) {
      setErrorMsg('Tối đa 8 tệp đính kèm cho mỗi lần gửi.');
      return;
    }

    const slice = arr.slice(0, remainingSlots);
    const nextItems: AssistantAttachmentItem[] = [];

    for (const file of slice) {
      const category = classifyFile(file);
      if (
        (category === 'video' || category === 'pdf' || category === 'image' || category === 'book_page') &&
        file.size > 20 * 1024 * 1024
      ) {
        setErrorMsg(`Tệp "${file.name}" vượt quá 20 MB. Vui lòng chọn tệp nhỏ hơn để AI đọc trực tiếp.`);
        continue;
      }

      const id = `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      if (category === 'book_page' || category === 'image') {
        try {
          const resized = await resizeImageFileToDataUrl(file);
          nextItems.push({
            id,
            name: file.name || `anh_trang_sach_${Date.now()}.jpg`,
            size: file.size,
            mimeType: file.type || 'image/jpeg',
            category,
            file: resized.uploadFile,
            previewUrl: resized.dataUrl,
            dataUrl: resized.dataUrl,
            width: resized.width,
            height: resized.height,
          });
        } catch {
          const objUrl = URL.createObjectURL(file);
          createdObjectUrlsRef.current.push(objUrl);
          nextItems.push({
            id,
            name: file.name || `anh_${Date.now()}.jpg`,
            size: file.size,
            mimeType: file.type || 'image/jpeg',
            category,
            file,
            previewUrl: objUrl,
          });
        }
      } else if (category === 'video') {
        const objUrl = URL.createObjectURL(file);
        createdObjectUrlsRef.current.push(objUrl);
        nextItems.push({
          id,
          name: file.name,
          size: file.size,
          mimeType: file.type || 'video/mp4',
          category,
          file,
          previewUrl: objUrl,
        });
      } else {
        nextItems.push({
          id,
          name: file.name,
          size: file.size,
          mimeType: file.type || 'application/octet-stream',
          category,
          file,
        });
      }
    }

    if (nextItems.length > 0) {
      setIsExpanded(true);
      setPendingAttachments((prev) => {
        const existingKeys = new Set(prev.map((p) => `${p.name}|${p.size}|${p.mimeType}`));
        const deduped = nextItems.filter((it) => {
          const key = `${it.name}|${it.size}|${it.mimeType}`;
          if (existingKeys.has(key)) return false;
          existingKeys.add(key);
          return true;
        });
        return deduped.length > 0 ? [...prev, ...deduped].slice(0, 8) : prev;
      });
    }
  };

  const handleAttachSingleImageToPlan = (item: AssistantAttachmentItem) => {
    if (!onAttachBookImages || !item.dataUrl) return;
    const cleanTitle = item.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Ảnh trang sách';
    onAttachBookImages([
      {
        id: item.id,
        title: cleanTitle,
        dataUrl: item.dataUrl,
        mimeType: item.mimeType,
        width: item.width,
        height: item.height,
      },
    ]);
    setAttachedToPlanIds((prev) => ({ ...prev, [item.id]: true }));
  };

  const removePendingAttachment = (id: string) => {
    setPendingAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const buildDefaultPromptFromAttachments = (atts: AssistantAttachmentItem[]): string => {
    const hasImage = atts.some((a) => a.category === 'book_page' || a.category === 'image');
    const hasWordOrPdf = atts.some((a) => a.category === 'word' || a.category === 'pdf');
    const hasVideo = atts.some((a) => a.category === 'video');
    if (hasImage) {
      return hasExistingPlan
        ? 'Hãy đọc kỹ ảnh trang sách/tài liệu gửi kèm để bổ sung và cập nhật đầy đủ vào Kế hoạch bài dạy.'
        : 'Hãy đọc kỹ nội dung ảnh trang sách/tài liệu gửi kèm và soạn hoàn chỉnh Kế hoạch bài dạy chuẩn Công văn 2345 (không bỏ sót bài tập nào).';
    }
    if (hasWordOrPdf) {
      return hasExistingPlan
        ? 'Hãy đọc nội dung tệp PDF/Word gửi kèm và chỉnh sửa, bổ sung vào Kế hoạch bài dạy theo chuẩn Công văn 2345.'
        : 'Hãy đọc nội dung tệp PDF/Word gửi kèm và soạn hoàn chỉnh Kế hoạch bài dạy theo chuẩn Công văn 2345.';
    }
    if (hasVideo) {
      return 'Hãy phân tích nội dung video gửi kèm và xây dựng/lồng ghép vào Kế hoạch bài dạy chuẩn Công văn 2345.';
    }
    return 'Hãy đọc kỹ tư liệu đính kèm và soạn hoặc cập nhật Kế hoạch bài dạy theo chuẩn Công văn 2345.';
  };

  const sendPrompt = async (
    promptOverride?: string,
    retryPayload?: { query: string; attachments: AssistantAttachmentItem[]; userMsgId: string }
  ) => {
    const isRetry = Boolean(retryPayload);
    const rawQuery = isRetry ? retryPayload!.query : (promptOverride ?? inputText).trim();
    const currentAtts = isRetry ? retryPayload!.attachments : promptOverride ? [] : pendingAttachments;
    if ((!rawQuery && currentAtts.length === 0) || isSending) return;

    const query = rawQuery || buildDefaultPromptFromAttachments(currentAtts);

    // Xử lý trực tiếp lệnh "Xuất file" / "Xuất Word" theo Quy định mục XVII
    if (
      !isRetry &&
      currentAtts.length === 0 &&
      /^(xuất\s*file|xuất\s*word|tải\s*file|tải\s*word)(\s+word|\s+docx|\s+giáo án)?[.!]?$/i.test(query)
    ) {
      setIsExpanded(true);
      setErrorMsg(null);
      setInputText('');
      const uMsg: AssistantMessage = { id: `u-${Date.now()}`, role: 'user', text: query };
      if (hasExistingPlan && onExportWord) {
        onExportWord();
        setMessages((prev) => [
          ...prev,
          uMsg,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            text: 'Đã xuất toàn bộ Kế hoạch bài dạy hiện tại ra tệp Word (.docx) hoàn chỉnh.',
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          uMsg,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            text: 'Hiện chưa có nội dung Kế hoạch bài dạy để xuất file. Thầy/cô vui lòng cho biết tên bài hoặc tải ảnh trang sách lên trước nhé.',
          },
        ]);
      }
      return;
    }

    const filesToUpload = currentAtts;

    setIsExpanded(true);
    setErrorMsg(null);
    setLastFailedRequest(null);

    const userMsgId = isRetry ? retryPayload!.userMsgId : `u-${Date.now()}`;
    let nextHistory: AssistantMessage[];
    if (isRetry) {
      nextHistory = messages;
    } else {
      const userMsg: AssistantMessage = {
        id: userMsgId,
        role: 'user',
        text: query,
        attachments: currentAtts.map(({ file: _file, ...rest }) => rest),
      };
      nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      if (!promptOverride) {
        setInputText('');
        if (currentAtts.length > 0) {
          setSentSessionFiles((prev) => [...prev, ...currentAtts].slice(-8));
        }
        setPendingAttachments([]);
      }
    }
    setIsSending(true);
    setSendingStage('Đang kết nối tới trợ lý soạn bài...');

    const sleepMs = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

    const parseJsonSafe = (raw: string): any | null => {
      try {
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    };

    // Đánh thức máy chủ khi container mới khởi động lại (tránh trang HTML warmup của proxy)
    const waitForServerReady = async () => {
      for (let i = 0; i < 4; i++) {
        try {
          const pingRes = await fetch('/api/ping', { cache: 'no-store' });
          const pingText = await pingRes.text();
          const pingData = parseJsonSafe(pingText);
          if (pingRes.ok && pingData?.ok) return true;
        } catch {
          // ignore transient warmup error
        }
        await sleepMs(1500 + i * 700);
      }
      return false;
    };

    try {
      const lessonContextPayload = {
        grade,
        subject,
        textbook,
        volume,
        week,
        periodNumber,
        currentPeriodIndex,
        totalPeriods,
        selectedPeriodIndices,
        duration,
        topic,
        hdtnType,
        hasExistingPlan,
        currentObjectives,
        currentGeneralObjectives,
        currentQualities,
        currentEquipment,
        currentIntegration,
        activitySummary,
      };
      const historyPayload = nextHistory.slice(-8).map((m) => ({ role: m.role, text: m.text }));

      const submitAssistantRequest = async (): Promise<any> => {
        let lastStatus = 0;
        for (let attempt = 0; attempt < 4; attempt++) {
          const controller = new AbortController();
          const fetchTimer = window.setTimeout(() => controller.abort(), 35000);
          try {
            let response: Response;
            if (filesToUpload.length > 0) {
              const formData = new FormData();
              formData.append('message', query);
              formData.append('history', JSON.stringify(historyPayload));
              formData.append('customPromptRules', customPromptRules);
              formData.append('lessonContext', JSON.stringify(lessonContextPayload));
              formData.append('attachmentRoles', JSON.stringify(filesToUpload.map((a) => a.category)));
              filesToUpload.forEach((att) => {
                if (att.file) {
                  formData.append('files', att.file, att.file.name || att.name);
                }
              });
              response = await fetch('/api/ai/assistant-chat', {
                method: 'POST',
                headers: { 'X-Async-Job': '1' },
                body: formData,
                signal: controller.signal,
              });
            } else {
              response = await fetch('/api/ai/assistant-chat', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'X-Async-Job': '1',
                },
                body: JSON.stringify({
                  message: query,
                  history: historyPayload,
                  customPromptRules,
                  lessonContext: lessonContextPayload,
                }),
                signal: controller.signal,
              });
            }

            lastStatus = response.status;
            const rawResponseText = await response.text();
            const parsed = parseJsonSafe(rawResponseText);

            // Nếu proxy trả trang HTML warmup (200 không phải JSON) hoặc 502/503/504 tạm thời -> tự đánh thức và gửi lại
            const isProxyWarmupOrTransient =
              !parsed && (response.ok || response.status === 502 || response.status === 503 || response.status === 504);

            if (isProxyWarmupOrTransient && attempt < 3) {
              setSendingStage('Máy chủ đang khởi động lại, đang tự động kết nối lại...');
              await waitForServerReady();
              continue;
            }

            if (!response.ok || !parsed?.ok) {
              throw new Error(
                parsed?.error ||
                  (response.status === 503
                    ? 'Hệ thống AI đang có lượng truy cập cao tạm thời. Thầy/cô vui lòng chờ vài giây rồi bấm "Thử gửi lại".'
                    : response.ok
                    ? 'Kết nối tới máy chủ AI tạm thời bị gián đoạn hoặc quá thời gian chờ. Thầy/cô vui lòng bấm "Thử gửi lại".'
                    : `Máy chủ phản hồi lỗi (${response.status}). Thầy/cô vui lòng bấm "Thử gửi lại".`)
              );
            }

            return parsed;
          } catch (submitErr: any) {
            const isNetworkDrop =
              submitErr?.name !== 'AbortError' &&
              /failed to fetch|networkerror|load failed/i.test(String(submitErr?.message || ''));
            if (isNetworkDrop && attempt < 3) {
              setSendingStage('Đang thiết lập lại kết nối tới máy chủ...');
              await waitForServerReady();
              continue;
            }
            if (attempt >= 3 && !submitErr?.message) {
              throw new Error(
                lastStatus
                  ? `Máy chủ phản hồi lỗi (${lastStatus}). Thầy/cô vui lòng bấm "Thử gửi lại".`
                  : 'Kết nối tới máy chủ AI tạm thời bị gián đoạn. Thầy/cô vui lòng bấm "Thử gửi lại".'
              );
            }
            throw submitErr;
          } finally {
            window.clearTimeout(fetchTimer);
          }
        }
        throw new Error('Kết nối tới máy chủ AI tạm thời bị gián đoạn. Thầy/cô vui lòng bấm "Thử gửi lại".');
      };

      const runWithAsyncPolling = async (
        allowRestartResubmit: boolean,
        allowTransientAutoRetry = true
      ): Promise<any> => {
        const initialData = await submitAssistantRequest();
        if (!initialData?.async || !initialData?.jobId) {
          return initialData;
        }

        const jobId = String(initialData.jobId);
        if (initialData.stage) {
          setSendingStage(String(initialData.stage));
        }

        const pollDeadline = Date.now() + 195000;
        let consecutiveBlips = 0;

        while (Date.now() < pollDeadline) {
          await sleepMs(1200);
          try {
            const pollRes = await fetch(`/api/ai/assistant-chat/job/${encodeURIComponent(jobId)}`, {
              cache: 'no-store',
            });
            const pollText = await pollRes.text();
            const pollData = parseJsonSafe(pollText);

            if (!pollData) {
              consecutiveBlips += 1;
              if (consecutiveBlips >= 6) {
                throw new Error(
                  'Kết nối tới máy chủ AI tạm thời bị gián đoạn. Thầy/cô vui lòng bấm "Thử gửi lại".'
                );
              }
              continue;
            }

            consecutiveBlips = 0;

            if (pollData.status === 'running') {
              if (pollData.stage) {
                setSendingStage(String(pollData.stage));
              }
              continue;
            }

            if (pollData.status === 'done' && pollData.result?.ok) {
              return pollData.result;
            }

            if (pollData.status === 'not_found' && allowRestartResubmit) {
              setSendingStage('Máy chủ vừa làm mới, đang tự động tiếp tục soạn bài...');
              return runWithAsyncPolling(false, allowTransientAutoRetry);
            }

            const errMsg = String(
              pollData.error ||
                'Trợ lý AI gặp sự cố tạm thời khi biên soạn. Thầy/cô vui lòng bấm "Thử gửi lại".'
            );
            const isTransientBusy =
              pollData.retryable !== false &&
              /lượng truy cập cao|hết lượt xử lý nhanh|phản hồi chậm|gián đoạn|503|429/i.test(errMsg);

            if (isTransientBusy && allowTransientAutoRetry) {
              setSendingStage('Hệ thống AI đang cao điểm, đang tự động thử lại giúp thầy/cô...');
              await sleepMs(3000);
              return runWithAsyncPolling(allowRestartResubmit, false);
            }

            throw new Error(errMsg);
          } catch (pollErr: any) {
            const isNetErr = /failed to fetch|networkerror|load failed/i.test(String(pollErr?.message || ''));
            if (isNetErr && consecutiveBlips < 5) {
              consecutiveBlips += 1;
              continue;
            }
            throw pollErr;
          }
        }

        throw new Error('Yêu cầu xử lý quá thời gian chờ. Thầy/cô vui lòng bấm "Thử gửi lại".');
      };

      const data = await runWithAsyncPolling(true);

      const execution: AssistantExecutionPayload | null =
        data.actionMode && data.actionMode !== 'chat_only'
          ? {
              actionMode: data.actionMode,
              summaryLabel: data.summaryLabel || 'Cập nhật Kế hoạch bài dạy',
              integrationSummaryTag: data.integrationSummaryTag || null,
              fullPlan: data.fullPlan || null,
              operations: Array.isArray(data.operations) ? data.operations : [],
            }
          : null;

      let applied = false;
      let undoToken: string | null = null;
      if (execution && autoApply && !isLocked) {
        undoToken = onApplyChatAction(execution);
        applied = Boolean(undoToken);
      }

      const aiMsg: AssistantMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply || 'Tôi đã xử lý yêu cầu của thầy cô.',
        execution,
        sgkReference: data.sgkReference || null,
        copyrightReview: data.copyrightReview || null,
        applied,
        undoToken,
        modelUsed: data.modelUsed,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setLastFailedRequest(null);
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        setErrorMsg('Yêu cầu xử lý quá thời gian chờ. Thầy/cô vui lòng bấm "Thử gửi lại".');
      } else {
        setErrorMsg(formatClientFriendlyError(err?.message || ''));
      }
      setLastFailedRequest({ query, attachments: currentAtts, userMsgId });
    } finally {
      setIsSending(false);
      setSendingStage('');
    }
  };

  const handleManualApply = (msgId: string, execution: AssistantExecutionPayload) => {
    if (isLocked) return;
    const token = onApplyChatAction(execution);
    if (token) {
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, applied: true, undoToken: token } : m))
      );
    }
  };

  const handleUndo = (msgId: string, undoToken: string) => {
    onUndoChatAction(undoToken);
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, applied: false, undoToken: null } : m))
    );
  };

  const cleanTopic = topic?.trim() || 'bài học hiện tại';

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const pastedFiles: File[] = [];
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (it.kind === 'file') {
        const f = it.getAsFile();
        if (f) pastedFiles.push(f);
      }
    }
    if (pastedFiles.length > 0) {
      e.preventDefault();
      e.stopPropagation();
      addFilesToPending(pastedFiles);
    }
  };

  return (
    <section
      id="teacher-ai-assistant-card"
      aria-label="Trao đổi với trợ lý AI"
      onPaste={handlePaste}
      onDragOver={(e) => {
        e.preventDefault();
        if (!isDraggingOver) setIsDraggingOver(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target || !e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsDraggingOver(false);
        }
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingOver(false);
        if (e.dataTransfer?.files?.length) {
          addFilesToPending(e.dataTransfer.files);
        }
      }}
      className={`bg-[#fffef9]/95 backdrop-blur-sm rounded-2xl border shadow-sm no-print transition-all relative ${
        isDraggingOver ? 'border-emerald-500 ring-2 ring-emerald-400/60 bg-emerald-50/70' : 'border-[#cde6c4]'
      }`}
    >
      {/* Single Universal File Input (Images, Book Pages, Video, PDF, Word, Excel, Text) */}
      <input
        ref={universalFileInputRef}
        type="file"
        accept="image/*,video/*,.pdf,.doc,.docx,.xlsx,.xls,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) addFilesToPending(e.target.files);
          e.target.value = '';
        }}
      />

      {isDraggingOver && (
        <div className="absolute inset-0 z-20 rounded-2xl bg-emerald-50/90 border-2 border-dashed border-emerald-600 flex flex-col items-center justify-center gap-2 pointer-events-none">
          <UploadCloud className="w-8 h-8 text-emerald-700" />
          <p className="text-xs font-extrabold text-emerald-950">
            Thả ảnh trang sách, ảnh, video, PDF hoặc file Word vào đây
          </p>
        </div>
      )}

      {/* Card Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#effbe8] via-[#f7fdf3] to-[#fffbeb] border-b border-[#d8edd0] rounded-t-2xl space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-extrabold shrink-0 shadow-2xs">
              AI
            </span>
            <h2 className="text-sm font-extrabold text-[#14331d] tracking-tight truncate">
              Chatbot Trợ lý soạn Giáo án
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {(messages.length > 0 || sentSessionFiles.length > 0 || pendingAttachments.length > 0) && (
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setPendingAttachments([]);
                  setSentSessionFiles([]);
                  setErrorMsg(null);
                  setLastFailedRequest(null);
                }}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-emerald-800 bg-white border border-[#cde6c4] rounded-lg hover:bg-emerald-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="Làm mới cuộc trò chuyện"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Làm mới</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-[#14331d] bg-white border border-[#cde6c4] rounded-lg hover:bg-emerald-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Thu gọn</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Mở rộng</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {isExpanded && (
        <div className="p-4 space-y-3.5">
          {/* Teacher Custom Prompt / Rules Panel */}
          {showRulesDrawer && (
            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-bold text-amber-950">
                  Huấn luyện thêm cho Chatbot (tùy chọn — đã tích hợp sẵn chuẩn CV 2345, TT 27, TT 02, QĐ 3439)
                </span>
                {customPromptRules.trim() && (
                  <button
                    type="button"
                    onClick={() => setCustomPromptRules('')}
                    className="text-[11px] font-semibold text-amber-900 hover:underline cursor-pointer"
                  >
                    Xóa quy tắc riêng
                  </button>
                )}
              </div>
              <textarea
                rows={2}
                value={customPromptRules}
                onChange={(e) => setCustomPromptRules(e.target.value)}
                placeholder="VD: Luôn dùng cách xưng hô Cô - Con; mỗi hoạt động thêm 1 câu hỏi phát triển tư duy; ưu tiên trò chơi vận động nhẹ trong lớp..."
                className="w-full text-xs rounded-lg border border-amber-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          )}

          {/* Compact Mascot Greeting */}
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-[#bde0b1] bg-gradient-to-br from-emerald-50 to-sky-50 shadow-xs flex items-center justify-center">
                {!imgFailed ? (
                  <img
                    src={aiMascotImg}
                    alt="Trợ lý AI EduNLS"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Bot className="w-6 h-6 text-emerald-600" />
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="bg-[#ecf9e5] border border-[#c5e6b9] rounded-2xl rounded-tl-xs px-3.5 py-2.5 text-xs text-[#14331d] leading-relaxed">
                {topic?.trim() ? (
                  <>
                    Đang theo dõi bài <strong className="text-emerald-950">“{cleanTopic}”</strong>{' '}
                    <span className="text-emerald-900/80">
                      (Môn {subject} · Lớp {grade} · {volume === 'tap_2' ? 'Tập 2' : 'Tập 1'})
                    </span>
                    .{' '}
                    {grade === 1 && subject === 'Tiếng Việt' && volume === 'tap_1'
                      ? 'AI sẽ tự động đối chiếu đúng nội dung SGK & SGV Tiếng Việt lớp 1 – Tập 1 (Hành Trang Số) khi thầy cô nhắn yêu cầu soạn bài.'
                      : grade === 1 && subject === 'Tiếng Việt' && volume === 'tap_2'
                      ? 'AI sẽ tự động đối chiếu đúng nội dung SGK & SGV Tiếng Việt lớp 1 – Tập 2 (Hành Trang Số) theo 4 dạng bài Đọc văn bản, Đọc bài thơ, Ôn tập và Kể chuyện.'
                      : 'Bấm nút +, dán (Ctrl+V) hoặc kéo thả ảnh trang sách, file Word, PDF, video và nhắn yêu cầu — tôi sẽ dựa vào nội dung thầy cô đưa lên để soạn và chỉnh sửa Kế hoạch bài dạy.'}
                  </>
                ) : (
                  <>
                    Đang chọn{' '}
                    <strong className="text-emerald-950">
                      Môn {subject} · Lớp {grade} · {volume === 'tap_2' ? 'Tập 2' : 'Tập 1'}
                    </strong>
                    .{' '}
                    {grade === 1 && subject === 'Tiếng Việt' && volume === 'tap_1'
                      ? 'Nhập tên bài (VD: Bài 24: ua, ưa) để AI tự động tra cứu nguồn SGK & SGV Tiếng Việt lớp 1 – Tập 1, hoặc bấm + để tải thêm ảnh/PDF/Word.'
                      : grade === 1 && subject === 'Tiếng Việt' && volume === 'tap_2'
                      ? 'Nhập tên bài Tập 2 (VD: Tôi là học sinh lớp 1, Quạt cho bà ngủ, Ôn tập Chủ điểm 1, Kể chuyện Chú bé chăn cừu) để AI tự động đối chiếu nguồn SGK (410) & SGV (431) Tập 2.'
                      : 'Bấm nút +, dán ảnh (Ctrl+V) hoặc kéo thả ảnh trang sách, file Word, PDF, video vào đây rồi nhắn yêu cầu — tôi sẽ soạn trọn bộ Kế hoạch bài dạy chuẩn Công văn 2345.'}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Conversation Messages Thread */}
          {(messages.length > 0 || isSending) && (
            <div className="bg-[#f7fcf4] border border-[#d8edd0] rounded-xl p-3.5 sm:p-4 max-h-[520px] overflow-y-auto space-y-3.5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  {/* Uploaded Attachments inside User Message Bubble */}
                  {msg.role === 'user' && msg.attachments && msg.attachments.length > 0 && (
                    <div className="mb-1.5 max-w-[94%] sm:max-w-[86%] flex flex-wrap justify-end gap-2">
                      {msg.attachments.map((att) => (
                        <div
                          key={att.id}
                          className="bg-white border border-emerald-200 rounded-xl p-2 shadow-2xs flex flex-col gap-1.5 max-w-[210px]"
                        >
                          {(att.category === 'book_page' || att.category === 'image') && att.previewUrl && (
                            <img
                              src={att.previewUrl}
                              alt={att.name}
                              className="w-full max-h-36 object-contain rounded-lg bg-slate-50 border border-slate-100"
                            />
                          )}

                          {att.category === 'video' && att.previewUrl && (
                            <video
                              src={att.previewUrl}
                              controls
                              className="w-full max-h-32 rounded-lg bg-black"
                            />
                          )}

                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-800 truncate">
                            {att.category === 'pdf' || att.category === 'word' ? (
                              <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            ) : att.category === 'video' ? (
                              <Video className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                            ) : (
                              <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            )}
                            <span className="truncate" title={att.name}>
                              {att.name}
                            </span>
                          </div>

                          {(att.category === 'book_page' || att.category === 'image') &&
                            att.dataUrl &&
                            onAttachBookImages && (
                              <button
                                type="button"
                                disabled={isLocked || Boolean(attachedToPlanIds[att.id])}
                                onClick={() => handleAttachSingleImageToPlan(att)}
                                className={`inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                                  attachedToPlanIds[att.id]
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 cursor-default'
                                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                }`}
                              >
                                {attachedToPlanIds[att.id] ? (
                                  <>
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>Đã gắn vào giáo án</span>
                                  </>
                                ) : (
                                  <>
                                    <PlusCircle className="w-3 h-3" />
                                    <span>Gắn ảnh vào giáo án</span>
                                  </>
                                )}
                              </button>
                            )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    className={`max-w-[94%] sm:max-w-[86%] rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-xs shadow-2xs'
                        : 'bg-white text-[#14331d] border border-[#cde6c4] rounded-bl-xs shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.role === 'assistant' && msg.copyrightReview && (
                    <div
                      className={`mt-1.5 max-w-[94%] sm:max-w-[86%] rounded-xl px-3 py-2 border text-[11px] space-y-1 ${
                        msg.copyrightReview.status === 'phat_hien_nguy_co'
                          ? 'bg-rose-50 border-rose-300 text-rose-950'
                          : msg.copyrightReview.status === 'can_xac_minh_them'
                          ? 'bg-amber-50 border-amber-300 text-amber-950'
                          : 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>Rà soát bản quyền (Mục 9): {msg.copyrightReview.statusLabel}</span>
                      </div>
                      {msg.copyrightReview.warnings.length > 0 && (
                        <p className="text-[10.5px] leading-snug opacity-90">
                          {msg.copyrightReview.warnings[0].huongXuLi}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Real Execution / Integration Summary Card */}
                  {msg.role === 'assistant' && msg.execution && (
                    <div className="mt-2 max-w-[96%] sm:max-w-[90%] w-full bg-[#fffef9] border border-[#bde0b1] rounded-xl p-3.5 space-y-2.5 shadow-2xs">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{msg.execution.summaryLabel}</span>
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-800">
                          {msg.execution.actionMode === 'create_full_plan'
                            ? 'Soạn toàn bộ giáo án CV 2345'
                            : `Cập nhật ${msg.execution.operations?.length || 0} mục trong giáo án`}
                        </span>
                      </div>

                      {msg.execution.actionMode === 'patch_sections' &&
                        msg.execution.operations &&
                        msg.execution.operations.length > 0 && (
                          <div className="space-y-2">
                            {msg.execution.operations.map((op, idx) => (
                              <div
                                key={`${msg.id}-op-${idx}`}
                                className="bg-[#f7fcf4] border border-[#dcefd5] rounded-lg p-2.5 space-y-1"
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-900">
                                  <span>{TARGET_LABELS[op.target] || op.target}</span>
                                  <span className="text-[10px] font-semibold text-emerald-700">
                                    {op.mode === 'replace' ? 'Thay thế nội dung mục này' : 'Bổ sung tích hợp'}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                                  {op.content}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                      {msg.execution.actionMode === 'create_full_plan' && msg.execution.fullPlan && (
                        <div className="bg-[#f7fcf4] border border-[#dcefd5] rounded-lg p-2.5 text-xs text-slate-800 space-y-1.5">
                          <p className="font-bold text-emerald-950">Bài: {msg.execution.fullPlan.title}</p>
                          <p className="text-[11px] text-emerald-900/80">
                            {Array.isArray(msg.execution.fullPlan.periods) && msg.execution.fullPlan.periods.length >= 2
                              ? `Đã soạn đủ I. Yêu cầu cần đạt · II. Đồ dùng dạy học · III. Hoạt động dạy học (${msg.execution.fullPlan.periods.length} tiết — Tiết 1 & Tiết 2)`
                              : 'Đã soạn đủ I. Yêu cầu cần đạt · II. Đồ dùng dạy học · III. 4 Hoạt động (Khởi động, Khám phá, Luyện tập, Vận dụng)'}
                            {msg.execution.fullPlan.digitalIntegrationNotes ? ' · Nội dung tích hợp' : ''}.
                          </p>
                          {msg.sgkReference && (
                            <div className="pt-1.5 border-t border-[#dcefd5] space-y-1">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span className="text-[11px] text-emerald-900 font-medium inline-flex items-center gap-1.5">
                                  <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                                  <span>
                                    Nguồn SGK: <strong>{msg.sgkReference.lessonTitle}</strong> ({msg.sgkReference.pageRange})
                                  </span>
                                </span>
                                <div className="flex items-center gap-3 flex-wrap">
                                  <a
                                    href={msg.sgkReference.bookUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 underline underline-offset-2 whitespace-nowrap"
                                  >
                                    Mở SGK Hành Trang Số
                                  </a>
                                  {msg.sgkReference.sgvUrl && (
                                    <a
                                      href={msg.sgkReference.sgvUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[11px] font-bold text-teal-700 hover:text-teal-900 underline underline-offset-2 whitespace-nowrap"
                                    >
                                      Mở SGV Hành Trang Số
                                    </a>
                                  )}
                                </div>
                              </div>
                              {msg.sgkReference.verificationSummary && (
                                <p className="text-[10.5px] text-emerald-900/75 leading-snug">
                                  {msg.sgkReference.verificationSummary}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                        {isLocked ? (
                          <span className="text-[11px] font-semibold text-amber-800">
                            Giáo án đang ở chế độ Khóa — hãy mở khóa để áp dụng thay đổi.
                          </span>
                        ) : msg.applied ? (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Đã tự động cập nhật trực tiếp lên bản A4</span>
                          </span>
                        ) : (
                          <span className="text-[11px] text-emerald-800/80">Chưa áp dụng lên giáo án</span>
                        )}

                        <div className="flex items-center gap-2 shrink-0">
                          {onJumpToPreview && msg.applied && (
                            <button
                              type="button"
                              onClick={onJumpToPreview}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <ArrowDownCircle className="w-3.5 h-3.5" />
                              <span>Xem trên A4</span>
                            </button>
                          )}

                          {msg.applied && msg.undoToken ? (
                            <button
                              type="button"
                              onClick={() => handleUndo(msg.id, msg.undoToken!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Undo2 className="w-3.5 h-3.5" />
                              <span>Hoàn tác</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={isLocked}
                              onClick={() => handleManualApply(msg.id, msg.execution!)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Áp dụng vào giáo án</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isSending && (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 px-2 py-1">
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-600 shrink-0" />
                  <span>{sendingStage || 'Trợ lý AI đang đọc tư liệu và biên soạn / cập nhật giáo án...'}</span>
                </div>
              )}
              <div ref={threadEndRef} />
            </div>
          )}

          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center justify-between gap-2.5 flex-wrap">
              <div className="flex items-start gap-2 min-w-0 flex-1">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{errorMsg}</span>
              </div>
              {lastFailedRequest && (
                <button
                  type="button"
                  disabled={isSending}
                  onClick={() => sendPrompt(undefined, lastFailedRequest)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Thử gửi lại</span>
                </button>
              )}
            </div>
          )}

          {/* Pending Attachments Preview Strip */}
          {pendingAttachments.length > 0 && (
            <div className="p-2.5 rounded-xl bg-[#f3fbf0] border border-[#bde0b1] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-emerald-950">
                <span>Tệp đã chọn ({pendingAttachments.length}/8)</span>
                <button
                  type="button"
                  onClick={() => setPendingAttachments([])}
                  className="text-rose-700 hover:underline font-semibold cursor-pointer"
                >
                  Xóa hết
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {pendingAttachments.map((att) => (
                  <div
                    key={att.id}
                    className="relative bg-white border border-emerald-200 rounded-xl p-2 flex items-center gap-2 max-w-full sm:max-w-[260px] shadow-2xs"
                  >
                    {(att.category === 'book_page' || att.category === 'image') && att.previewUrl ? (
                      <img
                        src={att.previewUrl}
                        alt={att.name}
                        className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                    ) : att.category === 'video' ? (
                      <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
                        <Video className="w-5 h-5 text-rose-600" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-indigo-600" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-[11px] font-bold text-slate-800 truncate" title={att.name}>
                        {att.name}
                      </p>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] text-slate-500">{formatFileSize(att.size)}</span>
                        {(att.category === 'book_page' || att.category === 'image') &&
                          att.dataUrl &&
                          onAttachBookImages && (
                            <button
                              type="button"
                              disabled={isLocked || Boolean(attachedToPlanIds[att.id])}
                              onClick={() => handleAttachSingleImageToPlan(att)}
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded border cursor-pointer ${
                                attachedToPlanIds[att.id]
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                                  : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
                              }`}
                            >
                              {attachedToPlanIds[att.id] ? 'Đã gắn' : '+ Gắn vào giáo án'}
                            </button>
                          )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removePendingAttachment(att.id)}
                      aria-label={`Xóa ${att.name}`}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded-md cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clean Single-Row Input Bar with Universal "+" Upload Button */}
          <div className="space-y-1.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt();
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                disabled={isSending}
                onClick={() => universalFileInputRef.current?.click()}
                aria-label="Tải tệp hoặc ảnh lên"
                title="Tải lên ảnh trang sách, ảnh, video, PDF, Word (hoặc dán Ctrl+V / kéo thả)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#bde0b1] bg-[#ecf9e5] hover:bg-emerald-100 text-emerald-800 transition-colors cursor-pointer disabled:opacity-50 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Plus className="w-5 h-5" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isSending}
                placeholder={
                  topic?.trim()
                    ? `Nhập yêu cầu soạn hoặc chỉnh sửa bài "${cleanTopic}"...`
                    : 'Nhập yêu cầu soạn bài hoặc bấm + / dán ảnh (Ctrl+V) / kéo thả tệp...'
                }
                className="flex-1 min-w-0 text-xs sm:text-sm rounded-xl border border-[#c5e2ba] bg-white px-3.5 py-2.5 text-[#14331d] placeholder:text-emerald-800/50 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 shadow-2xs"
              />

              <button
                type="submit"
                disabled={isSending || (!inputText.trim() && pendingAttachments.length === 0)}
                aria-label="Gửi yêu cầu tới Trợ lý AI"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                {isSending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">Gửi</span>
              </button>
            </form>
            <p className="text-[10px] text-emerald-800/70 pl-1">
              Bấm dấu <strong>+</strong> để tải ảnh, video, PDF, Word · Hoặc nhấn <strong>Ctrl+V</strong> / kéo thả tệp vào khung chat
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
