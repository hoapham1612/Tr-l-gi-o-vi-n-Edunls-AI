/**
 * EDUNLS AI - Pedagogical Structure Validator & Curriculum Guardrail
 * Enforces 4-step activity format according to Official Letter 2345/BGDĐT-GDTH and Template Tuần 4.
 * Strictly guarantees that no untaught (CHƯA HỌC) knowledge appears in Warmup/Review.
 */

import { CurriculumScopeAnalysis, Tv1RhymeLessonGrounding } from './curriculumProgression';

export function sanitizeAndEnforcePedagogy(
  procedure: string | undefined,
  actType: 'warmup' | 'exploration' | 'practice' | 'application',
  context: {
    topic: string;
    subject: string;
    grade: number;
    periodTitle?: string;
    scopeAnalysis?: CurriculumScopeAnalysis;
    allowHskt?: boolean;
  }
): string {
  let text = (procedure || '').trim();
  const { topic, subject, grade, scopeAnalysis, allowHskt } = context;

  // 1. Clean discriminatory labels & unrequested HSKT
  text = text
    .split('\n')
    .filter((line) => allowHskt || !/^[\*\-\+–•]?\s*(HSKT|Học sinh khuyết tật)\b/i.test(line.trim()))
    .join('\n')
    .replace(/Nhóm A\s*[:\(-]/gi, '- Gợi mở cơ bản: ')
    .replace(/Nhóm B\s*[:\(-]/gi, '- Gợi mở phát triển: ')
    .replace(/Nhóm C\s*[:\(-]/gi, '- Gợi mở sáng tạo: ')
    .replace(/\b(học sinh yếu|học sinh kém)\b/gi, 'học sinh cần hỗ trợ')
    .replace(/\b(học sinh khá giỏi|học sinh giỏi)\b/gi, 'học sinh hoàn thành tốt');

  // 2. Remove standalone boilerplate lines
  text = text
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim();
      return !(
        /^[\*\-\+]?\s*Giáo viên tổ chức trò chơi khởi động\.?$/i.test(trimmed) ||
        /^[\*\-\+]?\s*Giáo viên hướng dẫn học sinh quan sát và thao tác\.?$/i.test(trimmed) ||
        /^[\*\-\+]?\s*Học sinh thực hiện\.?$/i.test(trimmed) ||
        /^[\*\-\+]?\s*Giáo viên nhận xét\.?$/i.test(trimmed) ||
        /^[\*\-\+]?\s*Học sinh hứng thú, sẵn sàng vào bài mới\.?$/i.test(trimmed) ||
        /^[\*\-\+]?\s*GV tổ chức hoạt động\.?$/i.test(trimmed) ||
        /^[\*\-\+]?\s*HS thảo luận và trả lời\.?$/i.test(trimmed) ||
        /^[\*\-\+]?\s*GV nhận xét, chốt kiến thức\.?$/i.test(trimmed)
      );
    })
    .join('\n')
    .trim();

  // 3. CURRICULUM GUARDRAIL: Strict check for untaught knowledge in WARMUP (Tiết 1 only)
  const isPeriod2Warmup = context.periodTitle?.includes('Tiết 2') || context.periodTitle?.includes('tiết 2');
  if (actType === 'warmup' && !isPeriod2Warmup && scopeAnalysis && scopeAnalysis.forbiddenWarmupKeywords?.length > 0) {
    const forbiddenList = scopeAnalysis.forbiddenWarmupKeywords;
    let hasForbiddenViolation = false;

    for (const kw of forbiddenList) {
      if (!kw || kw.length < 2) continue;
      // Word boundary regex for rhymes or phrases
      const regex = new RegExp(`(\\bvần\\s+${kw}\\b|\\bâm\\s+${kw}\\b|\\b${kw}\\b)`, 'i');
      if (regex.test(text)) {
        hasForbiddenViolation = true;
        console.warn(`[Curriculum Guardrail] Detected untaught concept "${kw}" in Warmup for lesson "${topic}". Purging and replacing with learned prerequisites.`);
        // Remove lines mentioning forbidden rhymes
        text = text
          .split('\n')
          .filter((line) => !regex.test(line))
          .join('\n');
      }
    }

    // If a violation was detected or procedure lacks adequate review of prior lesson
    if (hasForbiddenViolation || text.length < 100) {
      const isTvSubj = String(subject || '').toLowerCase().includes('tiếng việt');
      const preceding = scopeAnalysis.learnedKnowledge.precedingLesson || 'bài học trước';
      const sampleQ = scopeAnalysis.suggestedWarmupContent?.sampleQuestions?.[0];
      const validReviewLine = sampleQ
        ? `  - GV hỏi: "${sampleQ.question}"\n  + HS trả lời: "${sampleQ.answer}"`
        : (isTvSubj
            ? `  - GV hỏi: "Bạn nào có thể đọc lại các âm/vần hoặc từ ngữ đã học ở ${preceding}?"\n  + HS trả lời: "Học sinh tự tin đọc lại chính xác kiến thức đã học ở bài trước."`
            : `  - GV hỏi: "Bạn nào có thể nhắc lại kiến thức vừa học ở ${preceding}?"\n  + HS trả lời: "Học sinh tự tin nêu lại kiến thức đã học ở bài trước."`);

      text = `a) Giao nhiệm vụ:
- Giáo viên tổ chức trò chơi "${isTvSubj ? 'Hái táo trên cây' : 'Ai nhanh hơn'}" kết nối ôn lại kiến thức đã học ở ${preceding} để dẫn vào bài "${topic}".
- Giáo viên phổ biến luật chơi và gọi học sinh tham gia.
b) Tổ chức thực hiện:
- Học sinh làm việc theo nhóm bàn, quan sát ${isTvSubj ? 'thẻ từ/bảng gài chứa các âm, vần' : 'hình ảnh/thẻ số hoặc đồ dùng học tập'} đã học ở bài trước.
- Giáo viên điều hành trò chơi, khích lệ cả lớp tương tác.
c) Chia sẻ, trao đổi, báo cáo:
- Giáo viên đàm thoại ôn tập kiến thức đã học:
${validReviewLine}
d) Nhận xét và chốt kiến thức:
- Giáo viên nhận xét, khen ngợi học sinh đã ghi nhớ vững vàng bài học trước và chuyển ý dẫn dắt vào bài "${topic}".`;
    }
  }

  const isTv1 = Number(grade) === 1 && String(subject).toLowerCase().includes('tiếng việt');

  if (isTv1 && actType === 'warmup') {
    if (text && text.includes('- GV') && !text.includes('a) Giao nhiệm vụ') && text.length > 60) {
      return text;
    }

    const wantsReview = /trò chơi|bài cũ|ôn tập|đọc câu|đoạn ngắn/i.test(text || '');
    if (wantsReview) {
      return `- GV tổ chức trò chơi "Ong tìm chữ" (hoặc "Hộp quà bí mật") để ôn tập bài cũ:
  + GV trình chiếu câu, đoạn ngắn đã học ở bài trước hoặc câu hỏi đọc hiểu.
  + HS nối tiếp nhau đọc câu/đoạn ngắn hoặc trả lời câu hỏi nhanh.
  + Các HS khác lắng nghe, nhận xét bạn đọc đúng, to, rõ ràng.
- GV nhận xét, tuyên dương tinh thần ôn bài và chuẩn bị bài của cả lớp.
- GV giới thiệu bài ${topic}; HS đọc nối tiếp tên bài.
- GV chốt định hướng và tạo tâm thế hào hứng bước vào bài học mới.`;
    }

    return `- GV cho HS quan sát tranh khởi động trong SGK, suy nghĩ rồi trao đổi theo cặp: "Con hãy quan sát tranh và chia sẻ về nội dung bức tranh?".
- HS lần lượt chia sẻ với bạn.
- Hai đến ba HS trình bày; các HS khác lắng nghe, bổ sung.
- GV gợi HS nói thành câu hoàn chỉnh và tuyên dương tinh thần học tập.
- GV giới thiệu bài ${topic}; HS đọc nối tiếp tên bài.
- GV chốt định hướng và tạo tâm thế tích cực cho bài học mới.`;
  }

  const isPeriod2 = Boolean(context.periodTitle?.toLowerCase().includes('tiết 2'));

  if (isTv1 && isPeriod2 && actType === 'exploration') {
    return `- HS đọc thầm lại bài, quan sát tranh, trao đổi nhóm đôi các câu hỏi ở mục 3 SGK của bài đọc "${topic}". Mỗi HS đều có lượt hỏi và trả lời.
- GV nhắc HS tìm thông tin trong bài trước khi trả lời; hỗ trợ HS còn lúng túng bằng phần đầu câu.
- GV tổ chức chia sẻ lần lượt từng câu hỏi đọc hiểu:
  + GV nêu câu hỏi thứ nhất trong SGK; HS chỉ tranh hoặc chi tiết văn bản để trả lời.
  + Các bạn lắng nghe, bổ sung; GV thống nhất ý.
  + GV tiếp tục trao đổi các câu hỏi tiếp theo; khuyến khích HS trả lời đủ ý, rõ lời; chấp nhận cách diễn đạt khác đúng nội dung.
- GV nêu tình huống liên hệ thực tế gắn với bài học "${topic}"; tất cả HS suy nghĩ, chia sẻ lời khuyên với bạn bên cạnh; một số HS chia sẻ trước lớp.
- GV quan sát lượt tham gia, khả năng tìm thông tin, trả lời đúng ý và lắng nghe bạn để nhận xét, hỗ trợ kịp thời.
- GV chốt nội dung cốt lõi của bài đọc và ý nghĩa giáo dục.`;
  }

  if (isTv1 && !isPeriod2 && actType === 'exploration') {
    if (text && text.includes('- GV đọc mẫu') && text.includes('- HS theo dõi SGK') && text.length > 250) {
      return text;
    }

    return `- GV đọc mẫu toàn bài với giọng rõ ràng, tốc độ vừa phải; nhấn nhẹ các thông tin trọng tâm của bài đọc ${topic}.
- HS theo dõi SGK, dò theo dòng khi cần.
- HS đọc nối tiếp từng câu lần thứ nhất.
- GV phát hiện tiếng khó, hướng dẫn luyện đọc các tiếng, từ khó trong bài; bổ sung từ khó theo thực tế của lớp.
- HS đọc cá nhân, theo cặp; HS cần hỗ trợ đánh vần tiếng khó rồi đọc lại cả từ.
- HS đọc nối tiếp câu lần thứ hai.
- GV hướng dẫn ngắt hơi câu dài theo cụm từ có nghĩa (đánh dấu ngắt nhịp / và //).
- HS nghe mẫu rồi luyện đọc, tránh ngắt rời từng tiếng.
- GV chia văn bản thành các đoạn hợp lý; hướng dẫn học sinh xác định ranh giới từng đoạn.
- HS đọc nối tiếp đoạn hai lượt.
- GV kết hợp giải nghĩa các từ ngữ trọng tâm, từ mới trong bài đọc.
- HS minh họa hoặc nói câu ứng dụng liên hệ nghĩa từ ngữ theo hướng dẫn của GV.
- HS luyện đọc nhóm đôi, mỗi bạn đọc một đoạn rồi đổi lượt.
- Bạn nghe theo dõi, góp ý nhẹ nhàng.
- GV đến các nhóm hỗ trợ HS đọc chậm; khuyến khích HS đọc tốt đọc rõ ý, đúng nhịp.
- Một đến hai HS đọc toàn bài.
- HS nhận xét bạn đọc rõ tiếng, nghỉ hơi ở dấu câu.
- GV nhận xét cụ thể, cho HS đọc lại câu còn vấp.
- GV chốt: Đọc rõ lời, nghỉ hơi phù hợp giúp người nghe hiểu thông tin.`;
  }

  if (isTv1 && !isPeriod2 && (actType === 'practice' || actType === 'application')) {
    return `- GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc.
- GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.`;
  }

  if (isTv1 && isPeriod2 && actType === 'practice') {
    return `- HS đọc yêu cầu mục 4 và phần đầu câu trong SGK của bài đọc "${topic}".
- HS nhắc lại câu trả lời; GV ghi mẫu câu hoàn chỉnh lên bảng.
- GV cùng HS nhận xét: Viết hoa chữ cái đầu câu, đặt các dấu câu phù hợp (dấu phẩy, dấu chấm).
- HS đọc lại câu, xác định tiếng/từ dễ viết sai chính tả; viết bảng con khi cần.
- HS viết câu vào vở.
- GV quan sát tư thế ngồi, cách cầm bút, khoảng cách giữa các chữ; hỗ trợ HS viết chậm.
- HS tự đọc, kiểm tra đủ từ, chữ viết hoa, dấu câu; đổi vở theo cặp, chỉ vị trí bạn cần xem lại rồi tự sửa bài của mình.
- GV nhận xét một số bài, nêu điểm làm được và việc cần điều chỉnh.
- GV chốt: Câu trả lời cần đúng nội dung, đủ ý; khi viết chú ý chữ viết hoa và dấu câu.`;
  }

  if (isTv1 && isPeriod2 && actType === 'application') {
    return `- HS nói với bạn bên cạnh câu liên hệ thực tế phù hợp với chủ đề bài học "${topic}".
- Một số HS chia sẻ việc sẽ thực hiện ở nhà hoặc việc làm cụ thể gắn với bài học.
- GV nhận xét; nhắc nhở HS vận dụng bài học vào đời sống hàng ngày và chuẩn bị cho buổi học tiếp theo.`;
  }

  const isToan1 = Number(grade) === 1 && String(subject || '').toLowerCase().includes('toán');
  const isTv2 = Number(grade) === 2 && String(subject || '').toLowerCase().includes('tiếng việt');
  const isHdtn = String(subject || '').toLowerCase().includes('hoạt động trải nghiệm') || String(subject || '').toLowerCase().includes('hđtn');
  if (
    (isToan1 || isTv2 || isHdtn) &&
    text &&
    text.length >= 40 &&
    (/[-–]\s*(?:GV|Người phụ trách|Tổng phụ trách|Đại diện|Hiệu trưởng)\b/i.test(text) ||
      /\*\s*Bài\s*\d+/i.test(text) ||
      /\+\s*HS\b/i.test(text) ||
      /^\s*\d+\//m.test(text))
  ) {
    return text;
  }

  // 4. Check if all 4 steps exist and text is adequately detailed
  const hasStepA = /a\)\s*Giao nhiệm vụ/i.test(text);
  const hasStepB = /b\)\s*Tổ chức thực hiện/i.test(text);
  const hasStepC = /c\)\s*(Chia sẻ|Báo cáo|Trao đổi)/i.test(text);
  const hasStepD = /d\)\s*(Nhận xét|Chốt)/i.test(text);

  if (hasStepA && hasStepB && hasStepC && hasStepD && text.length > 120) {
    return text;
  }

  // 5. Synthesize robust 4-step pedagogical structure with teacher-student dialogue
  if (actType === 'warmup') {
    const preceding = scopeAnalysis?.learnedKnowledge?.precedingLesson || 'bài học trước';
    return `a) Giao nhiệm vụ:
- Giáo viên tổ chức trò chơi hoặc bài hát vui nhộn kết nối ôn tập ${preceding} và dẫn vào bài mới "${topic}".
- Giáo viên phổ biến luật chơi và giao nhiệm vụ cho từng bàn/nhóm học sinh.
b) Tổ chức thực hiện:
- Học sinh hào hứng tham gia hoạt động dưới sự điều hành của giáo viên.
- Giáo viên quan sát, tạo không khí học tập sôi nổi, khích lệ cả lớp.
c) Chia sẻ, trao đổi, báo cáo:
- Giáo viên đặt câu hỏi dẫn dắt kết nối kiến thức:
  - GV hỏi: "Qua trò chơi vừa rồi, các con nhớ lại được kiến thức gì ở bài trước và phát hiện ra điều gì mới?"
  + HS trả lời: "Nêu hào hứng cảm nhận và những liên hệ ban đầu gắn với bài học ${topic}."
d) Nhận xét và chốt kiến thức:
- Giáo viên nhận xét, khen ngợi sự tích cực của học sinh và chuyển ý dẫn dắt vào bài mới.`;
  }

  if (actType === 'exploration') {
    const isTvSubj = String(subject || '').toLowerCase().includes('tiếng việt');
    return `a) Giao nhiệm vụ:
- Giáo viên giới thiệu học liệu trực quan (${isTvSubj ? 'tranh ảnh minh họa, bảng chữ/thẻ từ hoặc ngữ liệu' : 'tranh tình huống, mô hình hoặc đồ dùng trực quan'} SGK ${subject} ${grade}) của bài "${topic}".
- Giáo viên nêu nhiệm vụ rõ ràng: Quan sát, thảo luận cặp đôi để tìm hiểu nội dung bài học.
b) Tổ chức thực hiện:
- Học sinh làm việc cá nhân kết hợp thảo luận cặp đôi, quan sát và thao tác trên đồ dùng học tập.
- Giáo viên đi từng bàn quan sát, bao quát lớp và kịp thời gợi mở cho học sinh còn lúng túng.
c) Chia sẻ, trao đổi, báo cáo:
- Đại diện các cặp đôi báo cáo kết quả quan sát và thao tác trước lớp.
- Giáo viên điều hành đàm thoại phân tầng nhận thức:
  - GV hỏi: "Các con hãy quan sát kĩ và cho biết đặc điểm nổi bật nhất là gì?"
  + HS trả lời: "Nêu chính xác đặc điểm của nội dung bài học."
  - GV hỏi: "Từ phát hiện đó, con rút ra quy tắc hoặc kiến thức cốt lõi gì?"
  + HS trả lời: "Tự tin diễn đạt quy tắc hoặc kiến thức mới bằng lời của mình."
d) Nhận xét và chốt kiến thức:
- Giáo viên nhận xét, đánh giá câu trả lời của các bạn và chốt lại kiến thức bài học chuẩn xác, ngắn gọn.`;
  }

  if (actType === 'practice') {
    return `a) Giao nhiệm vụ:
- Giáo viên lần lượt nêu yêu cầu các bài tập trong SGK ${subject} ${grade} của bài "${topic}".
- Giáo viên hướng dẫn học sinh xác định rõ mục tiêu của bài tập và phương pháp thực hiện.
b) Tổ chức thực hiện:
- Học sinh làm bài cá nhân vào vở bài tập, đổi vở kiểm tra chéo theo cặp đôi.
- Giáo viên theo dõi, hướng dẫn riêng cho những em cần hỗ trợ.
c) Chia sẻ, trao đổi, báo cáo:
- Giáo viên gọi học sinh lên bảng trình bày hoặc đọc to bài làm của mình.
- Cả lớp chú ý lắng nghe, đối chiếu kết quả và nêu ý kiến nhận xét.
  - GV hỏi: "Vì sao con lại chọn cách làm hoặc phương án này?"
  + HS trả lời: "Giải thích rõ ràng căn cứ vào quy tắc vừa khám phá ở trên."
d) Nhận xét và chốt kiến thức:
- Giáo viên nhận xét cụ thể bài làm của từng học sinh, chuẩn hóa đáp án và tuyên dương tinh thần tiến bộ.`;
  }

  // application
  return `a) Giao nhiệm vụ:
- Giáo viên nêu tình huống vận dụng thực tế hoặc trò chơi củng cố liên quan đến bài học "${topic}".
b) Tổ chức thực hiện:
- Học sinh suy nghĩ, liên hệ bản thân và trao đổi nhanh với bạn ngồi cùng bàn.
c) Chia sẻ, trao đổi, báo cáo:
- Học sinh xung phong phát biểu chia sẻ việc làm thực tế hoặc giải quyết tình huống.
  - GV hỏi: "Sau bài học này, con sẽ áp dụng kiến thức vào thực tế cuộc sống như thế nào?"
  + HS trả lời: "Nêu hành động cụ thể, thiết thực và có ý nghĩa trong học tập và sinh hoạt."
d) Nhận xét và chốt kiến thức:
- Giáo viên nhận xét, khen ngợi tinh thần học tập và dặn dò học sinh tiếp tục rèn luyện tại nhà.`;
}

export function sanitizeWarmupQA(
  warmupQA: string | undefined,
  context: { topic: string; scopeAnalysis?: CurriculumScopeAnalysis }
): string {
  let qa = (warmupQA || '').trim();
  const { topic, scopeAnalysis } = context;

  if (!scopeAnalysis || !scopeAnalysis.forbiddenWarmupKeywords?.length) {
    return qa;
  }

  for (const kw of scopeAnalysis.forbiddenWarmupKeywords) {
    if (!kw || kw.length < 2) continue;
    const regex = new RegExp(`(\\bvần\\s+${kw}\\b|\\bâm\\s+${kw}\\b|\\b${kw}\\b)`, 'i');
    if (regex.test(qa)) {
      console.warn(`[Curriculum Guardrail] Detected untaught concept "${kw}" in warmupQA for "${topic}". Sanitizing QA.`);
      qa = qa
        .split('\n')
        .filter((l) => !regex.test(l))
        .join('\n');
    }
  }

  if (qa.length < 20 && scopeAnalysis.suggestedWarmupContent?.sampleQuestions?.[0]) {
    const sq = scopeAnalysis.suggestedWarmupContent.sampleQuestions[0];
    qa = `- GV hỏi: ${sq.question}\n+ HS trả lời: ${sq.answer}`;
  }

  return qa;
}

export interface Tv1ChecklistCriterion {
  id: number;
  label: string;
  passed: boolean;
  details: string;
}

export function evaluateTv1RhymeChecklist(plan: any, grounding?: Tv1RhymeLessonGrounding): Tv1ChecklistCriterion[] {
  const planStr = JSON.stringify(plan).toLowerCase();

  // 1. Xác định đúng bộ sách, tuần, bài, số tiết (2 tiết)
  const hasBookAndPeriods =
    (plan.textbook || '').includes('Kết nối tri thức') &&
    (plan.totalPeriods === 2 || (plan.periods && plan.periods.length === 2) || (plan.duration || '').includes('2 tiết'));

  // 2. Khởi động chỉ chứa kiến thức ĐÃ HỌC, cấm triệt để CHƯA HỌC
  const warmupText = (plan.warmupProcedure || '') + ' ' + (plan.periods?.[0]?.warmupProcedure || '') + ' ' + (plan.warmupQA || '');
  const hasForbidden =
    grounding?.warmupPrerequisite?.forbiddenWords?.some((w) => {
      if (w === 'âm') {
        return new RegExp(`(\\bvần\\s+âm(?=[^a-zà-ỹ]|$)|tiếng\\s+chứa\\s+vần\\s+âm)`, 'i').test(warmupText);
      }
      const r = new RegExp(`(\\bvần\\s+${w}(?=[^a-zà-ỹ]|$)|\\bâm\\s+${w}(?=[^a-zà-ỹ]|$)|(?:^|[^a-zà-ỹ])${w}(?=[^a-zà-ỹ]|$))`, 'i');
      return r.test(warmupText);
    }) ?? false;
  const warmupPassed = !hasForbidden && (warmupText.includes('bài') || warmupText.includes('trò chơi') || warmupText.includes('hộp quà') || warmupText.includes('tìm bạn') || warmupText.includes('khởi động') || warmupText.includes('hát') || warmupText.length > 5);

  // 3. Tranh nhận biết đúng 100% SGK
  const hasRecognitionImage = grounding
    ? grounding.lessonNum === 31
      ? planStr.includes('ngựa vằn') && planStr.includes('hươu cao cổ') && !planStr.includes('hai bạn nhỏ dắt tay')
      : planStr.includes('tranh') || planStr.includes('quan sát')
    : true;

  // 4. Câu nhận biết đúng nguyên văn SGK
  const hasRecognitionSentence = grounding
    ? planStr.includes(grounding.recognitionSentence.toLowerCase().slice(0, 20))
    : true;

  // 5. Đủ tất cả âm/vần mới của bài
  const hasAllRhymes = grounding ? grounding.rhymes.every((r) => planStr.includes(r.rhyme.toLowerCase())) : true;

  // 6. Phân tích cấu tạo và so sánh vần
  const hasStructureAndCompare =
    planStr.includes('cấu tạo') || (planStr.includes('âm chính') && planStr.includes('âm cuối')) || planStr.includes('giống nhau');

  // 7. Tiếng mẫu / mô hình đánh vần chuẩn xác
  const hasSampleModel = grounding ? planStr.includes(grounding.sampleModel.word.toLowerCase()) : true;

  // 8. Đủ 100% tiếng luyện đọc trong SGK
  const hasReadingWords = grounding ? grounding.readingWords.every((w) => planStr.includes(w.word.toLowerCase())) : true;

  // 9. Đủ 100% từ ngữ ứng dụng trong SGK
  const hasVocabulary = grounding ? grounding.vocabularyPhrases.every((p) => planStr.includes(p.phrase.toLowerCase())) : true;

  // 10. Có giải nghĩa từ ngữ sư phạm dễ hiểu
  const hasDefinitions =
    planStr.includes('giải nghĩa') ||
    (grounding ? grounding.vocabularyPhrases.some((p) => planStr.includes(p.pedagogicalDefinition.toLowerCase().slice(0, 15))) : true);

  // 11. Có câu "Giáo viên chốt" (- GV chốt: "...") sau mỗi chặng nhận thức
  const hasTeacherConsolidations = (planStr.match(/- gv chốt/g) || []).length >= 3 || planStr.includes('gv chốt:');

  // 12. Phân định rõ ràng tiến trình Tiết 1 và Tiết 2
  const hasTwoPeriods = (plan.periods && plan.periods.length >= 2) || (planStr.includes('tiết 1') && planStr.includes('tiết 2')) || plan.totalPeriods === 2;

  // 13. Không bảng 2 cột, trình bày tuần tự theo Công văn 2345
  const sequentialFormatting = !planStr.includes('<table') && !planStr.includes('bảng 2 cột');

  // 14. Mặc định KHÔNG tự ý chèn NLS khi chưa có yêu cầu
  const cleanNLS = !planStr.includes('năng lực số 1.2') || plan.integrationInfo?.mode === 'teacher_request';

  return [
    {
      id: 1,
      label: 'Xác định đúng bộ sách, tuần, bài, số tiết (2 tiết)',
      passed: Boolean(hasBookAndPeriods),
      details: 'SGK Kết nối tri thức với cuộc sống, phân bổ chuẩn 2 tiết (70 phút).',
    },
    {
      id: 2,
      label: 'Khởi động chỉ dùng kiến thức ĐÃ HỌC, cấm triệt để CHƯA HỌC',
      passed: Boolean(warmupPassed),
      details: 'Không xuất hiện vần chưa học (như im, um ở Bài 31); chỉ ôn bài trước đó.',
    },
    {
      id: 3,
      label: 'Tranh nhận biết chuẩn xác 100% SGK',
      passed: Boolean(hasRecognitionImage),
      details: grounding ? `Tranh: ${grounding.recognitionImage.slice(0, 60)}...` : 'Đúng tranh SGK.',
    },
    {
      id: 4,
      label: 'Câu nhận biết đúng nguyên văn SGK',
      passed: Boolean(hasRecognitionSentence),
      details: grounding ? `Câu: "${grounding.recognitionSentence}"` : 'Đúng câu nhận biết.',
    },
    {
      id: 5,
      label: 'Đủ 100% các âm/vần mới của bài',
      passed: Boolean(hasAllRhymes),
      details: grounding ? `Vần: ${grounding.rhymes.map((r) => r.rhyme).join(', ')}` : 'Đủ âm vần mới.',
    },
    {
      id: 6,
      label: 'Phân tích cấu tạo và so sánh giống / khác nhau',
      passed: Boolean(hasStructureAndCompare),
      details: 'Phân tích âm chính, âm cuối và chỉ rõ điểm giống/khác.',
    },
    {
      id: 7,
      label: 'Tiếng mẫu và mô hình đánh vần chuẩn xác',
      passed: Boolean(hasSampleModel),
      details: grounding ? `Tiếng mẫu: "${grounding.sampleModel.word}" (${grounding.sampleModel.spelling})` : 'Đúng tiếng mẫu.',
    },
    {
      id: 8,
      label: 'Đủ 100% các tiếng luyện đọc trong SGK',
      passed: Boolean(hasReadingWords),
      details: grounding ? `Gồm: ${grounding.readingWords.map((w) => w.word).join(', ')}` : 'Đủ tiếng SGK.',
    },
    {
      id: 9,
      label: 'Đủ 100% các từ ngữ ứng dụng trong SGK',
      passed: Boolean(hasVocabulary),
      details: grounding ? `Gồm: ${grounding.vocabularyPhrases.map((p) => p.phrase).join(', ')}` : 'Đủ từ ngữ SGK.',
    },
    {
      id: 10,
      label: 'Giải nghĩa từ ngữ sư phạm dễ hiểu cho học sinh lớp 1',
      passed: Boolean(hasDefinitions),
      details: 'Có giải nghĩa từng từ ngữ ứng dụng gắn với đời sống thực tế.',
    },
    {
      id: 11,
      label: 'Có câu "Giáo viên chốt" (- GV chốt: "...") sau mỗi chặng',
      passed: Boolean(hasTeacherConsolidations),
      details: 'Chốt kiến thức sau nhận biết, sau đọc vần, sau đọc tiếng, sau đọc từ ngữ.',
    },
    {
      id: 12,
      label: 'Phân định rõ ràng tiến trình Tiết 1 và Tiết 2',
      passed: Boolean(hasTwoPeriods),
      details: 'Tiết 1: Đọc & Viết bảng con; Tiết 2: Viết vở Tập viết, Đọc câu ứng dụng, Nói và nghe.',
    },
    {
      id: 13,
      label: 'Trình bày tuần tự 1 cột, không bảng 2 cột theo CV 2345',
      passed: Boolean(sequentialFormatting),
      details: 'Văn bản nối tiếp sư phạm, mỗi tiểu hoạt động dùng duy nhất một mục "- Tổ chức thực hiện:".',
    },
    {
      id: 14,
      label: 'Mặc định KHÔNG tự ý chèn NLS khi chưa có yêu cầu',
      passed: Boolean(cleanNLS),
      details: 'Bảo toàn trọng tâm môn học, không gượng ép công nghệ số.',
    },
  ];
}

export function auditAndEnforceTv1RhymeLesson(plan: any, grounding: Tv1RhymeLessonGrounding): any {
  if (!plan || !grounding) return plan;

  // Build concise Tiết 1 Khám phá with unified - Tổ chức thực hiện: per sub-activity (~60% reduced)
  const rhymesStr = grounding.rhymes.map((r) => r.rhyme).join(', ');
  const firstRhyme = grounding.rhymes[0] || { rhyme: '', structure: '', spelling: '', reading: '' };
  const otherRhymes = grounding.rhymes.slice(1);
  const otherSummary = otherRhymes.map((r) => `vần ${r.rhyme} (${r.spelling}, đọc: ${r.reading})`).join('; ');

  const rhymesDetailedSteps = otherRhymes.length === 0
    ? `- GV làm mẫu khẩu hình vần ${firstRhyme.rhyme}; HS quan sát, phát âm (cá nhân, cả lớp).
- GV phân tích: ${firstRhyme.structure} Đánh vần: ${firstRhyme.spelling}, đọc trơn: ${firstRhyme.reading}.
- HS nhắc lại cấu tạo, đánh vần, đọc trơn.
- GV hướng dẫn ghép tiếng mẫu: ${grounding.sampleModel.structure} (${grounding.sampleModel.spelling}). HS cài bảng.
- HS giơ bảng cài; đại diện đọc to tiếng vừa ghép.
- GV hỏi: "Trong tiếng con vừa ghép, âm nào đứng trước, vần nào đứng sau?"
- HS: "Dạ thưa cô, âm đứng trước, vần đứng sau ạ!"
- GV nhận xét và chốt cách đọc tiếng mẫu.`
    : `- GV làm mẫu khẩu hình vần ${firstRhyme.rhyme}; HS quan sát, phát âm (cá nhân, cả lớp).
- GV phân tích: ${firstRhyme.structure} Đánh vần: ${firstRhyme.spelling}, đọc trơn: ${firstRhyme.reading}.
- HS nhắc lại cấu tạo, đánh vần, đọc trơn vần ${firstRhyme.rhyme}.
- GV hướng dẫn ghép tiếng mẫu: ${grounding.sampleModel.structure} (${grounding.sampleModel.spelling}). HS cài bảng.
- Tương tự, GV hướng dẫn các vần còn lại: ${otherSummary}; HS phân tích cấu tạo, đánh vần, đọc trơn và cài bảng.
- HS giơ bảng cài; đại diện đọc to tiếng vừa ghép.
- GV hỏi: "Trong tiếng con vừa ghép, âm nào đứng trước, vần nào đứng sau?"
- HS: "Dạ thưa cô, âm đứng trước, vần đứng sau ạ!"
- GV nhận xét, sửa lỗi phát âm và thao tác cài chữ.`;

  const rhymeComparisonSection = grounding.rhymes.length >= 2
    ? `\n+ SO SÁNH CÁC ÂM/VẦN
- Tổ chức thực hiện:
- GV yêu cầu HS so sánh các vần ${rhymesStr}.
- GV hỏi: "Các vần vừa học có điểm gì giống nhau và khác nhau?"
- HS: "Dạ thưa cô, giống nhau: ${grounding.rhymeComparison.similar}; khác nhau: ${grounding.rhymeComparison.different}."
- GV nhận xét và chốt cách phân biệt khi đọc, viết.`
    : '';

  const standardTv1Exploration = `+ QUAN SÁT TRANH NHẬN BIẾT
- Tổ chức thực hiện:
- GV cho HS quan sát tranh nhận biết SGK: ${grounding.recognitionImage}
- GV hỏi: "Bức tranh vẽ cảnh gì?"
- HS: "Dạ thưa cô, bức tranh vẽ cảnh: ${grounding.recognitionSentence.replace(/\.$/, '')} ạ!"
- GV giới thiệu và đọc mẫu câu nhận biết: "${grounding.recognitionSentence}"
- HS đọc nối tiếp câu nhận biết: cá nhân và đồng thanh.
- GV nhận xét và chốt: "Trong câu nhận biết có vần mới hôm nay: ${rhymesStr}."

+ NHẬN BIẾT ÂM/VẦN MỚI
- Tổ chức thực hiện:
${rhymesDetailedSteps}${rhymeComparisonSection}

* Thư giãn
Dự kiến thời gian: Khoảng 2 phút
- GV tổ chức bài vận động nhẹ nhàng theo nhịp điệu tại chỗ.`;

  // Standard Slate writing for Tiết 1 Practice (~60% reduced)
  const standardSlatePractice = `+ LUYỆN ĐỌC TIẾNG, TỪ NGỮ
- Tổ chức thực hiện:
- GV gắn/chiếu các tiếng, từ ngữ ứng dụng trong SGK: ${grounding.readingWords.map((w) => w.word).join(', ')}, ${grounding.vocabularyPhrases.map((p) => p.phrase).join(', ')}.
- HS đọc thầm, tìm tiếng chứa vần mới vừa học.
- GV hỏi: "Trong các tiếng, từ ngữ trên, tiếng nào chứa vần mới?"
- HS: "Dạ thưa cô, tiếng chứa vần mới là các tiếng vừa tìm được ạ!"
- HS luyện đọc trơn từ ngữ: cá nhân, nhóm đôi và đồng thanh.
- GV giải nghĩa nhanh các từ ngữ bằng tranh ảnh hoặc vật thật.
- GV nhận xét và chốt cách đọc chuẩn xác.

+ LUYỆN VIẾT BẢNG CON
- Tổ chức thực hiện:
- GV viết mẫu chữ ${grounding.slateWriting.content} trên bảng lớp, nêu độ cao 2 li và điểm đặt bút.
- HS quan sát, thực hành viết vào bảng con theo hiệu lệnh.
- GV quan sát, uốn nắn tư thế ngồi viết và cách cầm phấn cho HS.
- GV nhận xét một số bảng viết đẹp, chữa lỗi nét nếu có.

+ LUYỆN ĐỌC TOÀN BÀI ĐỌC
- Tổ chức thực hiện:
- GV mời đại diện các nhóm HS đọc nối tiếp và đọc toàn bộ bài đọc trước lớp.
- HS luyện đọc toàn bài: đọc cá nhân, theo cặp và đọc đồng thanh cả lớp.
- GV theo dõi, chỉnh sửa phát âm và hướng dẫn HS ngắt nghỉ hơi đúng nhịp.
- GV nhận xét, tuyên dương các học sinh đọc to, rõ ràng, trôi chảy.`;

  // Ensure warmup is compliant with prerequisite and free of forbidden words (~60% reduced)
  const warmupHasForbidden = grounding.warmupPrerequisite?.forbiddenWords?.some((w) => {
    if (w === 'âm') {
      return new RegExp(`(\\bvần\\s+âm(?=[^a-zà-ỹ]|$)|tiếng\\s+chứa\\s+vần\\s+âm)`, 'i').test(plan.warmupProcedure || '');
    }
    const r = new RegExp(`(\\bvần\\s+${w}(?=[^a-zà-ỹ]|$)|\\bâm\\s+${w}(?=[^a-zà-ỹ]|$)|(?:^|[^a-zà-ỹ])${w}(?=[^a-zà-ỹ]|$))`, 'i');
    return r.test(plan.warmupProcedure || '');
  });
  if (!plan.warmupProcedure || warmupHasForbidden) {
    const lessonRef = grounding.warmupPrerequisite?.lessonTitle || 'Bài trước đó';
    const words = (grounding.warmupPrerequisite?.wordsToReview || []).slice(0, 3).join(', ');
    plan.warmupProcedure = `a. Mục tiêu: Ôn tập các từ ngữ đã học ở ${lessonRef} và tạo hứng thú vào bài học mới.
Dự kiến thời gian: Khoảng 5 phút.
* Cách tiến hành:
- Tổ chức thực hiện:
- GV tổ chức trò chơi ôn bài cũ với các thẻ từ: ${words || 'từ ngữ bài trước'}.
- HS tham gia chơi, đọc to từ ngữ được chỉ định.
- GV hỏi: "Thẻ từ của con ghi từ ngữ nào đã học?"
- HS: "Dạ thưa cô, thẻ từ của con là '${(grounding.warmupPrerequisite?.wordsToReview || [])[0] || 'từ ngữ bài trước'}' ạ!"
- GV nhận xét, khen ngợi và dẫn dắt vào bài mới.`;
  }

  // Update root exploration & practice
  plan.explorationProcedure = standardTv1Exploration;
  plan.practiceProcedure = standardSlatePractice;

  // Initialize periods if missing or single period
  if (!plan.periods || !Array.isArray(plan.periods) || plan.periods.length < 2) {
    plan.periods = [
      {
        periodIndex: 1,
        periodTitle: 'Tiết 1: Nhận biết, Đọc âm/vần - tiếng - từ ngữ, Viết bảng con, Luyện đọc toàn bài',
        focusContent: 'Đọc vần, tiếng mẫu, từ ngữ ứng dụng; Viết bảng con; Luyện đọc toàn bài',
        warmupProcedure: plan.warmupProcedure,
        explorationProcedure: standardTv1Exploration,
        practiceProcedure: standardSlatePractice,
        applicationProcedure: `+ LUYỆN ĐỌC TOÀN BÀI ĐỌC\n- Tổ chức thực hiện:\n- GV mời đại diện các nhóm HS đọc toàn bộ bài đọc trước lớp.\n- HS luyện đọc toàn bài: đọc cá nhân, theo cặp và đọc đồng thanh.\n- GV nhận xét, uốn nắn giọng đọc và tuyên dương học sinh.`,
      },
      {
        periodIndex: 2,
        periodTitle: 'Tiết 2: Viết vở Tập viết 1, Đọc câu ứng dụng, Nói và nghe',
        focusContent: 'Viết vở Tập viết 1, Đọc câu ứng dụng, Nói và nghe theo chủ đề',
        warmupProcedure: `a. Mục tiêu: Nhớ lại và đọc đúng các âm/vần (${rhymesStr}) đã học ở Tiết 1.\nDự kiến thời gian: Khoảng 5 phút.\n* Cách tiến hành:\n- Tổ chức thực hiện:\n- GV giơ nhanh thẻ chữ mang các âm/vần ${rhymesStr}.\n- HS quan sát, đọc to nối tiếp: cá nhân và đồng thanh.\n- GV hỏi: "Tiết 1 chúng mình vừa học những âm/vần nào mới?"\n- HS: "Dạ thưa cô, tiết 1 chúng con đã học vần ${rhymesStr} ạ!"\n- GV nhận xét và chuyển sang Luyện viết vở.`,
        explorationProcedure: '',
        practiceProcedure: '',
        applicationProcedure: '',
      },
    ];
  }

  // Check and update periods if multi-period (~60% reduced)
  if (plan.periods && Array.isArray(plan.periods) && plan.periods.length >= 2) {
    const period2NotebookProc = `+ LUYỆN VIẾT VỞ
- Tổ chức thực hiện:
- GV giới thiệu bài viết trong Vở tập viết 1: ${grounding.notebookWriting.content}.
- GV nhắc tư thế ngồi viết, độ cao con chữ và điểm dừng bút.
- HS thực hành viết vào Vở tập viết 1 cẩn thận, đúng mẫu.
- GV quan sát, giúp đỡ HS còn lúng túng; chấm chữa một số bài viết đẹp.

+ QUAN SÁT TRANH PHẦN ĐỌC
- Tổ chức thực hiện:
- GV cho HS quan sát tranh minh họa phần đọc trong SGK.
- GV hỏi: "Bức tranh vẽ cảnh gì?"
- HS: "Dạ thưa cô, tranh vẽ: ${grounding.applicationReading.sentence.slice(0, 35)}... ạ!"
- GV nhận xét và kết nối vào bài đọc.

+ LUYỆN ĐỌC CÂU/ĐOẠN
- Tổ chức thực hiện:
- GV đọc mẫu câu ứng dụng: "${grounding.applicationReading.sentence}".
- HS đọc thầm, tìm và gạch chân tiếng chứa vần mới (${grounding.applicationReading.rhymeFound}).
- HS luyện đọc câu nối tiếp: cá nhân, nhóm đôi và đồng thanh.
- GV hỏi: "${grounding.applicationReading.comprehensionQA[0]?.teacherQ || 'Nội dung câu nói về điều gì?'}"
- HS: "${grounding.applicationReading.comprehensionQA[0]?.studentA || 'Dạ thưa cô, câu kể về...'}"
- GV nhận xét giọng đọc, hướng dẫn ngắt nghỉ hơi theo dấu câu.

* Thư giãn
Dự kiến thời gian: Khoảng 2 phút
- GV bắt nhịp cho cả lớp hát một bài hát ngắn kết hợp vận động nhẹ.`;

    const period2SpeakingProc = `+ NÓI VÀ NGHE
- Tổ chức thực hiện:
- GV giới thiệu chủ đề Nói và nghe: "${grounding.speakingTopic.topic}".
- HS quan sát tranh SGK và thảo luận nhóm đôi.
- GV hỏi: "${grounding.speakingTopic.guidingQuestions[0]?.teacherQ || `Con hãy chia sẻ cùng bạn về chủ đề '${grounding.speakingTopic.topic}'?`}"
- HS: "${grounding.speakingTopic.guidingQuestions[0]?.studentA || 'Dạ thưa cô, con xin chia sẻ về...'}"
- Đại diện các nhóm xung phong nói trước lớp; các bạn nhận xét.
- GV nhận xét, khen ngợi và liên hệ thực tế đời sống.

* Củng cố – dặn dò
Dự kiến thời gian: Khoảng 3 phút
- HS nhắc lại các vần mới và câu vừa học trong bài.
- GV nhận xét tinh thần học tập của lớp và dặn dò ôn bài ở nhà.`;

    // Period 1
    plan.periods[0].explorationProcedure = standardTv1Exploration;
    plan.periods[0].practiceProcedure = standardSlatePractice;
    plan.periods[0].applicationProcedure = `+ LUYỆN ĐỌC TOÀN BÀI ĐỌC\n- Tổ chức thực hiện:\n- GV mời đại diện các nhóm HS đọc toàn bộ bài đọc trước lớp.\n- HS luyện đọc toàn bài: đọc cá nhân, theo cặp và đọc đồng thanh.\n- GV nhận xét, uốn nắn giọng đọc và tuyên dương học sinh.`;
    if (plan.periods[0].activities) {
      plan.periods[0].activities.exploration = {
        name: 'Hoạt động 2: Khám phá - Nhận biết và Đọc âm/vần',
        time: 'Khoảng 15 phút',
        goal: 'Nhận biết tranh, đọc vần, tiếng, từ ngữ ứng dụng đúng SGK.',
        procedure: standardTv1Exploration,
        expectedOutput: 'Học sinh đọc trơn chuẩn xác âm/vần mới, tiếng và từ ngữ SGK.',
      };
      plan.periods[0].activities.practice = {
        name: 'Hoạt động 3: Luyện viết bảng con & Luyện đọc toàn bài',
        time: 'Khoảng 12 phút',
        goal: 'Viết đúng chữ cỡ vừa trên bảng con và đọc trôi chảy toàn bài đọc.',
        procedure: standardSlatePractice,
        expectedOutput: 'Học sinh viết đúng li độ và đọc trôi chảy toàn bài đọc.',
      };
      plan.periods[0].activities.application = {
        name: 'Hoạt động 4: Luyện đọc toàn bài đọc',
        time: 'Khoảng 5 phút',
        goal: 'Học sinh đọc trôi chảy, rõ ràng toàn bộ bài đọc.',
        procedure: `+ LUYỆN ĐỌC TOÀN BÀI ĐỌC\n- Tổ chức thực hiện:\n- GV mời đại diện các nhóm HS đọc toàn bộ bài đọc trước lớp.\n- HS luyện đọc toàn bài: đọc cá nhân, theo cặp và đọc đồng thanh.\n- GV nhận xét, uốn nắn giọng đọc và tuyên dương học sinh.`,
        expectedOutput: 'Học sinh đọc đúng, trôi chảy và tự tin toàn bộ bài đọc.',
      };
    }

    // Period 2 (Tiết 2: Luyện tập, thực hành và Vận dụng)
    plan.periods[1].practiceProcedure = period2NotebookProc;
    plan.periods[1].applicationProcedure = period2SpeakingProc;
    plan.periods[1].focusContent = `Viết vở Tập viết 1; Đọc câu ứng dụng: "${grounding.applicationReading.sentence}"; Nói và nghe chủ đề "${grounding.speakingTopic.topic}"`;

    if (plan.periods[1].activities) {
      delete (plan.periods[1].activities as any).exploration;
      plan.periods[1].activities.practice = {
        name: 'Hoạt động Luyện tập, thực hành (Khoảng 18 phút)',
        time: 'Khoảng 18 phút',
        goal: 'Viết đúng li độ vào Vở Tập viết 1; đọc trơn câu/đoạn ứng dụng SGK và trả lời câu hỏi.',
        procedure: period2NotebookProc,
        expectedOutput: 'Học sinh viết cẩn thận vào Vở Tập viết 1 và đọc trơn câu ứng dụng SGK.',
      };
      plan.periods[1].activities.application = {
        name: `Hoạt động Vận dụng: Nói và nghe theo tranh: ${grounding.speakingTopic.topic} (Khoảng 7 phút)`,
        time: 'Khoảng 7 phút',
        goal: `Phát triển năng lực nói và nghe theo tranh chủ đề "${grounding.speakingTopic.topic}".`,
        procedure: period2SpeakingProc,
        expectedOutput: 'Học sinh nói to, rõ câu, tự tin chia sẻ theo chủ đề.',
      };
    }
  }

  return plan;
}

export function validateAndEnrichPlanPedagogy(
  plan: any,
  context: { topic: string; subject: string; grade: number; scopeAnalysis?: CurriculumScopeAnalysis; allowHskt?: boolean }
): any {
  if (!plan) return plan;

  const { scopeAnalysis, grade, subject } = context;

  // Enforce Non-Empty Objectives & Equipment Guard
  const isTv = String(subject).toLowerCase().includes('tiếng việt');
  const isTv1 = isTv && Number(grade) === 1;
  const isHdtn = String(subject || '').toLowerCase().includes('hoạt động trải nghiệm') || String(subject || '').toLowerCase().includes('hđtn');
  const title = context.topic || plan.title || 'Bài học';
  const cleanStrList = (arr: any): string[] => {
    if (!arr) return [];
    const l = Array.isArray(arr) ? arr : [arr];
    return l
      .map((s) => (typeof s === 'string' ? s.trim() : ''))
      .filter((s) => s && s !== '.' && s !== '..' && s !== '...' && s.toLowerCase() !== 'không có');
  };

  const specList = cleanStrList(plan.objectives?.specializedCompetence || plan.specializedCompetence);
  const genList = cleanStrList(plan.objectives?.generalCompetence || plan.generalCompetence);
  const qualList = cleanStrList(plan.objectives?.qualities || plan.qualities);

  const tEquipList = cleanStrList(plan.teachingEquipment?.teacher || plan.teacherEquipment);
  const sEquipList = cleanStrList(plan.teachingEquipment?.students || plan.studentEquipment);

  if (!plan.objectives) plan.objectives = {};

  const hasGenericSpec = specList.some((s) => s.startsWith('Phát triển kĩ năng đọc:') || s.startsWith('Phát triển kĩ năng viết:'));
  if (specList.length === 0 || hasGenericSpec) {
    plan.objectives.specializedCompetence = isTv
      ? [
          `Đọc đúng, rõ ràng bài ${title}; đọc đúng các từ ngữ khó, dễ phát âm sai; biết ngắt nghỉ phù hợp.`,
          `Hiểu nghĩa các từ ngữ trọng tâm của bài đọc; trả lời được các câu hỏi đọc hiểu theo nội dung bài.`,
          `Viết đúng câu trả lời cho câu hỏi đọc hiểu; chú ý viết hoa đầu câu, dấu phẩy và dấu chấm.`,
          `Trao đổi, lắng nghe, trình bày được ý kiến về nội dung bài học và liên hệ thực tế.`,
        ]
      : [
          `Nhận biết và vận dụng thành thạo kiến thức trọng tâm bài học "${title}".`,
          `Phát triển kĩ năng và năng lực đặc thù môn ${subject} Lớp ${grade} theo Chương trình GDPT 2018.`,
        ];
  } else {
    plan.objectives.specializedCompetence = specList;
  }

  if (genList.length === 0) {
    plan.objectives.generalCompetence = isTv
      ? [
          'Tự chủ và tự học: Chủ động luyện đọc, viết câu trả lời; tự sửa lỗi theo hướng dẫn.',
          'Giao tiếp và hợp tác: Luyện đọc theo cặp; trao đổi, trả lời câu hỏi và lắng nghe bạn.',
          'Giải quyết vấn đề và sáng tạo: Nhận biết và vận dụng kiến thức bài học vào thực tế.',
        ]
      : [
          'Tự chủ và tự học: Chủ động thao tác đồ dùng học tập, làm bài tập và tự kiểm tra kết quả.',
          'Giao tiếp và hợp tác: Trao đổi theo cặp/nhóm, lắng nghe và chia sẻ cách làm bài cùng bạn.',
          'Giải quyết vấn đề và sáng tạo: Nhận biết và vận dụng kiến thức bài học vào thực tế.',
        ];
  } else {
    plan.objectives.generalCompetence = genList;
  }

  if (qualList.length === 0) {
    plan.objectives.qualities = [
      'Trách nhiệm: Có ý thức giữ gìn sách vở, đồ dùng học tập và hoàn thành nhiệm vụ được giao.',
      'Chăm chỉ: Tích cực thực hiện nhiệm vụ học tập.',
      'Nhân ái: Biết giúp đỡ, hợp tác với bạn bè bằng lời nói thân thiện.',
      'Trung thực: Nhận ra và sửa lỗi; báo cáo kết quả bài làm trung thực.',
    ];
  } else {
    plan.objectives.qualities = qualList;
  }

  if (!plan.teachingEquipment) plan.teachingEquipment = {};
  if (tEquipList.length === 0) {
    plan.teachingEquipment.teacher = ['SGK, SGV, PowerPoint bài dạy.'];
  } else {
    plan.teachingEquipment.teacher = tEquipList;
  }

  if (sEquipList.length === 0) {
    plan.teachingEquipment.students = isTv
      ? [`SGK Tiếng Việt ${grade}, Vở bài tập, bảng con, bút chì.`]
      : [`SGK ${subject} ${grade}, Vở bài tập, bộ đồ dùng học tập, bảng con, bút chì.`];
  } else {
    plan.teachingEquipment.students = sEquipList.map((s) => s.replace(/[\s.;]+$/g, '').trim());
  }

  // If already generated by TV1 Rhyme Lesson Engine, preserve its structure and only evaluate checklist
  if (
    plan.isTv1RhymeLesson ||
    (Number(grade) === 1 && subject.includes('Tiếng Việt') && plan.periods?.length === 2 && plan.title?.includes('(2 TIẾT)'))
  ) {
    if (scopeAnalysis) {
      plan.curriculumScope = {
        learnedKnowledge: scopeAnalysis.learnedKnowledge,
        currentKnowledge: scopeAnalysis.currentKnowledge,
        futureKnowledge: scopeAnalysis.futureKnowledge,
        forbiddenWarmupKeywords: scopeAnalysis.forbiddenWarmupKeywords,
        suggestedWarmupContent: scopeAnalysis.suggestedWarmupContent,
        tv1Grounding: scopeAnalysis.tv1Grounding,
      };
    }
    plan.tv1Checklist = evaluateTv1RhymeChecklist(plan, scopeAnalysis?.tv1Grounding);
    return plan;
  }

  // Root activities
  if (isTv1) {
    const warmupGoalStr = `Huy động trải nghiệm về bài đọc "${title}" (hoặc ôn tập bài cũ), tạo hứng thú với bài đọc.`;
    plan.warmupGoal = warmupGoalStr;
    plan.warmupTime = '5 phút';
    if (plan.activities?.warmup) {
      plan.activities.warmup.name = '1. Hoạt động mở đầu (5 phút)';
      plan.activities.warmup.time = '5 phút';
      plan.activities.warmup.goal = warmupGoalStr;
    }

    const explorationGoalStr = 'Đọc đúng câu, đoạn, toàn bài; hiểu một số từ ngữ.';
    plan.explorationGoal = explorationGoalStr;
    plan.explorationTime = 'Khoảng 27 phút';
    if (plan.activities?.exploration) {
      plan.activities.exploration.name = '2. Hoạt động Hình thành kiến thức mới';
      plan.activities.exploration.time = 'Khoảng 27 phút';
      plan.activities.exploration.goal = explorationGoalStr;
    }

    const practiceGoalStr = 'Đọc lại một số từ khó; chia sẻ một thông tin nhớ được sau khi đọc và kết nối nhiệm vụ tìm hiểu bài ở Tiết 2.';
    plan.practiceGoal = practiceGoalStr;
    plan.practiceTime = '3 phút';
    if (plan.activities?.practice) {
      plan.activities.practice.name = '3. Hoạt động củng cố và kết nối (3 phút)';
      plan.activities.practice.time = '3 phút';
      plan.activities.practice.goal = practiceGoalStr;
      plan.activities.practice.procedure = `- GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc.\n- GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.`;
      plan.activities.practice.teacherActions = '- Chỉ một số từ khó để HS đọc lại; nhận xét việc luyện đọc và kết nối sang Tiết 2.';
      plan.activities.practice.studentActions = '+ Đọc lại từ khó theo chỉ định; chia sẻ một thông tin nhớ được sau khi đọc.';
      plan.activities.practice.questionsAndAnswers = undefined;
      plan.activities.practice.differentiatedQuestions = undefined;
      plan.activities.practice.assessmentAndConsolidation = 'Giáo viên nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.';
    }

    // Tiết 1 kết thúc tại Hoạt động củng cố và kết nối (3 phút), không có hoạt động vận dụng riêng ở Tiết 1
    if (plan.activities?.application) {
      delete plan.activities.application;
    }
  }

  if (plan.warmupProcedure) {
    plan.warmupProcedure = sanitizeAndEnforcePedagogy(plan.warmupProcedure, 'warmup', context);
  }
  if (plan.warmupQA) {
    plan.warmupQA = sanitizeWarmupQA(plan.warmupQA, context);
  }
  if (plan.explorationProcedure) {
    plan.explorationProcedure = sanitizeAndEnforcePedagogy(plan.explorationProcedure, 'exploration', context);
  }
  if (plan.practiceProcedure) {
    plan.practiceProcedure = sanitizeAndEnforcePedagogy(plan.practiceProcedure, 'practice', context);
  }
  if (plan.applicationProcedure) {
    plan.applicationProcedure = sanitizeAndEnforcePedagogy(plan.applicationProcedure, 'application', context);
  }

  // Periods activities
  if (plan.periods && Array.isArray(plan.periods)) {
    plan.periods.forEach((p: any) => {
      const pCtx = { ...context, periodTitle: p.periodTitle || `Tiết ${p.periodIndex}` };
      if (isTv1 && p.periodIndex === 1) {
        if (p.activities?.practice) {
          p.activities.practice.name = '3. Hoạt động củng cố và kết nối (3 phút)';
          p.activities.practice.time = '3 phút';
          p.activities.practice.goal = 'Đọc lại một số từ khó; chia sẻ một thông tin nhớ được sau khi đọc và kết nối nhiệm vụ tìm hiểu bài ở Tiết 2.';
          p.activities.practice.procedure = `- GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc.\n- GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.`;
          p.activities.practice.teacherActions = '- Chỉ một số từ khó để HS đọc lại; nhận xét việc luyện đọc và kết nối sang Tiết 2.';
          p.activities.practice.studentActions = '+ Đọc lại từ khó theo chỉ định; chia sẻ một thông tin nhớ được sau khi đọc.';
          p.activities.practice.questionsAndAnswers = undefined;
          p.activities.practice.differentiatedQuestions = undefined;
          p.activities.practice.assessmentAndConsolidation = 'Giáo viên nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.';
        }
        if (p.activities?.application) {
          delete p.activities.application;
        }
      }

      if (isTv1 && p.periodIndex === 2) {
        if (!p.activities) p.activities = {};
        const p2ExplorationProc = `- HS đọc thầm lại bài, quan sát tranh, trao đổi nhóm đôi các câu hỏi ở mục 3 SGK của bài đọc "${title}". Mỗi HS đều có lượt hỏi và trả lời.
- GV nhắc HS tìm thông tin trong bài trước khi trả lời; hỗ trợ HS còn lúng túng bằng phần đầu câu.
- GV tổ chức chia sẻ lần lượt từng câu hỏi đọc hiểu:
  + GV nêu câu hỏi thứ nhất trong SGK; HS chỉ tranh hoặc chi tiết văn bản để trả lời.
  + Các bạn lắng nghe, bổ sung; GV thống nhất ý.
  + GV tiếp tục trao đổi các câu hỏi tiếp theo; khuyến khích HS trả lời đủ ý, rõ lời; chấp nhận cách diễn đạt khác đúng nội dung.
- GV nêu tình huống liên hệ thực tế gắn với bài học "${title}"; tất cả HS suy nghĩ, chia sẻ lời khuyên với bạn bên cạnh; một số HS chia sẻ trước lớp.
- GV quan sát lượt tham gia, khả năng tìm thông tin, trả lời đúng ý và lắng nghe bạn để nhận xét, hỗ trợ kịp thời.
- GV chốt nội dung cốt lõi của bài đọc và ý nghĩa giáo dục.`;

        p.activities.exploration = {
          name: '2. Hoạt động khám phá và trả lời câu hỏi (15 phút)',
          time: '15 phút',
          goal: 'Hiểu bài; biết dựa vào văn bản, tranh để trả lời thành câu.',
          procedure: p2ExplorationProc,
          expectedOutput: 'Học sinh hiểu bài, biết dựa vào văn bản và tranh để trả lời thành câu các câu hỏi đọc hiểu.',
          teacherActions: '- Hướng dẫn học sinh đọc thầm, tổ chức chia sẻ câu hỏi đọc hiểu mục 3, nêu tình huống và chốt bài học.',
          studentActions: '+ Đọc thầm bài đọc, làm việc nhóm đôi, chỉ tranh trả lời câu hỏi và tham gia giải quyết tình huống.',
          assessmentAndConsolidation: 'Giáo viên quan sát, nhận xét và chốt nội dung cốt lõi của bài đọc.',
        };
        p.explorationProcedure = p2ExplorationProc;

        const p2PracticeProc = `- HS đọc yêu cầu mục 4 và phần đầu câu trong SGK của bài đọc "${title}".
- HS nhắc lại câu trả lời; GV ghi mẫu câu hoàn chỉnh lên bảng.
- GV cùng HS nhận xét: Viết hoa chữ cái đầu câu, đặt các dấu câu phù hợp (dấu phẩy, dấu chấm).
- HS đọc lại câu, xác định tiếng/từ dễ viết sai chính tả; viết bảng con khi cần.
- HS viết câu vào vở.
- GV quan sát tư thế ngồi, cách cầm bút, khoảng cách giữa các chữ; hỗ trợ HS viết chậm.
- HS tự đọc, kiểm tra đủ từ, chữ viết hoa, dấu câu; đổi vở theo cặp, chỉ vị trí bạn cần xem lại rồi tự sửa bài của mình.
- GV nhận xét một số bài, nêu điểm làm được và việc cần điều chỉnh.
- GV chốt: Câu trả lời cần đúng nội dung, đủ ý; khi viết chú ý chữ viết hoa và dấu câu.`;

        p.activities.practice = {
          name: '3. Hoạt động luyện tập và viết câu trả lời (14 phút)',
          time: '14 phút',
          goal: 'Viết đúng câu trả lời; chú ý viết hoa và dấu câu.',
          procedure: p2PracticeProc,
          expectedOutput: 'Học sinh viết đúng chính tả câu trả lời vào vở, viết hoa đầu câu và đặt dấu chấm cuối câu.',
          teacherActions: '- Ghi mẫu câu, hướng dẫn học sinh nhận xét quy tắc viết hoa và dấu câu, quan sát hỗ trợ HS viết chậm.',
          studentActions: '+ Đọc yêu cầu, nhắc lại câu trả lời, nhận diện chữ dễ sai, thực hành viết vào vở và đổi vở soát lỗi theo cặp.',
          assessmentAndConsolidation: 'Giáo viên nhận xét một số bài, nêu điểm làm được và việc cần điều chỉnh; chốt quy tắc viết câu.',
        };
        p.practiceProcedure = p2PracticeProc;

        const p2AppProc = `- HS nói với bạn bên cạnh câu liên hệ thực tế phù hợp với chủ đề bài học "${title}".
- Một số HS chia sẻ việc sẽ thực hiện ở nhà hoặc việc làm cụ thể gắn với bài học.
- GV nhận xét; nhắc nhở HS vận dụng bài học vào đời sống hàng ngày và chuẩn bị cho buổi học tiếp theo.`;

        p.activities.application = {
          name: '* Hoạt động vận dụng và kết thúc buổi học (3 phút)',
          time: '3 phút',
          goal: 'Vận dụng kiến thức bài học vào thực tế và kết thúc buổi học.',
          procedure: p2AppProc,
          expectedOutput: 'Học sinh biết chia sẻ việc làm thực tế liên hệ với bài học và chuẩn bị cho buổi học tiếp theo.',
          teacherActions: '- Gợi ý học sinh chia sẻ cùng bạn bên cạnh, nhận xét và dặn dò vận dụng thực tế.',
          studentActions: '+ Chia sẻ với bạn cùng bàn về việc làm thực tế, lắng nghe bạn và ghi nhớ dặn dò.',
          assessmentAndConsolidation: 'Giáo viên nhận xét tinh thần học tập của cả lớp, nhắc nhở giữ thói quen tốt và chuẩn bị bài sau.',
        };
        p.applicationProcedure = p2AppProc;
      }

      if (p.warmupProcedure) {
        p.warmupProcedure = sanitizeAndEnforcePedagogy(p.warmupProcedure, 'warmup', pCtx);
      }
      if (p.warmupQA) {
        p.warmupQA = sanitizeWarmupQA(p.warmupQA, pCtx);
      }

      const pLower = `${title} ${p.periodTitle || ''}`.toLowerCase();
      const pIsPracticeOnly =
        !isTv &&
        !isHdtn &&
        p.lessonPhase !== 'kham_pha_hoat_dong' &&
        (p.lessonPhase === 'luyen_tap' ||
          p.lessonPhase === 'on_tap' ||
          pLower.includes('luyện tập chung') ||
          pLower.includes('em làm được những gì') ||
          pLower.includes('ôn tập'));

      if (pIsPracticeOnly) {
        p.explorationProcedure = '';
        p.explorationGoal = '';
        p.explorationTime = '';
        if (p.activities?.exploration) {
          delete p.activities.exploration;
        }
      } else if (p.explorationProcedure) {
        p.explorationProcedure = sanitizeAndEnforcePedagogy(p.explorationProcedure, 'exploration', pCtx);
      }

      if (p.practiceProcedure) {
        p.practiceProcedure = sanitizeAndEnforcePedagogy(p.practiceProcedure, 'practice', pCtx);
      }
      if (p.applicationProcedure) {
        p.applicationProcedure = sanitizeAndEnforcePedagogy(p.applicationProcedure, 'application', pCtx);
      }

      if (!isTv) {
        if (!pIsPracticeOnly && p.activities?.exploration && p.explorationProcedure) {
          p.activities.exploration.procedure = p.explorationProcedure;
        }
        if (p.activities?.practice && p.practiceProcedure) {
          p.activities.practice.procedure = p.practiceProcedure;
        }
        if (p.activities?.application && p.applicationProcedure) {
          p.activities.application.procedure = p.applicationProcedure;
        }
      }

      // Scrub any leaked TV1 phrases from non-TV periods
      if (!isTv) {
        const tvLeak = /âm\/vần|tiếng khóa|luyện đọc toàn bài|luyện đọc tiếng|từ ngữ ứng dụng|vở tập viết|đọc trơn/i;
        if (tvLeak.test(p.explorationGoal || '')) p.explorationGoal = '';
        if (tvLeak.test(p.practiceGoal || '')) p.practiceGoal = `Thực hành giải quyết các bài tập SGK của ${p.periodTitle || title}.`;
        if (tvLeak.test(p.applicationGoal || '')) p.applicationGoal = `Vận dụng kiến thức bài "${title}" vào tình huống thực tế gần gũi.`;
        if (p.activities?.practice && tvLeak.test(p.activities.practice.goal || '')) {
          p.activities.practice.goal = `Thực hành giải quyết các bài tập SGK của ${p.periodTitle || title}.`;
        }
        if (p.activities?.application && tvLeak.test(p.activities.application.goal || '')) {
          p.activities.application.goal = `Vận dụng kiến thức bài "${title}" vào tình huống thực tế gần gũi.`;
        }
        if (p.activities?.application && tvLeak.test(p.activities.application.name || '')) {
          p.activities.application.name = 'Hoạt động Vận dụng, trải nghiệm';
        }
      }
    });

    if (!isTv) {
      const p0 = plan.periods[0];
      const p0Lower = `${title} ${p0?.periodTitle || ''}`.toLowerCase();
      const firstPeriodPracticeOnly =
        !isHdtn &&
        p0 &&
        p0.lessonPhase !== 'kham_pha_hoat_dong' &&
        (p0.lessonPhase === 'luyen_tap' ||
          p0.lessonPhase === 'on_tap' ||
          p0Lower.includes('luyện tập chung') ||
          p0Lower.includes('em làm được những gì') ||
          p0Lower.includes('ôn tập'));
      if (firstPeriodPracticeOnly) {
        plan.explorationProcedure = '';
        plan.explorationGoal = '';
        plan.explorationTime = '';
        if (plan.activities?.exploration) {
          delete plan.activities.exploration;
        }
      }
      const tvLeak = /âm\/vần|tiếng khóa|luyện đọc toàn bài|luyện đọc tiếng|từ ngữ ứng dụng|vở tập viết|đọc trơn/i;
      if (tvLeak.test(plan.explorationGoal || '')) plan.explorationGoal = '';
      if (tvLeak.test(plan.practiceGoal || '')) plan.practiceGoal = `Thực hành giải quyết các bài tập SGK của bài "${title}".`;
      if (tvLeak.test(plan.applicationGoal || '')) plan.applicationGoal = `Vận dụng kiến thức bài "${title}" vào tình huống thực tế gần gũi.`;
      if (plan.activities?.practice && tvLeak.test(plan.activities.practice.goal || '')) {
        plan.activities.practice.goal = `Thực hành giải quyết các bài tập SGK của bài "${title}".`;
      }
      if (plan.activities?.application && tvLeak.test(plan.activities.application.goal || '')) {
        plan.activities.application.goal = `Vận dụng kiến thức bài "${title}" vào tình huống thực tế gần gũi.`;
      }
      if (plan.activities?.application && tvLeak.test(plan.activities.application.name || '')) {
        plan.activities.application.name = 'Hoạt động Vận dụng, trải nghiệm';
      }
    }

    if (isTv1) {
      delete plan.digitalIntegrationNotes;
      delete plan.integrationInfo;
      delete plan.realLifeConnection;
      plan.postLessonReflection = '................................................................................................................................................\n................................................................................................................................................';
      if (plan.activities?.application) {
        delete plan.activities.application;
      }
    }
  }

  // SPECIFIC GROUNDING ENFORCEMENT FOR GRADE 1 TIẾNG VIỆT RHYME LESSONS
  if (Number(grade) === 1 && subject.includes('Tiếng Việt') && scopeAnalysis?.tv1Grounding) {
    auditAndEnforceTv1RhymeLesson(plan, scopeAnalysis.tv1Grounding);
  }

  // Attach 14-Point Checklist Assessment
  if (Number(grade) === 1 && subject.includes('Tiếng Việt')) {
    plan.tv1Checklist = evaluateTv1RhymeChecklist(plan, scopeAnalysis?.tv1Grounding);
  }

  // Attach curriculum scope breakdown for UI and transparency
  if (scopeAnalysis) {
    plan.curriculumScope = {
      learnedKnowledge: scopeAnalysis.learnedKnowledge,
      currentKnowledge: scopeAnalysis.currentKnowledge,
      futureKnowledge: scopeAnalysis.futureKnowledge,
      forbiddenWarmupKeywords: scopeAnalysis.forbiddenWarmupKeywords,
      suggestedWarmupContent: scopeAnalysis.suggestedWarmupContent,
      tv1Grounding: scopeAnalysis.tv1Grounding,
    };
  }

  return plan;
}
