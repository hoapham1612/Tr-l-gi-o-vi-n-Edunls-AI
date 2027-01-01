/**
 * EDUNLS AI - AI Service Client Layer
 * Handles communication with backend server-side Gemini endpoints.
 * Provides explicit error messages without silent mock fallbacks.
 */

import { deepNormalizeLessonPlan, normalizeVietnameseText } from '../utils/vietnameseTypography';
import { DifferentiatedQuestionsGroup, RealLifeConnection } from '../types';
import { safeApiFetch } from './safeFetch';
import {
  reviewCopyrightCompliance,
  type CopyrightProductType,
  type CopyrightReviewInput,
  type CopyrightReviewReport,
} from '../utils/copyrightCompliance';

export interface AiHealthStatus {
  ok: boolean;
  model?: string;
  latencyMs?: number;
  error?: string;
}

export interface StructuredPeriodResponse {
  periodIndex: number;
  periodPPCT?: number | string;
  periodTitle: string;
  duration?: string;
  focusContent?: string;

  specializedCompetence?: string[];
  generalCompetence?: string[];
  qualities?: string[];
  teacherEquipment?: string[];
  studentEquipment?: string[];

  warmupGoal?: string;
  warmupTime?: string;
  warmupProcedure: string;
  warmupTeacherActions?: string;
  warmupStudentActions?: string;
  warmupQA?: string;
  warmupAssessment?: string;
  warmupExpectedOutput?: string;

  explorationGoal?: string;
  explorationTime?: string;
  explorationProcedure: string;
  explorationTeacherActions?: string;
  explorationStudentActions?: string;
  explorationQA?: string;
  explorationAssessment?: string;
  explorationExpectedOutput?: string;
  explorationDifferentiatedQA?: DifferentiatedQuestionsGroup;
  explorationSupport?: string;

  practiceGoal?: string;
  practiceTime?: string;
  practiceProcedure: string;
  practiceTeacherActions?: string;
  practiceStudentActions?: string;
  practiceQA?: string;
  practiceDifferentiatedQA?: DifferentiatedQuestionsGroup;
  practiceSupport?: string;
  practiceAssessment?: string;
  practiceExpectedOutput?: string;

  applicationGoal?: string;
  applicationTime?: string;
  applicationProcedure: string;
  applicationTeacherActions?: string;
  applicationStudentActions?: string;
  applicationQA?: string;
  applicationAssessment?: string;
  applicationExpectedOutput?: string;

  realLifeConnection?: RealLifeConnection;
  digitalIntegration?: string;
  reflection?: string;
}

export interface StructuredPlanResponse {
  title: string;
  totalPeriods?: number;
  currentPeriodIndex?: number;
  periodPPCT?: number | string;
  scopeMode?: 'single_period' | 'selected_periods' | 'all_periods';

  specializedCompetence?: string[];
  generalCompetence?: string[];
  qualities?: string[];
  teacherEquipment?: string[];
  studentEquipment?: string[];

  warmupGoal?: string;
  warmupTime?: string;
  warmupProcedure?: string;
  warmupTeacherActions?: string;
  warmupStudentActions?: string;
  warmupQA?: string;
  warmupAssessment?: string;
  warmupExpectedOutput?: string;

  explorationGoal?: string;
  explorationTime?: string;
  explorationProcedure?: string;
  explorationTeacherActions?: string;
  explorationStudentActions?: string;
  explorationQA?: string;
  explorationAssessment?: string;
  explorationExpectedOutput?: string;
  explorationDifferentiatedQA?: DifferentiatedQuestionsGroup;
  explorationSupport?: string;

  practiceGoal?: string;
  practiceTime?: string;
  practiceProcedure?: string;
  practiceTeacherActions?: string;
  practiceStudentActions?: string;
  practiceQA?: string;
  practiceDifferentiatedQA?: DifferentiatedQuestionsGroup;
  practiceSupport?: string;
  practiceAssessment?: string;
  practiceExpectedOutput?: string;

  applicationGoal?: string;
  applicationTime?: string;
  applicationProcedure?: string;
  applicationTeacherActions?: string;
  applicationStudentActions?: string;
  applicationQA?: string;
  applicationAssessment?: string;
  applicationExpectedOutput?: string;

  realLifeConnection?: RealLifeConnection;
  digitalIntegration?: string;
  reflection?: string;

  // Danh sách các tiết khi soạn toàn bài hoặc một số tiết
  periods?: StructuredPeriodResponse[];
}

export interface AuditResponse {
  score: number;
  verdict: string;
  passedPoints: string[];
  improvements: {
    issue: string;
    suggestion: string;
    severity: 'high' | 'medium' | 'low';
  }[];
  copyrightReview?: CopyrightReviewReport;
}

export const aiService = {
  /**
   * Check real-time AI connectivity and latency
   */
  async checkHealth(): Promise<AiHealthStatus> {
    try {
      const data = await safeApiFetch<any>('/api/health-check-ai', {
        method: 'GET',
        retries: 1,
        timeoutMs: 15000,
      });

      return {
        ok: Boolean(data.ok),
        model: data.model,
        latencyMs: data.latencyMs,
      };
    } catch (err: any) {
      return { ok: false, error: err.message || 'Không thể kết nối đến máy chủ AI' };
    }
  },

  /**
   * General text generation
   */
  async generateText(
    prompt: string,
    systemInstruction?: string,
    options?: {
      productType?: CopyrightProductType;
      isPublicShare?: boolean;
      title?: string;
      officialSourceUrls?: string[];
      imageBase64?: string;
    }
  ): Promise<{ text: string; modelUsed: string; copyrightReview?: CopyrightReviewReport }> {
    const data = await safeApiFetch<any>('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        systemInstruction,
        ...(options || {}),
      }),
      retries: 2,
      timeoutMs: 60000,
    });

    if (!data.text) {
      throw new Error('Dịch vụ AI không trả về nội dung');
    }

    return data;
  },

  /**
   * Structured CV 2345 Lesson Plan generation with multi-period capabilities
   */
  async generateLessonPlan(params: {
    subject: string;
    grade: number;
    topic: string;
    textbook: string;
    duration: string;
    schoolYear?: string;
    schoolName?: string;
    schoolProfile?: string;
    week?: number;
    periodNumber?: number;
    totalPeriods?: number;
    currentPeriodIndex?: number;
    periodPPCT?: number | string;
    scopeMode?: 'single_period' | 'selected_periods' | 'all_periods';
    selectedPeriodIndices?: number[];
    periodListMeta?: any[];
    integrationTargetPeriods?: 'all' | 'period_1' | 'period_2' | number[];
    subjectTemplate?: string;
    integrationMode?: 'auto_plan' | 'teacher_request' | 'ai_suggest';
    integrationType?: string;
    integrationContent?: string;
    notes?: string;
    chatbotInstructions?: string[];
    customPromptRules?: string;
    chatbotOperations?: any[];
    sgkFacts?: any;
    volume?: string;
    hdtnType?: string;
    activityType?: string;
  }): Promise<{ plan: StructuredPlanResponse; modelUsed: string; copyrightReview?: CopyrightReviewReport }> {
    const data = await safeApiFetch<any>('/api/ai/generate-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      retries: 2,
      retryDelayMs: 1500,
      timeoutMs: 90000,
    });

    if (!data.plan) {
      throw new Error('Dữ liệu giáo án trả về từ AI không đúng cấu trúc');
    }

    return {
      plan: deepNormalizeLessonPlan(data.plan),
      modelUsed: data.modelUsed,
      copyrightReview: data.copyrightReview,
    };
  },

  /**
   * Rewrite a single activity within the lesson plan
   */
  async rewriteActivity(params: {
    subject: string;
    grade: number;
    topic: string;
    textbook: string;
    activityKey: 'warmup' | 'exploration' | 'practice' | 'application';
    activityName: string;
    currentGoal?: string;
    currentProcedure?: string;
    userPrompt?: string;
    currentPeriodIndex?: number;
    activityIndex?: number;
    periodTitle?: string;
    siblingActivitiesSummary?: string;
    targetTime?: string;
    hdtnType?: string;
    hasHsktRequest?: boolean;
  }): Promise<{ activity: any; modelUsed: string; copyrightReview?: CopyrightReviewReport }> {
    const data = await safeApiFetch<any>('/api/ai/rewrite-activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      retries: 2,
      timeoutMs: 60000,
    });

    if (!data.activity) {
      throw new Error('Dữ liệu hoạt động trả về không hợp lệ');
    }

    return {
      activity: deepNormalizeLessonPlan(data.activity),
      modelUsed: data.modelUsed,
      copyrightReview: data.copyrightReview,
    };
  },

  /**
   * Structured Document Audit according to CV 2345 + Copyright & IP Compliance
   */
  async auditDocument(
    docContent: string,
    options?: { productType?: CopyrightProductType; isPublicShare?: boolean }
  ): Promise<{ audit: AuditResponse; copyrightReview?: CopyrightReviewReport; modelUsed: string }> {
    const data = await safeApiFetch<any>('/api/ai/audit-document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ docContent, ...(options || {}) }),
      retries: 1,
      timeoutMs: 45000,
    });

    if (!data.audit) {
      throw new Error('Dữ liệu rà soát trả về không hợp lệ');
    }

    const copyrightReview: CopyrightReviewReport =
      data.copyrightReview ||
      reviewCopyrightCompliance({
        productType: options?.productType || 'lesson_plan',
        outputText: docContent,
        isPublicShare: Boolean(options?.isPublicShare),
      });

    return {
      ...data,
      audit: {
        ...data.audit,
        copyrightReview,
      },
      copyrightReview,
    };
  },

  /**
   * Vision analysis of textbook photo
   */
  async analyzeTextbookImage(
    imageBase64: string,
    prompt?: string
  ): Promise<{ text: string; modelUsed: string; copyrightReview?: CopyrightReviewReport }> {
    const data = await safeApiFetch<any>('/api/ai/analyze-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64, prompt }),
      retries: 1,
      timeoutMs: 60000,
    });

    if (!data.text) {
      throw new Error('AI Vision không trả về văn bản nhận diện');
    }

    return data;
  },

  /**
   * Rút gọn Kế hoạch bài dạy chuẩn 4 trang A4 theo Công văn 2345/BGDĐT-GDTH
   */
  async condenseLessonPlanTo4Pages(
    plan: any
  ): Promise<{ plan: any; modelUsed: string; message: string; copyrightReview?: CopyrightReviewReport }> {
    const data = await safeApiFetch<any>('/api/ai/condense-plan-4pages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan }),
      retries: 2,
      timeoutMs: 60000,
    });

    if (!data.plan) {
      throw new Error('Dữ liệu trả về không hợp lệ');
    }

    return {
      plan: deepNormalizeLessonPlan(data.plan),
      modelUsed: data.modelUsed || 'gemini-3.1-flash-lite',
      message: data.message || 'Đã rút gọn thành công',
      copyrightReview: data.copyrightReview,
    };
  },

  async getCopyrightPolicy(): Promise<any> {
    return safeApiFetch<any>('/api/edunls/copyright-policy', {
      method: 'GET',
      retries: 1,
      timeoutMs: 15000,
    });
  },

  async reviewCopyright(input: CopyrightReviewInput): Promise<CopyrightReviewReport> {
    try {
      const data = await safeApiFetch<any>('/api/edunls/copyright-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
        retries: 1,
        timeoutMs: 15000,
      });
      if (data?.copyrightReview) return data.copyrightReview;
    } catch {
      // Fallback to exact deterministic local review if offline
    }
    return reviewCopyrightCompliance(input);
  },
};

