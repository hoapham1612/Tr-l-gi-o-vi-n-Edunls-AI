/**
 * EDUNLS AI – BỘ QUY TẮC & NGỮ LIỆU CHUẨN SÁCH GIÁO VIÊN
 * MÔN HOẠT ĐỘNG TRẢI NGHIỆM LỚP 1 – KẾT NỐI TRI THỨC VỚI CUỘC SỐNG
 *
 * Nguồn chính thức NXBGDVN:
 * - Tổng Chủ biên: Bùi Sỹ Tụng | Chủ biên: Nguyễn Thanh Bình
 * - SGK Hoạt động trải nghiệm 1 (Mã 4698574271):
 *   https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-hoat-dong-trai-nghiem-1.4698574271
 * - SGV Hoạt động trải nghiệm 1 (Mã 4906423147):
 *   https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-hoat-dong-trai-nghiem-1.4906423147#page=0
 *
 * Cấu trúc năm học: 35 tuần × 3 tiết/tuần = 105 tiết
 * - Tiết 1: Sinh hoạt dưới cờ (SHDC) – 35 phút (Sân trường)
 * - Tiết 2: Hoạt động giáo dục theo chủ đề (HĐGDTCĐ) – 35 phút (Lớp học)
 * - Tiết 3: Sinh hoạt lớp (SHL) – 35 phút (Lớp học)
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export const HDTN_GRADE1_SGK_URL =
  'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-hoat-dong-trai-nghiem-1.4698574271';
export const HDTN_GRADE1_SGK_ID = '4698574271';
export const HDTN_GRADE1_SGV_URL =
  'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgv-hoat-dong-trai-nghiem-1.4906423147#page=0';
export const HDTN_GRADE1_SGV_ID = '4906423147';

export type HdtnSelectedKind = 'all' | 'shdc' | 'hdgdtcd' | 'shl';

export interface Grade1HdtnWeekSpec {
  week: number;
  themeNumber: number;
  themeTitle: string;
  lessonNumber?: number;
  lessonTitle: string;
  yccd: string[];
  shdcTitle: string;
  shdcActivity3Lines: string[];
  shdcChot: string;
  hdgdtcdTitle: string;
  hdgdtcdWarmup: string;
  hdgdtcdExplore: string;
  hdgdtcdPractice: string;
  hdgdtcdApply: string;
  hdgdtcdEquipmentTeacher: string[];
  hdgdtcdEquipmentStudent: string[];
  shlTitle: string;
  shlTopicActivity: string;
  shlChot: string;
}

export const HDTN_GRADE1_KNTT_WEEKS: Grade1HdtnWeekSpec[] = [
  // ==================== CHỦ ĐỀ 1: CHÀO NĂM HỌC MỚI (TUẦN 1–4) ====================
  {
    week: 1,
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Chào năm học mới',
    lessonNumber: 1,
    lessonTitle: 'Bài 1: Làm quen với bạn mới',
    yccd: [
      'Nhận biết được tên trường, tên lớp, tên cô giáo và một số bạn mới trong lớp.',
      'Mạnh dạn tự giới thiệu bản thân (tên, sở thích) và chủ động làm quen với bạn mới bằng thái độ thân thiện, lễ phép.',
      'Biết lắng nghe bạn nói và bước đầu thực hiện nề nếp xếp hàng, giữ trật tự trong lớp học.',
    ],
    shdcTitle: 'Lễ Khai giảng năm học mới và chào đón học sinh lớp 1',
    shdcActivity3Lines: [
      '– Người dẫn chương trình: Giới thiệu các tiết mục văn nghệ chào mừng năm học mới và chào đón học sinh lớp 1.',
      '+ HS: Vỗ tay hưởng ứng, hát và vận động nhẹ theo nhịp bài hát.',
      '– GV hoặc Tổng phụ trách Đội: Tổ chức trò chơi tập thể "Làm theo hiệu lệnh" (vỗ tay, giơ tay chào, mỉm cười thân thiện).',
      '+ HS: Lắng nghe và thực hiện đồng loạt theo hiệu lệnh.',
      '– GV chốt: Các con hãy giữ niềm vui ngày khai giảng để cùng nhau học tập chăm ngoan và kết thêm nhiều bạn mới nhé!',
    ],
    shdcChot: 'Lễ khai giảng đánh dấu khởi đầu năm học mới; các con hãy vui vẻ, tự tin và yêu thương bạn bè.',
    hdgdtcdTitle: 'Làm quen với bạn mới',
    hdgdtcdWarmup: 'Tổ chức hát và vận động theo bài "Lớp chúng ta đoàn kết" hoặc "Chào người bạn mới đến", kết nối giới thiệu bài "Làm quen với bạn mới".',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 1 (cảnh các bạn lớp 1 gặp gỡ, bắt tay chào hỏi, giới thiệu tên nhau); thảo luận cặp đôi về cách chào hỏi lịch sự, thân thiện khi gặp bạn mới.',
    hdgdtcdPractice: 'Thực hành trò chơi "Chuyền bóng làm quen" và sắm vai cặp đôi: nhìn vào mắt bạn, mỉm cười, nói "Chào bạn, mình tên là..., mình thích..., còn bạn tên là gì?".',
    hdgdtcdApply: 'Khuyến khích HS nhớ tên ít nhất 2–3 bạn mới trong tổ/lớp; giờ ra chơi chủ động chào hỏi và rủ bạn cùng chơi hòa đồng.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Kết nối tri thức với cuộc sống).', 'Tranh minh họa Bài 1, bóng nhỏ hoặc bông hoa chuyền tay, bài hát "Lớp chúng ta đoàn kết".'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, bảng tên cá nhân (nếu có).'],
    shlTitle: 'Sơ kết tuần 1 – Chia sẻ về trường, lớp và những người bạn mới quen',
    shlTopicActivity: 'GV tổ chức cho HS chia sẻ trong nhóm/lớp theo gợi ý: "Tuần đầu tiên đi học lớp 1, con đã làm quen được với những bạn nào? Con thích điều gì ở lớp mình?". Tổ chức hát múa tập thể bài "Tìm bạn thân".',
    shlChot: 'Tuần đầu tiên các con đã làm quen với trường lớp và có thêm nhiều bạn mới; tuần tới chúng mình tiếp tục giữ nề nếp đi học đúng giờ và thân thiện với bạn nhé!',
  },
  {
    week: 2,
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Chào năm học mới',
    lessonNumber: 2,
    lessonTitle: 'Bài 2: Những việc nên làm trong giờ học, giờ chơi (Tiết 1)',
    yccd: [
      'Nêu được những việc nên làm và không nên làm trong giờ học ở lớp 1.',
      'Bước đầu thực hiện ngồi học ngay ngắn, giơ tay phát biểu, giữ trật tự và lắng nghe thầy cô, bạn bè.',
    ],
    shdcTitle: 'Tìm hiểu nội quy nhà trường',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu ngắn gọn các quy định chính của nhà trường dành cho HS lớp 1 (đi học đúng giờ, mặc đồng phục gọn gàng, xếp hàng ra vào lớp, giữ vệ sinh sân trường, lễ phép chào thầy cô).',
      '– Người dẫn chương trình nêu câu hỏi đố vui "Đúng hay Sai":',
      '  + Câu 1: "Khi gặp thầy cô giáo trong sân trường, chúng ta khoanh tay và chào lễ phép. Đúng hay sai?"',
      '+ HS: Đồng thanh trả lời "Đúng ạ!" và thực hiện động tác khoanh tay chào.',
      '  + Câu 2: "Ăn quà xong vứt vỏ giấy ra sân trường. Đúng hay sai?"',
      '+ HS: Trả lời "Sai ạ! Phải bỏ rác vào thùng rác ạ."',
      '  + Câu 3: "Khi nghe trống báo vào lớp, chúng mình nhanh chóng xếp hàng ngay ngắn theo lớp. Đúng hay sai?"',
      '+ HS: "Đúng ạ!"',
      '– GV chốt: Thực hiện tốt nội quy giúp trường lớp mình luôn sạch đẹp, an toàn và mọi bạn nhỏ đều chăm ngoan, tiến bộ.',
    ],
    shdcChot: 'Thực hiện tốt nội quy nhà trường giúp các con học tập vui vẻ, an toàn và trở thành học sinh lớp 1 chăm ngoan.',
    hdgdtcdTitle: 'Những việc nên làm trong giờ học',
    hdgdtcdWarmup: 'Trò chơi "Nghe hiệu lệnh": GV hô hiệu lệnh gắn với nếp lớp học (ngồi ngay ngắn, giơ tay đẹp, trật tự lắng nghe), HS làm theo nhanh và vui.',
    hdgdtcdExplore: 'Quan sát các tranh trong SGK Bài 2 phần Giờ học (bạn giơ tay phát biểu, bạn chú ý nghe giảng; bạn nói chuyện riêng, bạn ngả người trên bàn); HS phân biệt việc nên làm và việc chưa nên làm.',
    hdgdtcdPractice: 'Thực hành tư thế ngồi học chuẩn, cách giơ tay xin phép phát biểu, cách cất/lấy sách vở nhẹ nhàng và xử lí tình huống bạn bên cạnh rủ nói chuyện trong giờ học.',
    hdgdtcdApply: 'HS cam kết thực hiện "3 điều tốt trong giờ học" ngay trong các tiết học tiếp theo ở lớp và tự nhắc nhau bằng ánh mắt thân thiện.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 2).', 'Tranh tình huống giờ học SGK, thẻ mặt cười / mặt mếu.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, thẻ xanh – đỏ (hoặc giơ tay biểu quyết).'],
    shlTitle: 'Sơ kết tuần 2 – Rèn nề nếp giờ học và xây dựng quy ước lớp học',
    shlTopicActivity: 'GV cùng HS ôn lại những việc nên làm trong giờ học, cho cả lớp thực hành bình chọn các biểu tượng quy ước lớp (Ngồi đẹp – Giơ tay đẹp – Lắng nghe bạn nói) và trò chơi "Ai ngồi học ngoan".',
    shlChot: 'Giữ nề nếp tốt trong giờ học giúp các con tiếp thu bài nhanh và lớp mình ngày càng tiến bộ.',
  },
  {
    week: 3,
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Chào năm học mới',
    lessonNumber: 2,
    lessonTitle: 'Bài 2: Những việc nên làm trong giờ học, giờ chơi (Tiết 2)',
    yccd: [
      'Nhận biết được những việc nên làm và không nên làm trong giờ ra chơi để bảo đảm an toàn, đoàn kết.',
      'Thực hành rủ bạn cùng chơi trò chơi lành mạnh, không xô đẩy, không trèo cây hay nghịch nguy hiểm.',
    ],
    shdcTitle: 'Nói lời hay, làm việc tốt',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Kể câu chuyện ngắn về bạn nhỏ biết nói lời "Cảm ơn", "Xin lỗi" và giúp đỡ bạn khi bạn đánh rơi đồ dùng học tập.',
      '– GV hỏi giao lưu cùng HS toàn trường: "Khi lỡ va vào bạn trong giờ ra chơi, con sẽ nói gì với bạn?"',
      '+ HS: "Con xin lỗi bạn, bạn có bị đau không ạ?"',
      '– GV hỏi tiếp: "Khi được bạn nhặt giúp chiếc bút rơi, con nên nói gì?"',
      '+ HS: "Mình cảm ơn bạn nhé!"',
      '– Người dẫn chương trình tổ chức hát tập thể bài "Lời chào của em" hoặc "Con chim vành khuyên".',
      '– GV chốt: Nói lời hay, làm việc tốt mỗi ngày khiến thầy cô vui lòng và bạn bè thêm yêu quý nhau hơn.',
    ],
    shdcChot: 'Mỗi ngày hãy nói một lời hay, làm một việc tốt để trường lớp tràn ngập niềm vui.',
    hdgdtcdTitle: 'Những việc nên làm trong giờ chơi',
    hdgdtcdWarmup: 'Trò chơi vận động tại chỗ "Chi chi chành chành" hoặc "Oẳn tù tì" tạo không khí vui tươi, dẫn dắt vào nội dung giờ ra chơi.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 2 phần Giờ chơi (các bạn chơi nhảy dây, đá cầu, đọc truyện ở thư viện xanh; đối chiếu tranh bạn xô đẩy, chạy đuổi nhau gần cầu thang); thảo luận nhóm đôi việc nên/không nên làm.',
    hdgdtcdPractice: 'Sắm vai xử lí tình huống: (1) Bạn rủ chạy đuổi nhau ở hành lang; (2) Một bạn mới đứng một mình chưa có ai chơi cùng; HS thực hành từ chối khéo và rủ bạn chơi trò chơi an toàn.',
    hdgdtcdApply: 'HS nêu tên 1 trò chơi an toàn sẽ chơi cùng bạn trong giờ ra chơi hôm nay và nhắc bạn cùng giữ an toàn.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 2).', 'Tranh tình huống giờ ra chơi SGK, dây nhảy hoặc đồ chơi an toàn làm minh họa.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 3 – Làm quen với sinh hoạt Sao Nhi đồng',
    shlTopicActivity: 'GV giới thiệu cho HS lớp 1 làm quen với tên Sao Nhi đồng của tổ/nhóm (Sao Chăm ngoan, Sao Đoàn kết, Sao Thật thà...) và tập bài hát "Nhanh bước nhanh nhi đồng" cùng lời hứa nhi đồng chăm ngoan.',
    shlChot: 'Sinh hoạt Sao Nhi đồng giúp các con gắn bó, thi đua học tập và vui chơi an toàn cùng các bạn.',
  },
  {
    week: 4,
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Chào năm học mới',
    lessonNumber: 2,
    lessonTitle: 'Bài 2: Những việc nên làm trong giờ học, giờ chơi (Tiết 3 – Đánh giá Chủ đề 1)',
    yccd: [
      'Củng cố toàn bộ thói quen tốt trong giờ học, giờ chơi và khi giao tiếp với bạn mới.',
      'Tự đánh giá được việc thực hiện của bản thân qua Chủ đề 1.',
    ],
    shdcTitle: 'Vui Tết Trung thu',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu không khí ngày Tết Trung thu của thiếu nhi (đêm trăng rằm, đèn ông sao, mâm ngũ quả, múa lân).',
      '– Tổ chức đố vui Trung thu cho HS toàn trường:',
      '  + Câu 1: "Tết Trung thu diễn ra vào ngày rằm tháng mấy âm lịch?"',
      '+ HS: "Dạ ngày rằm tháng Tám ạ!"',
      '  + Câu 2: "Trong đêm Trung thu, các bạn nhỏ thường cầm đồ chơi gì đi rước đèn?"',
      '+ HS: "Đèn ông sao, đèn lồng, mặt nạ ạ!"',
      '– Toàn trường cùng hát vang bài "Chiếc đèn ông sao" và vỗ tay theo nhịp.',
      '– GV chốt: Tết Trung thu là tết đoàn viên, vui tươi của thiếu nhi; các con hãy vui chơi an toàn, chia sẻ bánh kẹo với bạn bè và người thân.',
    ],
    shdcChot: 'Vui Tết Trung thu an toàn, đoàn kết và biết chia sẻ yêu thương với mọi người.',
    hdgdtcdTitle: 'Thực hành ứng xử đúng trong giờ học, giờ chơi và tự đánh giá Chủ đề 1',
    hdgdtcdWarmup: 'Hát tập thể bài "Rước đèn tháng Tám" hoặc trò chơi "Tiếp sức nêu việc tốt trong giờ học, giờ chơi".',
    hdgdtcdExplore: 'Hệ thống lại các hành vi đúng ở trường qua bộ tranh Chủ đề 1 SGK: làm quen bạn mới, nề nếp giờ học, an toàn giờ chơi.',
    hdgdtcdPractice: 'Trò chơi "Đèn xanh – Đèn đỏ hành vi": GV đọc tình huống thực tế ở lớp 1, HS giơ thẻ xanh (nên làm) hoặc thẻ đỏ (không nên làm) và giải thích lí do; hướng dẫn HS tự đánh giá mức độ thực hiện của mình cuối Chủ đề 1.',
    hdgdtcdApply: 'HS chia sẻ với bố mẹ về những bạn mới đã quen và thói quen tốt đã thực hiện được ở trường trong tháng đầu tiên.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Cuối Chủ đề 1).', 'Thẻ xanh/đỏ, phiếu tự đánh giá bằng biểu tượng mặt cười/ngôi sao.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, bút chì màu.'],
    shlTitle: 'Sơ kết tuần 4 – Sinh hoạt vui Tết Trung thu tại lớp',
    shlTopicActivity: 'HS cùng hát bài "Chiếc đèn ông sao", tô màu hoặc giới thiệu chiếc đèn lồng/bức tranh Trung thu yêu thích và chia sẻ niềm vui đón Trung thu cùng bạn bè trong lớp.',
    shlChot: 'Chúc các con đón Tết Trung thu thật vui, an toàn và giữ vững nề nếp học tốt trong Chủ đề mới.',
  },

  // ==================== CHỦ ĐỀ 2: EM BIẾT YÊU THƯƠNG (TUẦN 5–8) ====================
  {
    week: 5,
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Em biết yêu thương',
    lessonNumber: 3,
    lessonTitle: 'Bài 3: Cảm xúc của em',
    yccd: [
      'Nhận biết và gọi đúng tên các cảm xúc cơ bản của bản thân (vui vẻ, buồn bã, tức giận, sợ hãi, ngạc nhiên).',
      'Biết thể hiện cảm xúc phù hợp, kiềm chế cơn giận và chia sẻ cảm xúc với thầy cô, bạn bè, người thân.',
    ],
    shdcTitle: 'Sao Nhi đồng chăm ngoan',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu về các điều kiện trở thành Sao Nhi đồng chăm ngoan (đi học đều, lễ phép, đoàn kết, giữ vệ sinh).',
      '– GV hỏi giao lưu: "Ở lớp, bạn Nhi đồng chăm ngoan cần làm gì khi cô giáo đang giảng bài?"',
      '+ HS: "Chú ý lắng nghe, ngồi ngay ngắn và giơ tay khi muốn phát biểu ạ."',
      '– Tổ chức trò chơi nhanh "Gương mặt cảm xúc": Khi người dẫn hô "Vui vẻ / Ngạc nhiên / Chăm chú", HS toàn trường biểu lộ nét mặt tương ứng.',
      '– GV chốt: Mỗi ngày đến trường là một ngày vui; hãy luôn giữ nụ cười thân thiện và phấn đấu trở thành Sao Nhi đồng chăm ngoan.',
    ],
    shdcChot: 'Chăm ngoan, lễ phép và giữ niềm vui mỗi ngày đến trường để xứng đáng là Sao Nhi đồng chăm ngoan.',
    hdgdtcdTitle: 'Cảm xúc của em',
    hdgdtcdWarmup: 'Trò chơi "Soi gương cảm xúc": GV nêu tình huống ngắn (được khen, làm rơi hộp bút, nghe tiếng sấm...), HS làm biểu cảm khuôn mặt tương ứng.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 3 (các khuôn mặt vui, buồn, tức giận, sợ hãi, ngạc nhiên và các tình huống đi kèm); HS gọi tên từng cảm xúc và nguyên nhân gây ra cảm xúc đó.',
    hdgdtcdPractice: 'Thảo luận cặp đôi và sắm vai: Khi con tức giận hoặc buồn bực vì bạn vô ý làm rơi sách của con, con nên làm gì để bình tĩnh lại? (Hít thở sâu 3 nhịp, nói nhẹ nhàng với bạn, nhờ cô giúp).',
    hdgdtcdApply: 'HS tập thói quen mỗi ngày kể với bố mẹ hoặc bạn thân về "Điều làm con thấy vui hôm nay" và cách con tự xoa dịu khi không vui.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 3).', 'Bộ thẻ hình 5 biểu cảm khuôn mặt (vui, buồn, giận, sợ, ngạc nhiên).'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 5 – Chia sẻ "Điều làm em vui trong tuần qua"',
    shlTopicActivity: 'Tổ chức vòng tròn chia sẻ ngắn: mỗi tổ cử 2–3 bạn nói về một việc làm hoặc lời khen khiến em cảm thấy vui trong tuần qua; cả lớp vỗ tay khích lệ.',
    shlChot: 'Biết nhận ra và chia sẻ cảm xúc giúp chúng ta hiểu mình, hiểu bạn và luôn vui vẻ hơn.',
  },
  {
    week: 6,
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Em biết yêu thương',
    lessonNumber: 4,
    lessonTitle: 'Bài 4: Yêu thương con người (Tiết 1)',
    yccd: [
      'Nhận biết được những hành động, lời nói thể hiện tình yêu thương, quan tâm đối với người thân trong gia đình.',
      'Biết làm những việc vừa sức để giúp đỡ và mang lại niềm vui cho ông bà, cha mẹ, anh chị em.',
    ],
    shdcTitle: 'Tham gia hoạt động nhân đạo, chia sẻ yêu thương',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc Ban giám hiệu: Giới thiệu ý nghĩa của hoạt động nhân đạo, chia sẻ với những bạn nhỏ có hoàn cảnh khó khăn hoặc đồng bào vùng thiên tai.',
      '– GV hỏi gợi mở: "Ngoài việc đóng góp sách vở hoặc quần áo còn dùng tốt, học sinh lớp 1 chúng mình có thể chia sẻ yêu thương bằng việc làm nào hằng ngày?"',
      '+ HS: "Con chia sẻ đồ dùng với bạn khi bạn quên bút; hỏi thăm khi bạn bị ốm ạ!"',
      '– Cùng hát bài "Bầu trời xanh" hoặc "Cả nhà thương nhau".',
      '– GV chốt: Tình yêu thương bắt đầu từ những việc nhỏ nhất hằng ngày như biết sẻ chia, giúp đỡ bạn bè và người thân.',
    ],
    shdcChot: 'Biết yêu thương và sẻ chia với mọi người xung quanh là nét đẹp quý giá của học sinh tiểu học.',
    hdgdtcdTitle: 'Thể hiện tình yêu thương với người thân trong gia đình',
    hdgdtcdWarmup: 'Cả lớp hát và vận động theo bài "Cả nhà thương nhau", kết nối giới thiệu Bài 4: Yêu thương con người (Tiết 1).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 4 (những việc làm thể hiện tình yêu thương trong gia đình: rót nước mời ông bà, đấm lưng cho mẹ, giúp bố mẹ việc nhà vừa sức, dỗ em nhỏ); thảo luận cặp đôi về cảm xúc của người nhận và người làm.',
    hdgdtcdPractice: 'Trò chơi "Kể tên việc tốt cho gia đình" và sắm vai thực hành nói lời yêu thương khi ông bà/bố mẹ đi làm về hoặc bị mệt.',
    hdgdtcdApply: 'Giao nhiệm vụ nhỏ: Tối nay về nhà thực hiện ít nhất 1 việc thể hiện tình yêu thương với bố mẹ, ông bà (xếp giày dép gọn, rót nước, ôm và nói lời yêu thương).',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 4).', 'Tranh tình huống gia đình SGK.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 6 – Kể về việc làm thể hiện tình yêu thương ở nhà',
    shlTopicActivity: 'HS chia sẻ theo nhóm tổ về việc làm vừa sức đã giúp đỡ người thân trong tuần (quét nhà, gấp quần áo, bưng nước cho ông bà...).',
    shlChot: 'Những việc làm nhỏ đầy yêu thương của các con sẽ mang lại niềm vui lớn cho ông bà, cha mẹ.',
  },
  {
    week: 7,
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Em biết yêu thương',
    lessonNumber: 4,
    lessonTitle: 'Bài 4: Yêu thương con người (Tiết 2)',
    yccd: [
      'Biết quan tâm, giúp đỡ bạn bè, người xung quanh bằng hành động và lời nói chân thành.',
      'Biết tự tay làm món quà nhỏ (tấm thiệp, lời chúc) tặng mẹ, bà, cô giáo nhân dịp 20-10.',
    ],
    shdcTitle: 'Thử làm ca sĩ chào mừng ngày Phụ nữ Việt Nam 20-10',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu ý nghĩa ngày Phụ nữ Việt Nam 20-10 – ngày tôn vinh bà, mẹ, cô giáo và các bạn nữ.',
      '– Giao lưu "Thử làm ca sĩ": Mời đại diện HS hát hoặc đồng thanh cả sân trường bài hát về mẹ và cô giáo ("Mẹ yêu không nào", "Cô giáo em").',
      '– GV hỏi: "Nhân ngày 20-10, các con muốn gửi lời chúc gì tới mẹ và cô giáo của mình?"',
      '+ HS: "Con chúc mẹ và cô luôn mạnh khỏe, vui vẻ và hạnh phúc ạ!"',
      '– GV chốt: Hãy thể hiện lòng biết ơn với bà, mẹ và cô giáo bằng sự chăm ngoan, lời nói lễ phép và những việc làm tốt hằng ngày.',
    ],
    shdcChot: 'Luôn kính yêu, biết ơn bà, mẹ và cô giáo bằng những việc làm ngoan ngoãn hằng ngày.',
    hdgdtcdTitle: 'Thể hiện tình yêu thương với mọi người xung quanh',
    hdgdtcdWarmup: 'Hát tập thể bài "Mẹ yêu không nào" hoặc trò chơi "Bông hoa yêu thương".',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 4 phần ứng xử với bạn bè và người xung quanh (đỡ bạn bị ngã, cho bạn mượn bút, nhường ghế cho người lớn tuổi/em nhỏ); nhận xét thái độ, cử chỉ của các bạn trong tranh.',
    hdgdtcdPractice: 'Thực hành làm tấm thiệp nhỏ hoặc vẽ bông hoa tặng bà, mẹ, cô giáo nhân ngày 20-10 và tập nói lời chúc ấm áp, rõ ràng.',
    hdgdtcdApply: 'Mang thiệp/hoa về tặng người thân kèm lời chúc và tiếp tục quan tâm, giúp đỡ bạn cùng lớp.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 4).', 'Giấy màu, mẫu thiệp đơn giản.'],
    hdgdtcdEquipmentStudent: ['Giấy vẽ/giấy màu, bút chì màu, SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 7 – Thực hành nói lời yêu thương, cảm ơn, xin lỗi',
    shlTopicActivity: 'Sinh hoạt theo chủ đề: HS ghép cặp thực hành nói lời cảm ơn, lời chúc tốt đẹp tới các bạn nữ trong lớp và gửi lời tri ân tới cô giáo.',
    shlChot: 'Lời nói dịu dàng, biết ơn sẽ làm tình cảm bạn bè và thầy cô thêm gắn bó.',
  },
  {
    week: 8,
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Em biết yêu thương',
    lessonNumber: 4,
    lessonTitle: 'Bài 4: Yêu thương con người (Tiết 3 – Đánh giá Chủ đề 2)',
    yccd: [
      'Củng cố kĩ năng nhận diện cảm xúc và thể hiện tình yêu thương với gia đình, bạn bè, mọi người.',
      'Tự đánh giá việc rèn luyện của bản thân qua Chủ đề 2.',
    ],
    shdcTitle: 'Tuyên dương tấm gương Nhi đồng chăm ngoan',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Chia sẻ câu chuyện về tấm gương nhi đồng chăm ngoan, biết nhặt được của rơi trả lại người mất hoặc giúp đỡ bạn vượt khó.',
      '– GV hỏi giao lưu: "Theo các con, một bạn nhỏ biết yêu thương con người sẽ có những việc làm nào ở trường?"',
      '+ HS: "Chơi hòa đồng với bạn, không trêu chọc bạn, biết giúp đỡ khi bạn gặp khó khăn ạ!"',
      '– Toàn trường cùng hô khẩu hiệu ngắn: "Nhi đồng chăm ngoan – Học tốt, lễ phép, yêu thương!".',
      '– GV chốt: Mỗi hành động đẹp dù nhỏ đều giúp ngôi trường của chúng ta trở thành ngôi nhà thứ hai đầy yêu thương.',
    ],
    shdcChot: 'Học theo gương người tốt, việc tốt để mỗi ngày đều là Nhi đồng chăm ngoan.',
    hdgdtcdTitle: 'Xử lí tình huống yêu thương con người và đánh giá Chủ đề 2',
    hdgdtcdWarmup: 'Trò chơi "Nối câu yêu thương" (GV nói vế đầu, HS nối tiếp cách ứng xử yêu thương).',
    hdgdtcdExplore: 'Ôn tập nội dung Chủ đề 2 qua tranh tổng hợp: nhận biết cảm xúc và việc làm thể hiện tình yêu thương.',
    hdgdtcdPractice: 'Sắm vai theo nhóm 3–4 xử lí các tình huống thực tế (bạn quên đồ dùng học tập, bạn bị đau chân ở sân trường, em nhỏ khóc tìm mẹ) và tự đánh giá mức độ đạt được cuối Chủ đề 2.',
    hdgdtcdApply: 'HS chọn 1 việc làm yêu thương yêu thích nhất để duy trì đều đặn trong tháng tới.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Cuối Chủ đề 2).', 'Thẻ tình huống sắm vai, phiếu tự đánh giá chủ đề.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, bút màu.'],
    shlTitle: 'Sơ kết tuần 8 – Sinh hoạt Sao Nhi đồng "Em biết yêu thương"',
    shlTopicActivity: 'Các Sao Nhi đồng kể lại 1 việc tốt đã làm được trong Chủ đề 2 và hát bài "Cả nhà thương nhau".',
    shlChot: 'Các con đã hoàn thành tốt Chủ đề Em biết yêu thương; hãy tiếp tục lan tỏa tình yêu thương mỗi ngày nhé!',
  },

  // ==================== CHỦ ĐỀ 3: TRUYỀN THỐNG TRƯỜNG EM (TUẦN 9–12) ====================
  {
    week: 9,
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Truyền thống trường em',
    lessonNumber: 5,
    lessonTitle: 'Bài 5: Thân thiện với bạn bè',
    yccd: [
      'Nêu được những việc nên làm để thể hiện sự thân thiện, hòa đồng với bạn bè.',
      'Thực hành cư xử thân thiện, biết lắng nghe, chia sẻ và không chế giễu bạn.',
    ],
    shdcTitle: 'Tìm hiểu truyền thống nhà trường',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc Ban giám hiệu: Giới thiệu ngắn gọn về tên trường, truyền thống dạy tốt – học tốt, các phong trào thi đua nổi bật của nhà trường.',
      '– GV hỏi giao lưu với HS lớp 1: "Ngôi trường của chúng mình tên là gì? Khi đến trường, con thích nhất khu vực nào?"',
      '+ HS: Trả lời tên trường và chia sẻ về sân trường, thư viện hoặc lớp học.',
      '– Cả trường cùng hát bài "Em yêu trường em".',
      '– GV chốt: Tự hào về truyền thống nhà trường, các con hãy giữ gìn trường lớp sạch đẹp và thi đua học tập thật tốt.',
    ],
    shdcChot: 'Tự hào về truyền thống nhà trường và góp phần làm đẹp thêm mái trường thân yêu.',
    hdgdtcdTitle: 'Thân thiện với bạn bè',
    hdgdtcdWarmup: 'Hát và vận động theo bài "Tìm bạn thân", kết nối giới thiệu Chủ đề 3 – Bài 5: Thân thiện với bạn bè.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 5 (bạn chia sẻ truyện tranh, lắng nghe bạn phát biểu, chơi cùng bạn mới; đối chiếu tranh bạn tranh giành đồ chơi, trêu chọc bạn); nhận diện hành vi thân thiện.',
    hdgdtcdPractice: 'Thảo luận cặp đôi và đóng vai: (1) Bạn làm đổ hộp bút xuống sàn; (2) Có hai bạn tranh nhau quyển truyện ở góc thư viện; HS thực hành nói lời thân thiện và giải pháp hòa giải.',
    hdgdtcdApply: 'Thực hành nói ít nhất 1 lời khen hoặc lời động viên chân thành tới bạn ngồi cùng bàn.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 5).', 'Tranh tình huống SGK, hộp bút/sách truyện làm đạo cụ đóng vai.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 9 – Chia sẻ về một người bạn tốt của em',
    shlTopicActivity: 'HS lần lượt chia sẻ ngắn trước lớp: "Bạn tốt của con tên là gì? Bạn đã làm điều gì khiến con thấy quý mến?".',
    shlChot: 'Thân thiện, chân thành và biết giúp đỡ nhau giúp tình bạn trong lớp mình ngày càng bền chặt.',
  },
  {
    week: 10,
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Truyền thống trường em',
    lessonNumber: 6,
    lessonTitle: 'Bài 6: Thực hiện Năm điều Bác Hồ dạy',
    yccd: [
      'Thuộc và bước đầu hiểu được nội dung Năm điều Bác Hồ dạy thiếu niên, nhi đồng.',
      'Nêu và thực hiện được những việc làm cụ thể hằng ngày để làm theo Năm điều Bác Hồ dạy.',
    ],
    shdcTitle: 'Phát động thi đua thực hiện Năm điều Bác Hồ dạy',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội: Đọc trang trọng Năm điều Bác Hồ dạy thiếu niên, nhi đồng và phát động phong trào thi đua rèn luyện theo Năm điều Bác Hồ dạy.',
      '– Tổ chức cho HS toàn trường đọc đồng thanh Năm điều Bác Hồ dạy.',
      '– GV hỏi HS lớp 1: "Để thực hiện tốt điều 3 Đoàn kết tốt, kỉ luật tốt, các con cần làm gì ở lớp?"',
      '+ HS: "Chơi hòa đồng với bạn, xếp hàng ngay ngắn và nghe lời cô giáo ạ!"',
      '– GV chốt: Thực hiện tốt Năm điều Bác Hồ dạy là niềm tự hào của mỗi bạn nhỏ lớp 1 chúng mình.',
    ],
    shdcChot: 'Thi đua thực hiện Năm điều Bác Hồ dạy bằng những việc làm cụ thể mỗi ngày.',
    hdgdtcdTitle: 'Thực hiện Năm điều Bác Hồ dạy',
    hdgdtcdWarmup: 'Nghe và vỗ tay theo nhịp bài hát "Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng", giới thiệu Bài 6.',
    hdgdtcdExplore: 'Đọc/nhắc lại Năm điều Bác Hồ dạy; quan sát tranh minh họa trong SGK Bài 6 gắn với từng điều Bác dạy (Yêu Tổ quốc, yêu đồng bào; Học tập tốt, lao động tốt; Đoàn kết tốt, kỉ luật tốt; Giữ gìn vệ sinh thật tốt; Khiêm tốn, thật thà, dũng cảm).',
    hdgdtcdPractice: 'Trò chơi "Ghép việc làm với Điều Bác dạy": GV nêu các việc làm quen thuộc của HS lớp 1 (rửa tay sạch trước khi ăn, không nói dối, nhặt rác bỏ thùng, giúp bạn...), HS nối với điều Bác dạy tương ứng và thực hành xử lí tình huống trung thực (nhặt được cục tẩy của bạn).',
    hdgdtcdApply: 'Mỗi HS chọn 1 việc làm cụ thể gắn với một điều Bác dạy để thực hiện suốt tuần và kể lại vào giờ Sinh hoạt lớp.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 6).', 'Bảng ghi Năm điều Bác Hồ dạy, tranh minh họa SGK.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 10 – Đăng kí việc tốt làm theo Năm điều Bác Hồ dạy',
    shlTopicActivity: 'HS chia sẻ việc làm theo Năm điều Bác Hồ dạy trong tuần (giữ vệ sinh sạch sẽ, thật thà nhận lỗi, chăm học...) và cả lớp hát "Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng".',
    shlChot: 'Chăm chỉ rèn luyện từng việc nhỏ chính là thực hiện tốt Năm điều Bác Hồ kính yêu đã dạy.',
  },
  {
    week: 11,
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Truyền thống trường em',
    lessonNumber: 7,
    lessonTitle: 'Bài 7: Kính yêu thầy cô (Tiết 1)',
    yccd: [
      'Biết công lao dạy dỗ, chăm sóc của thầy cô giáo đối với học sinh.',
      'Nêu và thể hiện được thái độ lễ phép, kính trọng, biết ơn thầy cô.',
    ],
    shdcTitle: 'Chào mừng ngày Nhà giáo Việt Nam 20-11',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu ý nghĩa ngày Nhà giáo Việt Nam 20-11 – ngày hội tri ân các thầy cô giáo.',
      '– GV hỏi giao lưu: "Hằng ngày ở trường, thầy cô giáo đã làm những việc gì cho các con?"',
      '+ HS: "Thầy cô dạy con đọc chữ, làm toán, dạy hát múa và chăm sóc khi con mệt ạ!"',
      '– Toàn trường cùng hát bài "Bông hồng tặng cô" hoặc "Bụi phấn".',
      '– GV chốt: Kính yêu thầy cô được thể hiện bằng thái độ lễ phép, chăm học và lắng nghe lời thầy cô dạy bảo.',
    ],
    shdcChot: 'Kính trọng, lễ phép và chăm ngoan học giỏi là món quà ý nghĩa nhất dâng tặng thầy cô.',
    hdgdtcdTitle: 'Kính yêu thầy cô',
    hdgdtcdWarmup: 'Hát tập thể bài "Cô giáo em" hoặc "Em yêu trường em", dẫn dắt vào Bài 7: Kính yêu thầy cô.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 7 (cảnh thầy cô ân cần dạy học, chăm sóc HS, HS khoanh tay chào thầy cô, hai tay đưa vở lễ phép); HS nêu những việc thầy cô làm cho mình và cách ứng xử lễ phép của HS.',
    hdgdtcdPractice: 'Sắm vai thực hành: (1) Gặp thầy cô ở cổng trường; (2) Nhận/gửi đồ dùng cho thầy cô bằng hai tay; (3) Khi có lỗi cần xin phép hoặc xin lỗi thầy cô lễ phép.',
    hdgdtcdApply: 'Hằng ngày thực hiện chào hỏi thầy cô rõ ràng, lễ phép và chuẩn bị lời chúc hoặc bông hoa điểm tốt mừng ngày 20-11.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 7).', 'Tranh SGK Bài 7, bài hát về thầy cô.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 11 – Làm thiệp và chuẩn bị lời chúc mừng thầy cô 20-11',
    shlTopicActivity: 'HS vẽ hoặc trang trí bưu thiếp nhỏ chúc mừng thầy cô nhân ngày 20-11 và tập nói một câu chúc lễ phép, tình cảm.',
    shlChot: 'Tấm thiệp nhỏ chứa đựng tình cảm chân thành của các con sẽ làm thầy cô rất hạnh phúc.',
  },
  {
    week: 12,
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Truyền thống trường em',
    lessonNumber: 7,
    lessonTitle: 'Bài 7: Kính yêu thầy cô (Tiết 2 – Đánh giá Chủ đề 3)',
    yccd: [
      'Biết giữ gìn truyền thống tốt đẹp của trường lớp và thể hiện lòng biết ơn thầy cô.',
      'Tự đánh giá việc thực hiện của bản thân qua Chủ đề 3.',
    ],
    shdcTitle: 'Giao lưu văn nghệ tri ân thầy cô giáo',
    shdcActivity3Lines: [
      '– Người dẫn chương trình: Giới thiệu chương trình giao lưu văn nghệ chào mừng ngày Nhà giáo Việt Nam 20-11.',
      '+ HS: Cổ vũ nhiệt tình, vỗ tay đúng lúc và giữ trật tự khi xem biểu diễn.',
      '– Đại diện HS lớp 1 lên tặng hoa hoặc gửi lời chúc mừng tới thầy cô giáo toàn trường.',
      '– GV chốt: Chúc các con luôn giữ mãi lòng kính yêu thầy cô, thân thiện với bạn bè và tự hào về mái trường mình.',
    ],
    shdcChot: 'Giữ gìn truyền thống tôn sư trọng đạo và thi đua học tốt để tri ân thầy cô.',
    hdgdtcdTitle: 'Thực hành ứng xử lễ phép với thầy cô và đánh giá Chủ đề 3',
    hdgdtcdWarmup: 'Trò chơi "Truyền hoa nói lời hay tặng thầy cô".',
    hdgdtcdExplore: 'Nhắc lại các nội dung chính của Chủ đề 3: thân thiện với bạn, thực hiện 5 điều Bác Hồ dạy, kính yêu thầy cô.',
    hdgdtcdPractice: 'Sắm vai hoàn thiện các tình huống giao tiếp lễ phép ở trường; HS tự đánh giá mức độ thực hiện qua phiếu biểu tượng cuối Chủ đề 3.',
    hdgdtcdApply: 'Duy trì thói quen chào hỏi lễ phép với tất cả thầy cô, cô bác nhân viên trong trường.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Cuối Chủ đề 3).', 'Phiếu tự đánh giá chủ đề.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, thiệp chúc mừng đã làm.'],
    shlTitle: 'Sơ kết tuần 12 – Trưng bày sản phẩm chúc mừng thầy cô',
    shlTopicActivity: 'HS trưng bày bưu thiếp/tranh vẽ tại góc lớp và chia sẻ điều em tự hào nhất về lớp học, thầy cô của mình.',
    shlChot: 'Các con đã khép lại Chủ đề Truyền thống trường em rất đáng khen; tuần sau chúng mình cùng học cách giữ an toàn cho bản thân nhé!',
  },

  // ==================== CHỦ ĐỀ 4: AN TOÀN CHO EM (TUẦN 13–16) ====================
  {
    week: 13,
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: An toàn cho em',
    lessonNumber: 8,
    lessonTitle: 'Bài 8: An toàn khi vui chơi (Tiết 1)',
    yccd: [
      'Nhận biết được những nơi vui chơi an toàn và những nơi nguy hiểm không nên chơi.',
      'Có ý thức lựa chọn địa điểm vui chơi an toàn ở trường và ở nhà.',
    ],
    shdcTitle: 'Giao lưu tìm hiểu về vui chơi an toàn',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Tổ chức hỏi – đáp nhanh về nơi vui chơi an toàn và nơi nguy hiểm.',
      '– GV hỏi: "Chúng mình có nên chơi gần ao hồ, lan can tầng cao hoặc lòng đường không? Vì sao?"',
      '+ HS: "Không ạ! Vì dễ bị ngã, đuối nước hoặc gặp tai nạn xe cộ ạ."',
      '– GV hỏi tiếp: "Vậy chúng mình nên vui chơi ở đâu?"',
      '+ HS: "Ở sân trường, công viên, sân nhà bằng phẳng có người lớn quan sát ạ!"',
      '– GV chốt: Luôn chọn nơi rộng rãi, sạch sẽ, không nguy hiểm để vui chơi an toàn.',
    ],
    shdcChot: 'Chọn đúng nơi an toàn khi vui chơi là cách tự bảo vệ bản thân mỗi ngày.',
    hdgdtcdTitle: 'Nhận biết nơi vui chơi an toàn và không an toàn',
    hdgdtcdWarmup: 'Trò chơi "Đèn hiệu an toàn": GV đọc tên địa điểm, HS giơ tay chữ O (an toàn) hoặc khoanh tay chữ X (nguy hiểm).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 8 (các bạn chơi ở sân chơi/công viên; tranh bạn chơi gần ổ điện, ao hồ, leo trèo tường rào, lòng đường); HS phân biệt và giải thích mối nguy hiểm.',
    hdgdtcdPractice: 'Thảo luận cặp đôi phân loại thẻ tranh địa điểm vui chơi và thực hành khuyên bạn khi thấy bạn định chơi ở chỗ nguy hiểm.',
    hdgdtcdApply: 'Quan sát lại khu vực quanh nhà và trường học để chỉ ra những chỗ chơi an toàn cho bản thân.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 8).', 'Bộ tranh địa điểm vui chơi an toàn/nguy hiểm SGK.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 13 – Nhắc nhở giữ an toàn trong giờ ra chơi',
    shlTopicActivity: 'HS cùng điểm lại các khu vực an toàn ở sân trường khi ra chơi và nhắc nhau không chạy xô đẩy ở cầu thang, hành lang.',
    shlChot: 'Vui chơi đúng chỗ giúp giờ ra chơi của chúng mình luôn vui vẻ và an toàn.',
  },
  {
    week: 14,
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: An toàn cho em',
    lessonNumber: 8,
    lessonTitle: 'Bài 8: An toàn khi vui chơi (Tiết 2)',
    yccd: [
      'Biết cách vui chơi an toàn và xử lí bước đầu khi bản thân hoặc bạn bị ngã, xây xát nhẹ.',
      'Biết gọi người lớn giúp đỡ kịp thời khi có sự cố xảy ra.',
    ],
    shdcTitle: 'Hưởng ứng phòng tránh tai nạn thương tích học đường',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc cán bộ y tế trường học: Hướng dẫn HS những quy tắc đơn giản phòng tránh vấp ngã, trầy xước khi vui chơi.',
      '– GV hỏi: "Nếu chẳng may có bạn bị ngã đau ở sân trường, các con cần làm gì ngay?"',
      '+ HS: "Đỡ bạn dậy nhẹ nhàng (nếu bạn không đau nặng), báo ngay cho thầy cô giáo hoặc cô y tế ạ!"',
      '– GV chốt: Chơi hòa đồng, không xô đẩy bạn và biết báo ngay cho người lớn khi có bạn bị đau.',
    ],
    shdcChot: 'Phòng tránh tai nạn thương tích để mỗi ngày đến trường đều an toàn, khỏe mạnh.',
    hdgdtcdTitle: 'Thực hành vui chơi an toàn và xử lí khi có sự cố',
    hdgdtcdWarmup: 'Trò chơi "Nghe hiệu lệnh dừng lại" rèn phản xạ chú ý quan sát xung quanh khi di chuyển.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 8 (cách chơi trò chơi an toàn như kéo co nhẹ nhàng, nhảy dây, xếp hàng chơi cầu trượt; cách xử lí khi bị trầy xước tay chân).',
    hdgdtcdPractice: 'Sắm vai 2 tình huống: (1) Trò chơi cầu trượt, xích đu khi đông bạn (xếp hàng lần lượt, không đẩy bạn); (2) Bạn bị ngã trầy đầu gối (an ủi bạn, báo cô giáo/phòng y tế, không tự ý bôi vật lạ lên vết thương).',
    hdgdtcdApply: 'Nhớ số điện thoại hoặc tên phòng y tế trường học và cam kết chơi xếp hàng, nhường nhịn bạn.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 8).', 'Tranh minh họa, hộp y tế giả định (băng cá nhân, gạc sạch).'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 14 – Trò chơi nhận diện hành vi chơi an toàn',
    shlTopicActivity: 'Tổ chức trò chơi "Rung chuông nhỏ": nghe câu hỏi nhanh về vui chơi an toàn (cầu thang, sân trường, công viên) và giơ thẻ đáp án.',
    shlChot: 'Giữ an toàn cho mình và cho bạn chính là thể hiện sự thông minh và tình bạn đẹp.',
  },
  {
    week: 15,
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: An toàn cho em',
    lessonNumber: 9,
    lessonTitle: 'Bài 9: Phòng tránh bị bắt nạt',
    yccd: [
      'Nhận biết được các hành vi bắt nạt (trêu chọc quá đáng, đánh bạn, giật đồ, đe dọa).',
      'Biết cách tự bảo vệ và tìm kiếm sự giúp đỡ từ thầy cô, bố mẹ khi bị bắt nạt hoặc thấy bạn bị bắt nạt.',
    ],
    shdcTitle: 'Nói lời thân thiện, xây dựng tình bạn đẹp',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Nhắc nhở toàn trường nói không với hành vi trêu chọc, bắt nạt bạn.',
      '– GV hỏi: "Khi thấy có bạn khác trêu chọc hoặc giật đồ của mình/bạn mình, con cần làm gì?"',
      '+ HS: "Nói rõ ràng Không được làm thế!, đi đến chỗ đông người và báo ngay cho thầy cô hoặc bố mẹ ạ!"',
      '– Cả trường cùng hô vang thông điệp: "Bạn bè thân thiện – Nói không với bắt nạt!".',
      '– GV chốt: Không bắt nạt bạn và luôn dũng cảm nói với người lớn tin cậy khi gặp nguy hiểm.',
    ],
    shdcChot: 'Xây dựng trường học thân thiện, nói không với bắt nạt và biết tìm người lớn giúp đỡ.',
    hdgdtcdTitle: 'Phòng tránh bị bắt nạt',
    hdgdtcdWarmup: 'Trò chơi "Bắt tay người bạn thân thiện" để tạo không khí an toàn, gắn kết trước khi vào Bài 9.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 9 (tình huống bạn lớn chặn đường đòi quà, bạn giật cặp sách, bạn chế giễu ngoại hình); HS nhận diện đâu là hành vi bắt nạt và cảm xúc của người bị bắt nạt.',
    hdgdtcdPractice: 'Thực hành quy tắc 3 bước phòng tránh bị bắt nạt: (1) Giữ bình tĩnh, nói to dứt khoát "Không!"; (2) Rời khỏi chỗ đó đến nơi có nhiều người/thầy cô; (3) Kể rõ sự việc cho thầy cô giáo, bố mẹ hoặc người lớn tin cậy nghe.',
    hdgdtcdApply: 'Ghi nhớ những người tin cậy có thể báo tin khi cần giúp đỡ (thầy cô chủ nhiệm, bố mẹ, ông bà, bác bảo vệ trường).',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 9).', 'Tranh tình huống SGK Bài 9.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 15 – Sắm vai tìm kiếm sự giúp đỡ khi gặp tình huống không an toàn',
    shlTopicActivity: 'HS luyện nói to, rõ ràng câu báo tin với cô giáo hoặc bố mẹ khi bản thân hoặc bạn bị trêu chọc, bắt nạt.',
    shlChot: 'Im lặng không giải quyết được việc bị bắt nạt; hãy mạnh dạn chia sẻ với thầy cô và bố mẹ ngay các con nhé!',
  },
  {
    week: 16,
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: An toàn cho em',
    lessonNumber: 10,
    lessonTitle: 'Bài 10: Sử dụng an toàn đồ dùng trong gia đình (Đánh giá Chủ đề 4)',
    yccd: [
      'Nhận biết được những đồ dùng trong gia đình có thể gây nguy hiểm (dao, kéo, ổ điện, phích nước nóng, bếp, bật lửa...).',
      'Biết cách sử dụng an toàn các đồ dùng phù hợp lứa tuổi và tránh xa đồ vật nguy hiểm; tự đánh giá Chủ đề 4.',
    ],
    shdcTitle: 'Tuyên truyền sử dụng an toàn đồ dùng hằng ngày',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Tổ chức trò chơi đố vui "Đồ dùng nào cần cẩn thận?" dành cho toàn trường.',
      '– Câu đố 1: "Tay ướt có được chạm vào công tắc hoặc ổ cắm điện không?"',
      '+ HS: "Không ạ! Rất dễ bị điện giật ạ!"',
      '– Câu đố 2: "Khi dùng kéo thủ công ở lớp hoặc ở nhà, chúng mình cầm phần nào để đưa cho bạn?"',
      '+ HS: "Cầm phần mũi kéo khép lại và đưa phần tay cầm cho bạn ạ!"',
      '– GV chốt: Biết cách dùng đồ vật đúng quy tắc giúp các con luôn an toàn ở cả nhà và ở trường.',
    ],
    shdcChot: 'Cẩn thận khi tiếp xúc với điện, lửa, nước nóng và vật sắc nhọn để luôn an toàn.',
    hdgdtcdTitle: 'Sử dụng an toàn đồ dùng trong gia đình và đánh giá Chủ đề 4',
    hdgdtcdWarmup: 'Trò chơi "Đoán tên đồ dùng trong nhà" qua câu đố ngắn (cái kéo, ấm siêu tốc, ổ điện, cái chổi...).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 10 (tranh đồ dùng sắc nhọn, điện, lửa/nước nóng, hóa chất tẩy rửa; tranh bạn nhỏ sử dụng đúng cách hoặc có người lớn hướng dẫn); phân loại đồ dùng trẻ lớp 1 tự dùng được và đồ dùng phải nhờ người lớn.',
    hdgdtcdPractice: 'Thực hành thao tác an toàn với kéo thủ công đầu tròn và sắm vai từ chối nghịch ổ điện/bếp gas/phích nước nóng; tự đánh giá cuối Chủ đề 4.',
    hdgdtcdApply: 'Về nhà kiểm tra cùng bố mẹ xem đồ dùng sắc nhọn, thuốc men đã cất gọn trên cao an toàn chưa.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 10).', 'Tranh đồ dùng gia đình SGK, kéo thủ công đầu tròn mẫu.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, kéo thủ công (nếu dùng thực hành dưới giám sát của GV).'],
    shlTitle: 'Sơ kết tuần 16 – Thực hành sắp xếp, sử dụng đồ dùng học tập an toàn',
    shlTopicActivity: 'HS thực hành kiểm tra bút chì, thước kẻ, kéo thủ công và sắp xếp ngăn nắp vào hộp bút để tránh rơi rớt gây nguy hiểm.',
    shlChot: 'Các con đã nắm vững quy tắc An toàn cho em; hãy luôn cẩn trọng trong mọi hoạt động hằng ngày nhé!',
  },

  // ==================== CHỦ ĐỀ 5: EM QUÝ TRỌNG BẢN THÂN (TUẦN 17–20) ====================
  {
    week: 17,
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Em quý trọng bản thân',
    lessonNumber: 11,
    lessonTitle: 'Bài 11: Chân dung của em',
    yccd: [
      'Nhận biết được những đặc điểm bên ngoài, sở thích và khả năng riêng của bản thân.',
      'Biết yêu quý, tự tin về bản thân và tôn trọng sự khác biệt của bạn bè.',
    ],
    shdcTitle: 'Em tự tin giới thiệu bản thân',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Khích lệ HS toàn trường mạnh dạn thể hiện sự tự tin về nét đáng yêu riêng của mỗi bạn.',
      '– Giao lưu sân khấu nhỏ: Mời 2–3 HS xung phong tự giới thiệu tên, lớp, sở thích và một điều em làm tốt nhất.',
      '+ HS: Tự tin nói to, rõ ràng trước toàn trường; các bạn bên dưới vỗ tay cổ vũ.',
      '– GV chốt: Mỗi bạn nhỏ đều có nét riêng đáng yêu và khả năng tốt; hãy tự tin và yêu quý bản thân mình.',
    ],
    shdcChot: 'Tự tin vào bản thân và tôn trọng nét riêng đáng quý của bạn bè.',
    hdgdtcdTitle: 'Chân dung của em',
    hdgdtcdWarmup: 'Hát và vận động theo bài "Bé quét nhà" hoặc trò chơi "Ai có điểm giống mình?" (ai thích vẽ, ai thích hát...).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 11 (các bạn có mái tóc, chiều cao, trang phục, sở thích khác nhau: bạn thích vẽ, bạn thích đá bóng, bạn thích đọc sách); nhận ra mỗi người đều có điểm riêng.',
    hdgdtcdPractice: 'Hoạt động "Vẽ chân dung của em": HS tự vẽ khuôn mặt mình (hoặc tô hoàn thiện khung chân dung) kèm 1 biểu tượng sở thích của bản thân; giới thiệu theo nhóm 4 về chân dung của mình và lắng nghe bạn.',
    hdgdtcdApply: 'Mang bức tranh chân dung về khoe bố mẹ và nói 1 câu tự hào về bản thân.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 11).', 'Giấy A4 hoặc phiếu vẽ chân dung mẫu.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, giấy vẽ, bút chì màu.'],
    shlTitle: 'Sơ kết tuần 17 – Trưng bày tranh "Chân dung của em"',
    shlTopicActivity: 'HS gắn các bức tranh chân dung lên bảng/góc lớp, cùng ngắm tranh và dành lời khen cho nét vẽ đáng yêu của các bạn.',
    shlChot: 'Mỗi con là một bông hoa riêng biệt làm nên vườn hoa lớp học tươi đẹp.',
  },
  {
    week: 18,
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Em quý trọng bản thân',
    lessonNumber: 12,
    lessonTitle: 'Bài 12: Giữ vệ sinh cá nhân',
    yccd: [
      'Nêu được những việc cần làm hằng ngày để giữ gìn vệ sinh cá nhân sạch sẽ (rửa tay, đánh răng, rửa mặt, tắm gội, cắt móng tay...).',
      'Thực hiện đúng các bước rửa tay sạch sẽ và có ý thức giữ thân thể sạch sẽ mỗi ngày.',
    ],
    shdcTitle: 'Phát động phong trào Giữ gìn vệ sinh cá nhân sạch sẽ',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Nhắc nhở HS giữ vệ sinh cá nhân giúp phòng bệnh, cơ thể thơm tho, khỏe mạnh.',
      '– Tổ chức múa hát tập thể theo nhịp bài "Vũ điệu rửa tay" hoặc "Rửa mặt như mèo".',
      '– GV hỏi nhanh: "Chúng mình cần rửa tay bằng xà phòng vào những lúc nào?"',
      '+ HS: "Trước khi ăn, sau khi đi vệ sinh, sau khi chơi ngoài sân và khi tay bẩn ạ!"',
      '– GV chốt: Giữ vệ sinh cá nhân sạch sẽ là cách yêu quý và bảo vệ sức khỏe của chính mình.',
    ],
    shdcChot: 'Rửa tay sạch sẽ, đánh răng đều đặn mỗi ngày để cơ thể luôn khỏe mạnh.',
    hdgdtcdTitle: 'Giữ vệ sinh cá nhân',
    hdgdtcdWarmup: 'Vận động theo bài hát "Rửa mặt như mèo" (hoặc "Vũ điệu rửa tay"), dẫn vào Bài 12.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 12 về các việc giữ vệ sinh cá nhân (đánh răng sáng tối, rửa mặt, tắm gội, chải tóc, cắt móng tay, rửa tay 6 bước); trao đổi nhóm đôi lợi ích của từng việc làm.',
    hdgdtcdPractice: 'Cả lớp thực hành mô phỏng 6 bước rửa tay với xà phòng và đóng vai thực hành nhắc bạn giữ đầu tóc, quần áo, móng tay gọn gàng sạch sẽ.',
    hdgdtcdApply: 'Tự kiểm tra vào mỗi buổi sáng trước khi đi học: răng sạch, mặt sạch, tóc gọn, móng tay sạch.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 12).', 'Tranh quy trình 6 bước rửa tay, tranh SGK Bài 12.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, khăn tay sạch (nếu có).'],
    shlTitle: 'Sơ kết tuần 18 – Tự kiểm tra nếp giữ vệ sinh cá nhân',
    shlTopicActivity: 'GV nhẹ nhàng hướng dẫn HS tự quan sát bàn tay, quần áo, khăn quàng/đồng phục của mình và tuyên dương thói quen sạch sẽ cả lớp.',
    shlChot: 'Giữ vệ sinh cá nhân tốt giúp các con tự tin, khỏe mạnh và ít bị ốm.',
  },
  {
    week: 19,
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Em quý trọng bản thân',
    lessonNumber: 13,
    lessonTitle: 'Bài 13: Ăn uống hợp lí',
    yccd: [
      'Nhận biết được những thức ăn, đồ uống có lợi và không có lợi cho sức khỏe; cần ăn đủ bữa, uống đủ nước.',
      'Biết chọn món ăn lành mạnh và giữ phép lịch sự, sạch sẽ khi ăn uống.',
    ],
    shdcTitle: 'Tìm hiểu về bữa ăn lành mạnh, đủ chất',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu tầm quan trọng của bữa sáng và ăn đa dạng rau xanh, hoa quả, thịt cá, sữa.',
      '– Tổ chức đố vui phân biệt thức ăn tốt cho sức khỏe:',
      '  + GV hỏi: "Giữa nước ngọt có ga uống thay nước lọc và uống nước lọc, sữa tươi hằng ngày, cách nào tốt cho sức khỏe hơn?"',
      '+ HS: "Uống nước lọc, sữa tươi và ăn nhiều rau quả tốt cho sức khỏe ạ!"',
      '– GV chốt: Ăn đủ bữa, ăn nhiều rau quả và không kén ăn giúp các con cao lớn, học tập nhanh nhẹn.',
    ],
    shdcChot: 'Ăn uống hợp lí, đủ chất và uống đủ nước mỗi ngày để cơ thể phát triển khỏe mạnh.',
    hdgdtcdTitle: 'Ăn uống hợp lí',
    hdgdtcdWarmup: 'Trò chơi "Đi chợ thông minh": nghe tên món ăn, món lành mạnh thì vỗ tay, món ăn vặt quá nhiều đường/cay nóng thì khoanh tay.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 13 (bữa cơm đủ chất: cơm, thịt/cá, rau xanh, canh, trái cây, sữa; tranh bạn ăn vặt bánh kẹo trước bữa cơm hoặc vừa ăn vừa đùa nghịch); thảo luận điều nên làm và chưa nên làm.',
    hdgdtcdPractice: 'Hoạt động nhóm "Xếp đĩa thức ăn lành mạnh": HS chọn thẻ hình các món ăn từ bộ tranh để ghép thành một bữa ăn hợp lí; thực hành cách nhai kĩ, không nói chuyện hay làm rơi vãi thức ăn.',
    hdgdtcdApply: 'Hôm nay ăn hết suất cơm, ăn thêm rau xanh và uống đủ nước lọc ở trường cũng như ở nhà.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 13).', 'Thẻ tranh các loại thực phẩm, đồ uống quen thuộc.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 19 – Chia sẻ về bữa ăn ngon, đủ chất của em',
    shlTopicActivity: 'HS kể tên loại rau xanh và trái cây mình thích ăn nhất để khuyến khích cả lớp ăn đa dạng thực phẩm.',
    shlChot: 'Ăn đủ chất, không bỏ bữa sáng là bí quyết giúp các con luôn tràn đầy năng lượng đến lớp.',
  },
  {
    week: 20,
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Em quý trọng bản thân',
    lessonNumber: 14,
    lessonTitle: 'Bài 14: Sử dụng trang phục hằng ngày (Đánh giá Chủ đề 5)',
    yccd: [
      'Biết lựa chọn trang phục sạch sẽ, gọn gàng, phù hợp với thời tiết (nắng, mưa, lạnh) và hoàn cảnh (đi học, đi chơi, ở nhà).',
      'Biết tự mặc, cài cúc, gấp quần áo gọn gàng; tự đánh giá Chủ đề 5.',
    ],
    shdcTitle: 'Trình diễn trang phục gọn gàng, phù hợp thời tiết',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giao lưu hỏi đáp về cách chọn trang phục khi trời nắng, trời mưa, trời rét và khi đến trường.',
      '– GV hỏi: "Vào ngày trời lạnh mùa đông, khi đi học các con nên mặc trang phục thế nào?"',
      '+ HS: "Mặc áo ấm, quàng khăn, đi tất, đội mũ giữ ấm cổ ạ!"',
      '– Mời một vài HS bước lên trình diễn tác phong đồng phục gọn gàng, ngay ngắn để các bạn cùng học tập.',
      '– GV chốt: Mặc trang phục sạch sẽ, gọn gàng, đúng thời tiết vừa bảo vệ sức khỏe vừa thể hiện nét đẹp văn minh.',
    ],
    shdcChot: 'Mặc trang phục sạch sẽ, gọn gàng, phù hợp thời tiết và hoàn cảnh để luôn khỏe mạnh, lịch sự.',
    hdgdtcdTitle: 'Sử dụng trang phục hằng ngày và đánh giá Chủ đề 5',
    hdgdtcdWarmup: 'Trò chơi "Dự báo thời tiết – Chọn nhanh trang phục" (GV hô "Trời nắng! / Trời mưa! / Trời rét!", HS nói nhanh đồ cần mặc/mang theo).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 14 (trang phục đi học, ở nhà, đi chơi ngày nắng, ngày mưa, ngày lạnh); nhận xét cách mặc gọn gàng, sạch sẽ của các bạn trong tranh.',
    hdgdtcdPractice: 'Thực hành chọn bộ trang phục phù hợp theo 3 thẻ thời tiết/hoàn cảnh; thi gấp một chiếc áo/khăn ngay ngắn theo hướng dẫn của GV; tự đánh giá cuối Chủ đề 5.',
    hdgdtcdApply: 'Tối về tự chọn và gấp sẵn bộ đồng phục gọn gàng cho ngày mai đi học.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 14).', 'Tranh trang phục SGK, 1–2 chiếc áo mẫu để hướng dẫn gấp.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, khăn mặt/áo khoác mỏng cá nhân (nếu thực hành gấp).'],
    shlTitle: 'Sơ kết tuần 20 – Thực hành gấp quần áo gọn gàng',
    shlTopicActivity: 'HS thực hành gấp gọn áo khoác hoặc khăn cá nhân bỏ ngay ngắn vào ngăn cặp và tự nhận xét sự ngăn nắp của mình.',
    shlChot: 'Hoàn thành Chủ đề Em quý trọng bản thân, các con đã biết tự chăm sóc mình sạch sẽ, khỏe mạnh và gọn gàng hơn rất nhiều!',
  },

  // ==================== CHỦ ĐỀ 6: VUI ĐÓN MÙA XUÂN (TUẦN 21–23) ====================
  {
    week: 21,
    themeNumber: 6,
    themeTitle: 'Chủ đề 6: Vui đón mùa xuân',
    lessonNumber: 15,
    lessonTitle: 'Bài 15: Sắp xếp nhà cửa gọn gàng để đón Tết',
    yccd: [
      'Nêu được những việc làm vừa sức để sắp xếp nhà cửa, góc học tập gọn gàng, sạch đẹp đón Tết.',
      'Thực hành sắp xếp đồ dùng học tập, đồ chơi ngăn nắp và có ý thức phụ giúp gia đình.',
    ],
    shdcTitle: 'Mùa xuân quê hương em',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu không khí mùa xuân ấm áp, hoa đào hoa mai nở rộ và truyền thống dọn dẹp nhà cửa đón Tết.',
      '– GV hỏi giao lưu: "Gần đến Tết rồi, các con có thể làm những việc nhỏ nào giúp bố mẹ dọn dẹp nhà cửa?"',
      '+ HS: "Con lau bàn, xếp lại đồ chơi, xếp sách vở gọn gàng và nhặt lá rụng ở sân ạ!"',
      '– Toàn trường cùng hát vang bài "Sắp đến Tết rồi".',
      '– GV chốt: Tự giác làm việc vừa sức giúp nhà cửa gọn gàng là cách đón mùa xuân thật vui và ý nghĩa.',
    ],
    shdcChot: 'Chung tay sắp xếp lớp học và nhà cửa gọn gàng, sạch đẹp để vui đón mùa xuân.',
    hdgdtcdTitle: 'Sắp xếp nhà cửa gọn gàng để đón Tết',
    hdgdtcdWarmup: 'Hát và vận động theo bài "Sắp đến Tết rồi", giới thiệu Chủ đề 6 – Bài 15.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 15 (góc học tập và phòng khách trước và sau khi được dọn dẹp, sắp xếp; các bạn nhỏ lau bàn, xếp sách, xếp đồ chơi, trang trí cành đào/câu đối); nêu việc vừa sức của HS lớp 1.',
    hdgdtcdPractice: 'Thực hành tại lớp "Sắp xếp góc học tập gọn gàng": HS tự kiểm tra và xếp lại sách vở, bút thước, cặp sách trong hộc bàn; thảo luận cặp đôi kế hoạch dọn dẹp góc riêng ở nhà.',
    hdgdtcdApply: 'Về nhà thực hiện 1–2 việc vừa sức dọn dẹp góc học tập hoặc phụ mẹ lau dọn bàn ghế đón Tết.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 15).', 'Tranh SGK Bài 15, đồ dùng mẫu.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, sách vở và cặp sách cá nhân.'],
    shlTitle: 'Sơ kết tuần 21 – Thực hành sắp xếp ngăn nắp bàn học, lớp học',
    shlTopicActivity: 'Cả lớp cùng tổng vệ sinh nhẹ góc bàn học, giá sách của lớp sạch đẹp trước khi chuẩn bị đón Tết.',
    shlChot: 'Lớp học gọn gàng, sạch sẽ giúp chúng ta học tập vui vẻ và tràn đầy không khí mùa xuân.',
  },
  {
    week: 22,
    themeNumber: 6,
    themeTitle: 'Chủ đề 6: Vui đón mùa xuân',
    lessonNumber: 16,
    lessonTitle: 'Bài 16: Ứng xử khi được nhận quà ngày Tết',
    yccd: [
      'Biết cách nhận quà hoặc tiền mừng tuổi ngày Tết bằng hai tay, lễ phép và nói lời cảm ơn, chúc Tết.',
      'Không đòi hỏi quà, không mở quà ngay trước mặt khách khi chưa được phép và biết trân trọng tình cảm của người tặng.',
    ],
    shdcTitle: 'Vui hội mừng xuân – Nét đẹp ngày Tết cổ truyền',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu nét đẹp văn hóa ngày Tết cổ truyền (chúc Tết ông bà, mặc áo mới, nhận lì xì cầu may, ăn bánh chưng/bánh tét).',
      '– GV hỏi giao lưu: "Khi được ông bà hoặc người lớn mừng tuổi đầu năm, các con cần đón nhận như thế nào?"',
      '+ HS: "Đón bằng hai tay, cúi đầu lễ phép nói Con cảm ơn và chúc Tết ông bà ạ!"',
      '– Cùng hô lời chúc xuân vui vẻ: "Năm mới chăm ngoan – Học giỏi – Vâng lời!".',
      '– GV chốt: Lễ phép khi chúc Tết và nhận quà thể hiện nét đẹp ngoan ngoãn của học sinh lớp 1.',
    ],
    shdcChot: 'Ứng xử lễ phép, nói lời chúc tốt đẹp trong ngày Tết cổ truyền của dân tộc.',
    hdgdtcdTitle: 'Ứng xử khi được nhận quà ngày Tết',
    hdgdtcdWarmup: 'Trò chơi "Nói lời chúc Tết hay" (HS truyền tay phong bao lì xì giấy đỏ, bạn cầm nói một câu chúc Tết ngắn gọn, lễ phép).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 16 (bạn nhỏ đón bao lì xì/hộp quà bằng hai tay và mỉm cười cảm ơn; so sánh với tranh bạn nhỏ giật quà, xé ngay trước mặt khách hoặc chê quà); nhận xét cách ứng xử đúng.',
    hdgdtcdPractice: 'Sắm vai cặp đôi và nhóm 3: (1) Chúc Tết và nhận quà từ ông bà/cô chú; (2) Xử lí tình huống không thích món quà nhưng vẫn trân trọng cảm ơn người tặng.',
    hdgdtcdApply: 'Thực hành nói lời chúc Tết ông bà, bố mẹ trong dịp Tết sắp tới và cất giữ quà/lì xì cẩn thận nhờ bố mẹ giữ giúp.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 16).', 'Tranh SGK Bài 16, phong bao lì xì/hộp quà mẫu để đóng vai.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 22 – Sắm vai chúc Tết ông bà, cha mẹ',
    shlTopicActivity: 'HS thực hành đóng vai các câu chúc Tết đơn giản, ấm áp ("Con chúc ông bà sống lâu trăm tuổi!", "Con chúc bố mẹ năm mới mạnh khỏe!") và dặn dò vui Tết an toàn.',
    shlChot: 'Chúc các con đón năm mới thật vui, an toàn, lễ phép và luôn ghi nhớ nét đẹp ứng xử ngày Tết.',
  },
  {
    week: 23,
    themeNumber: 6,
    themeTitle: 'Chủ đề 6: Vui đón mùa xuân',
    lessonTitle: 'Ôn tập và đánh giá Chủ đề 6: Vui đón mùa xuân',
    yccd: [
      'Chia sẻ được những việc tốt đã làm cùng gia đình trong dịp Tết (dọn nhà, chúc Tết lễ phép).',
      'Ôn định nề nếp học tập sau kì nghỉ xuân và tự đánh giá Chủ đề 6.',
    ],
    shdcTitle: 'Giao lưu văn nghệ chào xuân mới',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Chào mừng toàn trường trở lại học tập sau kì nghỉ xuân; tổ chức giao lưu "Kể chuyện đầu xuân".',
      '– GV hỏi: "Trong dịp Tết vừa qua, con đã giúp bố mẹ hoặc chúc Tết ông bà thế nào?"',
      '+ HS: Kể ngắn gọn việc đã làm (quét nhà, đón quà bằng hai tay, chúc Tết ông bà).',
      '– Toàn trường cùng hát vang bài "Mùa xuân ơi" hoặc "Bé chúc Tết".',
      '– GV chốt: Vui xuân mới không quên nhiệm vụ học tập; chúng mình cùng nhanh chóng ổn định nề nếp để học thật tốt nhé!',
    ],
    shdcChot: 'Giữ niềm vui mùa xuân và bắt nhịp chăm chỉ học tập ngay từ những ngày đầu năm.',
    hdgdtcdTitle: 'Chia sẻ kỉ niệm mùa xuân và đánh giá Chủ đề 6',
    hdgdtcdWarmup: 'Trò chơi "Hái lộc đầu xuân" (bốc thăm câu hỏi vui về phong tục Tết và cách ứng xử lễ phép).',
    hdgdtcdExplore: 'HS quan sát lại tranh Chủ đề 6, kể cho bạn nghe về việc sắp xếp nhà cửa và lời chúc Tết đã thực hiện ở nhà.',
    hdgdtcdPractice: 'Chia sẻ theo nhóm 4 về 1 việc làm tốt nhất trong kì nghỉ Tết và tự đánh giá cuối Chủ đề 6 trên phiếu biểu tượng.',
    hdgdtcdApply: 'Khôi phục đầy đủ nề nếp học tập, soạn sách vở và ngủ nghỉ đúng giờ.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Cuối Chủ đề 6).', 'Thẻ câu hỏi "Hái lộc đầu xuân", phiếu tự đánh giá.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 23 – Ổn định nề nếp học tập sau kì nghỉ',
    shlTopicActivity: 'GV động viên HS lấy lại nhịp học tập đều đặn, kiểm tra sách vở và nhắc nhở giữ vệ sinh lớp học mùa xuân.',
    shlChot: 'Các con đã trở lại lớp rất ngoan và hào hứng; chúc tuần học mới đạt nhiều hoa điểm tốt!',
  },

  // ==================== CHỦ ĐỀ 7: THAM GIA HOẠT ĐỘNG CỘNG ĐỒNG (TUẦN 24–26) ====================
  {
    week: 24,
    themeNumber: 7,
    themeTitle: 'Chủ đề 7: Tham gia hoạt động cộng đồng',
    lessonNumber: 17,
    lessonTitle: 'Bài 17: Hàng xóm nhà em',
    yccd: [
      'Nêu được những việc làm thể hiện sự thân thiện, lễ phép, quan tâm đối với hàng xóm láng giềng.',
      'Biết chào hỏi lễ phép, giữ trật tự và giúp đỡ việc nhỏ khi gặp hàng xóm.',
    ],
    shdcTitle: 'Em là công dân nhí văn minh',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu bài học về nếp sống văn minh nơi khu dân cư, ngõ xóm.',
      '– GV hỏi giao lưu: "Khi gặp cô bác hàng xóm ở đầu ngõ hoặc hành lang chung cư, con nên làm gì?"',
      '+ HS: "Con mỉm cười, khoanh tay chào lễ phép Cháu chào bác ạ!"',
      '– GV hỏi tiếp: "Buổi trưa hoặc buổi tối, khi chơi ở nhà hay ngoài sân, chúng mình cần chú ý điều gì để không làm phiền hàng xóm?"',
      '+ HS: "Không hò hét ầm ĩ, giữ vệ sinh ngõ xóm sạch sẽ ạ!"',
      '– GV chốt: Lễ phép với hàng xóm và giữ trật tự chung là nét đẹp của bạn nhỏ văn minh.',
    ],
    shdcChot: 'Lễ phép chào hỏi, giữ vệ sinh và trật tự chung để tình làng nghĩa xóm thêm gắn bó.',
    hdgdtcdTitle: 'Hàng xóm nhà em',
    hdgdtcdWarmup: 'Trò chơi "Gõ cửa nhà hàng xóm" (khi GV gõ nhịp, HS thực hành cử chỉ chào hỏi tươi cười với bạn bên cạnh).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 17 (chào hỏi bác hàng xóm, nhặt giúp đồ rơi, chơi hòa đồng với bạn hàng xóm, giữ yên lặng giờ nghỉ ngơi; đối chiếu việc bật nhạc to, xả rác sang nhà bên); nhận xét hành vi đúng/sai.',
    hdgdtcdPractice: 'Sắm vai tình huống: (1) Gặp bác hàng xóm đi chợ về tay xách nặng; (2) Sang nhà bạn hàng xóm chơi đồ chơi; HS thực hành chào hỏi, giúp đỡ việc nhỏ và xin phép lễ phép.',
    hdgdtcdApply: 'Về nhà chủ động chào hỏi tất cả cô bác hàng xóm khi gặp gỡ và giữ gìn vệ sinh trước cửa nhà mình.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 17).', 'Tranh tình huống SGK Bài 17.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 24 – Kể chuyện về người hàng xóm thân thiện',
    shlTopicActivity: 'HS kể một kỉ niệm vui với cô bác hoặc bạn nhỏ hàng xóm gần nhà để chia sẻ cùng lớp.',
    shlChot: 'Hàng xóm láng giềng luôn gần gũi, giúp đỡ nhau; các con hãy luôn lễ phép và thân thiện nhé!',
  },
  {
    week: 25,
    themeNumber: 7,
    themeTitle: 'Chủ đề 7: Tham gia hoạt động cộng đồng',
    lessonNumber: 18,
    lessonTitle: 'Bài 18: Em tham gia các hoạt động xã hội (Tiết 1)',
    yccd: [
      'Kể được tên một số hoạt động xã hội, hoạt động cộng đồng phù hợp với học sinh lớp 1 (kế hoạch nhỏ, giữ vệ sinh chung, quyên góp sách vở/đồ chơi tặng bạn vùng khó khăn).',
      'Thể hiện thái độ đồng tình, mong muốn được tham gia góp sức vào hoạt động cộng đồng.',
    ],
    shdcTitle: 'Phát động phong trào Việc nhỏ nghĩa lớn – Kế hoạch nhỏ',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội: Giới thiệu phong trào "Kế hoạch nhỏ" (thu gom giấy vụn, chai nhựa sạch đã qua sử dụng) và phong trào chia sẻ sách truyện giúp bạn vượt khó.',
      '– GV hỏi giao lưu: "Các bạn lớp 1 chúng mình có thể tham gia hoạt động cộng đồng nào phù hợp sức của mình?"',
      '+ HS: "Nhặt rác sân trường, tiết kiệm giấy vụn làm kế hoạch nhỏ, tặng sách cũ còn mới cho bạn ạ!"',
      '– GV chốt: Việc nhỏ nhưng ý nghĩa lớn; mỗi đóng góp nhỏ của các con sẽ giúp cuộc sống quanh ta tốt đẹp hơn.',
    ],
    shdcChot: 'Tuổi nhỏ làm việc nhỏ: tích cực tham gia các hoạt động cộng đồng phù hợp khả năng.',
    hdgdtcdTitle: 'Nhận biết các hoạt động xã hội phù hợp lứa tuổi',
    hdgdtcdWarmup: 'Hát tập thể bài "Thiếu nhi thế giới liên hoan" hoặc "Em làm kế hoạch nhỏ", dẫn vào Bài 18.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 18 (tranh các bạn tham gia dọn vệ sinh khu phố/sân trường, trồng cây xanh, quyên góp sách vở, thăm hỏi người già neo đơn cùng người lớn); thảo luận ý nghĩa của từng hoạt động.',
    hdgdtcdPractice: 'Thảo luận nhóm đôi: trong các hoạt động vừa xem, việc nào học sinh lớp 1 tự làm được, việc nào cần làm cùng bố mẹ/anh chị; đóng vai mời bạn cùng tham gia ngày Chủ nhật xanh.',
    hdgdtcdApply: 'Cùng bố mẹ chọn 1 quyển sách/truyện sạch đẹp hoặc gom giấy vụn gọn gàng để hưởng ứng hoạt động của lớp.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 18).', 'Tranh ảnh hoạt động cộng đồng SGK.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 25 – Thảo luận việc tốt đóng góp cho lớp và cộng đồng',
    shlTopicActivity: 'Các tổ đề xuất 1 việc tốt tập thể có thể làm ngay trong tuần tới (giữ sạch hành lang, chăm cây lớp, chia sẻ sách truyện góc thư viện).',
    shlChot: 'Chung tay làm việc tốt giúp lớp học và cộng đồng quanh ta ngày càng văn minh, ấm áp.',
  },
  {
    week: 26,
    themeNumber: 7,
    themeTitle: 'Chủ đề 7: Tham gia hoạt động cộng đồng',
    lessonNumber: 18,
    lessonTitle: 'Bài 18: Em tham gia các hoạt động xã hội (Tiết 2 – Đánh giá Chủ đề 7)',
    yccd: [
      'Thực hành tham gia một hoạt động cộng đồng vừa sức tại lớp/trường hoặc khu dân cư.',
      'Tự đánh giá được thái độ và kết quả thực hiện qua Chủ đề 7.',
    ],
    shdcTitle: 'Giao lưu chia sẻ tấm lòng nhân ái',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Ghi nhận tinh thần hưởng ứng các hoạt động vì cộng đồng của toàn trường.',
      '– GV hỏi: "Khi cùng các bạn tham gia trồng cây hoặc quyên góp sách tặng bạn, con cảm thấy thế nào?"',
      '+ HS: "Con thấy rất vui vì đã giúp ích được cho mọi người và làm trường lớp thêm đẹp ạ!"',
      '– GV chốt: Niềm vui sẽ nhân đôi khi chúng ta biết sẻ chia và hành động vì cộng đồng.',
    ],
    shdcChot: 'Lan tỏa tinh thần tương thân tương ái và ý thức trách nhiệm với cộng đồng.',
    hdgdtcdTitle: 'Thực hành tham gia hoạt động cộng đồng và đánh giá Chủ đề 7',
    hdgdtcdWarmup: 'Trò chơi "Góp gạch xây ngôi nhà cộng đồng" (mỗi tổ nêu nhanh 1 việc tốt vì cộng đồng).',
    hdgdtcdExplore: 'Hướng dẫn quy trình thực hiện an toàn khi tham gia hoạt động cộng đồng (đi cùng người lớn, giữ vệ sinh tay sau khi thu gom rác/chăm cây, hợp tác cùng bạn).',
    hdgdtcdPractice: 'Thực hành tại chỗ hoạt động "Góp sách cho tủ sách lớp / Thu dọn sạch đẹp góc lớp" theo từng tổ; hướng dẫn HS tự đánh giá Chủ đề 7.',
    hdgdtcdApply: 'Tiếp tục cùng gia đình giữ gìn vệ sinh ngõ xóm và tham gia phong trào của trường.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 18 & Cuối Chủ đề 7).', 'Phiếu tự đánh giá chủ đề.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, sách truyện góp tủ sách lớp (nếu có).'],
    shlTitle: 'Sơ kết tuần 26 – Báo cáo việc tốt đã làm cùng gia đình và hàng xóm',
    shlTopicActivity: 'HS chia sẻ việc đã làm cùng người thân ở khu dân cư (quét sân chung, chào hỏi lễ phép, nhặt rác bỏ thùng) và biểu dương tinh thần cộng đồng của lớp.',
    shlChot: 'Các con đã rất tích cực trong Chủ đề Tham gia hoạt động cộng đồng; tuần tới chúng mình cùng khám phá vẻ đẹp quê hương nhé!',
  },

  // ==================== CHỦ ĐỀ 8: QUÊ HƯƠNG TƯƠI ĐẸP (TUẦN 27–30) ====================
  {
    week: 27,
    themeNumber: 8,
    themeTitle: 'Chủ đề 8: Quê hương tươi đẹp',
    lessonNumber: 19,
    lessonTitle: 'Bài 19: Thiên nhiên tươi đẹp quê em (Tiết 1)',
    yccd: [
      'Nhận biết và kể được tên một số cảnh đẹp thiên nhiên của quê hương, đất nước (cánh đồng, dòng sông, bãi biển, núi đồi, công viên...).',
      'Thể hiện tình cảm yêu mến, tự hào về vẻ đẹp thiên nhiên quê hương.',
    ],
    shdcTitle: 'Tìm hiểu vẻ đẹp quê hương đất nước',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu một số cảnh đẹp thiên nhiên tiêu biểu của quê hương, địa phương và đất nước Việt Nam.',
      '– GV hỏi giao lưu: "Gần nơi các con ở có những cảnh đẹp nào (công viên, hàng cây, dòng sông, cánh đồng...)?"',
      '+ HS: Kể tên cảnh đẹp gần gũi ở quê hương mình và nêu cảm nhận.',
      '– Toàn trường cùng hát bài "Quê hương tươi đẹp".',
      '– GV chốt: Thiên nhiên quê hương ta vô cùng tươi đẹp; mỗi bạn nhỏ hãy thêm yêu và tự hào về quê hương mình.',
    ],
    shdcChot: 'Yêu mến và tự hào về vẻ đẹp thiên nhiên của quê hương, đất nước.',
    hdgdtcdTitle: 'Khám phá thiên nhiên tươi đẹp quê em',
    hdgdtcdWarmup: 'Hát và múa phụ họa bài "Quê hương tươi đẹp", giới thiệu Chủ đề 8 – Bài 19.',
    hdgdtcdExplore: 'Quan sát tranh ảnh SGK Bài 19 (cảnh đồng quê, núi rừng, sông biển, vườn hoa công viên); HS mô tả màu sắc, cây cối, con vật và vẻ đẹp trong từng bức tranh.',
    hdgdtcdPractice: 'Thảo luận cặp đôi và trò chơi "Hướng dẫn viên nhí": mỗi HS tập nói 2–3 câu giới thiệu một cảnh đẹp ở quê hương mình mà em từng đến thăm.',
    hdgdtcdApply: 'Cùng bố mẹ tìm hiểu thêm tên một cảnh đẹp ở địa phương nơi em sinh sống.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 19).', 'Tranh ảnh cảnh đẹp quê hương, địa phương.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 27 – Giới thiệu ảnh/tranh về cảnh đẹp quê hương',
    shlTopicActivity: 'HS chia sẻ bức ảnh hoặc mô tả một địa điểm đẹp của quê hương mà em yêu thích.',
    shlChot: 'Quê hương mình có biết bao cảnh đẹp đáng tự hào phải không các con!',
  },
  {
    week: 28,
    themeNumber: 8,
    themeTitle: 'Chủ đề 8: Quê hương tươi đẹp',
    lessonNumber: 19,
    lessonTitle: 'Bài 19: Thiên nhiên tươi đẹp quê em (Tiết 2)',
    yccd: [
      'Thể hiện được tình yêu thiên nhiên quê hương qua vẽ tranh, kể chuyện hoặc đọc thơ, hát.',
      'Biết lắng nghe và nhận xét sản phẩm của bạn một cách thân thiện.',
    ],
    shdcTitle: 'Văn nghệ ca ngợi quê hương tươi đẹp',
    shdcActivity3Lines: [
      '– Người dẫn chương trình: Giới thiệu các tiết mục hát, múa, đọc thơ ca ngợi vẻ đẹp quê hương đất nước.',
      '+ HS: Lắng nghe, hát đệm theo và vỗ tay cổ vũ.',
      '– GV hỏi: "Qua những bài hát về quê hương hôm nay, các con thấy quê hương mình hiện lên thế nào?"',
      '+ HS: "Rất xanh tươi, yên bình và đáng yêu ạ!"',
      '– GV chốt: Giữ mãi tình yêu quê hương và thể hiện tình yêu đó bằng việc học tập chăm chỉ, bảo vệ cảnh đẹp quanh ta.',
    ],
    shdcChot: 'Nuôi dưỡng tình yêu quê hương qua lời ca, nét vẽ và việc làm tốt mỗi ngày.',
    hdgdtcdTitle: 'Thể hiện tình yêu thiên nhiên quê hương',
    hdgdtcdWarmup: 'Trò chơi "Nghe giai điệu đoán tên bài hát về quê hương, thiên nhiên".',
    hdgdtcdExplore: 'Quan sát một số tranh vẽ gợi ý trong SGK Bài 19 về cảnh thiên nhiên quê hương (ông mặt trời, hàng cây, dòng sông, cánh đồng, ngôi nhà...).',
    hdgdtcdPractice: 'Hoạt động sáng tạo: HS vẽ hoặc tô màu bức tranh "Cảnh đẹp quê em"; sau đó giới thiệu tranh trong nhóm 4 và chọn 1 câu nói về vẻ đẹp trong tranh.',
    hdgdtcdApply: 'Giữ gìn bức tranh cẩn thận để trưng bày ở góc học tập hoặc tặng người thân.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 19).', 'Giấy vẽ A4, mẫu tranh tham khảo.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, giấy vẽ, bút chì màu.'],
    shlTitle: 'Sơ kết tuần 28 – Trưng bày góc "Quê hương tươi đẹp"',
    shlTopicActivity: 'HS gắn các bức tranh "Cảnh đẹp quê em" lên góc trưng bày của lớp và bình chọn những nét vẽ sinh động, tươi sáng.',
    shlChot: 'Góc trưng bày của lớp mình thật rực rỡ với tình yêu quê hương của các con!',
  },
  {
    week: 29,
    themeNumber: 8,
    themeTitle: 'Chủ đề 8: Quê hương tươi đẹp',
    lessonNumber: 20,
    lessonTitle: 'Bài 20: Em bảo vệ cảnh quan thiên nhiên (Tiết 1)',
    yccd: [
      'Nhận biết được những việc nên làm và không nên làm để bảo vệ cảnh quan thiên nhiên.',
      'Biết nhắc nhở bản thân không ngắt hoa, bẻ cành, không vứt rác hay vẽ bậy lên cây, tường.',
    ],
    shdcTitle: 'Hưởng ứng giữ gìn cảnh quan trường, lớp xanh – sạch – đẹp',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Nhắc nhở toàn trường chăm sóc bồn hoa, cây xanh sân trường và không giẫm lên cỏ.',
      '– GV hỏi giao lưu: "Khi nhìn thấy bông hoa đẹp trong công viên hay sân trường, chúng mình nên làm gì?"',
      '+ HS: "Chỉ ngắm nhìn, tưới nước chăm sóc chứ không ngắt hoa, bẻ cành ạ!"',
      '– GV chốt: Bảo vệ từng cây xanh, bông hoa là góp phần giữ cho cảnh quan trường lớp luôn tươi đẹp.',
    ],
    shdcChot: 'Không ngắt hoa, bẻ cành, không xả rác để cảnh quan trường lớp mãi xanh tươi.',
    hdgdtcdTitle: 'Em bảo vệ cảnh quan thiên nhiên',
    hdgdtcdWarmup: 'Hát tập thể bài "Em yêu cây xanh", kết nối giới thiệu Bài 20: Em bảo vệ cảnh quan thiên nhiên.',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 20 (tranh bạn tưới cây, nhặt rác ở công viên; đối chiếu tranh bạn bẻ cành hoa, khắc chữ lên thân cây, vứt túi nilon xuống hồ); HS phân tích tác hại của hành vi phá hoại cảnh quan.',
    hdgdtcdPractice: 'Trò chơi phân loại hành vi "Nên làm – Không nên làm" và đóng vai khuyên bạn khi thấy bạn định bứt hoa trong sân trường.',
    hdgdtcdApply: 'Thực hành tưới nước hoặc nhặt lá khô cho một chậu cây nhỏ của lớp hoặc ở nhà.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 20).', 'Tranh tình huống SGK Bài 20, thẻ mặt cười/mặt mếu.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 29 – Thực hành chăm sóc cây xanh của lớp',
    shlTopicActivity: 'GV hướng dẫn đại diện các tổ tưới nước vừa đủ, lau lá bụi cho chậu cây xanh ở cửa sổ/hành lang lớp học.',
    shlChot: 'Cây xanh được chăm sóc sẽ lớn nhanh và tỏa bóng mát cho lớp mình.',
  },
  {
    week: 30,
    themeNumber: 8,
    themeTitle: 'Chủ đề 8: Quê hương tươi đẹp',
    lessonNumber: 20,
    lessonTitle: 'Bài 20: Em bảo vệ cảnh quan thiên nhiên (Tiết 2 – Đánh giá Chủ đề 8)',
    yccd: [
      'Thực hành được cách ứng xử văn minh khi đi tham quan, vui chơi nơi công cộng, danh lam thắng cảnh.',
      'Tự đánh giá việc rèn luyện của bản thân qua Chủ đề 8.',
    ],
    shdcTitle: 'Chung tay bảo vệ cảnh quan quê hương',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Tổ chức đố vui "Du khách nhí văn minh" khi đi tham quan công viên, bãi biển, di tích.',
      '– GV hỏi: "Khi đi dã ngoại cùng gia đình, ăn xong bánh kẹo mà chưa thấy thùng rác ngay bên cạnh, con sẽ làm gì?"',
      '+ HS: "Bỏ gọn vỏ rác vào túi riêng mang đến khi nào gặp thùng rác thì bỏ vào đúng chỗ ạ!"',
      '– GV chốt: Mỗi chuyến đi chơi đều giữ nguyên vẻ đẹp cho thiên nhiên chính là hành động yêu quê hương thiết thực nhất.',
    ],
    shdcChot: 'Ứng xử văn minh nơi công cộng để bảo vệ cảnh quan quê hương tươi đẹp.',
    hdgdtcdTitle: 'Thực hành bảo vệ cảnh quan thiên nhiên và đánh giá Chủ đề 8',
    hdgdtcdWarmup: 'Trò chơi "Tiếp sức nêu hành động bảo vệ thiên nhiên".',
    hdgdtcdExplore: 'Hệ thống lại nội dung Chủ đề 8: yêu thiên nhiên quê hương và bảo vệ cảnh quan xung quanh.',
    hdgdtcdPractice: 'Sắm vai tình huống đi tham quan công viên/vườn hoa (giữ trật tự, bỏ rác đúng nơi, nhắc bạn không giẫm lên thảm cỏ) và tự đánh giá cuối Chủ đề 8.',
    hdgdtcdApply: 'Ghi nhớ khẩu hiệu "Không để lại rác – Chỉ mang theo niềm vui" mỗi khi đi chơi cùng gia đình.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Cuối Chủ đề 8).', 'Phiếu tự đánh giá chủ đề.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 30 – Phân công nhóm chăm sóc bồn hoa, cây cảnh',
    shlTopicActivity: 'Các tổ phân công luân phiên theo dõi, tưới cây và nhắc nhở giữ gìn cây xanh của lớp sạch đẹp.',
    shlChot: 'Các con đã hoàn thành xuất sắc Chủ đề Quê hương tươi đẹp; tuần sau chúng mình cùng tìm hiểu cách Bảo vệ môi trường nhé!',
  },

  // ==================== CHỦ ĐỀ 9: EM BẢO VỆ MÔI TRƯỜNG (TUẦN 31–35) ====================
  {
    week: 31,
    themeNumber: 9,
    themeTitle: 'Chủ đề 9: Em bảo vệ môi trường',
    lessonNumber: 21,
    lessonTitle: 'Bài 21: Giữ gìn môi trường sạch, đẹp (Tiết 1)',
    yccd: [
      'Nhận biết được sự khác nhau giữa môi trường sạch, đẹp và môi trường bị ô nhiễm.',
      'Nêu được ích lợi của môi trường sạch, đẹp đối với sức khỏe con người.',
    ],
    shdcTitle: 'Phát động phong trào Trường học xanh – sạch – đẹp',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu vai trò của không khí trong lành, nguồn nước sạch và sân trường không rác thải.',
      '– GV hỏi giao lưu: "Các con thích học tập trong lớp học sạch sẽ, thoáng mát hay lớp học nhiều giấy rác?"',
      '+ HS: "Dạ thích lớp học sạch sẽ, thoáng mát ạ!"',
      '– GV hỏi tiếp: "Vậy mỗi ngày đến lớp chúng mình cần làm gì?"',
      '+ HS: "Không xả rác, nhặt giấy vụn quanh chỗ ngồi bỏ vào thùng rác ạ!"',
      '– GV chốt: Môi trường sạch đẹp giúp chúng ta khỏe mạnh và học tập vui tươi hơn.',
    ],
    shdcChot: 'Giữ gìn trường học xanh, sạch, đẹp bắt đầu từ ý thức không xả rác của mỗi học sinh.',
    hdgdtcdTitle: 'Nhận biết môi trường sạch, đẹp và môi trường ô nhiễm',
    hdgdtcdWarmup: 'Hát tập thể bài "Điều đó tùy thuộc hành động của bạn" (hoặc bài hát về cây xanh), giới thiệu Chủ đề 9 – Bài 21.',
    hdgdtcdExplore: 'Quan sát hai nhóm tranh SGK Bài 21 (môi trường lớp học, sân chơi, con đường sạch đẹp đối chiếu với nơi ngập rác, nước thải bẩn, khói bụi); HS mô tả cảm nhận và tác hại của môi trường bẩn.',
    hdgdtcdPractice: 'Thảo luận nhóm đôi chỉ ra những việc làm gây bẩn môi trường quanh lớp/nhà và đề xuất 3 việc làm giữ lớp học sạch sẽ hằng ngày.',
    hdgdtcdApply: 'Tự kiểm tra ngăn bàn và xung quanh ghế ngồi cuối mỗi buổi học để không còn giấy vụn.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 21).', 'Tranh đối chiếu môi trường sạch – ô nhiễm SGK.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 31 – Kiểm tra vệ sinh góc học tập, lớp học',
    shlTopicActivity: 'Cả lớp cùng kiểm tra ngăn bàn, kệ dép, góc bảng để bảo đảm sạch gọn trước khi ra về.',
    shlChot: 'Mỗi bạn giữ sạch chỗ ngồi của mình thì cả lớp mình sẽ luôn sạch đẹp!',
  },
  {
    week: 32,
    themeNumber: 9,
    themeTitle: 'Chủ đề 9: Em bảo vệ môi trường',
    lessonNumber: 21,
    lessonTitle: 'Bài 21: Giữ gìn môi trường sạch, đẹp (Tiết 2)',
    yccd: [
      'Bước đầu biết phân loại một số loại rác quen thuộc (rác hữu cơ dễ phân hủy, rác tái chế như giấy/chai nhựa, rác khác).',
      'Biết bỏ rác đúng nơi quy định và tiết kiệm điện, nước trong sinh hoạt.',
    ],
    shdcTitle: 'Phân loại rác và tiết kiệm điện, nước',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Hướng dẫn đơn giản cách phân biệt rác tái chế (giấy vụn, vỏ hộp giấy, chai nhựa sạch) với rác thức ăn thừa và nhắc tắt điện, khóa vòi nước khi không dùng.',
      '– Đố vui nhanh: "Khi rửa tay xong ở bồn nước sân trường, chúng mình cần làm gì ngay?"',
      '+ HS: "Khóa chặt vòi nước để không chảy lãng phí nước sạch ạ!"',
      '– GV chốt: Bỏ rác đúng chỗ, phân loại rác và tiết kiệm điện nước là hành động đẹp bảo vệ Trái Đất.',
    ],
    shdcChot: 'Bỏ rác đúng nơi quy định và thực hành tiết kiệm điện, nước mỗi ngày.',
    hdgdtcdTitle: 'Thực hành bỏ rác đúng nơi quy định và phân loại rác đơn giản',
    hdgdtcdWarmup: 'Trò chơi "Tắt đèn – Khóa nước" (lắng nghe tình huống, làm động tác khóa vòi nước đúng).',
    hdgdtcdExplore: 'Quan sát tranh SGK Bài 21 phần phân loại rác và tiết kiệm tài nguyên (giấy, chai nhựa bỏ thùng tái chế; vỏ trái cây bỏ thùng hữu cơ; tắt quạt khi ra khỏi phòng).',
    hdgdtcdPractice: 'Trò chơi "Phân loại rác nhanh": GV đưa thẻ hình (vỏ chuối, chai nước nhựa, giấy nháp, vỏ hộp sữa đã tráng sạch...), HS gắn đúng vào 2 giỏ "Rác tái chế" và "Rác hữu cơ / rác khác".',
    hdgdtcdApply: 'Thực hiện khóa vòi nước sau khi rửa tay và nhắc người thân phân loại rác tại nhà.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 21).', 'Thẻ tranh rác thải quen thuộc, 2 giỏ/hộp dán nhãn minh họa.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 32 – Trò chơi phân loại rác nhanh',
    shlTopicActivity: 'Các tổ thi tiếp sức phân loại nhanh các thẻ đồ vật/rác thải quen thuộc và nhắc nhau giữ sạch nhà vệ sinh, khu rửa tay của trường.',
    shlChot: 'Biết phân loại rác và tiết kiệm điện nước giúp các con trở thành "chiến sĩ nhí bảo vệ môi trường"!',
  },
  {
    week: 33,
    themeNumber: 9,
    themeTitle: 'Chủ đề 9: Em bảo vệ môi trường',
    lessonNumber: 21,
    lessonTitle: 'Bài 21: Giữ gìn môi trường sạch, đẹp (Tiết 3 – Đánh giá Chủ đề 9)',
    yccd: [
      'Thực hành được việc giữ gìn vệ sinh lớp học hoặc tái chế vật liệu đơn giản thành đồ dùng hữu ích.',
      'Tự đánh giá được việc thực hiện của bản thân qua Chủ đề 9.',
    ],
    shdcTitle: 'Ngày hội Sống xanh của em',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu những sản phẩm tái chế đơn giản từ giấy cũ, chai nhựa, lõi giấy do học sinh làm (hộp đựng bút, chậu cây mini).',
      '– GV hỏi giao lưu: "Từ chai nhựa sạch hoặc hộp giấy cũ, chúng mình có thể làm lại thành đồ vật gì?"',
      '+ HS: "Làm ống đựng bút, chậu trồng hoa nhỏ hoặc đồ chơi ạ!"',
      '– GV chốt: Tái chế đồ cũ giúp giảm rác thải và làm cuộc sống thêm sáng tạo, xanh sạch.',
    ],
    shdcChot: 'Sống xanh mỗi ngày: giảm rác thải, giữ sạch môi trường quanh em.',
    hdgdtcdTitle: 'Thực hành giữ gìn môi trường sạch, đẹp và đánh giá Chủ đề 9',
    hdgdtcdWarmup: 'Hát tập thể bài hát vui về thiên nhiên/môi trường ("Trái Đất này là của chúng mình").',
    hdgdtcdExplore: 'Quan sát mẫu sản phẩm tái chế đơn giản trong SGK Bài 21 và các bước giữ vệ sinh trường lớp.',
    hdgdtcdPractice: 'Thực hành theo nhóm "Làm góc lớp xanh – sạch – đẹp" (trang trí ống đựng bút tái chế từ hộp giấy/lõi giấy hoặc lau dọn bàn ghế, sắp xếp góc thư viện lớp); tự đánh giá cuối Chủ đề 9.',
    hdgdtcdApply: 'Duy trì thói quen sống xanh, bảo vệ môi trường suốt cả mùa hè sắp tới.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Bài 21 & Cuối Chủ đề 9).', 'Vật liệu tái chế sạch làm mẫu (hộp giấy, giấy màu).', 'Phiếu tự đánh giá chủ đề.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1, giấy màu/hồ dán hoặc khăn lau bàn cá nhân.'],
    shlTitle: 'Sơ kết tuần 33 – Cam kết thói quen sống xanh',
    shlTopicActivity: 'HS chia sẻ một việc làm bảo vệ môi trường mà mình tự tin thực hiện tốt nhất trong Chủ đề 9.',
    shlChot: 'Môi trường xanh – sạch – đẹp luôn cần bàn tay nhỏ bé nhưng chăm chỉ của các con!',
  },
  {
    week: 34,
    themeNumber: 9,
    themeTitle: 'Chủ đề 9: Em bảo vệ môi trường',
    lessonTitle: 'Ôn tập, tổng kết các chủ đề Hoạt động trải nghiệm lớp 1',
    yccd: [
      'Nhớ lại và chia sẻ được những điều bổ ích đã học qua 9 chủ đề Hoạt động trải nghiệm lớp 1.',
      'Nhận ra sự tiến bộ, trưởng thành của bản thân sau một năm học lớp 1.',
    ],
    shdcTitle: 'Tự hào chặng đường lớp 1 của em',
    shdcActivity3Lines: [
      '– Tổng phụ trách Đội hoặc GV phụ trách: Nhìn lại hành trình một năm học của toàn trường và khích lệ các em học sinh lớp 1 đã trưởng thành, tự tin hơn rất nhiều.',
      '– GV hỏi giao lưu: "So với ngày đầu tiên bước vào lớp 1, bây giờ các con đã tự làm được thêm những việc gì?"',
      '+ HS: "Con biết đọc, viết, tự xếp cặp, tự giữ vệ sinh cá nhân, kết bạn và giúp bố mẹ việc nhà ạ!"',
      '– Toàn trường cùng hát vang bài "Em yêu trường em".',
      '– GV chốt: Chúc mừng các con đã cố gắng rèn luyện suốt năm học vừa qua!',
    ],
    shdcChot: 'Tự hào về những tiến bộ của bản thân sau một năm học lớp 1 chăm ngoan.',
    hdgdtcdTitle: 'Ôn tập các chủ đề trải nghiệm và chia sẻ sự trưởng thành của em',
    hdgdtcdWarmup: 'Trò chơi "Ô cửa bí mật 9 chủ đề" (nhắc nhanh tên các bài học thú vị trong năm).',
    hdgdtcdExplore: 'Xem lại tranh ảnh tiêu biểu của 9 chủ đề lớp 1: bạn mới, yêu thương, thầy cô, an toàn, vệ sinh, mùa xuân, cộng đồng, quê hương, môi trường.',
    hdgdtcdPractice: 'Hoạt động "Điều em nhớ nhất ở lớp 1": HS chia sẻ trong nhóm và trước lớp về 1 kĩ năng mình học được và tiến bộ nhất trong năm học.',
    hdgdtcdApply: 'Viết hoặc vẽ 1 lời cảm ơn gửi tới bố mẹ, thầy cô và bạn bè đã đồng hành cùng mình suốt lớp 1.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Phần Tổng kết cuối năm).', 'Bảng tên 9 chủ đề lớp 1.'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Sơ kết tuần 34 – Bình chọn Cháu ngoan Bác Hồ',
    shlTopicActivity: 'GV tổ chức cho HS tự nhận xét sự tiến bộ của bản thân và các bạn theo 5 điều Bác Hồ dạy một cách thân thiện, khích lệ (không tự bịa tên HS hay số liệu thi đua).',
    shlChot: 'Mỗi bạn trong lớp mình đều có những cố gắng rất đáng khen trong năm học lớp 1!',
  },
  {
    week: 35,
    themeNumber: 9,
    themeTitle: 'Chủ đề 9: Em bảo vệ môi trường',
    lessonTitle: 'Tổng kết năm học lớp 1 và định hướng sinh hoạt hè',
    yccd: [
      'Tham gia trang nghiêm Lễ tổng kết năm học.',
      'Nắm được các quy tắc an toàn, bổ ích khi nghỉ hè để chuẩn bị sẵn sàng lên lớp 2.',
    ],
    shdcTitle: 'Lễ Tổng kết năm học',
    shdcActivity3Lines: [
      '– Người dẫn chương trình và Ban giám hiệu: Thực hiện chương trình Lễ Tổng kết năm học (báo cáo tổng kết năm học, khen thưởng theo quyết định của nhà trường).',
      '+ HS: Lắng nghe nghiêm túc và vỗ tay chúc mừng.',
      '– Đại diện học sinh bày tỏ lòng biết ơn thầy cô giáo và cha mẹ; lắng nghe dặn dò sinh hoạt hè an toàn.',
      '– GV chốt: Chúc các con có một kì nghỉ hè thật vui tươi, an toàn và bổ ích để sẵn sàng bước vào lớp 2.',
    ],
    shdcChot: 'Khép lại năm học lớp 1 rực rỡ và chuẩn bị đón kì nghỉ hè an toàn, bổ ích.',
    hdgdtcdTitle: 'Đánh giá kết quả rèn luyện cuối năm và chuẩn bị lên lớp 2',
    hdgdtcdWarmup: 'Hát tập thể bài "Mùa hè đến" hoặc "Tạm biệt búp bê".',
    hdgdtcdExplore: 'Trao đổi về những điều cần lưu ý trong kì nghỉ hè: phòng tránh đuối nước, an toàn giao thông, phụ giúp bố mẹ việc nhà, ôn tập nhẹ nhàng.',
    hdgdtcdPractice: 'HS chia sẻ dự định việc làm bổ ích trong mùa hè và thực hành nhắc lại quy tắc an toàn khi vui chơi ngày hè.',
    hdgdtcdApply: 'Giữ gìn sách vở, tham gia sinh hoạt hè ở địa phương an toàn và chuẩn bị tâm thế vui tươi lên lớp 2.',
    hdgdtcdEquipmentTeacher: ['SGK, SGV Hoạt động trải nghiệm 1 (Tuần 35).', 'Phiếu liên lạc/dặn dò hè (nếu có).'],
    hdgdtcdEquipmentStudent: ['SGK Hoạt động trải nghiệm 1.'],
    shlTitle: 'Tổng kết năm học lớp 1 và dặn dò sinh hoạt hè',
    shlTopicActivity: 'GV chủ nhiệm tổng kết nhẹ nhàng chặng đường lớp 1, gửi lời chúc mùa hè an toàn tới HS và hẹn gặp lại các con ở năm học lớp 2.',
    shlChot: 'Chúc tất cả các con có một mùa hè thật vui khỏe, an toàn và chăm ngoan!',
  },
];

export const HDTN_GRADE1_SGV_SYSTEM_PROMPT = `
=== CÂU LỆNH BẮT BUỘC SOẠN KẾ HOẠCH BÀI DẠY MÔN HOẠT ĐỘNG TRẢI NGHIỆM LỚP 1 ===
(BÁM SÁT SÁCH GIÁO VIÊN HOẠT ĐỘNG TRẢI NGHIỆM 1 – BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
- Tổng Chủ biên: Bùi Sỹ Tụng | Chủ biên: Nguyễn Thanh Bình | NXB Giáo dục Việt Nam.
- Nguồn chuẩn: SGK Hoạt động trải nghiệm 1 (Mã ${HDTN_GRADE1_SGK_ID}) & SGV Hoạt động trải nghiệm 1 (Mã ${HDTN_GRADE1_SGV_ID}).
- Cấu trúc chương trình: 9 Chủ đề, 21 Bài học trong 35 tuần (105 tiết = 3 tiết/tuần):
  + Tiết 1: Sinh hoạt dưới cờ (SHDC – 35 phút, tổ chức tại sân trường).
  + Tiết 2: Hoạt động giáo dục theo chủ đề (HĐGDTCĐ – 35 phút, tổ chức tại lớp học).
  + Tiết 3: Sinh hoạt lớp (SHL – 35 phút, tổ chức cuối tuần tại lớp học).

--------------------------------------------------------------------------------
QUY TẮC TỐI THƯỢNG VỀ NỘI DUNG SÁCH GIÁO VIÊN (TUYỆT ĐỐI KHÔNG VI PHẠM):
--------------------------------------------------------------------------------
1. ĐÚNG CHỦ ĐỀ – ĐÚNG BÀI – ĐÚNG TUẦN THEO SGV HOẠT ĐỘNG TRẢI NGHIỆM 1 (KNTT):
   - Chủ đề 1 (T1–4): Chào năm học mới (Bài 1: Làm quen với bạn mới; Bài 2: Những việc nên làm trong giờ học, giờ chơi).
   - Chủ đề 2 (T5–8): Em biết yêu thương (Bài 3: Cảm xúc của em; Bài 4: Yêu thương con người).
   - Chủ đề 3 (T9–12): Truyền thống trường em (Bài 5: Thân thiện với bạn bè; Bài 6: Thực hiện Năm điều Bác Hồ dạy; Bài 7: Kính yêu thầy cô).
   - Chủ đề 4 (T13–16): An toàn cho em (Bài 8: An toàn khi vui chơi; Bài 9: Phòng tránh bị bắt nạt; Bài 10: Sử dụng an toàn đồ dùng trong gia đình).
   - Chủ đề 5 (T17–20): Em quý trọng bản thân (Bài 11: Chân dung của em; Bài 12: Giữ vệ sinh cá nhân; Bài 13: Ăn uống hợp lí; Bài 14: Sử dụng trang phục hằng ngày).
   - Chủ đề 6 (T21–23): Vui đón mùa xuân (Bài 15: Sắp xếp nhà cửa gọn gàng để đón Tết; Bài 16: Ứng xử khi được nhận quà ngày Tết; Ôn tập Chủ đề 6).
   - Chủ đề 7 (T24–26): Tham gia hoạt động cộng đồng (Bài 17: Hàng xóm nhà em; Bài 18: Em tham gia các hoạt động xã hội).
   - Chủ đề 8 (T27–30): Quê hương tươi đẹp (Bài 19: Thiên nhiên tươi đẹp quê em; Bài 20: Em bảo vệ cảnh quan thiên nhiên).
   - Chủ đề 9 (T31–35): Em bảo vệ môi trường (Bài 21: Giữ gìn môi trường sạch, đẹp; Ôn tập cuối năm; Tổng kết năm học).
   - NGHIÊM CẤM trộn tên chủ đề/bài của bộ sách khác (không dùng "Em và các bạn", "Lời chào ngày mới", "An toàn trường học"... khi không có trong bộ KNTT).
   - NGHIÊM CẤM đưa bài tập giải toán, đọc âm/vần hoặc cụm từ "làm bài tập trong SGK" của Toán/Tiếng Việt vào Hoạt động trải nghiệm lớp 1!

2. QUY TRÌNH RIÊNG CHO TỪNG LOẠI HÌNH TIẾT HỌC THEO SGV HOẠT ĐỘNG TRẢI NGHIỆM 1:

   [LOẠI A] TIẾT 1 – SINH HOẠT DƯỚI CỜ (SHDC – 35 phút):
   - KHÔNG ép theo chu trình 4 bước dạy học kiến thức mới trên lớp của Công văn 2345.
   - Tuần 1 (Lễ Khai giảng): Đúng 4 hoạt động:
     1. Hoạt động 1: Lễ đón học sinh lớp 1 (7 phút)
     2. Hoạt động 2: Phần lễ (15 phút)
     3. Hoạt động 3: Phần hội (10 phút)
     4. Hoạt động 4: Bế mạc lễ khai giảng (3 phút)
   - Từ Tuần 2 trở đi: Đúng 4 hoạt động:
     1. Hoạt động 1: Nghi lễ chào cờ (5 phút)
     2. Hoạt động 2: Nhận xét tuần qua và triển khai nhiệm vụ tuần mới (10 phút) — TUYỆT ĐỐI không tự bịa tên lớp tuyên dương, số liệu thi đua.
     3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút) — PHẢI viết kịch bản chi tiết, lời dẫn, câu hỏi giao lưu, câu trả lời dự kiến (+ HS:), trò chơi/tiểu phẩm/hát múa bám sát đúng Chủ đề SGV tuần đó và kết thúc bằng "– GV chốt: ...". TUYỆT ĐỐI KHÔNG để nguyên câu chỉ dẫn meta kiểu "Căn cứ chủ đề SGK, SGV để tổ chức linh hoạt...".
     4. Hoạt động 4: Tổng kết và tiếp nối (3 phút).

   [LOẠI B] TIẾT 2 – HOẠT ĐỘNG GIÁO DỤC THEO CHỦ ĐỀ (HĐGDTCĐ – 35 phút):
   - Dạy trong lớp học, bám sát tiến trình trải nghiệm của SGV Hoạt động trải nghiệm 1 (KNTT) ánh xạ chuẩn 4 hoạt động CV 2345 (tổng đúng 35 phút):
     1. Hoạt động Mở đầu (Khoảng 4–5 phút): Khởi động bằng bài hát, trò chơi vận động hoặc trò chơi tương tác phù hợp lứa tuổi lớp 1 gắn trực tiếp với chủ đề bài học; dẫn dắt tự nhiên vào bài.
     2. Hoạt động Hình thành kiến thức mới (Khoảng 10–12 phút): Khám phá qua quan sát tranh minh họa SGK / câu chuyện / tình huống gần gũi; HS làm việc cá nhân – cặp đôi để nhận biết hành vi nên làm/không nên làm, quy trình các bước hoặc biểu hiện thái độ đúng; có lời thoại "- GV hỏi: ..." và "+ HS: ..." rõ ràng; kết thúc bằng "- GV chốt: ..." ngắn gọn, dễ hiểu với trẻ 6 tuổi.
     3. Hoạt động Luyện tập, thực hành (Khoảng 12–13 phút): Tổ chức HS thực hành kĩ năng trực tiếp qua sắm vai xử lí tình huống SGK/SGV, trò chơi gắn thẻ/đèn xanh – đèn đỏ, thao tác thực hành cụ thể (khoanh tay chào, bắt tay làm quen, gấp áo, phân loại rác, 6 bước rửa tay, vẽ chân dung...); kết thúc bằng "- GV chốt: ...".
     4. Hoạt động Vận dụng, trải nghiệm (Khoảng 5 phút): Liên hệ thực tế nhẹ nhàng, ấm áp; HS chia sẻ việc làm cụ thể sẽ thực hiện ở trường và ở nhà cùng gia đình; GV nhận xét, động viên theo Thông tư 27 và kết thúc bằng "- GV chốt: ...".

   [LOẠI C] TIẾT 3 – SINH HOẠT LỚP (SHL – 35 phút):
   - Tổ chức cuối tuần tại lớp học, đúng 4 hoạt động của SGV Hoạt động trải nghiệm 1 (tổng đúng 35 phút):
     1. Hoạt động Mở đầu (Khoảng 3–4 phút): Ổn định lớp, hát hoặc chơi trò chơi ngắn tạo tâm thế vui tươi, thân thiện.
     2. Hoạt động Sơ kết hoạt động tuần và thảo luận kế hoạch tuần mới (Khoảng 10–12 phút): Tổ chức cho HS tự nhận xét nhẹ nhàng theo tổ/bàn về nề nếp, học tập, vệ sinh; GV chủ nhiệm nhận xét động viên theo Thông tư 27 (TUYỆT ĐỐI KHÔNG tự bịa tên học sinh hay số liệu thi đua giả định), biểu dương tinh thần cố gắng và phổ biến nhiệm vụ tuần mới.
     3. Hoạt động Sinh hoạt theo chủ đề tuần / Sinh hoạt Sao Nhi đồng (Khoảng 15–16 phút): Tổ chức hoạt động nối tiếp chủ đề của tuần trong SGV (chia sẻ việc đã làm ở nhà/lớp, thực hành kĩ năng, làm thiệp, trưng bày sản phẩm, sinh hoạt Sao Nhi đồng, trò chơi hoặc văn nghệ theo chủ đề); kết thúc bằng "- GV chốt: ...".
     4. Hoạt động Tổng kết và tiếp nối (Khoảng 4 phút): Nhận xét chung buổi sinh hoạt lớp, dặn dò việc làm cuối tuần cùng gia đình và chuẩn bị cho tuần học mới.

   [LOẠI D] KHI CHỌN "CẢ 3 LOẠI HÌNH (3 TIẾT)":
   - BẮT BUỘC trả về đúng 3 phần tử trong mảng "periods" (mỗi tiết đúng 35 phút, đánh số hoạt động lại từ 1):
     + periods[0] (periodIndex: 1): Tiết 1 – Sinh hoạt dưới cờ (SHDC) đúng mẫu Loại A.
     + periods[1] (periodIndex: 2): Tiết 2 – Hoạt động giáo dục theo chủ đề (HĐGDTCĐ) đúng mẫu Loại B.
     + periods[2] (periodIndex: 3): Tiết 3 – Sinh hoạt lớp (SHL) đúng mẫu Loại C.

3. CHUẨN TRÌNH BÀY & NGÔN NGỮ LỚP 1:
   - MỖI GẠCH ĐẦU DÒNG (- GV:, - GV hỏi:, + HS:, - GV chốt:, – Người phụ trách:...) PHẢI XUỐNG DÒNG RIÊNG BIỆT (ký tự "\\n").
   - TUYỆT ĐỐI KHÔNG dùng bảng 2 cột; KHÔNG dùng mục "- Dự kiến sản phẩm:"; KHÔNG viết "HS dự kiến:"; KHÔNG dùng "Nhóm A/B/C", "HS yếu/kém"; KHÔNG dùng emoji; KHÔNG tự ý chèn nội dung Học sinh khuyết tật (HSKT) hay Năng lực số (NLS) khi giáo viên chưa yêu cầu.
   - Ngôn ngữ gần gũi, ấm áp, hồn nhiên, ngắn gọn, phù hợp tâm lý học sinh Lớp 1 (6–7 tuổi).
`;

export function isGrade1HdtnContext(grade?: number | string, subject?: string): boolean {
  const g = Number(grade) || 0;
  const s = String(subject || '').toLowerCase();
  return g === 1 && (s.includes('hoạt động trải nghiệm') || s.includes('hđtn'));
}

export function normalizeHdtnSelectedType(rawType?: string, topic?: string, message?: string): HdtnSelectedKind {
  const t = String(rawType || '').trim().toLowerCase();
  if (t === 'all' || t === '3' || t === 'cả 3 loại hình') return 'all';
  if (t === 'shdc' || t === '1') return 'shdc';
  if (t === 'hdgdtcd' || t === 'hđgdtcđ' || t === '2') return 'hdgdtcd';
  if (t === 'shl') return 'shl';

  const combined = `${topic || ''} ${message || ''}`.toLowerCase();
  if (/cả\s*3\s*loại|3\s*tiết|trọn\s*tuần/i.test(combined)) return 'all';
  if (/sinh\s*hoạt\s*dưới\s*cờ|\bshdc\b|chào\s*cờ|khai\s*giảng/i.test(combined)) return 'shdc';
  if (/sinh\s*hoạt\s*lớp|\bshl\b|sơ\s*kết\s*tuần/i.test(combined)) return 'shl';
  if (/theo\s*chủ\s*đề|\bhđgdtcđ\b/i.test(combined)) return 'hdgdtcd';
  return 'hdgdtcd';
}

export function resolveGrade1HdtnLesson(options: {
  week?: number | string;
  topic?: string;
  message?: string;
  hdtnType?: string;
}): Grade1HdtnWeekSpec {
  const explicitWeekMatch = `${options.topic || ''} ${options.message || ''}`.match(/tuần\s*(\d{1,2})/i);
  const parsedWeek = explicitWeekMatch ? Number(explicitWeekMatch[1]) : Number(options.week) || 1;
  const clampedWeek = Math.min(35, Math.max(1, parsedWeek || 1));

  const queryText = `${options.topic || ''} ${options.message || ''}`
    .toLowerCase()
    .replace(/sinh\s*hoạt\s*dưới\s*cờ|sinh\s*hoạt\s*lớp|hđgd\s*theo\s*chủ\s*đề|hoạt\s*động\s*trải\s*nghiệm|lớp\s*1|tuần\s*\d+/gi, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (queryText.length >= 4) {
    const tokens = queryText.split(' ').filter((w) => w.length >= 2);
    let bestSpec: Grade1HdtnWeekSpec | null = null;
    let bestScore = 0;

    for (const spec of HDTN_GRADE1_KNTT_WEEKS) {
      const hay = `${spec.lessonTitle} ${spec.themeTitle} ${spec.shdcTitle} ${spec.hdgdtcdTitle} ${spec.shlTitle}`.toLowerCase();
      let score = 0;
      if (spec.lessonNumber && new RegExp(`bài\\s*${spec.lessonNumber}\\b`, 'i').test(queryText)) {
        score += 12;
      }
      if (hay.includes(queryText)) {
        score += 10;
      }
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 1;
      }
      if (spec.week === clampedWeek) {
        score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestSpec = spec;
      }
    }

    if (bestSpec && bestScore >= 4) {
      return bestSpec;
    }
  }

  return HDTN_GRADE1_KNTT_WEEKS.find((w) => w.week === clampedWeek) || HDTN_GRADE1_KNTT_WEEKS[0];
}

export function buildGrade1HdtnSgvContextBlock(options: {
  week?: number | string;
  topic?: string;
  message?: string;
  hdtnType?: string;
  periodIndex?: number;
  totalPeriods?: number;
}): string {
  const kind = normalizeHdtnSelectedType(options.hdtnType, options.topic, options.message);
  const spec = resolveGrade1HdtnLesson(options);

  const typeLabel =
    kind === 'all'
      ? 'CẢ 3 LOẠI HÌNH (3 TIẾT: TIẾT 1 SHDC + TIẾT 2 HĐGDTCĐ + TIẾT 3 SHL)'
      : kind === 'shdc'
      ? 'TIẾT 1 – SINH HOẠT DƯỚI CỜ (SHDC)'
      : kind === 'shl'
      ? 'TIẾT 3 – SINH HOẠT LỚP (SHL)'
      : 'TIẾT 2 – HOẠT ĐỘNG GIÁO DỤC THEO CHỦ ĐỀ (HĐGDTCĐ)';

  return `
[DỮ LIỆU ĐỐI CHIẾU CHÍNH XÁC TỪ SÁCH GIÁO VIÊN HOẠT ĐỘNG TRẢI NGHIỆM 1 – KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (MÃ SGV ${HDTN_GRADE1_SGV_ID})]:
- Nguồn SGK chính thức: ${HDTN_GRADE1_SGK_URL} (Mã ${HDTN_GRADE1_SGK_ID})
- Nguồn SGV chính thức: ${HDTN_GRADE1_SGV_URL} (Mã ${HDTN_GRADE1_SGV_ID})
- Tuần ${spec.week} | ${spec.themeTitle} | ${spec.lessonTitle}
- Loại hình tiết đang soạn: ${typeLabel}
- Yêu cầu cần đạt cốt lõi (SGV 1):
${spec.yccd.map((y) => `  + ${y}`).join('\n')}
- Nội dung 3 tiết chuẩn SGV 1 cho Tuần ${spec.week}:
  * TIẾT 1 (SHDC): ${spec.shdcTitle}
    - Thông điệp chốt: ${spec.shdcChot}
  * TIẾT 2 (HĐGDTCĐ): ${spec.hdgdtcdTitle}
    - Hoạt động 1 (Mở đầu): ${spec.hdgdtcdWarmup}
    - Hoạt động 2 (Hình thành kiến thức mới – Khám phá SGK/SGV): ${spec.hdgdtcdExplore}
    - Hoạt động 3 (Luyện tập, thực hành – Kĩ năng/Sắm vai SGV): ${spec.hdgdtcdPractice}
    - Hoạt động 4 (Vận dụng, trải nghiệm): ${spec.hdgdtcdApply}
    - Đồ dùng GV (SGV): ${spec.hdgdtcdEquipmentTeacher.join(' ')}
    - Đồ dùng HS (SGK): ${spec.hdgdtcdEquipmentStudent.join(' ')}
  * TIẾT 3 (SHL): ${spec.shlTitle}
    - Sinh hoạt theo chủ đề tuần: ${spec.shlTopicActivity}
    - GV chốt cuối tiết: ${spec.shlChot}
`;
}

export function buildGrade1HdtnFallbackPlan(options: {
  week?: number | string;
  topic?: string;
  message?: string;
  hdtnType?: string;
  totalPeriods?: number;
  includeHskt?: boolean;
}): {
  reply: string;
  actionMode: 'create_full_plan';
  summaryLabel: string;
  integrationSummaryTag: string | null;
  fullPlan: any;
} {
  const kind = normalizeHdtnSelectedType(options.hdtnType, options.topic, options.message);
  const spec = resolveGrade1HdtnLesson(options);
  const includeHskt = Boolean(options.includeHskt);

  const makeShdcPeriod = (pIdx: number) => {
    if (spec.week === 1) {
      const a1 = {
        name: '1. Hoạt động 1: Lễ đón học sinh lớp 1 (7 phút)',
        time: '7 phút',
        goal: 'HS cảm nhận được sự quan tâm, yêu thương của thầy cô và các anh chị; mạnh dạn, tự tin khi tham gia hoạt động tập thể.',
        procedure:
          '– GV: Hướng dẫn HS tập trung tại vị trí quy định, kiểm tra trang phục, sắp xếp đội hình và nhắc nhở HS giữ trật tự.\n' +
          '+ HS: Tập trung, xếp hàng ngay ngắn theo hướng dẫn của GV.\n' +
          '– GV: Phối hợp với người dẫn chương trình và các anh chị lớp trên hướng dẫn HS di chuyển vào sân trường trong tiếng nhạc chào mừng.\n' +
          '+ HS: Cầm cờ, hoa, di chuyển theo hàng, vẫy tay chào thầy cô và các anh chị.\n' +
          '– GV hỏi: Các con cảm thấy thế nào khi được thầy cô và các anh chị chào đón?\n' +
          '+ HS: Con cảm thấy rất vui; con thích đến trường; con rất háo hức khi vào lớp 1.\n' +
          '– GV chốt: Hôm nay, các con được chào đón trở thành học sinh lớp 1 trong tình yêu thương của thầy cô và các anh chị.',
      };
      const a2 = {
        name: '2. Hoạt động 2: Phần lễ (15 phút)',
        time: '15 phút',
        goal: 'HS nhận biết được ý nghĩa của lễ khai giảng; tham gia nghi lễ chào cờ nghiêm túc, có ý thức giữ gìn trật tự và lắng nghe.',
        procedure:
          '– Tổng phụ trách Đội: Điều hành nghi lễ chào cờ theo chương trình của nhà trường.\n' +
          '– GV: Hướng dẫn HS đứng nghiêm, hướng về Quốc kì, giữ trật tự trong khi thực hiện nghi lễ.\n' +
          '+ HS: Đứng nghiêm, hướng về Quốc kì, hát Quốc ca và tham gia nghi thức phù hợp.\n' +
          '– Hiệu trưởng: Phát biểu khai giảng và đánh trống khai trường.\n' +
          '+ HS: Lắng nghe, vỗ tay hưởng ứng khi tiếng trống khai trường vang lên.\n' +
          '– GV chốt: Lễ khai giảng đánh dấu sự bắt đầu của năm học mới, các con hãy chăm ngoan, chăm chỉ học tập và yêu thương bạn bè.',
      };
      const a3 = {
        name: '3. Hoạt động 3: Phần hội (10 phút)',
        time: '10 phút',
        goal: 'Tạo không khí vui tươi trong ngày đầu năm học; HS mạnh dạn tham gia văn nghệ, trò chơi tập thể.',
        procedure: spec.shdcActivity3Lines.join('\n'),
      };
      const a4 = {
        name: '4. Hoạt động 4: Bế mạc lễ khai giảng (3 phút)',
        time: '3 phút',
        goal: 'HS biết giữ gìn vệ sinh, trật tự và an toàn khi di chuyển về lớp.',
        procedure:
          '– Đại diện Ban giám hiệu: Phát biểu cảm ơn và tuyên bố bế mạc lễ khai giảng.\n' +
          '+ HS: Lắng nghe, vỗ tay.\n' +
          '– GV: Nhắc nhở HS thu dọn đồ dùng, giữ vệ sinh khu vực ngồi và xếp hàng di chuyển về lớp an toàn.\n' +
          '+ HS: Xếp hàng ngay ngắn, di chuyển trật tự, an toàn.\n' +
          '– GV chốt: Các con hãy giữ niềm vui ngày khai giảng và cố gắng thực hiện thật tốt nhiệm vụ học tập trong năm học mới.',
      };
      return {
        periodIndex: pIdx,
        periodTitle: `Tiết ${pIdx} – Sinh hoạt dưới cờ: ${spec.shdcTitle}`,
        duration: '35 phút',
        orderedActivities: [a1, a2, a3, a4],
        activities: { warmup: a1, exploration: a2, practice: a3, application: a4 },
      };
    }

    const a1 = {
      name: '1. Hoạt động 1: Nghi lễ chào cờ (5 phút)',
      time: '5 phút',
      goal: 'Thực hiện trang nghiêm nghi lễ chào cờ đầu tuần và ổn định nề nếp tập trung toàn trường.',
      procedure:
        '– GV: Hướng dẫn HS tập trung, ổn định đội hình, giữ trật tự.\n' +
        '+ HS: Xếp hàng ngay ngắn theo vị trí lớp.\n' +
        '– Người phụ trách: Điều hành nghi lễ chào cờ theo quy định của nhà trường.\n' +
        '+ HS: Thực hiện nghiêm túc nghi lễ chào cờ, hát Quốc ca và các nội dung phù hợp.',
    };
    const a2 = {
      name: '2. Hoạt động 2: Nhận xét tuần qua và triển khai nhiệm vụ tuần mới (10 phút)',
      time: '10 phút',
      goal: 'HS nắm bắt nhận xét chung tuần qua và tiếp nhận nhiệm vụ trọng tâm trong tuần mới.',
      procedure:
        '– Tổng phụ trách Đội hoặc Ban giám hiệu: Nhận xét nề nếp, học tập, vệ sinh, phong trào; tuyên dương và triển khai nhiệm vụ tuần mới.\n' +
        '– GV: Nhắc nhở HS lắng nghe, thực hiện.\n' +
        '+ HS: Lắng nghe, tiếp nhận nhiệm vụ.',
    };
    const a3 = {
      name: '3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút)',
      time: '17 phút',
      goal: `Tham gia trải nghiệm chủ đề "${spec.shdcTitle}" phù hợp học sinh lớp 1.`,
      procedure: spec.shdcActivity3Lines.join('\n'),
    };
    const a4 = {
      name: '4. Hoạt động 4: Tổng kết và tiếp nối (3 phút)',
      time: '3 phút',
      goal: 'Đánh giá thái độ tham gia buổi sinh hoạt và hướng dẫn HS di chuyển về lớp an toàn.',
      procedure:
        '– GV: Nhận xét tinh thần, thái độ tham gia của HS lớp mình; khen ngợi các em có ý thức tốt.\n' +
        '– GV: Nhắc nhở HS thu dọn ghế, giữ vệ sinh khu vực ngồi và xếp hàng về lớp an toàn.\n' +
        '+ HS: Thu dọn đồ dùng, xếp hàng ngay ngắn, di chuyển trật tự về lớp.\n' +
        `– GV chốt: ${spec.shdcChot}`,
    };
    return {
      periodIndex: pIdx,
      periodTitle: `Tiết ${pIdx} – Sinh hoạt dưới cờ: ${spec.shdcTitle}`,
      duration: '35 phút',
      orderedActivities: [a1, a2, a3, a4],
      activities: { warmup: a1, exploration: a2, practice: a3, application: a4 },
    };
  };

  const makeHdgdtcdPeriod = (pIdx: number) => {
    const a1 = {
      name: '1. Hoạt động Mở đầu',
      time: '5 phút',
      goal: `Tạo không khí vui tươi, kết nối trải nghiệm ban đầu của HS vào bài "${spec.hdgdtcdTitle}".`,
      procedure:
        `- GV: ${spec.hdgdtcdWarmup}\n` +
        '+ HS: Hào hứng tham gia hoạt động cùng thầy cô và các bạn.\n' +
        `- GV hỏi: "Qua hoạt động vừa rồi, các con nhận ra điều gì thú vị liên quan đến bài '${spec.hdgdtcdTitle}'?"\n` +
        '+ HS: Mạnh dạn giơ tay chia sẻ cảm nhận ban đầu bằng lời nói tự nhiên của mình.\n' +
        `- GV chốt: Các con đã khởi động rất sôi nổi; bây giờ chúng mình cùng bước vào khám phá bài "${spec.hdgdtcdTitle}" nhé!`,
    };
    const a2 = {
      name: '2. Hoạt động Hình thành kiến thức mới',
      time: '12 phút',
      goal: `Giúp HS nhận biết và hiểu được nội dung cốt lõi của bài "${spec.hdgdtcdTitle}" theo SGK và SGV Hoạt động trải nghiệm 1.`,
      procedure:
        `- GV: ${spec.hdgdtcdExplore}\n` +
        '+ HS: Quan sát kĩ tranh minh họa trong SGK, suy nghĩ cá nhân và trao đổi theo cặp đôi.\n' +
        `- GV hỏi: "Quan sát tranh và tình huống vừa nêu, con thấy việc nào nên làm và việc nào chưa nên làm?"\n` +
        '+ HS: Chỉ tranh, trả lời to, rõ ý trước lớp; các bạn khác lắng nghe, nhận xét.\n' +
        '- GV: Nhận xét, khen ngợi các câu trả lời đúng và bổ sung, uốn nắn nhẹ nhàng.\n' +
        `- GV chốt: ${spec.yccd[0] || `Các con đã nắm được những việc nên làm trong bài "${spec.hdgdtcdTitle}".`}`,
    };
    const a3 = {
      name: '3. Hoạt động Luyện tập, thực hành',
      time: '13 phút',
      goal: `Rèn kĩ năng thực hành, xử lí tình huống gần gũi cho HS theo hướng dẫn SGV bài "${spec.hdgdtcdTitle}".`,
      procedure:
        `- GV: ${spec.hdgdtcdPractice}\n` +
        '+ HS: Tích cực thực hành theo cặp/nhóm nhỏ và xung phong thể hiện trước lớp.\n' +
        '- GV: Quan sát từng nhóm, hướng dẫn cách nói lời lịch sự, cử chỉ thân thiện và hỗ trợ những em còn rụt rè.\n' +
        '- GV tổ chức cả lớp nhận xét nhẹ nhàng theo Thông tư 27: bạn thể hiện rõ ràng, tự tin, phù hợp tình huống.\n' +
        `- GV chốt: ${spec.yccd[1] || 'Thực hành đều đặn giúp các con hình thành thói quen tốt mỗi ngày.'}`,
    };
    const a4 = {
      name: '4. Hoạt động Vận dụng, trải nghiệm',
      time: '5 phút',
      goal: 'Giúp HS liên hệ thực tế và cam kết thực hiện việc làm cụ thể tại lớp, ở nhà.',
      procedure:
        `- GV: ${spec.hdgdtcdApply}\n` +
        '- GV hỏi: "Sau tiết học hôm nay, về nhà con sẽ thực hiện việc làm cụ thể nào cùng bố mẹ và người thân?"\n' +
        '+ HS: Nêu một việc làm nhỏ, cụ thể phù hợp khả năng của bản thân.\n' +
        '- GV: Nhận xét chung tinh thần học tập của cả lớp, khen ngợi sự cố gắng của từng tổ.\n' +
        `- GV chốt: Các con hãy biến bài học "${spec.hdgdtcdTitle}" thành việc làm tốt hằng ngày nhé!`,
    };
    return {
      periodIndex: pIdx,
      periodTitle: `Tiết ${pIdx} – HĐGD theo chủ đề: ${spec.hdgdtcdTitle}`,
      duration: '35 phút',
      orderedActivities: [a1, a2, a3, a4],
      activities: { warmup: a1, exploration: a2, practice: a3, application: a4 },
    };
  };

  const makeShlPeriod = (pIdx: number) => {
    const a1 = {
      name: '1. Hoạt động Mở đầu',
      time: '4 phút',
      goal: 'Tạo không khí vui tươi, thân thiện trước giờ sinh hoạt cuối tuần.',
      procedure:
        '- GV: Bắt nhịp cho cả lớp hát một bài hát tập thể hoặc chơi trò chơi vỗ tay theo nhịp.\n' +
        '+ HS: Hát vui vẻ, vỗ tay đều nhịp và ổn định chỗ ngồi.\n' +
        '- GV chốt: Cả lớp mình đã sẵn sàng bước vào giờ Sinh hoạt lớp tuần này!',
    };
    const a2 = {
      name: '2. Hoạt động Sơ kết hoạt động tuần và thảo luận kế hoạch tuần mới',
      time: '11 phút',
      goal: 'HS biết tự nhìn lại nề nếp, việc học tập trong tuần và nắm được nhiệm vụ tuần mới.',
      procedure:
        '- GV: Tổ chức cho các tổ nhẹ nhàng trao đổi, tự nhận xét những điểm tiến bộ trong tuần qua (đi học đúng giờ, giữ gìn sách vở, xếp hàng ngay ngắn, thân thiện với bạn).\n' +
        '+ HS: Tự nhận xét việc làm tốt của mình và khen bạn cùng tổ.\n' +
        '- GV: Nhận xét chung, động viên và khích lệ tất cả HS theo Thông tư 27; nêu phương hướng thi đua cho tuần học mới.\n' +
        '+ HS: Lắng nghe và ghi nhớ nhiệm vụ tuần tới.\n' +
        '- GV chốt: Tuần vừa qua lớp mình đã có nhiều cố gắng; tuần mới các con tiếp tục giữ nề nếp thật tốt nhé!',
    };
    const a3 = {
      name: '3. Hoạt động Sinh hoạt theo chủ đề tuần',
      time: '16 phút',
      goal: `Củng cố nội dung ${spec.themeTitle} thông qua chia sẻ và hoạt động tập thể trong lớp.`,
      procedure:
        `- GV: Tổ chức nội dung sinh hoạt chủ đề "${spec.shlTitle}": ${spec.shlTopicActivity}\n` +
        '+ HS: Hào hứng chia sẻ trải nghiệm, thực hành cùng bạn và tham gia hoạt động tập thể.\n' +
        '- GV hỏi: "Qua phần chia sẻ hôm nay, con học được thêm điều gì từ các bạn trong lớp?"\n' +
        '+ HS: Nêu điều tích cực học hỏi được từ bạn bè.\n' +
        `- GV chốt: ${spec.shlChot}`,
    };
    const a4 = {
      name: '4. Hoạt động Tổng kết và tiếp nối',
      time: '4 phút',
      goal: 'Nhắc nhở HS thực hành việc tốt dịp cuối tuần cùng gia đình và chuẩn bị cho tuần sau.',
      procedure:
        '- GV: Nhận xét tinh thần tham gia giờ sinh hoạt lớp; dặn dò HS giữ gìn vệ sinh, an toàn khi nghỉ cuối tuần và chuẩn bị đồ dùng học tập cho tuần mới.\n' +
        '+ HS: Thu dọn đồ dùng ngăn nắp, lắng nghe lời dặn và chào cô giáo ra về.\n' +
        '- GV chốt: Chúc các con có những ngày cuối tuần thật vui, an toàn bên gia đình!',
    };
    return {
      periodIndex: pIdx,
      periodTitle: `Tiết ${pIdx} – Sinh hoạt lớp: ${spec.shlTitle}`,
      duration: '35 phút',
      orderedActivities: [a1, a2, a3, a4],
      activities: { warmup: a1, exploration: a2, practice: a3, application: a4 },
    };
  };

  let periods: any[];
  let planTitle = '';
  let duration = '1 tiết (35 phút)';
  if (kind === 'all') {
    periods = [makeShdcPeriod(1), makeHdgdtcdPeriod(2), makeShlPeriod(3)];
    planTitle = `${spec.themeTitle} – Tuần ${spec.week}: ${spec.lessonTitle} (3 tiết)`;
    duration = '3 tiết (105 phút)';
  } else if (kind === 'shdc') {
    periods = [makeShdcPeriod(1)];
    planTitle = `Sinh hoạt dưới cờ (Tuần ${spec.week}): ${spec.shdcTitle}`;
  } else if (kind === 'shl') {
    periods = [makeShlPeriod(1)];
    planTitle = `Sinh hoạt lớp (Tuần ${spec.week}): ${spec.shlTitle}`;
  } else {
    periods = [makeHdgdtcdPeriod(1)];
    planTitle = `${spec.themeTitle} (Tuần ${spec.week}): ${spec.hdgdtcdTitle}`;
  }

  const p0 = periods[0];
  return {
    reply: `Đã soạn hoàn chỉnh Kế hoạch bài dạy Hoạt động trải nghiệm Lớp 1 (${spec.themeTitle} – Tuần ${spec.week}) bám sát Sách giáo viên Hoạt động trải nghiệm 1 (Kết nối tri thức với cuộc sống).`,
    actionMode: 'create_full_plan',
    summaryLabel: `KHBD Hoạt động trải nghiệm 1 – Tuần ${spec.week}`,
    integrationSummaryTag: null,
    fullPlan: {
      title: planTitle,
      subject: 'Hoạt động trải nghiệm',
      grade: 1,
      week: spec.week,
      duration,
      specializedCompetence: spec.yccd,
      generalCompetence: [
        'Tự chủ và tự học: Tự giác thực hiện nhiệm vụ cá nhân, rèn thói quen nề nếp lớp 1.',
        'Giao tiếp và hợp tác: Biết lắng nghe, trao đổi với bạn và lễ phép với thầy cô, người lớn.',
        'Giải quyết vấn đề và sáng tạo: Bước đầu biết xử lí các tình huống gần gũi trong học tập và sinh hoạt.',
      ],
      qualities: [
        'Nhân ái: Thân thiện, quan tâm, biết giúp đỡ bạn bè và người thân.',
        'Chăm chỉ: Tích cực tham gia các hoạt động trải nghiệm trên lớp và ở trường.',
        'Trách nhiệm: Có ý thức giữ trật tự, vệ sinh và làm tốt việc vừa sức của bản thân.',
      ],
      disabledStudents: includeHskt
        ? ['Tham gia các hoạt động tập thể cùng bạn với sự hướng dẫn, khích lệ phù hợp của GV.']
        : undefined,
      equipmentTeacher: spec.hdgdtcdEquipmentTeacher,
      equipmentStudents: spec.hdgdtcdEquipmentStudent,
      warmup: p0.activities.warmup,
      exploration: p0.activities.exploration,
      practice: p0.activities.practice,
      application: p0.activities.application,
      orderedActivities: p0.orderedActivities,
      periods,
      digitalIntegrationNotes: '',
    },
  };
}

const HDTN1_SHDC_LOCK_MANIFEST_PATH = path.join(
  process.cwd(),
  'data',
  'backups',
  'hdtn1_shdc_approved_lock_v1',
  'LOCK_MANIFEST.json'
);

export function getEdunlsHdtn1ShdcLockStatus(): {
  status: string;
  backupAvailable: boolean;
  lockedAt: string | null;
  integrityVerified: boolean;
  checkedFilesCount: number;
  mismatchedFiles: string[];
  protectedSubject: string;
} {
  const protectedSubject =
    'Hoạt động trải nghiệm lớp 1 – Sinh hoạt dưới cờ (SHDC) & 35 tuần SGV (Kết nối tri thức với cuộc sống)';
  try {
    if (!fs.existsSync(HDTN1_SHDC_LOCK_MANIFEST_PATH)) {
      return {
        status: 'CHƯA TẠO KHÓA BẢO VỆ',
        backupAvailable: false,
        lockedAt: null,
        integrityVerified: false,
        checkedFilesCount: 0,
        mismatchedFiles: ['LOCK_MANIFEST_MISSING'],
        protectedSubject,
      };
    }

    const manifest = JSON.parse(fs.readFileSync(HDTN1_SHDC_LOCK_MANIFEST_PATH, 'utf8'));
    const files: Array<{ path: string; sha256: string }> = Array.isArray(manifest.files) ? manifest.files : [];
    const mismatchedFiles: string[] = [];

    for (const f of files) {
      const abs = path.join(process.cwd(), f.path);
      if (!fs.existsSync(abs)) {
        mismatchedFiles.push(`${f.path} (MISSING)`);
        continue;
      }
      const currentHash = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
      if (currentHash !== f.sha256) {
        mismatchedFiles.push(`${f.path} (HASH_CHANGED)`);
      }
    }

    return {
      status: manifest.status || 'ĐÃ HOÀN THIỆN – ĐÃ CHỐT & KHÓA BẢO VỆ – GIỮ NGUYÊN',
      backupAvailable: true,
      lockedAt: manifest.lockedAt || null,
      integrityVerified: files.length > 0 && mismatchedFiles.length === 0,
      checkedFilesCount: files.length,
      mismatchedFiles,
      protectedSubject,
    };
  } catch {
    return {
      status: 'LỖI KIỂM TRA KHÓA BẢO VỆ',
      backupAvailable: false,
      lockedAt: null,
      integrityVerified: false,
      checkedFilesCount: 0,
      mismatchedFiles: ['LOCK_CHECK_ERROR'],
      protectedSubject,
    };
  }
}

