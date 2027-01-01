/**
 * BÀI KIỂM THỬ HỒI QUY & KIỂM ĐỊNH ĐỊNH DẠNG EDUNLS AI
 */

import { isTv1RhymeLesson } from '../server/tv1RhymeLessonTemplate';
import { auditLessonPlan, TV1_RHYME_PHONEME_RULES } from '../src/utils/tv1LessonPlanAuditor';
import { buildTv1RhymeLessonWordHtml } from '../src/utils/tv1RhymeLessonHelper';

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean, testName: string, details?: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ [PASS] ${testName}`);
  } else {
    failedTests++;
    console.error(`  ✕ [FAIL] ${testName}`);
    if (details) console.error(`    -> Chi tiết: ${details}`);
  }
}

console.log('--- NHÓM 1: KIỂM THỬ KIẾN THỨC ÂM, VẦN, TIẾNG ---');

const ruleOm = TV1_RHYME_PHONEME_RULES['om'];
const ruleOmHat = TV1_RHYME_PHONEME_RULES['ôm'];
const ruleOmBreve = TV1_RHYME_PHONEME_RULES['ơm'];

assert(ruleOm.nucleus === 'o' && ruleOm.coda === 'm', 'Cấu tạo vần om = o + m');
assert(ruleOmHat.nucleus === 'ô' && ruleOmHat.coda === 'm', 'Cấu tạo vần ôm = ô + m');
assert(ruleOmBreve.nucleus === 'ơ' && ruleOmBreve.coda === 'm', 'Cấu tạo vần ơm = ơ + m');
assert(ruleOm.sampleSyllables.sac === 'óm', 'Vần om thêm dấu sắc tạo thành "óm"');
assert(ruleOmHat.sampleSyllables.sac === 'ốm', 'Vần ôm thêm dấu sắc tạo thành "ốm"');

const badPlan: any = {
  id: 'test-bad',
  title: 'Bài kiểm thử âm vần (2 TIẾT)',
  grade: 1,
  subject: 'Tiếng Việt',
  week: 15,
  activities: {
    warmup: { procedure: 'a) Giao nhiệm vụ: Trò chơi khởi động.' },
    exploration: { procedure: 'vần om thêm dấu sắc tạo thành tiếng ốm' },
  },
  teachingEquipment: { teacher: ['Bảng phụ'], students: ['Bảng con'] },
  objectives: { specializedCompetence: ['Đọc đúng vần'], generalCompetence: ['Tự học'] },
};
const badReport = auditLessonPlan(badPlan);
const hasPhonemeError = badReport.stages[2].issues.some((i) => i.id === 'ERR-PHONEME-01');
assert(hasPhonemeError, 'Bộ kiểm định phát hiện lỗi ghép thanh sai');
assert(badReport.overallStatus === 'blocked', 'Lỗi ghép thanh sai bị chặn xuất Word');

console.log('\n--- NHÓM 2: KIỂM THỬ XUẤT WORD (.DOC) ---');
const sampleRhymePlan: any = {
  id: 'sample-rhyme-plan',
  title: 'Bài 36: om, ôm, ơm',
  subject: 'Tiếng Việt',
  grade: 1,
  week: 15,
  periodNumber: 71,
  duration: '2 tiết (70 phút)',
  objectives: {
    specializedCompetence: ['Đọc đúng các vần và từ ngữ chứa vần mới.'],
    generalCompetence: ['Tự chủ và tự học.'],
    qualities: ['Chăm chỉ.'],
  },
  teachingEquipment: { teacher: ['Tranh minh họa, thẻ từ'], students: ['Bảng con, vở viết'] },
  periods: [
    {
      periodIndex: 1,
      periodTitle: 'Tiết 1',
      activities: {
        warmup: { name: 'Khởi động', time: '5 phút', goal: 'Kết nối', procedure: '- GV hỏi: Con quan sát gì?\n- HS: Trả lời.' },
        exploration: { name: 'Khám phá', time: '15 phút', goal: 'Nhận biết', procedure: '+ QUAN SÁT TRANH NHẬN BIẾT:\n- GV: Hướng dẫn.' },
        practice: { name: 'Luyện tập', time: '10 phút', goal: 'Đọc viết', procedure: '+ LUYỆN ĐỌC TIẾNG, TỪ NGỮ:\n- HS: Đọc trơn.' },
      },
    },
    {
      periodIndex: 2,
      periodTitle: 'Tiết 2',
      activities: {
        warmup: { name: 'Khởi động', time: '5 phút', goal: 'Ôn tập', procedure: '- GV: Ôn lại kiến thức tiết 1.' },
        practice: { name: 'Luyện tập', time: '20 phút', goal: 'Viết và đọc', procedure: '+ LUYỆN VIẾT VỞ:\n- HS: Viết vở.' },
        application: { name: 'Vận dụng', time: '10 phút', goal: 'Mở rộng', procedure: '- GV: Tổng kết bài.' },
      },
    },
  ],
  activities: {},
};

const { headerHtml, bodyHtml } = buildTv1RhymeLessonWordHtml(sampleRhymePlan);
assert(headerHtml.includes('KẾ HOẠCH BÀI DẠY'), 'Tiêu đề Word chuẩn CV 2345');
assert(!bodyHtml.includes('page-break-inside: avoid'), 'Không dùng page-break-inside: avoid ở khối lớn');
assert(bodyHtml.includes('page-break-after: avoid'), 'Có page-break-after: avoid ở tiêu đề');
assert(bodyHtml.includes('Điều chỉnh sau tiết dạy:'), 'Có mục Điều chỉnh sau tiết dạy');

console.log('\n--- NHÓM 3: KIỂM THỬ HỒI QUY ỨNG DỤNG ---');
assert(!isTv1RhymeLesson(4, 'Toán', 'Phép cộng phân số'), 'Môn Toán Lớp 4 không bị nhận nhầm');
assert(!isTv1RhymeLesson(1, 'Tiếng Việt', 'Bài 5: Ôn tập và kể chuyện'), 'Bài ôn tập TV1 không bị áp dụng template');
assert(!isTv1RhymeLesson(1, 'Tiếng Việt', 'Bài học tập 2', 'tap_2'), 'Tập 2 không bị áp dụng template Tập 1');

console.log(`\nKẾT QUẢ KIỂM THỬ: ${passedTests}/${totalTests} BÀI TEST THÀNH CÔNG`);
if (failedTests > 0) {
  process.exit(1);
}
