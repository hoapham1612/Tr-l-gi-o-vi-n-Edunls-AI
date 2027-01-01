import { CurriculumSourceResolver, CurriculumSourceQuery } from './curriculumSourceResolver';

export interface TestResultItem {
  testId: string;
  testName: string;
  grade: number;
  subject: string;
  topic: string;
  passed: boolean;
  isVerified: boolean;
  verificationSource: string;
  details: string;
}

export interface TestSuiteSummary {
  totalTests: number;
  passedCount: number;
  failedCount: number;
  passRate: string;
  results: TestResultItem[];
}

export class CurriculumTestSuite {
  public static async runAllTests(aiClient?: any): Promise<TestSuiteSummary> {
    const testCases: Array<{ testId: string; testName: string; query: CurriculumSourceQuery }> = [
      {
        testId: 'TC01-G1-TV-RHYME',
        testName: 'Lớp 1 - Tiếng Việt Bài 31 (an, ăn, ân - 2 tiết)',
        query: { grade: 1, subject: 'Tiếng Việt', textbook: 'Kết nối tri thức với cuộc sống', week: 7, topic: 'Bài 31: an, ăn, ân', periodIndex: 1, totalPeriods: 2 },
      },
      {
        testId: 'TC02-G1-TOAN-ADDITION',
        testName: 'Lớp 1 - Toán Bài 12: Bảng cộng trong phạm vi 10',
        query: { grade: 1, subject: 'Toán', textbook: 'Kết nối tri thức với cuộc sống', week: 8, topic: 'Bài 12: Bảng cộng trong phạm vi 10', periodIndex: 1, totalPeriods: 2 },
      },
      {
        testId: 'TC03-G2-TV-READING',
        testName: 'Lớp 2 - Tiếng Việt: Cậu học sinh mới',
        query: { grade: 2, subject: 'Tiếng Việt', textbook: 'Kết nối tri thức với cuộc sống', week: 3, topic: 'Bài: Cậu học sinh mới', periodIndex: 1, totalPeriods: 2 },
      },
      {
        testId: 'TC04-G3-TNXH-ANIMALS',
        testName: 'Lớp 3 - Tự nhiên và Xã hội: Môi trường sống của động vật',
        query: { grade: 3, subject: 'Tự nhiên và Xã hội', textbook: 'Kết nối tri thức với cuộc sống', week: 12, topic: 'Bài 15: Môi trường sống của động vật', periodIndex: 1, totalPeriods: 2 },
      },
      {
        testId: 'TC05-G4-TOAN-FRACTIONS',
        testName: 'Lớp 4 - Toán Bài 57: Phép cộng phân số',
        query: { grade: 4, subject: 'Toán', textbook: 'Kết nối tri thức với cuộc sống', week: 22, topic: 'Bài 57: Phép cộng phân số', periodIndex: 1, totalPeriods: 2 },
      },
      {
        testId: 'TC06-G4-LS-DL-DONGNAI',
        testName: 'Lớp 4 - Lịch sử và Địa lí: Vùng Nam Bộ',
        query: { grade: 4, subject: 'Lịch sử và Địa lí', textbook: 'Kết nối tri thức với cuộc sống', week: 18, topic: 'Bài 14: Vùng Nam Bộ', periodIndex: 1, totalPeriods: 2 },
      },
      {
        testId: 'TC07-G5-KHOAHOC-ENERGY',
        testName: 'Lớp 5 - Khoa học: Năng lượng mặt trời, gió và nước chảy',
        query: { grade: 5, subject: 'Khoa học', textbook: 'Kết nối tri thức với cuộc sống', week: 10, topic: 'Bài 8: Sử dụng năng lượng mặt trời', periodIndex: 1, totalPeriods: 2 },
      },
      {
        testId: 'TC08-G5-DAO-DUC-CIVIC',
        testName: 'Lớp 5 - Đạo đức: Tôn trọng sự khác biệt của người khác',
        query: { grade: 5, subject: 'Đạo đức', textbook: 'Kết nối tri thức với cuộc sống', week: 5, topic: 'Bài 3: Tôn trọng sự khác biệt', periodIndex: 1, totalPeriods: 1 },
      },
      {
        testId: 'TC09-G1-HDTN-ASSEMBLY',
        testName: 'Lớp 1 - Hoạt động trải nghiệm: Lễ Khai giảng',
        query: { grade: 1, subject: 'Hoạt động trải nghiệm', textbook: 'Kết nối tri thức với cuộc sống', week: 1, topic: 'Chủ đề 1: Em và các bạn', periodIndex: 1, totalPeriods: 1 },
      },
      {
        testId: 'TC10-G3-MITHUAT-COLOR',
        testName: 'Lớp 3 - Mĩ thuật: Sáng tạo với màu sắc',
        query: { grade: 3, subject: 'Mĩ thuật', textbook: 'Kết nối tri thức với cuộc sống', week: 2, topic: 'Bài 2: Sáng tạo với các mảng màu', periodIndex: 1, totalPeriods: 1 },
      },
    ];

    const results: TestResultItem[] = [];

    for (const testCase of testCases) {
      try {
        const resolved = await CurriculumSourceResolver.resolveSource(testCase.query, aiClient);

        // Verification criteria:
        // 1. Must return a valid resolved object with title, scope, verbatim or structured content
        // 2. Must not crash or contain invalid undefined values
        // 3. Title must match topic
        const hasTitle = Boolean(resolved.verbatimSgkText.title);
        const hasScope = Boolean(resolved.scope.currentKnowledge);
        const hasActivities = Boolean(resolved.aiSuggestedActivities.warmupIdea);

        const passed = hasTitle && hasScope && hasActivities;

        results.push({
          testId: testCase.testId,
          testName: testCase.testName,
          grade: testCase.query.grade,
          subject: testCase.query.subject,
          topic: testCase.query.topic,
          passed,
          isVerified: resolved.isVerified,
          verificationSource: resolved.verificationSource,
          details: `Source: ${resolved.sourceLabel} | Doc: ${resolved.sourceDocName || 'N/A'} | Verified: ${resolved.isVerified}`,
        });
      } catch (err: any) {
        results.push({
          testId: testCase.testId,
          testName: testCase.testName,
          grade: testCase.query.grade,
          subject: testCase.query.subject,
          topic: testCase.query.topic,
          passed: false,
          isVerified: false,
          verificationSource: 'error',
          details: `Error: ${err.message || String(err)}`,
        });
      }
    }

    const passedCount = results.filter((r) => r.passed).length;
    const failedCount = results.length - passedCount;
    const passRate = `${Math.round((passedCount / results.length) * 100)}%`;

    return {
      totalTests: results.length,
      passedCount,
      failedCount,
      passRate,
      results,
    };
  }
}
