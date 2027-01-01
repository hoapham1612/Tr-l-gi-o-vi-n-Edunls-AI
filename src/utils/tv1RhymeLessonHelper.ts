/**
 * EDUNLS AI - Tiếng Việt Lớp 1 Tập 1 (Học kì I) Âm & Vần Helper (Client & Shared)
 * 
 * Chuẩn hóa hình thức và trình tự theo đúng file Word mẫu "TIẾNG VIỆT tuần 2.docx":
 * - Chỉ áp dụng cho: Lớp 1 -> Môn Tiếng Việt -> Tập 1 -> Học kì I -> Các bài học âm, dấu thanh, bài học vần.
 * - Tiêu đề căn giữa:
 *     KẾ HOẠCH BÀI DẠY
 *     MÔN HỌC: TIẾNG VIỆT – LỚP 1
 *     BÀI ...: ... (2 TIẾT)
 * - Căn giữa, in đậm: TIẾT 1, TIẾT 2.
 * - Từng hoạt động theo đúng các mục: a. Mục tiêu, Dự kiến thời gian, * Cách tiến hành.
 * - Các tiểu mục: + LUYỆN ĐỌC:, + LUYỆN VIẾT BẢNG CON:, + LUYỆN VIẾT VỞ:, + QUAN SÁT VÀ PHÂN TÍCH TRANH PHẦN ĐỌC:.
 * - * Thư giãn, * Củng cố, * Củng cố - dặn dò.
 * - Điều chỉnh sau tiết dạy: Chỉ đặt ở cuối tiết 2 (không đặt sau tiết 1).
 * - TUYỆT ĐỐI LOẠI BỎ HOÀN TOÀN MỤC HSKT (không xuất hiện "* HSKT:" hoặc tiêu đề "HSKT").
 */

import { LessonPlan } from '../types';
import { normalizeLessonPlanData } from './lessonPlanDataNormalizer';

/**
 * Kiểm tra phạm vi áp dụng: Lớp 1, Tiếng Việt, Tập 1 (Học kì I), Bài học âm, dấu thanh, bài học vần
 */
export function isTv1RhymeLesson(
  grade: number | string,
  subject: string,
  topic: string,
  volume?: string,
  week?: number
): boolean {
  if (Number(grade) !== 1) return false;
  // Tuyệt đối không áp dụng cho Hoạt động trải nghiệm / Sinh hoạt dưới cờ
  if (
    /hoạt động trải nghiệm|sinh hoạt dưới cờ|\bshdc\b/i.test(String(subject || '')) ||
    /sinh hoạt dưới cờ|\bshdc\b/i.test(String(topic || ''))
  ) {
    return false;
  }
  if (!subject || !subject.includes('Tiếng Việt')) return false;
  // Chỉ áp dụng Học kì I (Tập 1 hoặc tuần <= 18)
  if (volume === 'tap_2' || (week && week > 18)) return false;

  const t = (topic || '').toLowerCase();
  // Không áp dụng máy móc cho bài ôn tập, kể chuyện, luyện tập chính tả, đánh giá, mở đầu
  if (
    t.includes('ôn tập') ||
    t.includes('kể chuyện') ||
    t.includes('chính tả') ||
    t.includes('đánh giá') ||
    t.includes('chào em') ||
    t.includes('làm quen')
  ) {
    return false;
  }
  return true;
}

/**
 * Nhận biết giáo viên có yêu cầu về học sinh khuyết tật (HSKT) qua chatbot / prompt hay không
 */
export function isHsktRequested(input?: any): boolean {
  if (!input) return false;
  let text = '';
  if (typeof input === 'string') {
    text = input;
  } else if (Array.isArray(input)) {
    text = input.map((item) => (typeof item === 'string' ? item : JSON.stringify(item))).join(' ');
  } else if (typeof input === 'object') {
    text = JSON.stringify(input);
  }
  const lower = text.toLowerCase();
  return (
    lower.includes('khuyết tật') ||
    lower.includes('hskt') ||
    lower.includes('hòa nhập') ||
    lower.includes('học sinh hòa nhập') ||
    lower.includes('trẻ khuyết tật')
  );
}

/**
 * Loại bỏ hoàn toàn nội dung HSKT khỏi văn bản
 */
export function purgeHsktText(text: string): string {
  if (!text || typeof text !== 'string') return '';
  return text
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim();
      if (/^[\*\-\+–•]?\s*HSKT\b/i.test(trimmed)) return false;
      if (/^[\*\-\+–•]?\s*Học sinh khuyết tật\b/i.test(trimmed)) return false;
      if (/khuyết tật/i.test(trimmed) && trimmed.length < 80) return false;
      if (/\bHSKT\b/i.test(trimmed) && trimmed.length < 60) return false;
      return true;
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

/**
 * Làm sạch toàn bộ các chuỗi trong LessonPlan để loại bỏ HSKT khi giáo viên không yêu cầu
 */
export function purgeHsktFromPlan(plan: LessonPlan): LessonPlan {
  const cleanStr = (s?: string) => (s ? purgeHsktText(s) : s);
  const cleanArr = (arr?: string[]) =>
    (arr ? arr.map((s) => purgeHsktText(s)).filter((s) => Boolean(s) && !/khuyết tật|hskt/i.test(s)) : []);

  const cleanAct = (act: any) => {
    if (!act) return act;
    return {
      ...act,
      procedure: cleanStr(act.procedure),
      teacherActions: cleanStr(act.teacherActions),
      studentActions: cleanStr(act.studentActions),
      questionsAndAnswers: cleanStr(act.questionsAndAnswers),
      assessmentAndConsolidation: cleanStr(act.assessmentAndConsolidation),
      goal: cleanStr(act.goal),
      expectedOutput: cleanStr(act.expectedOutput),
    };
  };

  return {
    ...plan,
    objectives: {
      specializedCompetence: cleanArr(plan.objectives?.specializedCompetence),
      generalCompetence: cleanArr(plan.objectives?.generalCompetence),
      qualities: cleanArr(plan.objectives?.qualities),
      disabledStudents: undefined,
    },
    teachingEquipment: {
      school: cleanArr(plan.teachingEquipment?.school),
      teacher: cleanArr(plan.teachingEquipment?.teacher),
      students: cleanArr(plan.teachingEquipment?.students),
    },
    activities: {
      warmup: cleanAct(plan.activities?.warmup),
      exploration: cleanAct(plan.activities?.exploration),
      practice: cleanAct(plan.activities?.practice),
      application: cleanAct(plan.activities?.application),
    },
    orderedActivities: Array.isArray(plan.orderedActivities)
      ? plan.orderedActivities.map(cleanAct)
      : undefined,
    periods: plan.periods
      ? plan.periods.map((p) => ({
          ...p,
          orderedActivities: Array.isArray(p.orderedActivities)
            ? p.orderedActivities.map(cleanAct)
            : undefined,
          activities: {
            warmup: cleanAct(p.activities?.warmup),
            exploration: cleanAct(p.activities?.exploration),
            practice: cleanAct(p.activities?.practice),
            application: cleanAct(p.activities?.application),
          },
        }))
      : plan.periods,
    postLessonReflection: cleanStr(plan.postLessonReflection),
  };
}

/**
 * Xây dựng toàn bộ HTML xuất Word (.doc) theo đúng chuẩn mẫu "TIẾNG VIỆT tuần 2.docx"
 */
export function buildTv1RhymeLessonWordHtml(plan: LessonPlan): { headerHtml: string; bodyHtml: string } {
  const normalizedPlan = normalizeLessonPlanData(plan);
  const allowHskt = Boolean(
    normalizedPlan.hasHsktRequest ||
      (Array.isArray(normalizedPlan.objectives?.disabledStudents) &&
        normalizedPlan.objectives.disabledStudents.length > 0)
  );
  const cleanedPlan = allowHskt ? normalizedPlan : purgeHsktFromPlan(normalizedPlan);

  // Chuẩn hóa tiêu đề: BÀI ...: ... (2 TIẾT)
  let lessonTitleClean = cleanedPlan.title.replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '').trim();
  lessonTitleClean = lessonTitleClean.replace(/\s*\(\s*2\s*tiết\s*\)/i, '').trim();
  const titleDisplay = `${lessonTitleClean.toUpperCase()} (2 TIẾT)`;

  // Tiêu đề 3 dòng căn giữa đúng chuẩn file "TIẾNG VIỆT tuần 2.docx"
  const headerHtml = `
    <p style="text-align: center; font-weight: bold; font-size: 14pt; margin: 0; text-transform: uppercase;">KẾ HOẠCH BÀI DẠY</p>
    <p style="text-align: center; font-weight: bold; font-size: 14pt; margin: 0; text-transform: uppercase;">MÔN HỌC: TIẾNG VIỆT &ndash; LỚP 1</p>
    <p style="text-align: center; font-weight: bold; font-size: 14pt; margin: 0 0 14pt 0; text-transform: uppercase;">${titleDisplay}</p>
  `;

  // I. YÊU CẦU CẦN ĐẠT
  const specLines = (cleanedPlan.objectives.specializedCompetence || [])
    .map((s) => `<p style="margin-top: 1pt; margin-bottom: 2pt; margin-left: 15pt;">- ${s.replace(/^[-•*]\s*/, '')}</p>`)
    .join('');

  const genLines = (cleanedPlan.objectives.generalCompetence || [])
    .map((s) => `<p style="margin-top: 1pt; margin-bottom: 2pt; margin-left: 15pt;">- ${s.replace(/^[-•*]\s*/, '')}</p>`)
    .join('');

  const qualLines = (cleanedPlan.objectives.qualities || [])
    .map((s) => `<p style="margin-top: 1pt; margin-bottom: 2pt; margin-left: 15pt;">- ${s.replace(/^[-•*]\s*/, '')}</p>`)
    .join('');

  // II. ĐỒ DÙNG DẠY HỌC
  const teacherLines = (cleanedPlan.teachingEquipment.teacher || []).join('; ');
  const studentLines = (cleanedPlan.teachingEquipment.students || []).join('; ');

  // Format line breaks for procedure
  const formatProc = (text?: string): string => {
    if (!text) return '';
    const baseText = allowHskt ? text : purgeHsktText(text);
    const normalizedText = baseText.replace(/(-\s*GV hỏi:[^\n]+?)\s*(?:-\s*)?(HS:\s*)/g, '$1\n- $2');
    return normalizedText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        // Strip redundant teacher/student summary headers
        if (/^[\*\-\+]?\s*(Hoạt động của giáo viên|Hoạt động của học sinh)[:\s]*/i.test(line)) {
          return '';
        }
        // Strip cliché filler phrases
        if (/(hào hứng tham gia|khích lệ tinh thần|sẵn sàng thực hiện|lấy lại năng lượng)/i.test(line)) {
          return '';
        }
        // Unified step: - Tổ chức thực hiện:
        if (/^[-•*]?\s*Tổ chức thực hiện:?/i.test(line)) {
          return `<p style="font-weight: bold; margin-top: 5pt; margin-bottom: 2pt; margin-left: 10pt; page-break-after: avoid;">- Tổ chức thực hiện:</p>`;
        }
        // Legacy 4 Pedagogical Steps (if any):
        if (/^[a-d]\)\s*(Giao nhiệm vụ|Tổ chức thực hiện|Chia sẻ|Nhận xét)/i.test(line)) {
          return `<p style="font-weight: bold; margin-top: 5pt; margin-bottom: 2pt; margin-left: 10pt; page-break-after: avoid;">${line}</p>`;
        }
        // Subheadings: + QUAN SÁT TRANH NHẬN BIẾT, + NHẬN BIẾT ÂM/VẦN MỚI, + SO SÁNH CÁC ÂM/VẦN, + LUYỆN ĐỌC TIẾNG, TỪ NGỮ, + LUYỆN VIẾT BẢNG CON, + LUYỆN VIẾT VỞ, + QUAN SÁT TRANH PHẦN ĐỌC, + LUYỆN ĐỌC CÂU/ĐOẠN, + NÓI VÀ NGHE
        if (
          line.startsWith('+ QUAN SÁT') ||
          line.startsWith('+ NHẬN BIẾT') ||
          line.startsWith('+ SO SÁNH') ||
          line.startsWith('+ LUYỆN ĐỌC') ||
          line.startsWith('+ LUYỆN VIẾT') ||
          line.startsWith('+ NÓI VÀ NGHE') ||
          /^\+\s*[A-ZÀ-Ỹ0-9\s,–-]+:?$/i.test(line)
        ) {
          const subTitle = line.replace(/:\s*$/, '').trim();
          return `<p style="font-weight: bold; font-size: 13pt; margin-top: 8pt; margin-bottom: 3pt; margin-left: 8pt; page-break-after: avoid; text-transform: uppercase;">${subTitle}</p>`;
        }
        // Interstitial steps: * Thư giãn, * Củng cố cuối tiết 1, * Củng cố - dặn dò
        if (line.startsWith('* Thư giãn') || line.startsWith('* Củng cố')) {
          return `<p style="font-weight: bold; font-size: 13pt; margin-top: 8pt; margin-bottom: 2pt; page-break-after: avoid;">${line}</p>`;
        }
        // Section goal, duration, method
        if (/^a\.\s*Mục tiêu/i.test(line)) {
          return `<p style="margin-top: 3pt; margin-bottom: 2pt; line-height: 1.15;"><b>a. Mục tiêu:</b> ${line.replace(/^a\.\s*Mục tiêu:?\s*/i, '')}</p>`;
        }
        if (/^Dự kiến thời gian/i.test(line)) {
          return `<p style="margin-top: 2pt; margin-bottom: 2pt; line-height: 1.15;"><b>Dự kiến thời gian:</b> ${line.replace(/^Dự kiến thời gian:?\s*/i, '')}</p>`;
        }
        if (/^\*\s*Cách tiến hành/i.test(line)) {
          return `<p style="font-weight: bold; margin-top: 3pt; margin-bottom: 2pt; page-break-after: avoid;">* Cách tiến hành:</p>`;
        }
        // Question and Answer lines
        if (/^[-•*]?\s*GV hỏi:?/i.test(line)) {
          const content = line.replace(/^[-•*]?\s*GV hỏi:?\s*/i, '');
          return `<p style="margin-top: 2pt; margin-bottom: 1pt; margin-left: 18pt; line-height: 1.15;"><b>- GV hỏi:</b> ${content}</p>`;
        }
        if (/^[-•*+]?\s*HS(\s*dự kiến)?:/i.test(line)) {
          const content = line.replace(/^[-•*+]?\s*HS(\s*dự kiến)?:?\s*/i, '');
          return `<p style="margin-top: 1pt; margin-bottom: 2pt; margin-left: 26pt; line-height: 1.15;"><b>- HS:</b> ${content}</p>`;
        }
        // Standard bullets
        if (line.startsWith('-')) {
          return `<p style="margin-top: 1pt; margin-bottom: 2pt; margin-left: 18pt; line-height: 1.15;">${line}</p>`;
        }
        if (line.startsWith('+')) {
          return `<p style="margin-top: 1pt; margin-bottom: 2pt; margin-left: 22pt; line-height: 1.15;">${line}</p>`;
        }
        return `<p style="margin-top: 1pt; margin-bottom: 2pt; margin-left: 15pt; line-height: 1.15;">${line}</p>`;
      })
      .join('');
  };

  // Helper format individual activity block
  const formatActivityItem = (actNumber: number, actName: string, actObj?: any, defaultTime: string = 'Khoảng 5 phút') => {
    if (!actObj) return '';
    const timeStr = actObj.time || defaultTime;
    const goalText = actObj.goal || '';
    const procText = actObj.procedure || '';

    // Check if procText already has "a. Mục tiêu", "Dự kiến thời gian", "* Cách tiến hành"
    const hasEmbeddedGoalAndTime = procText.includes('a. Mục tiêu') || procText.includes('Dự kiến thời gian');

    let body = '';
    if (hasEmbeddedGoalAndTime) {
      body = formatProc(procText);
    } else {
      const hasCachTienHanh = procText.includes('* Cách tiến hành');
      body = `
        <p style="margin-top: 2pt; margin-bottom: 2pt; line-height: 1.15;"><b>a. Mục tiêu:</b> ${goalText}</p>
        <p style="margin-top: 2pt; margin-bottom: 2pt; line-height: 1.15;"><b>Dự kiến thời gian:</b> ${timeStr}</p>
        ${!hasCachTienHanh ? '<p style="font-weight: bold; margin-top: 2pt; margin-bottom: 2pt; page-break-after: avoid;">* Cách tiến hành:</p>' : ''}
        ${formatProc(procText)}
      `;
    }

    return `
      <div style="margin-top: 8pt; margin-bottom: 12pt;">
        <p style="font-weight: bold; font-size: 14pt; margin-top: 10pt; margin-bottom: 4pt; page-break-after: avoid;">
          ${actNumber}. ${actName}
        </p>
        ${body}
      </div>
    `;
  };

  // Extract Tiết 1 and Tiết 2 activities with deep fallback
  const p1 = cleanedPlan.periods?.[0];
  const p2 = cleanedPlan.periods?.[1];

  const t1Act1 = (p1?.activities?.warmup?.procedure ? p1.activities.warmup : null) || cleanedPlan.activities.warmup;
  const t1Act2 = (p1?.activities?.exploration?.procedure ? p1.activities.exploration : null) || cleanedPlan.activities.exploration;
  const t1Act3 = (p1?.activities?.practice?.procedure ? p1.activities.practice : null) || cleanedPlan.activities.practice;

  const t2Act1 = (p2?.activities?.warmup?.procedure ? p2.activities.warmup : null) || {
    name: 'Hoạt động Khởi động/kết nối',
    time: 'Khoảng 5 phút',
    goal: 'Nhớ lại và đọc đúng các âm/vần đã học ở Tiết 1.',
    procedure: `a. Mục tiêu: Nhớ lại và đọc đúng các âm/vần đã học ở Tiết 1.
Dự kiến thời gian: Khoảng 5 phút.
* Cách tiến hành:
- Tổ chức thực hiện:
- GV giơ nhanh thẻ chữ mang các âm/vần và tiếng khóa đã học ở Tiết 1.
- HS quan sát, đọc to nối tiếp: cá nhân và đồng thanh.
- GV hỏi: "Tiết 1 chúng mình vừa học những âm/vần nào mới?"
- HS: "Dạ thưa cô, tiết 1 chúng con đã học các vần mới ạ!"
- GV nhận xét, khen ngợi và chuyển sang phần Luyện viết vở của Tiết 2.`,
  };
  const t2Act2 = (p2?.activities?.practice?.procedure ? p2.activities.practice : null) || (p2?.activities?.exploration?.procedure ? p2.activities.exploration : null) || {
    name: 'Hoạt động Luyện tập, thực hành',
    time: 'Khoảng 18 phút',
    goal: 'Viết đúng vào Vở tập viết 1; đọc trơn và hiểu nghĩa câu/đoạn đọc SGK.',
    procedure: `a. Mục tiêu: Viết đúng vào Vở tập viết 1; đọc trơn và hiểu nghĩa câu/đoạn đọc trong SGK.
Dự kiến thời gian: Khoảng 18 phút.
* Cách tiến hành:
+ LUYỆN VIẾT VỞ
- Tổ chức thực hiện:
- GV giới thiệu bài viết trong Vở tập viết 1, nhắc tư thế ngồi viết và độ cao con chữ.
- HS thực hành viết vào Vở tập viết 1 cẩn thận, đúng mẫu.
- GV quan sát, giúp đỡ HS còn lúng túng; chấm chữa một số bài viết đẹp.

+ QUAN SÁT TRANH PHẦN ĐỌC
- Tổ chức thực hiện:
- GV cho HS quan sát tranh phần đọc trong SGK.
- GV hỏi: "Bức tranh vẽ cảnh gì?"
- HS: "Dạ thưa cô, tranh vẽ các nhân vật và sự việc trong bài đọc ạ!"
- GV nhận xét và kết nối vào bài đọc.

+ LUYỆN ĐỌC CÂU/ĐOẠN
- Tổ chức thực hiện:
- GV đọc mẫu câu/đoạn ứng dụng trong SGK.
- HS đọc thầm, gạch chân tiếng chứa vần mới.
- HS luyện đọc câu nối tiếp: cá nhân, nhóm đôi, đồng thanh.
- GV hỏi: "Nội dung câu/đoạn văn vừa đọc kể về ai hoặc nói về điều gì?"
- HS: "Dạ thưa cô, câu/đoạn văn kể về..."
- GV nhận xét giọng đọc, hướng dẫn ngắt nghỉ hơi theo dấu câu.

* Thư giãn
Dự kiến thời gian: Khoảng 2 phút
- GV bắt nhịp cho cả lớp hát một bài hát ngắn kết hợp vận động nhẹ.`,
  };
  const t2Act3 = (p2?.activities?.application?.procedure ? p2.activities.application : null) || {
    name: 'Hoạt động Vận dụng',
    time: 'Khoảng 7 phút',
    goal: 'Tự tin nói và nghe theo chủ đề bài học trong SGK và liên hệ thực tế.',
    procedure: `a. Mục tiêu: Tự tin nói và nghe theo chủ đề bài học trong SGK và liên hệ thực tế.
Dự kiến thời gian: Khoảng 7 phút.
* Cách tiến hành:
+ NÓI VÀ NGHE
- Tổ chức thực hiện:
- GV giới thiệu chủ đề Nói và nghe theo SGK.
- HS quan sát tranh SGK và thảo luận nhóm đôi.
- GV hỏi: "Con hãy chia sẻ cùng bạn về chủ đề bài học?"
- HS: "Dạ thưa cô, con xin chia sẻ về..."
- Đại diện các nhóm xung phong nói trước lớp; các bạn nhận xét.
- GV nhận xét, khen ngợi và liên hệ thực tế đời sống.

* Củng cố – dặn dò
Dự kiến thời gian: Khoảng 3 phút
- HS nhắc lại các vần mới và câu vừa học trong bài.
- GV nhận xét tinh thần học tập của lớp và dặn dò ôn bài ở nhà.`,
  };

  const bodyHtml = `
    <h2 style="font-size: 14pt; font-weight: bold; margin-top: 14pt; margin-bottom: 6pt; text-transform: uppercase;">
      I. YÊU CẦU CẦN ĐẠT
    </h2>
    <p style="font-weight: bold; margin-bottom: 2pt;">1. Năng lực đặc thù:</p>
    ${specLines}

    <p style="font-weight: bold; margin-top: 6pt; margin-bottom: 2pt;">2. Năng lực chung:</p>
    ${genLines}

    <p style="font-weight: bold; margin-top: 6pt; margin-bottom: 2pt;">3. Phẩm chất:</p>
    ${qualLines}

    <h2 style="font-size: 14pt; font-weight: bold; margin-top: 14pt; margin-bottom: 6pt; text-transform: uppercase;">
      II. ĐỒ DÙNG DẠY HỌC
    </h2>
    <p style="margin-bottom: 3pt;"><b>1. Giáo viên:</b> ${teacherLines}</p>
    <p style="margin-bottom: 3pt;"><b>2. Học sinh:</b> ${studentLines}</p>

    <h2 style="font-size: 14pt; font-weight: bold; margin-top: 14pt; margin-bottom: 6pt; text-transform: uppercase;">
      III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU
    </h2>

    <!-- TIẾT 1 (Căn giữa, in đậm) -->
    <div style="text-align: center; margin-top: 14pt; margin-bottom: 10pt;">
      <p style="font-size: 14pt; font-weight: bold; text-align: center; margin: 0; text-transform: uppercase; page-break-after: avoid;">TIẾT 1</p>
    </div>

    ${formatActivityItem(1, 'Hoạt động Mở đầu', t1Act1, 'Khoảng 5 phút')}
    ${formatActivityItem(2, 'Hoạt động Hình thành kiến thức mới', t1Act2, 'Khoảng 15 phút')}
    ${formatActivityItem(3, 'Hoạt động Luyện tập, thực hành', t1Act3, 'Khoảng 12 phút')}

    <!-- TIẾT 2 (Căn giữa, in đậm) -->
    <div style="text-align: center; margin-top: 18pt; margin-bottom: 10pt; page-break-before: always;">
      <p style="font-size: 14pt; font-weight: bold; text-align: center; margin: 0; text-transform: uppercase; page-break-after: avoid;">TIẾT 2</p>
    </div>

    ${formatActivityItem(1, 'Hoạt động Khởi động/kết nối', t2Act1, 'Khoảng 5 phút')}
    ${formatActivityItem(2, 'Hoạt động Luyện tập, thực hành', t2Act2, 'Khoảng 18 phút')}
    ${formatActivityItem(3, 'Hoạt động Vận dụng', t2Act3, 'Khoảng 7 phút')}

    <!-- ĐIỀU CHỈNH SAU TIẾT DẠY (CHỈ CÓ Ở CUỐI TIẾT 2) -->
    <div style="margin-top: 18pt; margin-bottom: 14pt;">
      <p style="font-weight: bold; margin-bottom: 4pt; page-break-after: avoid;">Điều chỉnh sau tiết dạy:</p>
      <p style="margin-left: 0; line-height: 1.8; color: #333333;">
        ................................................................................................................................................................................<br/>
        ................................................................................................................................................................................<br/>
        ................................................................................................................................................................................
      </p>
    </div>
  `;

  return { headerHtml, bodyHtml };
}
