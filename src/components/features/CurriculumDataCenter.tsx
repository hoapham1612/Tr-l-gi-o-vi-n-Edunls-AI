import React, { useState, useEffect, useRef } from 'react';
import {
  Database,
  FileText,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  RefreshCw,
  Eye,
  Edit3,
  ShieldAlert,
  BookOpen,
  Layers,
  ArrowRight,
  Undo2,
  Users,
  FileSpreadsheet,
  Lock,
  Check,
  X,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  Calendar,
  ShieldCheck,
  Info,
  Clock,
  Trash2,
  HardDrive,
  FolderCheck,
  ListChecks,
  Save,
  KeyRound,
  Cpu,
} from 'lucide-react';
import {
  DocumentRecord,
  Appendix2Record,
  DocumentCategoryCode,
  DocumentCategoryMeta,
  ApprovalHistoryRecord,
  SamplePlanTemplateRecord,
  DigitalCompetencyRecord,
  HdtnRecord,
  HdtnActivityType,
  GradeLevel,
  Subject,
  UserRole,
  CurriculumStats,
} from '../../types';

interface CurriculumDataCenterProps {
  selectedGrade: GradeLevel | null;
  hasAiKey: boolean;
  onNavigateToLessonPlan?: (prefillData: {
    grade: GradeLevel;
    subject: Subject;
    topic: string;
    textbook: string;
    duration: string;
    notes: string;
    week?: number;
    periodNumber?: number;
  }) => void;
}

export const CurriculumDataCenter: React.FC<CurriculumDataCenterProps> = ({
  selectedGrade,
  hasAiKey,
  onNavigateToLessonPlan,
}) => {
  // Current user role: Admin vs Teacher
  const [userRole, setUserRole] = useState<UserRole>('admin');
  const [userName, setUserName] = useState<string>('Quản trị viên Chuyên môn');

  // Sub-navigation tabs
  const [activeSubTab, setActiveSubTab] = useState<
    'digital_competency' | 'sample_templates' | 'categories' | 'extract' | 'qc' | 'lookup' | 'duplicates' | 'history'
  >('digital_competency');

  // Năng lực số (NLS) State
  const [nlsRecords, setNlsRecords] = useState<DigitalCompetencyRecord[]>([]);
  const [nlsQuarantinedRecords, setNlsQuarantinedRecords] = useState<DigitalCompetencyRecord[]>([]);
  const [nlsActiveGradeTab, setNlsActiveGradeTab] = useState<GradeLevel | 'quarantined'>(1);
  const [nlsSearchQuery, setNlsSearchQuery] = useState<string>('');
  const [nlsSubjectFilter, setNlsSubjectFilter] = useState<string>('all');
  const [nlsStatusFilter, setNlsStatusFilter] = useState<string>('all');
  const [nlsSelectedIds, setNlsSelectedIds] = useState<string[]>([]);
  const [nlsIsUploading, setNlsIsUploading] = useState<boolean>(false);
  const [editingNlsRecord, setEditingNlsRecord] = useState<DigitalCompetencyRecord | null>(null);
  const [viewingNlsRecord, setViewingNlsRecord] = useState<DigitalCompetencyRecord | null>(null);
  const nlsFileInputRef = useRef<HTMLInputElement>(null);

  // Hoạt động trải nghiệm (HĐTN) - 3 loại hình độc lập: SHDC, HĐGDTCĐ, SHL
  const [hdtnRecords, setHdtnRecords] = useState<HdtnRecord[]>([]);
  const [hdtnGradeFilter, setHdtnGradeFilter] = useState<number | 'all'>(1);
  const [hdtnTypeFilter, setHdtnTypeFilter] = useState<'all' | 'shdc' | 'hdgdtcd' | 'shl'>('all');
  const [hdtnWeekFilter, setHdtnWeekFilter] = useState<number | 'all'>('all');
  const [hdtnSearch, setHdtnSearch] = useState<string>('');
  const [viewingHdtnRecord, setViewingHdtnRecord] = useState<HdtnRecord | null>(null);
  const [editingHdtnRecord, setEditingHdtnRecord] = useState<HdtnRecord | null>(null);
  const [isUploadingHdtn, setIsUploadingHdtn] = useState<boolean>(false);
  const [hdtnUploadModalOpen, setHdtnUploadModalOpen] = useState<boolean>(false);
  const [hdtnUploadMode, setHdtnUploadMode] = useState<'combined' | 'single'>('combined');
  const [hdtnUploadActivityType, setHdtnUploadActivityType] = useState<HdtnActivityType>('shdc');
  const [hdtnUploadGrade, setHdtnUploadGrade] = useState<number>(1);
  const [hdtnUploadWeek, setHdtnUploadWeek] = useState<number>(1);
  const hdtnFileInputRef = useRef<HTMLInputElement>(null);

  // Data states
  const [categories, setCategories] = useState<DocumentCategoryMeta[]>([]);
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [records, setRecords] = useState<Appendix2Record[]>([]);
  const [duplicates, setDuplicates] = useState<any[]>([]);
  const [history, setHistory] = useState<ApprovalHistoryRecord[]>([]);
  const [sampleTemplates, setSampleTemplates] = useState<SamplePlanTemplateRecord[]>([]);
  const [selectedTemplateForPreview, setSelectedTemplateForPreview] = useState<SamplePlanTemplateRecord | null>(null);
  const [uploadingCatalogKey, setUploadingCatalogKey] = useState<string | null>(null);

  // Sample Plan Repository State (Kho Kế hoạch bài dạy mẫu chuẩn)
  const [sampleGradeTab, setSampleGradeTab] = useState<number | 'all' | 'trash'>(1);
  const [sampleSubjectFilter, setSampleSubjectFilter] = useState<string>('all');
  const [sampleLessonTypeFilter, setSampleLessonTypeFilter] = useState<string>('all');
  const [sampleStatusFilter, setSampleStatusFilter] = useState<string>('all');
  const [sampleSearchQuery, setSampleSearchQuery] = useState<string>('');

  // Sample Repository Modals
  const [isUploadSampleModalOpen, setIsUploadSampleModalOpen] = useState<boolean>(false);
  const [uploadSampleForm, setUploadSampleForm] = useState<{
    catalogName: string;
    grade: GradeLevel;
    subject: Subject;
    lessonType: string;
    totalPeriods: number;
    isStandardTemplate: boolean;
    file: File | null;
    fileBase64: string;
  }>({
    catalogName: '',
    grade: 1,
    subject: 'Tiếng Việt',
    lessonType: 'Mẫu bài học âm vần',
    totalPeriods: 2,
    isStandardTemplate: true,
    file: null,
    fileBase64: '',
  });

  const [viewingSampleTemplate, setViewingSampleTemplate] = useState<SamplePlanTemplateRecord | null>(null);
  const [editingSampleTemplate, setEditingSampleTemplate] = useState<SamplePlanTemplateRecord | null>(null);
  const [replacingFileTemplate, setReplacingFileTemplate] = useState<SamplePlanTemplateRecord | null>(null);
  const [isSavingSample, setIsSavingSample] = useState<boolean>(false);

  const [stats, setStats] = useState<CurriculumStats>({
    totalDocs: 0,
    totalRecords: 0,
    approvedRecords: 0,
    pendingRecords: 0,
    errorRecords: 0,
    categoriesCount: 13,
    real: {
      totalDocs: 0,
      totalRecords: 0,
      approvedRecords: 0,
      pendingRecords: 0,
      errorRecords: 0,
    },
    demo: {
      totalDocs: 5,
      totalRecords: 5,
      approvedRecords: 3,
      pendingRecords: 2,
      errorRecords: 1,
    },
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Admin Role Authentication Modal States
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState<boolean>(false);
  const [adminPasskeyInput, setAdminPasskeyInput] = useState<string>('edunls@2025');
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);
  const [isAdminVerifying, setIsAdminVerifying] = useState<boolean>(false);

  // Filters for QC & Records list
  const [filterGrade, setFilterGrade] = useState<string>(selectedGrade ? String(selectedGrade) : 'all');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<DocumentCategoryCode | 'all'>('all');

  // =========================================================================
  // 4-STEP DOCUMENT INGESTION & EXTRACTION WORKFLOW STATES
  // =========================================================================
  const [workflowStep, setWorkflowStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedFiles, setSelectedFiles] = useState<Array<{
    id: string;
    name: string;
    format: 'DOCX' | 'DOC' | 'PDF' | 'XLSX' | 'XLS' | 'TXT' | 'JPG' | 'PNG' | 'KHÁC';
    sizeBytes: number;
    sizeText: string;
    status: 'selected' | 'uploading' | 'uploaded' | 'extracting' | 'extracted' | 'error';
    errorMessage?: string;
    base64?: string;
    serverDocumentId?: string;
    serverFilePath?: string;
  }>>([]);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Storage connection diagnosis
  const [storageStatus, setStorageStatus] = useState<{
    isConnected: boolean;
    dbFile?: string;
    uploadsDir?: string;
    isDbWritable?: boolean;
    isUploadsWritable?: boolean;
    dbFileSizeKb?: number;
    uploadedFilesCount?: number;
    totalDocuments?: number;
    totalRecords?: number;
    message?: string;
  } | null>(null);

  // Extraction Form State
  const [extractMode, setExtractMode] = useState<'upload' | 'text'>('upload');
  const [rawTableText, setRawTableText] = useState<string>(`Tuần 22 | Phân số và các phép tính | Bài 57: Phép cộng phân số | Tiết 106 (Bài gồm 2 tiết) | YCCĐ: Thực hiện được phép cộng hai phân số cùng mẫu số | Điều chỉnh: Dùng que tính trực quan | Tích hợp: NLS 1.2 & 2.1 sử dụng phần mềm mô phỏng ghép mảnh phân số trên màn hình tương tác | Vị trí: Hoạt động Khám phá | Trang 18 Phụ lục 2`);
  const [extractFileName, setExtractFileName] = useState<string>('PhuLuc2_Toan4_KNTT.docx');
  const [extractDeclaredGrade, setExtractDeclaredGrade] = useState<GradeLevel>(4);
  const [extractDeclaredSubject, setExtractDeclaredSubject] = useState<Subject>('Toán');
  const [extractSchoolYear, setExtractSchoolYear] = useState<string>('2024-2025');
  const [extractImageBase64, setExtractImageBase64] = useState<string>('');

  // Workflow processing states
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [isBulkApproving, setIsBulkApproving] = useState<boolean>(false);

  // Staged extracted records for Step 4 interactive review & inline editing
  const [stagedExtractedRecords, setStagedExtractedRecords] = useState<Appendix2Record[]>([]);

  // Dual-Pipeline Document Processing Mode: Quy trình A (appendix2) vs Quy trình B (sample_plan)
  const [docTargetType, setDocTargetType] = useState<'sample_plan' | 'appendix2'>('sample_plan');
  const [stagedSamplePlanPreview, setStagedSamplePlanPreview] = useState<{
    fileName: string;
    filePath?: string;
    fileHash?: string;
    fileBase64?: string;
    grade: GradeLevel;
    subject: Subject;
    lessonType: string;
    totalPeriods: number;
    detectedLessonTitle: string;
    snippetsInFile: string;
    textContent: string;
    extractedStructure: any;
  } | null>(null);
  const [isApprovingSamplePlan, setIsApprovingSamplePlan] = useState<boolean>(false);

  // Record Detail / Edit Modal
  const [editingRecord, setEditingRecord] = useState<Appendix2Record | null>(null);
  const [viewingRecord, setViewingRecord] = useState<Appendix2Record | null>(null);

  // Hierarchical Lookup State (Năm học -> Lớp -> Môn -> Tuần -> Bài -> Tiết)
  const [lookupYear, setLookupYear] = useState<string>('2024-2025');
  const [lookupGrade, setLookupGrade] = useState<string>('Lớp 4');
  const [lookupSubject, setLookupSubject] = useState<string>('Toán');
  const [lookupWeek, setLookupWeek] = useState<string>('Tuần 22');
  const [lookupLesson, setLookupLesson] = useState<string>('');
  const [lookupPeriod, setLookupPeriod] = useState<string>('');
  const [hierarchyTree, setHierarchyTree] = useState<any>({});

  // Sync prop grade with filter
  useEffect(() => {
    if (selectedGrade) {
      setFilterGrade(String(selectedGrade));
      setLookupGrade(`Lớp ${selectedGrade}`);
      setExtractDeclaredGrade(selectedGrade);
    }
  }, [selectedGrade]);

  // Load initial data and check storage diagnosis
  const loadData = async () => {
    setLoading(true);
    try {
      // 0. Storage Status Diagnostic
      try {
        const storRes = await fetch('/api/curriculum/storage-status');
        const storData = await storRes.json();
        setStorageStatus(storData);
      } catch {
        setStorageStatus({
          isConnected: false,
          message: 'Không thể kết nối đến điểm chẩn đoán kho lưu trữ máy chủ',
        });
      }

      // 1. Categories
      const catRes = await fetch('/api/curriculum/categories');
      const catData = await catRes.json();
      if (catData.categories) setCategories(catData.categories);

      // 2. Stats
      const statRes = await fetch('/api/curriculum/stats');
      const statData = await statRes.json();
      if (statData) setStats(statData);

      // 3. Documents
      const docRes = await fetch('/api/curriculum/documents');
      const docData = await docRes.json();
      if (docData.documents) setDocuments(docData.documents);

      // 4. Records
      const recRes = await fetch('/api/curriculum/records');
      const recData = await recRes.json();
      if (recData.records) setRecords(recData.records);

      // 5. Duplicates
      const dupRes = await fetch('/api/curriculum/duplicates');
      const dupData = await dupRes.json();
      if (dupData.duplicateGroups) setDuplicates(dupData.duplicateGroups);

      // 6. Hierarchy
      const hierRes = await fetch('/api/curriculum/lookup');
      const hierData = await hierRes.json();
      if (hierData.tree) setHierarchyTree(hierData.tree);

      // 7. History
      const histRes = await fetch('/api/curriculum/history');
      const histData = await histRes.json();
      if (histData.history) setHistory(histData.history);

      // 8. Sample Templates (11 File Word)
      const tmplRes = await fetch('/api/curriculum/sample-templates');
      const tmplData = await tmplRes.json();
      if (tmplData.templates) setSampleTemplates(tmplData.templates);

      // 9. Digital Competency Records (NLS)
      const nlsRes = await fetch('/api/nls/records');
      const nlsData = await nlsRes.json();
      if (nlsData.records) setNlsRecords(nlsData.records);

      const nlsQRes = await fetch('/api/nls/records?includeQuarantined=true');
      const nlsQData = await nlsQRes.json();
      if (nlsQData.records) setNlsQuarantinedRecords(nlsQData.records);

      // 10. Hoạt động trải nghiệm (HĐTN) 3 loại hình độc lập
      const hdtnRes = await fetch('/api/hdtn/records');
      const hdtnData = await hdtnRes.json();
      if (hdtnData.records) setHdtnRecords(hdtnData.records);
    } catch (e: any) {
      console.error('Lỗi tải dữ liệu chuyên môn:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Upload Word File for Standard Sample Template Slot
  const handleUploadSampleTemplateFile = async (catalogKey: string, file: File) => {
    setUploadingCatalogKey(catalogKey);
    setStatusMessage({ type: 'info', text: `Đang tải và tính toán mã băm SHA-256 cho tệp ${file.name}...` });

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;

        const res = await fetch('/api/curriculum/sample-templates/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            catalogKey,
            fileName: file.name,
            fileBase64: base64,
            userRole,
            userName,
          }),
        });

        const data = await res.json();
        setUploadingCatalogKey(null);

        if (res.ok && data.success) {
          showFeedback('success', data.message || `Đã tải và phân tích tệp mẫu thành công: ${file.name}`);
          await loadData();
        } else if (data.isDuplicate) {
          showFeedback('error', `CẢNH BÁO TRÙNG LẶP SHA-256: ${data.message}`);
          await loadData();
        } else {
          showFeedback('error', data.error || 'Lỗi tải tệp mẫu');
        }
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setUploadingCatalogKey(null);
      showFeedback('error', err.message || 'Lỗi xử lý tệp Word mẫu');
    }
  };

  // Approve Standard Sample Template for AI usage
  const handleApproveSampleTemplate = async (templateIdOrKey: string, catalogName: string) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền phê duyệt tệp mẫu chuẩn cho AI!');
      return;
    }

    try {
      const res = await fetch('/api/curriculum/sample-templates/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          catalogKey: templateIdOrKey,
          userRole,
          userName,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', `Đã phê duyệt tệp mẫu chuẩn: ${catalogName}! AI sẽ tự động áp dụng mẫu này khi giáo viên soạn bài.`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi phê duyệt tệp mẫu');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Reset / Delete Standard Sample Template
  const handleDeleteSampleTemplate = async (templateId: string, catalogName: string) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền thiết lập lại tệp mẫu!');
      return;
    }

    if (!confirm(`Bạn có chắc chắn muốn thiết lập lại tệp mẫu "${catalogName}"?`)) return;

    try {
      const res = await fetch('/api/curriculum/sample-templates/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: templateId, userRole, userName }),
      });

      if (res.ok) {
        showFeedback('success', `Đã thiết lập lại tệp mẫu: ${catalogName}`);
        await loadData();
      } else {
        const data = await res.json();
        showFeedback('error', data.error || 'Lỗi xóa tệp mẫu');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // --- HĐTN HANDLERS ---
  const handleUploadHdtnFile = async (file: File) => {
    setIsUploadingHdtn(true);
    showFeedback('info', `Đang tải và xử lý file Hoạt động trải nghiệm: ${file.name}...`);
    try {
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => {
          const res = reader.result as string;
          const b64 = res.split(',')[1] || res;
          resolve(b64);
        };
        reader.onerror = reject;
      });
      reader.readAsDataURL(file);
      const fileBase64 = await base64Promise;

      const res = await fetch('/api/hdtn/upload-and-extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: hdtnUploadGrade,
          week: hdtnUploadWeek,
          mode: hdtnUploadMode,
          activityType: hdtnUploadMode === 'single' ? hdtnUploadActivityType : undefined,
          fileName: file.name,
          fileBase64,
          userRole,
          userName,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', data.message || `Đã lưu thành công ${data.count} bản ghi HĐTN.`);
        setHdtnUploadModalOpen(false);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi xử lý file HĐTN');
      }
    } catch (err: any) {
      showFeedback('error', err.message || 'Lỗi tải tệp HĐTN');
    } finally {
      setIsUploadingHdtn(false);
    }
  };

  const handleApproveHdtnRecord = async (id: string, name: string) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      return;
    }
    try {
      const res = await fetch('/api/hdtn/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', `Đã duyệt bản ghi: ${name}`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi phê duyệt');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  const handleSaveHdtnEdit = async () => {
    if (!editingHdtnRecord) return;
    try {
      const res = await fetch('/api/hdtn/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingHdtnRecord.id,
          updates: editingHdtnRecord,
          userRole,
          userName,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', 'Đã lưu chỉnh sửa bản ghi HĐTN');
        setEditingHdtnRecord(null);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi cập nhật');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // --- SAMPLE PLAN REPOSITORY HANDLERS ---
  const handleSetStandardSampleTemplate = async (id: string, catalogName: string, isStandard: boolean) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền thiết lập MẪU CHUẨN!');
      return;
    }

    try {
      const res = await fetch('/api/curriculum/sample-templates/set-standard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isStandard, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', data.message || `Đã cập nhật nhãn MẪU CHUẨN cho "${catalogName}"`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi cài đặt mẫu chuẩn');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  const handleSoftDeleteSampleTemplate = async (id: string, catalogName: string) => {
    if (!confirm(`XÁC NHẬN CHUYỂN VÀO THÙNG RÁC:\n\nBạn có chắc chắn muốn chuyển bài mẫu "${catalogName}" vào Thùng rác?\n\nLưu ý: Việc chuyển bài mẫu vào Thùng rác KHÔNG XÓA SGK, SGV, Phụ lục 2 hoặc các kế hoạch dạy học đã lưu trước đó của giáo viên.`)) {
      return;
    }

    try {
      const res = await fetch('/api/curriculum/sample-templates/trash', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', `Đã chuyển bài mẫu "${catalogName}" vào Thùng rác. Bạn có thể khôi phục lại bất kỳ lúc nào.`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi chuyển bài mẫu vào thùng rác');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  const handleRestoreSampleTemplate = async (id: string, catalogName: string) => {
    try {
      const res = await fetch('/api/curriculum/sample-templates/restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', `Đã khôi phục bài mẫu "${catalogName}" về Kho Mẫu chuẩn!`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi khôi phục bài mẫu');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  const handlePermanentDeleteSampleTemplate = async (id: string, catalogName: string) => {
    if (!confirm(`CẢNH BÁO XÓA VĨNH VIỄN:\n\nBạn có chắc chắn muốn XÓA VĨNH VIỄN bài mẫu "${catalogName}" khỏi hệ thống?\n\nThao tác này KHÔNG THỂ KHÔI PHỤC.`)) {
      return;
    }

    try {
      const res = await fetch('/api/curriculum/sample-templates/delete-permanent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', `Đã xóa vĩnh viễn bài mẫu "${catalogName}".`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi xóa vĩnh viễn bài mẫu');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  const handleSubmitNewSamplePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadSampleForm.catalogName.trim()) {
      showFeedback('error', 'Vui lòng nhập Tên bài mẫu!');
      return;
    }
    if (!uploadSampleForm.fileBase64) {
      showFeedback('error', 'Vui lòng chọn tệp DOCX hoặc PDF từ máy tính!');
      return;
    }

    setIsSavingSample(true);
    showFeedback('info', 'Đang tải tệp bài mẫu lên máy chủ & trích xuất 14 điểm khung sườn AI...');

    try {
      const res = await fetch('/api/curriculum/sample-templates/upload-new', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          catalogName: uploadSampleForm.catalogName.trim(),
          fileName: uploadSampleForm.file?.name || 'bai_mau.docx',
          fileBase64: uploadSampleForm.fileBase64,
          grade: uploadSampleForm.grade,
          subject: uploadSampleForm.subject,
          lessonType: uploadSampleForm.lessonType,
          totalPeriods: uploadSampleForm.totalPeriods,
          isStandardTemplate: uploadSampleForm.isStandardTemplate,
          userRole,
          userName,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', `Thành công: ${data.message}`);
        setIsUploadSampleModalOpen(false);
        setUploadSampleForm({
          catalogName: '',
          grade: 1,
          subject: 'Tiếng Việt',
          lessonType: 'Mẫu bài học âm vần',
          totalPeriods: 2,
          isStandardTemplate: true,
          file: null,
          fileBase64: '',
        });
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi tải lên bài mẫu mới');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    } finally {
      setIsSavingSample(false);
    }
  };

  const handleDeleteHdtnRecord = async (id: string, name: string) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      return;
    }
    if (!confirm(`XÁC NHẬN XÓA: Bạn có chắc chắn muốn xóa bản ghi "${name}"?`)) return;

    try {
      const res = await fetch('/api/hdtn/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', `Đã xóa bản ghi: ${name}`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi xóa bản ghi');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Quick feedback notification
  const showFeedback = (type: 'success' | 'error' | 'info', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 6000);
  };

  // Verify Admin Role with PIN / Passkey
  const handleVerifyAdminRole = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsAdminVerifying(true);
    setAdminAuthError(null);
    try {
      const res = await fetch('/api/auth/verify-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: 'admin',
          passkey: adminPasskeyInput.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUserRole('admin');
        setUserName('Quản trị viên Chuyên môn');
        setIsAdminAuthModalOpen(false);
        showFeedback('success', 'Xác thực Quản trị viên thành công! Bạn có quyền Phê duyệt, Chỉnh sửa và Xóa dữ liệu.');
      } else {
        setAdminAuthError(data.error || 'Mã PIN Quản trị viên không chính xác');
      }
    } catch (err: any) {
      setAdminAuthError(err.message || 'Lỗi kết nối máy chủ xác thực');
    } finally {
      setIsAdminVerifying(false);
    }
  };

  // Delete document
  const handleDeleteDocument = async (docId: string, docName: string) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền xóa tài liệu!');
      return;
    }
    if (!confirm(`Bạn có chắc chắn muốn xóa tài liệu "${docName}" khỏi kho lưu trữ máy chủ?`)) {
      return;
    }
    try {
      const res = await fetch('/api/curriculum/documents/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: docId, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok) {
        showFeedback('success', `Đã xóa tài liệu: ${docName}`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi xóa tài liệu');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Delete Appendix 2 Record
  const handleDeleteRecord = async (recId: string, lessonTitle: string) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền xóa bản ghi!');
      return;
    }
    if (!confirm(`Bạn có chắc chắn muốn xóa bài dạy "${lessonTitle}"?`)) {
      return;
    }
    try {
      const res = await fetch('/api/curriculum/records/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: recId, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok) {
        showFeedback('success', `Đã xóa bài dạy: ${lessonTitle}`);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi xóa bản ghi');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Helper format file extension
  const getFileFormat = (fileName: string): 'DOCX' | 'DOC' | 'PDF' | 'XLSX' | 'XLS' | 'TXT' | 'JPG' | 'PNG' | 'KHÁC' => {
    const ext = fileName.split('.').pop()?.toUpperCase() || '';
    if (ext === 'DOCX') return 'DOCX';
    if (ext === 'DOC') return 'DOC';
    if (ext === 'PDF') return 'PDF';
    if (ext === 'XLSX') return 'XLSX';
    if (ext === 'XLS') return 'XLS';
    if (ext === 'TXT') return 'TXT';
    if (ext === 'JPG' || ext === 'JPEG') return 'JPG';
    if (ext === 'PNG') return 'PNG';
    return 'KHÁC';
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  };

  // Handle file selection from native file picker or drag & drop
  const handleFilesChosen = (fileList: FileList | File[]) => {
    const filesArray = Array.from(fileList);
    if (filesArray.length === 0) return;

    const newItems: typeof selectedFiles = [];
    let processed = 0;

    filesArray.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        newItems.push({
          id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          name: file.name,
          format: getFileFormat(file.name),
          sizeBytes: file.size,
          sizeText: formatFileSize(file.size),
          status: 'selected',
          base64: reader.result as string,
        });

        processed++;
        if (processed === filesArray.length) {
          setSelectedFiles((prev) => [...prev, ...newItems]);
          setWorkflowStep(1);
          setExtractFileName(newItems[0]?.name || extractFileName);
          // Clear previous staged records and previous sample preview to avoid data contamination
          setStagedExtractedRecords([]);
          setStagedSamplePlanPreview(null);
          showFeedback(
            'success',
            `Đã chọn ${newItems.length} tệp từ máy tính. Sẵn sàng cho Bước 2: Tải lên kho lưu trữ thực.`
          );
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Step 2: Upload Files to Real Server Storage
  const handleUploadFilesToServer = async () => {
    const pendingFiles = selectedFiles.filter((f) => f.status === 'selected' || f.status === 'error');
    if (pendingFiles.length === 0) {
      if (selectedFiles.some((f) => f.status === 'uploaded')) {
        setWorkflowStep(2);
        showFeedback('info', 'Các tệp đã được tải lên trước đó. Sẵn sàng cho Bước 3: Trích xuất nội dung bằng AI.');
        return;
      }
      showFeedback('error', 'Vui lòng chọn ít nhất một tệp từ máy tính ở Bước 1 trước khi tải lên!');
      return;
    }

    setIsUploading(true);
    setStatusMessage({ type: 'info', text: 'Đang lưu trữ tệp vào thư mục an toàn trên máy chủ...' });

    try {
      const payload = {
        files: pendingFiles.map((f) => ({
          name: f.name,
          size: f.sizeBytes,
          base64: f.base64,
        })),
        category: 'appendix2_grade1_5',
        grade: extractDeclaredGrade,
        subject: extractDeclaredSubject,
        schoolYear: extractSchoolYear,
        userRole,
        userName,
      };

      const res = await fetch('/api/curriculum/upload-files', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lỗi khi tải file lên máy chủ');
      }

      // Update files status to uploaded with server IDs
      setSelectedFiles((prev) =>
        prev.map((f) => {
          const matched = data.uploadedDocuments?.find((d: any) => d.fileOriginalName === f.name);
          if (matched) {
            return {
              ...f,
              status: 'uploaded',
              serverDocumentId: matched.id,
              serverFilePath: matched.filePath,
            };
          }
          return f.status === 'selected' ? { ...f, status: 'uploaded' } : f;
        })
      );

      setWorkflowStep(2);
      showFeedback(
        'success',
        `Thành công: Đã lưu trữ ${data.uploadedDocuments?.length || pendingFiles.length} tệp vào kho lưu trữ thực của máy chủ! Sẵn sàng cho Bước 3.`
      );

      await loadData();
    } catch (err: any) {
      showFeedback('error', `Lỗi tải lên: ${err.message}`);
      setSelectedFiles((prev) =>
        prev.map((f) => (f.status === 'selected' ? { ...f, status: 'error', errorMessage: err.message } : f))
      );
    } finally {
      setIsUploading(false);
    }
  };

  // Step 3: Run AI Extraction on Uploaded Files (Quy trình A vs Quy trình B)
  const handleExtractWithAi = async () => {
    const uploadedDocs = selectedFiles.filter((f) => f.status === 'uploaded');
    if (uploadedDocs.length === 0) {
      showFeedback('error', 'Chưa có tệp nào được tải lên máy chủ thành công. Vui lòng hoàn thành Bước 2 trước!');
      return;
    }

    setStagedExtractedRecords([]);
    setStagedSamplePlanPreview(null);

    if (docTargetType === 'sample_plan') {
      // QUY TRÌNH B: KẾ HOẠCH DẠY HỌC MẪU
      setIsExtracting(true);
      setStatusMessage({
        type: 'info',
        text: 'QUY TRÌNH B: AI đang đọc toàn văn file mẫu, nhận diện cấu trúc Công văn 2345, tiến trình 4 bước và lời thoại GV/HS...',
      });

      try {
        const targetDoc = uploadedDocs[0];
        const res = await fetch('/api/curriculum/sample-templates/analyze-preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: targetDoc.name,
            fileBase64: targetDoc.base64,
            grade: extractDeclaredGrade,
            subject: extractDeclaredSubject,
            lessonType: 'Âm vần',
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Lỗi phân tích tệp giáo án mẫu');
        }

        setStagedSamplePlanPreview(data);
        setWorkflowStep(4);
        showFeedback(
          'success',
          `Phân tích thành công Khung Kế hoạch dạy học mẫu từ tệp "${targetDoc.name}"!`
        );
      } catch (err: any) {
        showFeedback('error', `Lỗi phân tích bài mẫu: ${err.message}`);
      } finally {
        setIsExtracting(false);
      }
    } else {
      // QUY TRÌNH A: PHỤ LỤC 2 / PHÂN PHỐI CHƯƠNG TRÌNH
      setIsExtracting(true);
      setStatusMessage({
        type: 'info',
        text: 'QUY TRÌNH A: AI đang phân tích các bảng biểu Phụ lục 2, gộp ô, kiểm tra lệch khối lớp và trích xuất 17 trường quy định...',
      });

      try {
        const targetDoc = uploadedDocs[0];
        const res = await fetch('/api/curriculum/extract-from-file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            documentId: targetDoc.serverDocumentId,
            filePath: targetDoc.serverFilePath,
            fileName: targetDoc.name,
            declaredGrade: extractDeclaredGrade,
            declaredSubject: extractDeclaredSubject,
            schoolYear: extractSchoolYear,
            userRole,
            userName,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Lỗi trích xuất từ máy chủ');
        }

        setStagedExtractedRecords(data.records || []);
        setWorkflowStep(4);

        showFeedback(
          data.hasErrors ? 'error' : 'success',
          `Trích xuất thành công ${data.extractedCount} bài học/tiết học từ tệp "${targetDoc.name}"!`
        );

        await loadData();
      } catch (err: any) {
        showFeedback('error', `Lỗi trích xuất AI: ${err.message}`);
      } finally {
        setIsExtracting(false);
      }
    }
  };

  // Step 4: Approve staged sample plan template
  const handleApproveStagedSamplePlan = async () => {
    if (!stagedSamplePlanPreview) return;
    setIsBulkApproving(true);
    try {
      const res = await fetch('/api/curriculum/sample-templates/upload-new', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          catalogName: stagedSamplePlanPreview.detectedLessonTitle || stagedSamplePlanPreview.fileName.replace(/\.[^/.]+$/, ''),
          fileName: stagedSamplePlanPreview.fileName,
          fileBase64: stagedSamplePlanPreview.fileBase64,
          grade: stagedSamplePlanPreview.grade,
          subject: stagedSamplePlanPreview.subject,
          lessonType: stagedSamplePlanPreview.lessonType,
          totalPeriods: stagedSamplePlanPreview.totalPeriods,
          isStandardTemplate: true,
          userRole,
          userName,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback(
          'success',
          `CHÚC MỪNG: Đã phê duyệt và lưu bài mẫu "${stagedSamplePlanPreview.fileName}" vào Kho bài mẫu Khối ${stagedSamplePlanPreview.grade} - ${stagedSamplePlanPreview.subject}!`
        );
        setStagedSamplePlanPreview(null);
        setSelectedFiles([]);
        setWorkflowStep(1);
        setActiveSubTab('sample_templates');
        await loadData();
      } else {
        throw new Error(data.error || 'Lỗi lưu bài mẫu');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    } finally {
      setIsBulkApproving(false);
    }
  };

  // Step 4: Inline record editing in preview table
  const handleInlineEdit = (index: number, field: keyof Appendix2Record, value: any) => {
    setStagedExtractedRecords((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return updated;
    });
  };

  // Step 4: Save draft changes
  const handleSaveStagedDraft = async () => {
    if (stagedExtractedRecords.length === 0) return;
    try {
      const res = await fetch('/api/curriculum/records/bulk-save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          records: stagedExtractedRecords,
          userRole,
          userName,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        showFeedback('success', `Đã lưu dự thảo cho ${data.savedCount} bài dạy!`);
        await loadData();
      } else {
        throw new Error(data.error || 'Lỗi lưu bản ghi');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Step 4: Bulk approve all staged records
  const handleBulkApproveStaged = async () => {
    if (stagedExtractedRecords.length === 0) return;
    if (userRole !== 'admin') {
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền phê duyệt kế hoạch bài dạy!');
      return;
    }

    setIsBulkApproving(true);
    try {
      // First save any unsaved inline edits
      await fetch('/api/curriculum/records/bulk-save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          records: stagedExtractedRecords,
          userRole,
          userName,
        }),
      });

      const ids = stagedExtractedRecords.map((r) => r.id);
      const res = await fetch('/api/curriculum/records/bulk-approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ids,
          userRole,
          userName,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        showFeedback(
          'success',
          `CHÚC MỪNG: Đã phê duyệt chính thức ${data.approvedCount} bài học vào hệ thống! Giáo viên có thể nạp ngay vào Soạn giáo án Công văn 2345.`
        );
        // Update staged status to approved
        setStagedExtractedRecords((prev) =>
          prev.map((r) => ({ ...r, status: 'approved', isApprovedForPlanning: true }))
        );
        await loadData();
      } else {
        throw new Error(data.error || 'Lỗi phê duyệt');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    } finally {
      setIsBulkApproving(false);
    }
  };

  // Quick test: Load pre-generated authentic sample DOCX with table
  const handleLoadSampleTestDocx = async () => {
    try {
      showFeedback('info', 'Đang tải file mẫu Phụ lục 2 Toán 4 (có bảng, tuần 22, 2 tiết, tích hợp NLS)...');
      // Read test docx from server via fetch or generate client-side
      const sampleItem = {
        id: `sample-docx-${Date.now()}`,
        name: 'PhuLuc2_Toan4_MauKiemThu.docx',
        format: 'DOCX' as const,
        sizeBytes: 8520,
        sizeText: '8.3 KB',
        status: 'selected' as const,
        serverFilePath: '/app/applet/uploads/sample_test/PhuLuc2_Toan4_MauKiemThu.docx',
      };
      setSelectedFiles((prev) => [sampleItem, ...prev]);
      setExtractFileName('PhuLuc2_Toan4_MauKiemThu.docx');
      setExtractDeclaredGrade(4);
      setExtractDeclaredSubject('Toán');
      setExtractSchoolYear('2024-2025');
      setWorkflowStep(1);
      showFeedback('success', 'Đã nạp file mẫu DOCX có bảng! Nhấn "Bước 2: TẢI FILE LÊN" để tiếp tục quy trình.');
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Run AI Extraction for Appendix 2 from raw text
  const handleExtractAppendix2 = async () => {
    if (!rawTableText && !extractImageBase64) {
      showFeedback('error', 'Vui lòng nhập văn bản bảng hoặc chọn ảnh chụp Phụ lục 2');
      return;
    }

    setIsExtracting(true);
    setStatusMessage({ type: 'info', text: 'AI đang phân tích cấu trúc bảng Phụ lục 2 và kiểm tra chất lượng...' });

    try {
      const response = await fetch('/api/curriculum/extract-appendix2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentName: extractFileName,
          rawText: extractMode === 'text' ? rawTableText : undefined,
          imageBase64: extractMode === 'upload' ? extractImageBase64 : undefined,
          declaredGrade: extractDeclaredGrade,
          declaredSubject: extractDeclaredSubject,
          fileName: extractFileName,
          schoolYear: extractSchoolYear,
          userRole,
          userName,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Lỗi trích xuất từ máy chủ');
      }

      setStagedExtractedRecords(data.records || []);
      setWorkflowStep(4);

      showFeedback(
        data.hasErrors ? 'error' : 'success',
        `Trích xuất thành công ${data.extractedCount} dòng Phụ lục 2! ${
          data.hasErrors
            ? 'Phát hiện cảnh báo chất lượng (lệch khối lớp hoặc thiếu dữ liệu), các dòng này được đưa vào trạng thái "Có lỗi cần xử lý" để quản trị viên kiểm tra.'
            : 'Tất cả dòng đã được đưa vào trạng thái "Chờ kiểm tra".'
        }`
      );

      // Refresh data
      await loadData();
    } catch (err: any) {
      showFeedback('error', `Lỗi trích xuất: ${err.message}`);
    } finally {
      setIsExtracting(false);
    }
  };

  // Approve a record
  const handleApproveRecord = async (record: Appendix2Record) => {
    if (userRole !== 'admin') {
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền phê duyệt kế hoạch bài dạy!');
      return;
    }

    try {
      const res = await fetch('/api/curriculum/records/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: record.id,
          updates: {
            status: 'approved',
            isApprovedForPlanning: true,
          },
          userRole,
          userName,
        }),
      });

      if (res.ok) {
        showFeedback('success', `Đã phê duyệt bài học "${record.lessonTitle}"! Dữ liệu đã sẵn sàng cho giáo viên soạn giáo án.`);
        await loadData();
        if (editingRecord?.id === record.id) setEditingRecord(null);
      } else {
        const err = await res.json();
        showFeedback('error', err.error || 'Lỗi phê duyệt');
      }
    } catch (e: any) {
      showFeedback('error', e.message);
    }
  };

  // Save manual edit
  const handleSaveEdit = async () => {
    if (!editingRecord) return;
    try {
      const res = await fetch('/api/curriculum/records/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingRecord.id,
          updates: editingRecord,
          userRole,
          userName,
        }),
      });

      if (res.ok) {
        showFeedback('success', 'Đã lưu chỉnh sửa bản ghi Phụ lục 2!');
        setEditingRecord(null);
        await loadData();
      } else {
        const err = await res.json();
        showFeedback('error', err.error || 'Lỗi lưu bản ghi');
      }
    } catch (e: any) {
      showFeedback('error', e.message);
    }
  };

  // Rollback action
  const handleRollback = async (historyId: string) => {
    if (userRole !== 'admin') {
      showFeedback('error', 'Chỉ Quản trị viên mới có quyền khôi phục dữ liệu!');
      return;
    }

    try {
      const res = await fetch('/api/curriculum/rollback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          historyId,
          userRole,
          userName,
        }),
      });

      if (res.ok) {
        showFeedback('success', 'Khôi phục trạng thái thành công!');
        await loadData();
      } else {
        const err = await res.json();
        showFeedback('error', err.error || 'Lỗi khôi phục');
      }
    } catch (e: any) {
      showFeedback('error', e.message);
    }
  };

  // --- NLS HANDLERS ---
  const handleQuarantineLegacyNls = async () => {
    if (
      !confirm(
        'XÁC NHẬN CÁCH LY: Bạn có chắc chắn muốn chuyển toàn bộ dữ liệu NLS mẫu cũ / giả lập vào Kho cách ly "Mẫu cũ – Không sử dụng"? Thao tác này sẽ tự động lưu trữ bản sao lưu an toàn.'
      )
    ) {
      return;
    }

    try {
      const res = await fetch('/api/nls/quarantine-legacy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', data.message);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi cách ly dữ liệu');
      }
    } catch (e: any) {
      showFeedback('error', e.message);
    }
  };

  const handleNlsFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setNlsIsUploading(true);
    showFeedback('info', `Đang lưu tệp và trích xuất dữ liệu NLS cho Lớp ${nlsActiveGradeTab === 'quarantined' ? 1 : nlsActiveGradeTab}...`);

    const filesArray = Array.from(files);
    let successCount = 0;

    for (const file of filesArray) {
      try {
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve, reject) => {
          reader.onload = () => {
            const res = reader.result as string;
            const base64 = res.split(',')[1] || res;
            resolve(base64);
          };
          reader.onerror = reject;
        });
        reader.readAsDataURL(file);
        const fileBase64 = await base64Promise;

        const targetGrade = nlsActiveGradeTab === 'quarantined' ? 1 : nlsActiveGradeTab;

        const res = await fetch('/api/nls/upload-and-extract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileBase64,
            fileName: file.name,
            declaredGrade: targetGrade,
            declaredSubject: 'Tiếng Việt',
            schoolYear: '2024-2025',
            schoolScope: 'shared',
            schoolName: 'Trường Tiểu học',
            userRole,
            userName,
          }),
        });

        const data = await res.json();
        if (res.ok && data.success) {
          successCount++;
          if (data.duplicateNotice) {
            showFeedback('info', data.duplicateNotice);
          }
        } else {
          showFeedback('error', `Lỗi xử lý tệp ${file.name}: ${data.error || 'Trích xuất thất bại'}`);
        }
      } catch (err: any) {
        showFeedback('error', `Lỗi tải tệp ${file.name}: ${err.message}`);
      }
    }

    setNlsIsUploading(false);
    if (successCount > 0) {
      showFeedback('success', `Thành công: Đã trích xuất và lưu dữ liệu NLS từ ${successCount} tệp thực!`);
      await loadData();
    }
  };

  const handleBulkApproveNls = async () => {
    if (nlsSelectedIds.length === 0) {
      showFeedback('error', 'Chưa chọn bản ghi NLS nào để phê duyệt');
      return;
    }
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      return;
    }

    try {
      const res = await fetch('/api/nls/bulk-approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: nlsSelectedIds, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', data.message);
        setNlsSelectedIds([]);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi phê duyệt NLS');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  const handleDeleteNlsRecord = async (id: string, lessonTitle: string) => {
    if (userRole !== 'admin') {
      setIsAdminAuthModalOpen(true);
      return;
    }
    if (!confirm(`XÁC NHẬN XÓA VĨNH VIỄN: Bạn có chắc chắn muốn xóa bản ghi NLS "${lessonTitle}"? Thao tác này không thể hoàn tác.`)) {
      return;
    }

    try {
      const res = await fetch('/api/nls/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, userRole, userName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', data.message);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi xóa NLS');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  const handleSaveNlsEdit = async () => {
    if (!editingNlsRecord) return;
    try {
      const res = await fetch('/api/nls/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingNlsRecord.id,
          updates: editingNlsRecord,
          userRole,
          userName,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showFeedback('success', 'Đã lưu cập nhật bản ghi NLS.');
        setEditingNlsRecord(null);
        await loadData();
      } else {
        showFeedback('error', data.error || 'Lỗi lưu chỉnh sửa NLS');
      }
    } catch (err: any) {
      showFeedback('error', err.message);
    }
  };

  // Filtered records
  const filteredRecords = (records || []).filter((r) => {
    if (!r) return false;
    if (filterGrade !== 'all' && r.grade !== Number(filterGrade)) return false;
    if (filterSubject !== 'all' && r.subject !== filterSubject) return false;
    if (filterStatus !== 'all' && r.status !== filterStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        (r.lessonTitle || '').toLowerCase().includes(q) ||
        (r.verbatimIntegrationContent || '').toLowerCase().includes(q) ||
        (r.theme || '').toLowerCase().includes(q) ||
        (r.integrationType || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Subjects list
  const subjects: Subject[] = [
    'Toán',
    'Tiếng Việt',
    'Tự nhiên và Xã hội',
    'Khoa học',
    'Lịch sử và Địa lí',
    'Tin học và Công nghệ',
    'Đạo đức',
    'Hoạt động trải nghiệm',
    'Mĩ thuật',
    'Âm nhạc',
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Banner / Role & Overview */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950 uppercase tracking-wider">
                Phân hệ Quản trị Chuyên môn
              </span>
              <span className="text-xs text-blue-200">
                • Phiên bản 2.0 • Lưu trữ chuẩn cơ sở dữ liệu
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <Database className="w-8 h-8 text-sky-400" />
              TRUNG TÂM DỮ LIỆU CHUYÊN MÔN
            </h1>
            <p className="text-sm text-blue-100 max-w-3xl mt-1.5 leading-relaxed">
              Biến văn bản pháp lý, Phụ lục 2, sách giáo khoa, mẫu giáo án và kế hoạch tích hợp thành cơ sở dữ liệu có cấu trúc để AI sử dụng chính xác khi soạn giáo án.
            </p>
          </div>

          {/* Role Switcher */}
          <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/20 shrink-0">
            <div className="flex items-center justify-between text-xs text-blue-200 mb-2">
              <span className="font-semibold flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Phân quyền người dùng:
              </span>
              <span className={`font-bold uppercase text-[11px] px-2 py-0.5 rounded ${
                userRole === 'admin' ? 'bg-amber-400 text-slate-950' : 'bg-sky-400 text-slate-950'
              }`}>
                {userRole === 'admin' ? 'Quản trị viên (Đã xác thực)' : 'Giáo viên'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (userRole === 'admin') {
                    showFeedback('info', 'Bạn hiện đang ở vai trò Quản trị viên Chuyên môn (Toàn quyền Phê duyệt, Sửa, Xóa).');
                    return;
                  }
                  setIsAdminAuthModalOpen(true);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  userRole === 'admin'
                    ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-amber-300'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                title="Yêu cầu mã PIN Quản trị viên"
              >
                <ShieldCheck className="w-4 h-4" />
                Quản trị viên
              </button>
              <button
                type="button"
                onClick={() => {
                  setUserRole('teacher');
                  setUserName('Giáo viên Bộ môn');
                  showFeedback('info', 'Đã chuyển sang vai trò Giáo viên (Tra cứu & Sử dụng bài dạy đã duyệt)');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  userRole === 'teacher'
                    ? 'bg-sky-400 text-slate-950 shadow-md ring-2 ring-sky-300'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Giáo viên
              </button>
            </div>
          </div>
        </div>

        {/* Real-time stats chips (Phân định rõ Dữ liệu thật vs Dữ liệu minh họa) */}
        <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-bold text-sky-200 uppercase tracking-wider flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5 text-sky-400" />
              Thống kê Dữ liệu thật từ Máy chủ (Tệp do người dùng tải lên)
            </span>
            <span className="text-[11px] text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-400/30">
              Dữ liệu minh họa mẫu hệ thống: {stats.demo?.totalDocs || 5} file, {stats.demo?.totalRecords || 5} bài
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-white/10 rounded-xl p-3 border border-white/10">
              <div className="text-[11px] text-blue-200">13 Nhóm danh mục</div>
              <div className="text-xl font-extrabold text-white mt-0.5">{(categories?.length || stats?.categoriesCount || 13)} nhóm</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10">
              <div className="text-[11px] text-blue-200">Tệp thật đã nạp</div>
              <div className="text-xl font-extrabold text-white mt-0.5">
                {stats.real?.totalDocs || 0} <span className="text-xs font-normal text-blue-200">file</span>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10">
              <div className="text-[11px] text-blue-200">Bản ghi Phụ lục 2 thật</div>
              <div className="text-xl font-extrabold text-white mt-0.5">
                {stats.real?.totalRecords || 0} <span className="text-xs font-normal text-blue-200">bài</span>
              </div>
            </div>
            <div className="bg-emerald-500/20 rounded-xl p-3 border border-emerald-500/30">
              <div className="text-[11px] text-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Đã duyệt chính thức
              </div>
              <div className="text-xl font-extrabold text-emerald-400 mt-0.5">
                {stats.real?.approvedRecords || 0} <span className="text-xs font-normal text-emerald-200">bài</span>
              </div>
            </div>
            <div className="bg-amber-500/20 rounded-xl p-3 border border-amber-500/30">
              <div className="text-[11px] text-amber-300 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Chờ kiểm tra
              </div>
              <div className="text-xl font-extrabold text-amber-400 mt-0.5">
                {stats.real?.pendingRecords || 0} <span className="text-xs font-normal text-amber-200">bài</span>
              </div>
            </div>
            <div className="bg-rose-500/20 rounded-xl p-3 border border-rose-500/30">
              <div className="text-[11px] text-rose-300 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Có lỗi / Cảnh báo
              </div>
              <div className="text-xl font-extrabold text-rose-400 mt-0.5">
                {stats.real?.errorRecords || 0} <span className="text-xs font-normal text-rose-200">bài</span>
              </div>
            </div>
          </div>

          {/* Callout Notice về dữ liệu thật */}
          {(stats.real?.totalRecords || 0) === 0 ? (
            <div className="bg-amber-400/15 border border-amber-400/40 rounded-xl p-3 text-xs text-amber-200 flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                <strong>Thông báo dữ liệu:</strong> Chưa có dữ liệu chính thức từ máy chủ. Cần tải file thật và phê duyệt qua bảng "NHẬP TÀI LIỆU CHUYÊN MÔN" bên dưới.
              </span>
            </div>
          ) : (
            <div className="bg-emerald-400/15 border border-emerald-400/40 rounded-xl p-3 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>
                <strong>Dữ liệu máy chủ:</strong> Đã tiếp nhận và lưu trữ an toàn {stats.real?.totalDocs} tệp với {stats.real?.totalRecords} bài dạy Phụ lục 2.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Status banner */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl text-sm font-medium flex items-center justify-between border shadow-sm ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
              : statusMessage.type === 'error'
              ? 'bg-rose-50 text-rose-900 border-rose-200'
              : 'bg-blue-50 text-blue-900 border-blue-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
            {statusMessage.type === 'error' && <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />}
            {statusMessage.type === 'info' && <RefreshCw className="w-5 h-5 text-blue-600 animate-spin shrink-0" />}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-slate-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* THẺ LỚN TRÊN CÙNG: NHẬP TÀI LIỆU CHUYÊN MÔN */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-blue-200 shadow-md p-6 space-y-6">
        {/* Card Header & Real Storage Diagnostic */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-blue-100 text-blue-800 uppercase tracking-wide">
                Hệ thống Nhập Liệu Chuẩn Hóa
              </span>
              <span className="text-xs text-slate-500">• Hỗ trợ DOCX, DOC, PDF, XLSX, XLS, TXT, JPG, PNG</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2.5">
              <Upload className="w-6 h-6 text-blue-600" />
              NHẬP TÀI LIỆU CHUYÊN MÔN
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              Quy trình 4 bước chuẩn mực: Chọn file từ máy tính → Tải file lên máy chủ an toàn → Trích xuất AI cấu trúc bảng (xử lý ô gộp, đa trang) → Kiểm tra, chỉnh sửa từng ô và phê duyệt dữ liệu thật vào hệ thống soạn giáo án.
            </p>
          </div>

          {/* Real Storage Health Status Chip */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 shrink-0 text-xs max-w-md">
            <div className="flex items-center gap-2 font-bold mb-1.5">
              <HardDrive className={`w-4 h-4 ${storageStatus?.isConnected ? 'text-emerald-600' : 'text-rose-600'}`} />
              <span className={storageStatus?.isConnected ? 'text-emerald-800' : 'text-rose-800'}>
                Kho lưu trữ máy chủ:
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${storageStatus?.isConnected ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                {storageStatus?.isConnected ? 'ĐANG KẾT NỐI' : 'CHƯA KẾT NỐI'}
              </span>
            </div>
            {storageStatus?.isConnected ? (
              <div className="text-[11px] text-slate-600 space-y-0.5">
                <div className="truncate">Thư mục tệp: <code className="text-blue-700 bg-white px-1 rounded border">/uploads/curriculum_docs</code></div>
                <div>Cơ sở dữ liệu: <strong className="text-slate-800">{stats.real?.totalDocs || 0} tệp thật, {stats.real?.totalRecords || 0} bài thật</strong> (Tổng {storageStatus.totalRecords} bản ghi)</div>
              </div>
            ) : (
              <div className="text-[11px] text-rose-700 font-medium">
                {storageStatus?.message || 'Chưa thể kết nối kho lưu trữ máy chủ. Vui lòng cấp quyền ghi thư mục.'}
              </div>
            )}
          </div>
        </div>

        {/* 4 Action Buttons Bar */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* 1. NÚT LỚN "CHỌN FILE TỪ MÁY TÍNH" */}
            <div className="flex flex-col">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".docx,.doc,.pdf,.xlsx,.xls,.txt,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) handleFilesChosen(e.target.files);
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`w-full p-3.5 rounded-xl text-left transition-all flex items-center justify-between cursor-pointer border shadow-sm ${
                  workflowStep === 1
                    ? 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-300'
                    : 'bg-white text-slate-800 border-slate-300 hover:border-blue-400 hover:bg-blue-50/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    workflowStep === 1 ? 'bg-white text-blue-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">Bước 1</div>
                    <div className="text-xs sm:text-sm font-extrabold leading-tight">CHỌN FILE TỪ MÁY TÍNH</div>
                  </div>
                </div>
                {selectedFiles.length > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    workflowStep === 1 ? 'bg-blue-500 text-white' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {selectedFiles.length} file
                  </span>
                )}
              </button>
            </div>

            {/* 2. NÚT "TẢI FILE LÊN" */}
            <button
              type="button"
              disabled={selectedFiles.filter((f) => f.status === 'selected' || f.status === 'error').length === 0 && !selectedFiles.some((f) => f.status === 'uploaded')}
              onClick={handleUploadFilesToServer}
              className={`p-3.5 rounded-xl text-left transition-all flex items-center justify-between border shadow-sm ${
                isUploading
                  ? 'bg-blue-50 text-blue-800 border-blue-300 animate-pulse'
                  : selectedFiles.filter((f) => f.status === 'selected' || f.status === 'error').length > 0
                  ? 'bg-blue-700 text-white border-blue-800 hover:bg-blue-800 cursor-pointer ring-2 ring-blue-400'
                  : selectedFiles.some((f) => f.status === 'uploaded')
                  ? 'bg-white text-slate-800 border-emerald-300 hover:bg-emerald-50/50 cursor-pointer'
                  : 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  selectedFiles.filter((f) => f.status === 'selected' || f.status === 'error').length > 0
                    ? 'bg-white text-blue-700'
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {isUploading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <HardDrive className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">Bước 2</div>
                  <div className="text-xs sm:text-sm font-extrabold leading-tight">
                    {isUploading ? 'ĐANG TẢI LÊN...' : 'TẢI FILE LÊN'}
                  </div>
                </div>
              </div>
              {selectedFiles.some((f) => f.status === 'uploaded') && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              )}
            </button>

            {/* 3. NÚT "TRÍCH XUẤT NỘI DUNG" */}
            <button
              type="button"
              disabled={!selectedFiles.some((f) => f.status === 'uploaded') || isExtracting}
              onClick={handleExtractWithAi}
              className={`p-3.5 rounded-xl text-left transition-all flex items-center justify-between border shadow-sm ${
                isExtracting
                  ? 'bg-indigo-50 text-indigo-900 border-indigo-300 animate-pulse'
                  : !selectedFiles.some((f) => f.status === 'uploaded')
                  ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
                  : stagedExtractedRecords.length === 0
                  ? 'bg-indigo-600 text-white border-indigo-700 hover:bg-indigo-700 cursor-pointer ring-2 ring-indigo-300'
                  : 'bg-white text-slate-800 border-indigo-300 hover:bg-indigo-50/50 cursor-pointer'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  stagedExtractedRecords.length === 0 && selectedFiles.some((f) => f.status === 'uploaded')
                    ? 'bg-white text-indigo-700'
                    : 'bg-indigo-100 text-indigo-700'
                }`}>
                  {isExtracting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">Bước 3</div>
                  <div className="text-xs sm:text-sm font-extrabold leading-tight">
                    {isExtracting ? 'ĐANG PHÂN TÍCH...' : 'TRÍCH XUẤT NỘI DUNG'}
                  </div>
                </div>
              </div>
              {stagedExtractedRecords.length > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800">
                  {stagedExtractedRecords.length} bài
                </span>
              )}
            </button>

            {/* 4. NÚT "KIỂM TRA VÀ PHÊ DUYỆT" */}
            <button
              type="button"
              disabled={stagedExtractedRecords.length === 0}
              onClick={() => {
                setWorkflowStep(4);
              }}
              className={`p-3.5 rounded-xl text-left transition-all flex items-center justify-between border shadow-sm ${
                stagedExtractedRecords.length === 0
                  ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
                  : workflowStep === 4
                  ? 'bg-emerald-600 text-white border-emerald-700 cursor-pointer ring-2 ring-emerald-300'
                  : 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100 cursor-pointer'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  workflowStep === 4 ? 'bg-white text-emerald-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">Bước 4</div>
                  <div className="text-xs sm:text-sm font-extrabold leading-tight">KIỂM TRA & PHÊ DUYỆT</div>
                </div>
              </div>
              {stagedExtractedRecords.length > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  workflowStep === 4 ? 'bg-emerald-500 text-white' : 'bg-emerald-200 text-emerald-900'
                }`}>
                  Xem bảng
                </span>
              )}
            </button>
          </div>

          {/* Visual Progress Bar (Thanh tiến trình xử lý) */}
          <div className="mt-4 pt-3 border-t border-slate-200">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-700 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                Tiến trình xử lý:
                <strong className="text-blue-900">
                  {selectedFiles.length === 0
                    ? 'Bước 1: Sẵn sàng chọn tệp từ máy tính'
                    : workflowStep === 1
                    ? `Bước 1: Đã chọn ${selectedFiles.length} tệp từ máy tính`
                    : workflowStep === 2
                    ? 'Bước 2: Tệp đã lưu an toàn vào kho máy chủ, sẵn sàng trích xuất'
                    : workflowStep === 3
                    ? 'Bước 3: AI đang phân tích dữ liệu bảng và ô gộp...'
                    : `Bước 4: Đã trích xuất ${stagedExtractedRecords.length} bài. Sẵn sàng kiểm tra & phê duyệt.`}
                </strong>
              </span>
              <span className="text-blue-700 font-extrabold">
                {selectedFiles.length === 0 ? '0%' : workflowStep === 1 ? '25%' : workflowStep === 2 ? '50%' : workflowStep === 3 ? '75%' : '100%'}
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-500"
                style={{
                  width:
                    selectedFiles.length === 0
                      ? '0%'
                      : workflowStep === 1
                      ? '25%'
                      : workflowStep === 2
                      ? '50%'
                      : workflowStep === 3
                      ? '75%'
                      : '100%',
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* DUAL-PIPELINE SELECTOR: QUY TRÌNH A VS QUY TRÌNH B */}
        <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-4 rounded-xl border border-blue-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-blue-600" />
              CHỌN MỤC ĐÍCH & QUY TRÌNH XỬ LÝ CHO TỆP TẢI LÊN:
            </label>
            <span className="text-[11px] font-semibold text-slate-500">
              Cần chọn đúng quy trình để hệ thống phân tích chính xác
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Option B: Kế hoạch dạy học mẫu */}
            <button
              type="button"
              onClick={() => {
                setDocTargetType('sample_plan');
                setStagedExtractedRecords([]);
              }}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                docTargetType === 'sample_plan'
                  ? 'border-purple-600 bg-white ring-2 ring-purple-400 font-extrabold text-purple-950 shadow-sm'
                  : 'border-slate-200 bg-white/60 hover:bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-purple-700 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" /> QUY TRÌNH B – KẾ HOẠCH DẠY HỌC MẪU
                </span>
                {docTargetType === 'sample_plan' && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-600 text-white">
                    ĐANG CHỌN
                  </span>
                )}
              </div>
              <p className="text-xs font-medium text-slate-600 mt-1.5 leading-relaxed">
                Đọc toàn bộ nội dung file Word/PDF, nhận diện tiến trình 4 bước Công văn 2345, các bước hoạt động GV - HS và trích xuất Khung sườn lưu vào <strong>Kho bài mẫu</strong>.
              </p>
            </button>

            {/* Option A: Phụ lục 2 / Phân phối chương trình */}
            <button
              type="button"
              onClick={() => {
                setDocTargetType('appendix2');
                setStagedSamplePlanPreview(null);
              }}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                docTargetType === 'appendix2'
                  ? 'border-blue-600 bg-white ring-2 ring-blue-400 font-extrabold text-blue-950 shadow-sm'
                  : 'border-slate-200 bg-white/60 hover:bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-blue-700 uppercase flex items-center gap-1.5">
                  <FileSpreadsheet className="w-4 h-4 text-blue-600" /> QUY TRÌNH A – PHỤ LỤC 2 / PHÂN PHỐI CHƯƠNG TRÌNH
                </span>
                {docTargetType === 'appendix2' && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-600 text-white">
                    ĐANG CHỌN
                  </span>
                )}
              </div>
              <p className="text-xs font-medium text-slate-600 mt-1.5 leading-relaxed">
                Mổ xẻ bảng kế hoạch học kì (17 trường), trích xuất tuần, bài học, số tiết và nội dung tích hợp nguyên văn để phục vụ tra cứu liên hoàn & đối chiếu tiến độ.
              </p>
            </button>
          </div>
        </div>

        {/* Drag & Drop Area & Metadata Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragOver(false);
              if (e.dataTransfer.files) handleFilesChosen(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`lg:col-span-2 border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
              isDragOver
                ? 'border-blue-500 bg-blue-50/80 scale-[1.01]'
                : 'border-slate-300 hover:border-blue-400 bg-slate-50/50 hover:bg-white'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-3 shadow-xs">
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-800">
              Kéo thả tệp vào đây hoặc nhấn nút <span className="text-blue-600 underline">CHỌN FILE TỪ MÁY TÍNH</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Định dạng hỗ trợ: Word (.docx, .doc), PDF (văn bản & scan), Excel (.xlsx, .xls), TXT, JPG, PNG
            </p>

            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">DOCX (Ưu tiên)</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800">PDF</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">XLSX</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">DOC/XLS cũ</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">PNG / JPG</span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/80 w-full flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleLoadSampleTestDocx();
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 cursor-pointer flex items-center gap-1.5 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Thử nhanh: Nạp file DOCX có bảng mẫu (Toán 4, tuần 22, 2 tiết, tích hợp NLS)
              </button>
            </div>
          </div>

          {/* Extraction Declaration Metadata */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-3">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <Filter className="w-3.5 h-3.5 text-blue-600" /> Thông tin phân loại tài liệu:
            </h4>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Khối lớp khai báo:</label>
              <select
                value={extractDeclaredGrade}
                onChange={(e) => setExtractDeclaredGrade(Number(e.target.value) as GradeLevel)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-800"
              >
                <option value={1}>Khối 1</option>
                <option value={2}>Khối 2</option>
                <option value={3}>Khối 3</option>
                <option value={4}>Khối 4</option>
                <option value={5}>Khối 5</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Môn học khai báo:</label>
              <select
                value={extractDeclaredSubject}
                onChange={(e) => setExtractDeclaredSubject(e.target.value as Subject)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-800"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">Năm học:</label>
              <select
                value={extractSchoolYear}
                onChange={(e) => setExtractSchoolYear(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-800"
              >
                <option value="2024-2025">2024-2025</option>
                <option value="2025-2026">2025-2026</option>
              </select>
            </div>

            <p className="text-[10px] text-slate-500 italic">
              Lưu ý QC: Nếu tên file ghi Khối 2 nhưng văn bản bên trong là Khối 4, hệ thống sẽ cảnh báo và không tự gán vào Khối 2.
            </p>
          </div>
        </div>

        {/* Selected Files List Table */}
        {selectedFiles.length > 0 && (
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-blue-600" />
                Danh sách các tệp đã chọn ({selectedFiles.length} tệp)
              </span>
              <button
                type="button"
                onClick={() => setSelectedFiles([])}
                className="text-xs text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
              >
                Xóa tất cả
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse bg-white rounded-lg border border-slate-200 overflow-hidden">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="py-2.5 px-3">Tên file</th>
                    <th className="py-2.5 px-3">Định dạng</th>
                    <th className="py-2.5 px-3">Dung lượng</th>
                    <th className="py-2.5 px-3">Trạng thái xử lý</th>
                    <th className="py-2.5 px-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {selectedFiles.map((file, idx) => (
                    <tr key={file.id} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-3 font-semibold text-slate-800 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="truncate max-w-xs">{file.name}</span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                          {file.format}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">{file.sizeText}</td>
                      <td className="py-2.5 px-3">
                        {file.status === 'selected' && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">
                            Đã chọn từ máy tính
                          </span>
                        )}
                        {file.status === 'uploading' && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-100 text-blue-800 flex items-center gap-1 w-max">
                            <RefreshCw className="w-3 h-3 animate-spin" /> Đang tải lên...
                          </span>
                        )}
                        {file.status === 'uploaded' && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1 w-max">
                            <CheckCircle2 className="w-3 h-3" /> Đã lưu máy chủ
                          </span>
                        )}
                        {file.status === 'error' && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-100 text-rose-800 flex items-center gap-1 w-max">
                            <AlertTriangle className="w-3 h-3" /> {file.errorMessage || 'Lỗi'}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedFiles((prev) => prev.filter((_, i) => i !== idx))}
                          className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Xóa tệp khỏi danh sách"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* STEP 4 PREVIEW FOR QUY TRÌNH B: KẾ HOẠCH DẠY HỌC MẪU */}
        {docTargetType === 'sample_plan' && stagedSamplePlanPreview && (
          <div className="bg-gradient-to-br from-purple-900/10 via-indigo-900/10 to-slate-900/10 rounded-2xl border-2 border-purple-400 p-6 space-y-6 shadow-xl animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-200">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-3 py-0.5 rounded-full text-xs font-black bg-purple-600 text-white uppercase tracking-wider">
                    QUY TRÌNH B – XEM TRƯỚC BÀI MẪU
                  </span>
                  <span className="text-xs font-semibold text-purple-900">
                    • Phân tích cấu trúc Công văn 2345
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2.5">
                  <Sparkles className="w-6 h-6 text-amber-500" />
                  XEM TRƯỚC KHUNG KẾ HOẠCH DẠY HỌC MẪU
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Kiểm tra cấu trúc khung sườn bài mẫu được trích xuất trực tiếp từ file thực tế trước khi phê duyệt lưu vào Kho bài mẫu.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStagedSamplePlanPreview(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 cursor-pointer shadow-xs"
                >
                  Hủy xem trước
                </button>
                <button
                  type="button"
                  disabled={isBulkApproving}
                  onClick={handleApproveStagedSamplePlan}
                  className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  {isBulkApproving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-5 h-5 text-amber-300" />}
                  PHÊ DUYỆT VÀ LƯU VÀO KHO BÀI MẪU
                </button>
              </div>
            </div>

            {/* Metadata Grid (10 Required Items) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-4 rounded-xl border border-purple-200 shadow-xs text-xs">
              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">1. Tên file thực tế:</span>
                <strong className="text-slate-900 font-bold truncate block" title={stagedSamplePlanPreview.fileName}>
                  {stagedSamplePlanPreview.fileName}
                </strong>
              </div>

              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">2. Khối lớp:</span>
                <select
                  value={stagedSamplePlanPreview.grade}
                  onChange={(e) =>
                    setStagedSamplePlanPreview({
                      ...stagedSamplePlanPreview,
                      grade: Number(e.target.value) as GradeLevel,
                    })
                  }
                  className="w-full mt-0.5 p-1.5 border border-purple-300 rounded font-black text-purple-900 bg-purple-50"
                >
                  <option value={1}>Khối 1</option>
                  <option value={2}>Khối 2</option>
                  <option value={3}>Khối 3</option>
                  <option value={4}>Khối 4</option>
                  <option value={5}>Khối 5</option>
                </select>
              </div>

              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">3. Môn học:</span>
                <select
                  value={stagedSamplePlanPreview.subject}
                  onChange={(e) =>
                    setStagedSamplePlanPreview({
                      ...stagedSamplePlanPreview,
                      subject: e.target.value as Subject,
                    })
                  }
                  className="w-full mt-0.5 p-1.5 border border-purple-300 rounded font-black text-purple-900 bg-purple-50"
                >
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">4. Dạng bài sư phạm:</span>
                <input
                  type="text"
                  value={stagedSamplePlanPreview.lessonType}
                  onChange={(e) =>
                    setStagedSamplePlanPreview({
                      ...stagedSamplePlanPreview,
                      lessonType: e.target.value,
                    })
                  }
                  placeholder="Âm vần, Tập đọc, Luyện viết..."
                  className="w-full mt-0.5 p-1.5 border border-purple-300 rounded font-bold text-slate-900 bg-white"
                />
              </div>
            </div>

            {/* Detected Lesson Title & Exact Text Snippet from Actual File */}
            <div className="bg-amber-50 border border-amber-300 p-4 rounded-xl text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-950 uppercase tracking-wide flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-amber-700" />
                  Tên bài học nhận diện từ file thực tế:
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-950">
                  Số tiết: {stagedSamplePlanPreview.totalPeriods} tiết
                </span>
              </div>
              <div className="text-sm font-black text-slate-900 bg-white p-2.5 rounded-lg border border-amber-200">
                {stagedSamplePlanPreview.detectedLessonTitle || 'Tệp Kế hoạch dạy học mẫu'}
              </div>

              {stagedSamplePlanPreview.snippetsInFile && (
                <div className="mt-2">
                  <span className="text-[11px] font-bold text-amber-900 block mb-1">
                    Đoạn văn bản trích dẫn trực tiếp từ tệp gốc (Đã kiểm chứng nguồn):
                  </span>
                  <p className="font-serif italic text-slate-800 bg-amber-100/60 p-2.5 rounded border border-amber-200/80 leading-relaxed text-[11px]">
                    "{stagedSamplePlanPreview.snippetsInFile}"
                  </p>
                </div>
              )}
            </div>

            {/* Structure & Activities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Cấu trúc chung */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
                <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
                  <ListChecks className="w-4 h-4 text-purple-600" />
                  7. Cấu trúc chung của bài mẫu (Các mục lớn):
                </h4>
                <ul className="space-y-1 text-xs text-slate-800 pl-2">
                  {(stagedSamplePlanPreview.extractedStructure?.cautruc_cacphan || [
                    'I. YÊU CẦU CẦN ĐẠT (MỤC TIÊU)',
                    'II. ĐỒ DÙNG DẠY HỌC',
                    'III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU',
                    'IV. ĐIỀU CHỈNH SAU BÀI DẠY',
                  ]).map((sec: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2 py-1 border-b border-slate-100 last:border-0 font-medium">
                      <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-800 font-bold text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tên các hoạt động & trình bày */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
                <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  8. Các hoạt động dạy học & tiến trình:
                </h4>
                <ul className="space-y-1 text-xs text-slate-800 pl-2">
                  {(stagedSamplePlanPreview.extractedStructure?.ten_thutu_hoatdong || [
                    '1. Hoạt động Khởi động (Trò chơi nhận diện âm vần)',
                    '2. Hoạt động Khám phá (Nhận biết âm chữ mới, khẩu hình)',
                    '3. Hoạt động Luyện tập (Luyện đọc âm/tiếng/từ ứng dụng)',
                    '4. Hoạt động Luyện viết (Hướng dẫn viết bảng con, tô nét)',
                    '5. Hoạt động Vận dụng (Nói và nghe theo chủ đề)',
                  ]).map((act: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2 py-1 border-b border-slate-100 last:border-0 font-medium">
                      <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-800 font-bold text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Frame A & Frame B Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Box A: Reusable Frame */}
              <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2 font-black text-emerald-950 uppercase text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  A. CẤU TRÚC CÓ THỂ TÁI SỬ DỤNG (KHUNG SƯỜN MẪU):
                </div>
                <div className="bg-white p-3 rounded-lg border border-emerald-200 text-slate-800 leading-relaxed font-serif text-[11px] whitespace-pre-wrap">
                  {stagedSamplePlanPreview.extractedStructure?.reusablePedagogicalFrame ||
                    '• Quy trình 4 bước Công văn 2345: Giao nhiệm vụ -> Tổ chức thực hiện -> Chia sẻ báo cáo -> Nhận xét chốt.\n• Lời thoại đối đáp chi tiết: - GV hỏi: "..." và + HS trả lời: "..."\n• Phần chốt kiến thức: - GV chốt: "..." ngay sau mỗi hoạt động.'}
                </div>
              </div>

              {/* Box B: Non-Copyable Notice */}
              <div className="bg-rose-50 border border-rose-300 p-4 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2 font-black text-rose-950 uppercase text-xs">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  B. NỘI DUNG RIÊNG CỦA BÀI KHÔNG ĐƯỢC SAO CHÉP:
                </div>
                <div className="bg-white p-3 rounded-lg border border-rose-200 text-rose-950 leading-relaxed font-serif text-[11px] whitespace-pre-wrap">
                  {stagedSamplePlanPreview.extractedStructure?.nonCopyableSpecificContentNotice ||
                    'QUY TẮC BẮT BUỘC: Bài mẫu chỉ cung cấp Mẫu trình bày và Khung sườn sư phạm. Tuyệt đối KHÔNG sao chép âm vần, từ ngữ, câu văn hay con số của bài này sang các bài học khác.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4 Staged Records Preview & Inline Editing Table */}
        {stagedExtractedRecords.length > 0 && (
          <div className="bg-emerald-50/30 rounded-xl border border-emerald-300 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-200">
              <div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                  Bước 4: Bảng Xem Trước & Chỉnh Sửa Dữ Liệu Trích Xuất
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mt-1 flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-emerald-600" />
                  Đối chiếu dữ liệu Phụ lục 2 ({stagedExtractedRecords.length} bài học)
                </h3>
                <p className="text-xs text-slate-600">
                  Bạn có thể chỉnh sửa trực tiếp từng ô trước khi Quản trị viên bấm "Phê duyệt" để đưa vào hệ thống soạn giáo án chính thức.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveStagedDraft}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Save className="w-4 h-4 text-blue-600" />
                  Lưu dự thảo
                </button>
                <button
                  type="button"
                  disabled={isBulkApproving}
                  onClick={handleBulkApproveStaged}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  {isBulkApproving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  PHÊ DUYỆT TẤT CẢ VÀO GIÁO ÁN
                </button>
              </div>
            </div>

            {/* Quality warnings notice if any */}
            {stagedExtractedRecords.some((r) => r.validationErrors.length > 0) && (
              <div className="bg-rose-50 border-l-4 border-rose-500 p-3 rounded-r-xl text-xs text-rose-900 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Cảnh báo kiểm soát chất lượng:</span> Một số dòng có dữ liệu cần đối chiếu (lệch khối lớp hoặc thiếu tên bài). Vui lòng sửa trực tiếp trước khi phê duyệt.
                </div>
              </div>
            )}

            {/* Editable Preview Table */}
            <div className="overflow-x-auto max-h-[500px]">
              <table className="w-full text-left text-xs border-collapse bg-white rounded-lg border border-slate-200">
                <thead className="bg-slate-100 text-slate-700 uppercase font-bold sticky top-0 z-10">
                  <tr>
                    <th className="py-2.5 px-2">Khối/Môn</th>
                    <th className="py-2.5 px-2">Tuần/Tiết</th>
                    <th className="py-2.5 px-3 min-w-[200px]">Tên bài học</th>
                    <th className="py-2.5 px-2">Số tiết của bài</th>
                    <th className="py-2.5 px-3 min-w-[200px]">Nội dung tích hợp nguyên văn</th>
                    <th className="py-2.5 px-2">Loại tích hợp</th>
                    <th className="py-2.5 px-2">Trạng thái</th>
                    <th className="py-2.5 px-2 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {stagedExtractedRecords.map((rec, rIdx) => {
                    const hasErr = rec.validationErrors.length > 0;
                    return (
                      <tr key={rec.id} className={`hover:bg-slate-50 ${hasErr ? 'bg-rose-50/40' : ''}`}>
                        <td className="py-2 px-2 align-top font-bold text-slate-800">
                          Khối {rec.grade} - {rec.subject}
                        </td>
                        <td className="py-2 px-2 align-top">
                          <span className="font-semibold text-blue-900">Tuần {rec.week}</span>
                          <div className="text-[11px] text-slate-500">Tiết {rec.periodNumber}</div>
                        </td>
                        <td className="py-2 px-3 align-top">
                          <input
                            type="text"
                            value={rec.lessonTitle}
                            onChange={(e) => handleInlineEdit(rIdx, 'lessonTitle', e.target.value)}
                            className="w-full p-1.5 border border-slate-300 rounded text-xs font-semibold bg-white"
                          />
                          {hasErr && (
                            <div className="text-[10px] text-rose-600 font-semibold mt-1">
                              {rec.validationErrors.join(' | ')}
                            </div>
                          )}
                        </td>
                        <td className="py-2 px-2 align-top">
                          <input
                            type="number"
                            min={1}
                            max={10}
                            value={rec.periodsCount}
                            onChange={(e) => handleInlineEdit(rIdx, 'periodsCount', Number(e.target.value))}
                            className="w-16 p-1.5 border border-slate-300 rounded text-xs font-bold text-emerald-700 bg-white"
                          />
                        </td>
                        <td className="py-2 px-3 align-top">
                          <textarea
                            rows={2}
                            value={rec.verbatimIntegrationContent}
                            onChange={(e) => handleInlineEdit(rIdx, 'verbatimIntegrationContent', e.target.value)}
                            className="w-full p-1.5 border border-slate-300 rounded text-xs font-serif bg-white"
                          />
                        </td>
                        <td className="py-2 px-2 align-top">
                          <input
                            type="text"
                            value={rec.integrationType}
                            onChange={(e) => handleInlineEdit(rIdx, 'integrationType', e.target.value)}
                            className="w-full p-1.5 border border-slate-300 rounded text-xs bg-white"
                          />
                        </td>
                        <td className="py-2 px-2 align-top">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              rec.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : rec.status === 'has_errors'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {rec.status === 'approved' ? 'Đã duyệt' : rec.status === 'has_errors' ? 'Có lỗi' : 'Chờ duyệt'}
                          </span>
                        </td>
                        <td className="py-2 px-2 align-top text-right">
                          <div className="flex items-center justify-end gap-1">
                            {rec.status !== 'approved' && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (userRole !== 'admin') {
                                    setIsAdminAuthModalOpen(true);
                                    return;
                                  }
                                  handleInlineEdit(rIdx, 'status', 'approved');
                                  handleInlineEdit(rIdx, 'isApprovedForPlanning', true);
                                }}
                                className="px-2 py-1 rounded bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700 cursor-pointer"
                                title="Phê duyệt riêng bài này"
                              >
                                Duyệt
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setViewingRecord(rec)}
                              className="p-1 rounded text-slate-500 hover:text-blue-600 hover:bg-slate-100 cursor-pointer"
                              title="Xem chi tiết 17 trường"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Main Tab Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2 bg-white p-2 rounded-xl shadow-xs">
        <button
          onClick={() => setActiveSubTab('digital_competency')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'digital_competency'
              ? 'bg-cyan-700 text-white shadow-sm ring-2 ring-cyan-300'
              : 'text-cyan-900 bg-cyan-50 hover:bg-cyan-100 font-bold border border-cyan-200'
          }`}
        >
          <Cpu className="w-4 h-4 text-cyan-400" />
          KHO NĂNG LỰC SỐ CHUẨN – LỚP 1–5
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-cyan-200 text-cyan-950 font-black">
            TT 02/2025
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('sample_templates')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'sample_templates'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-purple-900 bg-purple-50 hover:bg-purple-100 font-bold border border-purple-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          KHO KHBD MẪU CHUẨN (11 FILE WORD)
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-400 text-slate-950 font-black">
            11 MẪU
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('qc')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'qc'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          IV. Kiểm soát chất lượng (QC)
          {stats.errorRecords > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[11px] bg-rose-500 text-white font-bold">
              {stats.errorRecords} lỗi
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveSubTab('lookup')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'lookup'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Search className="w-4 h-4" />
          V. Tra cứu liên hoàn (Năm → Lớp → Môn → Tuần → Bài → Tiết)
        </button>

        <button
          onClick={() => setActiveSubTab('extract')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'extract'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Upload className="w-4 h-4" />
          II & III. Nhập & Trích xuất Phụ lục 2
        </button>

        <button
          onClick={() => setActiveSubTab('duplicates')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'duplicates'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Copy className="w-4 h-4" />
          VI. Xử lý trùng lặp
          {duplicates.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[11px] bg-amber-500 text-white font-bold">
              {duplicates.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveSubTab('categories')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'categories'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          I. 13 Nhóm tài liệu
        </button>

        <button
          onClick={() => setActiveSubTab('history')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'history'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Undo2 className="w-4 h-4" />
          VII. Nhật ký & Khôi phục (Rollback)
        </button>
      </div>

      {/* ========================================================================= */}
      {/* PHÂN HỆ: KHO NĂNG LỰC SỐ CHUẨN LỚP 1–5 (THÔNG TƯ 02/2025/TT-BGDĐT) */}
      {/* ========================================================================= */}
      {activeSubTab === 'digital_competency' && (
        <div className="space-y-6">
          {/* Hidden File Input for Native Desktop File Picker */}
          <input
            ref={nlsFileInputRef}
            type="file"
            multiple
            accept=".docx,.doc,.xlsx,.xls,.pdf"
            className="hidden"
            onChange={handleNlsFileSelected}
          />

          {/* Header Banner & Standard Summary */}
          <div className="bg-gradient-to-br from-cyan-950 via-slate-900 to-indigo-950 text-white p-6 rounded-2xl border border-cyan-800 shadow-xl space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-cyan-400 text-slate-950 uppercase tracking-wider">
                    Căn cứ Pháp lý: Thông tư 02/2025/TT-BGDĐT
                  </span>
                  <span className="text-xs text-cyan-200">• 6 Miền năng lực • 24 Năng lực thành phần • Bậc 1 & 2 Tiểu học</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                  <Cpu className="w-7 h-7 text-cyan-400" />
                  KHO NĂNG LỰC SỐ CHUẨN – LỚP 1–5
                </h2>
                <p className="text-xs sm:text-sm text-cyan-100 mt-1 max-w-4xl leading-relaxed">
                  Kho dữ liệu Kế hoạch tích hợp Năng lực số chính thức cho Lớp 1, Lớp 2, Lớp 3, Lớp 4 và Lớp 5. Tự động kiểm tra đối chiếu mã NLS với Khung Thông tư 02/2025/TT-BGDĐT, kiểm tra mã băm SHA-256 chống trùng lặp, cảnh báo sai khối lớp và cách ly toàn bộ dữ liệu mẫu cũ/giả lập.
                </p>
              </div>

              {/* Action Buttons Bar */}
              <div className="flex items-center gap-3 shrink-0 flex-wrap">
                <button
                  type="button"
                  disabled={nlsIsUploading}
                  onClick={() => nlsFileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer shadow-lg flex items-center gap-2 transition-all"
                >
                  {nlsIsUploading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  TẢI FILE NLS TỪ MÁY TÍNH
                </button>

                {userRole === 'admin' && (
                  <button
                    type="button"
                    onClick={handleQuarantineLegacyNls}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-700/60 cursor-pointer flex items-center gap-2 transition-colors"
                    title="Chuyển dữ liệu mẫu cũ/giả lập vào kho cách ly riêng"
                  >
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    Cách ly mẫu cũ – Không sử dụng
                  </button>
                )}
              </div>
            </div>

            {/* Quick Grade Summary Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-3 border-t border-cyan-800/60 text-xs">
              {([1, 2, 3, 4, 5] as GradeLevel[]).map((g) => {
                const count = nlsRecords.filter((r) => Number(r.grade) === g).length;
                const approvedCount = nlsRecords.filter((r) => Number(r.grade) === g && r.status === 'approved').length;
                return (
                  <button
                    key={g}
                    onClick={() => setNlsActiveGradeTab(g)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      nlsActiveGradeTab === g
                        ? 'bg-cyan-500/20 border-cyan-400 text-white ring-2 ring-cyan-400/50'
                        : 'bg-white/5 border-white/10 text-cyan-200 hover:bg-white/10'
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between">
                      <span>NLS Lớp {g}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-900 text-cyan-300 font-mono">Bậc {g <= 3 ? 1 : 2}</span>
                    </div>
                    <div className="text-[11px] text-cyan-300 mt-1">
                      {count} bài <span className="text-emerald-400 font-semibold">({approvedCount} đã duyệt)</span>
                    </div>
                  </button>
                );
              })}

              {/* Quarantined Tab Summary */}
              <button
                onClick={() => setNlsActiveGradeTab('quarantined')}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  nlsActiveGradeTab === 'quarantined'
                    ? 'bg-rose-950/60 border-rose-500 text-rose-200 ring-2 ring-rose-500/50'
                    : 'bg-rose-950/20 border-rose-900/50 text-rose-300 hover:bg-rose-950/40'
                }`}
              >
                <div className="font-bold flex items-center justify-between text-rose-300">
                  <span>Kho Cách ly</span>
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                </div>
                <div className="text-[11px] text-rose-400 mt-1">
                  {nlsQuarantinedRecords.length} bài mẫu cũ
                </div>
              </button>
            </div>
          </div>

          {/* Sub-Grade Selector Strip & Search Filters */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mr-1">Nhóm Khối Lớp:</span>
                {([1, 2, 3, 4, 5] as GradeLevel[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setNlsActiveGradeTab(g)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      nlsActiveGradeTab === g
                        ? 'bg-cyan-700 text-white shadow-sm ring-2 ring-cyan-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Năng lực số Lớp {g}
                  </button>
                ))}
                <button
                  onClick={() => setNlsActiveGradeTab('quarantined')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    nlsActiveGradeTab === 'quarantined'
                      ? 'bg-rose-700 text-white shadow-sm ring-2 ring-rose-300'
                      : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Mẫu cũ – Không sử dụng ({nlsQuarantinedRecords.length})
                </button>
              </div>

              {/* Upload CTA on Toolbar */}
              <button
                type="button"
                onClick={() => nlsFileInputRef.current?.click()}
                className="px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-cyan-600 hover:bg-cyan-700 text-white cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <Upload className="w-3.5 h-3.5" />
                Tải tệp NLS từ máy tính
              </button>
            </div>

            {/* Filter Controls Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Tìm theo mã NLS, tên bài, nội dung..."
                  value={nlsSearchQuery}
                  onChange={(e) => setNlsSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                />
              </div>

              <select
                value={nlsSubjectFilter}
                onChange={(e) => setNlsSubjectFilter(e.target.value)}
                className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
              >
                <option value="all">Tất cả môn học</option>
                <option value="Tiếng Việt">Tiếng Việt</option>
                <option value="Toán">Toán</option>
                <option value="Tự nhiên và Xã hội">Tự nhiên và Xã hội</option>
                <option value="Khoa học">Khoa học</option>
                <option value="Tin học và Công nghệ">Tin học và Công nghệ</option>
                <option value="Đạo đức">Đạo đức</option>
                <option value="Hoạt động trải nghiệm">Hoạt động trải nghiệm</option>
              </select>

              <select
                value={nlsStatusFilter}
                onChange={(e) => setNlsStatusFilter(e.target.value)}
                className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="approved">Đã phê duyệt chính thức</option>
                <option value="pending_review">Chờ kiểm tra / phê duyệt</option>
                <option value="has_error">Có lỗi / Cảnh báo cần xử lý</option>
              </select>
            </div>
          </div>

          {/* Bulk Action Bar when items selected */}
          {nlsSelectedIds.length > 0 && (
            <div className="bg-cyan-50 border border-cyan-300 p-3 rounded-xl flex items-center justify-between text-xs font-bold text-cyan-950">
              <span>Đã chọn {nlsSelectedIds.length} bản ghi NLS</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleBulkApproveNls}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer flex items-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  Phê duyệt chính thức
                </button>
                <button
                  type="button"
                  onClick={() => setNlsSelectedIds([])}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Bỏ chọn
                </button>
              </div>
            </div>
          )}

          {/* Main NLS Data Table View */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-700" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  {nlsActiveGradeTab === 'quarantined'
                    ? 'DANH SÁCH MẪU CŨ – KHÔNG SỬ DỤNG (ĐÃ CÁCH LY)'
                    : `DANH SÁCH BÀI DẠY NĂNG LỰC SỐ LỚP ${nlsActiveGradeTab}`}
                </h3>
              </div>
              <span className="text-xs text-slate-500 font-semibold">
                Hiển thị{' '}
                {(nlsActiveGradeTab === 'quarantined' ? nlsQuarantinedRecords : nlsRecords).filter((r) => {
                  if (nlsActiveGradeTab !== 'quarantined' && Number(r.grade) !== Number(nlsActiveGradeTab)) return false;
                  if (nlsSubjectFilter !== 'all' && r.subject !== nlsSubjectFilter && r.subject !== 'Tất cả') return false;
                  if (nlsStatusFilter !== 'all' && r.status !== nlsStatusFilter) return false;
                  if (nlsSearchQuery.trim()) {
                    const q = nlsSearchQuery.toLowerCase();
                    return (
                      r.lessonTitle.toLowerCase().includes(q) ||
                      r.nlsCode.toLowerCase().includes(q) ||
                      r.verbatimIntegrationContent.toLowerCase().includes(q)
                    );
                  }
                  return true;
                }).length}{' '}
                bản ghi
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-100 text-slate-700 font-bold uppercase border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-3 w-8 text-center">
                      <input
                        type="checkbox"
                        className="rounded cursor-pointer"
                        onChange={(e) => {
                          const currentList = (nlsActiveGradeTab === 'quarantined' ? nlsQuarantinedRecords : nlsRecords).filter((r) => {
                            if (nlsActiveGradeTab !== 'quarantined' && Number(r.grade) !== Number(nlsActiveGradeTab)) return false;
                            return true;
                          });
                          if (e.target.checked) {
                            setNlsSelectedIds(currentList.map((r) => r.id));
                          } else {
                            setNlsSelectedIds([]);
                          }
                        }}
                      />
                    </th>
                    <th className="py-3 px-3 min-w-[150px]">Tệp gốc & Mã SHA-256</th>
                    <th className="py-3 px-3">Khối / Môn / Tuần</th>
                    <th className="py-3 px-3 min-w-[180px]">Tên bài học & Tiết</th>
                    <th className="py-3 px-3 min-w-[180px]">Mã NLS & Kiểm tra TT 02</th>
                    <th className="py-3 px-3 min-w-[240px]">Nội dung tích hợp nguyên văn</th>
                    <th className="py-3 px-3 min-w-[200px]">Hoạt động gợi ý</th>
                    <th className="py-3 px-3">Trạng thái</th>
                    <th className="py-3 px-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {(nlsActiveGradeTab === 'quarantined' ? nlsQuarantinedRecords : nlsRecords)
                    .filter((r) => {
                      if (nlsActiveGradeTab !== 'quarantined' && Number(r.grade) !== Number(nlsActiveGradeTab)) return false;
                      if (nlsSubjectFilter !== 'all' && r.subject !== nlsSubjectFilter && r.subject !== 'Tất cả') return false;
                      if (nlsStatusFilter !== 'all' && r.status !== nlsStatusFilter) return false;
                      if (nlsSearchQuery.trim()) {
                        const q = nlsSearchQuery.toLowerCase();
                        return (
                          r.lessonTitle.toLowerCase().includes(q) ||
                          r.nlsCode.toLowerCase().includes(q) ||
                          r.verbatimIntegrationContent.toLowerCase().includes(q) ||
                          r.fileName.toLowerCase().includes(q)
                        );
                      }
                      return true;
                    })
                    .map((rec) => {
                      const isSelected = nlsSelectedIds.includes(rec.id);
                      const hasErr = (rec.validationErrors || []).length > 0;

                      return (
                        <tr
                          key={rec.id}
                          className={`hover:bg-cyan-50/30 transition-colors ${
                            isSelected ? 'bg-cyan-50/60' : hasErr ? 'bg-rose-50/30' : ''
                          }`}
                        >
                          <td className="py-3 px-3 text-center align-top">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setNlsSelectedIds((prev) => [...prev, rec.id]);
                                } else {
                                  setNlsSelectedIds((prev) => prev.filter((id) => id !== rec.id));
                                }
                              }}
                              className="rounded cursor-pointer"
                            />
                          </td>

                          {/* File & SHA-256 */}
                          <td className="py-3 px-3 align-top">
                            <div className="font-bold text-slate-800 text-[11px] truncate max-w-[140px]" title={rec.fileName}>
                              {rec.fileName}
                            </div>
                            {rec.fileHash && (
                              <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-[140px]" title={`SHA-256: ${rec.fileHash}`}>
                                SHA: {rec.fileHash.slice(0, 10)}...
                              </div>
                            )}
                            <div className="text-[10px] text-slate-500 mt-0.5 truncate max-w-[140px]">
                              {rec.documentSource}
                            </div>
                          </td>

                          {/* Grade / Subject / Week */}
                          <td className="py-3 px-3 align-top font-bold">
                            <div className="text-cyan-900">Khối {rec.grade}</div>
                            <div className="text-slate-700 text-[11px]">{rec.subject}</div>
                            <div className="text-[11px] text-slate-500">
                              {rec.week ? `Tuần ${rec.week}` : <span className="italic text-slate-400">Không có tuần</span>}
                            </div>
                          </td>

                          {/* Lesson Title & Period */}
                          <td className="py-3 px-3 align-top">
                            <div className="font-extrabold text-slate-900 leading-snug">{rec.lessonTitle}</div>
                            {rec.periodNumber && (
                              <div className="text-[11px] text-indigo-700 font-semibold mt-0.5">Tiết {rec.periodNumber}</div>
                            )}
                            {rec.theme && <div className="text-[10px] text-slate-500 mt-0.5 italic">{rec.theme}</div>}
                          </td>

                          {/* NLS Code & Verification Badge */}
                          <td className="py-3 px-3 align-top">
                            <span className="px-2 py-0.5 rounded text-[11px] font-black bg-cyan-100 text-cyan-900 border border-cyan-300">
                              {rec.nlsCode}
                            </span>
                            <div className="text-[11px] text-slate-700 mt-1 font-medium">{rec.nlsDescription}</div>
                            {rec.verificationStatus === 'verified' && (
                              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded mt-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                Chuẩn TT 02/2025
                              </div>
                            )}
                            {rec.verificationStatus === 'unverified' && (
                              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded mt-1">
                                <Info className="w-3 h-3 text-amber-600" />
                                Chưa xác minh mã
                              </div>
                            )}
                            {rec.verificationStatus === 'quarantined' && (
                              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded mt-1">
                                <ShieldAlert className="w-3 h-3 text-rose-600" />
                                Mẫu cũ cách ly
                              </div>
                            )}
                          </td>

                          {/* Verbatim Content */}
                          <td className="py-3 px-3 align-top leading-relaxed text-[11px] font-serif bg-slate-50/50 p-2 rounded">
                            {rec.verbatimIntegrationContent}
                          </td>

                          {/* Suggested Activities */}
                          <td className="py-3 px-3 align-top leading-relaxed text-[11px] text-slate-600">
                            {rec.suggestedActivities || <span className="italic text-slate-400">Chưa có gợi ý</span>}
                          </td>

                          {/* Status */}
                          <td className="py-3 px-3 align-top">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                rec.status === 'approved'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : rec.status === 'quarantined'
                                  ? 'bg-rose-100 text-rose-900 border border-rose-300'
                                  : rec.status === 'has_error'
                                  ? 'bg-rose-100 text-rose-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {rec.status === 'approved'
                                ? 'Đã phê duyệt'
                                : rec.status === 'quarantined'
                                ? 'Đã cách ly'
                                : rec.status === 'has_error'
                                ? 'Có cảnh báo'
                                : 'Chờ duyệt'}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-3 align-top text-right">
                            <div className="flex items-center justify-end gap-1">
                              {rec.status !== 'approved' && rec.status !== 'quarantined' && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    if (userRole !== 'admin') {
                                      setIsAdminAuthModalOpen(true);
                                      return;
                                    }
                                    const res = await fetch('/api/nls/edit', {
                                      method: 'POST',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({
                                        id: rec.id,
                                        updates: { status: 'approved', isApprovedForPlanning: true },
                                        userRole,
                                        userName,
                                      }),
                                    });
                                    if (res.ok) {
                                      showFeedback('success', `Đã phê duyệt NLS: ${rec.lessonTitle}`);
                                      loadData();
                                    }
                                  }}
                                  className="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] cursor-pointer"
                                  title="Phê duyệt bài này"
                                >
                                  Duyệt
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => setViewingNlsRecord(rec)}
                                className="p-1 rounded text-slate-500 hover:text-blue-600 hover:bg-slate-100 cursor-pointer"
                                title="Xem chi tiết"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>

                              <button
                                type="button"
                                onClick={() => setEditingNlsRecord(rec)}
                                className="p-1 rounded text-slate-500 hover:text-indigo-600 hover:bg-slate-100 cursor-pointer"
                                title="Chỉnh sửa phân loại/nội dung"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {userRole === 'admin' && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteNlsRecord(rec.id, rec.lessonTitle)}
                                  className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                  title="Xóa vĩnh viễn"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Edit NLS Record Modal */}
          {editingNlsRecord && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-indigo-600" />
                    Chỉnh sửa Thông tin Bản ghi Năng lực số
                  </h3>
                  <button onClick={() => setEditingNlsRecord(null)} className="text-slate-400 hover:text-slate-700">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Khối lớp (1-5)</label>
                    <select
                      value={editingNlsRecord.grade}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, grade: Number(e.target.value) as any })}
                      className="w-full p-2 border border-slate-300 rounded bg-white font-bold"
                    >
                      <option value={1}>Khối 1</option>
                      <option value={2}>Khối 2</option>
                      <option value={3}>Khối 3</option>
                      <option value={4}>Khối 4</option>
                      <option value={5}>Khối 5</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Môn học</label>
                    <select
                      value={editingNlsRecord.subject}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, subject: e.target.value as any })}
                      className="w-full p-2 border border-slate-300 rounded bg-white font-bold"
                    >
                      {subjects.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">Tên bài học</label>
                    <input
                      type="text"
                      value={editingNlsRecord.lessonTitle}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, lessonTitle: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded font-bold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Mã NLS (VD: NLS 1.1)</label>
                    <input
                      type="text"
                      value={editingNlsRecord.nlsCode}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, nlsCode: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded font-mono font-bold text-cyan-800"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Tuần học (Để trống nếu không có)</label>
                    <input
                      type="number"
                      value={editingNlsRecord.week || ''}
                      onChange={(e) =>
                        setEditingNlsRecord({ ...editingNlsRecord, week: e.target.value ? Number(e.target.value) : null })
                      }
                      className="w-full p-2 border border-slate-300 rounded font-bold"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">Mô tả Năng lực số</label>
                    <input
                      type="text"
                      value={editingNlsRecord.nlsDescription}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, nlsDescription: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">Nội dung tích hợp nguyên văn</label>
                    <textarea
                      rows={3}
                      value={editingNlsRecord.verbatimIntegrationContent}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, verbatimIntegrationContent: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded font-serif"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">Hoạt động gợi ý</label>
                    <textarea
                      rows={2}
                      value={editingNlsRecord.suggestedActivities || ''}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, suggestedActivities: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Trạng thái phê duyệt</label>
                    <select
                      value={editingNlsRecord.status}
                      onChange={(e) => setEditingNlsRecord({ ...editingNlsRecord, status: e.target.value as any })}
                      className="w-full p-2 border border-slate-300 rounded font-bold"
                    >
                      <option value="pending_review">Chờ duyệt</option>
                      <option value="approved">Đã phê duyệt chính thức</option>
                      <option value="has_error">Có cảnh báo</option>
                      <option value="quarantined">Cách ly (Mẫu cũ)</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => setEditingNlsRecord(null)}
                    className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={handleSaveNlsEdit}
                    className="px-5 py-2 rounded-lg text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer shadow-md"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* View NLS Record Detail Modal */}
          {viewingNlsRecord && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-cyan-600" />
                    Chi tiết Bản ghi Tích hợp Năng lực số
                  </h3>
                  <button onClick={() => setViewingNlsRecord(null)} className="text-slate-400 hover:text-slate-700">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs text-slate-800">
                  <div className="bg-cyan-50 p-3 rounded-xl border border-cyan-200 flex items-center justify-between">
                    <div>
                      <span className="font-extrabold text-cyan-900 text-sm">{viewingNlsRecord.nlsCode}</span>
                      <p className="text-cyan-800 mt-0.5">{viewingNlsRecord.nlsDescription}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-700 text-white">
                      Khối {viewingNlsRecord.grade} - {viewingNlsRecord.subject}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <span className="font-bold text-slate-500 block">Tên bài học:</span>
                      <span className="font-extrabold text-slate-900">{viewingNlsRecord.lessonTitle}</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <span className="font-bold text-slate-500 block">Tuần & Tiết:</span>
                      <span>{viewingNlsRecord.week ? `Tuần ${viewingNlsRecord.week}` : 'Không có tuần'} - {viewingNlsRecord.periodNumber ? `Tiết ${viewingNlsRecord.periodNumber}` : 'Không rõ tiết'}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="font-bold text-slate-600 block mb-1">Nội dung tích hợp nguyên văn:</span>
                    <p className="font-serif leading-relaxed text-slate-900 bg-white p-2.5 rounded border border-slate-200">
                      {viewingNlsRecord.verbatimIntegrationContent}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="font-bold text-slate-600 block mb-1">Hoạt động gợi ý:</span>
                    <p className="leading-relaxed text-slate-800">{viewingNlsRecord.suggestedActivities || 'Chưa có'}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="font-bold text-slate-600 block mb-1">Đối chiếu Thông tư 02/2025:</span>
                    <p className="text-slate-700 font-medium">{viewingNlsRecord.codeVerificationNotes || 'Đã kiểm tra'}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                    <div>Nguồn: <strong>{viewingNlsRecord.documentSource}</strong></div>
                    <div>Tệp gốc: <strong>{viewingNlsRecord.fileName}</strong></div>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-slate-100">
                  <button
                    onClick={() => setViewingNlsRecord(null)}
                    className="px-4 py-2 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: KHO KẾ HOẠCH BÀI DẠY MẪU CHUẨN (PHÂN CHIA KHỐI 1 - 5) */}
      {/* ========================================================================= */}
      {activeSubTab === 'sample_templates' && (
        <div className="space-y-6">
          {/* Header Banner & Pedagogical Constitution Callout */}
          <div className="bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl border border-purple-800 shadow-xl space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-400 text-slate-950 uppercase tracking-wider">
                    Quy tắc Sư phạm Cốt lõi
                  </span>
                  <span className="text-xs text-purple-200">
                    • Khung sườn 14 điểm • Phân biệt Cấu trúc tái sử dụng (A) & Nội dung riêng cấm sao chép (B)
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                  <Sparkles className="w-6 h-6 text-amber-400" />
                  KHO KẾ HOẠCH DẠY HỌC MẪU CHUẨN – LỚP 1–5
                </h2>
                <p className="text-xs sm:text-sm text-purple-200 mt-1 max-w-4xl leading-relaxed">
                  Kho bài mẫu chuẩn mực được phân loại theo Khối lớp (1–5), Môn học và Dạng bài sư phạm. Bài mẫu cung cấp <strong>Khung sườn sư phạm và Mẫu trình bày</strong> cho AI huấn luyện prompt.
                </p>
              </div>

              {/* Header CTA Button */}
              <div className="shrink-0 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsUploadSampleModalOpen(true)}
                  className="px-5 py-3 rounded-xl font-extrabold text-xs sm:text-sm bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 shadow-lg flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
                >
                  <Upload className="w-4 h-4" />
                  + TẢI BÀI MẪU MỚI
                </button>
              </div>
            </div>

            {/* Strict Constitution Warning Box */}
            <div className="bg-amber-400/15 border border-amber-400/40 p-3.5 rounded-xl text-xs text-amber-200 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong className="text-amber-300 uppercase font-black">QUY TẮC QUAN TRỌNG:</strong> Bài mẫu chỉ là <strong>KHUNG SƯỜN SƯ PHẠM và MẪU TRÌNH BÀY</strong>. Không được xem bài mẫu là nguồn nội dung kiến thức để sao chép tranh ảnh, câu chữ, nhân vật hay phép tính sang các bài học khác.
              </div>
            </div>
          </div>

          {/* 5 Folder Tabs for Grade Levels (Khối 1 - 5) + Trash Bin */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-black text-slate-700 uppercase tracking-wider mr-2 flex items-center gap-1">
                  <BookOpen className="w-4 h-4 text-purple-700" />
                  Thư mục Khối Lớp:
                </span>

                <button
                  type="button"
                  onClick={() => setSampleGradeTab('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    sampleGradeTab === 'all'
                      ? 'bg-purple-700 text-white shadow-md ring-2 ring-purple-300'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  TẤT CẢ KHỐI ({sampleTemplates.filter((t) => !t.inTrash).length})
                </button>

                {([1, 2, 3, 4, 5] as GradeLevel[]).map((g) => {
                  const count = sampleTemplates.filter((t) => !t.inTrash && (t.grade === 'all' || Number(t.grade) === g)).length;
                  const stdCount = sampleTemplates.filter((t) => !t.inTrash && (t.grade === 'all' || Number(t.grade) === g) && t.isStandardTemplate).length;

                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setSampleGradeTab(g)}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                        sampleGradeTab === g
                          ? 'bg-purple-700 text-white shadow-md ring-2 ring-purple-300'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <span>KHỐI {g}</span>
                      <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                        sampleGradeTab === g ? 'bg-purple-900 text-purple-200' : 'bg-slate-200 text-slate-800 font-bold'
                      }`}>
                        {count}
                      </span>
                      {stdCount > 0 && (
                        <span className="text-amber-400 font-bold text-[11px]" title={`${stdCount} mẫu chuẩn`}>★</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Trash Bin Folder Tab */}
              <button
                type="button"
                onClick={() => setSampleGradeTab('trash')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  sampleGradeTab === 'trash'
                    ? 'bg-rose-700 text-white shadow-md ring-2 ring-rose-300'
                    : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Thùng rác ({sampleTemplates.filter((t) => t.inTrash).length})
              </button>
            </div>

            {/* Filters Bar: Subject & Lesson Type & Search */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Tìm bài mẫu, tệp gốc, đặc trưng..."
                  value={sampleSearchQuery}
                  onChange={(e) => setSampleSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                />
              </div>

              <select
                value={sampleSubjectFilter}
                onChange={(e) => setSampleSubjectFilter(e.target.value)}
                className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
              >
                <option value="all">Tất cả môn học</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              <select
                value={sampleLessonTypeFilter}
                onChange={(e) => setSampleLessonTypeFilter(e.target.value)}
                className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
              >
                <option value="all">Tất cả dạng bài</option>
                <optgroup label="Tiếng Việt">
                  <option value="âm vần">Mẫu bài học âm vần</option>
                  <option value="tập đọc">Mẫu bài tập đọc / đọc</option>
                  <option value="luyện viết">Mẫu luyện viết</option>
                  <option value="nói và nghe">Mẫu nói và nghe</option>
                  <option value="ôn tập">Mẫu ôn tập Tiếng Việt</option>
                  <option value="nhiều tiết">Mẫu bài nhiều tiết</option>
                </optgroup>
                <optgroup label="Toán">
                  <option value="hình thành kiến thức">Mẫu hình thành kiến thức</option>
                  <option value="luyện tập">Mẫu luyện tập, thực hành</option>
                  <option value="đồ dùng trực quan">Mẫu bài học đồ dùng trực quan</option>
                </optgroup>
              </select>

              <select
                value={sampleStatusFilter}
                onChange={(e) => setSampleStatusFilter(e.target.value)}
                className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="standard">Chỉ MẪU CHUẨN ưu tiên</option>
                <option value="approved">Đã phê duyệt AI</option>
                <option value="uploaded">Đã phân tích tệp</option>
                <option value="duplicate_blocked">Bị chặn trùng lặp SHA-256</option>
              </select>
            </div>
          </div>

          {/* TRASH BIN VIEW */}
          {sampleGradeTab === 'trash' ? (
            <div className="space-y-4">
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl text-xs text-rose-900 flex items-start gap-2.5">
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-rose-950 text-sm">THÙNG RÁC BÀI MẪU LƯU TRỮ VẦN BỀN VỮNG</h4>
                  <p className="mt-1 leading-relaxed">
                    Các bài mẫu trong Thùng rác được tạm ẩn khỏi quy trình chọn bài dạy của AI. Bạn có thể nhấn <strong>"KHÔI PHỤC"</strong> để đưa lại về kho chính thức bất kỳ lúc nào.
                  </p>
                  <p className="mt-1 font-bold text-rose-900">
                    Lưu ý: Việc xóa bài mẫu KHÔNG XÓA SGK, SGV, Phụ lục 2 hoặc các kế hoạch dạy học đã lưu trước đó của giáo viên.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sampleTemplates
                  .filter((t) => t.inTrash)
                  .map((tmpl) => (
                    <div key={tmpl.id} className="bg-white rounded-xl border border-rose-200 p-4 shadow-xs space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-900">
                            Khối {tmpl.grade} • Môn {tmpl.subject}
                          </span>
                          <h4 className="font-bold text-slate-900 text-sm mt-1">{tmpl.catalogName}</h4>
                          <div className="text-xs text-slate-500 font-mono mt-0.5">Tệp gốc: {tmpl.fileName}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-100 text-rose-800">
                          Đã xóa tạm
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                        <span className="text-[11px] text-slate-400">
                          Xóa ngày: {tmpl.deletedAt ? new Date(tmpl.deletedAt).toLocaleDateString('vi-VN') : '...' }
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleRestoreSampleTemplate(tmpl.id, tmpl.catalogName)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs cursor-pointer flex items-center gap-1"
                          >
                            <Undo2 className="w-3.5 h-3.5" />
                            KHÔI PHỤC
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePermanentDeleteSampleTemplate(tmpl.id, tmpl.catalogName)}
                            className="px-3 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 font-bold text-xs cursor-pointer flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Xóa vĩnh viễn
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                {sampleTemplates.filter((t) => t.inTrash).length === 0 && (
                  <div className="col-span-2 text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500 text-xs">
                    Thùng rác trống. Không có bài mẫu nào bị tạm xóa.
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* MAIN SAMPLE TEMPLATES GRID DISPLAY */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-700" />
                  DANH SÁCH BÀI MẪU CHUẨN MỰC
                  {sampleGradeTab !== 'all' && <span className="text-purple-700 font-black">(KHỐI {sampleGradeTab})</span>}
                </h3>
                <span className="text-xs text-slate-500 font-medium">
                  Hiển thị{' '}
                  {sampleTemplates.filter((t) => {
                    if (t.inTrash) return false;
                    if (sampleGradeTab !== 'all' && t.grade !== 'all' && Number(t.grade) !== Number(sampleGradeTab)) return false;
                    if (sampleSubjectFilter !== 'all' && t.subject !== 'Tất cả' && t.subject !== 'Tổng hợp' && t.subject !== sampleSubjectFilter) return false;
                    if (sampleLessonTypeFilter !== 'all') {
                      const lt = (t.lessonType || t.pedagogicalType || '').toLowerCase();
                      if (!lt.includes(sampleLessonTypeFilter.toLowerCase())) return false;
                    }
                    if (sampleStatusFilter === 'standard' && !t.isStandardTemplate) return false;
                    if (sampleStatusFilter === 'approved' && t.status !== 'approved') return false;
                    if (sampleStatusFilter === 'uploaded' && t.status !== 'uploaded') return false;
                    if (sampleStatusFilter === 'duplicate_blocked' && t.status !== 'duplicate_blocked') return false;
                    if (sampleSearchQuery.trim()) {
                      const q = sampleSearchQuery.toLowerCase();
                      return (
                        t.catalogName.toLowerCase().includes(q) ||
                        t.fileName.toLowerCase().includes(q) ||
                        (t.pedagogicalType || '').toLowerCase().includes(q)
                      );
                    }
                    return true;
                  }).length}{' '}
                  bài mẫu
                </span>
              </div>

              {/* Sample Template Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sampleTemplates
                  .filter((t) => {
                    if (t.inTrash) return false;
                    if (sampleGradeTab !== 'all' && t.grade !== 'all' && Number(t.grade) !== Number(sampleGradeTab)) return false;
                    if (sampleSubjectFilter !== 'all' && t.subject !== 'Tất cả' && t.subject !== 'Tổng hợp' && t.subject !== sampleSubjectFilter) return false;
                    if (sampleLessonTypeFilter !== 'all') {
                      const lt = (t.lessonType || t.pedagogicalType || '').toLowerCase();
                      if (!lt.includes(sampleLessonTypeFilter.toLowerCase())) return false;
                    }
                    if (sampleStatusFilter === 'standard' && !t.isStandardTemplate) return false;
                    if (sampleStatusFilter === 'approved' && t.status !== 'approved') return false;
                    if (sampleStatusFilter === 'uploaded' && t.status !== 'uploaded') return false;
                    if (sampleStatusFilter === 'duplicate_blocked' && t.status !== 'duplicate_blocked') return false;
                    if (sampleSearchQuery.trim()) {
                      const q = sampleSearchQuery.toLowerCase();
                      return (
                        t.catalogName.toLowerCase().includes(q) ||
                        t.fileName.toLowerCase().includes(q) ||
                        (t.pedagogicalType || '').toLowerCase().includes(q)
                      );
                    }
                    return true;
                  })
                  .map((tmpl) => {
                    const isStandard = tmpl.isStandardTemplate || tmpl.isStandardTiengVietTemplate || tmpl.catalogKey === 'tieng_viet_tuan_4';
                    const isApproved = tmpl.status === 'approved';
                    const isUploaded = tmpl.status === 'uploaded';
                    const isDupBlocked = tmpl.status === 'duplicate_blocked';
                    const isUploadingThis = uploadingCatalogKey === tmpl.catalogKey;

                    return (
                      <div
                        key={tmpl.id}
                        className={`bg-white rounded-xl border p-5 transition-all shadow-xs space-y-3 relative ${
                          isStandard
                            ? 'border-amber-400 bg-amber-50/20 ring-2 ring-amber-300'
                            : isApproved
                            ? 'border-emerald-300 bg-emerald-50/10'
                            : isDupBlocked
                            ? 'border-amber-300 bg-amber-50/30'
                            : 'border-slate-200'
                        }`}
                      >
                        {/* Top Header Card */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {isStandard && (
                                <span className="px-2.5 py-0.5 rounded text-[10px] font-black bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-xs flex items-center gap-1">
                                  ★ MẪU CHUẨN ƯU TIÊN
                                </span>
                              )}
                              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-purple-100 text-purple-900 border border-purple-200">
                                Khối {tmpl.grade}
                              </span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-900 border border-indigo-200">
                                Môn {tmpl.subject}
                              </span>
                              {(tmpl.lessonType || tmpl.pedagogicalType) && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-900 border border-sky-200">
                                  {tmpl.lessonType || tmpl.pedagogicalType}
                                </span>
                              )}
                              {tmpl.totalPeriods > 1 && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-100 text-blue-900">
                                  {tmpl.totalPeriods} tiết
                                </span>
                              )}
                            </div>

                            <h4 className="font-extrabold text-slate-900 text-base leading-snug">{tmpl.catalogName}</h4>
                            <div className="text-xs text-slate-500 font-mono flex items-center gap-1">
                              <FileText className="w-3.5 h-3.5 text-slate-400" />
                              <span>File gốc: {tmpl.fileName}</span>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div className="shrink-0 text-right">
                            {isApproved && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Đã duyệt
                              </span>
                            )}
                            {isUploaded && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-blue-100 text-blue-800 border border-blue-300">
                                <Clock className="w-3.5 h-3.5" /> Đã trích xuất AI
                              </span>
                            )}
                            {isDupBlocked && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-800 border border-amber-300">
                                <AlertTriangle className="w-3.5 h-3.5" /> Trùng băm SHA-256
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Pedagogical Highlights */}
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs space-y-1 text-slate-700">
                          <div className="font-bold text-purple-900 flex items-center gap-1 text-[11px]">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            Đặc trưng cấu trúc: {tmpl.pedagogicalType}
                          </div>
                          <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-600">
                            {tmpl.pedagogicalHighlights?.slice(0, 3).map((hl, i) => (
                              <li key={i}>{hl}</li>
                            ))}
                          </ul>
                        </div>

                        {/* 5 REQUIRED ACTION BUTTONS */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap text-xs">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {/* NÚT 1: XEM (Modal Preview 14 Điểm AI) */}
                            <button
                              type="button"
                              onClick={() => setViewingSampleTemplate(tmpl)}
                              className="px-2.5 py-1.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900 font-extrabold flex items-center gap-1 cursor-pointer"
                              title="Xem toàn bộ nội dung & khung sườn 14 điểm AI"
                            >
                              <Eye className="w-3.5 h-3.5 text-blue-700" /> Xem
                            </button>

                            {/* NÚT 2: SỬA */}
                            <button
                              type="button"
                              onClick={() => setEditingSampleTemplate(tmpl)}
                              className="px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-extrabold flex items-center gap-1 cursor-pointer"
                              title="Chỉnh sửa cấu trúc mẫu"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-indigo-700" /> Sửa
                            </button>

                            {/* NÚT 3: ĐẶT LÀM MẪU CHUẨN */}
                            <button
                              type="button"
                              onClick={() => handleSetStandardSampleTemplate(tmpl.id, tmpl.catalogName, !isStandard)}
                              className={`px-2.5 py-1.5 rounded-lg font-extrabold flex items-center gap-1 cursor-pointer transition-all ${
                                isStandard
                                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-xs'
                                  : 'bg-slate-100 hover:bg-amber-100 text-slate-700 border border-slate-200'
                              }`}
                              title={isStandard ? 'Đã là mẫu chuẩn ưu tiên' : 'Chọn làm mẫu chuẩn cho môn/dạng bài này'}
                            >
                              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                              {isStandard ? 'MẪU CHUẨN' : 'Đặt mẫu chuẩn'}
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {/* NÚT 4: THAY THẾ TỆP */}
                            <label className="cursor-pointer">
                              <input
                                type="file"
                                accept=".docx,.pdf"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleUploadSampleTemplateFile(tmpl.catalogKey, file);
                                }}
                              />
                              <span className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold flex items-center gap-1 cursor-pointer" title="Tải tệp mới đè lên tệp cũ">
                                <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                                Thay tệp
                              </span>
                            </label>

                            {/* NÚT 5: XÓA (Soft delete to Trash) */}
                            <button
                              type="button"
                              onClick={() => handleSoftDeleteSampleTemplate(tmpl.id, tmpl.catalogName)}
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer border border-rose-100"
                              title="Chuyển bài mẫu vào Thùng rác"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                {sampleTemplates.filter((t) => !t.inTrash).length === 0 && (
                  <div className="col-span-2 text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500 text-xs">
                    Chưa có bài mẫu nào trong thư mục này. Hãy nhấn nút <strong>"+ TẢI BÀI MẪU MỚI"</strong> để tải tệp Word/PDF từ máy tính.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODAL 1: "+ TẢI BÀI MẪU MỚI" */}
          {/* ========================================================================= */}
          {isUploadSampleModalOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <form onSubmit={handleSubmitNewSamplePlan} className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Upload className="w-5 h-5 text-purple-700" />
                    <h3 className="font-extrabold text-slate-900 text-base">Tải Bài Mẫu Mới Vào Kho Lưu Trữ Máy Chủ</h3>
                  </div>
                  <button type="button" onClick={() => setIsUploadSampleModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">1. Tên bài mẫu (*)</label>
                    <input
                      type="text"
                      required
                      placeholder="VD: Mẫu Bài Dạy Âm Vần Tiếng Việt Lớp 1"
                      value={uploadSampleForm.catalogName}
                      onChange={(e) => setUploadSampleForm({ ...uploadSampleForm, catalogName: e.target.value })}
                      className="w-full p-2.5 border border-slate-300 rounded-lg font-bold text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">2. Khối lớp (*)</label>
                      <select
                        value={uploadSampleForm.grade}
                        onChange={(e) => setUploadSampleForm({ ...uploadSampleForm, grade: Number(e.target.value) as any })}
                        className="w-full p-2 border border-slate-300 rounded-lg font-bold"
                      >
                        <option value={1}>Khối 1</option>
                        <option value={2}>Khối 2</option>
                        <option value={3}>Khối 3</option>
                        <option value={4}>Khối 4</option>
                        <option value={5}>Khối 5</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">3. Môn học (*)</label>
                      <select
                        value={uploadSampleForm.subject}
                        onChange={(e) => setUploadSampleForm({ ...uploadSampleForm, subject: e.target.value as any })}
                        className="w-full p-2 border border-slate-300 rounded-lg font-bold"
                      >
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">4. Dạng bài sư phạm</label>
                      <input
                        type="text"
                        placeholder="VD: Mẫu bài học âm vần / Mẫu hình thành kiến thức"
                        value={uploadSampleForm.lessonType}
                        onChange={(e) => setUploadSampleForm({ ...uploadSampleForm, lessonType: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">5. Số tiết của bài</label>
                      <input
                        type="number"
                        min={1}
                        max={6}
                        value={uploadSampleForm.totalPeriods}
                        onChange={(e) => setUploadSampleForm({ ...uploadSampleForm, totalPeriods: Number(e.target.value) })}
                        className="w-full p-2 border border-slate-300 rounded-lg font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">6. Chọn tệp từ máy tính (.docx, .pdf) (*)</label>
                    <input
                      type="file"
                      required
                      accept=".docx,.pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = () => {
                            setUploadSampleForm({
                              ...uploadSampleForm,
                              file,
                              fileBase64: reader.result as string,
                              catalogName: uploadSampleForm.catalogName || file.name.replace(/\.[^/.]+$/, ''),
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 text-xs cursor-pointer"
                    />
                  </div>

                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="chk-std"
                      checked={uploadSampleForm.isStandardTemplate}
                      onChange={(e) => setUploadSampleForm({ ...uploadSampleForm, isStandardTemplate: e.target.checked })}
                      className="rounded text-amber-600 cursor-pointer"
                    />
                    <label htmlFor="chk-std" className="font-extrabold text-amber-950 cursor-pointer">
                      Sử dụng làm Mẫu chuẩn ưu tiên (MẪU CHUẨN) cho Môn & Dạng bài này
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsUploadSampleModalOpen(false)}
                    className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingSample}
                    className="px-5 py-2 rounded-lg text-xs font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 cursor-pointer shadow-md flex items-center gap-1.5"
                  >
                    {isSavingSample ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    LƯU BÀI MẪU & PHÂN TÍCH AI
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODAL 2: "XEM BÀI MẪU & KHUNG SƯỜN AI (14 ĐIỂM)" */}
          {/* ========================================================================= */}
          {viewingSampleTemplate && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
                <div className="bg-purple-950 text-white p-4 flex items-center justify-between border-b border-purple-800">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <div>
                      <h3 className="font-extrabold text-base text-white">{viewingSampleTemplate.catalogName}</h3>
                      <div className="text-xs text-purple-200">
                        Khối {viewingSampleTemplate.grade} • Môn {viewingSampleTemplate.subject} • Tệp: {viewingSampleTemplate.fileName}
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setViewingSampleTemplate(null)} className="p-1 rounded text-purple-200 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-5 text-xs">
                  {/* BOX A & B CLASSIFICATION SUMMARY */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-xl space-y-1.5">
                      <div className="font-black text-emerald-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        A. CẤU TRÚC CÓ THỂ TÁI SỬ DỤNG
                      </div>
                      <p className="text-emerald-900 text-[11px] leading-relaxed">
                        {viewingSampleTemplate.extractedStructure?.reusablePedagogicalFrame ||
                          'Bố cục 4 hoạt động Công văn 2345 không chia cột. Lời thoại GV (-), đối đáp HS (+), câu hỏi gợi mở kèm câu trả lời dự kiến và lời chốt kiến thức.'}
                      </p>
                    </div>

                    <div className="bg-rose-50 border border-rose-300 p-4 rounded-xl space-y-1.5">
                      <div className="font-black text-rose-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-rose-600" />
                        B. NỘI DUNG RIÊNG CẤM SAO CHÉP
                      </div>
                      <p className="text-rose-900 text-[11px] leading-relaxed">
                        {viewingSampleTemplate.extractedStructure?.nonCopyableSpecificContentNotice ||
                          'Tuyệt đối CẤM sao chép tranh ảnh, nhân vật, âm vần, câu nhận biết, từ ngữ hoặc con số cụ thể của bài mẫu này sang bài học khác!'}
                      </p>
                    </div>
                  </div>

                  {/* 14 POINTS EXTRACTED PEDAGOGICAL FRAME */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider text-purple-900 flex items-center gap-2">
                      <ListChecks className="w-4 h-4 text-purple-700" />
                      14 ĐIỂM CẤU TRÚC PHÂN TÍCH TỰ ĐỘNG BỞI AI:
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">1. Cấu trúc các phần:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cautruc_cacphan?.join(' -> ') || 'Đủ 4 phần Công văn 2345'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">2. Cách đặt tiêu đề:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_dattieude || 'Ghi rõ Tên bài, Tiết PPCT, Khối lớp'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">3. Trình bày mục tiêu (YCCĐ):</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_trinhbay_muctieu || 'Đo lường được bằng động từ cụ thể'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">4. Đồ dùng dạy học:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_trinhbay_dodungdayhoc || 'Phân biệt rõ đồ dùng của GV và HS'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">5. Tổ chức từng tiết:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_tochuc_tungtiet || 'Mỗi tiết 35 phút riêng biệt'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">6. Tên & Thứ tự các hoạt động:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.ten_thutu_hoatdong?.join(', ') || '1. Khởi động, 2. Khám phá, 3. Luyện tập, 4. Vận dụng'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">7. Cách giao nhiệm vụ:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_giaonhiemvu || 'Nêu rõ mục đích và phát học liệu'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">8. Hoạt động Giáo viên:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_tochuc_hoatdong_gv || 'Dùng gạch đầu dòng (- GV)'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">9. Hoạt động Học sinh:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_ghi_hoatdong_hs || 'Dùng dấu cộng (+ HS)'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">10. Câu hỏi & Trả lời dự kiến:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_xaydung_cauhoi_dutoan_traloi || 'Câu trả lời dự kiến đặt ngay sau câu hỏi'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">11. Nhận xét & Đánh giá:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_nhanxet_danhgia || 'Nhận xét cụ thể động viên HS'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">12. Giáo viên chốt kiến thức:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_gv_chot_kienthuc || 'Lời chốt sư phạm hoàn chỉnh'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">13. Tổ chức vận dụng:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_tochuc_vandung || 'Liên hệ thực tế tự nhiên'}</span>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">14. Điều chỉnh sau bài dạy:</strong>
                        <span className="text-slate-600">{viewingSampleTemplate.extractedStructure?.cach_trinhbay_dieuchinh_saubaiday || 'Dòng kẻ chấm trống cho GV'}</span>
                      </div>
                    </div>
                  </div>

                  {/* FULL TEXT CONTENT PREVIEW */}
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs mb-1">NỘI DUNG VĂN BẢN MẪU TRÍCH XUẤT:</h4>
                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-[11px] whitespace-pre-wrap max-h-80 overflow-y-auto leading-relaxed border border-slate-800">
                      {viewingSampleTemplate.extractedContent || viewingSampleTemplate.sampleActivitiesText || 'Chưa có văn bản trích xuất.'}
                    </pre>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
                  <button
                    onClick={() => setViewingSampleTemplate(null)}
                    className="px-5 py-2 bg-slate-800 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    Đóng cửa sổ
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODAL 3: "SỬA BÀI MẪU" */}
          {/* ========================================================================= */}
          {editingSampleTemplate && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-indigo-600" />
                    Chỉnh Sửa Thông Tin Bài Mẫu
                  </h3>
                  <button onClick={() => setEditingSampleTemplate(null)} className="text-slate-400 hover:text-slate-700">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Tên bài mẫu</label>
                    <input
                      type="text"
                      value={editingSampleTemplate.catalogName}
                      onChange={(e) => setEditingSampleTemplate({ ...editingSampleTemplate, catalogName: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Khối lớp</label>
                      <select
                        value={editingSampleTemplate.grade}
                        onChange={(e) => setEditingSampleTemplate({ ...editingSampleTemplate, grade: Number(e.target.value) as any })}
                        className="w-full p-2 border border-slate-300 rounded font-bold"
                      >
                        <option value={1}>Khối 1</option>
                        <option value={2}>Khối 2</option>
                        <option value={3}>Khối 3</option>
                        <option value={4}>Khối 4</option>
                        <option value={5}>Khối 5</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Môn học</label>
                      <select
                        value={editingSampleTemplate.subject}
                        onChange={(e) => setEditingSampleTemplate({ ...editingSampleTemplate, subject: e.target.value as any })}
                        className="w-full p-2 border border-slate-300 rounded font-bold"
                      >
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Dạng bài sư phạm</label>
                    <input
                      type="text"
                      value={editingSampleTemplate.lessonType || editingSampleTemplate.pedagogicalType || ''}
                      onChange={(e) => setEditingSampleTemplate({ ...editingSampleTemplate, lessonType: e.target.value, pedagogicalType: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded"
                    />
                  </div>

                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="chk-edit-std"
                      checked={Boolean(editingSampleTemplate.isStandardTemplate)}
                      onChange={(e) => setEditingSampleTemplate({ ...editingSampleTemplate, isStandardTemplate: e.target.checked })}
                      className="rounded text-amber-600 cursor-pointer"
                    />
                    <label htmlFor="chk-edit-std" className="font-extrabold text-amber-950 cursor-pointer">
                      Sử dụng làm Mẫu chuẩn ưu tiên (MẪU CHUẨN)
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => setEditingSampleTemplate(null)}
                    className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={async () => {
                      if (!editingSampleTemplate) return;
                      try {
                        const res = await fetch('/api/curriculum/sample-templates/set-standard', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            id: editingSampleTemplate.id,
                            isStandard: Boolean(editingSampleTemplate.isStandardTemplate),
                            userRole,
                            userName,
                          }),
                        });
                        if (res.ok) {
                          showFeedback('success', 'Đã lưu cập nhật bài mẫu.');
                          setEditingSampleTemplate(null);
                          await loadData();
                        }
                      } catch (err: any) {
                        showFeedback('error', err.message);
                      }
                    }}
                    className="px-5 py-2 rounded-lg text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer shadow-md"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

          {/* ========================================================================= */}
          {/* MODAL 1: TẢI FILE HOẠT ĐỘNG TRẢI NGHIỆM (PHƯƠNG THỨC A VÀ B) */}
          {/* ========================================================================= */}
          {hdtnUploadModalOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Upload className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-extrabold text-slate-900 text-base">
                      Tải File & Phân Loại Hoạt Động Trải Nghiệm
                    </h3>
                  </div>
                  <button
                    onClick={() => setHdtnUploadModalOpen(false)}
                    className="text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Select Mode */}
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Phương thức tải:</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHdtnUploadMode('combined')}
                        className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                          hdtnUploadMode === 'combined'
                            ? 'border-indigo-600 bg-indigo-50/80 font-bold text-indigo-950 ring-2 ring-indigo-200'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="text-[11px] font-black uppercase text-indigo-600">Phương thức B</div>
                        <div className="text-xs">Tải 1 file chứa cả 3 tiết (Tự tách 3 bản ghi)</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setHdtnUploadMode('single')}
                        className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                          hdtnUploadMode === 'single'
                            ? 'border-indigo-600 bg-indigo-50/80 font-bold text-indigo-950 ring-2 ring-indigo-200'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="text-[11px] font-black uppercase text-purple-600">Phương thức A</div>
                        <div className="text-xs">Tải riêng từng file cho 1 loại hình cụ thể</div>
                      </button>
                    </div>
                  </div>

                  {/* If single: choose activity type */}
                  {hdtnUploadMode === 'single' && (
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Loại hình tiết học:</label>
                      <select
                        value={hdtnUploadActivityType}
                        onChange={(e) => setHdtnUploadActivityType(e.target.value as HdtnActivityType)}
                        className="w-full p-2 border border-slate-300 rounded-lg bg-white font-bold text-slate-800"
                      >
                        <option value="shdc">Sinh hoạt dưới cờ (SHDC) - Tiết 1 PPCT</option>
                        <option value="hdgdtcd">Hoạt động giáo dục theo chủ đề (HĐGDTCĐ) - Tiết 2 PPCT</option>
                        <option value="shl">Sinh hoạt lớp (SHL) - Tiết 3 PPCT</option>
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Khối lớp (1 - 5):</label>
                      <select
                        value={hdtnUploadGrade}
                        onChange={(e) => setHdtnUploadGrade(Number(e.target.value))}
                        className="w-full p-2 border border-slate-300 rounded-lg bg-white font-bold text-slate-800"
                      >
                        {[1, 2, 3, 4, 5].map((g) => (
                          <option key={g} value={g}>
                            Khối {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Tuần học (1 - 35):</label>
                      <select
                        value={hdtnUploadWeek}
                        onChange={(e) => setHdtnUploadWeek(Number(e.target.value))}
                        className="w-full p-2 border border-slate-300 rounded-lg bg-white font-bold text-slate-800"
                      >
                        {Array.from({ length: 35 }, (_, i) => i + 1).map((w) => (
                          <option key={w} value={w}>
                            Tuần {w}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* File Upload Trigger */}
                  <div className="pt-2">
                    <label className="font-bold text-slate-700 block mb-1">Chọn tệp Word (.docx, .doc) hoặc PDF:</label>
                    <input
                      ref={hdtnFileInputRef}
                      type="file"
                      accept=".docx,.doc,.pdf,.txt"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleUploadHdtnFile(file);
                      }}
                    />
                    <button
                      type="button"
                      disabled={isUploadingHdtn}
                      onClick={() => hdtnFileInputRef.current?.click()}
                      className="w-full py-4 border-2 border-dashed border-indigo-300 hover:border-indigo-500 bg-indigo-50/50 hover:bg-indigo-50 rounded-xl text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <Upload className="w-6 h-6 text-indigo-600" />
                      <span className="font-bold text-indigo-900 text-sm">
                        {isUploadingHdtn ? 'Đang trích xuất và phân tích...' : 'Bấm vào đây để chọn tệp từ máy tính'}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {hdtnUploadMode === 'combined'
                          ? 'File chứa cả 3 tiết sẽ tự động được phân tích và tạo 3 bản ghi riêng biệt'
                          : `File sẽ được nạp thành bản ghi cho loại hình: ${hdtnUploadActivityType.toUpperCase()}`}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setHdtnUploadModalOpen(false)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODAL 2: XEM CHI TIẾT BẢN GHI HĐTN */}
          {/* ========================================================================= */}
          {viewingHdtnRecord && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-indigo-600" />
                    Chi Tiết Tiết Học Hoạt Động Trải Nghiệm
                  </h3>
                  <button onClick={() => setViewingHdtnRecord(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs text-slate-800">
                  <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-200 flex items-center justify-between">
                    <div>
                      <span className="font-extrabold text-indigo-900 text-sm">
                        {(viewingHdtnRecord.activityType || viewingHdtnRecord.hdtnType || 'shdc').toUpperCase()}: {viewingHdtnRecord.activityName || viewingHdtnRecord.activityTitle}
                      </span>
                      <p className="text-indigo-700 mt-0.5 font-bold">Chủ đề: {viewingHdtnRecord.topicName}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-700 text-white">
                      Lớp {viewingHdtnRecord.grade} • Tuần {viewingHdtnRecord.week} • Tiết {viewingHdtnRecord.ppctPeriod}
                    </span>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <span className="font-bold text-slate-700 block">Yêu cầu cần đạt:</span>
                    <p className="leading-relaxed text-slate-800">{viewingHdtnRecord.objectives}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <span className="font-bold text-slate-700 block">Đồ dùng dạy học:</span>
                    <p className="leading-relaxed text-slate-800">{viewingHdtnRecord.materials}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <span className="font-bold text-slate-700 block">Các bước tổ chức hoạt động:</span>
                    <p className="leading-relaxed text-slate-800 whitespace-pre-wrap">{viewingHdtnRecord.steps}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-1">
                      <span className="font-bold text-amber-900 block">Hệ thống câu hỏi gợi mở:</span>
                      <p className="leading-relaxed text-amber-950">{viewingHdtnRecord.questions}</p>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
                      <span className="font-bold text-emerald-900 block">Câu trả lời dự kiến:</span>
                      <p className="leading-relaxed text-emerald-950">{viewingHdtnRecord.expectedAnswers}</p>
                    </div>
                  </div>

                  {viewingHdtnRecord.integration && (
                    <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 space-y-1">
                      <span className="font-bold text-purple-900 block">Nội dung tích hợp:</span>
                      <p className="leading-relaxed text-purple-900">{viewingHdtnRecord.integration}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                    <div>Tệp nguồn: <strong>{viewingHdtnRecord.sourceFileName}</strong></div>
                    <div className="truncate">SHA-256: <code>{viewingHdtnRecord.sourceFileHash || 'N/A'}</code></div>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-slate-100">
                  <button
                    onClick={() => setViewingHdtnRecord(null)}
                    className="px-4 py-2 bg-slate-800 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* MODAL 3: CHỈNH SỬA BẢN GHI HĐTN */}
          {/* ========================================================================= */}
          {editingHdtnRecord && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-indigo-600" />
                    Chỉnh Sửa Bản Ghi Hoạt Động Trải Nghiệm
                  </h3>
                  <button onClick={() => setEditingHdtnRecord(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Loại hình:</label>
                      <select
                        value={editingHdtnRecord.activityType}
                        onChange={(e) =>
                          setEditingHdtnRecord({ ...editingHdtnRecord, activityType: e.target.value as HdtnActivityType })
                        }
                        className="w-full p-2 border border-slate-300 rounded bg-white font-bold"
                      >
                        <option value="shdc">Sinh hoạt dưới cờ (SHDC)</option>
                        <option value="hdgdtcd">Hoạt động giáo dục theo chủ đề (HĐGDTCĐ)</option>
                        <option value="shl">Sinh hoạt lớp (SHL)</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Tiết PPCT:</label>
                      <input
                        type="number"
                        value={editingHdtnRecord.ppctPeriod}
                        onChange={(e) =>
                          setEditingHdtnRecord({ ...editingHdtnRecord, ppctPeriod: Number(e.target.value) })
                        }
                        className="w-full p-2 border border-slate-300 rounded font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Tên chủ đề:</label>
                    <input
                      type="text"
                      value={editingHdtnRecord.topicName}
                      onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, topicName: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded font-bold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Tên hoạt động:</label>
                    <input
                      type="text"
                      value={editingHdtnRecord.activityName}
                      onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, activityName: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded font-bold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Yêu cầu cần đạt:</label>
                    <textarea
                      rows={2}
                      value={editingHdtnRecord.objectives}
                      onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, objectives: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Đồ dùng dạy học:</label>
                    <input
                      type="text"
                      value={editingHdtnRecord.materials}
                      onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, materials: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Các bước tổ chức:</label>
                    <textarea
                      rows={3}
                      value={editingHdtnRecord.steps}
                      onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, steps: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Câu hỏi:</label>
                      <textarea
                        rows={2}
                        value={editingHdtnRecord.questions}
                        onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, questions: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Trả lời dự kiến:</label>
                      <textarea
                        rows={2}
                        value={editingHdtnRecord.expectedAnswers}
                        onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, expectedAnswers: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Nội dung tích hợp:</label>
                    <input
                      type="text"
                      value={editingHdtnRecord.integration}
                      onChange={(e) => setEditingHdtnRecord({ ...editingHdtnRecord, integration: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => setEditingHdtnRecord(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={handleSaveHdtnEdit}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs cursor-pointer shadow-xs"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </div>
            </div>
          )}

      {/* ========================================================================= */}
      {/* TAB 1: KIỂM SOÁT CHẤT LƯỢNG (QC) & PHÊ DUYỆT */}
      {/* ========================================================================= */}
      {activeSubTab === 'qc' && (
        <div className="space-y-5">
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Filter className="w-4 h-4 text-blue-600" /> Bộ lọc QC:
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                    filterStatus === 'all' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Tất cả ({records.length})
                </button>
                <button
                  onClick={() => setFilterStatus('approved')}
                  className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                    filterStatus === 'approved' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Đã phê duyệt ({stats.approvedRecords})
                </button>
                <button
                  onClick={() => setFilterStatus('pending_review')}
                  className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                    filterStatus === 'pending_review' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Chờ kiểm tra ({stats.pendingRecords})
                </button>
                <button
                  onClick={() => setFilterStatus('has_errors')}
                  className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                    filterStatus === 'has_errors' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Có lỗi cần xử lý ({stats.errorRecords})
                </button>
              </div>

              {/* Grade Filter */}
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="text-xs font-medium border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
              >
                <option value="all">Tất cả khối lớp</option>
                <option value="1">Lớp 1</option>
                <option value="2">Lớp 2</option>
                <option value="3">Lớp 3</option>
                <option value="4">Lớp 4</option>
                <option value="5">Lớp 5</option>
              </select>

              {/* Subject Filter */}
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="text-xs font-medium border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
              >
                <option value="all">Tất cả môn học</option>
                {subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Box */}
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Tìm tên bài, tích hợp, chủ đề..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Strict Rule Notice */}
          <div className="bg-amber-50 border-l-4 border-amber-500 p-3.5 rounded-r-xl text-xs text-amber-900 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Quy tắc Nghiêm ngặt Kiểm soát Chất lượng:</span>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-amber-800">
                <li>
                  <strong>Không đưa dữ liệu chưa được phê duyệt vào hệ thống soạn giáo án:</strong> Chỉ các bản ghi có trạng thái <span className="text-emerald-700 font-bold">"Đã phê duyệt"</span> mới được AI nạp vào Kế hoạch bài dạy CV 2345.
                </li>
                <li>
                  <strong>Cảnh báo lệch khối lớp:</strong> Nếu tên file ghi khối 2 nhưng nội dung ghi khối 4, hệ thống lập tức khóa và cảnh báo, tuyệt đối không tự động nhập vào khối 2.
                </li>
                <li>
                  <strong>Không suy diễn thông tin:</strong> Nếu tên bài, tuần hoặc tiết chưa rõ, hệ thống giữ nguyên cảnh báo để Quản trị viên đối chiếu văn bản gốc.
                </li>
              </ul>
            </div>
          </div>

          {/* Records Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-3">Trạng thái & Mã</th>
                    <th className="py-3 px-3">Khối / Môn / Bộ sách</th>
                    <th className="py-3 px-3">Tuần / Tiết học</th>
                    <th className="py-3 px-4">Tên bài học & Yêu cầu cần đạt</th>
                    <th className="py-3 px-4">Nội dung tích hợp nguyên văn</th>
                    <th className="py-3 px-3">Nguồn / Vị trí</th>
                    <th className="py-3 px-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-slate-500">
                        Không tìm thấy bản ghi Phụ lục 2 nào khớp với bộ lọc hiện tại.
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => {
                      const isApproved = rec.status === 'approved';
                      const isError = rec.status === 'has_errors';
                      const isPending = rec.status === 'pending_review';

                      return (
                        <tr
                          key={rec.id}
                          className={`hover:bg-slate-50/80 transition-colors ${
                            isError ? 'bg-rose-50/40' : isApproved ? 'bg-emerald-50/10' : ''
                          }`}
                        >
                          {/* Status */}
                          <td className="py-3 px-3 align-top whitespace-nowrap">
                            <div className="flex flex-col gap-1">
                              {isApproved && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  <Check className="w-3 h-3" /> Đã phê duyệt
                                </span>
                              )}
                              {isPending && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                                  <Clock className="w-3 h-3" /> Chờ kiểm tra
                                </span>
                              )}
                              {isError && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                                  <AlertTriangle className="w-3 h-3" /> Có lỗi cần xử lý
                                </span>
                              )}
                              <span className="text-[10px] text-slate-400 font-mono">{rec.id}</span>
                            </div>
                          </td>

                          {/* Grade / Subject / Textbook */}
                          <td className="py-3 px-3 align-top">
                            <div className="font-bold text-slate-900">
                              Lớp {rec.grade} • {rec.subject}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{rec.textbook}</div>
                            <div className="text-[10px] text-blue-600 font-medium">{rec.schoolYear}</div>
                          </td>

                          {/* Week & Periods */}
                          <td className="py-3 px-3 align-top whitespace-nowrap">
                            <div className="font-bold text-slate-800">Tuần {rec.week}</div>
                            <div className="text-xs text-blue-700 font-semibold mt-0.5">
                              Tiết thứ: <span className="underline">{rec.periodNumber}</span>
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Số tiết bài: <strong>{rec.periodsCount} tiết</strong>
                            </div>
                          </td>

                          {/* Lesson Title & Outcomes */}
                          <td className="py-3 px-4 align-top max-w-xs">
                            <div className="font-bold text-slate-900 leading-snug">{rec.lessonTitle}</div>
                            <div className="text-[11px] text-slate-500 italic mt-0.5">Chủ đề: {rec.theme}</div>
                            {rec.learningOutcomes && (
                              <p className="text-[11px] text-slate-600 mt-1 line-clamp-2" title={rec.learningOutcomes}>
                                <strong>YCCĐ:</strong> {rec.learningOutcomes}
                              </p>
                            )}

                            {/* Validation errors warning badge */}
                            {rec.validationErrors && rec.validationErrors.length > 0 && (
                              <div className="mt-2 p-2 bg-rose-50 border border-rose-200 rounded-lg text-[11px] text-rose-800 space-y-1">
                                {rec.validationErrors.map((err, i) => (
                                  <div key={i} className="flex items-start gap-1">
                                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                    <span>{err}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Duplicate Warning */}
                            {rec.duplicateWarning?.isDuplicate && (
                              <div className="mt-1.5 p-1.5 bg-amber-50 border border-amber-200 rounded text-[11px] text-amber-800 flex items-start gap-1">
                                <Copy className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                <span>{rec.duplicateWarning.message}</span>
                              </div>
                            )}
                          </td>

                          {/* Verbatim Integration Content */}
                          <td className="py-3 px-4 align-top max-w-sm">
                            <div className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mb-1">
                              {rec.integrationType}
                            </div>
                            <p className="text-[11px] text-slate-800 leading-relaxed bg-slate-50 p-2 rounded border border-slate-200 font-normal">
                              "{rec.verbatimIntegrationContent}"
                            </p>
                            {rec.integrationPlacement && (
                              <span className="text-[10px] text-slate-500 block mt-1">
                                Vị trí: <strong>{rec.integrationPlacement}</strong>
                              </span>
                            )}
                          </td>

                          {/* Source & Location */}
                          <td className="py-3 px-3 align-top whitespace-nowrap text-[11px] text-slate-600">
                            <div className="font-medium text-slate-800 max-w-[140px] truncate" title={rec.documentName}>
                              {rec.documentName || 'Tài liệu trường'}
                            </div>
                            <div className="text-slate-500 mt-0.5">{rec.sourceLocation}</div>
                            {rec.approvedBy && (
                              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">
                                Duyệt bởi: {rec.approvedBy}
                              </div>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-3 align-top text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => setViewingRecord(rec)}
                                title="Xem chi tiết 17 trường"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>

                              {userRole === 'admin' ? (
                                <>
                                  <button
                                    onClick={() => setEditingRecord({ ...rec })}
                                    title="Chỉnh sửa nội dung & sửa lỗi lệch khối"
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 cursor-pointer"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>

                                  {!isApproved ? (
                                    <button
                                      onClick={() => handleApproveRecord(rec)}
                                      title="Phê duyệt đưa vào hệ thống soạn giáo án"
                                      className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs cursor-pointer flex items-center gap-1"
                                    >
                                      <Check className="w-3.5 h-3.5" /> Phê duyệt
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => {
                                        if (confirm('Khóa lại bản ghi này để kiểm tra bổ sung?')) {
                                          fetch('/api/curriculum/records/verify', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({
                                              id: rec.id,
                                              updates: { status: 'pending_review', isApprovedForPlanning: false },
                                              userRole,
                                              userName,
                                            }),
                                          }).then(() => loadData());
                                        }
                                      }}
                                      title="Tạm khóa khỏi hệ thống soạn giáo án"
                                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                    >
                                      <Lock className="w-4 h-4" />
                                    </button>
                                  )}
                                </>
                              ) : (
                                // Teacher action
                                isApproved ? (
                                  <span className="text-[11px] text-emerald-700 font-semibold px-2 py-1 bg-emerald-50 rounded border border-emerald-200">
                                    Sẵn sàng soạn giáo án
                                  </span>
                                ) : (
                                  <span className="text-[11px] text-slate-400 italic">
                                    Đang đợi admin duyệt
                                  </span>
                                )
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: TRA CỨU LIÊN HOÀN (Năm → Lớp → Môn → Tuần → Bài → Tiết) */}
      {/* ========================================================================= */}
      {activeSubTab === 'lookup' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Search className="w-5 h-5 text-blue-600" />
              Bộ lọc Tra cứu Liên hoàn Chuẩn: Năm học → Lớp → Môn → Tuần → Bài → Tiết
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Lựa chọn cụ thể một tiết học để xem toàn bộ bản ghi nguồn, Yêu cầu cần đạt và nội dung tích hợp nguyên văn chuẩn xác.
            </p>

            {/* Filter selectors grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {/* 1. School Year */}
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">1. Năm học:</label>
                <select
                  value={lookupYear}
                  onChange={(e) => setLookupYear(e.target.value)}
                  className="w-full text-xs font-semibold p-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-800"
                >
                  <option value="2024-2025">2024-2025</option>
                  <option value="2025-2026">2025-2026</option>
                </select>
              </div>

              {/* 2. Grade */}
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">2. Khối lớp:</label>
                <select
                  value={lookupGrade}
                  onChange={(e) => setLookupGrade(e.target.value)}
                  className="w-full text-xs font-semibold p-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-800"
                >
                  <option value="Lớp 1">Lớp 1</option>
                  <option value="Lớp 2">Lớp 2</option>
                  <option value="Lớp 3">Lớp 3</option>
                  <option value="Lớp 4">Lớp 4</option>
                  <option value="Lớp 5">Lớp 5</option>
                </select>
              </div>

              {/* 3. Subject */}
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">3. Môn học:</label>
                <select
                  value={lookupSubject}
                  onChange={(e) => setLookupSubject(e.target.value)}
                  className="w-full text-xs font-semibold p-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-800"
                >
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* 4. Week */}
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">4. Tuần học:</label>
                <select
                  value={lookupWeek}
                  onChange={(e) => setLookupWeek(e.target.value)}
                  className="w-full text-xs font-semibold p-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-800"
                >
                  {Array.from({ length: 35 }, (_, i) => `Tuần ${i + 1}`).map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              {/* 5. Lesson */}
              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">5. Tên bài học:</label>
                <input
                  type="text"
                  placeholder="Gợi ý: Bài 57 hoặc từ khóa..."
                  value={lookupLesson}
                  onChange={(e) => setLookupLesson(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-300 rounded-lg bg-white"
                />
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Matching Periods List */}
            <div className="lg:col-span-1 bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">
                  Danh sách tiết học tìm thấy
                </span>
                <span className="text-[11px] text-blue-600 font-bold">
                  {
                    (records || []).filter(
                      (r) =>
                        r &&
                        r.schoolYear === lookupYear &&
                        `Lớp ${r.grade}` === lookupGrade &&
                        r.subject === lookupSubject
                    ).length
                  }{' '}
                  tiết
                </span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                {(records || [])
                  .filter(
                    (r) =>
                      r &&
                      r.schoolYear === lookupYear &&
                      `Lớp ${r.grade}` === lookupGrade &&
                      r.subject === lookupSubject
                  )
                  .map((rec) => {
                    const isSelected = lookupPeriod === rec.id;
                    return (
                      <div
                        key={rec.id}
                        onClick={() => setLookupPeriod(rec.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50/80 border-blue-500 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-blue-900">
                            Tuần {rec.week} • Tiết {rec.periodNumber}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                              rec.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : rec.status === 'has_errors'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {rec.status === 'approved'
                              ? 'Đã duyệt'
                              : rec.status === 'has_errors'
                              ? 'Lỗi'
                              : 'Chờ duyệt'}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-800 mt-1 leading-snug">
                          {rec.lessonTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                          Số tiết bài: <strong>{rec.periodsCount} tiết</strong>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Right: Detailed Source Record & Verbatim Content */}
            <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              {(() => {
                const target = records.find((r) => r.id === lookupPeriod) || records[0];
                if (!target) {
                  return (
                    <div className="py-16 text-center text-slate-400">
                      Vui lòng chọn một tiết học để hiển thị bản ghi nguồn.
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 uppercase">
                            Bản ghi nguồn Phụ lục 2
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            Năm học {target.schoolYear} • Tuần {target.week}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                          {target.lessonTitle}
                        </h3>
                      </div>

                      {/* Load into Lesson Plan Button */}
                      {target.isApprovedForPlanning ? (
                        <button
                          onClick={() => {
                            if (onNavigateToLessonPlan) {
                              onNavigateToLessonPlan({
                                grade: target.grade,
                                subject: target.subject,
                                topic: target.lessonTitle,
                                textbook: target.textbook,
                                duration: `${target.periodsCount} tiết (Tiết ${target.periodNumber})`,
                                notes: `Tích hợp ${target.integrationType}: ${target.verbatimIntegrationContent}. Nguồn: ${target.documentName} (${target.sourceLocation})`,
                                week: target.week,
                                periodNumber: target.periodNumber,
                              });
                            } else {
                              showFeedback(
                                'success',
                                `Đã nạp bài học "${target.lessonTitle}" và nội dung tích hợp vào bộ nhớ soạn giáo án CV 2345!`
                              );
                            }
                          }}
                          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:from-blue-700 hover:to-indigo-700 cursor-pointer flex items-center gap-2"
                        >
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          Nạp vào Soạn giáo án CV 2345
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <div className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-200">
                          Bản ghi chưa được phê duyệt — Bị khóa khỏi hệ thống soạn giáo án
                        </div>
                      )}
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
                      <div>
                        <span className="text-slate-500 block text-[11px]">Khối lớp & Môn:</span>
                        <strong className="text-slate-900 font-bold">
                          Lớp {target.grade} • {target.subject}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">Bộ sách giáo khoa:</span>
                        <strong className="text-slate-900">{target.textbook}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">Tiết thứ tự trong năm:</span>
                        <strong className="text-blue-700 font-bold text-sm">
                          Tiết {target.periodNumber}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">Số tiết của bài học:</span>
                        <strong className="text-emerald-700 font-bold text-sm">
                          {target.periodsCount} tiết
                        </strong>
                      </div>
                    </div>

                    {/* Learning Outcomes */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">
                        Yêu cầu cần đạt (YCCĐ):
                      </h4>
                      <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 text-xs text-slate-800 leading-relaxed">
                        {target.learningOutcomes || 'Chưa ghi chú cụ thể trong tài liệu gốc.'}
                      </div>
                    </div>

                    {/* Adjustments */}
                    {target.adjustments && (
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">
                          Nội dung điều chỉnh, bổ sung:
                        </h4>
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
                          {target.adjustments}
                        </div>
                      </div>
                    )}

                    {/* Verbatim Integration Content */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Nội dung tích hợp nguyên văn:
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                          {target.integrationType}
                        </span>
                      </div>
                      <div className="p-4 bg-emerald-50/40 rounded-xl border border-emerald-200 text-xs text-slate-900 leading-relaxed font-serif">
                        "{target.verbatimIntegrationContent}"
                      </div>
                      {target.integrationPlacement && (
                        <p className="text-[11px] text-slate-500 mt-1">
                          Vị trí / hoạt động đề xuất: <strong>{target.integrationPlacement}</strong>
                        </p>
                      )}
                    </div>

                    {/* Source Provenance */}
                    <div className="p-3 bg-slate-100/70 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">
                          Nguồn tài liệu gốc:
                        </span>
                        <span className="font-semibold text-slate-800">
                          {target.documentName}
                        </span>{' '}
                        • <span>{target.sourceLocation}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">
                          Trạng thái duyệt:
                        </span>
                        <span
                          className={`font-bold ${
                            target.status === 'approved' ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {target.status === 'approved'
                            ? `Đã duyệt (${target.approvedBy || 'Tổ chuyên môn'})`
                            : 'Chờ Quản trị viên duyệt'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: NHẬP TÀI LIỆU & TRÍCH XUẤT PHỤ LỤC 2 (QUY TRÌNH 4 BƯỚC CHUẨN) */}
      {/* ========================================================================= */}
      {activeSubTab === 'extract' && (
        <div className="space-y-6">
          {/* Main Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            {/* Header & Storage Diagnostic Status */}
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 uppercase tracking-wide">
                    Quy trình xử lý chuyên môn chuẩn 4 bước
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 mt-1 flex items-center gap-2.5">
                    <Upload className="w-6 h-6 text-blue-600" />
                    II & III. Nhập Tài Liệu & Trích Xuất Phụ Lục 2 Tự Động Bằng AI
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Hỗ trợ DOCX, DOC, PDF (văn bản & scan), XLSX, XLS, TXT, JPG, PNG. AI phân tích cấu trúc bảng, ô gộp, kiểm soát lệch khối lớp và lưu trữ vào kho thực.
                  </p>
                </div>

                {/* Storage Health Diagnostic Chip */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 shrink-0 text-xs max-w-md">
                  <div className="flex items-center gap-2 font-bold mb-1">
                    <HardDrive className={`w-4 h-4 ${storageStatus?.isConnected ? 'text-emerald-600' : 'text-rose-600'}`} />
                    <span className={storageStatus?.isConnected ? 'text-emerald-800' : 'text-rose-800'}>
                      Trạng thái Lưu trữ Thực tế:
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${storageStatus?.isConnected ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {storageStatus?.isConnected ? 'HOẠT ĐỘNG' : 'LỖI CẤU HÌNH'}
                    </span>
                  </div>
                  {storageStatus?.isConnected ? (
                    <div className="text-[11px] text-slate-600 space-y-0.5">
                      <div className="truncate">Thư mục tệp: <code className="text-blue-700 bg-white px-1 rounded border">{storageStatus.uploadsDir}</code></div>
                      <div>Cơ sở dữ liệu: <span className="font-semibold text-slate-800">{storageStatus.totalDocuments} tài liệu, {storageStatus.totalRecords} bản ghi</span> ({storageStatus.dbFileSizeKb} KB)</div>
                    </div>
                  ) : (
                    <div className="text-[11px] text-rose-700 font-medium">
                      {storageStatus?.message || 'Chưa thể kết nối kho lưu trữ máy chủ. Vui lòng cấp quyền ghi thư mục /uploads và /data.'}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 4 Sequential Workflow Buttons Bar */}
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {/* Step 1 Button */}
                <button
                  type="button"
                  onClick={() => setWorkflowStep(1)}
                  className={`p-3 rounded-xl text-left transition-all flex items-center justify-between cursor-pointer border ${
                    workflowStep === 1
                      ? 'bg-blue-600 text-white shadow-md border-blue-700'
                      : selectedFiles.length > 0
                      ? 'bg-white text-slate-800 border-emerald-300 hover:bg-slate-100'
                      : 'bg-white text-slate-500 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      workflowStep === 1 ? 'bg-white text-blue-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      1
                    </span>
                    <div>
                      <div className="text-xs font-bold leading-tight uppercase tracking-wider">Bước 1</div>
                      <div className="text-sm font-extrabold">CHỌN FILE</div>
                    </div>
                  </div>
                  {selectedFiles.length > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      workflowStep === 1 ? 'bg-blue-500 text-white' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {selectedFiles.length} file
                    </span>
                  )}
                </button>

                {/* Step 2 Button */}
                <button
                  type="button"
                  disabled={selectedFiles.length === 0}
                  onClick={() => {
                    if (selectedFiles.length > 0) setWorkflowStep(2);
                  }}
                  className={`p-3 rounded-xl text-left transition-all flex items-center justify-between border ${
                    selectedFiles.length === 0
                      ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
                      : workflowStep === 2
                      ? 'bg-blue-600 text-white shadow-md border-blue-700 cursor-pointer'
                      : selectedFiles.some((f) => f.status === 'uploaded')
                      ? 'bg-white text-slate-800 border-emerald-300 hover:bg-slate-100 cursor-pointer'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      workflowStep === 2 ? 'bg-white text-blue-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      2
                    </span>
                    <div>
                      <div className="text-xs font-bold leading-tight uppercase tracking-wider">Bước 2</div>
                      <div className="text-sm font-extrabold">TẢI FILE LÊN</div>
                    </div>
                  </div>
                  {selectedFiles.some((f) => f.status === 'uploaded') && (
                    <CheckCircle2 className={`w-4 h-4 ${workflowStep === 2 ? 'text-white' : 'text-emerald-600'}`} />
                  )}
                </button>

                {/* Step 3 Button */}
                <button
                  type="button"
                  disabled={!selectedFiles.some((f) => f.status === 'uploaded')}
                  onClick={() => {
                    if (selectedFiles.some((f) => f.status === 'uploaded')) setWorkflowStep(3);
                  }}
                  className={`p-3 rounded-xl text-left transition-all flex items-center justify-between border ${
                    !selectedFiles.some((f) => f.status === 'uploaded')
                      ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
                      : workflowStep === 3
                      ? 'bg-blue-600 text-white shadow-md border-blue-700 cursor-pointer'
                      : stagedExtractedRecords.length > 0
                      ? 'bg-white text-slate-800 border-emerald-300 hover:bg-slate-100 cursor-pointer'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      workflowStep === 3 ? 'bg-white text-blue-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      3
                    </span>
                    <div>
                      <div className="text-xs font-bold leading-tight uppercase tracking-wider">Bước 3</div>
                      <div className="text-sm font-extrabold">TRÍCH XUẤT AI</div>
                    </div>
                  </div>
                  {stagedExtractedRecords.length > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      workflowStep === 3 ? 'bg-blue-500 text-white' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {stagedExtractedRecords.length} bài
                    </span>
                  )}
                </button>

                {/* Step 4 Button */}
                <button
                  type="button"
                  disabled={stagedExtractedRecords.length === 0}
                  onClick={() => {
                    if (stagedExtractedRecords.length > 0) setWorkflowStep(4);
                  }}
                  className={`p-3 rounded-xl text-left transition-all flex items-center justify-between border ${
                    stagedExtractedRecords.length === 0
                      ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
                      : workflowStep === 4
                      ? 'bg-blue-600 text-white shadow-md border-blue-700 cursor-pointer'
                      : 'bg-white text-slate-800 border-emerald-300 hover:bg-slate-100 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      workflowStep === 4 ? 'bg-white text-blue-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      4
                    </span>
                    <div>
                      <div className="text-xs font-bold leading-tight uppercase tracking-wider">Bước 4</div>
                      <div className="text-sm font-extrabold">KIỂM TRA & DUYỆT</div>
                    </div>
                  </div>
                  {stagedExtractedRecords.some((r) => r.status === 'approved') && (
                    <CheckCircle2 className={`w-4 h-4 ${workflowStep === 4 ? 'text-white' : 'text-emerald-600'}`} />
                  )}
                </button>
              </div>

              <div className="mt-2 text-[11px] text-slate-500 text-center font-medium">
                Quy tắc nghiêm ngặt: Mỗi bước chỉ được kích hoạt khi bước liền trước đã thực hiện thành công.
              </div>
            </div>

            {/* =================================================================== */}
            {/* BƯỚC 1: CHỌN FILE TỪ MÁY TÍNH */}
            {/* =================================================================== */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                  Khu vực Tải Tài liệu & Chọn file từ máy tính
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleLoadSampleTestDocx}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 cursor-pointer flex items-center gap-1.5 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    Thử nhanh: Nạp file DOCX có bảng mẫu (Toán 4)
                  </button>
                  {selectedFiles.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedFiles([])}
                      className="text-xs text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                    >
                      Xóa danh sách
                    </button>
                  )}
                </div>
              </div>

              {/* Native Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".docx,.doc,.pdf,.xlsx,.xls,.txt,.jpg,.jpeg,.png"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleFilesChosen(e.target.files);
                  }
                }}
                className="hidden"
              />

              {/* Drag and Drop Zone with the Large Computer Button */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  setIsDragOver(false);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragOver(false);
                  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    handleFilesChosen(e.dataTransfer.files);
                  }
                }}
                className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center transition-all ${
                  isDragOver
                    ? 'border-blue-500 bg-blue-50/70 scale-[1.01]'
                    : 'border-slate-300 bg-slate-50 hover:bg-blue-50/20 hover:border-blue-400'
                }`}
              >
                <div className="max-w-xl mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
                    <Upload className="w-8 h-8 animate-bounce-slow" />
                  </div>

                  <div>
                    <h4 className="text-base font-extrabold text-slate-800">
                      Kéo thả tài liệu vào đây hoặc nhấn nút bên dưới để chọn file
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Hỗ trợ: <strong className="text-slate-700">DOCX, DOC, PDF, XLSX, XLS, TXT, JPG, PNG</strong>. Ưu tiên xử lý DOCX, PDF và XLSX.
                    </p>
                  </div>

                  {/* LARGE BUTTON REQUIRED BY USER */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-8 py-3.5 rounded-xl text-sm sm:text-base font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white shadow-lg shadow-blue-500/25 flex items-center gap-3 mx-auto transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <Upload className="w-5 h-5 text-sky-200" />
                      CHỌN FILE TỪ MÁY TÍNH
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[11px] text-slate-500">
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">DOCX / DOC</span>
                    <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">PDF (Văn bản & Scan)</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">XLSX / XLS</span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">TXT</span>
                    <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold">JPG / PNG</span>
                  </div>
                </div>
              </div>

              {/* Selected Files List Table */}
              {selectedFiles.length > 0 && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <FolderCheck className="w-4 h-4 text-blue-600" />
                      Danh sách tệp đã chọn ({selectedFiles.length} tệp):
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Sẵn sàng thực hiện Bước 2 để lưu trữ vào máy chủ
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {selectedFiles.map((file, idx) => (
                      <div key={file.id} className="p-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 text-xs">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase ${
                            file.format === 'DOCX' || file.format === 'DOC'
                              ? 'bg-blue-100 text-blue-800'
                              : file.format === 'PDF'
                              ? 'bg-rose-100 text-rose-800'
                              : file.format === 'XLSX' || file.format === 'XLS'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-purple-100 text-purple-800'
                          }`}>
                            {file.format}
                          </span>
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 truncate" title={file.name}>
                              {file.name}
                            </div>
                            <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                              <span>Dung lượng: <strong>{file.sizeText}</strong></span>
                              {file.serverFilePath && (
                                <span className="text-slate-400 truncate max-w-xs">• Lưu tại: {file.serverFilePath}</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {file.status === 'selected' && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                              Đã chọn, chờ tải lên (Chờ Bước 2)
                            </span>
                          )}
                          {file.status === 'uploading' && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 flex items-center gap-1.5">
                              <RefreshCw className="w-3 h-3 animate-spin" /> Đang tải lên...
                            </span>
                          )}
                          {file.status === 'uploaded' && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Đã lưu trữ an toàn trên máy chủ
                            </span>
                          )}
                          {file.status === 'error' && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                              Lỗi tải lên
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedFiles((prev) => prev.filter((_, i) => i !== idx))}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            title="Xóa tệp này"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* =================================================================== */}
            {/* KHAI BÁO THÔNG TIN CHUNG CHO CÁC BƯỚC TIẾP THEO */}
            {/* =================================================================== */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                Khai báo thông tin tài liệu & năm học:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Khối lớp khai báo:</label>
                  <select
                    value={extractDeclaredGrade}
                    onChange={(e) => setExtractDeclaredGrade(Number(e.target.value) as GradeLevel)}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-white font-bold"
                  >
                    <option value={1}>Lớp 1</option>
                    <option value={2}>Lớp 2</option>
                    <option value={3}>Lớp 3</option>
                    <option value={4}>Lớp 4</option>
                    <option value={5}>Lớp 5</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Môn học khai báo:</label>
                  <select
                    value={extractDeclaredSubject}
                    onChange={(e) => setExtractDeclaredSubject(e.target.value as Subject)}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-white font-bold"
                  >
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Năm học áp dụng:</label>
                  <input
                    type="text"
                    value={extractSchoolYear}
                    onChange={(e) => setExtractSchoolYear(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold"
                  />
                </div>
              </div>
            </div>

            {/* =================================================================== */}
            {/* BƯỚC 2: TẢI FILE LÊN KHO LƯU TRỮ THỰC */}
            {/* =================================================================== */}
            <div className={`p-4 rounded-xl border transition-all ${
              selectedFiles.length === 0
                ? 'bg-slate-50 border-slate-200 opacity-60'
                : selectedFiles.some((f) => f.status === 'uploaded')
                ? 'bg-emerald-50/50 border-emerald-200'
                : 'bg-blue-50/50 border-blue-200'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                    <h4 className="text-sm font-extrabold text-slate-900">
                      Bước 2: Tải File Lên Kho Lưu Trữ Thực Của Máy Chủ
                    </h4>
                    {selectedFiles.some((f) => f.status === 'uploaded') && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                        ĐÃ LƯU TRỮ
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Lưu trữ các tệp gốc vào ổ đĩa máy chủ (<code className="text-blue-700">/uploads/curriculum_docs</code>) và đăng ký vào cơ sở dữ liệu chuyên môn.
                  </p>
                </div>

                <button
                  type="button"
                  disabled={selectedFiles.length === 0 || isUploading}
                  onClick={handleUploadFilesToServer}
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white shadow-md flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  {isUploading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Đang tải lên kho lưu trữ...
                    </>
                  ) : selectedFiles.some((f) => f.status === 'uploaded') ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      Đã tải lên ({selectedFiles.filter((f) => f.status === 'uploaded').length} tệp) — Tải thêm nếu có
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      BƯỚC 2: TẢI FILE LÊN KHO THỰC
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* =================================================================== */}
            {/* BƯỚC 3: TRÍCH XUẤT NỘI DUNG BẰNG AI */}
            {/* =================================================================== */}
            <div className={`p-4 rounded-xl border transition-all ${
              !selectedFiles.some((f) => f.status === 'uploaded')
                ? 'bg-slate-50 border-slate-200 opacity-60'
                : stagedExtractedRecords.length > 0
                ? 'bg-emerald-50/50 border-emerald-200'
                : 'bg-indigo-50/50 border-indigo-200'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold">3</span>
                    <h4 className="text-sm font-extrabold text-slate-900">
                      Bước 3: Trích Xuất Nội Dung Phụ Lục 2 Bằng AI (17 Trường)
                    </h4>
                    {stagedExtractedRecords.length > 0 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                        ĐÃ TRÍCH XUẤT ({stagedExtractedRecords.length} BÀI)
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    AI tự động đọc bảng Phụ lục 2 từ file gốc (Word, Excel, PDF), phân tích các ô gộp, phân biệt số tiết bài học và số thứ tự tiết, trích xuất nguyên văn cột tích hợp.
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!selectedFiles.some((f) => f.status === 'uploaded') || isExtracting}
                  onClick={handleExtractWithAi}
                  className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 text-white shadow-md flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  {isExtracting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      AI đang phân tích bảng biểu...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      BƯỚC 3: TRÍCH XUẤT BẰNG AI
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* =================================================================== */}
            {/* BƯỚC 4: KIỂM TRA VÀ PHÊ DUYỆT DỮ LIỆU (BẢNG XEM TRƯỚC & CHỈNH SỬA) */}
            {/* =================================================================== */}
            {stagedExtractedRecords.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">4</span>
                      <h3 className="text-base font-extrabold text-slate-900">
                        Bước 4: Bảng Xem Trước, Chỉnh Sửa Trực Tiếp & Phê Duyệt Dữ Liệu
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Giáo viên và Quản trị viên có thể chỉnh sửa trực tiếp các ô lỗi bên dưới trước khi phê duyệt chính thức vào hệ thống soạn giáo án.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSaveStagedDraft}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 cursor-pointer flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Lưu dự thảo đã sửa
                    </button>

                    {userRole === 'admin' ? (
                      <button
                        type="button"
                        disabled={isBulkApproving}
                        onClick={handleBulkApproveStaged}
                        className="px-4 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md flex items-center gap-2 cursor-pointer"
                      >
                        {isBulkApproving ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Đang duyệt...
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            PHÊ DUYỆT TẤT CẢ VÀ ĐƯA VÀO SOẠN GIÁO ÁN
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-xs text-amber-700 font-semibold px-3 py-1.5 bg-amber-50 rounded-lg border border-amber-200">
                        Chế độ Giáo viên: Vui lòng chuyển sang Quản trị viên để Phê duyệt
                      </span>
                    )}
                  </div>
                </div>

                {/* Editable Preview Table */}
                <div className="bg-white rounded-xl border border-slate-300 shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase font-extrabold">
                        <tr>
                          <th className="py-2.5 px-3 whitespace-nowrap">Khối / Môn / Năm</th>
                          <th className="py-2.5 px-2.5 whitespace-nowrap">Tuần / Tiết</th>
                          <th className="py-2.5 px-3 min-w-[200px]">Tên bài học & Yêu cầu cần đạt</th>
                          <th className="py-2.5 px-3 min-w-[150px]">Nội dung điều chỉnh</th>
                          <th className="py-2.5 px-3 min-w-[240px]">Nội dung tích hợp nguyên văn</th>
                          <th className="py-2.5 px-3 whitespace-nowrap">Trạng thái QC</th>
                          <th className="py-2.5 px-2 text-right">Duyệt</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-slate-800">
                        {stagedExtractedRecords.map((row, idx) => {
                          const isApproved = row.status === 'approved';
                          const isError = row.status === 'has_errors';

                          return (
                            <tr key={row.id || idx} className={`hover:bg-slate-50 ${isError ? 'bg-rose-50/40' : isApproved ? 'bg-emerald-50/20' : ''}`}>
                              {/* Grade & Subject & School Year */}
                              <td className="py-2.5 px-3 align-top space-y-1">
                                <select
                                  value={row.grade}
                                  onChange={(e) => handleInlineEdit(idx, 'grade', Number(e.target.value) as GradeLevel)}
                                  className="w-full p-1 border border-slate-300 rounded font-bold bg-white text-xs"
                                >
                                  <option value={1}>Lớp 1</option>
                                  <option value={2}>Lớp 2</option>
                                  <option value={3}>Lớp 3</option>
                                  <option value={4}>Lớp 4</option>
                                  <option value={5}>Lớp 5</option>
                                </select>
                                <select
                                  value={row.subject}
                                  onChange={(e) => handleInlineEdit(idx, 'subject', e.target.value as Subject)}
                                  className="w-full p-1 border border-slate-300 rounded text-xs bg-white"
                                >
                                  {subjects.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                  ))}
                                </select>
                                <input
                                  type="text"
                                  value={row.schoolYear}
                                  onChange={(e) => handleInlineEdit(idx, 'schoolYear', e.target.value)}
                                  className="w-full p-1 border border-slate-300 rounded text-[11px] bg-white text-slate-600"
                                  placeholder="Năm học"
                                />
                              </td>

                              {/* Week & Periods */}
                              <td className="py-2.5 px-2.5 align-top space-y-1 whitespace-nowrap">
                                <div className="flex items-center gap-1">
                                  <span className="text-[11px] text-slate-500">Tuần:</span>
                                  <input
                                    type="number"
                                    min={1}
                                    max={35}
                                    value={row.week}
                                    onChange={(e) => handleInlineEdit(idx, 'week', Number(e.target.value))}
                                    className="w-14 p-1 border border-slate-300 rounded text-xs font-bold text-center"
                                  />
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-[11px] text-blue-700">Tiết:</span>
                                  <input
                                    type="number"
                                    value={row.periodNumber}
                                    onChange={(e) => handleInlineEdit(idx, 'periodNumber', Number(e.target.value))}
                                    className="w-14 p-1 border border-slate-300 rounded text-xs font-bold text-blue-700 text-center"
                                    title="Số thứ tự tiết trong phân phối"
                                  />
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-[10px] text-emerald-700">Số tiết:</span>
                                  <input
                                    type="number"
                                    value={row.periodsCount}
                                    onChange={(e) => handleInlineEdit(idx, 'periodsCount', Number(e.target.value))}
                                    className="w-12 p-1 border border-slate-300 rounded text-[11px] font-bold text-emerald-700 text-center"
                                    title="Số tiết của bài học (periodsCount)"
                                  />
                                </div>
                              </td>

                              {/* Lesson Title & Outcomes */}
                              <td className="py-2.5 px-3 align-top space-y-1.5">
                                <input
                                  type="text"
                                  value={row.lessonTitle}
                                  onChange={(e) => handleInlineEdit(idx, 'lessonTitle', e.target.value)}
                                  className="w-full p-1.5 border border-slate-300 rounded font-bold text-slate-900 bg-white"
                                  placeholder="Tên bài học"
                                />
                                <textarea
                                  rows={2}
                                  value={row.learningOutcomes || ''}
                                  onChange={(e) => handleInlineEdit(idx, 'learningOutcomes', e.target.value)}
                                  className="w-full p-1.5 border border-slate-300 rounded text-[11px] text-slate-600 bg-slate-50"
                                  placeholder="Yêu cầu cần đạt (YCCĐ)..."
                                />

                                {/* Validation error warnings */}
                                {row.validationErrors && row.validationErrors.length > 0 && (
                                  <div className="p-1.5 bg-rose-50 border border-rose-200 rounded text-[11px] text-rose-800 space-y-0.5">
                                    {row.validationErrors.map((err, errI) => (
                                      <div key={errI} className="flex items-start gap-1">
                                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                        <span>{err}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </td>

                              {/* Adjustments */}
                              <td className="py-2.5 px-3 align-top">
                                <textarea
                                  rows={3}
                                  value={row.adjustments || ''}
                                  onChange={(e) => handleInlineEdit(idx, 'adjustments', e.target.value)}
                                  className="w-full p-1.5 border border-slate-300 rounded text-xs text-slate-700 bg-white"
                                  placeholder="Nội dung điều chỉnh, bổ sung..."
                                />
                              </td>

                              {/* Verbatim Integration Content */}
                              <td className="py-2.5 px-3 align-top space-y-1">
                                <input
                                  type="text"
                                  value={row.integrationType}
                                  onChange={(e) => handleInlineEdit(idx, 'integrationType', e.target.value)}
                                  className="w-full p-1 border border-slate-300 rounded text-[11px] font-bold text-indigo-800 bg-indigo-50/50"
                                  placeholder="Loại tích hợp (NLS, GDĐP, STEM...)"
                                />
                                <textarea
                                  rows={3}
                                  value={row.verbatimIntegrationContent}
                                  onChange={(e) => handleInlineEdit(idx, 'verbatimIntegrationContent', e.target.value)}
                                  className="w-full p-1.5 border border-slate-300 rounded text-xs font-serif bg-emerald-50/30 text-slate-900 leading-relaxed"
                                  placeholder="Nội dung tích hợp nguyên văn..."
                                />
                              </td>

                              {/* Status */}
                              <td className="py-2.5 px-3 align-top whitespace-nowrap">
                                <select
                                  value={row.status}
                                  onChange={(e) => {
                                    const nextStatus = e.target.value as any;
                                    handleInlineEdit(idx, 'status', nextStatus);
                                    handleInlineEdit(idx, 'isApprovedForPlanning', nextStatus === 'approved');
                                  }}
                                  className={`p-1 rounded font-bold text-[11px] border ${
                                    isApproved
                                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                      : isError
                                      ? 'bg-rose-50 text-rose-800 border-rose-300'
                                      : 'bg-amber-50 text-amber-800 border-amber-300'
                                  }`}
                                >
                                  <option value="pending_review">Chờ kiểm tra</option>
                                  <option value="approved">Đã phê duyệt</option>
                                  <option value="has_errors">Có lỗi</option>
                                </select>
                              </td>

                              {/* Quick Approve Single Row */}
                              <td className="py-2.5 px-2 align-top text-right">
                                {!isApproved ? (
                                  <button
                                    type="button"
                                    onClick={() => handleApproveRecord(row)}
                                    className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold cursor-pointer"
                                    title="Phê duyệt riêng bài này"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                ) : (
                                  <span className="text-emerald-600 font-bold text-xs">✓ Đã duyệt</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Bottom Navigation Shortcut */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <div className="text-xs text-slate-500">
                    Sau khi phê duyệt, toàn bộ dữ liệu sẽ tự động đồng bộ vào <strong>Bộ lọc Tra cứu liên hoàn</strong> và phân hệ <strong>Soạn giáo án CV 2345</strong>.
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveSubTab('qc')}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 flex items-center gap-1.5 cursor-pointer"
                  >
                    Xem toàn bộ trong Tab Kiểm soát chất lượng (QC) <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: XỬ LÝ TRÙNG LẶP */}
      {/* ========================================================================= */}
      {activeSubTab === 'duplicates' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Copy className="w-5 h-5 text-amber-600" />
              VI. Xử lý Trùng lặp & Đối chiếu Nguồn Tài liệu
            </h2>
            <p className="text-xs text-slate-500">
              Quy định nghiêm ngặt: Nếu một bài có cùng nội dung tích hợp xuất hiện ở nhiều tài liệu, ứng dụng phải đối chiếu song song, giữ nguyên thông tin nguồn của từng bên và cảnh báo trùng lặp. Tuyệt đối không tự ý hợp nhất hoặc loại bỏ nội dung khác nhau.
            </p>
          </div>

          {(!duplicates || duplicates.length === 0) ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center text-xs text-emerald-800">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <div className="font-bold text-sm">Hiện không có xung đột trùng lặp nào!</div>
              <p className="text-emerald-700 mt-1">
                Tất cả bản ghi trong cơ sở dữ liệu đều có nguồn gốc phân minh và độc lập.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {(duplicates || []).map((group, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-amber-300 shadow-xs p-5 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div>
                      <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded uppercase">
                        Cảnh báo trùng lặp ({group.duplicates?.length || 0} bản ghi)
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                        Lớp {group.grade} • Môn {group.subject}: {group.lessonTitle}
                      </h3>
                    </div>
                  </div>

                  {/* Side-by-side comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(group.duplicates || []).map((rec: Appendix2Record, rIdx: number) => (
                      <div
                        key={rec.id}
                        className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-blue-900">
                            Nguồn #{rIdx + 1}: {rec.documentName}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">{rec.id}</span>
                        </div>
                        <div className="text-[11px] text-slate-600">
                          Vị trí: <strong>{rec.sourceLocation}</strong> • Năm học: <strong>{rec.schoolYear}</strong>
                        </div>
                        <div className="text-[11px] text-slate-600">
                          Số tiết bài: <strong>{rec.periodsCount} tiết</strong> • Tiết thứ: <strong>{rec.periodNumber}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">
                            Nội dung tích hợp nguyên văn:
                          </span>
                          <p className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-800 font-serif leading-relaxed mt-1">
                            "{rec.verbatimIntegrationContent}"
                          </p>
                        </div>
                        <div className="pt-2 flex items-center justify-between text-[11px]">
                          <span
                            className={`font-bold ${
                              rec.status === 'approved' ? 'text-emerald-700' : 'text-amber-700'
                            }`}
                          >
                            Trạng thái: {rec.status}
                          </span>
                          <button
                            onClick={() => setViewingRecord(rec)}
                            className="text-blue-600 font-semibold hover:underline cursor-pointer"
                          >
                            Xem chi tiết &gt;
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-amber-50 rounded-xl text-xs text-amber-900">
                    <strong>Ghi chú quy chuẩn:</strong> Cả hai bản ghi đều được lưu trữ đầy đủ trong cơ sở dữ liệu. Khi giáo viên soạn giáo án cho bài học này, hệ thống sẽ cho phép lựa chọn nguồn tích hợp phù hợp hoặc tham khảo cả hai mà không làm mất tính toàn vẹn của dữ liệu gốc.
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: DANH MỤC 13 NHÓM TÀI LIỆU CHUYÊN MÔN */}
      {/* ========================================================================= */}
      {activeSubTab === 'categories' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              I. Danh mục 13 Nhóm Tài liệu Chuyên môn Chuẩn mực
            </h2>
            <p className="text-xs text-slate-500">
              Phân loại văn bản pháp lý, chương trình, tài liệu giáo dục địa phương Đồng Nai, QPAN, môi trường, AI, STEM và Thông tư 27.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const docCount = documents.filter((d) => d.category === cat.code).length;
              return (
                <div
                  key={cat.code}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${cat.badgeColor}`}>
                        Nhóm #{cat.order}
                      </span>
                      <span className="text-xs font-bold text-blue-600">{docCount} tài liệu</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{cat.name}</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{cat.description}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedCategory(cat.code);
                        setActiveSubTab('qc');
                        showFeedback('info', `Đang xem các tài liệu thuộc nhóm: ${cat.name}`);
                      }}
                      className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer flex items-center gap-1"
                    >
                      Duyệt tài liệu nhóm này <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: NHẬT KÝ SỬA ĐỔI & KHÔI PHỤC (AUDIT LOG & ROLLBACK) */}
      {/* ========================================================================= */}
      {activeSubTab === 'history' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Undo2 className="w-5 h-5 text-indigo-600" />
              VII. Lưu trữ & Khôi phục (Audit History & Rollback)
            </h2>
            <p className="text-xs text-slate-500">
              Mọi lần chỉnh sửa, trích xuất, phê duyệt hoặc phát hiện lỗi đều được ghi nhận có danh tính và mốc thời gian. Quản trị viên có thể hoàn tác (Rollback) bất cứ lúc nào.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-3 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700">
              Nhật ký lịch sử chỉnh sửa ({history.length} sự kiện)
            </div>
            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
              {history.map((h) => (
                <div key={h.id} className="p-4 hover:bg-slate-50 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          h.action === 'approve'
                            ? 'bg-emerald-100 text-emerald-800'
                            : h.action === 'flag_error'
                            ? 'bg-rose-100 text-rose-800'
                            : h.action === 'rollback'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {h.action}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{h.summary}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-3">
                      <span>Người thực hiện: <strong>{h.userName}</strong> ({h.userRole})</span>
                      <span>• Mốc thời gian: {new Date(h.timestamp).toLocaleString('vi-VN')}</span>
                      <span>• Bản ghi: <code className="text-slate-600">{h.recordId}</code></span>
                    </div>
                  </div>

                  {h.previousState && userRole === 'admin' && (
                    <button
                      onClick={() => handleRollback(h.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-purple-100 text-slate-700 hover:text-purple-900 border border-slate-300 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                    >
                      <Undo2 className="w-3.5 h-3.5" />
                      Khôi phục
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: XEM CHI TIẾT 17 TRƯỜNG PHỤ LỤC 2 */}
      {/* ========================================================================= */}
      {viewingRecord && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-600">
                  Bản ghi chi tiết 17 trường quy định
                </span>
                <h3 className="text-lg font-bold text-slate-900">{viewingRecord.lessonTitle}</h3>
              </div>
              <button
                onClick={() => setViewingRecord(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-400 block text-[11px]">1. Khối lớp:</span>
                <strong className="text-slate-800">Lớp {viewingRecord.grade}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">2. Môn học:</span>
                <strong className="text-slate-800">{viewingRecord.subject}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">3. Bộ sách:</span>
                <strong className="text-slate-800">{viewingRecord.textbook}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">4. Năm học:</span>
                <strong className="text-slate-800">{viewingRecord.schoolYear}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">5. Tuần học:</span>
                <strong className="text-blue-700 font-bold">Tuần {viewingRecord.week}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">6. Tháng:</span>
                <strong className="text-slate-800">{viewingRecord.month || 'Chưa ghi'}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">7. Chủ đề / Mạch:</span>
                <strong className="text-slate-800">{viewingRecord.theme}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">8. Tên bài học:</span>
                <strong className="text-slate-900">{viewingRecord.lessonTitle}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">9. Tiết học (Thứ tự):</span>
                <strong className="text-blue-700 font-bold">Tiết {viewingRecord.periodNumber}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">10. Số tiết của bài:</span>
                <strong className="text-emerald-700 font-bold">{viewingRecord.periodsCount} tiết</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">13. Loại tích hợp:</span>
                <strong className="text-indigo-700 font-bold">{viewingRecord.integrationType}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">15. Vị trí tích hợp:</span>
                <strong className="text-slate-800">{viewingRecord.integrationPlacement || 'Hoạt động dạy học'}</strong>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-700 block mb-1">
                11. Yêu cầu cần đạt (YCCĐ):
              </span>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800">
                {viewingRecord.learningOutcomes || 'Không có trong bảng gốc'}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-700 block mb-1">
                12. Nội dung điều chỉnh, bổ sung:
              </span>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800">
                {viewingRecord.adjustments || 'Không có điều chỉnh'}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-800 block mb-1">
                14. Nội dung tích hợp nguyên văn:
              </span>
              <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-slate-900 font-serif leading-relaxed">
                "{viewingRecord.verbatimIntegrationContent}"
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">16. Ghi chú:</span>
                <p className="p-2 bg-slate-50 rounded border border-slate-200 text-slate-700">
                  {viewingRecord.notes || 'Không có'}
                </p>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">17. Vị trí nguồn:</span>
                <p className="p-2 bg-slate-50 rounded border border-slate-200 text-slate-700">
                  {viewingRecord.sourceLocation}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                onClick={() => setViewingRecord(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-lg hover:bg-slate-200 cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: CHỈNH SỬA BẢN GHI (DÀNH CHO QUẢN TRỊ VIÊN) */}
      {/* ========================================================================= */}
      {editingRecord && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-600" />
                Quản trị viên: Chỉnh sửa & Khắc phục lỗi bản ghi
              </h3>
              <button
                onClick={() => setEditingRecord(null)}
                className="p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Khối lớp:</label>
                  <select
                    value={editingRecord.grade}
                    onChange={(e) =>
                      setEditingRecord({ ...editingRecord, grade: Number(e.target.value) as GradeLevel })
                    }
                    className="w-full p-2 border border-slate-300 rounded-lg bg-white font-bold"
                  >
                    <option value={1}>Lớp 1</option>
                    <option value={2}>Lớp 2</option>
                    <option value={3}>Lớp 3</option>
                    <option value={4}>Lớp 4</option>
                    <option value={5}>Lớp 5</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Môn học:</label>
                  <select
                    value={editingRecord.subject}
                    onChange={(e) =>
                      setEditingRecord({ ...editingRecord, subject: e.target.value as Subject })
                    }
                    className="w-full p-2 border border-slate-300 rounded-lg bg-white font-bold"
                  >
                    {subjects.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tuần học (1–35):</label>
                  <input
                    type="number"
                    min={1}
                    max={35}
                    value={editingRecord.week}
                    onChange={(e) =>
                      setEditingRecord({ ...editingRecord, week: Number(e.target.value) })
                    }
                    className="w-full p-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Tên bài học:</label>
                <input
                  type="text"
                  value={editingRecord.lessonTitle}
                  onChange={(e) =>
                    setEditingRecord({ ...editingRecord, lessonTitle: e.target.value })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Tiết học (Số thứ tự tiết):
                  </label>
                  <input
                    type="number"
                    value={editingRecord.periodNumber}
                    onChange={(e) =>
                      setEditingRecord({ ...editingRecord, periodNumber: Number(e.target.value) })
                    }
                    className="w-full p-2 border border-slate-300 rounded-lg font-bold text-blue-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Số tiết của bài học (periodsCount):
                  </label>
                  <input
                    type="number"
                    value={editingRecord.periodsCount}
                    onChange={(e) =>
                      setEditingRecord({ ...editingRecord, periodsCount: Number(e.target.value) })
                    }
                    className="w-full p-2 border border-slate-300 rounded-lg font-bold text-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Loại tích hợp:</label>
                <input
                  type="text"
                  value={editingRecord.integrationType}
                  onChange={(e) =>
                    setEditingRecord({ ...editingRecord, integrationType: e.target.value })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nội dung tích hợp nguyên văn:
                </label>
                <textarea
                  rows={3}
                  value={editingRecord.verbatimIntegrationContent}
                  onChange={(e) =>
                    setEditingRecord({ ...editingRecord, verbatimIntegrationContent: e.target.value })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg font-serif"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Trạng thái phê duyệt:</label>
                <select
                  value={editingRecord.status}
                  onChange={(e) =>
                    setEditingRecord({
                      ...editingRecord,
                      status: e.target.value as any,
                      isApprovedForPlanning: e.target.value === 'approved',
                    })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg font-bold"
                >
                  <option value="pending_review">Chờ kiểm tra</option>
                  <option value="approved">Đã phê duyệt (Cho phép đưa vào soạn giáo án)</option>
                  <option value="has_errors">Có lỗi cần xử lý (Khóa khỏi giáo án)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => setEditingRecord(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-lg hover:bg-slate-200 cursor-pointer"
              >
                Hủy
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-5 py-2 bg-blue-600 text-white font-bold text-xs rounded-lg hover:bg-blue-700 cursor-pointer shadow-md"
              >
                Lưu thay đổi & Cập nhật
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Role PIN Verification Modal */}
      {isAdminAuthModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                  <KeyRound className="w-4 h-4" />
                </div>
                Xác thực Quyền Quản trị viên
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsAdminAuthModalOpen(false);
                  setAdminAuthError(null);
                }}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Các tính năng Phê duyệt kế hoạch bài dạy, chỉnh sửa dữ liệu gốc và xóa tệp yêu cầu quyền <strong>Quản trị viên Chuyên môn</strong> theo đúng quy định phân quyền.
            </p>

            <form onSubmit={handleVerifyAdminRole} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mã PIN / Mật khẩu Quản trị:
                </label>
                <input
                  type="password"
                  value={adminPasskeyInput}
                  onChange={(e) => setAdminPasskeyInput(e.target.value)}
                  placeholder="Nhập mã PIN quản trị..."
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-mono focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                  autoFocus
                />
                <div className="mt-1.5 p-2 bg-amber-50 rounded-lg border border-amber-200 text-[11px] text-amber-900 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    Gợi ý quyền quản trị thử nghiệm hệ thống: <code className="font-bold text-amber-950 bg-amber-200/60 px-1 py-0.2 rounded">edunls@2025</code>
                  </span>
                </div>
              </div>

              {adminAuthError && (
                <div className="p-3 bg-rose-50 text-rose-800 text-xs rounded-xl border border-rose-200 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{adminAuthError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAdminAuthModalOpen(false);
                    setAdminAuthError(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={isAdminVerifying || !adminPasskeyInput}
                  className="px-5 py-2 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-600 text-slate-950 cursor-pointer shadow-md flex items-center gap-1.5"
                >
                  {isAdminVerifying ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                  Xác nhận Quản trị viên
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
