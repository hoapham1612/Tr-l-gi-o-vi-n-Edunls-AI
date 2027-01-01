import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  FileText,
  Sparkles,
  Copy,
  Printer,
  Download,
  Check,
  RefreshCw,
  BookOpen,
  Info,
  Clock,
  Layers,
  Save,
  AlertCircle,
  FileCode,
  Database,
  Lock,
  Unlock,
  Edit3,
  Search,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  BookmarkCheck,
  Building2,
  MapPin,
  Globe,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  HelpCircle,
  Compass,
  Target,
  Link2,
  Activity,
  CheckCircle,
  XCircle,
  X,
  Terminal,
  Wrench,
  ClipboardCheck,
  Scissors,
} from 'lucide-react';
import {
  LessonPlan,
  GradeLevel,
  Subject,
  TextbookSeries,
  LessonPlanActivity,
  DifferentiatedQuestionsGroup,
  RealLifeConnection,
  SgkVerificationState,
  AttachedBookImage,
} from '../../types';
import { SAMPLE_LESSON_PLANS } from '../../data/mockData';
import { StatusBadge } from '../common/StatusBadge';
import { aiService, StructuredPlanResponse } from '../../services/aiService';
import { exportService } from '../../services/exportService';
import { storageService } from '../../services/storageService';
import {
  isTv1Tap2RuleActive,
  TV1_TAP2_RULE_CONFIG,
  detectLessonTypeTap2,
  buildTv1Tap2SessionTitle,
} from '../../config/tv1Tap2Rules';
import {
  isTv2RuleActive,
  TV2_RULE_CONFIG,
  detectLessonTypeGrade2,
} from '../../config/tv2Rules';
import {
  isToan1RuleActive,
  TOAN1_RULE_CONFIG,
  detectToan1LessonType,
  TOAN1_AI_INTEGRATION_MATRIX,
} from '../../config/toan1Rules';
import {
  isToan2RuleActive,
  TOAN2_RULE_CONFIG,
} from '../../config/toan2Rules';
import {
  GDPT_2018_PRIMARY_PLANS,
  GDPT_2018_PRIMARY_QUALITIES,
  GDPT_2018_PRIMARY_GENERAL_COMPETENCIES,
  GDPT_2018_PRIMARY_SPECIFIC_COMPETENCIES,
  getGdpt2018CurriculumByGrade,
} from '../../data/gdpt2018Standards';
import {
  normalizeVietnameseText,
  splitInlineProcedureMarkers,
  deepNormalizeLessonPlan,
  auditVietnameseSpellingAndTypography,
  TypographyAuditResult,
  TypographyIssue,
} from '../../utils/vietnameseTypography';
import {
  isTv1RhymeLesson,
  isHsktRequested,
  purgeHsktText,
  purgeHsktFromPlan,
  buildTv1RhymeLessonWordHtml,
} from '../../utils/tv1RhymeLessonHelper';
import { LessonPlanAuditModal } from './LessonPlanAuditModal';
import { auditLessonPlan } from '../../utils/tv1LessonPlanAuditor';
import { normalizeLessonPlanData, buildStandardLessonTitleHeader, buildShdcHeaderLines, isPracticeOnlyLesson, isShdcPlan, isHdtnShcdPlan, isGrade1ShlPlan } from '../../utils/lessonPlanDataNormalizer';
import { downloadLessonPlanDocx } from '../../services/docxExportService';
import { auditPlanIntegrityForExport, ExportIntegrityAudit } from '../../utils/wordExportIntegrityGuard';
import { LessonPlanIntegrityModal } from './LessonPlanIntegrityModal';
import { LessonPlanCondenseModal } from './LessonPlanCondenseModal';
import { estimateA4Pages } from '../../utils/planCondenser4Pages';
import { safeApiFetch } from '../../services/safeFetch';
import {
  TeacherAiAssistant,
  AssistantExecutionPayload,
  AssistantPatchOperation,
  AssistantAttachmentItem,
} from './TeacherAiAssistant';

interface LessonPlanCV2345Props {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
  prefillFromAppendix2?: {
    grade: GradeLevel;
    subject: Subject;
    topic: string;
    textbook: string;
    duration: string;
    notes: string;
    week?: number;
    periodNumber?: number;
  } | null;
}

// 10 Lĩnh vực tích hợp giáo dục tiểu học
const INTEGRATION_CATEGORIES = [
  { id: 'nls', name: 'Năng lực số (Thông tư 02/2025/TT-BGDĐT)', color: 'text-cyan-700 bg-cyan-50 border-cyan-200' },
  { id: 'gddp', name: 'Giáo dục địa phương (Đồng Nai / Địa phương)', color: 'text-amber-700 bg-amber-50 border-amber-200' },
  { id: 'bvmt', name: 'Giáo dục bảo vệ môi trường', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { id: 'gdqpan', name: 'Giáo dục Quốc phòng và An ninh', color: 'text-red-700 bg-red-50 border-red-200' },
  { id: 'ai', name: 'Giáo dục Trí tuệ nhân tạo (AI Literacy)', color: 'text-violet-700 bg-violet-50 border-violet-200' },
  { id: 'stem', name: 'Giáo dục STEM (Công văn 909/BGDĐT-GDTH)', color: 'text-orange-700 bg-orange-50 border-orange-200' },
  { id: 'kns', name: 'Giáo dục Kỹ năng sống', color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { id: 'atgt', name: 'An toàn giao thông', color: 'text-yellow-700 bg-yellow-50 border-yellow-200' },
  { id: 'human_rights', name: 'Giáo dục Quyền con người', color: 'text-pink-700 bg-pink-50 border-pink-200' },
  { id: 'other', name: 'Nội dung giáo dục khác do GV nhập', color: 'text-slate-700 bg-slate-50 border-slate-200' },
];

export const LessonPlanCV2345: React.FC<LessonPlanCV2345Props> = ({
  selectedGrade,
  hasAiKey,
  prefillFromAppendix2,
}) => {
  // 1. Core Selection & Unit Information State
  const [schoolName, setSchoolName] = useState<string>('Trường Tiểu học Tân Phong');
  const [province, setProvince] = useState<string>('Đồng Nai');
  const [schoolProfile, setSchoolProfile] = useState<'generic' | 'tan_phong'>('generic');
  const [isUnitInfoOpen, setIsUnitInfoOpen] = useState<boolean>(false);
  const [grade, setGrade] = useState<GradeLevel>(selectedGrade || 1);
  const [subject, setSubject] = useState<Subject>('Tiếng Việt');
  const [schoolYear, setSchoolYear] = useState<string>('2026-2027');
  const [week, setWeek] = useState<number>(1);
  const [periodNumber, setPeriodNumber] = useState<number>(1);
  const [topic, setTopic] = useState<string>('');
  const [textbook, setTextbook] = useState<TextbookSeries>('Kết nối tri thức với cuộc sống');
  const [textbookVolume, setTextbookVolume] = useState<'tap_1' | 'tap_2'>('tap_1');
  const [duration, setDuration] = useState<string>('1 tiết (35 phút)');
  const [subjectTemplate, setSubjectTemplate] = useState<string>('Tiếng Việt - Đọc hiểu / Luyện từ và câu');
  const [hdtnSelectedType, setHdtnSelectedType] = useState<'all' | 'shdc' | 'hdgdtcd' | 'shl'>('all');

  // Multi-period & Detail Level State
  const [detailLevel, setDetailLevel] = useState<'basic' | 'detailed' | 'deep'>('deep');
  const [totalPeriods, setTotalPeriods] = useState<number>(1);
  const [currentPeriodIndex, setCurrentPeriodIndex] = useState<number>(1);
  const [periodPPCT, setPeriodPPCT] = useState<number | string>('');
  const [scopeMode, setScopeMode] = useState<'single_period' | 'selected_periods' | 'all_periods'>('single_period');
  const [selectedPeriodIndices, setSelectedPeriodIndices] = useState<number[]>([1]);
  const [periodListMeta, setPeriodListMeta] = useState<any[]>([]);
  const [isVerifiedPeriodsSource, setIsVerifiedPeriodsSource] = useState<boolean>(false);
  const [integrationTargetPeriods, setIntegrationTargetPeriods] = useState<'all' | 'period_1' | 'period_2' | number[]>('all');

  // Automatic Appendix 2 / SGV & SGK Period Structure Lookup
  useEffect(() => {
    if (!grade || !subject || !topic) return;

    const query = new URLSearchParams({
      grade: String(grade),
      subject,
      week: String(week),
      topic,
      schoolYear,
      volume: textbookVolume,
    });

    let isCancelled = false;
    fetch(`/api/curriculum/lesson-periods-lookup?${query.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (isCancelled) return;
        const lessonInfo = data?.lesson || (data?.totalPeriods ? data : null);
        if (data && (data.success || lessonInfo) && lessonInfo) {
          const newTotal = Number(lessonInfo.totalPeriods) || 1;
          setTotalPeriods(newTotal);
          const periodsArr = Array.isArray(lessonInfo.periods) ? lessonInfo.periods : [];
          setPeriodListMeta(periodsArr);
          setIsVerifiedPeriodsSource(Boolean(lessonInfo.isVerifiedSource ?? lessonInfo.isVerified ?? lessonInfo.foundInTextbook));

          const clampedIdx = Math.min(Math.max(1, currentPeriodIndex), newTotal);
          if (clampedIdx !== currentPeriodIndex) {
            setCurrentPeriodIndex(clampedIdx);
          }

          if (newTotal === 1) {
            setScopeMode('single_period');
            setSelectedPeriodIndices([1]);
            setDuration('1 tiết (35 phút)');
          } else if (scopeMode === 'all_periods') {
            setSelectedPeriodIndices(Array.from({ length: newTotal }, (_, i) => i + 1));
            setDuration(`${newTotal} tiết (${newTotal * 35} phút)`);
          } else {
            setSelectedPeriodIndices((prev) => {
              const valid = prev.filter((idx) => idx >= 1 && idx <= newTotal);
              return valid.length > 0 ? valid : [clampedIdx];
            });
          }

          if (periodsArr.length > 0) {
            const matchedP =
              periodsArr.find((p: any) => Number(p.periodIndex) === clampedIdx) ||
              periodsArr[0];
            if (matchedP && matchedP.periodPPCT) {
              setPeriodPPCT(matchedP.periodPPCT);
              if (!isNaN(Number(matchedP.periodPPCT))) {
                setPeriodNumber(Number(matchedP.periodPPCT));
              }
            }
          }
        } else {
          setIsVerifiedPeriodsSource(false);
        }
      })
      .catch(() => {
        if (!isCancelled) setIsVerifiedPeriodsSource(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [grade, subject, week, topic, schoolYear, textbookVolume]);

  // 2. Integration Modes & Options (empty initially)
  const [integrationMode, setIntegrationMode] = useState<'auto_plan' | 'teacher_request' | 'ai_suggest'>('auto_plan');
  const [selectedIntegrationCats, setSelectedIntegrationCats] = useState<string[]>([]);
  const [customIntegrationText, setCustomIntegrationText] = useState<string>('');
  const [isIntegrationTeacherApproved, setIsIntegrationTeacherApproved] = useState<boolean>(true);
  const [customNotes, setCustomNotes] = useState<string>('');
  const [chatbotInstructions, setChatbotInstructions] = useState<string[]>([]);
  const [chatbotCustomRules, setChatbotCustomRules] = useState<string>('');
  const [chatbotOperations, setChatbotOperations] = useState<AssistantPatchOperation[]>([]);
  const [chatbotUploadedFiles, setChatbotUploadedFiles] = useState<AssistantAttachmentItem[]>([]);
  const assistantUndoSnapshotsRef = useRef<
    Record<string, { plan: LessonPlan; customIntegrationText: string; topic: string }>
  >({});

  // 3. Database Lookup & Prefill State
  const [approvedRecords, setApprovedRecords] = useState<any[]>([]);
  const [isAppendixModalOpen, setIsAppendixModalOpen] = useState<boolean>(false);
  const [matchedWeekRecords, setMatchedWeekRecords] = useState<any[]>([]);
  const [isSearchingRecords, setIsSearchingRecords] = useState<boolean>(false);
  const [selectedSourceMeta, setSelectedSourceMeta] = useState<any | null>(null);

  // 4. Lock & Edit State
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [editingActivityKey, setEditingActivityKey] = useState<
    'warmup' | 'exploration' | 'practice' | 'application' | 'objectives' | 'equipment' | null
  >(null);
  const [editingOrderedIndex, setEditingOrderedIndex] = useState<number | null>(null);
  const [editingPeriodIndex, setEditingPeriodIndex] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<any>({});

  // 5. Single Activity Rewrite Modal
  const [isRewriteModalOpen, setIsRewriteModalOpen] = useState<boolean>(false);
  const [rewriteActivityKey, setRewriteActivityKey] = useState<'warmup' | 'exploration' | 'practice' | 'application'>('warmup');
  const [rewriteOrderedIndex, setRewriteOrderedIndex] = useState<number | null>(null);
  const [rewritePeriodIndex, setRewritePeriodIndex] = useState<number | null>(null);
  const [rewriteUserPrompt, setRewriteUserPrompt] = useState<string>('');
  const [isRewriting, setIsRewriting] = useState<boolean>(false);

  // 6. Plan & Presentation State
  const [activePreviewPeriodIndex, setActivePreviewPeriodIndex] = useState<number>(0);
  const [currentPlan, setCurrentPlan] = useState<LessonPlan>(() => ({
    id: '',
    title: '',
    subject: 'Tiếng Việt',
    grade: selectedGrade || 1,
    textbook: 'Kết nối tri thức với cuộc sống',
    schoolYear: '2026-2027',
    week: 1,
    periodNumber: 1,
    duration: '1 tiết (35 phút)',
    detailLevel: 'deep',
    planStatus: 'draft',
    totalPeriods: 1,
    currentPeriodIndex: 1,
    periodPPCT: '',
    scopeMode: 'single_period',
    selectedPeriodIndices: [1],
    isLocked: false,
    objectives: {
      specializedCompetence: [],
      generalCompetence: [],
      qualities: [],
    },
    teachingEquipment: {
      teacher: [],
      students: [],
    },
    activities: {
      warmup: {
        name: '',
        time: '',
        goal: '',
        procedure: '',
        expectedOutput: '',
      },
      practice: {
        name: '',
        time: '',
        goal: '',
        procedure: '',
        expectedOutput: '',
      },
      application: {
        name: '',
        time: '',
        goal: '',
        procedure: '',
        expectedOutput: '',
      },
    },
    digitalIntegrationNotes: '',
    postLessonReflection: '',
  }));

  // 7. Typography, Unicode & Vietnamese Spelling Inspector State
  const [isSpellModalOpen, setIsSpellModalOpen] = useState<boolean>(false);
  const [spellAuditResult, setSpellAuditResult] = useState<TypographyAuditResult | null>(null);
  const [resolvedIssueIds, setResolvedIssueIds] = useState<Set<string>>(new Set());
  const [spellCheckToast, setSpellCheckToast] = useState<string | null>(null);
  const [activeTabSpell, setActiveTabSpell] = useState<'issues' | 'tester'>('issues');
  const [testInputText, setTestInputText] = useState<string>('Cách tiếˆn hành làm băng giấ´y và tô tiế´p mấ´y phần cho tấ´t cả bằˋng nhau bài toán : tính 2/8 + 3/8 = 5/8');
  const [testOutputResult, setTestOutputResult] = useState<string>('');

  // 8. 8-Stage Quality Audit State ("Kiểm tra kế hoạch bài dạy")
  const [isQualityAuditModalOpen, setIsQualityAuditModalOpen] = useState<boolean>(false);

  // 9. Word Export Integrity Audit State ("Chặn file Word rỗng")
  const [exportIntegrityAudit, setExportIntegrityAudit] = useState<ExportIntegrityAudit | null>(null);
  const [isIntegrityModalOpen, setIsIntegrityModalOpen] = useState<boolean>(false);

  // 10. 4-Page Condensation State ("Rút gọn kế hoạch dạy học còn 4 trang A4")
  const [isCondenseModalOpen, setIsCondenseModalOpen] = useState<boolean>(false);

  // 11. CT GDPT 2018 Standards Inspector Modal State
  const [isGdptModalOpen, setIsGdptModalOpen] = useState<boolean>(false);
  const [gdptActiveTab, setGdptActiveTab] = useState<'plan' | 'qualities' | 'general_comp' | 'specific_comp'>('plan');

  // 12. Môn Toán Lớp 1 (TOAN1_KNTT_KHBD) & Official Directives Modal
  const [isToan1ModalOpen, setIsToan1ModalOpen] = useState<boolean>(false);
  const [toan1ActiveTab, setToan1ActiveTab] = useState<'ai_qd3439' | 'cv2345' | 'anqp' | 'nls' | 'gddp'>('ai_qd3439');

  const [planOrigin, setPlanOrigin] = useState<'sample' | 'ai'>('sample');
  const [aiModelUsed, setAiModelUsed] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const isShdcLesson = isShdcPlan(currentPlan) || (subject === 'Hoạt động trải nghiệm' && (hdtnSelectedType === 'shdc' || /sinh\s*hoạt\s*dưới\s*cờ/i.test(topic)));
  const isHdtnShcdLesson = !isShdcLesson && isHdtnShcdPlan(currentPlan);
  const isGrade1ShlLesson = !isShdcLesson && isGrade1ShlPlan(currentPlan);
  const isTv1Lesson = !isShdcLesson && (Number(currentPlan?.grade || grade) === 1) && String(currentPlan?.subject || subject || '').toLowerCase().includes('tiếng việt');
  const isTv2Lesson = !isShdcLesson && (Number(currentPlan?.grade || grade) === 2) && String(currentPlan?.subject || subject || '').toLowerCase().includes('tiếng việt');
  const isToan1Lesson = !isShdcLesson && (Number(currentPlan?.grade || grade) === 1) && String(currentPlan?.subject || subject || '').toLowerCase().includes('toán');
  const isToan2Lesson = !isShdcLesson && (Number(currentPlan?.grade || grade) === 2) && String(currentPlan?.subject || subject || '').toLowerCase().includes('toán');

  // 8-Step Generation Progress State
  const GENERATION_STEPS = [
    { step: 1, title: 'Bước 1: Kiểm tra thông tin Lớp, Môn, Bài, Tiết', desc: 'Xác thực thông tin cấu hình giáo án và phân phối chương trình.' },
    { step: 2, title: 'Bước 2: Tra cứu chuẩn kiến thức CT GDPT 2018', desc: 'Xác định yêu cầu cần đạt và tiến độ phân phối chương trình.' },
    { step: 3, title: 'Bước 3: Trích xuất ngữ liệu & đối chiếu CV 2345', desc: 'Kiểm soát tiến độ tri thức đã học và cấm từ ngữ chưa học.' },
    { step: 4, title: 'Bước 4: Kiểm tra cấu trúc yêu cầu', desc: 'Chuẩn hóa định dạng 1 cột, thời lượng và thông số lồng ghép NLS.' },
    { step: 5, title: 'Bước 5: Gửi yêu cầu đến Gemini AI / Grounded Engine', desc: 'Kết nối trực tiếp Gemini AI API với bộ tham chiếu tri thức SGK.' },
    { step: 6, title: 'Bước 6: Kiểm tra tính đầy đủ & chuẩn hóa Unicode NFC 100%', desc: 'Soát lỗi chính tả tiếng Việt và chuẩn hóa mã tổ hợp Unicode NFC.' },
    { step: 7, title: 'Bước 7: Dựng kế hoạch bài dạy lên màn hình', desc: 'Tự động lắp ráp cấu trúc bài học CV 2345 theo đúng quy chuẩn.' },
    { step: 8, title: 'Bước 8: Hoàn tất & sẵn sàng chỉnh sửa / xuất file', desc: 'Kế hoạch bài dạy sẵn sàng để giáo viên xem, chỉnh sửa hoặc xuất Word/PDF.' },
  ];

  const [generationCurrentStep, setGenerationCurrentStep] = useState<number>(0);
  const [isGenerationProgressOpen, setIsGenerationProgressOpen] = useState<boolean>(false);
  const [generationStepError, setGenerationStepError] = useState<{ step: number; message: string } | null>(null);

  // Administrator Diagnostic Modal State
  const [isDiagnosticModalOpen, setIsDiagnosticModalOpen] = useState<boolean>(false);
  const [isRunningDiagnostics, setIsRunningDiagnostics] = useState<boolean>(false);
  const [diagnosticChecks, setDiagnosticChecks] = useState<Array<{
    id: number;
    title: string;
    description: string;
    endpoint?: string;
    status: 'unverified' | 'running' | 'success' | 'failed';
    message?: string;
    details?: string;
    latencyMs?: number;
  }>>([
    {
      id: 1,
      title: '1. Kết nối máy chủ backend',
      description: 'Truy vấn trạng thái API (`GET /api/status`)',
      endpoint: 'GET /api/status',
      status: 'unverified',
    },
    {
      id: 2,
      title: '2. Cấu hình Gemini API',
      description: 'Xác minh GEMINI_API_KEY và độ trễ ping (`GET /api/health-check-ai`)',
      endpoint: 'GET /api/health-check-ai',
      status: 'unverified',
    },
    {
      id: 3,
      title: '3. Khả năng gọi model AI',
      description: 'Thử nghiệm sinh dữ liệu với model Gemini 3.1 Flash Lite',
      endpoint: 'GET /api/health-check-ai',
      status: 'unverified',
    },
    {
      id: 4,
      title: '4. Khả năng tra cứu chuẩn GDPT 2018',
      description: 'Truy vấn chuẩn bài học Lớp 1 Bài 1 (`POST /api/curriculum/verify-sgk`)',
      endpoint: 'POST /api/curriculum/verify-sgk',
      status: 'unverified',
    },
    {
      id: 5,
      title: '5. Khả năng tạo kế hoạch thử nghiệm',
      description: 'Gửi yêu cầu tạo giáo án 1 tiết (`POST /api/ai/generate-plan`)',
      endpoint: 'POST /api/ai/generate-plan',
      status: 'unverified',
    },
    {
      id: 6,
      title: '6. Khả năng hiển thị kết quả & Chuẩn hóa Unicode NFC',
      description: 'Xác minh trình phân tích JSON và bộ lọc Unicode NFC tiếng Việt 100%',
      status: 'unverified',
    },
  ]);

  const runSystemDiagnostics = async () => {
    setIsRunningDiagnostics(true);
    setDiagnosticChecks((prev) =>
      prev.map((c) => ({ ...c, status: 'running', message: 'Đang kiểm tra...', details: undefined, latencyMs: undefined }))
    );

    // Check 1: GET /api/status
    const t1Start = Date.now();
    try {
      const data1 = await safeApiFetch<any>('/api/status', { retries: 0, timeoutMs: 10000 });
      const lat1 = Date.now() - t1Start;
      if (data1.status === 'online') {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 1
              ? {
                  ...c,
                  status: 'success',
                  message: `Máy chủ hoạt động bình thường (${lat1}ms)`,
                  details: `App: ${data1.appName} | API Key: ${data1.hasApiKey ? 'Đã có' : 'Chưa có'} | Standard: ${data1.standard}`,
                  latencyMs: lat1,
                }
              : c
          )
        );
      } else {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 1
              ? { ...c, status: 'failed', message: 'Máy chủ phản hồi trạng thái bất thường', details: JSON.stringify(data1), latencyMs: lat1 }
              : c
          )
        );
      }
    } catch (err: any) {
      setDiagnosticChecks((prev) =>
        prev.map((c) => (c.id === 1 ? { ...c, status: 'failed', message: 'Không thể kết nối máy chủ backend', details: err.message } : c))
      );
    }

    // Check 2: GET /api/health-check-ai
    const t2Start = Date.now();
    try {
      const data2 = await safeApiFetch<any>('/api/health-check-ai', { retries: 1, timeoutMs: 15000 });
      const lat2 = Date.now() - t2Start;
      if (data2.ok) {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 2
              ? {
                  ...c,
                  status: 'success',
                  message: `Cấu hình API Key hợp lệ. Model: ${data2.model || 'gemini-3.1-flash-lite'} (${data2.latencyMs || lat2}ms)`,
                  details: `Phản hồi mẫu: "${data2.sampleResponse || 'OK'}"`,
                  latencyMs: data2.latencyMs || lat2,
                }
              : c
          )
        );
      } else {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 2
              ? {
                  ...c,
                  status: 'failed',
                  message: data2.error || 'Dịch vụ AI phản hồi lỗi',
                  details: JSON.stringify(data2),
                  latencyMs: lat2,
                }
              : c
          )
        );
      }
    } catch (err: any) {
      setDiagnosticChecks((prev) =>
        prev.map((c) => (c.id === 2 ? { ...c, status: 'failed', message: 'Lỗi gọi API health-check-ai', details: err.message } : c))
      );
    }

    // Check 3: Model call test
    const t3Start = Date.now();
    try {
      const data3 = await safeApiFetch<any>('/api/health-check-ai', { retries: 1, timeoutMs: 15000 });
      const lat3 = Date.now() - t3Start;
      if (data3.ok) {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 3
              ? {
                  ...c,
                  status: 'success',
                  message: `Gọi model AI thành công. Phản hồi tức thì trong ${lat3}ms`,
                  details: `Model sẵn sàng phục vụ biên soạn giáo án.`,
                  latencyMs: lat3,
                }
              : c
          )
        );
      } else {
        setDiagnosticChecks((prev) =>
          prev.map((c) => (c.id === 3 ? { ...c, status: 'failed', message: 'Model AI không phản hồi', details: data3.error } : c))
        );
      }
    } catch (err: any) {
      setDiagnosticChecks((prev) =>
        prev.map((c) => (c.id === 3 ? { ...c, status: 'failed', message: 'Lỗi kiểm tra gọi model AI', details: err.message } : c))
      );
    }

    // Check 4: Verify SGK
    const t4Start = Date.now();
    try {
      const data4 = await safeApiFetch<any>('/api/curriculum/verify-sgk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grade: 1, subject: 'Tiếng Việt', textbook: 'Kết nối tri thức với cuộc sống', week: 1, topic: 'Bài 1: A a', periodNumber: 1 }),
        retries: 1,
        timeoutMs: 20000,
      });
      const lat4 = Date.now() - t4Start;
      if (data4.success) {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 4
              ? {
                  ...c,
                  status: 'success',
                  message: `Tra cứu chuẩn CT GDPT 2018 thành công (${lat4}ms)`,
                  details: `Tài liệu chuẩn: ${data4.sourceDocName || 'CT GDPT 2018'} | Kiến thức: "${data4.data?.currentKnowledge || 'A a'}"`,
                  latencyMs: lat4,
                }
              : c
          )
        );
      } else {
        setDiagnosticChecks((prev) =>
          prev.map((c) => (c.id === 4 ? { ...c, status: 'failed', message: 'Lỗi tra cứu chuẩn CT GDPT 2018', details: data4.error } : c))
        );
      }
    } catch (err: any) {
      setDiagnosticChecks((prev) =>
        prev.map((c) => (c.id === 4 ? { ...c, status: 'failed', message: 'Không thể gọi API verify-sgk', details: err.message } : c))
      );
    }

    // Check 5: Generate Plan Test
    const t5Start = Date.now();
    try {
      const data5 = await safeApiFetch<any>('/api/ai/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: 1,
          subject: 'Tiếng Việt',
          topic: 'Bài 1: A a',
          textbook: 'Kết nối tri thức với cuộc sống',
          duration: '1 tiết (35 phút)',
          totalPeriods: 1,
          currentPeriodIndex: 1,
          week: 1,
          periodNumber: 1,
          scopeMode: 'single_period',
          detailLevel: 'basic',
          sgkFacts: { lessonTitle: 'Bài 1: A a', grade: 1, subject: 'Tiếng Việt', textbook: 'Kết nối tri thức với cuộc sống', learnedKnowledge: '', currentKnowledge: 'A a', futureKnowledge: '' },
        }),
        retries: 1,
        timeoutMs: 40000,
      });
      const lat5 = Date.now() - t5Start;
      if (data5.plan) {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 5
              ? {
                  ...c,
                  status: 'success',
                  message: `Tạo kế hoạch bài dạy thử nghiệm thành công (Xử lý: ${(lat5 / 1000).toFixed(1)}s)`,
                  details: `Tên bài: "${data5.plan.title || 'Bài 1: A a'}" | Engine: ${data5.modelUsed || 'gemini-3.1-flash-lite'}`,
                  latencyMs: lat5,
                }
              : c
          )
        );
      } else {
        setDiagnosticChecks((prev) =>
          prev.map((c) =>
            c.id === 5
              ? { ...c, status: 'failed', message: data5.error || 'Lỗi tạo giáo án thử nghiệm', details: JSON.stringify(data5) }
              : c
          )
        );
      }
    } catch (err: any) {
      setDiagnosticChecks((prev) =>
        prev.map((c) => (c.id === 5 ? { ...c, status: 'failed', message: 'Không thể kết nối API generate-plan', details: err.message } : c))
      );
    }

    // Check 6: Unicode NFC Normalization Test
    const sampleText = 'Cách tiếˆn hành làm băng giấ´y và tô tiế´p mấ´y phần';
    const norm = normalizeVietnameseText(sampleText);
    const isCleanNfc = !norm.includes('ˆ') && !norm.includes('´');

    setDiagnosticChecks((prev) =>
      prev.map((c) =>
        c.id === 6
          ? {
              ...c,
              status: isCleanNfc ? 'success' : 'failed',
              message: isCleanNfc ? 'Chuẩn hóa Unicode NFC 100% hoạt động tốt' : 'Phát hiện lỗi Unicode tiếng Việt',
              details: `Gốc: "${sampleText}" -> NFC: "${norm}"`,
            }
          : c
      )
    );

    setIsRunningDiagnostics(false);
  };

  const subjects: Subject[] = [
    'Toán',
    'Tiếng Việt',
    'Tự nhiên và Xã hội',
    'Khoa học',
    'Lịch sử và Địa lí',
    'Tin học',
    'Công nghệ',
    'Tin học và Công nghệ',
    'Đạo đức',
    'Hoạt động trải nghiệm',
    'Giáo dục thể chất',
    'Mĩ thuật',
    'Âm nhạc',
  ];

  // Danh mục bộ sách giáo khoa chuẩn theo Chương trình GDPT 2018 (Phục vụ giáo viên toàn quốc)
  const textbooks: { name: TextbookSeries; note: string }[] = [
    {
      name: 'Kết nối tri thức với cuộc sống',
      note: 'Bộ sách Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)',
    },
    {
      name: 'Chân trời sáng tạo',
      note: 'Bộ sách Chân trời sáng tạo (NXB Giáo dục Việt Nam)',
    },
    {
      name: 'Cánh Diều',
      note: 'Bộ sách Cánh Diều (NXB ĐH Sư phạm)',
    },
    {
      name: 'Cùng học để phát triển năng lực',
      note: 'Bộ sách Cùng học để phát triển năng lực (NXB Giáo dục Việt Nam)',
    },
    {
      name: 'Vì sự bình đẳng và dân chủ trong giáo dục',
      note: 'Bộ sách Vì sự bình đẳng và dân chủ trong GD (NXB Giáo dục Việt Nam)',
    },
  ];

  // Prefill hook from external tab
  useEffect(() => {
    if (prefillFromAppendix2) {
      setGrade(prefillFromAppendix2.grade);
      setSubject(prefillFromAppendix2.subject);
      setTopic(prefillFromAppendix2.topic);
      if (prefillFromAppendix2.week) setWeek(prefillFromAppendix2.week);
      if (prefillFromAppendix2.periodNumber) setPeriodNumber(prefillFromAppendix2.periodNumber);
      if (prefillFromAppendix2.textbook && textbooks.some((t) => t.name === prefillFromAppendix2.textbook)) {
        setTextbook(prefillFromAppendix2.textbook as any);
      }
      setDuration(prefillFromAppendix2.duration);
      setCustomNotes(prefillFromAppendix2.notes);
    }
  }, [prefillFromAppendix2]);

  // Hidden toggle for legacy detailed/SGK audit UI panels (kept false per clean workflow)
  const showDetailedConfigAndSgkPanels = false;

  // Background Content Verification State (auto-confirmed seamlessly in background)
  const [sgkVerification, setSgkVerification] = useState<SgkVerificationState>({
    isConfirmed: true,
    data: {
      lessonTitle: '',
      grade: 1,
      subject: 'Tiếng Việt',
      textbook: 'Kết nối tri thức với cuộc sống',
      week: 1,
      learnedKnowledge: '',
      currentKnowledge: '',
      futureKnowledge: '',
      forbiddenKeywords: [],
    },
  });

  // Multi-Grade Benchmark Repository State (Lớp 1 - 5)
  const [activeBenchmarkGrade, setActiveBenchmarkGrade] = useState<GradeLevel>(1);
  const [benchmarkSubjectFilter, setBenchmarkSubjectFilter] = useState<string>('all');
  const [benchmarkStatusFilter, setBenchmarkStatusFilter] = useState<string>('all');
  const [benchmarksList, setBenchmarksList] = useState<any[]>([]);
  const [isBenchmarkLoading, setIsBenchmarkLoading] = useState<boolean>(false);

  // Abort controller ref for fetching curriculum context
  const abortControllerRef = useRef<AbortController | null>(null);

  // Auto-fetch curriculum context whenever lesson selection changes
  const fetchSgkVerificationData = async (forceReload: boolean = false) => {
    if (!forceReload && !topic.trim()) {
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setSgkVerification((prev) => ({ ...prev, isConfirmed: true }));

    try {
      const res = await fetch('/api/curriculum/verify-sgk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          subject,
          textbook,
          week,
          topic,
          periodNumber,
          currentPeriodIndex,
          totalPeriods,
          volume: textbookVolume,
          forceReload,
        }),
        signal: controller.signal,
      });
      const result = await res.json();
      if (res.ok && result.success) {
        setSgkVerification({
          isConfirmed: true,
          confirmedBy: 'auto_verified',
          sourceDocName: result.sourceDocName,
          sourceLocation: result.sourceLocation,
          warningMessage: result.warningMessage,
          data: result.data,
        });

        // Giữ nguyên lựa chọn Tập 1 / Tập 2 do giáo viên chủ động chọn trên giao diện

        if (forceReload) {
          const taskCount = result.data?.sgkTasks?.length || 0;
          setSpellCheckToast(`✓ Đã cập nhật thông tin bài học (${result.sourceLocation || 'CT GDPT 2018'}) - ${taskCount} nhiệm vụ!`);
          setTimeout(() => setSpellCheckToast(null), 4000);
        }
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.warn('Lỗi tra cứu thông tin bài học:', err);
      }
    }
  };

  useEffect(() => {
    fetchSgkVerificationData(false);
  }, [grade, subject, textbook, week, topic, periodNumber, currentPeriodIndex, textbookVolume]);

  // Auto-fetch Benchmarks for active Grade tab
  const fetchBenchmarksForGrade = async (targetGrade: GradeLevel) => {
    setIsBenchmarkLoading(true);
    try {
      const url = `/api/curriculum/benchmarks?grade=${targetGrade}&subject=${benchmarkSubjectFilter}&status=${benchmarkStatusFilter}`;
      const res = await fetch(url);
      const result = await res.json();
      if (res.ok && result.success) {
        setBenchmarksList(result.benchmarks || []);
      }
    } catch (err) {
      console.warn('Lỗi tải danh sách bài mẫu đối chứng:', err);
    } finally {
      setIsBenchmarkLoading(false);
    }
  };

  useEffect(() => {
    fetchBenchmarksForGrade(activeBenchmarkGrade);
  }, [activeBenchmarkGrade, benchmarkSubjectFilter, benchmarkStatusFilter]);

  // Load verified Appendix 2 records
  const fetchApprovedRecords = async () => {
    try {
      const res = await fetch('/api/curriculum/records?onlyApproved=true');
      const data = await res.json();
      if (data && data.records) {
        setApprovedRecords(data.records);
      }
    } catch (e) {
      console.warn('Không thể nạp danh sách Phụ lục 2 đã duyệt:', e);
    }
  };

  useEffect(() => {
    fetchApprovedRecords();
  }, []);

  // Automatic Lookup by Grade, Subject, Week
  useEffect(() => {
    let isCancelled = false;
    const lookupMatchingRecords = async () => {
      setIsSearchingRecords(true);
      try {
        const res = await fetch(
          `/api/curriculum/records?grade=${grade}&subject=${encodeURIComponent(subject)}&onlyApproved=true`
        );
        const data = await res.json();
        if (!isCancelled && data && data.records) {
          const matched = data.records.filter((r: any) => Number(r.week) === Number(week));
          setMatchedWeekRecords(matched);
        }
      } catch (err) {
        console.warn('Lỗi tra cứu Phụ lục 2 theo tuần:', err);
      } finally {
        if (!isCancelled) setIsSearchingRecords(false);
      }
    };

    lookupMatchingRecords();
    return () => {
      isCancelled = true;
    };
  }, [grade, subject, week]);

  // Handler for selecting an approved record
  const handleSelectRecord = (rec: any) => {
    setGrade(rec.grade);
    setSubject(rec.subject);
    setTopic(rec.lessonTitle);
    if (rec.week) setWeek(Number(rec.week));
    if (rec.periodNumber) setPeriodNumber(Number(rec.periodNumber));

    // Tan Phong textbook enforcement
    if (rec.textbook === 'Chân trời sáng tạo' || rec.textbook === 'Cánh Diều') {
      setTextbook('Kết nối tri thức với cuộc sống');
    } else if (rec.textbook && textbooks.some((t) => t.name === rec.textbook)) {
      setTextbook(rec.textbook as any);
    }

    setDuration(`${rec.periodsCount || 1} tiết (Tiết ${rec.periodNumber})`);

    // Integration extraction
    if (rec.verbatimIntegrationContent) {
      setCustomIntegrationText(rec.verbatimIntegrationContent);
      setIntegrationMode('auto_plan');
    }

    setSelectedSourceMeta({
      documentName: rec.documentName,
      sourceLocation: rec.sourceLocation,
      approvedBy: rec.approvedBy || 'Tổ trưởng chuyên môn',
      approvedAt: rec.approvedAt,
      isRealFile: !rec.isDemo,
    });

    setIsAppendixModalOpen(false);
  };

  // Benchmark Test Lesson Loader: Tiếng Việt 1 – Bài 11: "i, k" (2 tiết) chuẩn Mẫu Tiếng Việt Tuần 4
  const handleLoadStandardTiengVietBenchmark = () => {
    setGrade(1);
    setSubject('Tiếng Việt');
    setTopic('Bài 11: i, k');
    setTextbook('Kết nối tri thức với cuộc sống');
    setDuration('2 tiết (70 phút - 35 phút/tiết)');
    setTotalPeriods(2);
    setScopeMode('all_periods');
    setSelectedPeriodIndices([1, 2]);
    setWeek(4);
    setPeriodNumber(31);
    setPeriodPPCT(31);
    setSubjectTemplate('Tiếng Việt - Đọc, Viết, Nói & Nghe (2 tiết)');

    const benchmarkPlan: LessonPlan = {
      id: `tieng-viet-benchmark-${Date.now()}`,
      title: 'Bài 11: i, k',
      subject: 'Tiếng Việt',
      grade: 1,
      textbook: 'Kết nối tri thức với cuộc sống',
      duration: '2 tiết (70 phút)',
      schoolYear: schoolYear || '2026-2027',
      week: 4,
      periodNumber: 31,
      periodPPCT: 31,
      totalPeriods: 2,
      currentPeriodIndex: 1,
      scopeMode: 'all_periods',
      selectedPeriodIndices: [1, 2],
      detailLevel: 'deep',
      planStatus: 'approved',
      isLocked: false,
      integrationInfo: {
        mode: 'auto_plan',
        sourceLabel: 'MẪU KẾ HOẠCH DẠY HỌC TIẾNG VIỆT CHUẨN (TIẾNG VIỆT TUẦN 4.docx)',
        types: ['Năng lực số (Thông tư 02/2025/TT-BGDĐT)', 'Giáo dục bảo vệ môi trường'],
        content: 'Tích hợp NLS 1.2 & 2.1: Quan sát hình ảnh và video khẩu hình chuẩn âm i, k trên màn hình máy chiếu; Tích hợp BVMT: Nhận biết loài sinh vật tự nhiên (con kì đà) và ý thức bảo vệ động vật.',
        isApprovedByTeacher: true,
      },
      objectives: {
        specializedCompetence: [
          'Nhận biết và đọc đúng các âm chữ "i", "k"; đọc đúng các tiếng, từ ngữ có âm chữ "i", "k" (bi, ví, kì đà, kẹp giấy).',
          'Viết đúng chữ ghi âm "i", "k", tiếng "bi", "kì" cỡ vừa trên bảng con và vở Tập viết 1 theo đúng quy trình nét.',
          'Đọc đúng câu ứng dụng: "Bé có bi ve, chị có ví nhỏ."; bước đầu hiểu nội dung và phát triển năng lực ngôn ngữ qua hoạt động nói theo tranh.',
        ],
        generalCompetence: [
          'Năng lực tự chủ và tự học: Tự giác chuẩn bị bảng con, phấn, lắng nghe hướng dẫn phát âm và quan sát mẫu chữ.',
          'Năng lực giao tiếp và hợp tác: Biết trao đổi, đọc nối tiếp tiếng/từ trong nhóm đôi và tự tin chia sẻ trước lớp.',
          'Năng lực giải quyết vấn đề và sáng tạo: Chủ động ghép được các tiếng mới có âm "i", "k" từ bộ chữ thực hành.',
        ],
        qualities: [
          'Chăm chỉ: Kiên trì rèn tư thế ngồi viết, cách cầm bút và luyện đọc đúng âm, dấu thanh.',
          'Trách nhiệm: Có ý thức giữ gìn vở Tập viết sạch đẹp, để đồ dùng học tập ngăn nắp.',
        ],
      },
      teachingEquipment: {
        teacher: [
          'Kế hoạch bài dạy theo Công văn 2345/BGDĐT-GDTH.',
          'Mẫu chữ phóng to: chữ i, chữ k (chữ thường và chữ hoa); thẻ chữ, bảng cài.',
          'Tranh ảnh phóng to: quả bí, cái ví, con kì đà, kẹp giấy; video mô phỏng khẩu hình phát âm.',
        ],
        students: [
          'Sách giáo khoa Tiếng Việt 1 (Kết nối tri thức với cuộc sống).',
          'Bộ đồ dùng thực hành Tiếng Việt 1 (thẻ chữ ghép âm).',
          'Bảng con, phấn trắng, khăn lau bảng, vở Tập viết 1, bút chì.',
        ],
      },
      activities: {
        warmup: {
          name: 'Hoạt động 1: Khởi động (Khoảng 5 phút)',
          time: 'Khoảng 5 phút',
          goal: 'Tạo tâm thế vui vẻ, kết nối học sinh vào bài học âm chữ mới i, k.',
          procedure:
            '- Giáo viên tổ chức cho cả lớp hát và múa phụ họa bài "Chữ cái vui nhộn".\n' +
            '- Giáo viên đưa ra câu đố: "Cái gì nho nhỏ, đựng tiền giấy non, bé ngoan giữ trọn, mang theo bên người?"\n' +
            '+ Học sinh hào hứng lắng nghe, xung phong trả lời: "Thưa cô, đó là cái ví ạ!".\n' +
            '- Giáo viên gắn thẻ từ "cái ví" lên bảng và giới thiệu: Trong từ "ví", hôm nay chúng ta cùng học âm "i".',
          expectedOutput: 'Học sinh hào hứng, tiếp thu câu đố và định hướng sẵn sàng khám phá âm chữ mới.',
          teacherActions: '- Bắt nhịp bài hát, nêu câu đố gợi mở và ghi nhận câu trả lời của học sinh.',
          studentActions: '+ Hát đồng thanh, suy nghĩ và xung phong giải đố.',
          questionsAndAnswers: '- GV hỏi: Trong tiếng "ví", con nghe thấy âm nào vang lên rõ nhất?\n+ HS: Thưa cô, âm "i" ạ.',
          assessmentAndConsolidation: 'Giáo viên khen ngợi tinh thần nhanh trí của học sinh và chuyển tiếp vào khám phá âm mới.',
        },
        exploration: {
          name: 'Hoạt động 2: Khám phá - Nhận biết và phát âm âm chữ "i", "k" (Khoảng 15 phút)',
          time: 'Khoảng 15 phút',
          goal: 'Học sinh nhận biết mặt chữ i, k; phát âm đúng; ghép âm tạo tiếng khóa "bi", "kì".',
          procedure:
            '- Giáo viên chiếu hình ảnh quả bí xanh và bạn nhỏ cầm chiếc ví.\n' +
            '- Giáo viên hướng dẫn khẩu hình phát âm âm "i": "Môi hơi dẹt sang hai bên, miệng hé mở, luồng hơi thoát ra tự nhiên: i... i...".\n' +
            '+ Học sinh quan sát miệng cô giáo, phát âm nối tiếp: cá nhân, tổ, cả lớp.\n' +
            '- Giáo viên hướng dẫn ghép tiếng "bi": âm "b" đứng trước, âm "i" đứng sau (bờ - i - bi).\n' +
            '+ Học sinh sử dụng bộ chữ thực hành lấy thẻ chữ "b" và chữ "i" ghép trên bảng cài cá nhân.\n' +
            '- Tiếp tục, giáo viên chiếu hình ảnh con kì đà, giới thiệu chữ "k".\n' +
            '- Giáo viên phân tích: "k" phát âm hơi bật nhẹ từ cuống họng: cờ... ca... k... ghép với âm i và dấu huyền tạo thành tiếng "kì" (ca - i - ki - huyền - kì).\n' +
            '+ Học sinh ghép tiếng "kì" trên bảng gài, đọc phân tích tiếng.',
          expectedOutput: 'Học sinh phát âm chuẩn xác hai âm i, k; thao tác thuần thục bộ chữ ghép tiếng bi, kì.',
          teacherActions: '- Làm mẫu khẩu hình, quan sát sửa sai phát âm cho từng học sinh, hướng dẫn thao tác bảng gài.',
          studentActions: '+ Quan sát, nhắc lại khẩu hình, thực hành ghép chữ trên đồ dùng cá nhân.',
          questionsAndAnswers:
            '- GV hỏi: Miệng của các con khi phát âm âm "i" như thế nào?\n' +
            '+ HS: Miệng hơi cười dẹt sang hai bên ạ.\n' +
            '- GV hỏi: Tiếng "kì" gồm những âm và dấu thanh nào cấu tạo nên?\n' +
            '+ HS: Gồm âm "k" đứng trước, âm "i" đứng sau, dấu huyền đặt trên đầu âm "i" ạ.',
          differentiatedQuestions: {
            supportLevel: [
              {
                question: 'Con hãy chỉ vào chữ "i" trên bảng cài của mình và phát âm lại cho cô nghe nào?',
                expectedAnswer: 'Học sinh chỉ tay vào chữ và phát âm rõ ràng: "i".',
              },
            ],
            standardLevel: [
              {
                question: 'So sánh vị trí của âm "k" và âm "i" trong tiếng "kì"?',
                expectedAnswer: 'Âm "k" đứng trước, âm "i" đứng sau, dấu huyền ở trên âm "i".',
              },
            ],
            advancedLevel: [
              {
                question: 'Ngoài tiếng "bi" và tiếng "kì", con hãy tìm thêm một tiếng mới có âm "i" hoặc âm "k"?',
                expectedAnswer: 'Dạ có tiếng "chì", "kẹo", "kẻ", "kính" ạ.',
              },
            ],
          },
          differentiatedSupport: 'Giáo viên đến tận bàn hướng dẫn học sinh còn lúng túng cách đặt lưỡi và mở khẩu hình môi dẹt; khuyến khích học sinh khá tìm thêm từ ngữ phong phú.',
          assessmentAndConsolidation: 'Giáo viên tuyên dương các tổ phát âm đều và ghép chữ nhanh.',
        },
        practice: {
          name: 'Hoạt động 3: Luyện tập - Đọc tiếng, từ ngữ ứng dụng (Khoảng 12 phút)',
          time: 'Khoảng 12 phút',
          goal: 'Đọc trơn và hiểu nghĩa các từ ngữ ứng dụng chứa âm i, k.',
          procedure:
            '- Giáo viên gắn các thẻ từ ứng dụng lên bảng: bi, ví, mì, kì đà, kẹp giấy.\n' +
            '- Giáo viên chỉ từng từ, mời học sinh đọc trơn hoặc đánh vần nếu cần.\n' +
            '+ Học sinh luyện đọc cá nhân nối tiếp, sau đó đọc theo cặp đôi kiểm tra cho nhau.\n' +
            '- Giáo viên giải nghĩa từ "kì đà": Đây là một loài bò sát hiền lành, da có hoa vân đẹp, cần được bảo vệ trong môi trường thiên nhiên.',
          expectedOutput: '100% học sinh đọc đúng các tiếng, từ ngữ ứng dụng trên bảng.',
          teacherActions: '- Điều hành các nhóm đọc nối tiếp, lắng nghe và chỉnh âm tròn vành rõ chữ.',
          studentActions: '+ Đọc cá nhân, chỉ tay theo từng chữ, lắng nghe bạn đọc để nhận xét.',
          questionsAndAnswers:
            '- GV hỏi: Con thích chơi trò chơi gì có hòn bi?\n' +
            '+ HS: Con thích chơi bắn bi cùng các bạn ở sân nhà ạ.',
          assessmentAndConsolidation: 'Giáo viên khen ngợi các bạn đọc to, rõ ràng và biết giữ trật tự khi bạn khác đọc.',
        },
        application: {
          name: 'Hoạt động 4: Vận dụng & Củng cố Tiết 1 (Khoảng 3 phút)',
          time: 'Khoảng 3 phút',
          goal: 'Khắc sâu hai âm chữ i, k vừa học, chuẩn bị tâm thế chuyển tiếp Tiết 2.',
          procedure:
            '- Giáo viên giơ nhanh thẻ chữ "i" và "k" bất kỳ, yêu cầu cả lớp đồng thanh phát âm.\n' +
            '+ Cả lớp phát âm dứt khoát theo hiệu lệnh thẻ chữ của cô.\n' +
            '- Giáo viên dặn dò các con cất bảng cài, nghỉ giải lao tại chỗ 5 phút trước khi bước vào Tiết 2 luyện viết.',
          expectedOutput: 'Học sinh ghi nhớ chắc chắn hình dạng chữ i, k và hào hứng chờ đón giờ luyện viết.',
          teacherActions: '- Giơ thẻ chữ, kiểm tra phản xạ nhanh của học sinh, nhắc nhở trật tự giải lao.',
          studentActions: '+ Phát âm nhanh theo thẻ chữ, sắp xếp đồ dùng gọn gàng.',
          questionsAndAnswers: '- GV hỏi: Tiết 1 vừa rồi chúng mình vừa làm quen với hai âm chữ nào?\n+ HS: Dạ âm i và âm k ạ!',
          assessmentAndConsolidation: 'Giáo viên đánh giá tiết 1 đạt kết quả tốt, học sinh tích cực phát biểu.',
        },
      },
      periods: [
        {
          periodIndex: 1,
          periodPPCT: '31',
          periodTitle: 'Tiết 1: Nhận biết, Đọc âm i, k - tiếng, từ khóa',
          duration: '35 phút',
          focusContent: 'Khám phá và nhận biết chữ i, k; luyện đọc âm, tiếng khóa (bi, kì), từ ngữ ứng dụng',
          activities: {
            warmup: {
              name: 'Hoạt động 1: Khởi động (Khoảng 5 phút)',
              time: 'Khoảng 5 phút',
              goal: 'Tạo tâm thế vui vẻ, kết nối học sinh vào bài học âm chữ mới i, k.',
              procedure:
                '- Giáo viên tổ chức cho cả lớp hát và múa phụ họa bài "Chữ cái vui nhộn".\n' +
                '- Giáo viên đưa ra câu đố: "Cái gì nho nhỏ, đựng tiền giấy non, bé ngoan giữ trọn, mang theo bên người?"\n' +
                '+ Học sinh hào hứng lắng nghe, xung phong trả lời: "Thưa cô, đó là cái ví ạ!".\n' +
                '- Giáo viên gắn thẻ từ "cái ví" lên bảng và giới thiệu: Trong từ "ví", hôm nay chúng ta cùng học âm "i".',
              expectedOutput: 'Học sinh hào hứng, tiếp thu câu đố và định hướng sẵn sàng khám phá âm chữ mới.',
              teacherActions: '- Bắt nhịp bài hát, nêu câu đố gợi mở và ghi nhận câu trả lời của học sinh.',
              studentActions: '+ Hát đồng thanh, suy nghĩ và xung phong giải đố.',
              questionsAndAnswers: '- GV hỏi: Trong tiếng "ví", con nghe thấy âm nào vang lên rõ nhất?\n+ HS: Thưa cô, âm "i" ạ.',
              assessmentAndConsolidation: 'Giáo viên khen ngợi tinh thần nhanh trí của học sinh và chuyển tiếp vào khám phá âm mới.',
            },
            exploration: {
              name: 'Hoạt động 2: Khám phá - Nhận biết và phát âm âm chữ "i", "k" (Khoảng 15 phút)',
              time: 'Khoảng 15 phút',
              goal: 'Học sinh nhận biết mặt chữ i, k; phát âm đúng; ghép âm tạo tiếng khóa "bi", "kì".',
              procedure:
                '- Giáo viên chiếu hình ảnh quả bí xanh và bạn nhỏ cầm chiếc ví.\n' +
                '- Giáo viên hướng dẫn khẩu hình phát âm âm "i": "Môi hơi dẹt sang hai bên, miệng hé mở, luồng hơi thoát ra tự nhiên: i... i...".\n' +
                '+ Học sinh quan sát miệng cô giáo, phát âm nối tiếp: cá nhân, tổ, cả lớp.\n' +
                '- Giáo viên hướng dẫn ghép tiếng "bi": âm "b" đứng trước, âm "i" đứng sau (bờ - i - bi).\n' +
                '+ Học sinh sử dụng bộ chữ thực hành lấy thẻ chữ "b" và chữ "i" ghép trên bảng cài cá nhân.\n' +
                '- Tiếp tục, giáo viên chiếu hình ảnh con kì đà, giới thiệu chữ "k".\n' +
                '- Giáo viên phân tích: "k" phát âm hơi bật nhẹ từ cuống họng: cờ... ca... k... ghép với âm i và dấu huyền tạo thành tiếng "kì" (ca - i - ki - huyền - kì).\n' +
                '+ Học sinh ghép tiếng "kì" trên bảng gài, đọc phân tích tiếng.',
              expectedOutput: 'Học sinh phát âm chuẩn xác hai âm i, k; thao tác thuần thục bộ chữ ghép tiếng bi, kì.',
              teacherActions: '- Làm mẫu khẩu hình, quan sát sửa sai phát âm cho từng học sinh, hướng dẫn thao tác bảng gài.',
              studentActions: '+ Quan sát, nhắc lại khẩu hình, thực hành ghép chữ trên đồ dùng cá nhân.',
              questionsAndAnswers:
                '- GV hỏi: Miệng của các con khi phát âm âm "i" như thế nào?\n' +
                '+ HS: Miệng hơi cười dẹt sang hai bên ạ.\n' +
                '- GV hỏi: Tiếng "kì" gồm những âm và dấu thanh nào cấu tạo nên?\n' +
                '+ HS: Gồm âm "k" đứng trước, âm "i" đứng sau, dấu huyền đặt trên đầu âm "i" ạ.',
              differentiatedQuestions: {
                supportLevel: [
                  {
                    question: 'Con hãy chỉ vào chữ "i" trên bảng cài của mình và phát âm lại cho cô nghe nào?',
                    expectedAnswer: 'Học sinh chỉ tay vào chữ và phát âm rõ ràng: "i".',
                  },
                ],
                standardLevel: [
                  {
                    question: 'So sánh vị trí của âm "k" và âm "i" trong tiếng "kì"?',
                    expectedAnswer: 'Âm "k" đứng trước, âm "i" đứng sau, dấu huyền ở trên âm "i".',
                  },
                ],
                advancedLevel: [
                  {
                    question: 'Ngoài tiếng "bi" và tiếng "kì", con hãy tìm thêm một tiếng mới có âm "i" hoặc âm "k"?',
                    expectedAnswer: 'Dạ có tiếng "chì", "kẹo", "kẻ", "kính" ạ.',
                  },
                ],
              },
              differentiatedSupport: 'Giáo viên đến tận bàn hướng dẫn học sinh còn lúng túng cách đặt lưỡi và mở khẩu hình môi dẹt; khuyến khích học sinh khá tìm thêm từ ngữ phong phú.',
              assessmentAndConsolidation: 'Giáo viên tuyên dương các tổ phát âm đều và ghép chữ nhanh.',
            },
            practice: {
              name: 'Hoạt động 3: Luyện tập - Đọc tiếng, từ ngữ ứng dụng (Khoảng 12 phút)',
              time: 'Khoảng 12 phút',
              goal: 'Đọc trơn và hiểu nghĩa các từ ngữ ứng dụng chứa âm i, k.',
              procedure:
                '- Giáo viên gắn các thẻ từ ứng dụng lên bảng: bi, ví, mì, kì đà, kẹp giấy.\n' +
                '- Giáo viên chỉ từng từ, mời học sinh đọc trơn hoặc đánh vần nếu cần.\n' +
                '+ Học sinh luyện đọc cá nhân nối tiếp, sau đó đọc theo cặp đôi kiểm tra cho nhau.\n' +
                '- Giáo viên giải nghĩa từ "kì đà": Đây là một loài bò sát hiền lành, da có hoa vân đẹp, cần được bảo vệ trong môi trường thiên nhiên.',
              expectedOutput: '100% học sinh đọc đúng các tiếng, từ ngữ ứng dụng trên bảng.',
              teacherActions: '- Điều hành các nhóm đọc nối tiếp, lắng nghe và chỉnh âm tròn vành rõ chữ.',
              studentActions: '+ Đọc cá nhân, chỉ tay theo từng chữ, lắng nghe bạn đọc để nhận xét.',
              questionsAndAnswers:
                '- GV hỏi: Con thích chơi trò chơi gì có hòn bi?\n' +
                '+ HS: Con thích chơi bắn bi cùng các bạn ở sân nhà ạ.',
              assessmentAndConsolidation: 'Giáo viên khen ngợi các bạn đọc to, rõ ràng và biết giữ trật tự khi bạn khác đọc.',
            },
            application: {
              name: 'Hoạt động 4: Vận dụng & Củng cố Tiết 1 (Khoảng 3 phút)',
              time: 'Khoảng 3 phút',
              goal: 'Khắc sâu hai âm chữ i, k vừa học, chuẩn bị tâm thế chuyển tiếp Tiết 2.',
              procedure:
                '- Giáo viên giơ nhanh thẻ chữ "i" và "k" bất kỳ, yêu cầu cả lớp đồng thanh phát âm.\n' +
                '+ Cả lớp phát âm dứt khoát theo hiệu lệnh thẻ chữ của cô.\n' +
                '- Giáo viên dặn dò các con cất bảng cài, nghỉ giải lao tại chỗ 5 phút trước khi bước vào Tiết 2 luyện viết.',
              expectedOutput: 'Học sinh ghi nhớ chắc chắn hình dạng chữ i, k và hào hứng chờ đón giờ luyện viết.',
              teacherActions: '- Giơ thẻ chữ, kiểm tra phản xạ nhanh của học sinh, nhắc nhở trật tự giải lao.',
              studentActions: '+ Phát âm nhanh theo thẻ chữ, sắp xếp đồ dùng gọn gàng.',
              questionsAndAnswers: '- GV hỏi: Tiết 1 vừa rồi chúng mình vừa làm quen với hai âm chữ nào?\n+ HS: Dạ âm i và âm k ạ!',
              assessmentAndConsolidation: 'Giáo viên đánh giá tiết 1 đạt kết quả tốt, học sinh tích cực phát biểu.',
            },
          },
        },
        {
          periodIndex: 2,
          periodPPCT: '32',
          periodTitle: 'Tiết 2: Luyện viết bảng con/vở, Đọc câu ứng dụng, Nói và nghe',
          duration: '35 phút',
          focusContent: 'Quy trình viết chữ i, k; viết từ ứng dụng; đọc câu ứng dụng; phát triển lời nói theo chủ đề',
          activities: {
            warmup: {
              name: 'Hoạt động 1: Khởi động - Khởi động ngón tay (Khoảng 3 phút)',
              time: 'Khoảng 3 phút',
              goal: 'Làm dẻo các khớp ngón tay và cổ tay, chuẩn bị tư thế sẵn sàng viết bài.',
              procedure:
                '- Giáo viên hướng dẫn học sinh bài tập vận động ngón tay "Một ngón tay nhúc nhích, hai ngón tay nhúc nhích...".\n' +
                '+ Học sinh vui vẻ thực hiện xoay cổ tay, nắm mở các ngón tay theo nhịp cô hướng dẫn.\n' +
                '- Giáo viên nhắc nhở tư thế ngồi viết: Lưng thẳng, ngực không tì vào bàn, mắt cách bảng/vở 25-30cm.',
              expectedOutput: 'Học sinh ngồi đúng tư thế, cổ tay thả lỏng, sẵn sàng cầm phấn và bút chì.',
              teacherActions: '- Hướng dẫn động tác khởi động tay, quan sát chỉnh tư thế ngồi cho học sinh.',
              studentActions: '+ Thực hiện khởi động ngón tay và điều chỉnh tư thế ngồi học ngay ngắn.',
              questionsAndAnswers: '- GV hỏi: Khi viết bài, mắt các con cách vở bao nhiêu xăng-ti-mét?\n+ HS: Thưa cô, khoảng 25 đến 30 xăng-ti-mét ạ.',
              assessmentAndConsolidation: 'Giáo viên khen ngợi cả lớp có tư thế ngồi chuẩn đẹp.',
            },
            exploration: {
              name: 'Hoạt động 2: Khám phá & Luyện viết chữ mẫu (Khoảng 15 phút)',
              time: 'Khoảng 15 phút',
              goal: 'Học sinh viết đúng chữ i, k cỡ vừa trên bảng con và vở Tập viết 1.',
              procedure:
                '- Giáo viên treo chữ mẫu "i" phóng to trên bảng lớp:\n' +
                '  + Chữ "i" cao 2 li, rộng 1 li rưỡi, gồm 3 nét: nét hất, nét móc ngược và dấu chấm trên đầu.\n' +
                '  + Giáo viên vừa viết mẫu vừa phân tích điểm đặt bút trên đường kẻ 2, lia bút viết nét móc ngược, dừng bút ở đường kẻ 2, chấm nhẹ trên đầu.\n' +
                '+ Học sinh viết vào không trung theo ngón tay cô giáo, sau đó viết 2 lần vào bảng con chữ "i".\n' +
                '- Tiếp theo, giáo viên treo chữ mẫu "k":\n' +
                '  + Chữ "k" cao 5 li, rộng 2 li rưỡi, gồm 2 nét: nét khuyết trên và nét thắt giữa kết hợp nét móc ngược.\n' +
                '  + Giáo viên viết mẫu chậm nét khuyết trên kéo thẳng xuống đường kẻ 1, lia bút lên đường kẻ 2 tạo nét thắt giữa và nét móc ngược dừng ở đường kẻ 2.\n' +
                '+ Học sinh thực hành viết chữ "k" vào bảng con.\n' +
                '- Giáo viên cho học sinh mở Vở Tập viết 1, viết 1 dòng chữ "i", 1 dòng chữ "k", 1 dòng chữ "bi", 1 dòng chữ "kì".',
              expectedOutput: 'Học sinh viết đúng nét, đúng độ cao con chữ, nét nối liền mạch.',
              teacherActions: '- Viết mẫu chậm rãi, đi từng bàn uốn nắn cách cầm bút bằng 3 ngón tay cho học sinh.',
              studentActions: '+ Viết bảng con theo hiệu lệnh gõ thước, sau đó nắn nót viết vào vở Tập viết.',
              questionsAndAnswers:
                '- GV hỏi: Con chữ "k" có chiều cao mấy ô li?\n' +
                '+ HS: Thưa cô, con chữ "k" cao 5 ô li ạ.\n' +
                '- GV hỏi: Điểm kết thúc của chữ "i" và chữ "k" nằm ở đường kẻ mấy?\n' +
                '+ HS: Dạ nằm ở đường kẻ số 2 ạ.',
              differentiatedQuestions: {
                supportLevel: [
                  {
                    question: 'Con hãy đặt ngón tay vào điểm bắt đầu của nét khuyết trên chữ "k" cho cô xem nào?',
                    expectedAnswer: 'Học sinh đặt đúng bút tại đường kẻ 2.',
                  },
                ],
                standardLevel: [
                  {
                    question: 'Nêu độ rộng của nét thắt giữa ở chữ "k"?',
                    expectedAnswer: 'Nét thắt giữa rộng gần 1 ô li và thắt lại ở giữa đường kẻ 2 và đường kẻ 3.',
                  },
                ],
                advancedLevel: [
                  {
                    question: 'Hãy nêu cách nối nét từ chữ "b" sang chữ "i" trong tiếng "bi"?',
                    expectedAnswer: 'Nét xoắn của chữ "b" nối liền vào điểm bắt đầu nét móc của chữ "i", giữ khoảng cách nửa ô li.',
                  },
                ],
              },
              differentiatedSupport: 'Giáo viên cầm tay uốn nắn cho học sinh còn run tay khi viết nét khuyết trên; chấm điểm khen thưởng các bài viết thẳng hàng, sạch sẽ.',
              assessmentAndConsolidation: 'Giáo viên chọn 3 bảng con viết đẹp nhất giơ lên trước lớp để tuyên dương.',
            },
            practice: {
              name: 'Hoạt động 3: Luyện đọc câu ứng dụng (Khoảng 12 phút)',
              time: 'Khoảng 12 phút',
              goal: 'Đọc đúng, trôi chảy câu ứng dụng và hiểu được nghĩa đơn giản của câu.',
              procedure:
                '- Giáo viên chiếu bức tranh: Bạn nhỏ đang cầm những viên bi tròn xoe nhiều màu, chị gái cầm chiếc ví nhỏ.\n' +
                '- Giáo viên gắn câu ứng dụng lên bảng: "Bé có bi ve, chị có ví nhỏ."\n' +
                '- Giáo viên đọc mẫu với giọng nhẹ nhàng, vui tươi.\n' +
                '+ Học sinh đọc thầm câu văn, dùng bút chì gạch chân tiếng có âm "i" vừa học (bi, ví).\n' +
                '+ Từng học sinh đọc nối tiếp cụm từ: "Bé có bi ve" -> "chị có ví nhỏ" -> cả câu.\n' +
                '+ Cả lớp đồng thanh đọc trơn câu ứng dụng 2 lần.',
              expectedOutput: 'Học sinh đọc trơn cả câu, ngắt nghỉ đúng sau dấu phẩy và dấu chấm.',
              teacherActions: '- Hướng dẫn học sinh cách ngắt hơi sau dấu phẩy, nghỉ hơi sau dấu chấm câu.',
              studentActions: '+ Luyện đọc cá nhân, nhóm đôi và đọc đồng thanh.',
              questionsAndAnswers:
                '- GV hỏi: Trong câu vừa đọc, bé có cái gì và chị có cái gì?\n' +
                '+ HS: Thưa cô, bé có bi ve, còn chị có ví nhỏ ạ.\n' +
                '- GV hỏi: Con hãy tìm tiếng chứa âm "i" trong câu?\n' +
                '+ HS: Dạ có tiếng "bi" và tiếng "ví" ạ.',
              assessmentAndConsolidation: 'Giáo viên nhận xét tinh thần đọc bài lưu loát của học sinh.',
            },
            application: {
              name: 'Hoạt động 4: Nói và nghe & Vận dụng (Khoảng 5 phút)',
              time: 'Khoảng 5 phút',
              goal: 'Học sinh phát triển năng lực nói theo tranh chủ đề, biết liên hệ bảo quản đồ dùng học tập.',
              procedure:
                '- Giáo viên chiếu tranh chủ đề "Đồ dùng của em": gồm hộp bút, thước kẻ, kẹp giấy, cục tẩy.\n' +
                '- Giáo viên gợi ý: "Con hãy quan sát tranh và nói cho bạn bên cạnh nghe tên một đồ vật con yêu thích nhất".\n' +
                '+ Học sinh quay mặt vào nhau nói theo cặp đôi 1 phút, sau đó 2 đại diện đứng dậy chia sẻ trước lớp.\n' +
                '- Giáo viên giáo dục học sinh: Khi đi học, chúng mình cần giữ gìn đồ dùng học tập cẩn thận, cất thước kẻ, bút chì, kẹp giấy vào hộp sau mỗi giờ học để không bị thất lạc.',
              expectedOutput: 'Học sinh nói to, rõ câu, tự tin chia sẻ và có ý thức giữ gìn đồ dùng học tập.',
              teacherActions: '- Đặt câu hỏi gợi mở, lắng nghe học sinh nói, chốt ý nghĩa giáo dục nhẹ nhàng.',
              studentActions: '+ Trao đổi nhóm đôi, nói câu hoàn chỉnh có đầu có đuôi.',
              questionsAndAnswers:
                '- GV hỏi: Con làm gì để hộp bút của mình luôn sạch đẹp và không bị mất thước, mất bút?\n' +
                '+ HS: Học xong con cất ngay vào cặp, không vứt bừa bãi dưới sàn lớp ạ.',
              assessmentAndConsolidation: 'Giáo viên khen ngợi cả lớp đã hoàn thành xuất sắc 2 tiết học môn Tiếng Việt.',
            },
          },
        },
      ],
      realLifeConnection: {
        introTeacher: 'Các con thấy đấy, những đồ dùng nhỏ bé như cái kẹp giấy, chiếc ví nhỏ hay hộp đựng bút đều rất gắn bó với mỗi chúng ta khi đến trường.',
        connectionQuestion: 'Con thường bảo quản hộp bút và đồ dùng học tập của mình như thế nào để không bị gãy, bị rơi mất?',
        expectedAnswer: 'Dạ, con dùng xong là xếp gọn vào hộp bút, cất cẩn thận vào ngăn cặp sách ạ.',
        extendedQuestion: 'Nếu thấy bạn bên cạnh để quên thước kẻ hoặc bút chì trên bàn khi ra chơi, con sẽ làm gì?',
        teacherFeedback: 'Cô rất vui vì các con không chỉ chăm chỉ luyện viết chữ đẹp, đọc bài giỏi mà còn có thói quen ngăn nắp, biết cất giữ đồ đạc gọn gàng và quan tâm giúp đỡ bạn bè.',
        appliedMission: 'Hôm nay về nhà, các con hãy cùng bố mẹ tự tay sắp xếp lại góc học tập, phân loại bút chì, thước kẻ và chuẩn bị sách vở cho ngày mai thật tươm tất nhé!',
      },
      postLessonReflection: '',
    };

    setCurrentPlan(benchmarkPlan);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  // AI Generation Handler
  const handleGenerateAI = async () => {
    if (isLocked) {
      alert('Kế hoạch bài dạy đang ở chế độ KHÓA để bảo vệ nội dung đã phê duyệt. Vui lòng mở khóa nếu muốn AI tạo lại.');
      return;
    }

    if (!topic.trim() && chatbotUploadedFiles.length === 0) {
      setAiError('Vui lòng nhập Tên bài học hoặc tải tệp/ảnh trang sách lên Chatbot trước khi tạo Kế hoạch bài dạy.');
      return;
    }

    setIsLoading(true);
    setAiError(null);
    setIsGenerationProgressOpen(true);
    setGenerationStepError(null);
    setGenerationCurrentStep(1);

    const stepDelay = (step: number, ms: number) =>
      new Promise((resolve) => {
        setTimeout(() => {
          setGenerationCurrentStep(step);
          resolve(true);
        }, ms);
      });

    try {
      await stepDelay(2, 200); // Step 2: Đọc tư liệu & thiết lập
      await stepDelay(3, 200); // Step 3: Đối chiếu CV 2345
      await stepDelay(4, 200); // Step 4: Kiểm tra cấu trúc yêu cầu
      setGenerationCurrentStep(5); // Step 5: Sending request to Gemini AI / Grounded Engine

      // Nếu giáo viên đã tải tệp/ảnh trang sách/PDF/Word/Video lên Chatbot, dùng trực tiếp các tệp đó để biên soạn giáo án
      if (chatbotUploadedFiles.length > 0) {
        const formData = new FormData();
        const combinedUserPrompt = [
          `Hãy dựa 100% vào các tệp/ảnh trang sách/tài liệu đính kèm để soạn trọn bộ Kế hoạch bài dạy chuẩn Công văn 2345 cho môn ${subject} Lớp ${grade}${topic.trim() ? `, bài "${topic.trim()}"` : ''}.`,
          chatbotInstructions.length > 0
            ? `Yêu cầu bổ sung của giáo viên từ Chatbot:\n- ${chatbotInstructions.join('\n- ')}`
            : '',
          customIntegrationText.trim() ? `Nội dung tích hợp: ${customIntegrationText.trim()}` : '',
          customNotes.trim() ? `Ghi chú sư phạm: ${customNotes.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n\n');

        formData.append('message', combinedUserPrompt);
        formData.append('forceCreateFullPlan', 'true');
        formData.append('customPromptRules', chatbotCustomRules);
        formData.append(
          'lessonContext',
          JSON.stringify({
            grade,
            subject,
            textbook,
            volume: textbookVolume,
            week,
            periodNumber,
            currentPeriodIndex,
            totalPeriods,
            selectedPeriodIndices,
            duration,
            topic: topic.trim(),
            hasExistingPlan: false,
            currentIntegration: customIntegrationText,
          })
        );
        formData.append('attachmentRoles', JSON.stringify(chatbotUploadedFiles.map((f) => f.category)));
        chatbotUploadedFiles.forEach((att) => {
          if (att.file) {
            formData.append('files', att.file, att.name);
          }
        });

        const uploadRes = await fetch('/api/ai/assistant-chat', {
          method: 'POST',
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok || !uploadData.ok) {
          throw new Error(uploadData.error || `Không thể biên soạn từ tệp đính kèm (${uploadRes.status}).`);
        }

        const fp = uploadData.fullPlan;
        if (!fp) {
          throw new Error(uploadData.reply || 'AI chưa trích xuất được đầy đủ kế hoạch bài dạy từ tệp đính kèm. Vui lòng thử lại.');
        }

        const resolvedTitle = normalizeVietnameseText(fp.title || topic.trim() || `Kế hoạch bài dạy ${subject} Lớp ${grade}`);
        if (!topic.trim() && resolvedTitle) {
          setTopic(resolvedTitle);
        }

        setGenerationCurrentStep(6);
        await stepDelay(7, 200);

        const resolvedUploadWeek = Number(fp.week) > 0 ? Number(fp.week) : week;
        if (resolvedUploadWeek !== week) {
          setWeek(resolvedUploadWeek);
        }
        const uploadTotalPeriods =
          Array.isArray(fp.periods) && fp.periods.length > 0 ? fp.periods.length : 1;
        const combinedFromUpload = {
          id: `ai-file-plan-${Date.now()}`,
          title: resolvedTitle,
          subject: fp.subject || subject,
          grade: Number(fp.grade) || grade,
          hdtnType: (fp as any).hdtnType || (subject === 'Hoạt động trải nghiệm' ? hdtnSelectedType : undefined),
          activityType: (fp as any).activityType || (subject === 'Hoạt động trải nghiệm' ? hdtnSelectedType : undefined),
          textbook,
          duration: fp.duration || duration,
          schoolYear,
          schoolName,
          week: resolvedUploadWeek,
          periodNumber,
          totalPeriods: uploadTotalPeriods,
          currentPeriodIndex: 1,
          periodPPCT: periodPPCT || periodNumber,
          scopeMode: uploadTotalPeriods > 1 ? ('all_periods' as const) : scopeMode,
          selectedPeriodIndices:
            uploadTotalPeriods > 1
              ? Array.from({ length: uploadTotalPeriods }, (_, i) => i + 1)
              : selectedPeriodIndices,
          detailLevel,
          planStatus: 'approved' as const,
          isLocked: false,
          objectives: {
            specializedCompetence: fp.specializedCompetence || [],
            generalCompetence: fp.generalCompetence || [],
            qualities: fp.qualities || [],
          },
          teachingEquipment: {
            teacher: fp.equipmentTeacher || [],
            students: fp.equipmentStudents || [],
          },
          activities: {
            warmup: fp.warmup,
            exploration: fp.exploration || undefined,
            practice: fp.practice,
            application: fp.application,
          },
          periods: Array.isArray(fp.periods) && fp.periods.length > 0 ? fp.periods : undefined,
          digitalIntegrationNotes: fp.digitalIntegrationNotes || uploadData.integrationSummaryTag || customIntegrationText || '',
          attachedBookImages: currentPlan.attachedBookImages || [],
          postLessonReflection: '........................................................................................................................',
        };

        const normalizedUploadPlan = deepNormalizeLessonPlan(normalizeLessonPlanData(combinedFromUpload));
        setCurrentPlan(normalizedUploadPlan);
        setPlanOrigin('ai');
        setAiModelUsed(uploadData.modelUsed || 'gemini-4-hydrogen');
        setGenerationCurrentStep(8);
        setTimeout(() => {
          setIsGenerationProgressOpen(false);
          setSavedSuccess(true);
          setTimeout(() => setSavedSuccess(false), 3000);
        }, 600);
        return;
      }

      const response = await aiService.generateLessonPlan({
        subject,
        grade,
        topic,
        textbook,
        duration,
        schoolYear,
        schoolName,
        schoolProfile,
        week,
        periodNumber,
        totalPeriods,
        currentPeriodIndex,
        periodPPCT,
        scopeMode,
        selectedPeriodIndices,
        periodListMeta,
        integrationTargetPeriods,
        subjectTemplate,
        integrationMode:
          chatbotInstructions.length > 0 && integrationMode === 'ai_suggest'
            ? 'teacher_request'
            : integrationMode,
        integrationType: selectedIntegrationCats
          .map((id) => INTEGRATION_CATEGORIES.find((c) => c.id === id)?.name)
          .filter(Boolean)
          .join(', '),
        integrationContent:
          customIntegrationText.trim() ||
          (chatbotInstructions.length > 0 ? chatbotInstructions.join(' | ') : ''),
        notes: [customNotes.trim(), ...chatbotInstructions.map((c) => `[Yêu cầu GV từ Chatbot]: ${c}`)]
          .filter(Boolean)
          .join('\n'),
        chatbotInstructions,
        customPromptRules: chatbotCustomRules,
        chatbotOperations,
        detailLevel,
        sgkFacts: sgkVerification.data,
        volume: textbookVolume,
        hdtnType: subject === 'Hoạt động trải nghiệm' ? hdtnSelectedType : undefined,
        activityType: subject === 'Hoạt động trải nghiệm' ? hdtnSelectedType : undefined,
      } as any);

      const parsed: any = response.plan;
      const hasHsktReq = isHsktRequested([customNotes, chatbotCustomRules, chatbotInstructions, chatbotOperations]);
      const resolvedWeek = Number(parsed.week) > 0 ? Number(parsed.week) : week;
      if (resolvedWeek !== week) {
        setWeek(resolvedWeek);
      }

      const combinedRawData = {
        ...parsed,
        id: `ai-plan-${Date.now()}`,
        title: parsed.title || topic,
        subject,
        grade,
        hasHsktRequest: hasHsktReq || undefined,
        hdtnType: subject === 'Hoạt động trải nghiệm' ? hdtnSelectedType : undefined,
        activityType: subject === 'Hoạt động trải nghiệm' ? hdtnSelectedType : undefined,
        textbook,
        duration,
        schoolYear,
        schoolName,
        week: resolvedWeek,
        periodNumber,
        totalPeriods,
        currentPeriodIndex,
        periodPPCT: periodPPCT || periodNumber,
        scopeMode,
        selectedPeriodIndices,
        periodListMeta,
        isVerifiedPeriodsSource,
        detailLevel,
        planStatus: parsed.planStatus || 'approved',
        isLocked: false,
        curriculumScope: (response as any).curriculumScope || parsed.curriculumScope,
        digitalIntegrationNotes: parsed.digitalIntegration || customIntegrationText,
        integrationInfo: {
          mode: integrationMode,
          sourceLabel:
            integrationMode === 'auto_plan'
              ? 'Theo kế hoạch Phụ lục 2 đã duyệt'
              : integrationMode === 'teacher_request'
              ? 'Giáo viên chủ động yêu cầu tích hợp bổ sung'
              : 'Gợi ý sư phạm từ AI',
          types: selectedIntegrationCats
            .map((id) => INTEGRATION_CATEGORIES.find((c) => c.id === id)?.name)
            .filter(Boolean) as string[],
          content: customIntegrationText,
          isApprovedByTeacher: isIntegrationTeacherApproved,
        },
        attachedBookImages: currentPlan.attachedBookImages || [],
      };
      if (!hasHsktReq) {
        delete combinedRawData.disabledStudents;
        if (combinedRawData.objectives) {
          delete combinedRawData.objectives.disabledStudents;
        }
      }

      const newPlan: LessonPlan = normalizeLessonPlanData(combinedRawData);

        // Automatic 6-Step Pre-Render Validation Pipeline
        // Step 1: Ingest structured response from Gemini AI
        // Step 2: Unicode NFC normalization + eliminate floating modifier accents (ˆ, ´, ˋ...)
        // Step 3: Typography & punctuation spacing check (no space before ,.:;!?, single space after)
        // Step 4: Math & fraction preservation (1/4, 2/8 + 3/8 = 5/8, +, -, x, :, =)
        // Step 5: Pedagogical CV 2345 integrity check (4 sequential activities, no columns, - and + markers)
        // Step 6: Pristine clean plan dispatched to UI state & preview
      setGenerationCurrentStep(6); // Step 6: NFC normalization
      await stepDelay(7, 200); // Step 7: Render

      let validatedPlan = deepNormalizeLessonPlan(newPlan);

      // Bảo đảm mọi thao tác Chatbot đã soạn (VD: Trò chơi Đào vàng ở Hoạt động Khởi động) không bị ghi đè mất khi bấm Tạo KHBD
      if (chatbotOperations.length > 0) {
        const nextAct = { ...validatedPlan.activities };
        let hasClientSync = false;
        chatbotOperations.forEach((op) => {
          if (op.target === 'warmup' || op.target === 'exploration' || op.target === 'practice' || op.target === 'application') {
            const actKey = op.target;
            const currentProc = String(nextAct[actKey]?.procedure || '').trim();
            const opClean = normalizeVietnameseText(String(op.content || '').trim());
            if (!opClean) return;
            const quotedMatch = opClean.match(/(?:trò chơi|chơi)[^"\n“]{0,24}["“]([^"”]{2,36})["”]/i);
            const fallbackGameMatch = opClean.match(
              /(?:trò chơi(?:\s*[:\-–])?\s+|chơi(?:\s*[:\-–])?\s+)(?!khởi động\b|mở đầu\b|học tập\b|vui nhộn\b|nhỏ\b|này\b|sau\b|cùng\b)([A-Za-zÀ-ỹ0-9\s\-–]{2,36}?)(?:\s+(?:vào|cho|ở|trong|khởi động|mở đầu|để)|[,.;:()\n]|$)/i
            );
            const quotedGame = (quotedMatch?.[1] || fallbackGameMatch?.[1])?.trim();
            const alreadyIncluded = quotedGame
              ? new RegExp(quotedGame.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(currentProc)
              : currentProc.includes(opClean.slice(0, Math.min(40, opClean.length)));
            if (!alreadyIncluded) {
              hasClientSync = true;
              const fallbackName =
                actKey === 'warmup'
                  ? 'Hoạt động 1: Khởi động'
                  : actKey === 'exploration'
                  ? 'Hoạt động 2: Khám phá'
                  : actKey === 'practice'
                  ? 'Hoạt động 3: Luyện tập'
                  : 'Hoạt động 4: Vận dụng';
              const existingAct = nextAct[actKey] || {
                name: fallbackName,
                time: actKey === 'warmup' ? 'Khoảng 5 phút' : 'Khoảng 10 phút',
                goal: '',
                procedure: '',
                expectedOutput: '',
              };
              const isValidMajorName = (candidate?: string): boolean => {
                const c = String(candidate || '').trim();
                if (!c) return false;
                if (actKey === 'practice') return /luyện tập|thực hành|củng cố/i.test(c) || !/trò chơi|bài\s*\d+|bài tập/i.test(c);
                if (actKey === 'exploration') return /khám phá|hình thành|kiến thức|tìm hiểu/i.test(c) || !/trò chơi|bài\s*\d+|bài tập/i.test(c);
                if (actKey === 'application') return /vận dụng|trải nghiệm|củng cố/i.test(c) || !/bài\s*\d+|bài tập/i.test(c);
                return true;
              };
              const nextTimeCandidate = op.activityTime ? normalizeVietnameseText(op.activityTime) : existingAct.time;
              const minsMatch = String(nextTimeCandidate || '').match(/(\d+)/);
              const safeTime =
                actKey === 'practice' && minsMatch && Number(minsMatch[1]) > 0 && Number(minsMatch[1]) < 10
                  ? existingAct.time
                  : nextTimeCandidate;
              nextAct[actKey] = {
                ...existingAct,
                name: isValidMajorName(op.activityName) ? normalizeVietnameseText(op.activityName!) : existingAct.name,
                time: safeTime,
                goal: op.activityGoal ? normalizeVietnameseText(op.activityGoal) : existingAct.goal,
                procedure:
                  op.mode === 'replace' || !currentProc || actKey === 'warmup'
                    ? opClean
                    : `${currentProc}\n${opClean}`,
              };
            }
          }
        });
        if (hasClientSync) {
          validatedPlan = deepNormalizeLessonPlan({
            ...validatedPlan,
            activities: nextAct,
            periods: validatedPlan.periods?.map((p, idx) =>
              idx === 0 || idx === activePreviewPeriodIndex
                ? {
                    ...p,
                    activities: {
                      ...p.activities,
                      warmup: nextAct.warmup,
                      ...(nextAct.exploration ? { exploration: nextAct.exploration } : {}),
                      practice: nextAct.practice,
                      application: nextAct.application,
                    },
                  }
                : p
            ),
          });
        }
      }

      setCurrentPlan(validatedPlan);
      setPlanOrigin('ai');
      setAiModelUsed(response.modelUsed);

      setGenerationCurrentStep(8); // Step 8: Done!
      setTimeout(() => {
        setIsGenerationProgressOpen(false);
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      }, 600);
    } catch (err: any) {
      console.error('[Bước 5 Gemini AI] Lỗi khởi tạo giáo án:', err);
      let errMsg = err.message || 'Không thể tạo giáo án từ AI. Vui lòng thử lại.';
      if (
        errMsg.includes('<!doctype') ||
        errMsg.includes('Unexpected token') ||
        errMsg.includes('not valid JSON') ||
        errMsg.includes('is not valid JSON')
      ) {
        errMsg =
          'Không nhận được phản hồi dữ liệu hợp lệ từ dịch vụ AI. Vui lòng thử lại. Nếu lỗi tiếp diễn, hãy kiểm tra kết nối hoặc cấu hình API.';
      }
      setAiError(errMsg);
      setGenerationStepError({
        step: 5, // Lỗi tại Bước 5: Gửi yêu cầu đến Gemini AI / Grounded Engine
        message: errMsg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Save to browser storage
  const handleSaveToStorage = () => {
    storageService.save({
      id: currentPlan.id,
      type: 'lesson-plan',
      title: currentPlan.title,
      subject: currentPlan.subject,
      grade: currentPlan.grade,
      data: currentPlan,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  // Helper: Format Differentiated QA for Word / PDF export (Strict CV 2345 sequential, NO columns)
  // Helper: Format Differentiated QA for Word / PDF export (Strict CV 2345 sequential, NO columns, NO colored boxes, NO student labels)
  const formatDifferentiatedQAForExport = (group?: DifferentiatedQuestionsGroup, supportNotes?: string): string => {
    if (!group && !supportNotes) return '';
    let html = '';
    const allQuestions: Array<{ question: string; expectedAnswer: string }> = [];
    if (group?.supportLevel) allQuestions.push(...group.supportLevel);
    if (group?.standardLevel) allQuestions.push(...group.standardLevel);
    if (group?.advancedLevel) allQuestions.push(...group.advancedLevel);

    if (allQuestions.length > 0) {
      allQuestions.forEach((q) => {
        html += `<p style="margin-top: 2pt; margin-bottom: 2pt;"><b>- GV hỏi:</b> ${q.question}</p>`;
        html += `<p style="margin-left: 15pt; margin-top: 1pt; margin-bottom: 3pt; font-style: italic;"><b>+ HS:</b> ${q.expectedAnswer}</p>`;
      });
    }

    if (supportNotes && !supportNotes.includes('Nhóm A') && !supportNotes.includes('Nhóm B') && !supportNotes.includes('Nhóm C')) {
      html += `<p style="margin-top: 2pt; margin-bottom: 3pt; font-style: italic;"><b>- Hướng dẫn hỗ trợ rèn luyện:</b> ${supportNotes}</p>`;
    }

    return html;
  };

  // Helper: Format Real Life Connection for Word / PDF export (Clean ministerial formatting, NO decorative colored box)
  const formatRealLifeConnectionForExport = (rlc?: RealLifeConnection): string => {
    if (!rlc) return '';
    return `
      <div style="margin-top: 8pt; margin-bottom: 8pt; page-break-inside: avoid;">
        <p style="font-weight: bold; margin-bottom: 3pt;">
          * CƠ HỘI LIÊN HỆ THỰC TẾ VÀ GIÁO DỤC HỌC SINH:
        </p>
        <p style="margin-bottom: 2pt;"><b>- Lời dẫn dắt của giáo viên:</b> <i>"${rlc.introTeacher}"</i></p>
        <p style="margin-bottom: 2pt;"><b>- GV hỏi liên hệ thực tế:</b> ${rlc.connectionQuestion}</p>
        <p style="margin-left: 15pt; margin-bottom: 2pt; font-style: italic;"><b>+ HS:</b> ${rlc.expectedAnswer}</p>
        ${
          rlc.extendedQuestion
            ? `<p style="margin-bottom: 2pt;"><b>- GV hỏi gợi mở:</b> ${rlc.extendedQuestion}</p>`
            : ''
        }
        <p style="margin-bottom: 2pt;"><b>- Lời nhận xét và giáo dục của giáo viên:</b> <i>"${rlc.teacherFeedback}"</i></p>
        <p style="margin-bottom: 4pt;"><b>- Nhiệm vụ vận dụng:</b> ${rlc.appliedMission}</p>
      </div>
    `;
  };

  // Authentic HTML Exporter Builder for Hoạt động trải nghiệm – Sinh hoạt dưới cờ (SHDC) matching KHBD đúng
  const buildShdcLessonHtml = (plan: LessonPlan, includeHeader = false): string => {
    const normPlan = deepNormalizeLessonPlan(plan);
    const shdcHeader = buildShdcHeaderLines(normPlan);
    const weekNum = normPlan.week || 1;
    const isKg = weekNum === 1 || /khai\s*giảng/i.test(normPlan.title || '');

    const specList = (normPlan.objectives?.specializedCompetence || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const genList = (normPlan.objectives?.generalCompetence || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const qualList = (normPlan.objectives?.qualities || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const disList = (normPlan.objectives?.disabledStudents || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const allowHskt = Boolean(normPlan.hasHsktRequest || disList.length > 0);

    const schEquip = (normPlan.teachingEquipment?.school || []).filter((s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có');
    const teaEquip = (normPlan.teachingEquipment?.teacher || []).filter(
      (s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có' && (allowHskt || !/khuyết tật|hskt/i.test(s))
    );
    const stuEquip = (normPlan.teachingEquipment?.students || []).filter((s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có');

    const defaultSpec = isKg
      ? [
          'Thích ứng với môi trường mới: Cảm nhận được không khí vui tươi, trang trọng của ngày khai giảng; bước đầu làm quen và thích nghi với nề nếp sinh hoạt tập thể quy mô toàn trường.',
          'Thiết lập các mối quan hệ: Tự tin khi được thầy cô, anh chị chào đón; bước đầu hình thành tình cảm gắn bó với trường, lớp, thầy cô và bạn bè.',
        ]
      : [
          `Hình thành và phát triển năng lực thích ứng với môi trường sinh hoạt tập thể quy mô toàn trường theo chủ đề tuần ${weekNum}.`,
          `Rèn luyện sự tự tin, kỹ năng giao tiếp, nề nếp sinh hoạt và ý thức tham gia hoạt động ngoài trời.`,
        ];

    const defaultGen = [
      'Tự chủ và tự học: Tự giác xếp hàng, đứng nghiêm túc trong giờ chào cờ theo hướng dẫn của giáo viên.',
      'Giao tiếp và hợp tác: Biết lắng nghe thầy cô, phối hợp cùng các bạn khi tham gia văn nghệ, trò chơi tập thể.',
    ];

    const defaultQual = [
      'Yêu nước: Nghiêm túc khi thực hiện nghi lễ chào cờ, biết hướng về Quốc kì và hát Quốc ca.',
      'Nhân ái: Vui vẻ, hòa đồng, đoàn kết và tôn trọng thầy cô, bạn bè.',
      'Chăm chỉ: Có ý thức chuẩn bị trang phục chỉnh tề, sẵn sàng bước vào năm học mới.',
      'Trách nhiệm: Giữ gìn trật tự, vệ sinh chung trong suốt thời gian diễn ra buổi lễ.',
    ];

    const defaultSchEquip = [
      'Âm thanh, loa đài, micro, nhạc Quốc ca, nhạc chào mừng, trống khai trường, cờ Tổ quốc.',
      'Phông bạt, cờ, hoa trang trí sân khấu và khu vực đón học sinh lớp 1.',
    ];

    const defaultTeaEquip = [
      'Kế hoạch tổ chức buổi lễ; nắm vị trí tập trung của lớp; chuẩn bị biển lớp, cờ cầm tay cho học sinh.',
    ];

    const defaultStuEquip = [
      'Trang phục chỉnh tề (đồng phục, khăn quàng đỏ – nếu có), đầu tóc gọn gàng.',
      'Cờ cầm tay, hoa và tâm thế vui tươi, hào hứng tham gia ngày hội khai trường.',
    ];

    const formatBulletList = (items: string[]) =>
      items.map((it) => `<p style="margin: 2pt 0 2pt 14pt; text-indent: -10pt; line-height: 1.25;">• ${it}</p>`).join('');

    const acts: LessonPlanActivity[] = (
      (Array.isArray(normPlan.orderedActivities) && normPlan.orderedActivities.length > 0)
        ? normPlan.orderedActivities
        : (Array.isArray(normPlan.periods?.[0]?.orderedActivities) && normPlan.periods![0].orderedActivities!.length > 0)
        ? normPlan.periods![0].orderedActivities!
        : [normPlan.activities.warmup, normPlan.activities.exploration, normPlan.activities.practice, normPlan.activities.application]
    ).filter((a): a is LessonPlanActivity => Boolean(a));

    const activitiesHtml = acts.map((act, idx) => {
      const rawName = String(act.name || `Hoạt động ${idx + 1}`).trim();
      const heading = /^\d+\.\s*Hoạt\s*động/i.test(rawName)
        ? rawName
        : /^\d+(?:\.\d+)?\./.test(rawName)
        ? rawName
        : `${idx + 1}. ${rawName}`;
      const goal = (act.goal || '').replace(/^(?:a\.\s*)?Mục tiêu\s*:\s*/i, '').trim();
      const procText = allowHskt ? (act.procedure || '') : purgeHsktText(act.procedure || '');
      const procLines = procText.split('\n').map((l) => l.trim()).filter(Boolean);
      const procHtml = procLines.map((line) => {
        if (/^(Thực hiện nghi lễ chào cờ|Tham dự lễ khai giảng|Tham gia văn nghệ chào mừng|Trò chơi tập thể[^\n]*)/i.test(line)) {
          return `<p style="font-weight: bold; margin: 6pt 0 2pt 0;">${line}</p>`;
        }
        if (/^[-–•]\s*GV hỏi\s*:/i.test(line)) {
          const c = line.replace(/^[-–•]\s*GV hỏi\s*:\s*/i, '');
          return `<p style="margin: 2pt 0 2pt 10pt;"><b>– GV hỏi:</b> <i>${c}</i></p>`;
        }
        if (/^[-–•]\s*GV chốt\s*:/i.test(line)) {
          const c = line.replace(/^[-–•]\s*GV chốt\s*:\s*/i, '');
          return `<p style="margin: 3pt 0 3pt 10pt;"><b>– GV chốt:</b> <b>${c}</b></p>`;
        }
        if (/^[-–•]\s*HSKT\s*:/i.test(line)) {
          const c = line.replace(/^[-–•]\s*HSKT\s*:\s*/i, '');
          return `<p style="margin: 2pt 0 2pt 10pt;"><b>– HSKT:</b> ${c}</p>`;
        }
        if (/^\+\s*HS\s*:/i.test(line)) {
          const c = line.replace(/^\+\s*HS\s*:\s*/i, '');
          return `<p style="margin: 2pt 0 2pt 10pt;"><b>+ HS:</b> ${c}</p>`;
        }
        return `<p style="margin: 2pt 0 2pt 10pt;">${line}</p>`;
      }).join('');

      return `
        <div style="margin-top: 10pt; margin-bottom: 8pt; page-break-inside: avoid;">
          <h3 style="font-size: 13pt; font-weight: bold; margin: 8pt 0 4pt 0;">${heading}</h3>
          <p style="margin: 2pt 0 3pt 0;"><b>a. Mục tiêu:</b><br/>${goal}</p>
          <p style="margin: 3pt 0 2pt 0;"><b>b. Cách tiến hành:</b></p>
          <div style="margin-left: 0; line-height: 1.25;">
            ${procHtml}
          </div>
        </div>
      `;
    }).join('');

    const headerHtml = `
      <div style="text-align: center; margin-bottom: 12pt;">
        <p style="font-size: 13pt; font-weight: bold; margin: 0 0 4pt 0; text-transform: uppercase;">${shdcHeader.line1}</p>
        <p style="font-size: 13pt; font-weight: bold; margin: 0 0 4pt 0; text-transform: uppercase;">${shdcHeader.line2}</p>
        <p style="font-size: 13pt; font-weight: bold; margin: 0 0 4pt 0; text-transform: uppercase;">${shdcHeader.line3}</p>
        <p style="font-size: 13pt; font-weight: bold; margin: 0 0 4pt 0; text-transform: uppercase;">${shdcHeader.line4}</p>
        <p style="font-size: 13pt; font-weight: bold; margin: 0 0 10pt 0; text-transform: uppercase;">${shdcHeader.line5}</p>
        <p style="text-align: left; font-size: 13pt; margin: 0 0 3pt 0;"><b>Thời lượng:</b> ${normPlan.duration || '1 tiết (35 phút).'}</p>
        <p style="text-align: left; font-size: 13pt; margin: 0 0 10pt 0;"><b>Địa điểm:</b> ${normPlan.location || 'Sân trường.'}</p>
      </div>
    `;

    const dottedLine = '................................................................................................................................................................................';

    const bodyHtml = `
      <h2 style="font-size: 13pt; font-weight: bold; margin: 10pt 0 4pt 0;">I. YÊU CẦU CẦN ĐẠT</h2>
      <h3 style="font-size: 13pt; font-weight: bold; margin: 4pt 0 2pt 0;">1. Năng lực đặc thù</h3>
      ${formatBulletList(specList.length > 0 ? specList : defaultSpec)}

      <h3 style="font-size: 13pt; font-weight: bold; margin: 6pt 0 2pt 0;">2. Năng lực chung</h3>
      ${formatBulletList(genList.length > 0 ? genList : defaultGen)}

      <h3 style="font-size: 13pt; font-weight: bold; margin: 6pt 0 2pt 0;">3. Phẩm chất</h3>
      ${formatBulletList(qualList.length > 0 ? qualList : defaultQual)}

      ${allowHskt && disList.length > 0 ? `
      <h3 style="font-size: 13pt; font-weight: bold; margin: 6pt 0 2pt 0;">4. Học sinh khuyết tật</h3>
      ${formatBulletList(disList)}
      ` : ''}

      <h2 style="font-size: 13pt; font-weight: bold; margin: 12pt 0 4pt 0;">II. ĐỒ DÙNG DẠY HỌC</h2>
      <h3 style="font-size: 13pt; font-weight: bold; margin: 4pt 0 2pt 0;">1. Nhà trường</h3>
      ${formatBulletList(schEquip.length > 0 ? schEquip : defaultSchEquip)}

      <h3 style="font-size: 13pt; font-weight: bold; margin: 6pt 0 2pt 0;">2. Giáo viên</h3>
      ${formatBulletList(teaEquip.length > 0 ? teaEquip : defaultTeaEquip)}

      <h3 style="font-size: 13pt; font-weight: bold; margin: 6pt 0 2pt 0;">3. Học sinh</h3>
      ${formatBulletList(stuEquip.length > 0 ? stuEquip : defaultStuEquip)}

      <h2 style="font-size: 13pt; font-weight: bold; margin: 12pt 0 4pt 0;">III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU</h2>
      ${activitiesHtml}

      <h2 style="font-size: 13pt; font-weight: bold; margin: 14pt 0 4pt 0;">IV. ĐIỀU CHỈNH SAU TIẾT DẠY</h2>
      <p style="margin: 2pt 0; line-height: 1.8; color: #444444;">
        ${dottedLine}<br/>
        ${dottedLine}
      </p>
    `;

    return includeHeader ? `${headerHtml}${bodyHtml}` : bodyHtml;
  };

  // Comprehensive HTML Exporter Builder for Word (.doc/.docx) and PDF
  const buildFullLessonPlanExportHtml = (plan: LessonPlan): string => {
    if (isShdcPlan(plan) || isShdcLesson) {
      return buildShdcLessonHtml(plan, false);
    }
    const isTv1 = isTv1RhymeLesson(plan.grade, plan.subject, plan.title, textbookVolume, plan.week);
    const isToan1 = Number(plan.grade) === 1 && String(plan.subject || '').toLowerCase().includes('toán');
    const isTv2Export = Number(plan.grade) === 2 && String(plan.subject || '').toLowerCase().includes('tiếng việt');
    const isToan2Export = Number(plan.grade) === 2 && String(plan.subject || '').toLowerCase().includes('toán');
    const isHdtnShcdExport = !isShdcLesson && isHdtnShcdPlan(plan);
    const isGrade1ShlExport = !isShdcLesson && isGrade1ShlPlan(plan);
    if (isTv1) {
      const { bodyHtml } = buildTv1RhymeLessonWordHtml(plan);
      return bodyHtml;
    }

    const normPlan = deepNormalizeLessonPlan(plan);
    const cleanSchool = schoolName?.trim() || '';
    const cleanProvince = province?.trim() || '';
    const sYear = normPlan.schoolYear || schoolYear || '2026-2027';
    const wNum = normPlan.week || week || 1;
    const pNum = normPlan.periodPPCT || normPlan.periodNumber || periodNumber || 1;

    // School Header Info
    const schoolLine = cleanSchool
      ? `<b>${cleanSchool}</b>${cleanProvince ? ` (${cleanProvince})` : ''} &bull; `
      : ``;

    // 1. YÊU CẦU CẦN ĐẠT
    const specList = (normPlan.objectives?.specializedCompetence || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const genList = (normPlan.objectives?.generalCompetence || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const qualList = (normPlan.objectives?.qualities || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const disList = (normPlan.objectives?.disabledStudents || []).filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có');
    const allowHsktHtml = Boolean(normPlan.hasHsktRequest || disList.length > 0);

    const specCompHtml = (specList.length > 0 ? specList : [`Đạt Yêu cầu cần đạt quy định trong GDPT 2018 môn ${normPlan.subject} Lớp ${normPlan.grade}.`])
      .map((c) => `<li style="margin-bottom: 2pt;">${c}</li>`)
      .join('');
    const genCompHtml = (genList.length > 0 ? genList : ['Tự chủ và tự học: Tự giác tham gia các hoạt động học tập.'])
      .map((c) => `<li style="margin-bottom: 2pt;">${c}</li>`)
      .join('');
    const qualHtml = (qualList.length > 0 ? qualList : ['Chăm chỉ, trách nhiệm trong học tập.'])
      .map((c) => `<li style="margin-bottom: 2pt;">${c}</li>`)
      .join('');
    const disHtml = allowHsktHtml && disList.length > 0
      ? `<h3>4. Học sinh khuyết tật</h3><ul>${disList.map((c) => `<li style="margin-bottom: 2pt;">${c}</li>`).join('')}</ul>`
      : '';

    // 2. ĐỒ DÙNG DẠY HỌC
    const tEquip = (normPlan.teachingEquipment?.teacher || [])
      .map((s) => String(s).replace(/[\s.;]+$/g, '').trim())
      .filter((s) => s && s.toLowerCase() !== 'không có' && (allowHsktHtml || !/khuyết tật|hskt/i.test(s)));
    const sEquip = (normPlan.teachingEquipment?.students || [])
      .map((s) => String(s).replace(/[\s.;]+$/g, '').trim())
      .filter((s) => s && s.toLowerCase() !== 'không có');

    const teacherEquip = tEquip.length > 0 ? tEquip.join(', ') + '.' : 'Sách giáo khoa, SGV, PowerPoint bài dạy.';
    const studentEquip = sEquip.length > 0 ? sEquip.join(', ') + '.' : 'Sách giáo khoa, Vở bài tập, bảng con, bút chì.';

    // Helper: Format line breaks cleanly for Word / PDF HTML parser
    const formatTextWithBreaks = (text?: string): string => {
      if (!text) return '';
      return text.replace(/\n/g, '<br/>');
    };

    // Helper: Format a single Activity
    const formatActivityBlock = (act: LessonPlanActivity, actIndex: number, defaultTime: string): string => {
      if (!act) return '';

      const rawProcText = allowHsktHtml ? (act.procedure || '') : purgeHsktText(act.procedure || '');
      let procContent = formatTextWithBreaks(
        rawProcText
          .split('\n')
          .filter((line) => !/^[\*\-\+]?\s*(Hoạt động của giáo viên|Hoạt động của học sinh)[:\s]*/i.test(line.trim()))
          .join('\n')
      );

      const qaBlock = act.questionsAndAnswers
        ? `<div style="margin-top: 3pt; margin-bottom: 3pt;">
             ${act.questionsAndAnswers
               .split('\n')
               .filter(Boolean)
               .map((line) => `<p style="margin-bottom: 2pt;">${line.startsWith('-') || line.startsWith('+') ? line : `- ${line}`}</p>`)
               .join('')}
           </div>`
        : '';

      const diffBlock = formatDifferentiatedQAForExport(act.differentiatedQuestions, act.differentiatedSupport);

      const assessBlock = act.assessmentAndConsolidation
        ? `<p style="margin-top: 3pt; margin-bottom: 4pt;"><b>- Nhận xét, đánh giá và chốt kiến thức:</b><br/>${formatTextWithBreaks(act.assessmentAndConsolidation)}</p>`
        : '';

      const cleanName = (act.name || '')
        .replace(/\s*\([^)]*\)\s*$/g, '')
        .replace(/^\d+\.\s*/, '')
        .trim();
      const titleDisplay = act.name?.startsWith('*')
        ? act.name
        : `${actIndex}. ${cleanName || act.name} (${act.time || defaultTime})`;

      return `
        <div class="activity-container" style="margin-top: 8pt; margin-bottom: 10pt; page-break-inside: avoid;">
          <h3 style="font-size: 14pt; font-weight: bold; margin-top: 8pt; margin-bottom: 4pt;">
            ${titleDisplay}
          </h3>
          <p style="margin-bottom: 3pt;"><b>- Mục tiêu:</b> ${act.goal}</p>
          <p style="margin-bottom: 2pt;"><b>- Cách tiến hành:</b></p>
          <div style="margin-left: 15pt; margin-bottom: 4pt; text-align: left; line-height: 1.15;">
            ${procContent}
          </div>
          ${qaBlock}
          ${diffBlock}
          ${assessBlock}
        </div>
      `;
    };

    // 3. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU
    let activitiesHtml = '';

    if (normPlan.periods && normPlan.periods.length > 0) {
      // MULTI-PERIOD LESSON PLAN: Export all periods
      const hasOrderedPeriods = normPlan.periods.some(
        (p) => Array.isArray(p.orderedActivities) && p.orderedActivities.length > 0
      );
      normPlan.periods.forEach((periodItem, pIdx) => {
        const isContinuousSession = !hasOrderedPeriods && (isTv1 || isToan1);
        const pageBreakStyle = (!isContinuousSession && pIdx > 0) ? 'page-break-before: always; ' : '';
        const marginHeaderStyle = isContinuousSession
          ? 'margin-top: 10pt; margin-bottom: 4pt; padding-bottom: 2pt;'
          : 'margin-top: 14pt; margin-bottom: 8pt; padding-bottom: 2pt;';
        const pNum = periodItem.periodIndex || pIdx + 1;

        if (!((isHdtnShcdExport || isGrade1ShlExport) && (normPlan.periods?.length || 0) <= 1)) {
          activitiesHtml += `
            <div style="${pageBreakStyle}${marginHeaderStyle}${hasOrderedPeriods ? 'text-align: center;' : ''}">
              <h2 style="font-size: ${isGrade1ShlExport ? '14pt' : hasOrderedPeriods ? '13pt' : '14pt'}; font-weight: bold; text-transform: uppercase; margin: 0;">
                TIẾT ${pNum}
              </h2>
            </div>
          `;
        }

        if (Array.isArray(periodItem.orderedActivities) && periodItem.orderedActivities.length > 0) {
          const renderedParentGroups = new Set<string>();
          const parentMajorHeadingMap: Record<string, string> =
            isTv2Export || isToan2Export || isGrade1ShlExport
              ? {}
              : pNum === 1
              ? {
                  '2': '2. Hoạt động Hình thành kiến thức mới',
                  '3': '3. Hoạt động Luyện tập, thực hành',
                }
              : {
                  '2': '2. Hoạt động Luyện tập, thực hành',
                  '3': '3. Hoạt động Vận dụng, trải nghiệm',
                };

          periodItem.orderedActivities.forEach((ordAct, ordIdx) => {
            const rawName = (ordAct.name || '').trim();
            const subMatch = rawName.match(/^(\d+)\.(\d+)\./);
            if (subMatch) {
              const parentKey = subMatch[1];
              const parentTitle = parentMajorHeadingMap[parentKey];
              if (parentTitle && !renderedParentGroups.has(parentKey)) {
                renderedParentGroups.add(parentKey);
                activitiesHtml += `
                  <h3 style="font-size: 13pt; font-weight: bold; margin-top: 10pt; margin-bottom: 4pt;">
                    ${parentTitle}
                  </h3>
                `;
              }
            }
            const topHeadingMatch = rawName.match(/^(\d+)\.\s+Hoạt động/i);
            if (topHeadingMatch) {
              renderedParentGroups.add(topHeadingMatch[1]);
            }

            const hasLeadingNum = /^\d+(?:\.\d+)?\./.test(rawName);
            const headingText = hasLeadingNum ? rawName : `${ordIdx + 1}. ${rawName || 'Hoạt động'}`;
            const goalClean = (ordAct.goal || '').replace(/^(a\.\s*)?Mục tiêu\s*:\s*/i, '').trim();
            const timeClean = (ordAct.time || '').replace(/^Dự kiến thời gian\s*:\s*/i, '').trim();
            const rawProcText = (ordAct.procedure || '').trim().replace(/\*\*([^*\n]+)\*\*/g, '$1');
            const procText = allowHsktHtml ? rawProcText : purgeHsktText(rawProcText).trim();
            const procHtml = procText
              ? formatTextWithBreaks(splitInlineProcedureMarkers(procText))
              : '';

            activitiesHtml += `
              <div class="activity-container" style="margin-top: 6pt; margin-bottom: 8pt;">
                <h3 style="font-size: 13pt; font-weight: bold; margin-top: 6pt; margin-bottom: 3pt;">
                  ${headingText}
                </h3>
                ${goalClean ? `<p style="margin-bottom: 2pt;"><b>a. Mục tiêu:</b> ${goalClean}</p>` : ''}
                ${timeClean ? `<p style="margin-bottom: 2pt;"><b>Dự kiến thời gian:</b> ${timeClean}</p>` : ''}
                ${
                  procHtml
                    ? `<p style="margin-bottom: 2pt;"><b><i>* Cách tiến hành:</i></b></p>
                       <div style="margin-left: 12pt; margin-bottom: 4pt; text-align: left; line-height: 1.15;">
                         ${procHtml}
                       </div>`
                    : ''
                }
              </div>
            `;
          });
        } else if (periodItem.activities) {
          const isTv1Period1 = isTv1 && (periodItem.periodIndex === 1 || pIdx === 0);
          const pPracticeOnly = isPracticeOnlyLesson(normPlan.subject, normPlan.title, periodItem.periodTitle);
          const expAct = periodItem.activities.exploration;
          const showExp = !pPracticeOnly && Boolean(expAct && (expAct.procedure || '').trim().length > 0);
          let actCounter = 1;
          activitiesHtml += formatActivityBlock(periodItem.activities.warmup, actCounter++, 'Khoảng 5 phút');
          if (showExp && expAct) {
            activitiesHtml += formatActivityBlock(expAct, actCounter++, isTv1Period1 ? 'Khoảng 27 phút' : (isTv1 ? '15 phút' : 'Khoảng 12 phút'));
          }
          activitiesHtml += formatActivityBlock(periodItem.activities.practice, actCounter++, isTv1Period1 ? '3 phút' : (isTv1 ? '14 phút' : (showExp ? 'Khoảng 13 phút' : 'Khoảng 25 phút')));
          if (periodItem.activities.application && (periodItem.activities.application.procedure || '').trim().length > 0 && (!isTv1 || !isTv1Period1)) {
            activitiesHtml += formatActivityBlock(periodItem.activities.application, actCounter++, isTv1 ? '3 phút' : 'Khoảng 5 phút');
          }
        }
      });
    } else {
      // SINGLE-PERIOD LESSON PLAN
      const isTv1Period1Root = isTv1 && activePreviewPeriodIndex === 0;
      const rootPracticeOnly = isPracticeOnlyLesson(normPlan.subject, normPlan.title);
      const expAct = normPlan.activities.exploration;
      const showExp = !rootPracticeOnly && Boolean(expAct && (expAct.procedure || '').trim().length > 0);
      let actCounter = 1;
      activitiesHtml += formatActivityBlock(normPlan.activities.warmup, actCounter++, 'Khoảng 5 phút');
      if (showExp && expAct) {
        activitiesHtml += formatActivityBlock(expAct, actCounter++, isTv1Period1Root ? 'Khoảng 27 phút' : (isTv1 ? '15 phút' : 'Khoảng 12 phút'));
      }
      activitiesHtml += formatActivityBlock(normPlan.activities.practice, actCounter++, isTv1Period1Root ? '3 phút' : (isTv1 ? '14 phút' : (showExp ? 'Khoảng 13 phút' : 'Khoảng 25 phút')));
      if (normPlan.activities.application && (normPlan.activities.application.procedure || '').trim().length > 0 && (!isTv1 || !isTv1Period1Root)) {
        activitiesHtml += formatActivityBlock(normPlan.activities.application, actCounter++, isTv1 ? '3 phút' : 'Khoảng 5 phút');
      }
    }

    // 4. REAL-LIFE CONNECTION
    const rlcData = normPlan.realLifeConnection || normPlan.activities?.application?.realLifeConnection;
    const rlcHtml = (isTv1 || isHdtnShcdExport || isGrade1ShlExport) ? '' : formatRealLifeConnectionForExport(rlcData);

    // 5. INTEGRATION NOTES (Bỏ hoàn toàn cho Tiếng Việt 1 Tập 2 theo yêu cầu)
    const integrationSectionHtml = (!isTv1 && normPlan.digitalIntegrationNotes)
      ? `<h2>IV. NỘI DUNG TÍCH HỢP GIÁO DỤC</h2>
         <p style="margin-bottom: 3pt;"><b>Nguồn tích hợp:</b> ${normPlan.integrationInfo?.sourceLabel || 'Theo chỉ đạo chuyên môn'}</p>
         <p style="margin-left: 10pt;">${formatTextWithBreaks(normPlan.digitalIntegrationNotes)}</p>`
      : '';

    // 6. REFLECTION (Đặt duy nhất 1 lần ở cuối bài với 3 dòng chấm cho TV1 CV 2345, 2 dòng chấm cho HĐTN SHCD & SHL)
    const dottedLine = '................................................................................................................................................................................';
    const dottedLine115 = '...................................................................................................................';
    const dottedLine105 = '.'.repeat(105);
    const sectionNum = (!isTv1 && normPlan.digitalIntegrationNotes) ? 'V' : 'IV';
    const reflectionHtml = isGrade1ShlExport
      ? `
        <h2 style="font-size: 14pt; font-weight: bold; margin-top: 14pt; margin-bottom: 4pt;">${sectionNum}. ĐIỀU CHỈNH SAU TIẾT DẠY</h2>
        <p style="margin-left: 0; line-height: 1.6; color: #333333; margin-top: 2pt;">
          ${dottedLine105}<br/>
          ${dottedLine105}
        </p>
      `
      : isHdtnShcdExport
      ? `
        <h2 style="font-size: 13pt; font-weight: bold; margin-top: 14pt; margin-bottom: 4pt;">${sectionNum}. ĐIỀU CHỈNH SAU TIẾT DẠY</h2>
        <p style="margin-left: 0; line-height: 1.6; color: #333333; margin-top: 2pt;">
          ${dottedLine115}<br/>
          ${dottedLine115}
        </p>
      `
      : isTv1 || isTv2Export || isToan2Export
      ? `
        <h2 style="font-size: 13pt; font-weight: bold; margin-top: 14pt; margin-bottom: 4pt;">IV. ĐIỀU CHỈNH SAU BÀI DẠY</h2>
        <p style="margin-left: 0; line-height: 1.8; color: #333333; margin-top: 2pt;">
          ${dottedLine}<br/>
          ${dottedLine}<br/>
          ${dottedLine}
        </p>
      `
      : isToan1
      ? `
        <div style="margin-top: 14pt; margin-bottom: 6pt;">
          <p style="font-weight: bold; margin-bottom: 4pt; font-size: 13pt;">Điều chỉnh bài dạy (nếu có):</p>
          <p style="margin-left: 0; line-height: 1.6; color: #444444; margin-top: 2pt;">
            ${dottedLine}<br/>
            ${dottedLine}
          </p>
        </div>
      `
      : `
        <h2>${sectionNum}. ĐIỀU CHỈNH SAU BÀI DẠY (NẾU CÓ)</h2>
        <p style="margin-left: 0; line-height: 1.8; color: #444444;">
          ${dottedLine}<br/>
          ${dottedLine}<br/>
          ${dottedLine}
        </p>
      `;

    return `
      <h2>I. YÊU CẦU CẦN ĐẠT</h2>
      <h3>1. Năng lực đặc thù</h3>
      <ul>${specCompHtml}</ul>

      <h3>2. Năng lực chung</h3>
      <ul>${genCompHtml}</ul>

      <h3>3. Phẩm chất</h3>
      <ul>${qualHtml}</ul>
      ${disHtml}

      <h2>II. ĐỒ DÙNG DẠY HỌC</h2>
      <p><b>${Number(normPlan.grade) === 1 && String(normPlan.subject || '').toLowerCase().includes('tiếng việt') ? '- GV:' : '1. Giáo viên:'}</b> ${teacherEquip}</p>
      <p><b>${Number(normPlan.grade) === 1 && String(normPlan.subject || '').toLowerCase().includes('tiếng việt') ? '- HS:' : '2. Học sinh:'}</b> ${studentEquip}</p>

      <h2>${isTv2Export || isToan2Export ? 'III. HOẠT ĐỘNG DẠY HỌC' : 'III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU'}</h2>
      ${isTv2Export || isToan2Export ? '' : `<p style="font-style: italic; font-size: 12pt; color: #475569; margin-bottom: 10pt;">
        (Quy định Công văn 2345/BGDĐT-GDTH: Trình bày nối tiếp mạch lạc, tuyệt đối không dùng bảng 2 cột)
      </p>`}

      ${activitiesHtml}

      ${rlcHtml}

      ${integrationSectionHtml}

      ${reflectionHtml}
    `;
  };

  // Direct Export Word (bypasses modal check if invoked from modal)
  const handleDirectExportWord = async () => {
    try {
      await downloadLessonPlanDocx(currentPlan, schoolName);
    } catch (err: any) {
      console.error('Docx export error, falling back to legacy export:', err);
      if (isShdcLesson || isShdcPlan(currentPlan)) {
        const shdcHeader = buildShdcHeaderLines(currentPlan);
        const safeTopic = (shdcHeader.cleanTopicName || 'SHDC').replace(/[^a-zA-Z0-9_]/g, '_');
        const filename = `Ke_hoach_bai_day_HDTN_Lop${currentPlan.grade || 1}_Tuan${currentPlan.week || 1}_${safeTopic}.doc`;
        const shdcHeaderHtml = `
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 13pt; text-transform: uppercase;">${shdcHeader.line1}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 13pt; text-transform: uppercase;">${shdcHeader.line2}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 13pt; text-transform: uppercase;">${shdcHeader.line3}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 13pt; text-transform: uppercase;">${shdcHeader.line4}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 10pt 0; font-size: 13pt; text-transform: uppercase;">${shdcHeader.line5}</p>
          <p style="text-align: left; font-size: 13pt; margin: 0 0 3pt 0;"><b>Thời lượng:</b> ${currentPlan.duration || '1 tiết (35 phút).'}</p>
          <p style="text-align: left; font-size: 13pt; margin: 0 0 10pt 0;"><b>Địa điểm:</b> ${currentPlan.location || 'Sân trường.'}</p>
        `;
        exportService.exportToWord(filename, shdcHeader.displayTitle, buildShdcLessonHtml(currentPlan, false), schoolName, shdcHeaderHtml);
        return;
      }
      const isTv1Multi =
        isTv1RhymeLesson(currentPlan.grade, currentPlan.subject, currentPlan.title, textbookVolume, currentPlan.week) &&
        Array.isArray(currentPlan.periods) &&
        currentPlan.periods.length >= 2;
      if (isTv1Multi) {
        const { headerHtml, bodyHtml } = buildTv1RhymeLessonWordHtml(currentPlan);
        const safeTopic = (currentPlan.title || 'Bai_day').replace(/[^a-zA-Z0-9_]/g, '_');
        const filename = `Ke_hoach_bai_day_${currentPlan.subject}_Lop${currentPlan.grade}_${safeTopic}.doc`;
        exportService.exportToWord(filename, currentPlan.title, bodyHtml, schoolName, headerHtml);
        return;
      }
      const htmlContent = buildFullLessonPlanExportHtml(currentPlan);
      const isTv2Fallback = Number(currentPlan.grade) === 2 && String(currentPlan.subject || '').toLowerCase().includes('tiếng việt');
      const isToan2Fallback = Number(currentPlan.grade) === 2 && String(currentPlan.subject || '').toLowerCase().includes('toán');
      const headerInfo = buildStandardLessonTitleHeader(currentPlan);
      const cleanedGrade2Title = (currentPlan.title || '')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(-1)[0]
        ?.replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '')
        .replace(/^(?:môn(?:\s+học)?\s*:\s*)?(?:tiếng việt|toán)(?:\s*[–-]\s*lớp\s*2)?\s*[-–:]*\s*/i, '')
        .replace(/^bài\s*:\s*/i, '')
        .trim() || currentPlan.title || '';
      const isGrade1ShlFallback = isGrade1ShlPlan(currentPlan);
      const standardHeaderHtml = isTv2Fallback || isToan2Fallback
        ? `
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 13pt; text-transform: uppercase;">KẾ HOẠCH BÀI DẠY</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 13pt; text-transform: uppercase;">${isToan2Fallback ? 'MÔN: TOÁN – LỚP 2' : 'MÔN: TIẾNG VIỆT – LỚP 2'}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 12pt 0; font-size: 13pt; text-transform: uppercase;">BÀI: ${cleanedGrade2Title.toUpperCase()}</p>
        `
        : isGrade1ShlFallback
        ? `
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 14pt; text-transform: uppercase;">${headerInfo.subjectLine}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: 14pt; text-transform: uppercase;">${headerInfo.lessonLine}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 12pt 0; font-size: 14pt;">Tuần: ${currentPlan.week || week || 1}</p>
        `
        : `
          <p style="text-align: center; font-weight: bold; margin: 0 0 6pt 0; font-size: 15pt; text-transform: uppercase;">${headerInfo.subjectLine}</p>
          <p style="text-align: center; font-weight: bold; margin: 0 0 12pt 0; font-size: 15pt; text-transform: uppercase;">${headerInfo.lessonLine}</p>
        `;
      const safeTopic = (currentPlan.title || 'Bai_day').replace(/[^a-zA-Z0-9_]/g, '_');
      const filename = isGrade1ShlFallback
        ? `Hoạt động trải nghiệm ${currentPlan.grade || 1} – Tuần ${currentPlan.week || week || 1} – Sinh hoạt lớp.doc`
        : `Ke_hoach_bai_day_${currentPlan.subject}_Lop${currentPlan.grade}_${safeTopic}.doc`;
      exportService.exportToWord(filename, headerInfo.lessonLine, htmlContent, schoolName, standardHeaderHtml);
    }
  };

  // Export Word with standard A4 vertical specs: Times New Roman 14, Margins: Top 2, Bottom 2, Left 3, Right 2
  const handleExportWord = () => {
    const rep = auditLessonPlan(currentPlan);
    if (rep.overallStatus === 'blocked') {
      setIsQualityAuditModalOpen(true);
      setSpellCheckToast('Kế hoạch bài dạy chưa có nội dung hoạt động để xuất Word. Vui lòng kiểm tra lại.');
      setTimeout(() => setSpellCheckToast(null), 4000);
      return;
    }
    handleDirectExportWord();
  };

  // Export PDF with standard styling
  const handleExportPdf = () => {
    if (isShdcLesson || isShdcPlan(currentPlan)) {
      const safeTopic = (currentPlan.title || 'SHDC').replace(/[^a-zA-Z0-9_]/g, '_');
      const filename = `Ke_hoach_bai_day_HDTN_Lop${currentPlan.grade || 1}_Tuan${currentPlan.week || 1}_${safeTopic}`;
      const printableHtml = buildShdcLessonHtml(currentPlan, true);
      exportService.exportToPdf(filename, printableHtml);
      return;
    }
    const isTv1Multi =
      isTv1RhymeLesson(currentPlan.grade, currentPlan.subject, currentPlan.title, textbookVolume, currentPlan.week) &&
      Array.isArray(currentPlan.periods) &&
      currentPlan.periods.length >= 2;
    if (isTv1Multi) {
      const { headerHtml, bodyHtml } = buildTv1RhymeLessonWordHtml(currentPlan);
      exportService.exportToPdf(currentPlan.title, `<div style="text-align: center;">${headerHtml}</div>${bodyHtml}`);
      return;
    }
    const isGrade1ShlPdf = isGrade1ShlPlan(currentPlan);
    const headerInfo = buildStandardLessonTitleHeader(currentPlan);
    const printableHtml = `
      <div style="text-align: center; margin-bottom: 12pt;">
        <p style="text-align: center; font-weight: bold; margin: 0 0 4pt 0; font-size: ${isGrade1ShlPdf ? '14pt' : '15pt'}; text-transform: uppercase;">${headerInfo.subjectLine}</p>
        <p style="text-align: center; font-weight: bold; margin: ${isGrade1ShlPdf ? '0 0 4pt 0' : '0'}; font-size: ${isGrade1ShlPdf ? '14pt' : '15pt'}; text-transform: uppercase;">${headerInfo.lessonLine}</p>
        ${isGrade1ShlPdf ? `<p style="text-align: center; font-weight: bold; margin: 0; font-size: 14pt;">Tuần: ${currentPlan.week || week || 1}</p>` : ''}
      </div>
      ${buildFullLessonPlanExportHtml(currentPlan)}
    `;
    exportService.exportToPdf(
      isGrade1ShlPdf ? `Hoạt động trải nghiệm ${currentPlan.grade || 1} – Tuần ${currentPlan.week || week || 1} – Sinh hoạt lớp` : headerInfo.lessonLine,
      printableHtml
    );
  };

  // Open Edit Modal for a specific section or orderedActivity card
  const handleOpenEditModal = (
    activityKey: 'warmup' | 'exploration' | 'practice' | 'application',
    orderedIdx?: number,
    periodIdx?: number
  ) => {
    if (isLocked) {
      alert('Kế hoạch bài dạy đang bị KHÓA. Hãy bấm nút mở khóa để chỉnh sửa.');
      return;
    }
    const targetPeriodIdx = typeof periodIdx === 'number' ? periodIdx : activePreviewPeriodIndex;
    const orderedAct =
      typeof orderedIdx === 'number'
        ? currentPlan.periods?.[targetPeriodIdx]?.orderedActivities?.[orderedIdx]
        : undefined;
    const act = orderedAct || currentPlan.periods?.[targetPeriodIdx]?.activities?.[activityKey] || currentPlan.activities[activityKey];
    if (!act) return;
    setEditingActivityKey(activityKey);
    setEditingOrderedIndex(typeof orderedIdx === 'number' ? orderedIdx : null);
    setEditingPeriodIndex(typeof periodIdx === 'number' ? periodIdx : activePreviewPeriodIndex);
    setEditFormData({
      name: act.name,
      time: act.time || '',
      goal: act.goal,
      procedure: act.procedure,
      expectedOutput: (act as any).expectedOutput || '',
      questionsAndAnswers: (act as any).questionsAndAnswers || '',
      assessmentAndConsolidation: (act as any).assessmentAndConsolidation || '',
    });
    setIsEditModalOpen(true);
  };

  // Save changes from Edit Modal
  const handleSaveActivityEdit = () => {
    if (!editingActivityKey) return;
    const slotKey = editingActivityKey as 'warmup' | 'exploration' | 'practice' | 'application';
    const targetPeriodIdx = editingPeriodIndex !== null ? editingPeriodIndex : activePreviewPeriodIndex;
    setCurrentPlan((prev) => {
      const nextName = normalizeVietnameseText(editFormData.name || '');
      const nextTime = normalizeVietnameseText(editFormData.time || '');
      const nextGoal = normalizeVietnameseText(editFormData.goal || '');
      const nextProc = normalizeVietnameseText(editFormData.procedure || '');
      const nextOut = normalizeVietnameseText(editFormData.expectedOutput || '');
      const nextQA = editFormData.questionsAndAnswers ? normalizeVietnameseText(editFormData.questionsAndAnswers) : '';
      const nextAssess = editFormData.assessmentAndConsolidation
        ? normalizeVietnameseText(editFormData.assessmentAndConsolidation)
        : '';

      let updatedPeriods = prev.periods;
      if (Array.isArray(prev.periods) && prev.periods.length > 0 && targetPeriodIdx >= 0 && targetPeriodIdx < prev.periods.length) {
        updatedPeriods = prev.periods.map((p, idx) => {
          if (idx !== targetPeriodIdx) return p;
          let nextOrdered = p.orderedActivities ? [...p.orderedActivities] : undefined;
          if (nextOrdered && editingOrderedIndex !== null && editingOrderedIndex >= 0 && editingOrderedIndex < nextOrdered.length) {
            nextOrdered[editingOrderedIndex] = {
              ...nextOrdered[editingOrderedIndex],
              name: nextName,
              time: nextTime,
              goal: nextGoal,
              procedure: nextProc,
            };
          } else if (nextOrdered && nextOrdered.length > 0) {
            const matchIdx = nextOrdered.findIndex((a) => {
              const nm = String(a.name || '').toLowerCase();
              if (slotKey === 'warmup') return /mở đầu|khởi động/i.test(nm);
              if (slotKey === 'exploration') return /hình thành|khám phá|tìm hiểu/i.test(nm);
              if (slotKey === 'practice') return /luyện tập|thực hành/i.test(nm);
              return /vận dụng|trải nghiệm|củng cố/i.test(nm);
            });
            if (matchIdx >= 0) {
              nextOrdered[matchIdx] = {
                ...nextOrdered[matchIdx],
                name: nextName,
                time: nextTime,
                goal: nextGoal,
                procedure: nextProc,
              };
            }
          }
          const baseSlotAct = p.activities?.[slotKey] || prev.activities[slotKey] || {
            name: nextName,
            time: nextTime,
            goal: nextGoal,
            procedure: nextProc,
            expectedOutput: nextOut,
          };
          return {
            ...p,
            orderedActivities: nextOrdered,
            activities: {
              ...p.activities,
              [slotKey]: {
                ...baseSlotAct,
                name: nextName,
                time: nextTime,
                goal: nextGoal,
                procedure: nextProc,
                expectedOutput: nextOut,
                questionsAndAnswers: nextQA,
                assessmentAndConsolidation: nextAssess,
              },
            },
          };
        });
      }

      const updatedActivities =
        targetPeriodIdx === activePreviewPeriodIndex
          ? {
              ...prev.activities,
              [slotKey]: {
                ...prev.activities[slotKey],
                name: nextName,
                time: nextTime,
                goal: nextGoal,
                procedure: nextProc,
                expectedOutput: nextOut,
                questionsAndAnswers: nextQA,
                assessmentAndConsolidation: nextAssess,
              },
            }
          : prev.activities;

      return deepNormalizeLessonPlan({
        ...prev,
        activities: updatedActivities,
        periods: updatedPeriods,
      });
    });
    setIsEditModalOpen(false);
    setEditingActivityKey(null);
    setEditingOrderedIndex(null);
    setEditingPeriodIndex(null);
  };

  // Open Rewrite Modal
  const handleOpenRewriteModal = (
    activityKey: 'warmup' | 'exploration' | 'practice' | 'application',
    orderedIdx?: number,
    periodIdx?: number
  ) => {
    if (isLocked) {
      alert('Kế hoạch bài dạy đang bị KHÓA.');
      return;
    }
    setRewriteActivityKey(activityKey);
    setRewriteOrderedIndex(typeof orderedIdx === 'number' ? orderedIdx : null);
    setRewritePeriodIndex(typeof periodIdx === 'number' ? periodIdx : activePreviewPeriodIndex);
    setRewriteUserPrompt('Làm cho hoạt động sinh động hơn, tăng tính tương tác nhóm và tích hợp trò chơi.');
    setIsRewriteModalOpen(true);
  };

  // Execute AI Rewrite for single activity
  const handleExecuteRewrite = async () => {
    setIsRewriting(true);
    try {
      const targetPeriodIdx = rewritePeriodIndex !== null ? rewritePeriodIndex : activePreviewPeriodIndex;
      const targetPeriodObj = currentPlan.periods?.[targetPeriodIdx];
      const orderedAct =
        rewriteOrderedIndex !== null
          ? targetPeriodObj?.orderedActivities?.[rewriteOrderedIndex]
          : undefined;
      const act = orderedAct || targetPeriodObj?.activities?.[rewriteActivityKey] || currentPlan.activities[rewriteActivityKey];
      if (!act) {
        setIsRewriting(false);
        return;
      }
      const siblingActivitiesSummary =
        Array.isArray(targetPeriodObj?.orderedActivities) && targetPeriodObj!.orderedActivities!.length > 0
          ? targetPeriodObj!
              .orderedActivities!.map((a, i) => `${i + 1}. ${a.name} (${a.time || '5 phút'})`)
              .join(' | ')
          : undefined;

      const res = await aiService.rewriteActivity({
        subject,
        grade,
        topic: currentPlan.title,
        textbook: currentPlan.textbook,
        activityKey: rewriteActivityKey,
        activityName: act.name,
        currentGoal: act.goal,
        currentProcedure: act.procedure,
        userPrompt: rewriteUserPrompt,
        currentPeriodIndex: targetPeriodIdx + 1,
        activityIndex: rewriteOrderedIndex !== null ? rewriteOrderedIndex + 1 : undefined,
        periodTitle: targetPeriodObj?.periodTitle || `TIẾT ${targetPeriodIdx + 1}`,
        siblingActivitiesSummary,
        targetTime: act.time || undefined,
        hdtnType: (currentPlan as any).hdtnType || hdtnSelectedType,
        hasHsktRequest: Boolean(currentPlan.hasHsktRequest),
      });

      if (res && res.activity) {
        const cleanAct = deepNormalizeLessonPlan(res.activity);
        setCurrentPlan((prev) => {
          const baseAct =
            (rewriteOrderedIndex !== null
              ? prev.periods?.[targetPeriodIdx]?.orderedActivities?.[rewriteOrderedIndex]
              : undefined) ||
            prev.periods?.[targetPeriodIdx]?.activities?.[rewriteActivityKey] ||
            prev.activities[rewriteActivityKey] ||
            act;
          const updatedAct = {
            ...baseAct,
            name: cleanAct.name || baseAct.name,
            time: cleanAct.time || baseAct.time,
            goal: cleanAct.goal || baseAct.goal,
            procedure: cleanAct.procedure || baseAct.procedure,
            expectedOutput: cleanAct.expectedOutput || (baseAct as any).expectedOutput,
            teacherActions: cleanAct.teacherActions,
            studentActions: cleanAct.studentActions,
            questionsAndAnswers: cleanAct.questionsAndAnswers,
            assessmentAndConsolidation: cleanAct.assessmentAndConsolidation,
          };
          const updatedActivities =
            targetPeriodIdx === activePreviewPeriodIndex
              ? {
                  ...prev.activities,
                  [rewriteActivityKey]: updatedAct,
                }
              : prev.activities;
          let updatedPeriods = prev.periods;
          if (prev.periods && prev.periods.length > 0 && targetPeriodIdx < prev.periods.length) {
            updatedPeriods = prev.periods.map((p, idx) => {
              if (idx !== targetPeriodIdx) return p;
              let nextOrdered = p.orderedActivities ? [...p.orderedActivities] : undefined;
              if (nextOrdered && rewriteOrderedIndex !== null && rewriteOrderedIndex >= 0 && rewriteOrderedIndex < nextOrdered.length) {
                nextOrdered[rewriteOrderedIndex] = {
                  ...nextOrdered[rewriteOrderedIndex],
                  name: updatedAct.name,
                  time: updatedAct.time,
                  goal: updatedAct.goal,
                  procedure: updatedAct.procedure,
                };
              } else if (nextOrdered && nextOrdered.length > 0) {
                const matchIdx = nextOrdered.findIndex((a) => {
                  const nm = String(a.name || '').toLowerCase();
                  if (rewriteActivityKey === 'warmup') return /mở đầu|khởi động/i.test(nm);
                  if (rewriteActivityKey === 'exploration') return /hình thành|khám phá|tìm hiểu/i.test(nm);
                  if (rewriteActivityKey === 'practice') return /luyện tập|thực hành/i.test(nm);
                  return /vận dụng|trải nghiệm|củng cố/i.test(nm);
                });
                if (matchIdx >= 0) {
                  nextOrdered[matchIdx] = {
                    ...nextOrdered[matchIdx],
                    name: updatedAct.name,
                    time: updatedAct.time,
                    goal: updatedAct.goal,
                    procedure: updatedAct.procedure,
                  };
                }
              }
              return {
                ...p,
                orderedActivities: nextOrdered,
                activities: {
                  ...p.activities,
                  [rewriteActivityKey]: updatedAct,
                },
              };
            });
          }
          return {
            ...prev,
            activities: updatedActivities,
            periods: updatedPeriods,
          };
        });
        setIsRewriteModalOpen(false);
        setRewriteOrderedIndex(null);
        setRewritePeriodIndex(null);
      }
    } catch (err: any) {
      alert(`Không thể viết lại hoạt động: ${err.message || 'Lỗi kết nối'}`);
    } finally {
      setIsRewriting(false);
    }
  };

  // Run full Vietnamese spelling & typography audit on the current lesson plan
  const runPlanSpellingAudit = () => {
    const allIssues: TypographyIssue[] = [];
    let totalWords = 0;

    const auditField = (text: string | undefined, location: string) => {
      if (!text || typeof text !== 'string') return;
      const res = auditVietnameseSpellingAndTypography(text, location);
      totalWords += res.totalWords;
      allIssues.push(...res.issues);
    };

    // 1. Title & Meta
    auditField(currentPlan.title, 'Tiêu đề bài học');
    auditField(currentPlan.digitalIntegrationNotes, 'Nội dung tích hợp giáo dục');
    auditField(currentPlan.postLessonReflection, 'Điều chỉnh sau bài dạy');

    // 2. Objectives
    currentPlan.objectives.specializedCompetence.forEach((c, i) => auditField(c, `Mục tiêu: Năng lực đặc thù #${i + 1}`));
    currentPlan.objectives.generalCompetence.forEach((c, i) => auditField(c, `Mục tiêu: Năng lực chung #${i + 1}`));
    currentPlan.objectives.qualities.forEach((q, i) => auditField(q, `Mục tiêu: Phẩm chất #${i + 1}`));

    // 3. Equipment
    currentPlan.teachingEquipment.teacher.forEach((e, i) => auditField(e, `Đồ dùng GV #${i + 1}`));
    currentPlan.teachingEquipment.students.forEach((e, i) => auditField(e, `Đồ dùng HS #${i + 1}`));

    // 4. Activities
    const actKeys: ('warmup' | 'exploration' | 'practice' | 'application')[] = [
      'warmup',
      'exploration',
      'practice',
      'application',
    ];
    actKeys.forEach((k) => {
      const act = currentPlan.activities[k];
      if (!act) return;
      auditField(act.name, `${act.name}: Tên hoạt động`);
      auditField(act.goal, `${act.name}: Mục tiêu`);
      auditField(act.procedure, `${act.name}: Cách tiến hành`);
      auditField(act.expectedOutput, `${act.name}: Dự kiến sản phẩm`);
      auditField(act.teacherActions, `${act.name}: Hoạt động GV`);
      auditField(act.studentActions, `${act.name}: Hoạt động HS`);
      auditField(act.questionsAndAnswers, `${act.name}: Câu hỏi & TL`);
      auditField(act.assessmentAndConsolidation, `${act.name}: Nhận xét đánh giá`);
      if (act.differentiatedQuestions) {
        act.differentiatedQuestions.supportLevel?.forEach((q, idx) => {
          auditField(q.question, `${act.name}: Câu hỏi phân hóa A #${idx + 1}`);
          auditField(q.expectedAnswer, `${act.name}: Câu trả lời phân hóa A #${idx + 1}`);
        });
        act.differentiatedQuestions.standardLevel?.forEach((q, idx) => {
          auditField(q.question, `${act.name}: Câu hỏi phân hóa B #${idx + 1}`);
          auditField(q.expectedAnswer, `${act.name}: Câu trả lời phân hóa B #${idx + 1}`);
        });
        act.differentiatedQuestions.advancedLevel?.forEach((q, idx) => {
          auditField(q.question, `${act.name}: Câu hỏi phân hóa C #${idx + 1}`);
          auditField(q.expectedAnswer, `${act.name}: Câu trả lời phân hóa C #${idx + 1}`);
        });
      }
      auditField(act.differentiatedSupport, `${act.name}: Hỗ trợ phân hóa`);
    });

    // 5. Real-life connection & student education
    const rlc = currentPlan.realLifeConnection || currentPlan.activities.application.realLifeConnection;
    if (rlc) {
      auditField(rlc.introTeacher, 'Liên hệ thực tế: Lời dẫn GV');
      auditField(rlc.connectionQuestion, 'Liên hệ thực tế: Câu hỏi');
      auditField(rlc.expectedAnswer, 'Liên hệ thực tế: Dự kiến trả lời');
      auditField(rlc.extendedQuestion, 'Liên hệ thực tế: Câu hỏi mở rộng');
      auditField(rlc.teacherFeedback, 'Liên hệ thực tế: Nhận xét giáo dục');
      auditField(rlc.appliedMission, 'Liên hệ thực tế: Nhiệm vụ vận dụng');
    }

    setSpellAuditResult({
      totalWords,
      totalIssues: allIssues.length,
      issues: allIssues,
      cleanText: '',
    });
    setResolvedIssueIds(new Set());
    setIsSpellModalOpen(true);
  };

  // Apply all corrections to lesson plan
  const handleApplyAllFixes = () => {
    const cleaned = deepNormalizeLessonPlan(currentPlan);
    setCurrentPlan(cleaned);
    if (spellAuditResult) {
      setResolvedIssueIds(new Set(spellAuditResult.issues.map((i) => i.id)));
    }
    setSpellCheckToast('Đã chuẩn hóa toàn bộ giáo án sang Unicode NFC và sửa triệt để dấu tiếng Việt!');
    setTimeout(() => setSpellCheckToast(null), 3000);
    setTimeout(() => {
      setSpellAuditResult((prev) => ({
        totalWords: prev?.totalWords || 1100,
        totalIssues: 0,
        issues: [],
        cleanText: '',
      }));
    }, 200);
  };

  // Fix a single detected issue in the lesson plan
  const handleFixSingleIssue = (issue: TypographyIssue) => {
    const replaceInString = (str: string | undefined): string | undefined => {
      if (!str || typeof str !== 'string' || !str.includes(issue.original)) return str;
      return str.split(issue.original).join(issue.suggested);
    };

    const updated: LessonPlan = {
      ...currentPlan,
      title: replaceInString(currentPlan.title) || currentPlan.title,
      digitalIntegrationNotes: replaceInString(currentPlan.digitalIntegrationNotes),
      postLessonReflection: replaceInString(currentPlan.postLessonReflection),
      objectives: {
        specializedCompetence: currentPlan.objectives.specializedCompetence.map((s) => replaceInString(s) || s),
        generalCompetence: currentPlan.objectives.generalCompetence.map((s) => replaceInString(s) || s),
        qualities: currentPlan.objectives.qualities.map((s) => replaceInString(s) || s),
      },
      teachingEquipment: {
        teacher: currentPlan.teachingEquipment.teacher.map((s) => replaceInString(s) || s),
        students: currentPlan.teachingEquipment.students.map((s) => replaceInString(s) || s),
      },
      activities: {
        warmup: {
          ...currentPlan.activities.warmup,
          name: replaceInString(currentPlan.activities.warmup.name) || currentPlan.activities.warmup.name,
          goal: replaceInString(currentPlan.activities.warmup.goal) || currentPlan.activities.warmup.goal,
          procedure: replaceInString(currentPlan.activities.warmup.procedure) || currentPlan.activities.warmup.procedure,
          expectedOutput: replaceInString(currentPlan.activities.warmup.expectedOutput) || currentPlan.activities.warmup.expectedOutput,
          questionsAndAnswers: replaceInString(currentPlan.activities.warmup.questionsAndAnswers),
          assessmentAndConsolidation: replaceInString(currentPlan.activities.warmup.assessmentAndConsolidation),
        },
        ...(currentPlan.activities.exploration ? {
          exploration: {
            ...currentPlan.activities.exploration,
            name: replaceInString(currentPlan.activities.exploration.name) || currentPlan.activities.exploration.name,
            goal: replaceInString(currentPlan.activities.exploration.goal) || currentPlan.activities.exploration.goal,
            procedure: replaceInString(currentPlan.activities.exploration.procedure) || currentPlan.activities.exploration.procedure,
            expectedOutput: replaceInString(currentPlan.activities.exploration.expectedOutput) || currentPlan.activities.exploration.expectedOutput,
            questionsAndAnswers: replaceInString(currentPlan.activities.exploration.questionsAndAnswers),
            assessmentAndConsolidation: replaceInString(currentPlan.activities.exploration.assessmentAndConsolidation),
          },
        } : {}),
        practice: {
          ...currentPlan.activities.practice,
          name: replaceInString(currentPlan.activities.practice.name) || currentPlan.activities.practice.name,
          goal: replaceInString(currentPlan.activities.practice.goal) || currentPlan.activities.practice.goal,
          procedure: replaceInString(currentPlan.activities.practice.procedure) || currentPlan.activities.practice.procedure,
          expectedOutput: replaceInString(currentPlan.activities.practice.expectedOutput) || currentPlan.activities.practice.expectedOutput,
          questionsAndAnswers: replaceInString(currentPlan.activities.practice.questionsAndAnswers),
          assessmentAndConsolidation: replaceInString(currentPlan.activities.practice.assessmentAndConsolidation),
        },
        application: {
          ...currentPlan.activities.application,
          name: replaceInString(currentPlan.activities.application.name) || currentPlan.activities.application.name,
          goal: replaceInString(currentPlan.activities.application.goal) || currentPlan.activities.application.goal,
          procedure: replaceInString(currentPlan.activities.application.procedure) || currentPlan.activities.application.procedure,
          expectedOutput: replaceInString(currentPlan.activities.application.expectedOutput) || currentPlan.activities.application.expectedOutput,
          questionsAndAnswers: replaceInString(currentPlan.activities.application.questionsAndAnswers),
          assessmentAndConsolidation: replaceInString(currentPlan.activities.application.assessmentAndConsolidation),
        },
      },
    };

    setCurrentPlan(updated);
    setResolvedIssueIds((prev) => new Set([...prev, issue.id]));
  };

  // Toggle Lock
  const handleToggleLock = () => {
    const nextState = !isLocked;
    setIsLocked(nextState);
    setCurrentPlan((prev) => ({ ...prev, isLocked: nextState }));
  };

  // Execute AI Chatbot Plan Creation or Multi-Section Patching directly on A4 LessonPlan
  const handleApplyChatAction = (payload: AssistantExecutionPayload): string | null => {
    if (isLocked) return null;

    const undoToken = `undo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    assistantUndoSnapshotsRef.current[undoToken] = {
      plan: JSON.parse(JSON.stringify(currentPlan)),
      customIntegrationText,
      topic,
    };

    const parseLines = (raw: string) =>
      raw
        .split('\n')
        .map((l) => l.replace(/^[-•+*]\s*/, '').trim())
        .filter(Boolean);

    if (payload.actionMode === 'create_full_plan' && payload.fullPlan) {
      const fp = payload.fullPlan;
      const nextGrade = (fp.grade && fp.grade >= 1 && fp.grade <= 5 ? fp.grade : grade) as GradeLevel;
      const nextSubject = (fp.subject?.trim() || subject) as Subject;
      const nextWeek = fp.week && fp.week > 0 ? fp.week : week;
      const nextDuration = fp.duration?.trim() || duration;
      const nextTitle = normalizeVietnameseText(fp.title.trim() || topic.trim() || `Bài dạy ${nextSubject} Lớp ${nextGrade}`);

      if (!topic.trim() || topic.trim() !== nextTitle) {
        setTopic(nextTitle);
      }
      if (fp.grade && fp.grade >= 1 && fp.grade <= 5 && fp.grade !== grade) {
        setGrade(nextGrade);
      }
      if (fp.subject?.trim() && fp.subject !== subject) {
        setSubject(nextSubject);
      }
      if (fp.week && fp.week > 0 && fp.week !== week) {
        setWeek(nextWeek);
      }

      const integrationText =
        payload.integrationSummaryTag?.trim() ||
        fp.digitalIntegrationNotes?.trim() ||
        customIntegrationText;
      if (integrationText && integrationText !== customIntegrationText) {
        setCustomIntegrationText(normalizeVietnameseText(integrationText));
      }

      const mappedPeriods =
        Array.isArray(fp.periods) && fp.periods.length > 0
          ? fp.periods.map((p, idx) => {
              const pIdx = Number(p.periodIndex) || idx + 1;
              const ordered = Array.isArray(p.orderedActivities) ? p.orderedActivities : undefined;
              const fallbackWarmup = p.activities?.warmup || ordered?.[0] || fp.warmup;
              const fallbackExp = p.activities?.exploration || ordered?.[1] || fp.exploration || undefined;
              const fallbackPrac = p.activities?.practice || ordered?.[Math.min(2, (ordered?.length || 1) - 1)] || fp.practice;
              const fallbackApp = p.activities?.application || ordered?.[Math.max(0, (ordered?.length || 1) - 1)] || fp.application;
              return {
                periodIndex: pIdx,
                periodTitle: p.periodTitle || `TIẾT ${pIdx}`,
                duration: p.duration || '35 phút',
                orderedActivities: ordered,
                activities: {
                  warmup: fallbackWarmup,
                  exploration: fallbackExp,
                  practice: fallbackPrac,
                  application: fallbackApp,
                },
              };
            })
          : undefined;

      const hasHsktInChat = isHsktRequested([fp, payload.summaryLabel, fp.disabledStudents]);
      const combinedRawData = {
        id: `ai-chat-plan-${Date.now()}`,
        title: nextTitle,
        subject: nextSubject,
        grade: nextGrade,
        textbook,
        hasHsktRequest: hasHsktInChat || undefined,
        duration:
          mappedPeriods && mappedPeriods.length >= 2 && !/70|2\s*tiết/i.test(nextDuration)
            ? `${mappedPeriods.length} tiết (${mappedPeriods.length * 35} phút)`
            : nextDuration,
        schoolYear,
        schoolName,
        week: nextWeek,
        periodNumber,
        totalPeriods: mappedPeriods ? mappedPeriods.length : 1,
        currentPeriodIndex: 1,
        periodPPCT: periodPPCT || periodNumber,
        detailLevel,
        planStatus: 'approved' as const,
        isLocked: false,
        objectives: {
          specializedCompetence: fp.specializedCompetence,
          generalCompetence: fp.generalCompetence,
          qualities: fp.qualities,
          ...(hasHsktInChat && Array.isArray(fp.disabledStudents) && fp.disabledStudents.length > 0
            ? { disabledStudents: fp.disabledStudents }
            : {}),
        },
        teachingEquipment: {
          teacher: fp.equipmentTeacher,
          students: fp.equipmentStudents,
        },
        activities: {
          warmup: mappedPeriods?.[0]?.activities?.warmup || fp.warmup,
          exploration: mappedPeriods?.[0]?.activities?.exploration || fp.exploration || undefined,
          practice: mappedPeriods?.[0]?.activities?.practice || fp.practice,
          application: mappedPeriods?.[0]?.activities?.application || fp.application,
        },
        periods: mappedPeriods,
        digitalIntegrationNotes: integrationText || '',
        integrationInfo: integrationText
          ? {
              mode: 'teacher_request' as const,
              sourceLabel: 'Chatbot Trợ lý AI & Giáo viên',
              types: ['Tích hợp theo yêu cầu giáo viên'],
              content: integrationText,
              isApprovedByTeacher: true,
            }
          : undefined,
        attachedBookImages: currentPlan.attachedBookImages || [],
        postLessonReflection: '........................................................................................................................',
      };

      const normalized = deepNormalizeLessonPlan(normalizeLessonPlanData(combinedRawData));
      setActivePreviewPeriodIndex(0);
      setCurrentPlan(normalized);
      setPlanOrigin('ai');
      setSpellCheckToast(
        mappedPeriods && mappedPeriods.length >= 2
          ? `Đã soạn đủ ${mappedPeriods.length} tiết cho "${nextTitle}" lên bản xem trước A4!`
          : `Đã soạn & cập nhật "${nextTitle}" lên bản xem trước A4!`
      );
      setTimeout(() => setSpellCheckToast(null), 4000);
      return undoToken;
    }

    if (payload.actionMode === 'patch_sections' && Array.isArray(payload.operations) && payload.operations.length > 0) {
      if (payload.integrationSummaryTag?.trim()) {
        const tag = normalizeVietnameseText(payload.integrationSummaryTag.trim());
        setCustomIntegrationText((prev) =>
          prev?.trim() ? (prev.includes(tag) ? prev : `${prev.trim()}\n• ${tag}`) : tag
        );
      }

      setCurrentPlan((prev) => {
        let next: LessonPlan = {
          ...prev,
          title: prev.title?.trim() ? prev.title : (topic.trim() || `Kế hoạch bài dạy ${subject} Lớp ${grade}`),
          grade: prev.grade || grade,
          subject: prev.subject || subject,
          textbook: prev.textbook || textbook,
          week: prev.week || week,
          periodNumber: prev.periodNumber || periodNumber,
          duration: prev.duration || duration,
          hasHsktRequest: prev.hasHsktRequest,
          objectives: {
            specializedCompetence: [...(prev.objectives?.specializedCompetence || [])],
            generalCompetence: [...(prev.objectives?.generalCompetence || [])],
            qualities: [...(prev.objectives?.qualities || [])],
            ...(prev.objectives?.disabledStudents?.length
              ? { disabledStudents: [...prev.objectives.disabledStudents] }
              : {}),
          },
          teachingEquipment: {
            teacher: [...(prev.teachingEquipment?.teacher || [])],
            students: [...(prev.teachingEquipment?.students || [])],
          },
          activities: {
            ...prev.activities,
            warmup: { ...(prev.activities?.warmup || { name: 'Hoạt động 1: Khởi động', time: 'Khoảng 5 phút', goal: '', procedure: '', expectedOutput: '' }) },
            exploration: prev.activities?.exploration ? { ...prev.activities.exploration } : undefined,
            practice: { ...(prev.activities?.practice || { name: 'Hoạt động 3: Luyện tập', time: 'Khoảng 12 phút', goal: '', procedure: '', expectedOutput: '' }) },
            application: { ...(prev.activities?.application || { name: 'Hoạt động 4: Vận dụng', time: 'Khoảng 6 phút', goal: '', procedure: '', expectedOutput: '' }) },
          },
        };

        for (const op of payload.operations || []) {
          const clean = normalizeVietnameseText(op.content.trim());
          if (!clean) continue;

          if (op.target === 'meta_title') {
            next.title = clean;
            setTopic(clean);
            continue;
          }

          if (op.target === 'objectives_specialized') {
            const items = parseLines(clean);
            next.objectives.specializedCompetence =
              op.mode === 'replace' ? items : [...next.objectives.specializedCompetence, ...items];
            continue;
          }

          if (op.target === 'objectives_general') {
            const items = parseLines(clean);
            next.objectives.generalCompetence =
              op.mode === 'replace' ? items : [...next.objectives.generalCompetence, ...items];
            continue;
          }

          if (op.target === 'objectives_qualities') {
            const items = parseLines(clean);
            next.objectives.qualities =
              op.mode === 'replace' ? items : [...next.objectives.qualities, ...items];
            continue;
          }

          if (op.target === 'objectives_disabled') {
            const items = parseLines(clean).filter((it) => it.toLowerCase() !== 'không có');
            const updatedDis =
              op.mode === 'replace' ? items : [...(next.objectives.disabledStudents || []), ...items];
            next.objectives.disabledStudents = updatedDis.length > 0 ? updatedDis : undefined;
            next.hasHsktRequest = updatedDis.length > 0;
            continue;
          }

          if (isHsktRequested(clean)) {
            next.hasHsktRequest = true;
          }

          if (op.target === 'equipment_teacher') {
            const items = parseLines(clean);
            next.teachingEquipment.teacher =
              op.mode === 'replace' ? items : [...next.teachingEquipment.teacher, ...items];
            continue;
          }

          if (op.target === 'equipment_students') {
            const items = parseLines(clean);
            next.teachingEquipment.students =
              op.mode === 'replace' ? items : [...next.teachingEquipment.students, ...items];
            continue;
          }

          if (op.target === 'integration_notes') {
            const merged =
              op.mode === 'replace' || !next.digitalIntegrationNotes?.trim()
                ? clean
                : `${next.digitalIntegrationNotes.trim()}\n• ${clean}`;
            next.digitalIntegrationNotes = merged;
            next.integrationInfo = {
              mode: 'teacher_request',
              sourceLabel: 'Tích hợp qua Chatbot Trợ lý AI',
              types: ['Tích hợp theo yêu cầu giáo viên'],
              content: merged,
              isApprovedByTeacher: true,
            };
            continue;
          }

          if (op.target === 'reflection') {
            next.postLessonReflection =
              op.mode === 'replace' || !next.postLessonReflection?.trim()
                ? clean
                : `${next.postLessonReflection.trim()}\n${clean}`;
            continue;
          }

          // Activities: warmup, exploration, practice, application
          const actKey = op.target as 'warmup' | 'exploration' | 'practice' | 'application';
          const defaultNames: Record<string, string> = {
            warmup: 'Hoạt động 1: Khởi động',
            exploration: 'Hoạt động 2: Khám phá',
            practice: 'Hoạt động 3: Luyện tập',
            application: 'Hoạt động 4: Vận dụng',
          };
          const existingAct = next.activities[actKey] || {
            name: defaultNames[actKey],
            time: 'Khoảng 5–10 phút',
            goal: 'Thực hiện mục tiêu hoạt động.',
            procedure: '',
            expectedOutput: '',
          };

          const existingProcTrimmed = String(existingAct.procedure || '').trim();
          let updatedProcedure =
            op.mode === 'replace' || !existingProcTrimmed
              ? clean
              : `${existingProcTrimmed}\n${clean}`;

          // Bảo vệ: Nếu cập nhật vào Hoạt động Luyện tập mà nội dung mới chỉ viết riêng 1 bài tập (VD: Bài 4 - Trò chơi Bắn tên)
          // trong khi giáo án đã có Bài 1, Bài 2..., chỉ thay thế đúng bài tập đó hoặc nối thêm, không làm mất các bài khác.
          if (
            actKey === 'practice' &&
            op.mode === 'replace' &&
            existingProcTrimmed &&
            /(?:^|\n)\s*\*?\s*Bài(?:\s*tập)?\s*1\b/i.test(existingProcTrimmed) &&
            !/(?:^|\n)\s*\*?\s*Bài(?:\s*tập)?\s*1\b/i.test(clean)
          ) {
            const targetExNum = clean.match(/Bài(?:\s*tập)?\s*(\d+)/i)?.[1];
            if (targetExNum) {
              const exRegex = new RegExp(
                `((?:^|\\n)\\s*\\*?\\s*Bài(?:\\s*tập)?\\s*${targetExNum}\\b[\\s\\S]*?)(?=\\n\\s*\\*?\\s*(?:Bài(?:\\s*tập)?\\s*\\d+|Trò chơi)|$)`,
                'i'
              );
              if (exRegex.test(existingProcTrimmed)) {
                updatedProcedure = existingProcTrimmed.replace(exRegex, `\n${clean}`).trim();
              } else {
                updatedProcedure = `${existingProcTrimmed}\n${clean}`;
              }
            } else {
              updatedProcedure = `${existingProcTrimmed}\n${clean}`;
            }
          }

          const isValidMajorActName = (candidate?: string): boolean => {
            const c = String(candidate || '').trim();
            if (!c) return false;
            if (actKey === 'practice') return /luyện tập|thực hành|củng cố/i.test(c) || !/trò chơi|bài\s*\d+|bài tập/i.test(c);
            if (actKey === 'exploration') return /khám phá|hình thành|kiến thức|tìm hiểu/i.test(c) || !/trò chơi|bài\s*\d+|bài tập/i.test(c);
            if (actKey === 'application') return /vận dụng|trải nghiệm|củng cố/i.test(c) || !/bài\s*\d+|bài tập/i.test(c);
            return true;
          };
          const candTime = op.activityTime ? normalizeVietnameseText(op.activityTime) : existingAct.time;
          const candMins = String(candTime || '').match(/(\d+)/);
          const safeActTime =
            actKey === 'practice' && candMins && Number(candMins[1]) > 0 && Number(candMins[1]) < 10
              ? existingAct.time
              : candTime;

          const updatedAct = {
            ...existingAct,
            name: isValidMajorActName(op.activityName) ? normalizeVietnameseText(op.activityName!) : existingAct.name,
            time: safeActTime,
            goal: op.activityGoal ? normalizeVietnameseText(op.activityGoal) : existingAct.goal,
            procedure: updatedProcedure,
          };

          next.activities = {
            ...next.activities,
            [actKey]: updatedAct,
          };

          const explicitPeriodIdx =
            typeof op.periodIndex === 'number' && op.periodIndex >= 1
              ? op.periodIndex - 1
              : activePreviewPeriodIndex;

          if (next.periods && next.periods.length > 0 && explicitPeriodIdx >= 0 && explicitPeriodIdx < next.periods.length) {
            next.periods = next.periods.map((p, idx) => {
              if (idx !== explicitPeriodIdx) return p;
              let nextOrdered = p.orderedActivities ? [...p.orderedActivities] : undefined;
              if (nextOrdered && nextOrdered.length > 0) {
                let targetIdx = -1;
                const opNumMatch = (op.activityName || '').trim().match(/^(\d+(?:\.\d+)?)\./);
                if (opNumMatch) {
                  const prefix = `${opNumMatch[1]}.`;
                  targetIdx = nextOrdered.findIndex((a) => (a.name || '').trim().startsWith(prefix));
                }
                if (
                  targetIdx < 0 &&
                  typeof op.activityIndex === 'number' &&
                  op.activityIndex >= 1 &&
                  op.activityIndex <= nextOrdered.length
                ) {
                  targetIdx = op.activityIndex - 1;
                }
                if (targetIdx < 0) {
                  const matchRegex: Record<typeof actKey, RegExp> = {
                    warmup: /mở đầu|khởi động/i,
                    exploration: /hình thành|khám phá|nhận biết|viết vở/i,
                    practice: /luyện tập|thực hành|đọc câu|viết vở/i,
                    application: /củng cố|vận dụng|nói và nghe/i,
                  };
                  const matchIdx = nextOrdered.findIndex((a) => matchRegex[actKey].test(a.name || ''));
                  targetIdx =
                    matchIdx >= 0
                      ? matchIdx
                      : actKey === 'warmup'
                      ? 0
                      : actKey === 'exploration'
                      ? Math.min(1, nextOrdered.length - 1)
                      : actKey === 'application'
                      ? nextOrdered.length - 1
                      : Math.min(2, nextOrdered.length - 1);
                }
                nextOrdered[targetIdx] = {
                  ...nextOrdered[targetIdx],
                  name: op.activityName ? normalizeVietnameseText(op.activityName) : nextOrdered[targetIdx].name,
                  time: op.activityTime ? normalizeVietnameseText(op.activityTime) : nextOrdered[targetIdx].time,
                  goal: op.activityGoal ? normalizeVietnameseText(op.activityGoal) : nextOrdered[targetIdx].goal,
                  procedure:
                    op.mode === 'replace'
                      ? normalizeVietnameseText(op.content)
                      : `${nextOrdered[targetIdx].procedure || ''}\n${normalizeVietnameseText(op.content)}`.trim(),
                };
              }
              return {
                ...p,
                ...(actKey === 'warmup' ? { warmupProcedure: updatedProcedure, warmupGoal: updatedAct.goal, warmupTime: updatedAct.time } : {}),
                ...(actKey === 'exploration' ? { explorationProcedure: updatedProcedure, explorationGoal: updatedAct.goal, explorationTime: updatedAct.time } : {}),
                ...(actKey === 'practice' ? { practiceProcedure: updatedProcedure, practiceGoal: updatedAct.goal, practiceTime: updatedAct.time } : {}),
                ...(actKey === 'application' ? { applicationProcedure: updatedProcedure, applicationGoal: updatedAct.goal, applicationTime: updatedAct.time } : {}),
                activities: {
                  ...p.activities,
                  [actKey]: updatedAct,
                },
                orderedActivities: nextOrdered,
              };
            });
          }
        }

        return deepNormalizeLessonPlan(next);
      });
      setPlanOrigin('ai');

      setSpellCheckToast(`Đã cập nhật giáo án: ${payload.summaryLabel}`);
      setTimeout(() => setSpellCheckToast(null), 4000);
      return undoToken;
    }

    return null;
  };

  const handleUndoChatAction = (undoToken: string) => {
    const snap = assistantUndoSnapshotsRef.current[undoToken];
    if (!snap) return;
    setCurrentPlan(snap.plan);
    setCustomIntegrationText(snap.customIntegrationText);
    setTopic(snap.topic);
    delete assistantUndoSnapshotsRef.current[undoToken];
    setSpellCheckToast('Đã hoàn tác về trạng thái giáo án trước đó.');
    setTimeout(() => setSpellCheckToast(null), 3000);
  };

  const handleJumpToA4Preview = () => {
    const el = document.getElementById('a4-lesson-plan-preview-anchor');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAttachBookImages = (images: AttachedBookImage[]) => {
    if (isLocked || !images.length) return;
    setCurrentPlan((prev) => {
      const existing = prev.attachedBookImages || [];
      const existingIds = new Set(existing.map((img) => img.id));
      const newOnes = images.filter((img) => !existingIds.has(img.id));
      if (newOnes.length === 0) return prev;
      return {
        ...prev,
        attachedBookImages: [...existing, ...newOnes],
      };
    });
    setSpellCheckToast(`Đã gắn ${images.length} ảnh trang sách vào Kế hoạch bài dạy!`);
    setTimeout(() => setSpellCheckToast(null), 3500);
  };

  const handleUpdateBookImageMeta = (id: string, field: 'title' | 'caption', value: string) => {
    if (isLocked) return;
    setCurrentPlan((prev) => ({
      ...prev,
      attachedBookImages: (prev.attachedBookImages || []).map((img) =>
        img.id === id ? { ...img, [field]: value } : img
      ),
    }));
  };

  const handleRemoveBookImage = (id: string) => {
    if (isLocked) return;
    setCurrentPlan((prev) => ({
      ...prev,
      attachedBookImages: (prev.attachedBookImages || []).filter((img) => img.id !== id),
    }));
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto pb-16">
      {/* Main Grid: Config + Chatbot Left (5 cols) - Document Right (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Thông số Kế hoạch bài dạy -> Chatbot Trợ lý AI bên dưới */}
        <div className="lg:col-span-5 space-y-5 no-print">
        {/* Left Control Panel */}
        <div className="bg-[#fffef9]/95 backdrop-blur-xs rounded-2xl p-5 border border-[#cde6c4] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#e0f0d8] pb-3">
            <h3 className="font-bold text-sm text-[#14331d] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-700" />
              Thông số Kế hoạch bài dạy
            </h3>
          </div>

          {/* Row 1: Grade, Subject, Volume (Tập 1 / Tập 2) & Week */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Khối Lớp:</label>
              <select
                value={grade}
                onChange={(e) => {
                  const newGrade = Number(e.target.value) as GradeLevel;
                  setGrade(newGrade);
                }}
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 bg-white text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-medium"
              >
                <option value={1}>Lớp 1</option>
                <option value={2}>Lớp 2</option>
                <option value={3}>Lớp 3</option>
                <option value={4}>Lớp 4</option>
                <option value={5}>Lớp 5</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Môn học:</label>
              <select
                value={subject}
                onChange={(e) => {
                  const newSubj = e.target.value as Subject;
                  setSubject(newSubj);
                }}
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 bg-white text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Tập sách:</label>
              <select
                value={textbookVolume}
                onChange={(e) => {
                  const newVol = e.target.value as 'tap_1' | 'tap_2';
                  setTextbookVolume(newVol);
                }}
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 bg-white text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-medium"
              >
                <option value="tap_1">Tập 1</option>
                <option value="tap_2">Tập 2</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Tuần học:</label>
              <select
                value={week}
                onChange={(e) => {
                  const nextW = Number(e.target.value) || 1;
                  setWeek(nextW);
                }}
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 bg-white text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {Array.from({ length: 35 }, (_, i) => i + 1).map((wNum) => (
                  <option key={wNum} value={wNum}>
                    Tuần {wNum}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* HĐTN 3-Activity Type Selector */}
          {subject === 'Hoạt động trải nghiệm' && (
            <div className="bg-indigo-50/80 border border-indigo-200 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-indigo-900 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  Loại hình Hoạt động trải nghiệm (CV 2345 - Không chia cột):
                </label>
                <span className="text-[10px] font-bold text-indigo-700 bg-white px-2 py-0.5 rounded border border-indigo-200">
                  {hdtnSelectedType === 'all'
                    ? 'Đủ 3 tiết / tuần'
                    : hdtnSelectedType === 'shdc'
                    ? 'Tiết 1'
                    : hdtnSelectedType === 'hdgdtcd'
                    ? 'Tiết 2'
                    : 'Tiết 3'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setHdtnSelectedType('all');
                    setDuration('3 tiết (105 phút)');
                    setTotalPeriods(3);
                    setCurrentPeriodIndex(1);
                    setSelectedPeriodIndices([1, 2, 3]);
                    setTopic('Chủ đề: Hoạt động trải nghiệm (3 tiết)');
                  }}
                  className={`p-2 rounded-lg border font-bold text-center cursor-pointer transition-all ${
                    hdtnSelectedType === 'all'
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs ring-2 ring-indigo-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Cả 3 loại hình (3 tiết)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHdtnSelectedType('shdc');
                    setDuration('1 tiết (35 phút)');
                    setTotalPeriods(1);
                    setCurrentPeriodIndex(1);
                    setSelectedPeriodIndices([1]);
                    setPeriodNumber(1);
                    setTopic('Sinh hoạt dưới cờ');
                  }}
                  className={`p-2 rounded-lg border font-bold text-center cursor-pointer transition-all ${
                    hdtnSelectedType === 'shdc'
                      ? 'bg-sky-600 text-white border-sky-700 shadow-xs ring-2 ring-sky-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  1. Sinh hoạt dưới cờ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHdtnSelectedType('hdgdtcd');
                    setDuration('1 tiết (35 phút)');
                    setTotalPeriods(1);
                    setCurrentPeriodIndex(1);
                    setSelectedPeriodIndices([1]);
                    setPeriodNumber(2);
                    if (!topic.trim() || /^(?:sinh hoạt dưới cờ|sinh hoạt lớp|chủ đề:\s*hoạt động trải nghiệm.*|hđgd theo chủ đề)$/i.test(topic.trim())) {
                      setTopic(grade === 1 ? 'Bài 2: Những việc nên làm trong giờ học, giờ chơi' : 'HĐGD theo chủ đề');
                    }
                  }}
                  className={`p-2 rounded-lg border font-bold text-center cursor-pointer transition-all ${
                    hdtnSelectedType === 'hdgdtcd'
                      ? 'bg-purple-600 text-white border-purple-700 shadow-xs ring-2 ring-purple-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  2. HĐGD theo chủ đề
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHdtnSelectedType('shl');
                    setDuration('1 tiết (35 phút)');
                    setTotalPeriods(1);
                    setCurrentPeriodIndex(1);
                    setSelectedPeriodIndices([1]);
                    setPeriodNumber(3);
                    setTopic('Sinh hoạt lớp');
                  }}
                  className={`p-2 rounded-lg border font-bold text-center cursor-pointer transition-all ${
                    hdtnSelectedType === 'shl'
                      ? 'bg-amber-600 text-white border-amber-700 shadow-xs ring-2 ring-amber-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  3. Sinh hoạt lớp
                </button>
              </div>
            </div>
          )}

          {/* Row 4: Lesson Title & Period Number */}
          <div className="space-y-2">
            {showDetailedConfigAndSgkPanels && isTv1Tap2RuleActive(grade, subject, textbook, textbookVolume, week) && (
              <div className="p-3 bg-emerald-50/90 border border-emerald-300 rounded-xl text-emerald-950 flex items-start gap-2.5 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-extrabold text-emerald-900 flex items-center gap-2">
                    <span>TỰ ĐỘNG KÍCH HOẠT: {TV1_TAP2_RULE_CONFIG.ruleName}</span>
                    <span className="px-2 py-0.5 bg-emerald-700 text-white font-mono text-[10px] rounded-full font-extrabold">
                      TV1_TAP2_KNTT_KHBD
                    </span>
                  </div>
                  <p className="text-emerald-800 leading-relaxed">
                    • <strong>3 Dạng bài tự động nhận diện:</strong> Văn bản (A), Thơ (B), Ôn tập (C) bám sát SGK/SGV.
                    <br />
                    • <strong>Chia buổi & Tiết:</strong> 2 tiết = 1 buổi (Tiết 1+2), 4 tiết = 2 buổi (Buổi 1: Tiết 1+2, Buổi 2: Tiết 3+4).
                    <br />
                    • <strong>Quy cách xuất Word:</strong> Tiêu đề 3 dòng căn giữa, tinh gọn 60% lời văn, khổ A4 1 cột chuẩn CV2345 & TT27.
                  </p>
                </div>
              </div>
            )}

            {showDetailedConfigAndSgkPanels && isTv2RuleActive(grade, subject, textbook) && (
              <div className="p-3 bg-indigo-50/90 border border-indigo-300 rounded-xl text-indigo-950 flex items-start gap-2.5 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-extrabold text-indigo-900 flex items-center gap-2">
                    <span>TỰ ĐỘNG KÍCH HOẠT: {TV2_RULE_CONFIG.ruleName}</span>
                    <span className="px-2 py-0.5 bg-indigo-700 text-white font-mono text-[10px] rounded-full font-extrabold">
                      TV2_KNTT_KHBD
                    </span>
                  </div>
                  <p className="text-indigo-800 leading-relaxed">
                    • <strong>Tiết 1 Bài Đọc (3 hoạt động):</strong> Mở đầu (trò chơi đặt tên / hát múa dẫn vào tranh) → Hình thành kiến thức mới (đọc mẫu → từ khó/giải nghĩa → câu dài/đoạn hoặc dòng thơ/khổ thơ → đọc toàn bài) → Luyện tập thực hành (đọc toàn bài thi đua / trước lớp, HS nhận xét). Không bắt buộc Vận dụng.
                    <br />
                    • <strong>Tiết 2 Bài Đọc:</strong> Tìm hiểu bài phân hóa hình thức theo độ khó (câu dễ: cá nhân; vừa: nhóm đôi; khó: nhóm 3–4 hoặc trắc nghiệm/điền khuyết) → Luyện tập theo văn bản đọc (Học thuộc lòng &amp; Bài tập) → Vận dụng (tùy bài).
                    <br />
                    • <strong>Quy chuẩn sư phạm:</strong> Tiến trình chi tiết (- GV: ... / + HS: ...), không để "Dự kiến sản phẩm", cuối buổi có phần Điều chỉnh bài dạy kèm 2 hàng dấu chấm.
                  </p>
                </div>
              </div>
            )}

            {showDetailedConfigAndSgkPanels && isToan2RuleActive(grade, subject, textbook) && (
              <div className="p-3 bg-emerald-50/90 border border-emerald-300 rounded-xl text-emerald-950 flex items-start gap-2.5 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-extrabold text-emerald-900 flex items-center gap-2">
                    <span>TỰ ĐỘNG KÍCH HOẠT: {TOAN2_RULE_CONFIG.ruleName}</span>
                    <span className="px-2 py-0.5 bg-emerald-700 text-white font-mono text-[10px] rounded-full font-extrabold">
                      TOAN2_KNTT_KHBD
                    </span>
                  </div>
                  <p className="text-emerald-800 leading-relaxed">
                    • <strong>Cấu trúc 4 hoạt động chuẩn (35 phút/tiết):</strong> Hoạt động Mở đầu → Hoạt động Hình thành kiến thức mới (chỉ khi có kiến thức mới) → Hoạt động Luyện tập, thực hành (mỗi bài tập là 1 nhiệm vụ độc lập có câu <code>- GV chốt: ...</code> riêng) → Hoạt động Vận dụng, trải nghiệm (khi phù hợp).
                    <br />
                    • <strong>Kiểm soát thuật ngữ &amp; chuẩn Word:</strong> Chỉ dùng Tổng, Hiệu, Số hạng, Số bị trừ, Số trừ, Tích, Thừa số, Thương, Số bị chia, Số chia, Chu vi đúng tiến độ SGK; xuất Word A4 Times New Roman 13pt 1 cột, cuối bài có 1 mục <code>IV. ĐIỀU CHỈNH SAU BÀI DẠY</code>.
                  </p>
                </div>
              </div>
            )}

            {showDetailedConfigAndSgkPanels && isToan1RuleActive(grade, subject, textbook) && (
              <div className="p-3 bg-amber-50/90 border border-amber-300 rounded-xl text-amber-950 flex items-start gap-2.5 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1.5 flex-1">
                  <div className="font-extrabold text-amber-900 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>TỰ ĐỘNG KÍCH HOẠT: {TOAN1_RULE_CONFIG.ruleName}</span>
                      <span className="px-2 py-0.5 bg-amber-700 text-white font-mono text-[10px] rounded-full font-extrabold">
                        TOAN1_KNTT_KHBD
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsToan1ModalOpen(true)}
                      className="text-[11px] bg-amber-200/80 hover:bg-amber-300 text-amber-900 font-bold px-2 py-0.5 rounded cursor-pointer transition-colors"
                    >
                      Xem hướng dẫn 4 văn bản & AI
                    </button>
                  </div>
                  <p className="text-amber-800 leading-relaxed">
                    • <strong>Thời lượng GDPT 2018:</strong> 105 tiết/năm (3 tiết/tuần), 35 phút/tiết.
                    <br />
                    • <strong>Cấu trúc 4 hoạt động trực quan:</strong> Mở đầu ➔ Khám phá (thao tác que tính, khối lập phương, chấm tròn) ➔ Luyện tập thực hành (Bài 1, 2, 3) ➔ Vận dụng trải nghiệm.
                    <br />
                    • <strong>Tích hợp 4 trong 1:</strong> Trí tuệ nhân tạo (QĐ 3439/QĐ-BGDĐT tuần 26-33) + Năng lực số (TT 02/2025 & TT 18/2026) + GD Quốc phòng an ninh (TT 08/2024) + GD Địa phương Đồng Nai (5 chủ đề).
                    <br />
                    • <strong>Quy chuẩn sư phạm:</strong> Lời thoại đối thoại (- GV: ... / + HS: ...) xuống dòng riêng biệt, không có Dự kiến sản phẩm, cuối buổi in 2 hàng dấu chấm Điều chỉnh bài dạy.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700">Tên bài học:</label>
                {showDetailedConfigAndSgkPanels && grade === 1 && subject === 'Toán' && (
                  <button
                    type="button"
                    onClick={() => setIsToan1ModalOpen(true)}
                    className="text-[11px] text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ma trận Lồng ghép AI & 4 Công văn</span>
                  </button>
                )}
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={
                    grade === 2 && subject === 'Tiếng Việt'
                      ? 'VD: Bài 1: Tôi là học sinh lớp 2 hoặc Bài 1: Chuyện bốn mùa'
                      : subject === 'Toán'
                      ? 'VD: Bài 10: Phép cộng trong phạm vi 10'
                      : 'VD: Bài 1: A a hoặc Bài 11: i, k'
                  }
                  className="flex-1 text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 font-bold focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </div>

          {/* Row 4.5: Cấu trúc số tiết bài dạy & Mức độ chi tiết */}
          <div className="p-3.5 bg-gradient-to-br from-indigo-50/80 to-blue-50/80 rounded-xl border border-indigo-200 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-indigo-700" />
                Cấu trúc số tiết bài dạy
              </label>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                isVerifiedPeriodsSource
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}>
                {isVerifiedPeriodsSource ? '✓ Phụ lục 2 / SGV' : '⚠ GV tự xác định'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  Tổng số tiết của bài:
                </label>
                <select
                  value={totalPeriods}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setTotalPeriods(val);
                    if (val === 1) {
                      setScopeMode('single_period');
                      setCurrentPeriodIndex(1);
                      setSelectedPeriodIndices([1]);
                    } else if (currentPeriodIndex > val) {
                      setCurrentPeriodIndex(1);
                      setSelectedPeriodIndices([1]);
                    }
                  }}
                  className="w-full text-xs rounded-lg border border-slate-200 px-2.5 py-1.5 bg-white text-slate-800 font-medium"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} tiết
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  Hình thức soạn:
                </label>
                <select
                  value={scopeMode}
                  onChange={(e) => {
                    const newMode = e.target.value as any;
                    setScopeMode(newMode);
                    if (newMode === 'all_periods') {
                      setSelectedPeriodIndices(Array.from({ length: totalPeriods }, (_, i) => i + 1));
                      setDuration(`${totalPeriods} tiết (${totalPeriods * 35} phút)`);
                    } else if (newMode === 'single_period') {
                      setSelectedPeriodIndices([currentPeriodIndex]);
                      setDuration('1 tiết (35 phút)');
                    }
                  }}
                  className="w-full text-xs rounded-lg border border-slate-200 px-2.5 py-1.5 bg-white text-slate-800 font-medium"
                >
                  <option value="single_period">A. Soạn riêng một tiết</option>
                  {totalPeriods > 1 && (
                    <>
                      <option value="selected_periods">B. Soạn một số tiết được chọn</option>
                      <option value="all_periods">C. Soạn toàn bộ bài ({totalPeriods} tiết)</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* CHỌN TIẾT CẦN SOẠN (Interactive Chip Picker) */}
            <div className="pt-2 border-t border-indigo-100 space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-700 block">
                Chọn tiết cần soạn:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: totalPeriods }, (_, i) => i + 1).map((pIndex) => {
                  const isSelected =
                    scopeMode === 'all_periods' ||
                    selectedPeriodIndices.includes(pIndex);

                  return (
                    <button
                      key={pIndex}
                      type="button"
                      onClick={() => {
                        if (scopeMode === 'single_period') {
                          setCurrentPeriodIndex(pIndex);
                          setSelectedPeriodIndices([pIndex]);
                          setDuration('1 tiết (35 phút)');
                          const meta = periodListMeta.find((m) => Number(m.periodIndex) === pIndex);
                          if (meta && meta.periodPPCT) {
                            setPeriodPPCT(meta.periodPPCT);
                            if (!isNaN(Number(meta.periodPPCT))) {
                              setPeriodNumber(Number(meta.periodPPCT));
                            }
                          }
                        } else if (scopeMode === 'selected_periods') {
                          let nextSelected = selectedPeriodIndices;
                          if (selectedPeriodIndices.includes(pIndex)) {
                            if (selectedPeriodIndices.length > 1) {
                              nextSelected = selectedPeriodIndices.filter((idx) => idx !== pIndex);
                            }
                          } else {
                            nextSelected = [...selectedPeriodIndices, pIndex].sort((a, b) => a - b);
                          }
                          setSelectedPeriodIndices(nextSelected);
                          setCurrentPeriodIndex(nextSelected.includes(pIndex) ? pIndex : nextSelected[0]);
                          setDuration(`${nextSelected.length} tiết (${nextSelected.length * 35} phút)`);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Tiết {pIndex}
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-slate-600 font-medium">
                {scopeMode === 'single_period' && `Đang chọn: Tiết thứ ${currentPeriodIndex}/${totalPeriods} trong bài.`}
                {scopeMode === 'selected_periods' && `Đang chọn: ${selectedPeriodIndices.map((i) => `Tiết ${i}`).join(', ')}.`}
                {scopeMode === 'all_periods' && `Đã tự động chọn toàn bộ ${totalPeriods} tiết của bài.`}
              </p>
            </div>

            {/* NỘI DUNG DẠY HỌC THEO TỪNG TIẾT (ẩn mặc định để giao diện gọn gàng) */}
            {showDetailedConfigAndSgkPanels && (
            <div className="pt-2 border-t border-indigo-100 space-y-2">
              <label className="text-[11px] font-bold text-indigo-950 flex items-center justify-between">
                <span>NỘI DUNG DẠY HỌC THEO TỪNG TIẾT ({totalPeriods} TIẾT)</span>
                <span className="text-[10px] text-slate-500 font-normal">Tự do hiệu chỉnh</span>
              </label>

              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {Array.from({ length: totalPeriods }, (_, i) => i + 1).map((pIdx) => {
                  const meta = periodListMeta.find((m) => Number(m.periodIndex) === pIdx) || {
                    periodIndex: pIdx,
                    periodPPCT: pIdx,
                    title: `Tiết ${pIdx}: Nội dung bài dạy tiết ${pIdx}`,
                    duration: '35 phút',
                  };

                  const isCurrentScope =
                    scopeMode === 'all_periods' ||
                    selectedPeriodIndices.includes(pIdx);

                  return (
                    <div
                      key={pIdx}
                      className={`p-2 rounded-lg border text-xs space-y-1 transition-all ${
                        isCurrentScope
                          ? 'bg-indigo-50/70 border-indigo-200 shadow-2xs'
                          : 'bg-slate-50/50 border-slate-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-bold text-indigo-900 text-[11px] shrink-0">
                          Tiết {pIdx}/{totalPeriods}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium shrink-0">
                          35 phút
                        </span>
                      </div>

                      <div>
                        <input
                          type="text"
                          value={meta.title || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPeriodListMeta((prev) => {
                              const filtered = prev.filter((item) => Number(item.periodIndex) !== pIdx);
                              return [...filtered, { ...meta, title: val }].sort((a, b) => a.periodIndex - b.periodIndex);
                            });
                          }}
                          placeholder={`Nhập tên nội dung Tiết ${pIdx}...`}
                          className="w-full text-xs rounded border border-slate-200 px-2 py-1 bg-white text-slate-800 font-medium"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            {/* Mức độ chi tiết (ẩn mặc định theo yêu cầu tinh gọn) */}
            {showDetailedConfigAndSgkPanels && (
            <div className="pt-2 border-t border-indigo-100">
              <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                Mức độ chi tiết sư phạm:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setDetailLevel('basic')}
                  className={`px-2 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    detailLevel === 'basic'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Cơ bản
                </button>
                <button
                  type="button"
                  onClick={() => setDetailLevel('detailed')}
                  className={`px-2 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    detailLevel === 'detailed'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Chi tiết
                </button>
                <button
                  type="button"
                  onClick={() => setDetailLevel('deep')}
                  className={`px-2 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    detailLevel === 'deep'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Chuyên sâu ★
                </button>
              </div>
            </div>
            )}
          </div>

          {showDetailedConfigAndSgkPanels && (
          <>
          {/* Row 5: Duration & Subject Pedagogical Template */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Thời lượng:</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="VD: 1 tiết (35 phút)"
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-800 font-medium focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Mẫu tiến trình môn:</label>
              <select
                value={subjectTemplate}
                onChange={(e) => setSubjectTemplate(e.target.value)}
                className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 bg-white text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-medium"
              >
                <option value="Toán - Khám phá công thức & Luyện tập">Toán (Trực quan & Bài tập SGK)</option>
                <option value="Tiếng Việt - Đọc hiểu / Luyện từ và câu">Tiếng Việt (Đọc / Viết / Từ câu)</option>
                <option value="Khoa học - Thí nghiệm & Khám phá">Khoa học / TNXH (Quan sát thực tế)</option>
                <option value="Lịch sử & Địa lí - Tư liệu & Bản đồ">Lịch sử - Địa lí (Lược đồ, tư liệu)</option>
                <option value="Đạo đức - Xử lý tình huống & Chuẩn mực">Đạo đức (Tình huống & Thói quen)</option>
                <option value="Tin học & Công nghệ - Thao tác thiết bị">Tin học - Công nghệ (Thực hành số)</option>
                <option value="Hoạt động trải nghiệm - Rèn kỹ năng sống">Hoạt động trải nghiệm (Kỹ năng)</option>
              </select>
            </div>
          </div>

          {/* INTEGRATION SECTION: 3 MODES & 10 CATEGORIES */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                Tích hợp Nội dung Giáo dục (3 Chế độ)
              </span>
              <span className="text-[10px] text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded font-bold">
                Quyền chủ động của GV
              </span>
            </div>

            {/* Mode selection buttons */}
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setIntegrationMode('auto_plan')}
                className={`py-1.5 px-2 rounded-lg font-bold border transition-all text-center cursor-pointer ${
                  integrationMode === 'auto_plan'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                1. Theo Phụ lục 2
              </button>
              <button
                type="button"
                onClick={() => setIntegrationMode('teacher_request')}
                className={`py-1.5 px-2 rounded-lg font-bold border transition-all text-center cursor-pointer ${
                  integrationMode === 'teacher_request'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                2. GV chủ động yêu cầu
              </button>
              <button
                type="button"
                onClick={() => setIntegrationMode('ai_suggest')}
                className={`py-1.5 px-2 rounded-lg font-bold border transition-all text-center cursor-pointer ${
                  integrationMode === 'ai_suggest'
                    ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                3. AI đề xuất gợi ý
              </button>
            </div>

            {/* 10 Checkboxes for categories */}
            <div>
              <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                Lĩnh vực tích hợp (Chọn theo nhu cầu bài dạy):
              </label>
              <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-1">
                {INTEGRATION_CATEGORIES.map((cat) => {
                  const isChecked = selectedIntegrationCats.includes(cat.id);
                  return (
                    <label
                      key={cat.id}
                      className={`text-[11px] p-1.5 rounded-lg border flex items-center gap-1.5 cursor-pointer transition-all ${
                        isChecked ? cat.color + ' font-semibold' : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedIntegrationCats([...selectedIntegrationCats, cat.id]);
                          } else {
                            setSelectedIntegrationCats(selectedIntegrationCats.filter((id) => id !== cat.id));
                          }
                        }}
                        className="rounded text-blue-600 focus:ring-0 w-3.5 h-3.5"
                      />
                      <span className="line-clamp-1">{cat.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Verbatim Integration Content Textarea */}
            <div>
              <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                Chi tiết nội dung lồng ghép / yêu cầu của giáo viên:
              </label>
              <textarea
                rows={2}
                value={customIntegrationText}
                onChange={(e) => setCustomIntegrationText(e.target.value)}
                placeholder="Nhập nội dung tích hợp nguyên văn hoặc hướng dẫn cụ thể..."
                className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-800 bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Teacher Approval Checkbox for Extra Content */}
            <div className="flex items-center gap-2 pt-1 border-t border-slate-200">
              <input
                type="checkbox"
                id="approveIntegration"
                checked={isIntegrationTeacherApproved}
                onChange={(e) => setIsIntegrationTeacherApproved(e.target.checked)}
                className="rounded text-indigo-600 w-4 h-4"
              />
              <label htmlFor="approveIntegration" className="text-[11px] text-slate-700 cursor-pointer">
                <strong>Giáo viên xác nhận & phê duyệt</strong> nội dung lồng ghép này cho bài dạy.
              </label>
            </div>
          </div>

          {/* Pedagogical Notes */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Yêu cầu sư phạm bổ sung (Đồ dùng, phương pháp, học sinh):
            </label>
            <textarea
              rows={2}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="VD: Dùng que tính cho HS yếu, rèn kỹ năng hợp tác nhóm đôi..."
              className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>
          </>
          )}

        </div>

        {/* Interactive AI Teacher Assistant positioned right below Thông số Kế hoạch bài dạy */}
        <TeacherAiAssistant
          grade={grade}
          subject={subject}
          textbook={textbook}
          volume={textbookVolume}
          week={week}
          periodNumber={periodNumber}
          duration={duration}
          topic={topic}
          hasExistingPlan={Boolean(currentPlan.title?.trim())}
          currentObjectives={currentPlan.objectives?.specializedCompetence || []}
          currentGeneralObjectives={currentPlan.objectives?.generalCompetence || []}
          currentQualities={currentPlan.objectives?.qualities || []}
          currentEquipment={currentPlan.teachingEquipment || { teacher: [], students: [] }}
          currentIntegration={customIntegrationText}
          activitySummary={{
            warmup: currentPlan.activities.warmup?.procedure || '',
            exploration: currentPlan.activities.exploration?.procedure || '',
            practice: currentPlan.activities.practice?.procedure || '',
            application: currentPlan.activities.application?.procedure || '',
          }}
          isLocked={isLocked}
          currentPeriodIndex={currentPeriodIndex}
          totalPeriods={totalPeriods}
          selectedPeriodIndices={selectedPeriodIndices}
          hdtnType={subject === 'Hoạt động trải nghiệm' ? hdtnSelectedType : undefined}
          onApplyChatAction={handleApplyChatAction}
          onUndoChatAction={handleUndoChatAction}
          onAttachBookImages={handleAttachBookImages}
          onExportWord={handleExportWord}
          onJumpToPreview={handleJumpToA4Preview}
          onUserInstructionsChange={setChatbotInstructions}
          onCustomRulesChange={setChatbotCustomRules}
          onAppliedOperationsChange={setChatbotOperations}
          onUploadedFilesChange={setChatbotUploadedFiles}
        />

        </div>

        {/* Right Preview Panel: Structured CV 2345 Document */}
        <div id="a4-lesson-plan-preview-anchor" className="lg:col-span-7 space-y-3">
          {/* Action Toolbar */}
          <div className="bg-[#fffef9]/95 backdrop-blur-xs p-3 rounded-xl border border-[#cde6c4] flex flex-wrap items-center justify-between gap-2 shadow-sm no-print">
            {showDetailedConfigAndSgkPanels && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-800">Trạng thái:</span>
              <span
                className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                  isLocked
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                }`}
              >
                {isLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                {isLocked ? 'Đã khóa nội dung' : 'Đang mở chỉnh sửa'}
              </span>

              <span className="text-[11px] px-2.5 py-0.5 rounded-full font-bold bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-blue-600" />
                Unicode NFC chuẩn
              </span>

              <button
                type="button"
                onClick={handleToggleLock}
                className="px-2 py-1 text-[11px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded border border-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                title={isLocked ? 'Bấm để mở khóa' : 'Bấm để khóa nội dung đã duyệt'}
              >
                {isLocked ? <Unlock className="w-3.5 h-3.5 text-blue-600" /> : <Lock className="w-3.5 h-3.5 text-amber-600" />}
                {isLocked ? 'Mở khóa' : 'Khóa bài'}
              </button>
            </div>
            )}

            <div className="flex items-center justify-between w-full gap-2 flex-wrap">
              <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-700" />
                <span>Bản xem trước Kế hoạch bài dạy (A4)</span>
              </span>

              <div className="flex items-center gap-2 flex-wrap ml-auto">
                {showDetailedConfigAndSgkPanels && (
                <>
                <button
                  type="button"
                  onClick={() => {
                    setIsDiagnosticModalOpen(true);
                    runSystemDiagnostics();
                  }}
                  className="px-2.5 py-1.5 text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-300 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  title="Kiểm tra hệ thống chẩn đoán 6 bước: Backend, Gemini API, SGK & Engine"
                >
                  <Wrench className="w-3.5 h-3.5 text-teal-700" />
                  Kiểm tra hệ thống
                </button>

                <button
                  type="button"
                  onClick={() => setIsQualityAuditModalOpen(true)}
                  className="px-3 py-1.5 text-xs font-bold text-emerald-950 bg-emerald-100/80 hover:bg-emerald-200 border border-emerald-400 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  title="Hệ thống kiểm định chất lượng 8 giai đoạn: Đối chiếu SGK, kiểm tra âm vần, mục tiêu, trình tự bài học, xuất Word"
                >
                  <ClipboardCheck className="w-4 h-4 text-emerald-700" />
                  <span className="font-extrabold">Kiểm tra kế hoạch bài dạy</span>
                </button>

                <button
                  type="button"
                  onClick={runPlanSpellingAudit}
                  className="px-2.5 py-1.5 text-xs font-bold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  title="Quét chính tả tiếng Việt, phát hiện dấu rời (ˆ, ´, ˋ...), ký tự lạ và chuẩn hóa định dạng"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                  Kiểm tra chính tả & Định dạng
                </button>

                <button
                  type="button"
                  onClick={handleSaveToStorage}
                  className="px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                  title="Lưu vào kho cá nhân"
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Save className="w-3.5 h-3.5" />}
                  {savedSuccess ? 'Đã lưu' : 'Lưu máy'}
                </button>
                </>
                )}

                <button
                  type="button"
                  disabled={!currentPlan.title?.trim()}
                  onClick={handleExportWord}
                  className="px-2.5 py-1.5 text-xs font-bold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg flex items-center gap-1 transition-colors cursor-pointer shadow-xs disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
                  title="Xuất file Word A4 dọc, Times New Roman 13pt, lề chuẩn"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-700" />
                  Xuất Word (A4 chuẩn)
                </button>
              </div>
            </div>
          </div>

          {/* Toast Notification Banner */}
          {spellCheckToast && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs flex items-center gap-2 shadow-xs transition-all animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold">{spellCheckToast}</span>
            </div>
          )}

          {/* Verified Source Citation Banner */}
          {selectedSourceMeta && (
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs flex items-center justify-between gap-3 text-blue-950">
              <div className="flex items-center gap-2">
                <BookmarkCheck className="w-4 h-4 text-blue-700 shrink-0" />
                <div>
                  <strong className="text-blue-900">Nguồn trích xuất Phụ lục 2:</strong> {selectedSourceMeta.documentName} ({selectedSourceMeta.sourceLocation}) &bull; Người duyệt: <strong>{selectedSourceMeta.approvedBy}</strong>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded font-bold shrink-0">
                Đã thẩm định
              </span>
            </div>
          )}

          {/* Rendered Document Sheet (A4 Vertical Layout, No Columns) */}
          {!currentPlan.title?.trim() ? (
            <div className="bg-white/95 rounded-2xl p-8 sm:p-12 border border-[#cde6c4] shadow-sm text-center space-y-4 min-h-[380px] flex flex-col items-center justify-center no-print">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#14331d]">
                Chưa có nội dung Kế hoạch bài dạy
              </h3>
              <p className="text-xs sm:text-sm text-emerald-900/75 max-w-md leading-relaxed">
                Hãy chọn Khối lớp, Môn học rồi trò chuyện trực tiếp hoặc tải ảnh trang sách / PDF / Word / Video (bấm dấu{' '}
                <strong className="text-emerald-800">+</strong>, <strong className="text-emerald-800">Ctrl+V</strong> hoặc kéo thả) ngay trong khung{' '}
                <strong className="text-emerald-800">Chatbot Trợ lý soạn Giáo án</strong> bên trái để tạo và chỉnh sửa Kế hoạch bài dạy tại đây.
              </p>
              {currentPlan.attachedBookImages && currentPlan.attachedBookImages.length > 0 && (
                <div className="w-full pt-4 border-t border-emerald-100 text-left space-y-3">
                  <p className="text-xs font-extrabold text-emerald-950 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-emerald-700" />
                    <span>Ảnh trang sách đã gắn chờ đưa vào giáo án ({currentPlan.attachedBookImages.length}):</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentPlan.attachedBookImages.map((img) => (
                      <div key={img.id} className="rounded-xl border border-emerald-200 bg-[#f7fcf4] p-2.5 space-y-2 relative">
                        <button
                          type="button"
                          onClick={() => handleRemoveBookImage(img.id)}
                          className="absolute top-2 right-2 p-1 rounded-full bg-white/90 text-slate-600 hover:text-rose-600 border border-slate-200 cursor-pointer shadow-2xs"
                          title="Gỡ ảnh khỏi giáo án"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <img src={img.dataUrl} alt={img.title} className="w-full max-h-48 object-contain rounded-lg bg-white border border-slate-100" />
                        <input
                          type="text"
                          value={img.title}
                          onChange={(e) => handleUpdateBookImageMeta(img.id, 'title', e.target.value)}
                          placeholder="Tiêu đề ảnh trang sách..."
                          className="w-full text-xs font-semibold px-2 py-1 rounded border border-emerald-200 bg-white text-slate-800"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-md printable-document space-y-6 text-slate-900 font-serif leading-relaxed">
            {/* Header Box */}
            <div className="text-center border-b border-slate-200 pb-5">
              {(isShdcLesson || isShdcPlan(currentPlan)) ? (() => {
                const shdcHeader = buildShdcHeaderLines(currentPlan);
                return (
                  <div className="space-y-1 py-1">
                    <p className="font-bold text-base text-slate-900 uppercase tracking-wide">{shdcHeader.line1}</p>
                    <p className="font-bold text-base text-slate-900 uppercase tracking-wide">{shdcHeader.line2}</p>
                    <p className="font-bold text-base text-slate-900 uppercase tracking-wide">{shdcHeader.line3}</p>
                    <p className="font-bold text-base text-slate-900 uppercase tracking-wide">{shdcHeader.line4}</p>
                    <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wide">{shdcHeader.line5}</h2>
                    <div className="flex flex-col sm:flex-row items-center justify-start gap-x-6 gap-y-1 text-sm text-slate-800 pt-2 font-serif text-left">
                      <p><b>Thời lượng:</b> {currentPlan.duration || '1 tiết (35 phút).'}</p>
                      <p><b>Địa điểm:</b> {currentPlan.location || 'Sân trường.'}</p>
                    </div>
                  </div>
                );
              })() : isTv1RhymeLesson(currentPlan.grade, currentPlan.subject, currentPlan.title, textbookVolume, currentPlan.week) ? (
                <div className="space-y-1 py-1">
                  <p className="font-bold text-base text-slate-900 uppercase tracking-wide">KẾ HOẠCH BÀI DẠY</p>
                  <p className="font-bold text-base text-slate-900 uppercase tracking-wide">MÔN HỌC: TIẾNG VIỆT &ndash; LỚP 1</p>
                  <p className="font-bold text-lg text-blue-950 uppercase tracking-wide">
                    {currentPlan.title.replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '').replace(/\s*\(\s*2\s*tiết\s*\)/i, '').trim().toUpperCase()} (2 TIẾT)
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 pt-1">
                    <span>Tiết PPCT: <strong>{currentPlan.periodPPCT || currentPlan.periodNumber || periodNumber}</strong></span>
                    <span>&bull;</span>
                    <span>Thời lượng: <strong>2 tiết (70 phút)</strong></span>
                  </div>
                </div>
              ) : isTv2Lesson || isToan2Lesson ? (() => {
                const rawLines = String(currentPlan.title || '')
                  .split('\n')
                  .map((l) => l.trim())
                  .filter(Boolean);
                const cleanedGrade2Title = (rawLines[rawLines.length - 1] || currentPlan.title || '')
                  .replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '')
                  .replace(/^(?:môn(?:\s+học)?\s*:\s*)?(?:tiếng việt|toán)(?:\s*[–-]\s*lớp\s*2)?\s*[-–:]*\s*/i, '')
                  .replace(/^bài\s*:\s*/i, '')
                  .trim();
                return (
                  <div className="space-y-1 py-1">
                    <p className="font-bold text-base text-slate-900 uppercase tracking-wide">KẾ HOẠCH BÀI DẠY</p>
                    <p className="font-bold text-base text-slate-900 uppercase tracking-wide">
                      {isToan2Lesson ? 'MÔN: TOÁN – LỚP 2' : 'MÔN: TIẾNG VIỆT – LỚP 2'}
                    </p>
                    <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide">
                      BÀI: {cleanedGrade2Title.toUpperCase()}
                    </h2>
                  </div>
                );
              })() : (() => {
                const headerInfo = buildStandardLessonTitleHeader(currentPlan);
                return (
                  <div className="space-y-1.5 py-1">
                    <p className="font-bold text-lg text-slate-900 uppercase tracking-normal">
                      {headerInfo.subjectLine}
                    </p>
                    <h2 className="text-lg font-bold text-slate-900 uppercase tracking-normal">
                      {headerInfo.lessonLine}
                    </h2>
                    {isGrade1ShlLesson && (
                      <p className="font-bold text-base text-slate-900 tracking-normal">
                        Tuần: {currentPlan.week || week || 1}
                      </p>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* I. YÊU CẦU CẦN ĐẠT */}
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <h3 className="text-sm font-bold text-blue-900 uppercase tracking-normal">
                  I. YÊU CẦU CẦN ĐẠT
                </h3>
              </div>
              <div className="space-y-2 text-xs pl-2">
                <div>
                  <strong className="text-slate-900 block font-sans">1. Năng lực đặc thù</strong>
                  <ul className="list-disc list-inside space-y-1 text-slate-800 pl-1">
                    {(currentPlan.objectives?.specializedCompetence?.filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có').length
                      ? currentPlan.objectives.specializedCompetence.filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')
                      : [
                          `Đạt Yêu cầu cần đạt quy định trong GDPT 2018 môn ${currentPlan.subject || 'Tiếng Việt'} Lớp ${currentPlan.grade || 1} (${currentPlan.textbook || 'KNTT'}).`,
                          `Nhận biết, đọc/viết chuẩn xác và vận dụng kiến thức bài học "${currentPlan.title}".`
                        ]
                    ).map((item, idx) => (
                      <li key={`spec-${idx}`}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong className="text-slate-900 block font-sans">2. Năng lực chung</strong>
                  <ul className="list-disc list-inside space-y-1 text-slate-800 pl-1">
                    {(currentPlan.objectives?.generalCompetence?.filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có').length
                      ? currentPlan.objectives.generalCompetence.filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')
                      : [
                          'Tự chủ và tự học: Tự giác tham gia các hoạt động học tập và chủ động ghi nhớ bài.',
                          'Giao tiếp và hợp tác: Tích cực thảo luận cặp đôi/nhóm để hoàn thành nhiệm vụ.'
                        ]
                    ).map((item, idx) => (
                      <li key={`gen-${idx}`}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong className="text-slate-900 block font-sans">3. Phẩm chất</strong>
                  <ul className="list-disc list-inside space-y-1 text-slate-800 pl-1">
                    {(currentPlan.objectives?.qualities?.filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có').length
                      ? currentPlan.objectives.qualities.filter((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')
                      : [
                          'Chăm chỉ, trách nhiệm trong học tập và rèn luyện.'
                        ]
                    ).map((item, idx) => (
                      <li key={`qual-${idx}`}>{item}</li>
                    ))}
                  </ul>
                </div>
                {(() => {
                  const disItems = (currentPlan.objectives?.disabledStudents || []).filter(
                    (c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có'
                  );
                  const allowHsktPreview = Boolean(currentPlan.hasHsktRequest || disItems.length > 0);
                  if (!allowHsktPreview || disItems.length === 0) return null;
                  return (
                    <div>
                      <strong className="text-slate-900 block font-sans">4. Học sinh khuyết tật</strong>
                      <ul className="list-disc list-inside space-y-1 text-slate-800 pl-1">
                        {disItems.map((item, idx) => (
                          <li key={`dis-${idx}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* II. ĐỒ DÙNG DẠY HỌC */}
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <h3 className="text-sm font-bold text-blue-900 uppercase tracking-normal">
                  II. ĐỒ DÙNG DẠY HỌC
                </h3>
              </div>
              {(isShdcLesson || isShdcPlan(currentPlan)) ? (
                <div className="space-y-2 text-xs pl-2">
                  <div>
                    <strong className="text-slate-900 block font-sans">1. Nhà trường</strong>
                    <ul className="list-disc list-inside space-y-1 text-slate-800 pl-1">
                      {((currentPlan.teachingEquipment?.school && currentPlan.teachingEquipment.school.filter((s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có').length > 0)
                        ? currentPlan.teachingEquipment.school.filter((s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có')
                        : [
                            'Âm thanh, loa đài, micro, nhạc Quốc ca, nhạc chào mừng, trống khai trường, cờ Tổ quốc.',
                            'Phông bạt, cờ, hoa trang trí sân khấu và khu vực đón học sinh lớp 1.'
                          ]
                      ).map((item, idx) => (
                        <li key={`sch-eq-${idx}`}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-sans">2. Giáo viên</strong>
                    <ul className="list-disc list-inside space-y-1 text-slate-800 pl-1">
                      {(() => {
                        const allowHsktEq = Boolean(
                          currentPlan.hasHsktRequest ||
                            (currentPlan.objectives?.disabledStudents &&
                              currentPlan.objectives.disabledStudents.some((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có'))
                        );
                        const filteredTeaEq = (currentPlan.teachingEquipment?.teacher || []).filter(
                          (s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có' && (allowHsktEq || !/khuyết tật|hskt/i.test(s))
                        );
                        return (filteredTeaEq.length > 0
                          ? filteredTeaEq
                          : ['Kế hoạch tổ chức buổi lễ; nắm vị trí tập trung của lớp; chuẩn bị biển lớp, cờ cầm tay cho học sinh.']
                        ).map((item, idx) => (
                          <li key={`tea-eq-${idx}`}>{item}</li>
                        ));
                      })()}
                    </ul>
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-sans">3. Học sinh</strong>
                    <ul className="list-disc list-inside space-y-1 text-slate-800 pl-1">
                      {((currentPlan.teachingEquipment?.students && currentPlan.teachingEquipment.students.filter((s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có').length > 0)
                        ? currentPlan.teachingEquipment.students.filter((s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có')
                        : [
                            'Trang phục chỉnh tề (đồng phục, khăn quàng đỏ – nếu có), đầu tóc gọn gàng.',
                            'Cờ cầm tay, hoa và tâm thế vui tươi, hào hứng tham gia ngày hội khai trường.'
                          ]
                      ).map((item, idx) => (
                        <li key={`stu-eq-${idx}`}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-1 text-xs pl-2">
                  <p>
                    <strong>{Number(currentPlan.grade) === 1 && String(currentPlan.subject || '').toLowerCase().includes('tiếng việt') ? '- GV:' : '1. Giáo viên:'}</strong> {
                      (() => {
                        const allowHsktEq = Boolean(
                          currentPlan.hasHsktRequest ||
                            (currentPlan.objectives?.disabledStudents &&
                              currentPlan.objectives.disabledStudents.some((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có'))
                        );
                        const filteredTeaEq = (currentPlan.teachingEquipment?.teacher || [])
                          .map((s) => String(s).replace(/[\s.;]+$/g, '').trim())
                          .filter((s) => s && s.toLowerCase() !== 'không có' && (allowHsktEq || !/khuyết tật|hskt/i.test(s)));
                        return filteredTeaEq.length > 0
                          ? filteredTeaEq.join(', ') + '.'
                          : 'Sách giáo khoa, SGV, PowerPoint bài dạy.';
                      })()
                    }
                  </p>
                  <p>
                    <strong>{Number(currentPlan.grade) === 1 && String(currentPlan.subject || '').toLowerCase().includes('tiếng việt') ? '- HS:' : '2. Học sinh:'}</strong> {
                      (currentPlan.teachingEquipment?.students?.filter((s) => s && s.trim() !== '.' && s.toLowerCase() !== 'không có').length)
                        ? currentPlan.teachingEquipment.students
                            .map((s) => String(s).replace(/[\s.;]+$/g, '').trim())
                            .filter(Boolean)
                            .join(', ') + '.'
                        : 'Sách giáo khoa, Vở bài tập, bảng con, bút chì.'
                    }
                  </p>
                </div>
              )}
            </div>

            {/* BỘ KIỂM SOÁT TIẾN ĐỘ CHƯƠNG TRÌNH & PHÂN PHỐI TRI THỨC (CT GDPT 2018) */}
            {currentPlan.curriculumScope && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 no-print">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-slate-900 font-sans flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      Bộ kiểm soát tiến độ kiến thức (CT GDPT 2018 & SGK {currentPlan.textbook})
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-700 bg-emerald-100 border border-emerald-200 font-semibold px-2 py-0.5 rounded-md font-sans">
                    ✓ Đã đối chiếu tiến độ phân phối chương trình
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                  {/* 1. ĐÃ HỌC */}
                  <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                    <span className="font-bold text-emerald-900 flex items-center gap-1 text-[11px] font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      A. ĐÃ HỌC (Được phép ôn tập):
                    </span>
                    <p className="text-[11px] text-emerald-950 leading-relaxed font-sans">
                      {currentPlan.curriculumScope.learnedKnowledge?.summary}
                    </p>
                    {currentPlan.curriculumScope.learnedKnowledge?.precedingLesson && (
                      <span className="text-[10px] text-emerald-800 italic block font-sans">
                        * Nguồn ôn: {currentPlan.curriculumScope.learnedKnowledge.precedingLesson}
                      </span>
                    )}
                  </div>

                  {/* 2. ĐANG HỌC */}
                  <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                    <span className="font-bold text-blue-900 flex items-center gap-1 text-[11px] font-sans">
                      <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                      B. ĐANG HỌC (Trọng tâm bài học):
                    </span>
                    <p className="text-[11px] text-blue-950 leading-relaxed font-sans">
                      {currentPlan.curriculumScope.currentKnowledge?.summary}
                    </p>
                    {currentPlan.curriculumScope.currentKnowledge?.coreConcept && (
                      <span className="text-[10px] text-blue-800 italic block font-sans">
                        * Trọng tâm: {currentPlan.curriculumScope.currentKnowledge.coreConcept}
                      </span>
                    )}
                  </div>

                  {/* 3. CHƯA HỌC */}
                  <div className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-200 space-y-1">
                    <span className="font-bold text-rose-900 flex items-center gap-1 text-[11px] font-sans">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      C. CHƯA HỌC (Nghiêm cấm ôn tập):
                    </span>
                    <p className="text-[11px] text-rose-950 leading-relaxed font-sans">
                      {currentPlan.curriculumScope.futureKnowledge?.summary}
                    </p>
                    {currentPlan.curriculumScope.forbiddenWarmupKeywords && currentPlan.curriculumScope.forbiddenWarmupKeywords.length > 0 && (
                      <span className="text-[10px] text-rose-800 font-bold block font-sans">
                        * Cấm trong khởi động: [{currentPlan.curriculumScope.forbiddenWarmupKeywords.slice(0, 5).join(', ')}]
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* BẢNG KIỂM TRA 14 TIÊU CHÍ SƯ PHẠM DẠNG BÀI ÂM, VẦN TIẾNG VIỆT 1 (KNTT & CV 2345) */}
            {currentPlan.tv1Checklist && currentPlan.tv1Checklist.length > 0 && (
              <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 border-2 border-emerald-300 shadow-xs space-y-3 no-print font-sans">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      14
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-emerald-950 uppercase tracking-wide">
                        Bảng thẩm định 14 tiêu chí sư phạm bài dạy Âm, Vần Tiếng Việt 1
                      </h4>
                      <p className="text-[10.5px] text-emerald-800">
                        Chuẩn hóa 100% ngữ liệu SGK Kết nối tri thức & Phương pháp dạy học tiểu học CV 2345
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-black bg-emerald-600 text-white px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {currentPlan.tv1Checklist.filter((c) => c.passed).length}/14 TIÊU CHÍ ĐẠT CHUẨN
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 text-[11px]">
                  {currentPlan.tv1Checklist.map((c) => (
                    <div
                      key={c.id}
                      className={`p-2 rounded-lg border flex items-start gap-2 ${
                        c.passed
                          ? 'bg-white/90 border-emerald-200 text-slate-800'
                          : 'bg-rose-50/90 border-rose-300 text-rose-900'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {c.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-rose-600" />
                        )}
                      </div>
                      <div className="flex-1 leading-tight">
                        <strong className={c.passed ? 'text-emerald-950' : 'text-rose-950'}>
                          {c.id}. {c.label}
                        </strong>
                        <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">{c.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU (TUYỆT ĐỐI KHÔNG CHIA CỘT) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <h3 className="text-sm font-bold text-blue-900 uppercase tracking-normal">
                  {isTv2Lesson || isToan2Lesson ? 'III. HOẠT ĐỘNG DẠY HỌC' : 'III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU'}
                </h3>
                {!(isShdcLesson || isShdcPlan(currentPlan)) && (
                  <span className="text-[10px] text-slate-500 font-sans italic">
                    * Trình bày văn bản nối tiếp, tuyệt đối không dùng bảng 2 cột
                  </span>
                )}
              </div>
              {/* TAB CHUYỂN TIẾT ĐỐI VỚI BÀI NHIỀU TIẾT */}
              {!isShdcLesson && !isShdcPlan(currentPlan) && currentPlan.periods && currentPlan.periods.length > 1 && (
                <div className="p-3 rounded-xl bg-blue-50/90 border border-blue-200 space-y-2 no-print">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-bold text-blue-950 flex items-center gap-1">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      Xem tiến trình từng tiết ({currentPlan.periods.length} tiết):
                    </span>
                    <span className="text-[10px] text-blue-700 italic font-sans">
                      * Nhấp chọn từng tiết để xem và chỉnh sửa chi tiết
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {currentPlan.periods.map((p, idx) => (
                      <button
                        key={`period-${p.periodIndex || idx}`}
                        type="button"
                        onClick={() => {
                          setActivePreviewPeriodIndex(idx);
                          setCurrentPlan((prev) => ({
                            ...prev,
                            currentPeriodIndex: idx + 1,
                            activities: p.activities || prev.activities,
                          }));
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          activePreviewPeriodIndex === idx
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-white text-blue-800 border border-blue-200 hover:bg-blue-100/70'
                        }`}
                      >
                        <span>TIẾT {p.periodIndex || idx + 1}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Hiển thị trọn vẹn các hoạt động của tiết theo đúng cấu trúc Công văn 2345 (hoạt động lớn + hoạt động thành phần) */}
              {(() => {
                const activePeriodObj = currentPlan.periods?.[activePreviewPeriodIndex];
                const activeOrderedList =
                  (Array.isArray(activePeriodObj?.orderedActivities) && activePeriodObj!.orderedActivities!.length > 0)
                    ? activePeriodObj!.orderedActivities!
                    : (Array.isArray(currentPlan.orderedActivities) && currentPlan.orderedActivities.length > 0)
                    ? currentPlan.orderedActivities
                    : (isShdcLesson || isShdcPlan(currentPlan))
                    ? [currentPlan.activities?.warmup, currentPlan.activities?.exploration, currentPlan.activities?.practice, currentPlan.activities?.application].filter(Boolean) as LessonPlanActivity[]
                    : null;

                if (!activeOrderedList || activeOrderedList.length === 0) return null;

                const pNum = Number(activePeriodObj?.periodIndex || activePreviewPeriodIndex + 1);
                const renderedMajorGroups = new Set<string>();
                const getMajorHeadingForDecimal = (majorDigit: string): string | null => {
                  if (isTv2Lesson || isToan2Lesson || isShdcLesson || isShdcPlan(currentPlan) || isGrade1ShlLesson) return null;
                  if (pNum === 1) {
                    if (majorDigit === '2') return '2. Hoạt động Hình thành kiến thức mới';
                    if (majorDigit === '3') return '3. Hoạt động Luyện tập, thực hành';
                    if (majorDigit === '4') return '4. Hoạt động Vận dụng, trải nghiệm';
                  } else if (pNum === 2) {
                    if (majorDigit === '2') return '2. Hoạt động Luyện tập, thực hành';
                    if (majorDigit === '3') return '3. Hoạt động Vận dụng, trải nghiệm';
                  }
                  return null;
                };

                return (
                <div className="space-y-3">
                  {!isShdcLesson && !isShdcPlan(currentPlan) && !((isHdtnShcdLesson || isGrade1ShlLesson) && (!currentPlan.periods || currentPlan.periods.length <= 1)) && (
                    <div className="text-center py-1">
                      <span className="inline-block text-sm font-extrabold text-blue-950 uppercase tracking-wide">
                        {activePeriodObj?.periodTitle || `TIẾT ${pNum}`}{' '}
                        ({activePeriodObj?.duration || '35 phút'})
                      </span>
                    </div>
                  )}
                  {activeOrderedList.map((act, idx) => {
                    const rawName = String(act.name || `Hoạt động ${idx + 1}`).trim();
                    const cleanedTv2Name = isTv2Lesson
                      ? rawName.replace(/^(?:\d+\.\s*)?Hoạt\s*động\s*\d+\s*[:.\-–]\s*/i, (m) => {
                          const numM = m.match(/^(\d+)\./);
                          return numM ? `${numM[1]}. Hoạt động ` : 'Hoạt động ';
                        })
                      : rawName;
                    const displayName = ((isShdcLesson || isShdcPlan(currentPlan)) && /^\d+\.\s*Hoạt\s*động/i.test(cleanedTv2Name))
                      ? cleanedTv2Name
                      : /^\d+(?:\.\d+)?\./.test(cleanedTv2Name)
                      ? cleanedTv2Name
                      : `${idx + 1}. ${cleanedTv2Name}`;
                    const inferOrderedSlotKey = (): 'warmup' | 'exploration' | 'practice' | 'application' => {
                      const lower = displayName.toLowerCase();
                      if (/mở đầu|khởi động/i.test(lower)) return 'warmup';
                      if (/hình thành|khám phá|tìm hiểu/i.test(lower)) return 'exploration';
                      if (/luyện tập|thực hành/i.test(lower)) return 'practice';
                      if (/vận dụng|trải nghiệm|củng cố/i.test(lower)) return 'application';
                      if (idx === 0) return 'warmup';
                      if (idx === 1) return 'exploration';
                      if (idx === 2) return 'practice';
                      return 'application';
                    };
                    const majorIntMatch = displayName.match(/^(\d+)\.(?!\d)/);
                    if (majorIntMatch) {
                      renderedMajorGroups.add(majorIntMatch[1]);
                    }
                    const decimalMatch = displayName.match(/^(\d+)\.(\d+)\./);
                    let parentHeading: string | null = null;
                    if (decimalMatch && !renderedMajorGroups.has(decimalMatch[1])) {
                      parentHeading = getMajorHeadingForDecimal(decimalMatch[1]);
                      if (parentHeading) {
                        renderedMajorGroups.add(decimalMatch[1]);
                      }
                    }
                    const isHeadingOnly = !act.procedure?.trim() && !act.goal?.trim() && !act.time?.trim();

                    return (
                      <React.Fragment key={`ordered-act-${activePreviewPeriodIndex}-${idx}`}>
                        {parentHeading && (
                          <div className="pt-2 pb-0.5">
                            <h3 className="font-bold text-sm text-slate-950 font-sans">
                              {parentHeading}
                            </h3>
                          </div>
                        )}
                        {isHeadingOnly ? (
                          <div className="pt-2 pb-0.5">
                            <h3 className="font-bold text-sm text-slate-950 font-sans">
                              {displayName}
                            </h3>
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <h4 className="font-bold text-xs text-slate-950 font-sans">
                                {displayName}
                              </h4>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                {act.time && !(isShdcLesson || isShdcPlan(currentPlan)) && (
                                  <span className="text-[11px] font-semibold text-slate-800 font-sans">
                                    <strong>Dự kiến thời gian:</strong> {act.time}
                                  </span>
                                )}
                                {!isLocked && (
                                  <div className="flex items-center gap-1.5 no-print ml-1">
                                    <button
                                      type="button"
                                      onClick={() => handleOpenEditModal(inferOrderedSlotKey(), idx, activePreviewPeriodIndex)}
                                      className="px-2 py-1 text-[11px] text-slate-700 hover:text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                                    >
                                      <Edit3 className="w-3 h-3" />
                                      Sửa
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleOpenRewriteModal(inferOrderedSlotKey(), idx, activePreviewPeriodIndex)}
                                      className="px-2 py-1 text-[11px] text-purple-700 hover:text-purple-900 bg-white hover:bg-purple-50 border border-purple-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                                    >
                                      <Sparkles className="w-3 h-3 text-purple-600" />
                                      Viết lại AI
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="text-xs space-y-1.5 text-slate-800">
                              {act.goal && (
                                <p>
                                  <strong>a. Mục tiêu:</strong><br/>
                                  <span className="whitespace-pre-line pl-1">{act.goal.replace(/^(?:a\.\s*)?Mục tiêu\s*:\s*/i, '')}</span>
                                </p>
                              )}
                              {act.procedure?.trim() && (
                                <div>
                                  <strong className="font-bold">{(isShdcLesson || isShdcPlan(currentPlan)) ? 'b. Cách tiến hành:' : '* Cách tiến hành:'}</strong>
                                  <div className="pl-3 mt-1 leading-relaxed text-slate-800 space-y-0.5">
                                    {splitInlineProcedureMarkers(
                                      (currentPlan.hasHsktRequest || (currentPlan.objectives?.disabledStudents && currentPlan.objectives.disabledStudents.some((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')))
                                        ? act.procedure
                                        : purgeHsktText(act.procedure)
                                    )
                                      .split('\n')
                                      .map((l) => l.trim())
                                      .filter(Boolean)
                                      .map((line, lIdx) => {
                                        const displayLine = line.replace(/\*\*([^*\n]+)\*\*/g, '$1');
                                        const isSubActHeader =
                                          /^(?:Bước\s*[1-4]\.|4\.[1-4]\.|\*\s*Củng\s*cố\s*[–-]\s*kết\s*nối)/i.test(displayLine) ||
                                          /^\*\s*(?:Hoạt động nhỏ|Nhiệm vụ|Bước|Bài|Câu hỏi|Trò chơi)\b/i.test(displayLine) ||
                                          /^[-+•–]\s*(?:Bài(?:\s*tập)?\s*\d+|Hoạt động\s*nhỏ\s*\d+)\s*[:.(]/i.test(displayLine) ||
                                          /^(?:Tranh\s+\d+\s*:|Tổng hợp nội dung\b|Trò chơi\s*:|Tình huống\s+\d+\s*:|Đánh giá sau hoạt động\b|[a-d]\)\s+\S)/i.test(displayLine) ||
                                          /^\+\s*[A-ZÀ-Ỹ\s]+:/i.test(displayLine);
                                        const isClosingLine = /^(?:-|\+|–)\s*GV\s*chốt\s*:/i.test(displayLine);
                                        return (
                                          <p
                                            key={`proc-l-${lIdx}`}
                                            className={
                                              isSubActHeader
                                                ? 'font-bold text-slate-900 pt-1.5'
                                                : isClosingLine
                                                ? 'font-semibold text-slate-900'
                                                : ''
                                            }
                                          >
                                            {displayLine}
                                          </p>
                                        );
                                      })}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
                );
              })() || (
                <>
              {/* Activity 1: Khởi động */}
              {currentPlan.activities?.warmup && (
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-2 relative group">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="font-bold text-xs text-blue-950 font-sans">
                      {currentPlan.activities.warmup.name?.startsWith('1.')
                        ? currentPlan.activities.warmup.name
                        : `1. ${currentPlan.activities.warmup.name}`}
                    </h4>
                    <div className="flex items-center gap-1.5 no-print">
                      <span className="text-[10px] font-semibold text-blue-700 bg-blue-100 px-2 py-0.5 rounded font-sans">
                        {currentPlan.activities.warmup.time || 'Khoảng 5 phút'}
                      </span>
                      {!isLocked && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal('warmup')}
                            className="px-2 py-1 text-[11px] text-slate-700 hover:text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenRewriteModal('warmup')}
                            className="px-2 py-1 text-[11px] text-purple-700 hover:text-purple-900 bg-white hover:bg-purple-50 border border-purple-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3 text-purple-600" />
                            Viết lại AI
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="text-xs space-y-1.5 text-slate-800">
                    <p><strong>- Mục tiêu:</strong> {currentPlan.activities.warmup.goal}</p>
                    <div>
                      <strong>- Cách tiến hành:</strong>
                      <div className="whitespace-pre-line pl-3 mt-1 leading-relaxed text-slate-800">
                        {splitInlineProcedureMarkers(
                          (currentPlan.hasHsktRequest || (currentPlan.objectives?.disabledStudents && currentPlan.objectives.disabledStudents.some((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')))
                            ? currentPlan.activities.warmup.procedure
                            : purgeHsktText(currentPlan.activities.warmup.procedure)
                        )}
                      </div>
                    </div>
                    {currentPlan.activities.warmup.questionsAndAnswers && (
                      <p className="text-indigo-950 bg-indigo-50/60 p-2 rounded-lg border border-indigo-100">
                        <strong>- Câu hỏi & dự kiến trả lời:</strong> {currentPlan.activities.warmup.questionsAndAnswers}
                      </p>
                    )}
                    {currentPlan.activities.warmup.assessmentAndConsolidation && (
                      <p className="text-emerald-950 bg-emerald-50/60 p-2 rounded-lg border border-emerald-100">
                        <strong>- Nhận xét, đánh giá & chốt kiến thức:</strong> {currentPlan.activities.warmup.assessmentAndConsolidation}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Activity 2: Khám phá */}
              {currentPlan.activities?.exploration &&
                Boolean((currentPlan.activities.exploration.procedure || '').trim()) &&
                !isPracticeOnlyLesson(
                  currentPlan.subject,
                  currentPlan.title,
                  currentPlan.periods?.[activePreviewPeriodIndex]?.periodTitle
                ) && (
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-2 relative group">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="font-bold text-xs text-blue-950 font-sans">
                      {`2. ${(currentPlan.activities.exploration.name || 'Hoạt động Hình thành kiến thức mới').replace(/^\d+\.\s*/, '')}`}
                    </h4>
                    <div className="flex items-center gap-1.5 no-print">
                      <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded font-sans">
                        {currentPlan.activities.exploration.time || 'Khoảng 12 phút'}
                      </span>
                      {!isLocked && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal('exploration')}
                            className="px-2 py-1 text-[11px] text-slate-700 hover:text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenRewriteModal('exploration')}
                            className="px-2 py-1 text-[11px] text-purple-700 hover:text-purple-900 bg-white hover:bg-purple-50 border border-purple-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3 text-purple-600" />
                            Viết lại AI
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="text-xs space-y-1.5 text-slate-800">
                    <p><strong>- Mục tiêu:</strong> {currentPlan.activities.exploration.goal}</p>
                    <div>
                      <strong>- Cách tiến hành:</strong>
                      <div className="whitespace-pre-line pl-3 mt-1 leading-relaxed text-slate-800">
                        {splitInlineProcedureMarkers(
                          (currentPlan.hasHsktRequest || (currentPlan.objectives?.disabledStudents && currentPlan.objectives.disabledStudents.some((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')))
                            ? currentPlan.activities.exploration.procedure
                            : purgeHsktText(currentPlan.activities.exploration.procedure)
                        )}
                      </div>
                    </div>
                    {currentPlan.activities.exploration.questionsAndAnswers && (
                      <p className="text-indigo-950 bg-indigo-50/60 p-2 rounded-lg border border-indigo-100">
                        <strong>- Câu hỏi & dự kiến trả lời:</strong> {currentPlan.activities.exploration.questionsAndAnswers}
                      </p>
                    )}

                    {/* Differentiated Questions System: Natural Cognitive Sequence (NO overt student labeling) */}
                    {currentPlan.activities.exploration.differentiatedQuestions && (
                      <div className="mt-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5 font-sans">
                            <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                            Tiến trình câu hỏi gợi mở & dẫn dắt học sinh:
                          </span>
                          <span className="text-[10px] text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded font-sans">
                            Tuần tự nhận thức
                          </span>
                        </div>

                        <div className="space-y-2 pl-2">
                          {currentPlan.activities.exploration.differentiatedQuestions.supportLevel?.map((q, idx) => (
                            <div key={`sup-${idx}`} className="text-xs space-y-0.5 pl-2 text-slate-800">
                              <p><strong>- GV hỏi:</strong> {q.question}</p>
                              <p className="text-slate-600 italic pl-3"><strong>+ HS:</strong> {q.expectedAnswer}</p>
                            </div>
                          ))}
                          {currentPlan.activities.exploration.differentiatedQuestions.standardLevel?.map((q, idx) => (
                            <div key={`std-${idx}`} className="text-xs space-y-0.5 pl-2 text-slate-800">
                              <p><strong>- GV hỏi:</strong> {q.question}</p>
                              <p className="text-slate-600 italic pl-3"><strong>+ HS:</strong> {q.expectedAnswer}</p>
                            </div>
                          ))}
                          {currentPlan.activities.exploration.differentiatedQuestions.advancedLevel?.map((q, idx) => (
                            <div key={`adv-${idx}`} className="text-xs space-y-0.5 pl-2 text-slate-800">
                              <p><strong>- GV hỏi:</strong> {q.question}</p>
                              <p className="text-slate-600 italic pl-3"><strong>+ HS:</strong> {q.expectedAnswer}</p>
                            </div>
                          ))}
                        </div>

                        {currentPlan.activities.exploration.differentiatedSupport && !currentPlan.activities.exploration.differentiatedSupport.includes('Nhóm A') && (
                          <div className="text-xs text-slate-700 bg-white p-2 rounded-lg border border-slate-200 mt-1.5">
                            <strong>- Hướng dẫn hỗ trợ học sinh:</strong>{' '}
                            <span className="whitespace-pre-line">{currentPlan.activities.exploration.differentiatedSupport}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {currentPlan.activities.exploration.assessmentAndConsolidation && (
                      <p className="text-emerald-950 bg-emerald-50/60 p-2 rounded-lg border border-emerald-100">
                        <strong>- Nhận xét, đánh giá & chốt kiến thức:</strong> {currentPlan.activities.exploration.assessmentAndConsolidation}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Activity 3: Luyện tập */}
              {currentPlan.activities?.practice && (() => {
                const showExploration = Boolean(
                  currentPlan.activities?.exploration &&
                  (currentPlan.activities.exploration.procedure || '').trim() &&
                  !isPracticeOnlyLesson(
                    currentPlan.subject,
                    currentPlan.title,
                    currentPlan.periods?.[activePreviewPeriodIndex]?.periodTitle
                  )
                );
                const cleanPracticeName = (currentPlan.activities.practice.name || 'Hoạt động Luyện tập, thực hành').replace(/^\d+\.\s*/, '');
                return (
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-2 relative group">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="font-bold text-xs text-blue-950 font-sans">
                      {isTv1Lesson && activePreviewPeriodIndex === 0
                        ? `3. ${cleanPracticeName}`
                        : `${showExploration ? '3.' : '2.'} ${cleanPracticeName}`}
                    </h4>
                    <div className="flex items-center gap-1.5 no-print">
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-sans">
                        {currentPlan.activities.practice.time || 'Khoảng 13 phút'}
                      </span>
                      {!isLocked && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal('practice')}
                            className="px-2 py-1 text-[11px] text-slate-700 hover:text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenRewriteModal('practice')}
                            className="px-2 py-1 text-[11px] text-purple-700 hover:text-purple-900 bg-white hover:bg-purple-50 border border-purple-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3 text-purple-600" />
                            Viết lại AI
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="text-xs space-y-1.5 text-slate-800">
                    <p><strong>- Mục tiêu:</strong> {currentPlan.activities.practice.goal}</p>
                    <div>
                      <strong>- Cách tiến hành:</strong>
                      <div className="whitespace-pre-line pl-3 mt-1 leading-relaxed text-slate-800">
                        {splitInlineProcedureMarkers(
                          (currentPlan.hasHsktRequest || (currentPlan.objectives?.disabledStudents && currentPlan.objectives.disabledStudents.some((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')))
                            ? currentPlan.activities.practice.procedure
                            : purgeHsktText(currentPlan.activities.practice.procedure)
                        )}
                      </div>
                    </div>
                    {currentPlan.activities.practice.questionsAndAnswers && (
                      <p className="text-indigo-950 bg-indigo-50/60 p-2 rounded-lg border border-indigo-100">
                        <strong>- Câu hỏi & dự kiến trả lời:</strong> {currentPlan.activities.practice.questionsAndAnswers}
                      </p>
                    )}

                    {/* Differentiated Questions System: Natural Cognitive Sequence (NO overt student labeling) */}
                    {currentPlan.activities.practice.differentiatedQuestions && (
                      <div className="mt-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5 font-sans">
                            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                            Tiến trình câu hỏi & bài tập rèn luyện:
                          </span>
                          <span className="text-[10px] text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded font-sans">
                            Tuần tự nhận thức
                          </span>
                        </div>

                        <div className="space-y-2 pl-2">
                          {currentPlan.activities.practice.differentiatedQuestions.supportLevel?.map((q, idx) => (
                            <div key={`prac-sup-${idx}`} className="text-xs space-y-0.5 pl-2 text-slate-800">
                              <p><strong>- GV hỏi / giao nhiệm vụ:</strong> {q.question}</p>
                              <p className="text-slate-600 italic pl-3"><strong>+ HS:</strong> {q.expectedAnswer}</p>
                            </div>
                          ))}
                          {currentPlan.activities.practice.differentiatedQuestions.standardLevel?.map((q, idx) => (
                            <div key={`prac-std-${idx}`} className="text-xs space-y-0.5 pl-2 text-slate-800">
                              <p><strong>- GV hỏi / giao nhiệm vụ:</strong> {q.question}</p>
                              <p className="text-slate-600 italic pl-3"><strong>+ HS:</strong> {q.expectedAnswer}</p>
                            </div>
                          ))}
                          {currentPlan.activities.practice.differentiatedQuestions.advancedLevel?.map((q, idx) => (
                            <div key={`prac-adv-${idx}`} className="text-xs space-y-0.5 pl-2 text-slate-800">
                              <p><strong>- GV hỏi / giao nhiệm vụ:</strong> {q.question}</p>
                              <p className="text-slate-600 italic pl-3"><strong>+ HS:</strong> {q.expectedAnswer}</p>
                            </div>
                          ))}
                        </div>

                        {currentPlan.activities.practice.differentiatedSupport && !currentPlan.activities.practice.differentiatedSupport.includes('Nhóm A') && (
                          <div className="text-xs text-slate-700 bg-white p-2 rounded-lg border border-slate-200 mt-1.5">
                            <strong>- Hướng dẫn hỗ trợ học sinh:</strong>{' '}
                            <span className="whitespace-pre-line">{currentPlan.activities.practice.differentiatedSupport}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {currentPlan.activities.practice.assessmentAndConsolidation && (
                      <p className="text-emerald-950 bg-emerald-50/60 p-2 rounded-lg border border-emerald-100">
                        <strong>- Nhận xét, đánh giá & chốt kiến thức:</strong> {currentPlan.activities.practice.assessmentAndConsolidation}
                      </p>
                    )}
                  </div>
                </div>
                );
              })()}

              {/* Activity 4: Vận dụng (Không hiển thị khi trống nội dung, ví dụ Tiết 1 Tiếng Việt 1 Tập 2 hoặc Tiết 1 Bài Đọc Tiếng Việt 2) */}
              {currentPlan.activities?.application && Boolean(currentPlan.activities.application.procedure?.trim()) && !(isTv1Lesson && activePreviewPeriodIndex === 0) && (() => {
                const showExploration = Boolean(
                  currentPlan.activities?.exploration &&
                  (currentPlan.activities.exploration.procedure || '').trim() &&
                  !isPracticeOnlyLesson(
                    currentPlan.subject,
                    currentPlan.title,
                    currentPlan.periods?.[activePreviewPeriodIndex]?.periodTitle
                  )
                );
                const appRawName = currentPlan.activities.application.name || 'Hoạt động Vận dụng, trải nghiệm';
                const cleanAppName = appRawName.replace(/^\d+\.\s*/, '');
                return (
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-2 relative group">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="font-bold text-xs text-blue-950 font-sans">
                      {appRawName.startsWith('*')
                        ? appRawName
                        : `${showExploration ? '4.' : '3.'} ${cleanAppName}`}
                    </h4>
                    <div className="flex items-center gap-1.5 no-print">
                      <span className="text-[10px] font-semibold text-purple-700 bg-purple-100 px-2 py-0.5 rounded font-sans">
                        {currentPlan.activities.application.time || 'Khoảng 5 phút'}
                      </span>
                      {!isLocked && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal('application')}
                            className="px-2 py-1 text-[11px] text-slate-700 hover:text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenRewriteModal('application')}
                            className="px-2 py-1 text-[11px] text-purple-700 hover:text-purple-900 bg-white hover:bg-purple-50 border border-purple-200 rounded font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3 text-purple-600" />
                            Viết lại AI
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="text-xs space-y-1.5 text-slate-800">
                    <p><strong>- Mục tiêu:</strong> {currentPlan.activities.application.goal}</p>
                    <div>
                      <strong>- Cách tiến hành:</strong>
                      <div className="whitespace-pre-line pl-3 mt-1 leading-relaxed text-slate-800">
                        {splitInlineProcedureMarkers(
                          (currentPlan.hasHsktRequest || (currentPlan.objectives?.disabledStudents && currentPlan.objectives.disabledStudents.some((c) => c && c.trim() !== '.' && c.toLowerCase() !== 'không có')))
                            ? currentPlan.activities.application.procedure
                            : purgeHsktText(currentPlan.activities.application.procedure)
                        )}
                      </div>
                    </div>
                    {currentPlan.activities.application.questionsAndAnswers && (
                      <p className="text-indigo-950 bg-indigo-50/60 p-2 rounded-lg border border-indigo-100">
                        <strong>- Câu hỏi & dự kiến trả lời:</strong> {currentPlan.activities.application.questionsAndAnswers}
                      </p>
                    )}
                    {currentPlan.activities.application.assessmentAndConsolidation && (
                      <p className="text-emerald-950 bg-emerald-50/60 p-2 rounded-lg border border-emerald-100">
                        <strong>- Nhận xét, đánh giá & chốt kiến thức:</strong> {currentPlan.activities.application.assessmentAndConsolidation}
                      </p>
                    )}
                  </div>
                </div>
                );
              })()}
                </>
              )}

              {/* Dedicated Card: CƠ HỘI LIÊN HỆ THỰC TẾ & GIÁO DỤC HỌC SINH (6 ELEMENTS) */}
              {!isTv1Lesson && !isTv2Lesson && !isShdcLesson && !isShdcPlan(currentPlan) && !isHdtnShcdLesson && !isGrade1ShlLesson && (currentPlan.realLifeConnection || currentPlan.activities?.application?.realLifeConnection) && (() => {
                const rlc = currentPlan.realLifeConnection || currentPlan.activities.application.realLifeConnection!;
                return (
                  <div className="p-4 rounded-xl bg-gradient-to-br from-sky-50/90 via-teal-50/50 to-blue-50 border border-sky-300 shadow-xs space-y-3">
                    <div className="flex items-center justify-between border-b border-sky-200 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center">
                          <HeartHandshake className="w-3.5 h-3.5" />
                        </div>
                        <h4 className="font-bold text-xs text-sky-950 uppercase tracking-normal font-sans">
                          Cơ hội liên hệ thực tế & Giáo dục học sinh (Bắt buộc trong từng bài)
                        </h4>
                      </div>
                      <span className="text-[10px] bg-sky-100 text-sky-800 border border-sky-300 px-2 py-0.5 rounded-full font-bold font-sans">
                        Tự nhiên &bull; Không gượng ép
                      </span>
                    </div>

                    <div className="text-xs space-y-2 text-slate-800 leading-relaxed">
                      <div>
                        <strong className="text-sky-950">1. Câu dẫn của giáo viên (tự nhiên từ bài học):</strong>
                        <p className="pl-3 mt-0.5 italic text-slate-800">"{rlc.introTeacher}"</p>
                      </div>
                      <div>
                        <strong className="text-sky-950">2. Câu hỏi liên hệ thực tế gần gũi:</strong>
                        <p className="pl-3 mt-0.5"><strong>- GV hỏi:</strong> {rlc.connectionQuestion}</p>
                        <p className="pl-6 mt-0.5 text-slate-700 italic"><strong>+ HS:</strong> {rlc.expectedAnswer}</p>
                      </div>
                      {rlc.extendedQuestion && (
                        <div>
                          <strong className="text-sky-950">3. Câu hỏi mở rộng (cho HS hoàn thành tốt):</strong>
                          <p className="pl-3 mt-0.5"><strong>- GV hỏi:</strong> {rlc.extendedQuestion}</p>
                        </div>
                      )}
                      <div className="p-2.5 rounded-lg bg-white/80 border border-sky-200">
                        <strong className="text-sky-950 block mb-0.5">
                          {rlc.extendedQuestion ? '4.' : '3.'} Lời nhận xét và giáo dục của giáo viên (hoàn chỉnh, sâu sắc, không khẩu hiệu):
                        </strong>
                        <p className="italic text-slate-800 pl-2">"{rlc.teacherFeedback}"</p>
                      </div>
                      <div className="p-2.5 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-950">
                        <strong className="text-amber-900 block mb-0.5">
                          {rlc.extendedQuestion ? '5.' : '4.'} Nhiệm vụ vận dụng (việc nhỏ tại lớp, ở nhà hoặc cộng đồng):
                        </strong>
                        <p className="pl-2">{rlc.appliedMission}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* IV. NỘI DUNG TÍCH HỢP GIÁO DỤC (Bỏ hoàn toàn cho Tiếng Việt 1 Tập 2 theo yêu cầu) */}
            {!isTv1Lesson && !isShdcLesson && !isShdcPlan(currentPlan) && currentPlan.digitalIntegrationNotes && (
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-900 uppercase font-sans tracking-normal">
                    IV. NỘI DUNG TÍCH HỢP GIÁO DỤC
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-white text-blue-800 border border-blue-200">
                    {currentPlan.integrationInfo?.sourceLabel || 'Theo hồ sơ chuyên môn'}
                  </span>
                </div>
                <p className="text-blue-950 leading-relaxed pt-1">
                  {currentPlan.digitalIntegrationNotes}
                </p>
              </div>
            )}

            {/* TƯ LIỆU ẢNH TRANG SÁCH ĐÍNH KÈM (HIỂN THỊ TRÊN A4 VÀ XUẤT WORD) */}
            {currentPlan.attachedBookImages && currentPlan.attachedBookImages.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <h3 className="text-sm font-bold text-blue-900 uppercase tracking-normal">
                  TƯ LIỆU ẢNH TRANG SÁCH ĐÍNH KÈM
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {currentPlan.attachedBookImages.map((img, idx) => (
                    <div
                      key={img.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 space-y-2 relative"
                    >
                      {!isLocked && (
                        <button
                          type="button"
                          onClick={() => handleRemoveBookImage(img.id)}
                          className="no-print absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold cursor-pointer shadow-2xs"
                          title="Gỡ ảnh trang sách này khỏi giáo án"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Gỡ ảnh</span>
                        </button>
                      )}
                      <img
                        src={img.dataUrl}
                        alt={img.title || `Trang sách ${idx + 1}`}
                        className="max-h-[460px] mx-auto object-contain rounded-lg border border-slate-200 bg-white"
                      />
                      <div className="no-print grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-sans">
                        <input
                          type="text"
                          disabled={isLocked}
                          value={img.title}
                          onChange={(e) => handleUpdateBookImageMeta(img.id, 'title', e.target.value)}
                          placeholder="Tiêu đề ảnh trang sách..."
                          className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800"
                        />
                        <input
                          type="text"
                          disabled={isLocked}
                          value={img.caption || ''}
                          onChange={(e) => handleUpdateBookImageMeta(img.id, 'caption', e.target.value)}
                          placeholder="Chú thích (VD: Trang 78–79, dùng cho Hoạt động 3)..."
                          className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700"
                        />
                      </div>
                      <p className="hidden print:block text-center text-xs italic text-slate-700">
                        {[img.title || `Trang sách ${idx + 1}`, img.caption].filter(Boolean).join(' – ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ĐIỀU CHỈNH BÀI DẠY (NẾU CÓ) */}
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-blue-900 tracking-normal border-b border-slate-200 pb-1">
                {(isShdcLesson || isShdcPlan(currentPlan))
                  ? 'IV. ĐIỀU CHỈNH SAU TIẾT DẠY'
                  : isHdtnShcdLesson || isGrade1ShlLesson
                  ? `${currentPlan.digitalIntegrationNotes ? 'V' : 'IV'}. ĐIỀU CHỈNH SAU TIẾT DẠY`
                  : isTv2Lesson || isToan2Lesson
                  ? 'IV. ĐIỀU CHỈNH SAU BÀI DẠY'
                  : isTv1Lesson || isToan1Lesson
                    ? 'Điều chỉnh bài dạy (nếu có):'
                    : isTv1RhymeLesson(currentPlan.grade, currentPlan.subject, currentPlan.title, textbookVolume, currentPlan.week)
                      ? 'Điều chỉnh sau tiết dạy:'
                      : `${currentPlan.digitalIntegrationNotes ? 'V' : 'IV'}. ĐIỀU CHỈNH SAU BÀI DẠY`}
              </h3>
              <p className="text-xs text-slate-700 pl-2 pt-1 leading-loose">
                {isGrade1ShlLesson ? (
                  <>
                    .........................................................................................................<br/>
                    .........................................................................................................
                  </>
                ) : (isShdcLesson || isShdcPlan(currentPlan) || isHdtnShcdLesson) ? (
                  <>
                    ...................................................................................................................<br/>
                    ...................................................................................................................
                  </>
                ) : (
                  <>
                    ................................................................................................................................................................................<br/>
                    ................................................................................................................................................................................
                    {(isTv2Lesson || isToan2Lesson) && (
                      <>
                        <br/>
                        ................................................................................................................................................................................
                      </>
                    )}
                  </>
                )}
              </p>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* MODAL 1: BẢNG TRA CỨU PHỤ LỤC 2 ĐÃ DUYỆT */}
      {isAppendixModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Trung tâm Phụ lục 2 đã thẩm định & phê duyệt
                </h3>
              </div>
              <button
                onClick={() => setIsAppendixModalOpen(false)}
                className="p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200 text-xs text-blue-950 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-blue-900">
                <Globe className="w-4 h-4 text-blue-600" />
                Phân định dữ liệu chung và dữ liệu riêng của từng đơn vị
              </div>
              <p className="text-[11px] text-blue-800 leading-relaxed">
                &bull; <strong>Dữ liệu chung:</strong> Khung Năng lực số (TT 02/2025), Giáo dục STEM (CV 909), Mẫu giáo án (CV 2345), Quy định đánh giá (TT 27).<br/>
                &bull; <strong>Dữ liệu riêng:</strong> Phụ lục 2 là kế hoạch dạy học riêng của từng trường. Giáo viên thuộc trường chưa có Phụ lục 2 trong CSDL hoàn toàn có thể <strong>nhập trực tiếp tên bài, tuần, tiết, YCCĐ</strong> vào biểu mẫu mà không bắt buộc phải có Phụ lục 2.
              </p>
            </div>

            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {approvedRecords.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
                  Chưa có bản ghi Phụ lục 2 nào được phê duyệt trong hệ thống.
                </div>
              ) : (
                approvedRecords.map((rec, idx) => {
                  const recordUnit = rec.schoolName || (rec.documentName?.includes('Tân Phong') || rec.documentName?.includes('Tan_Phong') ? 'Trường TH Tân Phong' : 'Hồ sơ chuyên môn mẫu');
                  const isTanPhongFriendly = rec.textbook !== 'Chân trời sáng tạo' && rec.textbook !== 'Cánh Diều';
                  return (
                    <div
                      key={rec.id || `rec-${idx}`}
                      className="p-3.5 bg-slate-50 hover:bg-blue-50/70 rounded-xl border border-slate-200 hover:border-blue-300 transition-all text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-slate-900">
                            Lớp {rec.grade} &bull; {rec.subject}
                          </span>
                          <span className="text-[10px] text-blue-700 font-semibold bg-blue-100 px-1.5 py-0.2 rounded">
                            Tuần {rec.week} (Tiết {rec.periodNumber})
                          </span>
                          <span className="text-[10px] font-semibold bg-indigo-100 text-indigo-800 px-1.5 py-0.2 rounded">
                            Bộ sách: {rec.textbook}
                          </span>
                          <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded flex items-center gap-1">
                            <Building2 className="w-3 h-3 text-slate-500" />
                            {recordUnit}
                          </span>
                        </div>
                        <div className="font-semibold text-blue-900 text-sm">{rec.lessonTitle}</div>
                        <div className="text-[11px] text-slate-600 line-clamp-2 italic">
                          Tích hợp: <strong>{rec.integrationType}</strong> &mdash; "{rec.verbatimIntegrationContent}"
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Nguồn: {rec.documentName} ({rec.sourceLocation}) &bull; Duyệt bởi: {rec.approvedBy}
                        </div>
                        {schoolProfile === 'tan_phong' && !isTanPhongFriendly && (
                          <div className="text-[10px] text-amber-700 font-medium">
                            * Lưu ý: Hồ sơ TH Tân Phong 2026–2027 không áp dụng bộ sách này.
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectRecord(rec)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-xs cursor-pointer whitespace-nowrap self-end sm:self-center shrink-0"
                      >
                        Nạp bài này
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsAppendixModalOpen(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CHỈNH SỬA TỪNG HOẠT ĐỘNG (INLINE / MODAL EDITOR) */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Chỉnh sửa trực tiếp: {editFormData.name}
                </h3>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tên hoạt động:</label>
                <input
                  type="text"
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Dự kiến thời gian:</label>
                <input
                  type="text"
                  value={editFormData.time}
                  onChange={(e) => setEditFormData({ ...editFormData, time: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mục tiêu hoạt động:</label>
                <textarea
                  rows={2}
                  value={editFormData.goal}
                  onChange={(e) => setEditFormData({ ...editFormData, goal: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Cách tiến hành (- Hoạt động của GV, + Hoạt động của HS):
                </label>
                <textarea
                  rows={6}
                  value={editFormData.procedure}
                  onChange={(e) => setEditFormData({ ...editFormData, procedure: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs font-mono"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Câu hỏi gợi mở & câu trả lời dự kiến (nếu có):
                </label>
                <textarea
                  rows={2}
                  value={editFormData.questionsAndAnswers}
                  onChange={(e) => setEditFormData({ ...editFormData, questionsAndAnswers: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Nhận xét, đánh giá & chốt kiến thức:
                </label>
                <textarea
                  rows={2}
                  value={editFormData.assessmentAndConsolidation}
                  onChange={(e) => setEditFormData({ ...editFormData, assessmentAndConsolidation: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Dự kiến sản phẩm:</label>
                <input
                  type="text"
                  value={editFormData.expectedOutput}
                  onChange={(e) => setEditFormData({ ...editFormData, expectedOutput: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={handleSaveActivityEdit}
                className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 cursor-pointer flex items-center gap-1 shadow-xs"
              >
                <Check className="w-3.5 h-3.5" />
                Lưu thay đổi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: VIẾT LẠI MỘT HOẠT ĐỘNG VỚI AI */}
      {isRewriteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Viết lại hoạt động với AI:{' '}
                  {(rewriteOrderedIndex !== null
                    ? currentPlan.periods?.[rewritePeriodIndex ?? activePreviewPeriodIndex]?.orderedActivities?.[rewriteOrderedIndex]?.name
                    : undefined) ||
                    currentPlan.periods?.[rewritePeriodIndex ?? activePreviewPeriodIndex]?.activities?.[rewriteActivityKey]?.name ||
                    currentPlan.activities[rewriteActivityKey]?.name}
                </h3>
              </div>
              <button
                onClick={() => setIsRewriteModalOpen(false)}
                className="p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Hệ thống sẽ chỉ viết lại hoạt động này theo yêu cầu của Thầy Cô mà <strong>không làm thay đổi</strong> các phần còn lại của giáo án.
            </p>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Yêu cầu điều chỉnh của giáo viên:
              </label>
              <textarea
                rows={3}
                value={rewriteUserPrompt}
                onChange={(e) => setRewriteUserPrompt(e.target.value)}
                placeholder="VD: Làm cho hoạt động vui nhộn hơn, chia nhóm 4, tích hợp trò chơi tiếp sức..."
                className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-800"
              />
              <div className="flex flex-wrap gap-1 mt-2">
                <span className="text-[10px] text-slate-500 font-semibold self-center mr-1">Gợi ý nhanh:</span>
                {rewriteActivityKey === 'warmup' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setRewriteUserPrompt('Thực hiện hoạt động mở đầu theo tranh khởi động SGK: GV cho HS quan sát tranh, trao đổi cặp đôi, nói thành câu và giới thiệu bài.')
                      }
                      className="text-[10px] bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-300 rounded px-2 py-0.5 cursor-pointer font-medium"
                    >
                      + Tranh khởi động SGK
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRewriteUserPrompt('Tổ chức trò chơi ôn tập bài cũ: đọc to câu, đoạn ngắn hoặc trả lời câu hỏi đọc hiểu từ bài trước để kết nối vào bài mới.')
                      }
                      className="text-[10px] bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-300 rounded px-2 py-0.5 cursor-pointer font-medium"
                    >
                      + Trò chơi ôn tập bài cũ (đọc câu/đoạn)
                    </button>
                  </>
                )}
                {rewriteActivityKey === 'exploration' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setRewriteUserPrompt('Quy trình đọc chi tiết SGV: GV đọc mẫu, HS đọc nối tiếp câu lần 1, luyện tiếng/từ khó, đọc nối tiếp câu lần 2, hướng dẫn ngắt hơi câu dài, chia đoạn đọc nối tiếp đoạn, kết hợp giải nghĩa từ ngữ và minh họa, luyện đọc nhóm đôi, đọc toàn bài, nhận xét và chốt.')
                      }
                      className="text-[10px] bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-300 rounded px-2 py-0.5 cursor-pointer font-medium"
                    >
                      + Quy trình đọc chi tiết SGV (Tiết 1)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRewriteUserPrompt('Hoạt động khám phá và trả lời câu hỏi (15 phút) Tiết 2: HS đọc thầm, quan sát tranh, trao đổi nhóm đôi ba câu hỏi mục 3. GV tổ chức chia sẻ các câu hỏi đọc hiểu, HS chỉ tranh nói trình tự, GV nêu tình huống liên hệ thực tế, GV chốt nội dung bài học.')
                      }
                      className="text-[10px] bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-300 rounded px-2 py-0.5 cursor-pointer font-medium"
                    >
                      + Khám phá & trả lời câu hỏi (Tiết 2 - 15 phút)
                    </button>
                  </>
                )}
                {rewriteActivityKey === 'practice' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setRewriteUserPrompt('Hoạt động luyện tập và viết câu trả lời (14 phút) Tiết 2: HS đọc yêu cầu mục 4 và câu gợi ý, nhắc lại câu trả lời; GV ghi mẫu câu hoàn chỉnh; GV cùng HS nhận xét viết hoa chữ Đ, dấu phẩy, dấu chấm; HS đọc lại câu xác định tiếng dễ sai và viết bảng con; HS viết câu vào vở; GV quan sát tư thế, cầm bút, khoảng cách chữ, hỗ trợ HS viết chậm; HS tự đọc soát lỗi và đổi vở theo cặp tự sửa; GV nhận xét một số bài; GV chốt câu trả lời đúng nội dung đủ ý, chú ý chữ viết hoa và dấu câu.')
                      }
                      className="text-[10px] bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300 rounded px-2 py-0.5 cursor-pointer font-medium"
                    >
                      + Luyện viết câu trả lời (Tiết 2 - 14 phút)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRewriteUserPrompt('Hoạt động củng cố và kết nối (3 phút): GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc. GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.')
                      }
                      className="text-[10px] bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-300 rounded px-2 py-0.5 cursor-pointer font-medium"
                    >
                      + Củng cố và kết nối (Tiết 1 - 3 phút)
                    </button>
                  </>
                )}
                {rewriteActivityKey === 'application' && (
                  <button
                    type="button"
                    onClick={() =>
                      setRewriteUserPrompt('Hoạt động vận dụng và kết thúc buổi học (3 phút) Tiết 2: HS nói với bạn bên cạnh câu liên hệ thực tế; một số HS chia sẻ việc sẽ thực hiện ở nhà; GV nhận xét, nhắc nhở giữ gìn vệ sinh phòng bệnh và chuẩn bị cho buổi học tiếp theo.')
                    }
                    className="text-[10px] bg-cyan-50 text-cyan-800 hover:bg-cyan-100 border border-cyan-300 rounded px-2 py-0.5 cursor-pointer font-medium"
                  >
                    + Vận dụng & kết thúc buổi học (Tiết 2 - 3 phút)
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    setRewriteUserPrompt('Thêm hệ thống câu hỏi phân hóa 3 nhóm A-B-C với câu trả lời dự kiến ngay sau mỗi câu hỏi.')
                  }
                  className="text-[10px] bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 rounded px-2 py-0.5 cursor-pointer font-medium"
                >
                  + Câu hỏi phân hóa A-B-C
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setRewriteUserPrompt('Tăng cường liên hệ thực tế gần gũi, câu hỏi mở rộng và lời nhận xét giáo dục sâu sắc không khẩu hiệu.')
                  }
                  className="text-[10px] bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 rounded px-2 py-0.5 cursor-pointer font-medium"
                >
                  + Liên hệ thực tế sâu sắc
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setRewriteUserPrompt('Chi tiết hóa lời nói trực tiếp của giáo viên và cách hỗ trợ học sinh còn gặp khó khăn.')
                  }
                  className="text-[10px] bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded px-2 py-0.5 cursor-pointer font-medium"
                >
                  + Chi tiết hóa lời dẫn GV
                </button>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsRewriteModalOpen(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={handleExecuteRewrite}
                disabled={isRewriting}
                className="px-4 py-2 bg-purple-600 text-white text-xs font-bold rounded-lg hover:bg-purple-700 cursor-pointer flex items-center gap-1.5 shadow-xs disabled:opacity-50"
              >
                {isRewriting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                {isRewriting ? 'Đang viết lại...' : 'Tiến hành viết lại'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: KIỂM TRA CHÍNH TẢ, DẤU TIẾNG VIỆT & CHUẨN HÓA ĐỊNH DẠNG CV 2345 */}
      {isSpellModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Kiểm tra Chính tả, Dấu tiếng Việt & Chuẩn hóa Định dạng CV 2345
                  </h3>
                  <p className="text-xs text-slate-500">
                    Khử triệt để dấu rời (ˆ, ´, ˋ...), chuẩn hóa Unicode dựng sẵn (NFC) và bảo vệ công thức toán học.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSpellModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex items-center border-b border-slate-200 px-5 pt-2 bg-white gap-2">
              <button
                type="button"
                onClick={() => setActiveTabSpell('issues')}
                className={`py-2 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                  activeTabSpell === 'issues'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Kết quả kiểm tra giáo án hiện tại
              </button>
              <button
                type="button"
                onClick={() => setActiveTabSpell('tester')}
                className={`py-2 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                  activeTabSpell === 'tester'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Công cụ thử nghiệm & đối chiếu văn bản
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              {activeTabSpell === 'issues' && (
                <>
                  {/* Metric Summary Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <span className="text-[11px] text-slate-500 block">Tổng số từ đã quét</span>
                      <strong className="text-lg font-bold text-slate-900">
                        {spellAuditResult?.totalWords.toLocaleString('vi-VN') || 0}
                      </strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <span className="text-[11px] text-slate-500 block">Số lỗi phát hiện</span>
                      <strong
                        className={`text-lg font-bold ${
                          (spellAuditResult?.totalIssues || 0) - resolvedIssueIds.size === 0
                            ? 'text-emerald-600'
                            : 'text-amber-600'
                        }`}
                      >
                        {Math.max(0, (spellAuditResult?.totalIssues || 0) - resolvedIssueIds.size)} lỗi
                      </strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <span className="text-[11px] text-slate-500 block">Bảng mã tiêu chuẩn</span>
                      <strong className="text-xs font-bold text-blue-700 block mt-1">Unicode NFC</strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <span className="text-[11px] text-slate-500 block">Bảo toàn công thức</span>
                      <strong className="text-xs font-bold text-emerald-700 block mt-1">100% An toàn</strong>
                    </div>
                  </div>

                  {/* Master Action Banner when issues are present */}
                  {spellAuditResult &&
                  spellAuditResult.issues.filter((i) => !resolvedIssueIds.has(i.id)).length > 0 ? (
                    <div className="p-4 rounded-xl bg-indigo-50/80 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <strong className="text-xs text-indigo-950 block">
                          Phát hiện {spellAuditResult.issues.filter((i) => !resolvedIssueIds.has(i.id)).length} điểm cần chuẩn hóa:
                        </strong>
                        <p className="text-[11px] text-indigo-700">
                          Bao gồm dấu rời, ký tự lặp hoặc khoảng cách trước dấu câu. Bạn có thể tự động sửa toàn bộ bằng một thao tác.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyAllFixes}
                        className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer shrink-0 transition-all"
                      >
                        Áp dụng sửa tất cả
                      </button>
                    </div>
                  ) : (
                    <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                      <div className="inline-flex p-3 rounded-full bg-emerald-100 text-emerald-700 mb-1">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="text-sm font-bold text-emerald-950">
                        Giáo án đạt 100% chuẩn chính tả & bảng mã Unicode dựng sẵn (NFC)!
                      </h4>
                      <p className="text-xs text-emerald-800 max-w-lg mx-auto">
                        Không phát hiện dấu rời (ˆ, ´, ˋ...), ký tự lạ hay lỗi khoảng cách trước dấu câu. Toàn bộ các phân số và công thức toán học đã được bảo toàn tuyệt đối.
                      </p>
                      <div className="pt-2 flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={runPlanSpellingAudit}
                          className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 cursor-pointer"
                        >
                          Quét lại giáo án
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Issue List Table */}
                  {spellAuditResult &&
                    spellAuditResult.issues.length > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                          <span>Chi tiết danh sách cần đối chiếu:</span>
                          <span className="text-[11px] text-slate-500 font-normal">
                            Đã xử lý: {resolvedIssueIds.size} / {spellAuditResult.issues.length}
                          </span>
                        </div>

                        <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-72 overflow-y-auto">
                          {spellAuditResult.issues.map((issue) => {
                            const isResolved = resolvedIssueIds.has(issue.id);
                            return (
                              <div
                                key={issue.id}
                                className={`p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${
                                  isResolved ? 'bg-slate-50/50 opacity-60' : 'bg-white hover:bg-slate-50'
                                }`}
                              >
                                <div className="space-y-1 flex-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800">
                                      {issue.category === 'floating_accent'
                                        ? 'Dấu rời / Dấu mũ'
                                        : issue.category === 'punctuation_spacing'
                                        ? 'Khoảng cách dấu câu'
                                        : 'Bảng mã'}
                                    </span>
                                    <span className="text-[11px] text-slate-500 italic">Vị trí: {issue.location}</span>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <span className="line-through text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded font-mono font-semibold">
                                      {issue.original}
                                    </span>
                                    <span className="text-slate-400">&rarr;</span>
                                    <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-mono font-bold">
                                      {issue.suggested}
                                    </span>
                                  </div>

                                  <p className="text-[11px] text-slate-600 font-sans">{issue.context}</p>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  {isResolved ? (
                                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md flex items-center gap-1">
                                      <Check className="w-3 h-3" />
                                      Đã sửa
                                    </span>
                                  ) : (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => handleFixSingleIssue(issue)}
                                        className="px-2.5 py-1 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg cursor-pointer"
                                      >
                                        Sửa từ này
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setResolvedIssueIds((prev) => new Set([...prev, issue.id]))}
                                        className="px-2 py-1 text-xs text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
                                      >
                                        Bỏ qua
                                      </button>
                                    </>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                </>
              )}

              {activeTabSpell === 'tester' && (
                <div className="space-y-4 text-xs">
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900">
                    <strong className="block mb-1">Công cụ kiểm thử & đối chiếu trực tiếp:</strong>
                    <span>
                      Dán bất kỳ đoạn văn bản nào có dấu rời (ví dụ: "tiếˆn hành", "băng giấ´y", "tô tiế´p", "mấ´y", "bằˋng nhau") để đối chiếu trước và sau chuẩn hóa.
                    </span>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Chuỗi văn bản kiểm thử:</label>
                    <textarea
                      rows={3}
                      value={testInputText}
                      onChange={(e) => setTestInputText(e.target.value)}
                      className="w-full text-xs rounded-xl border border-slate-200 p-2.5 text-slate-800 font-mono focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const clean = normalizeVietnameseText(testInputText);
                        setTestOutputResult(clean);
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg cursor-pointer shadow-xs"
                    >
                      Tiến hành chuẩn hóa ngay
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTestInputText('Cách tiếˆn hành làm băng giấ´y và tô tiế´p mấ´y phần cho tấ´t cả bằˋng nhau bài toán : tính 2/8 + 3/8 = 5/8');
                        setTestOutputResult('');
                      }}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer"
                    >
                      Nạp mẫu kiểm thử chuẩn
                    </button>
                  </div>

                  {testOutputResult && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <strong className="font-bold text-slate-900 block">Kết quả sau khi chuẩn hóa (Unicode NFC):</strong>
                      <div className="p-3 bg-white rounded-lg border border-slate-200 font-mono text-emerald-900 text-xs leading-relaxed">
                        {testOutputResult}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        &bull; Đã khử các ký tự modifier (ˆ, ´, ˋ).<br/>
                        &bull; Đã chuẩn hóa khoảng cách trước/sau dấu hai chấm (:).<br/>
                        &bull; Bảo toàn nguyên vẹn phân số 2/8 + 3/8 = 5/8.
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                Quy chuẩn: Thông tư 02/2025/TT-BGDĐT & Công văn 2345/BGDĐT-GDTH
              </span>
              <button
                type="button"
                onClick={() => setIsSpellModalOpen(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-lg cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ======================================================================== */}
      {/* MODAL 5: 8-STEP PROGRESS UI INDICATOR FOR LESSON PLAN GENERATION */}
      {/* ======================================================================== */}
      {isGenerationProgressOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-fade-in space-y-0">
            {/* Header */}
            <div className="p-5 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/30 text-amber-300 rounded-2xl border border-blue-400/30">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base sm:text-lg">
                    AI ĐANG BIÊN SOẠN KẾ HOẠCH BÀI DẠY...
                  </h3>
                  <p className="text-xs text-blue-200">
                    Tiến trình 8 bước tự động &bull; {topic} (Môn {subject} - Lớp {grade})
                  </p>
                </div>
              </div>
              {!isLoading && (
                <button
                  type="button"
                  onClick={() => setIsGenerationProgressOpen(false)}
                  className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 text-lg font-bold cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Overall Progress Bar */}
            <div className="p-5 bg-slate-50 border-b border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">
                  {generationCurrentStep === 8
                    ? '🎉 Hoàn tất biên soạn 100%'
                    : generationStepError
                    ? '⚠️ Tạm dừng ở ' + (GENERATION_STEPS.find((s) => s.step === generationStepError.step)?.title || 'bước xử lý')
                    : `Đang thực hiện ${generationCurrentStep}/8: ${GENERATION_STEPS.find((s) => s.step === generationCurrentStep)?.title || ''}`}
                </span>
                <span className="text-blue-700 font-extrabold font-mono">
                  {Math.round((generationCurrentStep / 8) * 100)}%
                </span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden p-0.5 border border-slate-300">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    generationStepError
                      ? 'bg-rose-600'
                      : generationCurrentStep === 8
                      ? 'bg-emerald-600'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600'
                  }`}
                  style={{ width: `${(generationCurrentStep / 8) * 100}%` }}
                />
              </div>
            </div>

            {/* 8 Step Items List */}
            <div className="p-5 max-h-[50vh] overflow-y-auto space-y-2.5">
              {GENERATION_STEPS.map((s) => {
                const isDone = generationCurrentStep > s.step || generationCurrentStep === 8;
                const isCurrent = generationCurrentStep === s.step && !isDone && !generationStepError;
                const isError = generationStepError && generationStepError.step === s.step;

                return (
                  <div
                    key={s.step}
                    className={`p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                      isError
                        ? 'bg-rose-50 border-rose-300 text-rose-950 ring-1 ring-rose-200'
                        : isDone
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                        : isCurrent
                        ? 'bg-blue-50/80 border-blue-300 text-blue-950 ring-2 ring-blue-400 shadow-xs'
                        : 'bg-slate-50/50 border-slate-200 text-slate-500 opacity-60'
                    }`}
                  >
                    <div className="pt-0.5 shrink-0">
                      {isDone ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                          ✓
                        </div>
                      ) : isError ? (
                        <div className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-xs">
                          ✕
                        </div>
                      ) : isCurrent ? (
                        <RefreshCw className="w-5 h-5 animate-spin text-blue-600" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-slate-300 text-slate-400 flex items-center justify-center text-[10px] font-bold">
                          {s.step}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 text-xs space-y-0.5">
                      <div className="font-extrabold text-xs flex items-center justify-between">
                        <span>{s.title}</span>
                        {isDone && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">Xong</span>}
                        {isCurrent && <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded animate-pulse">Đang xử lý...</span>}
                      </div>
                      <p className="text-[11px] opacity-90 leading-snug">{s.desc}</p>

                      {isError && (
                        <div className="mt-2 p-2.5 bg-rose-100/80 rounded-xl border border-rose-300 text-rose-900 text-[11px] space-y-1.5 font-sans">
                          <div className="font-bold flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-700" />
                            <span>Chi tiết lỗi tại {s.title}:</span>
                          </div>
                          <p className="font-mono text-[10.5px] bg-white p-2 rounded border border-rose-200 break-words">
                            {generationStepError.message}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer with Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setIsGenerationProgressOpen(false);
                  setIsDiagnosticModalOpen(true);
                  runSystemDiagnostics();
                }}
                className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-300 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <Wrench className="w-4 h-4 text-indigo-700" />
                <span>Chẩn đoán hệ thống</span>
              </button>

              <div className="flex items-center gap-2">
                {generationStepError && (
                  <button
                    type="button"
                    onClick={handleGenerateAI}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-xs transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{generationStepError.step === 5 ? 'Thử lại Bước 5' : 'Thử lại ngay'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsGenerationProgressOpen(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold cursor-pointer"
                >
                  {generationCurrentStep === 8 ? 'Đóng & Xem kết quả' : 'Đóng cửa sổ'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================== */}
      {/* MODAL 6: ADMINISTRATOR SYSTEM DIAGNOSTIC MODAL ("Kiểm tra hệ thống") */}
      {/* ======================================================================== */}
      {isDiagnosticModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto no-print">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200 animate-fade-in">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-500/30 text-teal-300 rounded-2xl border border-indigo-400/30">
                  <Wrench className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base sm:text-lg">
                    KIỂM TRA HỆ THỐNG TẠO KẾ HOẠCH BÀI DẠY
                  </h3>
                  <p className="text-xs text-indigo-200">
                    Chẩn đoán toàn diện 6 thành phần: Backend, Gemini API, CT GDPT 2018 & Engine
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsDiagnosticModalOpen(false)}
                className="text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10 text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Diagnostic Control Bar */}
            <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 flex-wrap shrink-0">
              <div className="text-xs text-slate-700">
                Trạng thái: <strong>{isRunningDiagnostics ? 'Đang chạy kiểm tra...' : 'Sẵn sàng chẩn đoán'}</strong>
              </div>
              <button
                type="button"
                onClick={runSystemDiagnostics}
                disabled={isRunningDiagnostics}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-2 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isRunningDiagnostics ? 'animate-spin' : ''}`} />
                <span>Bắt đầu kiểm tra toàn hệ thống</span>
              </button>
            </div>

            {/* Checks List */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs">
              {diagnosticChecks.map((check) => {
                const isSuccess = check.status === 'success';
                const isFailed = check.status === 'failed';
                const isRunning = check.status === 'running';

                return (
                  <div
                    key={check.id}
                    className={`p-3.5 rounded-2xl border transition-all space-y-1.5 ${
                      isSuccess
                        ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                        : isFailed
                        ? 'bg-rose-50 border-rose-300 text-rose-950'
                        : isRunning
                        ? 'bg-blue-50 border-blue-300 text-blue-950'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 flex items-center gap-2">
                        {isSuccess && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {isFailed && <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        {isRunning && <RefreshCw className="w-4 h-4 text-blue-600 animate-spin shrink-0" />}
                        {!isSuccess && !isFailed && !isRunning && <Activity className="w-4 h-4 text-slate-400 shrink-0" />}
                        <span>{check.title}</span>
                      </h4>

                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-md border ${
                          isSuccess
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : isFailed
                            ? 'bg-rose-100 text-rose-800 border-rose-300'
                            : isRunning
                            ? 'bg-blue-100 text-blue-800 border-blue-300 animate-pulse'
                            : 'bg-slate-200 text-slate-700 border-slate-300'
                        }`}
                      >
                        {isSuccess
                          ? 'THÀNH CÔNG'
                          : isFailed
                          ? 'THẤT BẠI'
                          : isRunning
                          ? 'ĐANG KIỂM TRA...'
                          : 'CHƯA KIỂM CHỨNG'}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-600 font-medium">{check.description}</p>

                    {check.message && (
                      <div className="text-[11.5px] font-semibold pt-1">
                        👉 {check.message}
                      </div>
                    )}

                    {check.details && (
                      <div className="mt-1.5 p-2 bg-white/90 rounded-lg border border-slate-200 text-[10.5px] font-mono break-words text-slate-800">
                        {check.details}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-slate-500">
                Hệ thống chẩn đoán EduNLS AI &bull; Phiên bản 1.2.0
              </span>
              <button
                type="button"
                onClick={() => setIsDiagnosticModalOpen(false)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================== */}
      {/* MODAL 7: 8-STAGE LESSON PLAN QUALITY AUDIT MODAL ("Kiểm tra kế hoạch bài dạy") */}
      {/* ======================================================================== */}
      <LessonPlanAuditModal
        isOpen={isQualityAuditModalOpen}
        onClose={() => setIsQualityAuditModalOpen(false)}
        plan={currentPlan}
        onPlanUpdate={(updated) => {
          const validated = deepNormalizeLessonPlan(updated);
          setCurrentPlan(validated);
        }}
        onExportWord={handleDirectExportWord}
        onExportPdf={handleExportPdf}
      />

      {/* ======================================================================== */}
      {/* MODAL 9: TRA CỨU CHUẨN CHƯƠNG TRÌNH GDPT 2018 TỔNG THỂ (CẤP TIỂU HỌC) */}
      {/* ======================================================================== */}
      {isGdptModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto no-print">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
            {/* Modal Header */}
            <div className="p-5 bg-linear-to-r from-blue-700 to-indigo-800 text-white flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-200" />
                  <h3 className="font-extrabold text-base tracking-tight">
                    CHƯƠNG TRÌNH GIÁO DỤC PHỔ THÔNG 2018 TỔNG THỂ – CẤP TIỂU HỌC
                  </h3>
                </div>
                <p className="text-xs text-blue-100 mt-1">
                  Căn cứ Thông tư 32/2018/TT-BGDĐT & Thông tư 13/2022/TT-BGDĐT • Đang tra cứu: <strong className="underline text-white">Khối Lớp {grade}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGdptModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-200 bg-slate-50 px-5 pt-3 gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setGdptActiveTab('plan')}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-all cursor-pointer ${
                  gdptActiveTab === 'plan'
                    ? 'bg-white text-blue-700 border-t-2 border-x border-blue-600 border-b-transparent shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Kế hoạch & Thời lượng Lớp {grade}
              </button>
              <button
                type="button"
                onClick={() => setGdptActiveTab('qualities')}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-all cursor-pointer ${
                  gdptActiveTab === 'qualities'
                    ? 'bg-white text-blue-700 border-t-2 border-x border-blue-600 border-b-transparent shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2. 5 Phẩm chất chủ yếu
              </button>
              <button
                type="button"
                onClick={() => setGdptActiveTab('general_comp')}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-all cursor-pointer ${
                  gdptActiveTab === 'general_comp'
                    ? 'bg-white text-blue-700 border-t-2 border-x border-blue-600 border-b-transparent shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                3. 3 Năng lực chung
              </button>
              <button
                type="button"
                onClick={() => setGdptActiveTab('specific_comp')}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-all cursor-pointer ${
                  gdptActiveTab === 'specific_comp'
                    ? 'bg-white text-blue-700 border-t-2 border-x border-blue-600 border-b-transparent shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                4. Năng lực đặc thù ({subject})
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-slate-800 text-xs leading-relaxed flex-1">
              {/* TAB 1: KẾ HOẠCH & THỜI LƯỢNG MÔN HỌC */}
              {gdptActiveTab === 'plan' && (
                <div className="space-y-4">
                  {(() => {
                    const plan = getGdpt2018CurriculumByGrade(Number(grade) || 1);
                    return (
                      <>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-2">
                          <div className="font-bold text-blue-900 text-sm flex items-center justify-between">
                            <span>Khung Thời Lượng Giáo Dục Khối Lớp {plan.grade} (Cấp Tiểu học)</span>
                            <span className="text-xs bg-blue-700 text-white px-2.5 py-0.5 rounded-full font-mono">
                              {plan.weeksPerYear} tuần thực học / năm
                            </span>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-slate-700">
                            <div className="bg-white p-2 rounded-lg border border-blue-100">
                              <span className="text-[10px] text-slate-500 block">Thời lượng mỗi tiết:</span>
                              <strong className="text-blue-900 text-sm">{plan.minutesPerLesson} phút</strong>
                            </div>
                            <div className="bg-white p-2 rounded-lg border border-blue-100">
                              <span className="text-[10px] text-slate-500 block">Số tiết / ngày (2 buổi):</span>
                              <strong className="text-blue-900 text-sm">Không quá {plan.lessonsPerDayMax} tiết</strong>
                            </div>
                            <div className="bg-white p-2 rounded-lg border border-blue-100">
                              <span className="text-[10px] text-slate-500 block">Tổng tiết bắt buộc / năm:</span>
                              <strong className="text-blue-900 text-sm">{plan.totalCompulsoryPeriodsPerYear} tiết</strong>
                            </div>
                            <div className="bg-white p-2 rounded-lg border border-blue-100">
                              <span className="text-[10px] text-slate-500 block">Tiết trung bình / tuần:</span>
                              <strong className="text-blue-900 text-sm">{plan.averageCompulsoryPeriodsPerWeek} tiết</strong>
                            </div>
                          </div>
                          <div className="text-[11px] text-blue-950 pt-1">
                            <strong>Trọng tâm sư phạm:</strong> {plan.pedagogicalFocus}
                          </div>
                        </div>

                        {/* Subject Table */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                                <th className="p-2.5 w-10 text-center">STT</th>
                                <th className="p-2.5">Môn học / Hoạt động giáo dục</th>
                                <th className="p-2.5 text-center">Loại môn</th>
                                <th className="p-2.5 text-center">Tiết / Năm</th>
                                <th className="p-2.5 text-center">Tiết / Tuần</th>
                                <th className="p-2.5">Ghi chú đặc thù CT 2018</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {plan.subjects.map((s, idx) => (
                                <tr
                                  key={s.subject}
                                  className={s.subject.toLowerCase() === subject.toLowerCase() ? 'bg-amber-50/70 font-semibold text-slate-900' : 'hover:bg-slate-50'}
                                >
                                  <td className="p-2.5 text-center text-slate-500">{idx + 1}</td>
                                  <td className="p-2.5 flex items-center gap-1.5">
                                    <span>{s.subject}</span>
                                    {s.subject.toLowerCase() === subject.toLowerCase() && (
                                      <span className="px-1.5 py-0.2 bg-amber-200 text-amber-900 text-[9px] rounded font-bold">Đang chọn</span>
                                    )}
                                  </td>
                                  <td className="p-2.5 text-center">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${s.isCompulsory ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                                      {s.isCompulsory ? 'Bắt buộc' : 'Tự chọn'}
                                    </span>
                                  </td>
                                  <td className="p-2.5 text-center font-bold text-blue-900">{s.periodsPerYear}</td>
                                  <td className="p-2.5 text-center font-bold text-indigo-900">{s.periodsPerWeek}</td>
                                  <td className="p-2.5 text-slate-600 text-[11px]">{s.notes || '—'}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {/* TAB 2: 5 PHẨM CHẤT CHỦ YẾU */}
              {gdptActiveTab === 'qualities' && (
                <div className="space-y-4">
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950 text-xs">
                    <strong>5 Phẩm chất chủ yếu (Trang 38–43 Thông tư):</strong> Cấp Tiểu học tập trung hình thành thói quen tốt, nề nếp kỷ luật, tình yêu gia đình, quê hương đất nước và lòng nhân ái.
                  </div>
                  <div className="space-y-3">
                    {GDPT_2018_PRIMARY_QUALITIES.map((q) => (
                      <div key={q.quality} className="border border-slate-200 rounded-xl p-3.5 bg-white space-y-2">
                        <div className="font-extrabold text-blue-900 text-sm flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                          <span>Phẩm chất: {q.quality}</span>
                        </div>
                        {q.aspects.map((asp, i) => (
                          <div key={i} className="pl-3 border-l-2 border-blue-200 space-y-1">
                            <span className="text-[11px] font-bold text-slate-700">{asp.title}:</span>
                            <ul className="list-disc list-inside space-y-1 text-slate-600 text-[11px]">
                              {asp.primarySchoolCriteria.map((crit, idx) => (
                                <li key={idx} className="leading-relaxed">{crit}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: 3 NĂNG LỰC CHUNG */}
              {gdptActiveTab === 'general_comp' && (
                <div className="space-y-4">
                  <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-950 text-xs">
                    <strong>3 Năng lực chung (Trang 43–49 Thông tư):</strong> Hình thành và phát triển qua tất cả các môn học và hoạt động giáo dục cấp Tiểu học.
                  </div>
                  <div className="space-y-3">
                    {GDPT_2018_PRIMARY_GENERAL_COMPETENCIES.map((c) => (
                      <div key={c.competency} className="border border-slate-200 rounded-xl p-3.5 bg-white space-y-2">
                        <div className="font-extrabold text-indigo-900 text-sm flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                          <span>{c.competency}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
                          {c.components.map((comp, idx) => (
                            <div key={idx} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                              <span className="font-bold text-slate-800 text-[11px] block">{comp.name}</span>
                              <ul className="list-disc list-inside space-y-1 text-slate-600 text-[10px]">
                                {comp.primarySchoolCriteria.map((crit, ci) => (
                                  <li key={ci} className="leading-snug">{crit}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: NĂNG LỰC ĐẶC THÙ */}
              {gdptActiveTab === 'specific_comp' && (
                <div className="space-y-4">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-950 text-xs">
                    <strong>Yêu cầu cần đạt về Năng lực đặc thù (Trang 50–52 Thông tư):</strong> Áp dụng chuẩn cho từng môn học ở cấp Tiểu học.
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.entries(GDPT_2018_PRIMARY_SPECIFIC_COMPETENCIES).map(([subjKey, spec]) => (
                      <div
                        key={subjKey}
                        className={`p-3.5 rounded-xl border transition-all ${
                          subjKey.toLowerCase() === subject.toLowerCase()
                            ? 'bg-amber-50/80 border-amber-300 ring-2 ring-amber-400 shadow-sm'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <strong className="text-slate-900 text-xs flex items-center gap-1.5">
                            {subjKey} &bull; {spec.competency}
                          </strong>
                          {subjKey.toLowerCase() === subject.toLowerCase() && (
                            <span className="px-2 py-0.5 bg-amber-500 text-white text-[9px] font-bold rounded">
                              Đang chọn
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-600 mb-1.5">
                          <strong>Thành phần cốt lõi:</strong> {spec.components.join(', ')}
                        </div>
                        <p className="text-[11px] text-slate-700 leading-relaxed italic bg-white/70 p-2 rounded border border-slate-100">
                          "{spec.primarySchoolDescription}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                Chuẩn CT GDPT 2018 tự động làm Grounding & Guardrail chuẩn hóa cho mọi Kế hoạch bài dạy
              </span>
              <button
                type="button"
                onClick={() => setIsGdptModalOpen(false)}
                className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs transition-colors"
              >
                Đã hiểu & Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 12. Modal Tra cứu Công văn & Ma trận Lồng ghép Môn Toán Lớp 1 (TOAN1_KNTT_KHBD) */}
      {isToan1ModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-linear-to-r from-amber-600 via-amber-700 to-orange-700 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shadow-inner">
                  <ShieldCheck className="w-6 h-6 text-amber-100" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
                    <span>Hướng dẫn Chuyên môn & Lồng ghép Môn Toán Lớp 1</span>
                    <span className="px-2 py-0.5 bg-white/20 text-amber-100 text-[10px] rounded-full font-mono">
                      TOAN1_KNTT_KHBD
                    </span>
                  </h3>
                  <p className="text-xs text-amber-100/90 font-medium mt-0.5">
                    Tích hợp 5 Văn bản: CV 2345 • QĐ 3439 (AI) • TT 08/2024 (GDQPAN) • TT 02/2025 & TT 18/2026 (NLS) • GDĐP Đồng Nai
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsToan1ModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex items-center border-b border-slate-200 bg-slate-50 px-4 pt-2 gap-1 overflow-x-auto shrink-0">
              <button
                type="button"
                onClick={() => setToan1ActiveTab('ai_qd3439')}
                className={`px-3 py-2 text-xs font-bold rounded-t-lg transition-colors border-b-2 cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  toan1ActiveTab === 'ai_qd3439'
                    ? 'border-amber-600 text-amber-900 bg-white shadow-xs'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>1. Lồng ghép Trí tuệ nhân tạo (AI - QĐ 3439)</span>
              </button>
              <button
                type="button"
                onClick={() => setToan1ActiveTab('cv2345')}
                className={`px-3 py-2 text-xs font-bold rounded-t-lg transition-colors border-b-2 cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  toan1ActiveTab === 'cv2345'
                    ? 'border-amber-600 text-amber-900 bg-white shadow-xs'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-amber-600" />
                <span>2. Khung KHBD Chuẩn (CV 2345)</span>
              </button>
              <button
                type="button"
                onClick={() => setToan1ActiveTab('anqp')}
                className={`px-3 py-2 text-xs font-bold rounded-t-lg transition-colors border-b-2 cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  toan1ActiveTab === 'anqp'
                    ? 'border-amber-600 text-amber-900 bg-white shadow-xs'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                <span>3. GD Quốc phòng & An ninh (TT 08/2024)</span>
              </button>
              <button
                type="button"
                onClick={() => setToan1ActiveTab('nls')}
                className={`px-3 py-2 text-xs font-bold rounded-t-lg transition-colors border-b-2 cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  toan1ActiveTab === 'nls'
                    ? 'border-amber-600 text-amber-900 bg-white shadow-xs'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                <span>4. Năng lực số (TT 02/2025 & TT 18/2026)</span>
              </button>
              <button
                type="button"
                onClick={() => setToan1ActiveTab('gddp')}
                className={`px-3 py-2 text-xs font-bold rounded-t-lg transition-colors border-b-2 cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  toan1ActiveTab === 'gddp'
                    ? 'border-amber-600 text-amber-900 bg-white shadow-xs'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-amber-600" />
                <span>5. GD Địa phương Đồng Nai (5 Chủ đề)</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              {toan1ActiveTab === 'ai_qd3439' && (
                <div className="space-y-4">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-950 text-xs leading-relaxed">
                    <strong>Căn cứ:</strong> Quyết định số 3439/QĐ-BGDĐT ngày 15/12/2025 của Bộ GD&ĐT ban hành Khung giáo dục Trí tuệ nhân tạo (AI) cho học sinh phổ thông và Kế hoạch số 139/KH-TH của Trường TH Tân Phong 1 (Tân Triều, Đồng Nai, ngày 16/3/2026).
                    <div className="mt-1 text-amber-800">
                      Môn Toán Lớp 1 Học kì II được thiết kế lồng ghép AI từ <strong>Tuần 26 đến Tuần 33</strong> nhằm giúp học sinh bước đầu làm quen với AI, nhận biết thiết bị AI (camera là mắt, micro là tai), hiểu AI có khả năng hiểu mệnh lệnh đơn giản và hỗ trợ học toán vui vẻ.
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center justify-between">
                      <span>Bảng Phân Bổ Lồng Ghép AI Môn Toán 1 (Học kì II)</span>
                      <span className="text-[11px] text-slate-500 font-normal">Nhấp vào một bài để tự động điền vào biểu mẫu</span>
                    </h4>

                    <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
                      {Object.entries(TOAN1_AI_INTEGRATION_MATRIX).map(([wStr, item]) => {
                        const wNum = Number(wStr);
                        return (
                          <div key={wStr} className="p-3.5 bg-white hover:bg-amber-50/50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div className="space-y-1 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="px-2 py-0.5 bg-amber-600 text-white font-bold text-[10px] rounded">
                                  Tuần {wNum}
                                </span>
                                <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-mono text-[10px] rounded font-bold">
                                  {item.period}
                                </span>
                                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                                  {item.lessonTitle}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-600">
                                <strong className="text-slate-800">Chủ đề AI:</strong> {item.aiTopic}
                              </div>
                              <div className="text-[11px] text-amber-900 bg-amber-50/80 p-2 rounded border border-amber-100">
                                <strong>Hoạt động lồng ghép:</strong> {item.aiActivity}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                <em>Đồ dùng / Thiết bị:</em> {item.equipment}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setTopic(item.lessonTitle);
                                setWeek(wNum);
                                setTextbookVolume('tap_2');
                                setGrade(1);
                                setSubject('Toán');
                                setCurrentPeriodIndex(1);
                                setSelectedPeriodIndices([1]);
                                setScopeMode('single_period');
                                setIsToan1ModalOpen(false);
                              }}
                              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg cursor-pointer shrink-0 transition-colors shadow-xs"
                            >
                              Áp dụng bài này
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {toan1ActiveTab === 'cv2345' && (
                <div className="space-y-3.5 text-xs text-slate-700 leading-relaxed">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-950">
                    <strong>Công văn 2345/BGDĐT-GDTH:</strong> Hướng dẫn xây dựng kế hoạch giáo dục của nhà trường và kế hoạch bài dạy cấp tiểu học. Môn Toán Lớp 1 có thời lượng 105 tiết/năm (3 tiết/tuần), mỗi tiết 35 phút.
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Quy định Cấu trúc 4 Hoạt động</span>
                      </div>
                      <p>• <strong>1. Mở đầu:</strong> Khởi động, kết nối tạo tâm thế vui vẻ qua trò chơi, câu đố, bài hát (không dùng kiến thức chưa học).</p>
                      <p>• <strong>2. Hình thành kiến thức:</strong> Trực quan sinh động trên que tính, khối lập phương, chấm tròn, thẻ số. Giáo viên gợi mở, học sinh thực hành và chốt quy tắc.</p>
                      <p>• <strong>3. Luyện tập, thực hành:</strong> Lần lượt các bài tập 1, 2, 3 SGK từ mức nhận biết đến thông hiểu. Lời thoại đối thoại chi tiết.</p>
                      <p>• <strong>4. Vận dụng, trải nghiệm:</strong> Liên hệ tình huống thực tế đời sống (đếm đồ vật quanh em, đo chiều dài đồ dùng, xem giờ).</p>
                    </div>

                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Kỷ luật Định dạng & Trình bày</span>
                      </div>
                      <p>• <strong>Không chia bảng 2 cột:</strong> Soạn thảo theo khổ giấy dọc A4, văn phong mạch lạc, rõ ràng.</p>
                      <p>• <strong>Không để mục "- Dự kiến sản phẩm:":</strong> Toàn bộ câu trả lời của học sinh được lồng ghép tự nhiên vào lời thoại.</p>
                      <p>• <strong>Lời thoại chuẩn mực:</strong> Mỗi lời thoại giáo viên (- GV: ...) và học sinh (+ HS: ...) đều xuống dòng riêng biệt.</p>
                      <p>• <strong>Bài dạy liên tục 2 tiết:</strong> Dạy trong 1 buổi học nên KHÔNG cách dòng phân tách tiết thừa.</p>
                      <p>• <strong>Cuối mỗi buổi:</strong> Có phần "Điều chỉnh sau bài dạy (nếu có):" kèm đúng 2 hàng dấu chấm dài hết dòng.</p>
                    </div>
                  </div>
                </div>
              )}

              {toan1ActiveTab === 'anqp' && (
                <div className="space-y-3.5 text-xs text-slate-700 leading-relaxed">
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-950">
                    <strong>Thông tư số 08/2024/TT-BGDĐT ngày 15/5/2024 của Bộ GD&ĐT:</strong> Hướng dẫn lồng ghép nội dung giáo dục quốc phòng và an ninh (GDQPAN) trong trường tiểu học.
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-slate-900">Mục tiêu & Phương thức lồng ghép GDQPAN môn Toán Lớp 1:</h5>
                    <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                      <li>
                        <strong>Bồi dưỡng tình cảm và phẩm chất:</strong> Hình thành ở học sinh tình yêu quê hương, đất nước, niềm tự hào dân tộc, yêu chuộng hòa bình, có lòng biết ơn đối với người có công với Tổ quốc.
                      </li>
                      <li>
                        <strong>Hình ảnh Quân đội & Công an Nhân dân:</strong> Lồng ghép hình ảnh chú bộ đội duyệt binh, chú bộ đội hải quân canh giữ biển đảo, chú công an giữ gìn trật tự an toàn giao thông vào các bài toán đếm số lượng, so sánh nhiều hơn - ít hơn, xếp hàng ngay ngắn.
                      </li>
                      <li>
                        <strong>Rèn luyện tác phong kỷ luật:</strong> Tập cho học sinh ý thức tự giác, chấp hành kỷ luật lớp học, xếp hàng ngay ngắn khi di chuyển, giữ gìn trật tự và vệ sinh chung theo tác phong anh bộ đội Cụ Hồ.
                      </li>
                      <li>
                        <strong>Gắn kết địa danh lịch sử địa phương:</strong> Giới thiệu di tích lịch sử quê hương (Văn Miếu Trấn Biên, tượng đài anh hùng) trong các bài toán thực tế.
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {toan1ActiveTab === 'nls' && (
                <div className="space-y-3.5 text-xs text-slate-700 leading-relaxed">
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950">
                    <strong>Thông tư 02/2025/TT-BGDĐT & Thông tư 18/2026/TT-BGDĐT:</strong> Khung năng lực số cho người học và giáo viên. Triển khai theo Kế hoạch 139/KH-TH của trường tiểu học.
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-slate-900">Các thành tố Năng lực số học sinh tiểu học (Khối 1):</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <div className="font-bold text-slate-800 mb-1">Miền 1: Thao tác & Vận hành</div>
                        <p className="text-[11px] text-slate-600">Làm quen với bàn phím, chuột máy tính, màn hình cảm ứng, bảng tương tác khi thực hiện bài tập toán trực tuyến.</p>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <div className="font-bold text-slate-800 mb-1">Miền 2: Khai thác Học liệu số</div>
                        <p className="text-[11px] text-slate-600">Tham gia các trò chơi học tập toán số hóa (Wordwall, Kahoot, bài giảng PowerPoint tương tác), xem mô phỏng hình khối 3D.</p>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <div className="font-bold text-slate-800 mb-1">Miền 3: An toàn & Trách nhiệm</div>
                        <p className="text-[11px] text-slate-600">Biết giữ khoảng cách an toàn với màn hình, ngồi đúng tư thế, không bấm vào đường link lạ, bảo vệ thiết bị học tập.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {toan1ActiveTab === 'gddp' && (
                <div className="space-y-3.5 text-xs text-slate-700 leading-relaxed">
                  <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-950">
                    <strong>Đề cương Giáo dục địa phương Đồng Nai:</strong> Ban hành theo hướng dẫn của Sở Giáo dục và Đào tạo Đồng Nai, gồm 5 chủ đề dành riêng cho Lớp 1.
                  </div>

                  <div className="space-y-2.5">
                    <h5 className="font-bold text-slate-900">5 Chủ đề GDĐP Lớp 1 áp dụng vào môn Toán:</h5>
                    <div className="space-y-2">
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">1</span>
                        <div>
                          <strong>Chủ đề 1: Đồng Nai quê hương tươi đẹp:</strong> Giới thiệu cảnh đẹp Thác Mơ (phường Phước Long), thác Đắk Mai, thác Đứng, Vườn quốc gia Bù Gia Mập, Sóc Bom Bo vào bài toán đếm cây cảnh, số lượng du khách, so sánh độ cao của các dòng thác.
                        </div>
                      </div>
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">2</span>
                        <div>
                          <strong>Chủ đề 2: Lễ Thành Hầu Nguyễn Hữu Cảnh:</strong> Giới thiệu Đền thờ Nguyễn Hữu Cảnh (phường Trấn Biên), Trường Tiểu học Nguyễn Hữu Cảnh (phường Bình Lộc), cổng trường THPT Nguyễn Hữu Cảnh (phường Long Hưng).
                        </div>
                      </div>
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">3</span>
                        <div>
                          <strong>Chủ đề 3: Nghề gốm mỹ nghệ Biên Hoà:</strong> Nhận biết hình dáng các sản phẩm gốm (bình gốm dạng khối trụ, chậu gốm hình tròn), đếm số bước tạo ra sản phẩm gốm.
                        </div>
                      </div>
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">4</span>
                        <div>
                          <strong>Chủ đề 4: Đặc sản Đồng Nai:</strong> Đưa hình ảnh Bưởi Tân Triều (phường Tân Triều), bánh hạt điều, chùm trái cây miệt vườn vào các bài toán đếm số quả bưởi, tính toán thêm bớt hoa quả.
                        </div>
                      </div>
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">5</span>
                        <div>
                          <strong>Chủ đề 5: Văn Miếu Trấn Biên:</strong> Di tích lịch sử văn hóa cấp quốc gia tại phường Trấn Biên; giáo dục truyền thống hiếu học, tôn sư trọng đạo; ứng dụng bài toán đếm các công trình Khuê Văn Các, Nhà bái đường.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                Toán Lớp 1 KNTT chuẩn 105 tiết/năm • Tự động lồng ghép AI QĐ 3439, CV 2345, TT 08/2024 & GDĐP
              </span>
              <button
                type="button"
                onClick={() => setIsToan1ModalOpen(false)}
                className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs transition-colors"
              >
                Đã hiểu & Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

