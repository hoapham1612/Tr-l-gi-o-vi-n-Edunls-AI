/**
 * EDUNLS AI - Official Curriculum Progression & Prerequisite Knowledge Tracker
 * Implements strict progression control (ĐÃ HỌC - ĐANG HỌC - CHƯA HỌC)
 * according to CT GDPT 2018 and official textbooks (Kết nối tri thức, Cánh Diều, Chân trời sáng tạo).
 */

import { TV1_TAP1_KNTT_LESSONS } from './tv1Tap1HanhTrangSo';

export interface CurriculumScopeAnalysis {
  grade: number;
  subject: string;
  textbook: string;
  week: number;
  topic: string;
  periodNumber?: number;
  lessonNumber?: number;

  // 3 Internal Knowledge Groups
  learnedKnowledge: {
    summary: string;
    items: string[];
    precedingLesson?: string;
  };
  currentKnowledge: {
    summary: string;
    items: string[];
    coreConcept: string;
  };
  futureKnowledge: {
    summary: string;
    items: string[];
    nextLesson?: string;
  };

  // Guardrail enforcement
  forbiddenWarmupKeywords: string[];
  suggestedWarmupContent: {
    description: string;
    sampleQuestions: Array<{ question: string; answer: string }>;
    validVocabulary: string[];
  };

  // SGK Grounding for Grade 1 Sound & Rhyme (Chuẩn hóa SGK Kết nối tri thức)
  tv1Grounding?: Tv1RhymeLessonGrounding;
}

export interface Tv1RhymeLessonGrounding {
  lessonNum: number;
  week: number;
  title: string;
  periods: number;
  textbook: string;
  // Step a: Nhận biết
  recognitionImage: string;
  recognitionDialog: Array<{ teacherQ: string; studentA: string }>;
  recognitionSentence: string;
  recognitionTeacherConsolidation: string;
  // Step b: Đọc vần
  rhymes: Array<{
    rhyme: string;
    structure: string;
    spelling: string;
    reading: string;
  }>;
  rhymeComparison: {
    similar: string;
    different: string;
  };
  sampleModel: {
    word: string;
    structure: string;
    spelling: string;
  };
  rhymeTeacherConsolidation: string;
  // Step c: Đọc tiếng SGK
  readingWords: Array<{
    word: string;
    rhymeContained: string;
    spelling: string;
  }>;
  readingWordsTeacherConsolidation: string;
  // Step d: Đọc từ ngữ và giải nghĩa từ
  vocabularyPhrases: Array<{
    phrase: string;
    contextImage: string;
    rhymeFocus: string;
    pedagogicalDefinition: string;
  }>;
  vocabularyTeacherConsolidation: string;
  // Tiết 1: Luyện viết bảng con
  slateWriting: {
    content: string;
    spec: string;
  };
  // Tiết 2: Viết vở Tập viết 1
  notebookWriting: {
    content: string;
  };
  // Tiết 2: Đọc câu ứng dụng
  applicationReading: {
    sentence: string;
    rhymeFound: string;
    comprehensionQA: Array<{ teacherQ: string; studentA: string }>;
  };
  // Tiết 2: Nói và nghe
  speakingTopic: {
    topic: string;
    imagePrompt: string;
    guidingQuestions: Array<{ teacherQ: string; studentA: string }>;
  };
  // Warmup prior lesson (ONLY learned prerequisite!)
  warmupPrerequisite: {
    lessonTitle: string;
    wordsToReview: string[];
    forbiddenWords: string[];
  };
}

// ==========================================
// 1. TIẾNG VIỆT LỚP 1 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
// ==========================================
interface Tv1LessonEntry {
  lessonNum: number;
  week: number;
  title: string;
  rhymesOrLetters: string[];
  sampleWords: string[];
}

export const TV1_KNTT_PROGRESSION: Tv1LessonEntry[] = TV1_TAP1_KNTT_LESSONS.map((l) => ({
  lessonNum: l.lessonNum,
  week: l.week,
  title: l.title,
  rhymesOrLetters: l.soundsOrRhymes,
  sampleWords: [],
}));

export const TV1_RHYME_LESSON_GROUNDINGS: Tv1RhymeLessonGrounding[] = [];

// ==========================================
// 2. CURRICULUM PROGRESSION ENGINE
// ==========================================

export class CurriculumProgressionEngine {
  /**
   * Phân tích tiến độ và xác định chính xác 3 phân loại: ĐÃ HỌC, ĐANG HỌC, CHƯA HỌC
   */
  public static analyzeScope(params: {
    grade: number;
    subject: string;
    textbook?: string;
    week?: number;
    topic: string;
    periodNumber?: number;
  }): CurriculumScopeAnalysis {
    const { grade, subject, textbook = 'Kết nối tri thức với cuộc sống', week = 1, topic, periodNumber } = params;

    const normTopic = (topic || '').trim().toLowerCase();
    const cleanSubject = (subject || '').trim();

    // 1. Phân tích riêng cho Tiếng Việt Lớp 1
    if (Number(grade) === 1 && cleanSubject.includes('Tiếng Việt')) {
      return this.analyzeTiengViet1Scope(normTopic, week, periodNumber, textbook);
    }

    // 2. Phân tích riêng cho Toán Lớp 1-5
    if (cleanSubject.includes('Toán')) {
      return this.analyzeMathScope(Number(grade), normTopic, week, periodNumber, textbook);
    }

    // 3. Phân tích cho Tiếng Việt Lớp 2-5
    if (cleanSubject.includes('Tiếng Việt')) {
      return this.analyzeTiengVietPrimaryScope(Number(grade), normTopic, week, periodNumber, textbook);
    }

    // 4. Mặc định cho các môn học khác (TNXH, Khoa học, Lịch sử - Địa lí, Đạo đức, HĐTN)
    return this.analyzeGeneralScope(Number(grade), cleanSubject, normTopic, week, periodNumber, textbook);
  }

  /**
   * Truy xuất Ngữ liệu chuẩn SGK Tiếng Việt 1 dạng bài Âm, Vần
   */
  public static getTv1RhymeGrounding(topicOrLessonNum: string | number): Tv1RhymeLessonGrounding | undefined {
    if (typeof topicOrLessonNum === 'number') {
      return TV1_RHYME_LESSON_GROUNDINGS.find((g) => g.lessonNum === topicOrLessonNum);
    }
    const str = (topicOrLessonNum || '').toString().toLowerCase();
    const match = str.match(/bài\s*(\d+)/i);
    if (match) {
      const num = parseInt(match[1], 10);
      const found = TV1_RHYME_LESSON_GROUNDINGS.find((g) => g.lessonNum === num);
      if (found) return found;
    }
    return TV1_RHYME_LESSON_GROUNDINGS.find(
      (g) =>
        str.includes(g.title.toLowerCase()) ||
        g.rhymes.some((r) => str.includes(r.rhyme.toLowerCase()))
    );
  }

  /**
   * Phân tích chuyên sâu cho Tiếng Việt Lớp 1 (Kết nối tri thức)
   */
  private static analyzeTiengViet1Scope(
    normTopic: string,
    week: number,
    periodNumber: number | undefined,
    textbook: string
  ): CurriculumScopeAnalysis {
    // Nếu là Học kì II (Tuần >= 19 hoặc Tập hai): Toàn bộ âm vần Học kì I đã học xong
    if (week >= 19) {
      return {
        grade: 1,
        subject: 'Tiếng Việt',
        textbook,
        week,
        topic: normTopic,
        learnedKnowledge: {
          summary: 'Toàn bộ các âm, chữ cái và vần đã học trong Học kì I (Tập một: Bài 1 đến Bài 84). Học sinh đã đọc trơn tốt và nắm vững quy tắc chính tả.',
          items: ['Toàn bộ âm/chữ cái và vần Tập một'],
        },
        currentKnowledge: {
          summary: `Kiến thức trọng tâm (${normTopic}): Đọc đúng, đọc hiểu văn bản, phát triển vốn từ theo chủ điểm và rèn kĩ năng viết/nói nghe.`,
          items: [normTopic],
          coreConcept: normTopic,
        },
        futureKnowledge: {
          summary: 'Các chủ điểm và bài đọc hiểu tiếp theo trong Học kì II.',
          items: [],
        },
        forbiddenWarmupKeywords: [],
        suggestedWarmupContent: {
          description: 'Khởi động kết nối vào bài học',
          validVocabulary: [],
          sampleQuestions: [
            {
              question: 'Em hãy chia sẻ những điều thú vị em đã học được hoặc trải nghiệm ở trường gần đây:',
              answer: 'Học sinh hào hứng chia sẻ về những tiến bộ trong việc đọc truyện tranh, làm toán và vui chơi cùng bạn bè.',
            },
          ],
        },
      };
    }

    // Trích xuất số bài
    const lessonMatch = normTopic.match(/bài\s*(\d+)/i);
    let targetLessonNum = lessonMatch ? parseInt(lessonMatch[1], 10) : 0;

    // Nếu không có số bài, tìm theo từ khóa vần
    if (!targetLessonNum) {
      if (normTopic.includes('an') || normTopic.includes('ăn') || normTopic.includes('ân')) targetLessonNum = 31;
      else if (normTopic.includes('im') || normTopic.includes('um') || normTopic.includes('em') || normTopic.includes('êm')) targetLessonNum = 37;
      else if (normTopic.includes('i') && normTopic.includes('k')) targetLessonNum = 11;
    }

    const currentEntry = TV1_KNTT_PROGRESSION.find((e) => e.lessonNum === targetLessonNum);
    const tv1Grounding = this.getTv1RhymeGrounding(targetLessonNum || normTopic);

    if (currentEntry) {
      const targetNum = currentEntry.lessonNum;
      const precedingEntries = TV1_KNTT_PROGRESSION.filter((e) => e.lessonNum < targetNum);
      const followingEntries = TV1_KNTT_PROGRESSION.filter((e) => e.lessonNum > targetNum);
      const lastPreceding = precedingEntries.length > 0 ? precedingEntries[precedingEntries.length - 1] : null;

      // Danh sách âm/vần ĐÃ HỌC
      const learnedRhymes = Array.from(new Set(precedingEntries.flatMap((e) => e.rhymesOrLetters)));
      // Danh sách âm/vần ĐANG HỌC
      const currentRhymes = currentEntry.rhymesOrLetters;
      // Danh sách âm/vần CHƯA HỌC
      const futureRhymes = Array.from(new Set(followingEntries.flatMap((e) => e.rhymesOrLetters)));

      // Từ ngữ đã học (hợp lệ để ôn tập)
      const validVocab = precedingEntries.flatMap((e) => e.sampleWords).slice(-15);

      // Từ khóa NGHIÊM CẤM xuất hiện trong câu hỏi ôn tập / khởi động
      const forbiddenWarmup = [...futureRhymes];
      // Nếu là Bài 31, cấm đặc biệt 'im', 'um', 'en', 'ên', 'in', 'un', 'om', 'ôm', 'ơm', 'em', 'êm'
      if (targetNum === 31) {
        forbiddenWarmup.push('im', 'um', 'em', 'êm', 'om', 'ôm', 'ơm', 'en', 'ên', 'in', 'un', 'op', 'ôp', 'ơp');
      }

      const sampleQuestions = lastPreceding
        ? [
            {
              question: `Các con hãy cùng đọc to các vần và từ ngữ đã học ở ${lastPreceding.title}:`,
              answer: `Học sinh đọc to, rõ ràng các vần [${lastPreceding.rhymesOrLetters.join(', ')}] và từ mẫu [${lastPreceding.sampleWords.slice(0, 3).join(', ')}].`,
            },
            {
              question: `Ai có thể tìm một tiếng hoặc từ có chứa vần đã học trong bài trước (${lastPreceding.rhymesOrLetters.slice(0, 2).join(', ')})?`,
              answer: `Học sinh tự tin nêu ví dụ chính xác dựa trên bài đã học.`,
            },
          ]
        : [
            {
              question: 'Các con hãy cùng hát bài hát vui nhộn làm quen với bảng chữ cái!',
              answer: 'Cả lớp hào hứng hát và vận động theo giai điệu.',
            },
          ];

      return {
        grade: 1,
        subject: 'Tiếng Việt',
        textbook,
        week: currentEntry.week || week,
        topic: currentEntry.title,
        periodNumber,
        lessonNumber: targetNum,

        learnedKnowledge: {
          summary: `Toàn bộ các âm/chữ cái và vần đã học từ Bài 1 đến Bài ${targetNum - 1} (${learnedRhymes.slice(-12).join(', ')}...).`,
          items: learnedRhymes,
          precedingLesson: lastPreceding ? `${lastPreceding.title} (gồm: ${lastPreceding.rhymesOrLetters.join(', ')})` : 'Bài học trước',
        },
        currentKnowledge: {
          summary: `Kiến thức trọng tâm bài ${targetNum}: Nhận biết, đánh vần, đọc trơn, viết đúng các vần ${currentRhymes.map((r) => `"${r}"`).join(', ')}.`,
          items: currentRhymes,
          coreConcept: `Vần ${currentRhymes.join(', ')} và tiếng/từ khóa ứng dụng (${currentEntry.sampleWords.slice(0, 4).join(', ')})`,
        },
        futureKnowledge: {
          summary: `Các vần thuộc các bài sau (từ Bài ${targetNum + 1} trở đi: ${futureRhymes.slice(0, 8).join(', ')}...). TUYỆT ĐỐI KHÔNG đưa vào câu hỏi ôn tập.`,
          items: futureRhymes,
          nextLesson: followingEntries[0]?.title || 'Bài học sau',
        },

        forbiddenWarmupKeywords: Array.from(new Set(forbiddenWarmup)),
        suggestedWarmupContent: {
          description: `Ôn tập kiến thức bài liền kề trước đó (${lastPreceding ? lastPreceding.title : 'bài trước'}) với các âm/vần [${lastPreceding ? lastPreceding.rhymesOrLetters.join(', ') : 'đã học'}]. Tuyệt đối không kiểm tra vần ${futureRhymes.slice(0, 4).join(', ')}.`,
          sampleQuestions,
          validVocabulary: validVocab,
        },
        tv1Grounding,
      };
    }

    // Fallback cho bài TV1 chưa có trong bảng
    return {
      grade: 1,
      subject: 'Tiếng Việt',
      textbook,
      week,
      topic: normTopic,
      periodNumber,
      lessonNumber: targetLessonNum,
      learnedKnowledge: {
        summary: `Các âm, vần và từ ngữ đã học ở các tuần trước (Tuần 1 đến Tuần ${Math.max(1, week - 1)}).`,
        items: ['Các âm chữ cái cơ bản', 'Các vần đã học ở tuần trước'],
        precedingLesson: `Bài học thuộc Tuần ${Math.max(1, week - 1)}`,
      },
      currentKnowledge: {
        summary: `Nội dung bài học hiện tại: ${normTopic}.`,
        items: [normTopic],
        coreConcept: normTopic,
      },
      futureKnowledge: {
        summary: `Các âm, vần thuộc các tuần sau (sau Tuần ${week}). Tuyệt đối không đưa vào ôn tập.`,
        items: ['Kiến thức tuần kế tiếp'],
      },
      forbiddenWarmupKeywords: [],
      suggestedWarmupContent: {
        description: 'Ôn tập nhẹ nhàng các âm, vần đã học ở bài trước.',
        sampleQuestions: [{ question: 'Nhắc lại bài học trước', answer: 'Học sinh nhắc lại.' }],
        validVocabulary: [],
      },
      tv1Grounding,
    };
  }

  /**
   * Phân tích tiến độ môn Toán Lớp 1-5
   */
  private static analyzeMathScope(
    grade: number,
    normTopic: string,
    week: number,
    periodNumber: number | undefined,
    textbook: string
  ): CurriculumScopeAnalysis {
    let learnedSummary = '';
    let currentSummary = '';
    let futureSummary = '';
    let forbidden: string[] = [];

    if (grade === 1) {
      if (week <= 4 || normTopic.includes('hình') || normTopic.includes('số')) {
        learnedSummary = 'Nhận biết các hình phẳng cơ bản (vuông, tròn, tam giác, chữ nhật), so sánh nhiều hơn - ít hơn, đếm các số trong phạm vi 10.';
        currentSummary = 'Các số trong phạm vi 10 hoặc đếm, đọc, viết, so sánh số.';
        futureSummary = 'Phép cộng, phép trừ trong phạm vi 10, các số có 2 chữ số, phép cộng trừ qua 10.';
        forbidden = ['phép cộng', 'phép trừ', 'phép nhân', 'phép chia', 'phân số', 'chục và đơn vị', 'số 20'];
      } else if (normTopic.includes('phép cộng') || normTopic.includes('cộng')) {
        learnedSummary = 'Đếm, đọc, viết, so sánh các số trong phạm vi 10, nhận biết ý nghĩa gộp lại.';
        currentSummary = 'Bản chất phép cộng trong phạm vi 10, thao tác que tính gộp đồ vật, bảng cộng.';
        futureSummary = 'Phép trừ, phép tính trong phạm vi 20, phép cộng có nhớ, phép nhân chia.';
        forbidden = ['phép trừ', 'phép nhân', 'phép chia', 'phân số', 'phạm vi 100', 'phép tính có nhớ'];
      } else {
        learnedSummary = 'Kiến thức Toán đã học ở các tuần trước.';
        currentSummary = `Trọng tâm bài ${normTopic}.`;
        futureSummary = 'Các dạng toán ở các tuần sau.';
        forbidden = ['phép nhân', 'phép chia', 'phân số'];
      }
    } else if (grade === 4) {
      if (normTopic.includes('phép cộng phân số') || normTopic.includes('cộng phân số')) {
        learnedSummary = 'Khái niệm phân số, phân số bằng nhau, rút gọn phân số, quy đồng mẫu số hai phân số.';
        currentSummary = normTopic.includes('tiết 2') || normTopic.includes('tiếp theo')
          ? 'Cộng hai phân số khác mẫu số (thông qua quy đồng mẫu số).'
          : 'Cộng hai phân số cùng mẫu số, tính chất giao hoán của phép cộng phân số.';
        futureSummary = 'Phép trừ phân số, phép nhân phân số, phép chia phân số, tìm phân số của một số.';
        forbidden = ['phép trừ phân số', 'phép nhân phân số', 'phép chia phân số', 'số thập phân'];
      } else {
        learnedSummary = 'Số tự nhiên, phép tính với số tự nhiên, hình học đã học.';
        currentSummary = `Nội dung bài ${normTopic}.`;
        futureSummary = 'Kiến thức thuộc các tuần sau.';
        forbidden = ['số thập phân', 'hình thang'];
      }
    } else {
      learnedSummary = `Kiến thức Toán lớp ${grade} đã học ở các tuần trước.`;
      currentSummary = `Kiến thức trọng tâm bài ${normTopic}.`;
      futureSummary = `Các dạng toán ở các tuần sau.`;
      forbidden = [];
    }

    return {
      grade,
      subject: 'Toán',
      textbook,
      week,
      topic: normTopic,
      periodNumber,
      learnedKnowledge: {
        summary: learnedSummary,
        items: [learnedSummary],
      },
      currentKnowledge: {
        summary: currentSummary,
        items: [currentSummary],
        coreConcept: currentSummary,
      },
      futureKnowledge: {
        summary: futureSummary,
        items: [futureSummary],
      },
      forbiddenWarmupKeywords: forbidden,
      suggestedWarmupContent: {
        description: 'Tổ chức trò chơi khởi động vận dụng kiến thức đã học ở bài trước.',
        sampleQuestions: [
          {
            question: 'Nhắc lại quy tắc hoặc kết quả bài tập đã thực hiện ở bài trước?',
            answer: 'Học sinh trả lời chuẩn xác dựa trên kiến thức cũ.',
          },
        ],
        validVocabulary: [],
      },
    };
  }

  /**
   * Phân tích tiến độ Tiếng Việt Lớp 2-5
   */
  private static analyzeTiengVietPrimaryScope(
    grade: number,
    normTopic: string,
    week: number,
    periodNumber: number | undefined,
    textbook: string
  ): CurriculumScopeAnalysis {
    let learned = `Các bài đọc, từ ngữ, quy tắc ngữ pháp đã học từ Tuần 1 đến Tuần ${Math.max(1, week - 1)}.`;
    let current = `Bài học Tuần ${week}: ${normTopic}.`;
    let future = `Các bài đọc và kiến thức luyện từ và câu của các tuần sau Tuần ${week}.`;
    let forbidden: string[] = [];

    if (grade === 3 && (normTopic.includes('cậu học sinh mới') || week === 4)) {
      learned = 'Các bài đọc Tuần 1-3 (Ngày gặp lại, Cánh rừng trong nắng, Mùa hè lấp lánh...), từ ngữ về bạn bè, trường lớp, dấu chấm, dấu hỏi, dấu than.';
      current = 'Bài "Cậu học sinh mới": Luyện đọc đúng, đọc hiểu ý nghĩa lòng say mê học tập của nhà bác học Lu-i Pa-xtơ, dấu hai chấm.';
      future = 'Các bài đọc Tuần 5 trở đi (Bàn tay cô giáo, Tiếng ru...), biện pháp tu từ so sánh mở rộng, nhân hóa, dấu ngoặc kép.';
      forbidden = ['nhân hóa', 'từ đồng nghĩa', 'từ trái nghĩa', 'đại từ', 'quan hệ từ'];
    } else if (grade === 5 && normTopic.includes('từ đồng nghĩa')) {
      learned = 'Từ đơn, từ phức (từ ghép, từ láy), mở rộng vốn từ ở lớp 4, quy tắc dùng từ đặt câu.';
      current = 'Từ đồng nghĩa (đồng nghĩa hoàn toàn và không hoàn toàn), tác dụng của từ đồng nghĩa trong diễn đạt.';
      future = 'Từ trái nghĩa, từ đồng âm, từ nhiều nghĩa, đại từ, quan hệ từ.';
      forbidden = ['từ đồng âm', 'từ nhiều nghĩa', 'đại từ', 'quan hệ từ', 'câu ghép'];
    }

    return {
      grade,
      subject: 'Tiếng Việt',
      textbook,
      week,
      topic: normTopic,
      periodNumber,
      learnedKnowledge: {
        summary: learned,
        items: [learned],
      },
      currentKnowledge: {
        summary: current,
        items: [current],
        coreConcept: current,
      },
      futureKnowledge: {
        summary: future,
        items: [future],
      },
      forbiddenWarmupKeywords: forbidden,
      suggestedWarmupContent: {
        description: 'Tổ chức trò chơi gợi nhớ bài đọc hoặc từ ngữ đã học ở bài trước.',
        sampleQuestions: [
          {
            question: 'Nhắc lại tên bài đọc hoặc chi tiết đáng nhớ nhất của bài học trước?',
            answer: 'Học sinh nêu tự tin chi tiết bài đọc trước.',
          },
        ],
        validVocabulary: [],
      },
    };
  }

  /**
   * Phân tích tổng quát cho các môn khác
   */
  private static analyzeGeneralScope(
    grade: number,
    subject: string,
    normTopic: string,
    week: number,
    periodNumber: number | undefined,
    textbook: string
  ): CurriculumScopeAnalysis {
    return {
      grade,
      subject,
      textbook,
      week,
      topic: normTopic,
      periodNumber,
      learnedKnowledge: {
        summary: `Kiến thức môn ${subject} đã học từ Tuần 1 đến Tuần ${Math.max(1, week - 1)}.`,
        items: [`Nội dung Tuần 1 - ${Math.max(1, week - 1)}`],
      },
      currentKnowledge: {
        summary: `Mục tiêu và yêu cầu cần đạt của bài "${normTopic}".`,
        items: [normTopic],
        coreConcept: normTopic,
      },
      futureKnowledge: {
        summary: `Các chủ đề và bài học của các tuần sau Tuần ${week}. Tuyệt đối không đưa vào câu hỏi ôn tập kiểm tra.`,
        items: [`Nội dung sau Tuần ${week}`],
      },
      forbiddenWarmupKeywords: [],
      suggestedWarmupContent: {
        description: `Tạo hứng thú và liên hệ từ bài học trước của môn ${subject}.`,
        sampleQuestions: [
          {
            question: `Qua bài học trước, các con đã nắm được hành vi hoặc kiến thức gì?`,
            answer: `Học sinh nêu lại hành vi hoặc hiểu biết tích cực từ bài trước.`,
          },
        ],
        validVocabulary: [],
      },
    };
  }
}
