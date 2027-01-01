/**
 * EDUNLS AI - Word / DOCX Export Integrity Guard
 * Cơ chế kiểm tra tính toàn vẹn dữ liệu trước khi xuất Word và ngăn chặn triệt để file Word rỗng.
 */

import { LessonPlan, LessonPlanActivity } from '../types';
import { isTv1RhymeLesson } from './tv1RhymeLessonHelper';
import { normalizeLessonPlanData } from './lessonPlanDataNormalizer';

export interface ActivityIntegrityCheck {
  activityKey: string;
  activityName: string;
  periodIndex: number;
  hasName: boolean;
  hasGoal: boolean;
  hasProcedure: boolean;
  procedureLength: number;
  hasPedagogicalSteps: boolean;
  hasTeacherOrStudentActions: boolean;
  issues: string[];
}

export interface ExportIntegrityAudit {
  canExport: boolean;
  totalPeriods: number;
  totalActivities: number;
  totalQuestions: number;
  totalStudentResponses: number;
  criticalIssues: string[];
  warnings: string[];
  activityChecks: ActivityIntegrityCheck[];
  errorMessage?: string;
}

/**
 * Kiểm tra tính toàn vẹn của một hoạt động
 */
function auditActivity(
  act: LessonPlanActivity | undefined,
  actKey: string,
  actDefaultName: string,
  periodIndex: number
): ActivityIntegrityCheck {
  const issues: string[] = [];
  const name = act?.name || actDefaultName;
  const goal = act?.goal || '';
  const proc = act?.procedure || '';

  const hasName = Boolean(name && name.trim().length > 3);
  const hasGoal = Boolean(goal && goal.trim().length > 5);
  const hasProcedure = Boolean(proc && proc.trim().length >= 35);
  const procedureLength = proc ? proc.trim().length : 0;

  if (!hasName) {
    issues.push(`Hoạt động "${actDefaultName}" (Tiết ${periodIndex}) thiếu tên hoạt động.`);
  }

  if (!hasGoal) {
    issues.push(`Hoạt động "${name}" (Tiết ${periodIndex}) thiếu mục tiêu.`);
  }

  if (!hasProcedure) {
    issues.push(`Hoạt động "${name}" (Tiết ${periodIndex}) bị mất hoàn toàn nội dung "Cách tiến hành".`);
  }

  // Kiểm tra bước tổ chức thực hiện hoặc GV/HS
  const hasPedagogicalSteps =
    /^[a-d]\)\s*(Giao nhiệm vụ|Tổ chức thực hiện|Chia sẻ|Nhận xét)/im.test(proc) ||
    /Giao nhiệm vụ/i.test(proc) ||
    /Tổ chức thực hiện/i.test(proc);

  const hasTeacherOrStudentActions =
    /GV\b|Giáo viên\b|cô giáo\b|thầy giáo\b/i.test(proc) &&
    /HS\b|Học sinh\b/i.test(proc);

  if (hasProcedure && !hasPedagogicalSteps && !hasTeacherOrStudentActions) {
    issues.push(`Hoạt động "${name}" (Tiết ${periodIndex}) thiếu phân định rõ ràng giữa hoạt động của GV và HS.`);
  }

  return {
    activityKey: actKey,
    activityName: name,
    periodIndex,
    hasName,
    hasGoal,
    hasProcedure,
    procedureLength,
    hasPedagogicalSteps,
    hasTeacherOrStudentActions,
    issues,
  };
}

/**
 * Đếm số lượng câu hỏi và câu trả lời trong toàn bộ giáo án
 */
function countQuestionsAndAnswers(plan: LessonPlan): { questions: number; responses: number } {
  let qCount = 0;
  let rCount = 0;

  const inspectText = (text?: string) => {
    if (!text) return;
    const qMatches = text.match(/GV hỏi|\?|Đặt câu hỏi/gi);
    if (qMatches) qCount += qMatches.length;

    const rMatches = text.match(/HS:|HS trả lời|Dạ thưa/gi);
    if (rMatches) rCount += rMatches.length;
  };

  const inspectAct = (act?: LessonPlanActivity) => {
    if (!act) return;
    inspectText(act.procedure);
    inspectText(act.questionsAndAnswers);
  };

  // Inspect root activities
  inspectAct(plan.activities?.warmup);
  inspectAct(plan.activities?.exploration);
  inspectAct(plan.activities?.practice);
  inspectAct(plan.activities?.application);

  // Inspect period activities
  if (plan.periods && plan.periods.length > 0) {
    for (const p of plan.periods) {
      if (Array.isArray(p.orderedActivities) && p.orderedActivities.length > 0) {
        for (const ordAct of p.orderedActivities) {
          inspectAct(ordAct);
        }
      }
      if (p.activities) {
        inspectAct(p.activities.warmup);
        inspectAct(p.activities.exploration);
        inspectAct(p.activities.practice);
        inspectAct(p.activities.application);
      }
    }
  }

  return { questions: qCount, responses: rCount };
}

/**
 * Kiểm định toàn diện chất lượng dữ liệu trước khi cho phép xuất Word / DOCX
 */
export function auditPlanIntegrityForExport(rawPlan: LessonPlan): ExportIntegrityAudit {
  const plan = normalizeLessonPlanData(rawPlan);
  const isTv1 = isTv1RhymeLesson(plan.grade, plan.subject, plan.title, undefined, plan.week);
  const isTv2 = Number(plan.grade) === 2 && String(plan.subject || '').toLowerCase().includes('tiếng việt');
  const isToan2 = Number(plan.grade) === 2 && String(plan.subject || '').toLowerCase().includes('toán');

  const criticalIssues: string[] = [];
  const warnings: string[] = [];
  const activityChecks: ActivityIntegrityCheck[] = [];

  // 1. Kiểm tra thông tin cơ bản
  if (!plan.title || plan.title.trim().length < 4) {
    criticalIssues.push('Kế hoạch bài dạy chưa có tiêu đề bài học.');
  }

  const { questions, responses } = countQuestionsAndAnswers(plan);

  // 2. Kiểm tra các tiết và các hoạt động
  let totalActivities = 0;
  let totalPeriods = 1;

  if (isTv1) {
    totalPeriods = 2;
    // Bài Tiếng Việt 1 Âm vần bắt buộc có đủ Tiết 1 và Tiết 2
    if (!plan.periods || plan.periods.length < 2) {
      criticalIssues.push('Bài học âm/vần Tiếng Việt 1 bắt buộc có đủ 2 tiết (Tiết 1 và Tiết 2).');
    }

    const p1 = plan.periods?.[0];
    const p2 = plan.periods?.[1];

    const t1Act1 = auditActivity(p1?.activities?.warmup || plan.activities?.warmup, 'warmup', 'Hoạt động Mở đầu', 1);
    const t1Act2 = auditActivity(p1?.activities?.exploration || plan.activities?.exploration, 'exploration', 'Hoạt động Hình thành kiến thức mới', 1);
    const t1Act3 = auditActivity(p1?.activities?.practice || plan.activities?.practice, 'practice', 'Hoạt động Luyện tập, thực hành', 1);

    const t2Act1 = auditActivity(p2?.activities?.warmup, 'warmup', 'Hoạt động Khởi động/kết nối', 2);
    const t2Act2 = auditActivity(p2?.activities?.practice, 'practice', 'Hoạt động Luyện tập, thực hành (Viết & Đọc)', 2);
    const t2Act3 = auditActivity(p2?.activities?.application, 'application', 'Hoạt động Vận dụng', 2);

    activityChecks.push(t1Act1, t1Act2, t1Act3, t2Act1, t2Act2, t2Act3);
    totalActivities = 6;

    // Kiểm tra từng hoạt động của Tiết 1
    if (!t1Act1.hasProcedure) criticalIssues.push('Tiết 1: Hoạt động Mở đầu bị thiếu nội dung Cách tiến hành.');
    if (!t1Act2.hasProcedure) criticalIssues.push('Tiết 1: Hoạt động Hình thành kiến thức mới bị thiếu nội dung Cách tiến hành.');
    if (!t1Act3.hasProcedure) criticalIssues.push('Tiết 1: Hoạt động Luyện tập, thực hành bị thiếu nội dung Cách tiến hành.');

    // Kiểm tra từng hoạt động của Tiết 2
    if (!t2Act1.hasProcedure) criticalIssues.push('Tiết 2: Hoạt động Khởi động/kết nối bị thiếu nội dung Cách tiến hành.');
    if (!t2Act2.hasProcedure) criticalIssues.push('Tiết 2: Hoạt động Luyện tập, thực hành bị thiếu nội dung Cách tiến hành.');
    if (!t2Act3.hasProcedure) criticalIssues.push('Tiết 2: Hoạt động Vận dụng bị thiếu nội dung Cách tiến hành.');
  } else if (plan.periods && plan.periods.length > 0) {
    totalPeriods = plan.periods.length;
    plan.periods.forEach((p, idx) => {
      const pIdx = p.periodIndex || idx + 1;
      if ((isTv2 || isToan2) && Array.isArray(p.orderedActivities) && p.orderedActivities.length > 0) {
        if (isTv2 && p.orderedActivities.length < 2) {
          criticalIssues.push(
            `Tiết ${pIdx}: Chỉ có ${p.orderedActivities.length} thẻ hoạt động (nguy cơ dồn toàn bộ giáo án vào 1 hoạt động).`
          );
        }
        let tv2PeriodMinutesSum = 0;
        p.orderedActivities.forEach((ordAct, oIdx) => {
          const chk = auditActivity(ordAct, `ord-${oIdx}`, ordAct.name || `Hoạt động ${oIdx + 1}`, pIdx);
          activityChecks.push(chk);
          totalActivities += 1;
          if (!chk.hasProcedure) {
            criticalIssues.push(`Tiết ${pIdx}: ${ordAct.name || `Hoạt động ${oIdx + 1}`} thiếu nội dung Cách tiến hành.`);
          }
          if (isTv2) {
            const procText = String(ordAct.procedure || '');
            const actTitle = ordAct.name || `Hoạt động ${oIdx + 1}`;
            if (/I\.\s*YÊU\s*CẦU\s*CẦN\s*ĐẠT|II\.\s*ĐỒ\s*DÙNG\s*DẠY\s*HỌC|III\.\s*HOẠT\s*ĐỘNG\s*DẠY\s*HỌC|IV\.\s*ĐIỀU\s*CHỈNH/i.test(procText)) {
              criticalIssues.push(`Tiết ${pIdx}: ${actTitle} bị lẫn tiêu đề khung giáo án (I/II/III/IV) vào bên trong Cách tiến hành.`);
            }
            if ((pIdx === 1 && /(?:^|\n)\s*TIẾT\s*2\b/i.test(procText)) || (pIdx >= 2 && /(?:^|\n)\s*TIẾT\s*1\b/i.test(procText))) {
              criticalIssues.push(`Tiết ${pIdx}: ${actTitle} bị trộn lẫn nội dung của tiết học khác.`);
            }
            if (!/(?:-|\+)\s*GV\s*chốt\s*:/i.test(procText)) {
              warnings.push(`Tiết ${pIdx}: ${actTitle} chưa có dòng "- GV chốt: ...".`);
            }
            if (/HS\s*dự\s*kiến\s*:/i.test(procText)) {
              warnings.push(`Tiết ${pIdx}: ${actTitle} còn cụm từ "HS dự kiến:" chưa chuẩn hóa.`);
            }
            const tMatch = String(ordAct.time || '').match(/(\d+)/);
            const mins = tMatch ? Number(tMatch[1]) : 0;
            tv2PeriodMinutesSum += mins;
            if (p.orderedActivities!.length >= 2 && mins >= 30) {
              criticalIssues.push(`Tiết ${pIdx}: ${actTitle} bị gán thời lượng "${ordAct.time}" (>= 30 phút cho 1 hoạt động lẻ).`);
            }
          }
        });
        if (isTv2 && p.orderedActivities.length >= 2 && tv2PeriodMinutesSum !== 35) {
          warnings.push(`Tiết ${pIdx}: Tổng thời gian các hoạt động đang là ${tv2PeriodMinutesSum} phút (chuẩn 35 phút).`);
        }
      } else if (p.activities) {
        const hasExploration = Boolean(p.activities.exploration && (p.activities.exploration.procedure || '').trim().length > 0);
        const hasApplication = Boolean(p.activities.application && (p.activities.application.procedure || '').trim().length > 0);
        const allowOmitApplication = (isTv2 || isToan2) && !hasApplication;
        const a1 = auditActivity(p.activities.warmup, 'warmup', 'Hoạt động Khởi động', pIdx);
        const a3 = auditActivity(p.activities.practice, 'practice', 'Hoạt động Luyện tập', pIdx);
        const a4 = auditActivity(p.activities.application, 'application', 'Hoạt động Vận dụng', pIdx);

        activityChecks.push(a1);
        totalActivities += 1;
        if (!a1.hasProcedure) criticalIssues.push(`Tiết ${pIdx}: Hoạt động 1 (Khởi động) thiếu Cách tiến hành.`);

        if (hasExploration) {
          const a2 = auditActivity(p.activities.exploration, 'exploration', 'Hoạt động Khám phá', pIdx);
          activityChecks.push(a2);
          totalActivities += 1;
          if (!a2.hasProcedure) criticalIssues.push(`Tiết ${pIdx}: Hoạt động 2 (Khám phá) thiếu Cách tiến hành.`);
        }

        activityChecks.push(a3);
        totalActivities += 1;
        if (!a3.hasProcedure) criticalIssues.push(`Tiết ${pIdx}: Hoạt động Luyện tập thiếu Cách tiến hành.`);

        if (!allowOmitApplication) {
          activityChecks.push(a4);
          totalActivities += 1;
          if (!a4.hasProcedure) criticalIssues.push(`Tiết ${pIdx}: Hoạt động Vận dụng thiếu Cách tiến hành.`);
        }
      }
    });
  } else {
    // Kế hoạch 1 tiết
    const hasExploration = Boolean(plan.activities.exploration && (plan.activities.exploration.procedure || '').trim().length > 0);
    const hasApplication = Boolean(plan.activities.application && (plan.activities.application.procedure || '').trim().length > 0);
    const allowOmitApplication = (isTv2 || isToan2) && !hasApplication;
    const a1 = auditActivity(plan.activities.warmup, 'warmup', 'Hoạt động 1: Khởi động', 1);
    const a3 = auditActivity(plan.activities.practice, 'practice', 'Hoạt động Luyện tập', 1);
    const a4 = auditActivity(plan.activities.application, 'application', 'Hoạt động Vận dụng', 1);

    activityChecks.push(a1);
    totalActivities = 1;
    if (!a1.hasProcedure) criticalIssues.push('Hoạt động 1 (Khởi động) thiếu nội dung Cách tiến hành.');

    if (hasExploration) {
      const a2 = auditActivity(plan.activities.exploration, 'exploration', 'Hoạt động 2: Khám phá', 1);
      activityChecks.push(a2);
      totalActivities += 1;
      if (!a2.hasProcedure) criticalIssues.push('Hoạt động 2 (Khám phá) thiếu nội dung Cách tiến hành.');
    }

    activityChecks.push(a3);
    totalActivities += 1;
    if (!a3.hasProcedure) criticalIssues.push('Hoạt động Luyện tập thiếu nội dung Cách tiến hành.');

    if (!allowOmitApplication) {
      activityChecks.push(a4);
      totalActivities += 1;
      if (!a4.hasProcedure) criticalIssues.push('Hoạt động Vận dụng thiếu nội dung Cách tiến hành.');
    }
  }

  const canExport = criticalIssues.length === 0;
  const errorMessage = !canExport
    ? 'Không thể xuất Word vì phát hiện nội dung hoạt động bị thiếu. Hệ thống đang kiểm tra dữ liệu để tránh tạo file không đầy đủ.'
    : undefined;

  return {
    canExport,
    totalPeriods,
    totalActivities,
    totalQuestions: questions,
    totalStudentResponses: responses,
    criticalIssues,
    warnings,
    activityChecks,
    errorMessage,
  };
}
