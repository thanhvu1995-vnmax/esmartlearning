"use strict";

const { PRESENTATION_RUBRIC } = require("./curriculum-meta");

const LESSONS_PART2 = [
  // ==========================================================================
  // LESSON 7: UNIT 2 - GRAMMAR & COMMON ENGLISH PP. 11-22 (60 MINUTES)
  // ==========================================================================
  {
    id: 7,
    code: "Lesson 7",
    unitGroup: "Unit 2 – At home",
    unit: "Unit 2 – At home",
    title: "Lesson 7: Unit 2 – Grammar (Prepositions) & Common English pp. 11–22",
    subtitle: "Where is…? in / on / under / next to / between + Mạo từ Common English tr. 11–22",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Mạo từ (When to say a or an) – Sách Common English từ trang 11–22",
    objectives: {
      knowledge: [
        "Hiểu và dùng đúng 5 giới từ chỉ vị trí: in (trong), on (trên), under (dưới), next to (bên cạnh), between (ở giữa).",
        "Hỏi và trả lời vị trí đồ vật bằng câu đầy đủ: 'Where is the cat? – It is on the sofa.'",
        "Mở rộng quy tắc mạo từ a/an (Common English tr. 11–22) với từ vựng đồ đạc & tính từ (an armchair, an orange lamp, a yellow sofa).",
      ],
      skills: [
        "Thực hành cử chỉ tay (TPR) với 5 giới từ và trả lời đúng vị trí vật trên tranh phòng khách chuẩn.",
      ],
      attitude: "Chú ý quan sát vị trí tương đối giữa hai vật và trả lời đủ câu có giới từ.",
    },
    materials: [
      "Slide đồng bộ Lesson 7 (9 slides)",
      "Sách bổ trợ Common English tr. 11–22",
      "Bút chì & hộp bút thật trên bàn để thực hành TPR in/on/under",
    ],
    boardPlan: [
      "TRÁI (5 Prepositions): IN (trong) · ON (trên) · UNDER (dưới) · NEXT TO (bên cạnh) · BETWEEN (ở giữa)",
      "GIỮA (Where is…?): Q: Where is the cat? ➔ A: It is ON the sofa. | Between X and Y",
      "PHẢI (Common English tr. 11–22): an armchair, an orange lamp, an open door vs a green sofa",
    ],
    anticipatedProblems: [
      { problem: "HS hay nhầm 'in' (bên trong) và 'on' (trên bề mặt), hoặc quên chữ 'to' sau 'next'", solution: "Dùng cử chỉ tay TPR: nắm tay bỏ vào lòng bàn tay = IN, đặt lên mu bàn tay = ON, chắp 'next-to' 2 từ dính liền." },
      { problem: "Quên dùng 2 vật sau 'between'", solution: "Nhấn mạnh công thức: between A AND B (giữa cái đồng hồ VÀ cánh cửa)." },
    ],
    homework: "Hoàn thành phần bài tập Common English tr. 11–22 và đặt 5 câu mô tả vị trí đồ vật trong phòng ngủ của em.",
    stages: [
      { stage: "1. Warm-up: Home Flash & Touch", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Ôn nhanh 8 từ đồ đạc Unit 2 qua tranh phòng khách. Gọi tên đồ vật để HS đặt câu đầy đủ.", studentActivity: "Nhìn hình hô to 'It is a green sofa.', 'It is an orange lamp.'", notes: "Kiểm tra lại phát âm 'cupboard'." },
      { stage: "2. Grammar 1: 5 Prepositions TPR (in/on/under/next to/between)", minutes: 14, slides: "3–4", color: "#EA580C", teacherActivity: "Dạy 5 giới từ bằng động tác tay TPR và dùng hộp bút + bút chì thật làm mẫu. Dạy cấu trúc 'Where is the ___? – It is [prep] the ___.'", studentActivity: "Làm động tác tay theo GV ('IN – ON – UNDER – NEXT TO – BETWEEN') và tự đặt bút lên/dưới sách.", notes: "CCQ: Đặt bút dưới bàn hỏi 'Is the pen ON the table?' ➔ 'No! It is UNDER the table.'" },
      { stage: "3. Practice: Preposition Quiz on Home Scene", minutes: 16, slides: "5–6", color: "#15803D", teacherActivity: "Chiếu tranh Phòng khách chuẩn (home_scene) và tổ chức trắc nghiệm vị trí 6 câu + luyện cặp hỏi–đáp 'Where is…?'", studentActivity: "Quan sát tranh chọn đúng giới từ, sau đó thực hành hỏi-đáp theo cặp.", notes: "Nhấn mạnh 'between the window and the door'." },
      { stage: "4. Grammar 2: Common English pp. 11–22 (When to say a or an)", minutes: 16, slides: "7–8", color: "#7C3AED", teacherActivity: "Ôn và mở rộng sách Common English tr. 11–22 về a/an với đồ dùng trong nhà (an armchair, an orange lamp, an open window, a wooden table) + làm bài tập chọn a/an.", studentActivity: "Phân biệt 8 cụm từ trang 11–22 và sửa lỗi sai Grammar Doctor.", notes: "Khắc sâu quy tắc nhìn chữ cái ngay sau mạo từ." },
      { stage: "5. Wrap-up & Homework", minutes: 8, slides: "9", color: "#475569", teacherActivity: "Chơi game nhanh 'Teacher Says: Put your pen ON/UNDER your book!', tổng kết sao và giao BTVN Common English tr. 11–22.", studentActivity: "Thực hiện mệnh lệnh vui theo giới từ và ghi BTVN.", notes: "Tổng thời lượng: 6 + 14 + 16 + 16 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 2 – Grammar & Prepositions", sub: "Lesson 7: Where is…? in/on/under/next to/between & Common English tr. 11–22 (60 phút)", type: "cover", heroImg: "/assets/hero_u2_home.jpg", bullets: ["5 Prepositions: in, on, under, next to, between", "Question Pattern: Where is the ___? ➔ It’s ___.", "Bổ trợ: When to say ‘a’ or ‘an’ (Common English tr. 11–22)"], notes: "Thời lượng: 2 phút. Chiếu ảnh phòng ngủ/phòng khách để HS nhận diện lại 8 đồ vật." },
      { num: 2, tag: "Warm-up · 6'", title: "Speed Review: 8 Home Words", sub: "Nói nhanh câu đầy đủ có màu sắc", type: "flashcards", prompt: "Đọc to câu hoàn chỉnh cho mỗi đồ vật:", items: [{ word: "sofa", ipa: "/ˈsəʊfə/", vi: "ghế sô-pha", svgKey: "home_sofa", pattern: "It is a green sofa.", fact: "Check colour + noun!" }, { word: "table", ipa: "/ˈteɪbl/", vi: "cái bàn", svgKey: "home_table", pattern: "It is a brown table.", fact: "4 legs on the floor" }, { word: "lamp", ipa: "/læmp/", vi: "đèn bàn", svgKey: "home_lamp", pattern: "It is an orange lamp.", fact: "Starts with vowel o (orange)!" }, { word: "clock", ipa: "/klɒk/", vi: "đồng hồ", svgKey: "home_clock", pattern: "It is a white clock.", fact: "Round wall clock" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Grammar 1 · 14'", title: "5 Magic Position Words (TPR Actions)", sub: "in · on · under · next to · between", type: "grammar_visual", svgKey: "home_scene", leftTitle: "IN · ON · UNDER", leftBody: "IN (bên trong hộp) · ON (ở trên bề mặt) · UNDER (ở bên dưới)", leftNote: "Dùng tay làm động tác với cây bút & quyển sách!", rightTitle: "NEXT TO · BETWEEN", rightBody: "NEXT TO (ngay bên cạnh) · BETWEEN A and B (ở giữa 2 vật)", rightNote: "Chú ý: ‘next to’ có ‘to’ và ‘between’ đi với 2 vật!", trapTitle: "Mẫu câu hỏi – đáp vị trí chuẩn:", traps: [{ before: "Where is the yellow cat?", after: "It is ON the sofa.", why: "Con mèo nằm trên ghế sofa!", svgKey: "animal_cat" }, { before: "Where is the red book?", after: "It is UNDER the table.", why: "Quyển sách nằm dưới gầm bàn!", svgKey: "obj_book" }], notes: "Thời lượng: 8 phút." },
      { num: 4, tag: "Grammar 1 · 14'", title: "Where Is It? Ask & Answer!", sub: "Luyện tập cấu trúc hỏi–đáp vị trí đồ vật", type: "grammar_pairs", patterns: [{ q: "Where is the yellow cat?", a: "It is ON the green sofa." }, { q: "Where is the red book?", a: "It is UNDER the brown table." }, { q: "Where is the blue bag?", a: "It is NEXT TO the bed." }, { q: "Where is the white clock?", a: "It is BETWEEN the window and the door." }], tip: "Luôn bắt đầu câu trả lời bằng ‘It is…’ hoặc ‘They are…’!", notes: "Thời lượng: 6 phút." },
      { num: 5, tag: "Practice · 16'", title: "Look at the Room & Choose the Preposition!", sub: "Bấm chọn giới từ đúng dựa vào tranh phòng khách", type: "interactive_quiz", mode: "choice", options: ["on", "under"], prompt: "Chọn ON hay UNDER cho 4 câu đầu tiên:", items: [{ prompt: "1. The yellow cat is ___ the sofa.", answer: "on", full: "on the sofa", reason: "Mèo ngồi phía trên mặt ghế" }, { prompt: "2. The red book is ___ the table.", answer: "under", full: "under the table", reason: "Sách nằm dưới gầm bàn" }, { prompt: "3. The orange lamp is ___ the cupboard.", answer: "on", full: "on the cupboard", reason: "Đèn đặt trên nóc tủ" }, { prompt: "4. The brown dog is ___ the rug.", answer: "on", full: "on the rug", reason: "Chó ngồi trên tấm thảm" }], notes: "Thời lượng: 8 phút." },
      { num: 6, tag: "Practice · 16'", title: "Challenge: IN, NEXT TO or BETWEEN?", sub: "Hoàn thành vị trí chính xác trên tranh", type: "interactive_quiz", mode: "fill", prompt: "Điền in / next to / between vào chỗ trống:", items: [{ prompt: "1. The blue bag is ______ the bed.", full: "next to", reason: "Cặp đặt ngay cạnh giường", svgKey: "obj_bag" }, { prompt: "2. The white clock is ______ the window and the door.", full: "between", reason: "Đồng hồ ở giữa 2 vật", svgKey: "home_clock" }, { prompt: "3. Two red pens are ______ the blue bag.", full: "in", reason: "Bút nằm bên trong cặp", svgKey: "obj_pen" }], notes: "Thời lượng: 8 phút." },
      { num: 7, tag: "Grammar 2 · 16'", title: "Common English pp. 11–22: ‘a’ or ‘an’ at Home!", sub: "Ôn mở rộng mạo từ với đồ vật & tính từ trong nhà", type: "interactive_quiz", mode: "choice", options: ["a", "an"], prompt: "Chọn a hoặc an cho 6 cụm từ Common English tr. 11–22:", items: [{ prompt: "___ armchair", answer: "an", full: "an armchair", reason: "a = nguyên âm" }, { prompt: "___ orange lamp", answer: "an", full: "an orange lamp", reason: "o = nguyên âm" }, { prompt: "___ green sofa", answer: "a", full: "a green sofa", reason: "g = phụ âm" }, { prompt: "___ open window", answer: "an", full: "an open window", reason: "o = nguyên âm" }, { prompt: "___ big cupboard", answer: "a", full: "a big cupboard", reason: "b = phụ âm" }, { prompt: "___ old clock", answer: "an", full: "an old clock", reason: "o = nguyên âm" }], notes: "Thời lượng: 10 phút." },
      { num: 8, tag: "Grammar 2 · 16'", title: "Grammar Doctor: Fix Position & Article Errors!", sub: "Chữa 3 lỗi sai thường gặp ở Unit 2", type: "error_doctor", items: [{ wrong: "The bag is next the bed.", right: "The bag is next to the bed.", explain: "Thiếu giới từ ‘to’ sau ‘next’!" }, { wrong: "The clock is between the window.", right: "The clock is between the window and the door.", explain: "‘between’ phải đi với 2 vật (A and B)!" }, { wrong: "It is a old lamp.", right: "It is an old lamp.", explain: "‘old’ bắt đầu bằng nguyên âm o ➔ an!" }], notes: "Thời lượng: 6 phút." },
      { num: 9, tag: "Wrap-up · 8'", title: "Wrap-up & Homework (Lesson 7)", sub: "Tổng kết giới từ & Common English tr. 11–22", type: "wrapup", takeaways: ["5 Prepositions: in, on, under, next to, between", "Where is the ___? ➔ It is [prep] the ___.", "Common English pp. 11–22: an armchair, an old clock, an open window"], hw: "Hoàn thành bài tập trong Common English tr. 11–22 và viết 5 câu tả vị trí đồ vật trong phòng ngủ.", nextTitle: "Lesson 8: Unit 2 – 4 Integrated Skills", nextPreview: "Listening (object position) · Speaking · Reading · Writing!", notes: "Thời lượng: 8 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 8: UNIT 2 - 4 SKILLS (60 MINUTES)
  // ==========================================================================
  {
    id: 8,
    code: "Lesson 8",
    unitGroup: "Unit 2 – At home",
    unit: "Unit 2 – At home",
    title: "Lesson 8: Unit 2 – 4 Integrated Skills (Describe the Classroom & Home)",
    subtitle: "Listening (object position) · Speaking (ask & answer) · Reading (picture-based) · Writing (sentences)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Tranh Phòng khách chuẩn vị trí (Exact-Position Home Scene)",
    objectives: {
      knowledge: [
        "Tổng hợp từ vựng 8 đồ đạc, màu sắc và 5 giới từ vị trí trong ngữ cảnh bài thi Cambridge Pre A1 Starters Digital.",
      ],
      skills: [
        "Listening: Nghe mô tả vị trí đồ vật & con vật trong phòng để xác định chính xác từng vị trí.",
        "Speaking: Hỏi–đáp theo cặp mô tả vị trí đồ vật bằng câu đầy đủ.",
        "Reading: Đọc câu mô tả tranh và đánh dấu YES / NO chính xác.",
        "Writing: Sắp xếp từ và viết trọn vẹn câu mô tả vị trí có giới từ.",
      ],
      attitude: "Quan sát tỉ mỉ vị trí trên/dưới/bên cạnh trước khi viết đáp án.",
    },
    materials: [
      "Slide đồng bộ Lesson 8 (9 slides) với Tranh Phòng khách chuẩn",
      "Phiếu bài tập 4 kỹ năng Unit 2",
    ],
    boardPlan: [
      "GIỮA: Tranh Phòng khách chuẩn (Cat ON sofa, Book UNDER table, Bag NEXT TO bed, Lamp ON cupboard, Clock BETWEEN window & door, Dog ON rug)",
      "TRÁI (Speaking): Where is the ___? ➔ It is [in/on/under/next to/between] the ___.",
      "PHẢI (Writing Check): The cat is on the sofa. | The book is under the table.",
    ],
    anticipatedProblems: [
      { problem: "HS viết thiếu động từ 'is' trong câu mô tả ('The cat on the sofa.')", solution: "Nhắc công thức 4 khối: [Vật] + [is] + [giới từ] + [chỗ đặt]." },
      { problem: "HS nhầm 'between' với 'next to'", solution: "Chỉ vào 2 đồ vật kẹp hai bên chiếc đồng hồ để minh họa trực quan." },
    ],
    homework: "Chuẩn bị bài thuyết trình Lesson 9: Vẽ bức tranh căn phòng mơ ước ('My Dream Room') có ít nhất 4 đồ vật + 1 con vật ở các vị trí khác nhau.",
    stages: [
      { stage: "1. Warm-up: Where Is My Pencil?", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Giấu cây bút chì vào 3 vị trí (trong cặp, trên bàn, dưới sách) để cả lớp đoán và nói trọn câu.", studentActivity: "Quan sát nhanh và hô to: 'It is under the book!'", notes: "Ôn phản xạ 5 giới từ." },
      { stage: "2. Skill 1 – Listening: Object Position", minutes: 14, slides: "3–4", color: "#1E3A8A", teacherActivity: "Chiếu Tranh Phòng khách chuẩn. Đọc chậm 2 lần 4 đoạn mô tả vị trí (cat on sofa, book under table, bag next to bed, clock between window and door). HS nghe và kiểm tra đáp án.", studentActivity: "Lắng nghe, đánh dấu đúng vị trí từng vật trên tranh rồi đọc lại đáp án.", notes: "100% vị trí khớp tranh home_scene." },
      { stage: "3. Skill 2 – Speaking: Ask & Answer About the Room", minutes: 14, slides: "5–6", color: "#15803D", teacherActivity: "Chia cặp hỏi–đáp theo tranh Phòng khách (8'), sau đó mời 3 cặp lên bảng chỉ tranh thi đua (6').", studentActivity: "Đóng vai A hỏi 'Where is…?' – B trả lời trọn câu có giới từ.", notes: "Khuyến khích hỏi thêm màu sắc ('What colour is the sofa?')." },
      { stage: "4. Skill 3 – Reading: Picture-Based YES / NO", minutes: 11, slides: "7", color: "#EA580C", teacherActivity: "Chiếu 6 câu định dạng Starters Part 2 cùng tranh Phòng khách. HS làm cá nhân 5', chữa đáp án & sửa miệng câu NO (6').", studentActivity: "Đối chiếu tranh chọn YES/NO và nói lại câu đúng cho các câu NO.", notes: "Đáp án: 1.YES, 2.NO (under table), 3.YES, 4.NO (next to bed), 5.YES, 6.NO (on cupboard)." },
      { stage: "5. Skill 4 – Writing: Words & Position Sentences", minutes: 11, slides: "8", color: "#7C3AED", teacherActivity: "Hướng dẫn làm Task A (Unscramble 4 từ đồ đạc) và Task B (Hoàn thành 4 câu mô tả vị trí chuẩn 4 khối).", studentActivity: "Viết từ đúng chính tả và hoàn thành câu đầy đủ vào vở.", notes: "Kiểm tra động từ 'is' trong mỗi câu viết." },
      { stage: "6. Prep Lesson 9 & Homework", minutes: 4, slides: "9", color: "#475569", teacherActivity: "Giao nhiệm vụ vẽ 'My Dream Room' chuẩn bị cho buổi thuyết trình Lesson 9.", studentActivity: "Ghi nhớ BTVN và chuẩn bị tranh vẽ.", notes: "Tổng thời lượng: 6 + 14 + 14 + 11 + 11 + 4 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 2 – 4 Integrated Skills", sub: "Lesson 8: Listening · Speaking · Reading · Writing (60 phút)", type: "cover", heroImg: "/assets/hero_u2_home.jpg", bullets: ["Listening: Object position in the room", "Speaking: Ask & answer ‘Where is…?’", "Reading (Picture-based) & Writing (Full sentences)"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Warm-up: Spot & Say Where!", sub: "Nhìn nhanh 3 đồ vật & đoán vị trí chính xác", type: "riddles", items: [{ title: "Clue 1", clue: "I am yellow. I am sleeping ON the green sofa!", answer: "The yellow cat is on the sofa!", svgKey: "animal_cat", bg: "#FEF9C3" }, { title: "Clue 2", clue: "I am red. I am hiding UNDER the brown table!", answer: "The red book is under the table!", svgKey: "obj_book", bg: "#E0F2FE" }, { title: "Clue 3", clue: "I am white. I hang BETWEEN the window and door!", answer: "The white clock is between the window and door!", svgKey: "home_clock", bg: "#DCFCE7" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Listening · 14'", title: "Listening: Where Are the Things?", sub: "Nghe giáo viên mô tả 4 vị trí trong căn phòng (2 lần)", type: "scene_listening", sceneKey: "home_scene", items: [{ id: 1, target: "Yellow cat", script: "Look at the green sofa! There is a yellow cat ON the sofa.", answer: "Yellow cat ON the green sofa" }, { id: 2, target: "Red book", script: "Where is the red book? Look UNDER the brown table! Yes, the red book is under the table.", answer: "Red book UNDER the table" }, { id: 3, target: "Blue bag", script: "Now find the blue bag! It is NEXT TO the blue bed.", answer: "Blue bag NEXT TO the bed" }, { id: 4, target: "White clock", script: "Look at the wall! The white clock is BETWEEN the window and the door.", answer: "Clock BETWEEN window & door" }], notes: "Thời lượng: 9 phút." },
      { num: 4, tag: "Listening · 14'", title: "Listening Check: Say Full Sentences!", sub: "Lặp lại 4 câu mô tả vị trí bạn vừa nghe", type: "grammar_pairs", patterns: [{ q: "1. Where is the yellow cat?", a: "The yellow cat is on the green sofa." }, { q: "2. Where is the red book?", a: "The red book is under the brown table." }, { q: "3. Where is the blue bag?", a: "The blue bag is next to the bed." }, { q: "4. Where is the white clock?", a: "The white clock is between the window and the door." }], tip: "Kiểm tra: mỗi câu đều có đầy đủ ‘is + giới từ’!", notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Speaking · 14'", title: "Speaking: Ask & Answer in Pairs!", sub: "Dùng tranh phòng khách luyện phỏng vấn Starters", type: "scene_speaking", sceneKey: "home_scene", questions: [{ tag: "Question 1", q: "Where is the [object / animal]?", a: "It is [on / under / next to] the [furniture]." }, { tag: "Question 2", q: "What colour is the [furniture]?", a: "The [furniture] is [colour]." }, { tag: "Question 3", q: "Where is the clock?", a: "It is between the window and the door." }], roleA: ["Where is the orange lamp?", "Where is the brown dog?", "What colour is the sofa?"], roleB: ["It is on the cupboard.", "The brown dog is on the rug.", "The sofa is green."], notes: "Thời lượng: 8 phút." },
      { num: 6, tag: "Speaking · 14'", title: "Speaking Spotlight: Room Tour", sub: "3 cặp lên bảng giới thiệu vị trí đồ đạc trong phòng", type: "rehearsal_stage", stageBanner: "🎙️ ROOM TOUR SPEAKING CHALLENGE", leftTitle: "Student A Asks:", leftItems: ["• Where is the yellow cat?", "• Where is the red book?", "• Where is the blue bag?"], rightTitle: "Student B Answers:", rightItems: ["• It is on the green sofa!", "• It is under the table!", "• It is next to the bed!"], notes: "Thời lượng: 6 phút." },
      { num: 7, tag: "Reading · 11'", title: "Reading: Look at the Room. Write YES or NO!", sub: "Đọc kỹ 6 câu mô tả và đối chiếu vị trí trên tranh", type: "scene_yesno", sceneKey: "home_scene", items: [{ id: 1, stmt: "The yellow cat is on the green sofa.", answer: "yes", correction: "YES — Con mèo vàng ngồi trên ghế sofa." }, { id: 2, stmt: "The red book is on the brown table.", answer: "no", correction: "NO — Quyển sách đỏ ở DƯỚI (under) cái bàn." }, { id: 3, stmt: "The white clock is between the window and the door.", answer: "yes", correction: "YES — Đồng hồ ở giữa cửa sổ và cửa ra vào." }, { id: 4, stmt: "The blue bag is under the bed.", answer: "no", correction: "NO — Cặp xanh ở BÊN CẠNH (next to) giường." }, { id: 5, stmt: "The brown dog is on the round rug.", answer: "yes", correction: "YES — Chó nâu ngồi trên tấm thảm tròn." }, { id: 6, stmt: "The orange lamp is under the cupboard.", answer: "no", correction: "NO — Đèn cam đặt TRÊN (on) nóc tủ." }], notes: "Thời lượng: 11 phút." },
      { num: 8, tag: "Writing · 11'", title: "Writing: Unscramble & Complete Sentences", sub: "Luyện chính tả từ vựng Unit 2 & viết câu có giới từ", type: "writing_tasks", sceneKey: "home_scene", unscramble: [{ scrambled: "f – a – s – o", answer: "sofa", svgKey: "home_sofa" }, { scrambled: "b – a – t – e – l", answer: "table", svgKey: "home_table" }, { scrambled: "m – a – l – p", answer: "lamp", svgKey: "home_lamp" }, { scrambled: "c – l – o – k – c", answer: "clock", svgKey: "home_clock" }], countOrWrite: [{ prompt: "1. The cat is ______ the sofa.", answer: "on (The cat is on the sofa.)" }, { prompt: "2. The book is ______ the table.", answer: "under (The book is under the table.)" }, { prompt: "3. The bag is ______ ______ the bed.", answer: "next to (The bag is next to the bed.)" }, { prompt: "4. The clock is ______ the window and the door.", answer: "between" }], notes: "Thời lượng: 11 phút." },
      { num: 9, tag: "Wrap-up · 4'", title: "Ready for Lesson 9: My Dream Room!", sub: "Chuẩn bị tranh cho buổi thuyết trình Unit 2", type: "wrapup", takeaways: ["Hoàn thành 4 kỹ năng Unit 2 – At home", "Nắm chắc 5 giới từ: in, on, under, next to, between"], hw: "Vẽ bức tranh ‘My Dream Room’ gồm ít nhất 4 đồ đạc trong nhà + 1 con vật ở vị trí bất kỳ để thuyết trình ở Lesson 9!", nextTitle: "Lesson 9: Unit 2 Presentation – My Dream Room", nextPreview: "Thuyết trình mô tả căn phòng mơ ước & chấm 12 sao!", notes: "Thời lượng: 4 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 9: UNIT 2 - PRESENTATION (60 MINUTES)
  // ==========================================================================
  {
    id: 9,
    code: "Lesson 9",
    unitGroup: "Unit 2 – At home",
    unit: "Unit 2 – At home",
    title: "Lesson 9: Unit 2 – Presentation: My Dream Room",
    subtitle: "Thuyết trình mô tả căn phòng mơ ước (Đồ đạc + Màu sắc + Giới từ vị trí)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Khung bài nói 5 bước · Cue Card · Rubric 12 sao",
    objectives: {
      knowledge: ["Vận dụng linh hoạt từ vựng 8 đồ đạc, màu sắc, a/an và 5 giới từ vị trí để giới thiệu căn phòng mơ ước."],
      skills: ["Thuyết trình 45 giây trước lớp tự tin; lắng nghe vị trí đồ vật trong bài nói của bạn."],
      attitude: "Tự hào giới thiệu ngôi nhà/căn phòng mình thiết kế và tôn trọng bài nói của bạn.",
    },
    materials: ["Slide đồng bộ Lesson 9 (8 slides)", "Tranh vẽ My Dream Room / Cue Card", "Bảng Rubric 12 sao"],
    boardPlan: ["TRÁI: 5-Step Room Frame", "GIỮA: Prepositions Bank (in, on, under, next to, between)", "PHẢI: Mini Star Stage Scoreboard"],
    anticipatedProblems: [
      { problem: "HS chỉ liệt kê tên đồ vật mà quên dùng giới từ vị trí", solution: "Yêu cầu mỗi bạn phải có ít nhất 2 câu dùng in/on/under/next to/between." },
    ],
    homework: "Ôn lại tất cả từ vựng và mẫu câu Unit 1 & Unit 2 để buổi sau (Lesson 10) luyện Practice Full Test 1 & 2!",
    stages: [
      { stage: "1. Warm-up & Room Chant", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Cho cả lớp đứng dậy đọc vần điệu kết hợp động tác tay 'In, on, under, next to, between!' để khởi động giọng nói.", studentActivity: "Đọc đồng thanh to rõ theo nhịp vỗ tay.", notes: "Tạo tâm thế tự tin." },
      { stage: "2. Model Presentation & 5-Step Frame", minutes: 10, slides: "3–4", color: "#EA580C", teacherActivity: "Chiếu khung 5 bước mô tả căn phòng và GV làm mẫu bài nói 45 giây ('Welcome to my dream room! There is a blue bed... The yellow cat is on my bed!').", studentActivity: "Theo dõi mẫu và thực hành lắp thử đồ đạc của mình vào khung.", notes: "Nhấn mạnh dùng 'There is a/an…' và giới từ." },
      { stage: "3. Cue Card Prep & Pair Rehearsal", minutes: 12, slides: "5", color: "#7C3AED", teacherActivity: "HS ghi từ khóa lên Cue Card (6') rồi tập thuyết trình theo cặp với bạn (6').", studentActivity: "Chỉ vào tranh tập nói ít nhất 2 lượt cùng bạn.", notes: "GV rà soát nhanh lỗi giới từ và mạo từ." },
      { stage: "4. ESmart-Learning Mini Star Stage & Peer Check", minutes: 24, slides: "6", color: "#15803D", teacherActivity: "Mời HS lên sân khấu trình bày 45 giây/bạn. Hỏi lại lớp: 'Where is the cat in Lan's room?'. Chấm nhanh Rubric 12 sao.", studentActivity: "Tự tin thuyết trình và làm khán giả Star Listener.", notes: "Khen thưởng sao tích cực cho mọi em." },
      { stage: "5. Rubric Feedback & Practice Test Prep", minutes: 8, slides: "7–8", color: "#475569", teacherActivity: "Chốt sao Rubric, tích bảng I Can Unit 2 và dặn dò ôn tập cho Lesson 10 Practice Test 1, 2.", studentActivity: "Nhận sao khen thưởng và ghi BTVN.", notes: "Tổng thời lượng: 6 + 10 + 12 + 24 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 2 – Presentation Day!", sub: "Lesson 9: My Dream Room (60 phút)", type: "cover", heroImg: "/assets/hero_u2_home.jpg", bullets: ["Giới thiệu căn phòng mơ ước bằng tiếng Anh!", "Kết hợp 8 đồ đạc + màu sắc + 5 giới từ vị trí", "Chinh phục 12-Star Speaker Unit 2!"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Voice & Preposition Chant!", sub: "Khởi động giọng nói kết hợp cử chỉ tay", type: "voice_warmup", levels: [{ label: "Whisper 🤫", text: "“In, on, under, next to, between!”", bg: "#E0F2FE", bd: "#0284C7" }, { label: "Clear Voice 😊", text: "“Welcome to my dream room!”", bg: "#FEF9C3", bd: "#EA580C" }, { label: "12-STAR SPEAKER! 🌟", text: "“THERE IS A YELLOW CAT ON MY BED!”", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Model · 10'", title: "5-Step ‘My Dream Room’ Frame", sub: "Khung bài nói chuẩn Unit 2", type: "speech_frame", defaultVars: { name: "Lan", age: "eight", item1: "a blue bed and a green sofa", item2: "an orange lamp on the table" }, frame: [{ step: "1. Greet", template: "Hello everyone! My name is ___. I’m ___ years old.", example: "Hello everyone! My name is Lan. I’m eight years old." }, { step: "2. Topic", template: "Welcome to my dream room!", example: "Welcome to my dream room!" }, { step: "3. Furniture", template: "Look! There is a/an [colour] [furniture] and a [furniture].", example: "Look! There is a blue bed and a green sofa." }, { step: "4. Position", template: "There is [item] [in/on/under/next to] the [furniture].", example: "There is an orange lamp on the table, and my cat is on the bed!" }, { step: "5. End", template: "I love my room! Thank you for listening!", example: "I love my room! Thank you for listening!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Model · 10'", title: "Teacher’s Model Room Tour", sub: "Nghe giáo viên làm mẫu bài thuyết trình Unit 2", type: "model_talk", heroImg: "/assets/hero_u2_home.jpg", label: "🎤 TEACHER’S MODEL TALK", lines: ["“Hello everyone! My name is Lan. I’m eight years old.", "Welcome to my dream room!", "Look! There is a blue bed and a big green sofa.", "There is an orange lamp on the table, and a white clock between the window and the door.", "Look! My yellow cat is sleeping on the bed! I love my room! Thank you for listening!”"], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Prep & Pair · 12'", title: "Cue Card Prep & Pair Rehearsal", sub: "6 phút ghi từ khóa + 6 phút tập nói theo cặp", type: "rehearsal_stage", stageBanner: "📝 INCLUDE AT LEAST 2 PREPOSITIONS!", leftTitle: "Cue Card Keywords (6'):", leftItems: ["• Name & Age", "• 3+ Home items + colours", "• 2+ Positions (on / under / next to / between)", "⚠️ Chỉ ghi từ khóa, không chép nguyên văn!"], rightTitle: "Pair Practice (6'):", rightItems: ["1) Show your room drawing.", "2) Point to each object while speaking.", "3) Partner checks: ✓ There is… ✓ Prepositions!"], notes: "Thời lượng: 12 phút." },
      { num: 6, tag: "Present · 24'", title: "ESmart-Learning Mini Star Stage: Room Tour!", sub: "Mỗi bạn trình bày 45 giây — Khán giả nghe vị trí đồ vật!", type: "rehearsal_stage", stageBanner: "🌟 MINI STAR STAGE · MY DREAM ROOM 🌟", leftTitle: "Speaker Goal:", leftItems: ["• Speak loudly & smile", "• Point to your picture", "• Use FULL sentences with prepositions"], rightTitle: "Star Listener Question:", rightItems: ["• Where is the animal/toy in your friend’s room?", "• What colour is your friend’s bed or sofa?", "• Clap loudly at the end!"], notes: "Thời lượng: 24 phút." },
      { num: 7, tag: "Feedback · 8'", title: "Unit 2 Presentation Rubric (12 Stars)", sub: "Đánh giá 4 tiêu chí & Trao sao Unit 2", type: "rubric_interactive", rubric: PRESENTATION_RUBRIC, notes: "Thời lượng: 5 phút." },
      { num: 8, tag: "Wrap-up · 8'", title: "Unit 2 Complete! Next: Practice Test 1 & 2", sub: "Chuẩn bị cho buổi kiểm tra thử đầu tiên (Lesson 10)", type: "wrapup", takeaways: ["I can name 8 home items & use 5 prepositions", "I can describe my dream room in 5 clear steps"], hw: "Ôn tập toàn bộ từ vựng & ngữ pháp Hello!, Unit 1 (Animals) và Unit 2 (At home) để buổi sau thi thử Practice Test 1, 2!", nextTitle: "Lesson 10: Practice Full Test 1 & 2", nextPreview: "Cambridge Pre A1 Starters Digital Practice (Flipbuilder)", notes: "Thời lượng: 3 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 10: PRACTICE TEST 1 & 2 (60 MINUTES)
  // ==========================================================================
  {
    id: 10,
    code: "Lesson 10",
    unitGroup: "Practice Test",
    unit: "Practice test",
    title: "Lesson 10: Practice Full Test 1 & 2 (Units 1–2 Review)",
    subtitle: "Ôn tập tổng hợp & Luyện đề Full Test 1, 2 trên Flipbuilder (Pre A1 Starters)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Bộ đề Flipbuilder: https://online.flipbuilder.com/sdtta/rubf/",
    objectives: {
      knowledge: ["Củng cố toàn bộ từ vựng & ngữ pháp từ Lesson 1 đến Lesson 9 (Hello!, Animals, At home, a/an, prepositions, plural nouns)."],
      skills: ["Làm quen định dạng bài thi thật Cambridge Pre A1 Starters (Listening, Reading & Writing, Speaking) và hoàn thành Practice Full Test 1, 2."],
      attitude: "Bình tĩnh, đọc kỹ hướng dẫn đề thi và quản lý thời gian hiệu quả.",
    },
    materials: [
      "Slide đồng bộ Lesson 10 (8 slides)",
      "Link bộ đề Flipbuilder: https://online.flipbuilder.com/sdtta/rubf/",
      "Phiếu trả lời Practice Test 1 & 2 + bút chì/bút màu",
    ],
    boardPlan: [
      "TRÁI (Exam Tips): Listen carefully (2x) · Check spelling · Full sentences in Speaking!",
      "GIỮA (Test Flow 60'): Warm-up Quiz (10') ➔ Test 1 Listening & R/W (20') ➔ Speaking Simulation (15') ➔ Review & Test 2 Check (15')",
      "PHẢI (Link): Flipbuilder (rubf) — Full Test 1 & 2",
    ],
    anticipatedProblems: [
      { problem: "HS mất bình tĩnh khi nghe băng tốc độ chuẩn Starters", solution: "Nhắc HS tất cả bài nghe đều phát 2 lần; lần 1 bắt từ khóa, lần 2 kiểm tra lại." },
    ],
    homework: "Rà soát lại những câu làm nhầm ở Practice Test 1, 2 và xem trước 6 từ vựng gia đình cho Lesson 11 (Unit 3).",
    stages: [
      { stage: "1. Warm-up: Units 1–2 Lightning Quiz", minutes: 8, slides: "1–2", color: "#0284C7", teacherActivity: "Tổ chức trò chơi trắc nghiệm nhanh 4 câu tổng hợp kiến thức Hello!, Unit 1 & Unit 2.", studentActivity: "Giơ bảng chọn đáp án nhanh theo đội.", notes: "Làm nóng kiến thức trước khi mở đề." },
      { stage: "2. Exam Walkthrough & Test 1 (Listening)", minutes: 15, slides: "3–4", color: "#1E3A8A", teacherActivity: "Mở bộ đề Flipbuilder (rubf) giới thiệu cấu trúc Pre A1 Starters. Cho HS làm phần Listening của Full Test 1 (nghe 2 lượt) và chữa nhanh các câu dễ nhầm.", studentActivity: "Làm bài nghe tập trung trên phiếu và tự đối chiếu đáp án.", notes: "Nhắc kỹ kỹ năng nghe màu sắc & giới từ." },
      { stage: "3. Test 1 & 2: Reading & Writing Practice", minutes: 18, slides: "5–6", color: "#EA580C", teacherActivity: "Cho HS làm phần Reading & Writing (Tick/Cross, Yes/No, Unscramble, Gap-fill). Đi quanh hỗ trợ HS hiểu yêu cầu đề bài, sau đó chữa các lỗi phổ biến.", studentActivity: "Hoàn thành bài đọc–viết và kiểm tra chính tả từng từ.", notes: "Nhấn mạnh viết chữ rõ ràng, đúng -s." },
      { stage: "4. Starters Speaking Simulation (1-on-1 / Pairs)", minutes: 14, slides: "7", color: "#15803D", teacherActivity: "Luyện phỏng vấn Speaking Test 1 & 2 (Tìm vật trên tranh, Đặt vật đúng vị trí, Trả lời câu hỏi cá nhân về tên/tuổi/động vật/nhà ở).", studentActivity: "Lần lượt trả lời các câu hỏi phỏng vấn bằng câu đầy đủ.", notes: "Luôn nhắc: 'Full sentences earn extra stars!'" },
      { stage: "5. Feedback, Score Check & Next Unit Preview", minutes: 5, slides: "8", color: "#475569", teacherActivity: "Tổng kết kết quả Practice Test 1, 2, khen ngợi sự tiến bộ của cả lớp và giới thiệu Unit 3 – Family and friends.", studentActivity: "Ghi chú lại các điểm cần nhớ và BTVN.", notes: "Tổng thời lượng: 8 + 15 + 18 + 14 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 8'", title: "Practice Full Test 1 & 2", sub: "Lesson 10: Cambridge Pre A1 Starters Coaching (60 phút)", type: "cover", heroImg: "/assets/hero_l3_park.jpg", bullets: ["Tổng ôn Hello! + Unit 1 (Animals) + Unit 2 (At home)", "Thực hành bộ đề Flipbuilder: Full Test 1 & 2", "Rèn kỹ năng làm bài nghe, đọc, viết & phỏng vấn nói"], notes: "Thời lượng: 3 phút." },
      { num: 2, tag: "Warm-up · 8'", title: "Lightning Review: Units 1–2 Check", sub: "Kiểm tra nhanh 4 câu trọng tâm trước giờ làm đề", type: "interactive_quiz", mode: "choice", options: ["A", "B"], prompt: "Chọn đáp án đúng (A hoặc B):", items: [{ prompt: "1. Which is right? (A: an orange fish / B: a orange fish)", answer: "A", full: "A: an orange fish", reason: "orange bắt đầu bằng nguyên âm o" }, { prompt: "2. Plural of ‘sheep’? (A: three sheeps / B: three sheep)", answer: "B", full: "B: three sheep", reason: "sheep giữ nguyên không thêm -s" }, { prompt: "3. Look! The book is ___ the table. (A: under / B: between)", answer: "A", full: "A: under the table", reason: "between cần 2 vật" }, { prompt: "4. How old are you? (A: Eight! / B: I’m eight years old.)", answer: "B", full: "B: I’m eight years old.", reason: "Nói câu đầy đủ!" }], notes: "Thời lượng: 5 phút." },
      { num: 3, tag: "Exam Guide · 15'", title: "Inside Cambridge Pre A1 Starters Test", sub: "Chiến thuật làm bài & Mở bộ đề Flipbuilder (rubf)", type: "exam_guide", titleBadge: "Flipbuilder Official Practice Link", url: "https://online.flipbuilder.com/sdtta/rubf/", sections: [{ part: "1. Listening (20 phút chuẩn)", time: "Nghe 2 lần", focus: "Vẽ đường nối, viết tên/số, tick đáp án, tô màu", tip: "Lần 1 nghe ý chính & màu sắc, lần 2 kiểm tra kỹ!" }, { part: "2. Reading & Writing (20 phút chuẩn)", time: "5 phần nhỏ", focus: "Tick/Cross, Yes/No, Unscramble, Gap-fill, 1-word answers", tip: "Đếm kỹ số lượng chữ cái ô trống & cẩn thận số nhiều!" }, { part: "3. Speaking (3–5 phút/HS)", time: "4 phần ngắn", focus: "Chỉ vật, đặt thẻ hình (on/under), mô tả & hỏi cá nhân", tip: "Mỉm cười, nhìn giám khảo và luôn trả lời CẢ CÂU!" }], sampleQs: [{ q: "Practice Test 1 – Part 2 Check: ‘There are two cows.’", options: ["YES", "NO"], answer: "Check picture carefully!" }], notes: "Thời lượng: 5 phút giới thiệu trước khi bật Flipbuilder." },
      { num: 4, tag: "Listening · 15'", title: "Practice Test 1: Listening Station", sub: "Thực hành phần Nghe trên Flipbuilder (Full Test 1)", type: "scene_listening", sceneKey: "farm_scene", items: [{ id: 1, target: "Tip 1: Names & Numbers", script: "Nghe kỹ đánh vần từng chữ cái tên riêng (e.g. M-I-N-H) và số đếm 1–20!", answer: "Viết chữ in hoa đầu tên riêng" }, { id: 2, target: "Tip 2: Object Positions", script: "Nghe chính xác giới từ: Put the duck ON the chair / UNDER the table!", answer: "Kiểm tra in / on / under / next to" }, { id: 3, target: "Tip 3: Colours", script: "Chuẩn bị sẵn bút màu đúng và tô nhanh 1 nét nhận diện trước!", answer: "Tô hoàn thiện sau khi nghe lần 2" }], notes: "Thời lượng: 10 phút thực hành nghe trên Flipbuilder." },
      { num: 5, tag: "Reading & Writing · 18'", title: "Practice Test 1 & 2: Reading & Writing Check", sub: "Cảnh giác 3 lỗi mất điểm thường gặp nhất", type: "error_doctor", items: [{ wrong: "Viết ‘sheeps’ hoặc ‘fishs’", right: "sheep / fish", explain: "Hai danh từ đặc biệt không thêm -s!" }, { wrong: "Đọc lướt câu Yes/No không đếm", right: "Chỉ tay đếm từng chi tiết trên tranh", explain: "Đề Starters rất hay bẫy số lượng và màu sắc!" }, { wrong: "Viết sai chính tả từ ‘cupboard’", right: "c-u-p-b-o-a-r-d", explain: "Chú ý chữ ‘p’ câm nhưng khi viết vẫn phải có!" }], notes: "Thời lượng: 10 phút làm bài + 8 phút chữa lỗi." },
      { num: 6, tag: "Reading & Writing · 18'", title: "Mini Mock Check: Unscramble & Yes/No", sub: "Kiểm tra tốc độ phản xạ chữ cái Unit 1 & 2", type: "writing_tasks", unscramble: [{ scrambled: "o – h – s – r – e", answer: "horse", svgKey: "animal_horse" }, { scrambled: "d – w – i – n – o – w", answer: "window", svgKey: "home_window" }, { scrambled: "p – b – u – c – a – o – r – d", answer: "cupboard", svgKey: "home_cupboard" }], countOrWrite: [{ prompt: "1. How do you spell ‘sofa’?", answer: "s – o – f – a" }, { prompt: "2. What is 10 + 8?", answer: "eighteen (18)" }, { prompt: "3. Where is the cat in your picture?", answer: "It is on the sofa." }], notes: "Củng cố chính tả trực tiếp trên lớp." },
      { num: 7, tag: "Speaking · 14'", title: "Starters Speaking Simulation", sub: "Thực hành hỏi – đáp 4 câu mẫu giám khảo Starters", type: "grammar_pairs", patterns: [{ q: "Examiner: Hello! What’s your name? How old are you?", a: "My name is ___. I’m ___ years old." }, { q: "Examiner: Where is the yellow cat?", a: "It is on the green sofa." }, { q: "Examiner: What animal is this? What colour is it?", a: "It is a cow. It is black and white." }, { q: "Examiner: Do you like animals?", a: "Yes, I do! My favourite animal is a dog." }], tip: "Tự tin, trả lời cả câu và mỉm cười với giám khảo!", notes: "Thời lượng: 14 phút xoay vòng cặp/cá nhân." },
      { num: 8, tag: "Wrap-up · 5'", title: "Awesome Job on Practice Test 1 & 2!", sub: "Tổng kết & Chuẩn bị bước vào Unit 3 – Family and friends", type: "wrapup", takeaways: ["Đã hoàn thành Practice Full Test 1 & 2 (Units 1–2)", "Nắm vững 3 chiến thuật thi Listening, Reading & Writing, Speaking"], hw: "Xem lại lỗi sai trong phiếu Test 1 & 2 và làm quen 6 từ gia đình cho Unit 3 (mother, father, sister, brother, grandparents, baby).", nextTitle: "Lesson 11: Unit 3 – Family and friends!", nextPreview: "mother · father · sister · brother · grandparents · baby", notes: "Thời lượng: 5 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 11: UNIT 3 - FAMILY VOCABULARY (60 MINUTES)
  // ==========================================================================
  {
    id: 11,
    code: "Lesson 11",
    unitGroup: "Unit 3 – Family and friends",
    unit: "Unit 3 – Family and friends",
    title: "Lesson 11: Unit 3 – Family & Friends: Vocabulary & Sentence Building",
    subtitle: "mother, father, sister, brother, grandparents, baby + Quy trình 4 bước",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Áp dụng quy trình 4 bước Cột F cho chủ đề Gia đình",
    objectives: {
      knowledge: [
        "Thuộc nghĩa và phát âm chuẩn 6 từ vựng gia đình: mother, father, sister, brother, grandparents (grandmother + grandfather), baby.",
        "Giới thiệu thành viên gia đình bằng mẫu câu: 'This is my mother.', 'She is happy.', 'I have got one sister.'",
      ],
      skills: ["Nghe và nhận diện thành viên gia đình qua ảnh minh họa, hỏi-đáp ghép câu và đứng lên đọc mẫu đồng thanh."],
      attitude: "Yêu thương gia đình, tự hào kể về ông bà, bố mẹ, anh chị em bằng tiếng Anh.",
    },
    materials: ["Slide đồng bộ Lesson 11 (9 slides)", "Flashcards gia đình & Finger Family Song", "Web bestflashcard"],
    boardPlan: [
      "TRÁI (6 Family Words): mother (mum), father (dad), sister, brother, grandparents (grandma/grandpa), baby",
      "GIỮA (Step 2 Builder): Who is this? + Is she happy? ➔ This is my mother. She is happy.",
      "PHẢI (Step 3 Patterns): This is my father. | He is tall. | I have got a baby sister.",
    ],
    anticipatedProblems: [
      { problem: "HS hay phát âm sai âm /ð/ ở 'mother, father, brother' thành /d/ hoặc /z/", solution: "Hướng dẫn đặt nhẹ đầu lưỡi giữa hai hàm răng thổi hơi rung nhẹ: /ˈmʌðər/, /ˈfɑːðər/." },
      { problem: "Nhầm lẫn giữa 'grandparents' (cả ông và bà - số nhiều) với 'grandfather/grandmother'", solution: "Giải thích rõ grandparents = grandfather + grandmother (2 người!)." },
    ],
    homework: "Dán 1 tấm ảnh gia đình vào vở (hoặc vẽ) và viết nhãn tiếng Anh cho từng thành viên.",
    stages: [
      { stage: "1. Step 1: Intro Vocabulary (Finger Family Song & Flashcards)", minutes: 18, slides: "1–4", color: "#EA580C", teacherActivity: "Bật bài hát 'Finger Family Song' (4'). Liên hệ thực tế gia đình của HS ('Who lives in your house?'). Dạy 6 từ Unit 3 qua flashcards & bestflashcard (14'), luyện kỹ âm /ð/.", studentActivity: "Hát múa theo ngón tay và đọc to 6 từ vựng + từ gọi thân mật (mum, dad, grandma, grandpa).", notes: "Chú ý sửa âm /ð/ cho từng dãy bàn." },
      { stage: "2. Step 2: Q&A & Sentence Building", minutes: 14, slides: "5–6", color: "#0284C7", teacherActivity: "Chiếu tranh gia đình, hỏi 2 câu tách lẻ: 'Who is this?' & 'How is she/he? (happy/kind/tall)' ➔ ghép thành 'This is my mother. She is happy.' Luyện cặp.", studentActivity: "Trả lời câu hỏi rời rồi ghép câu hoàn chỉnh theo cặp.", notes: "Phân biệt rõ 'He' (nam) và 'She' (nữ)." },
      { stage: "3. Step 3: Stand Up & Repeat Patterns", minutes: 16, slides: "7", color: "#15803D", teacherActivity: "GV làm mẫu 4 câu giới thiệu thành viên gia đình, sau đó cả lớp ĐỨNG LÊN đọc lặp lại rõ ràng và thi thay thế.", studentActivity: "Đứng dậy đọc to đồng thanh 4 mẫu câu và luyện nói về gia đình mình.", notes: "Nhấn mạnh câu đầy đủ." },
      { stage: "4. Step 4: Extension (Plural & Friends) & Full Sentences", minutes: 7, slides: "8", color: "#7C3AED", teacherActivity: "Mở rộng '1 sister ➔ 2 sisters', '1 grandparent ➔ 2 grandparents', '1 baby ➔ 2 babies' teaser và sửa câu trả lời cụt.", studentActivity: "Thử đoán số nhiều và sửa câu nói cụt thành câu đầy đủ.", notes: "Làm bước đệm cho Common English tr. 23–38 ở Lesson 12." },
      { stage: "5. Wrap-up & Homework", minutes: 5, slides: "9", color: "#475569", teacherActivity: "Chơi nhanh 'Guess Who in My Family?', trao sao và giao BTVN.", studentActivity: "Đoán nhanh thành viên gia đình và ghi BTVN.", notes: "Tổng thời lượng: 18 + 14 + 16 + 7 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Step 1 · 18'", title: "Unit 3 – Family and Friends!", sub: "Lesson 11: Family Vocabulary & Sentence Building (60 phút)", type: "cover", heroImg: "/assets/hero_u3_family.jpg", bullets: ["6 Key Words: mother, father, sister, brother, grandparents, baby", "Ôn tập âm /ð/ & mẫu câu ‘This is my…’", "Golden Rule: Always speak in FULL sentences!"], notes: "Thời lượng: 3 phút." },
      { num: 2, tag: "Step 1 · 18'", title: "Finger Family Song & Real Facts", sub: "Khởi động vui nhộn & phân biệt tên gọi thân mật", type: "grammar_visual", svgKey: "fam_grandparents", leftTitle: "🎵 Finger Family Song", leftBody: "Daddy finger, Mommy finger, Brother finger, Sister finger, Baby finger!", leftNote: "Giơ từng ngón tay hát theo nhạc!", rightTitle: "Formal vs. Friendly Names", rightBody: "mother (mum) · father (dad) · grandparents (grandmother + grandfather)", rightNote: "Chú ý đặt lưỡi nhẹ giữa răng khi đọc /ð/!", trapTitle: "Cẩn thận nghĩa từ ‘grandparents’:", traps: [{ before: "grandmother + grandfather", after: "grandparents (2 người)", why: "Luôn có ‘-s’ khi nói cả ông và bà!", svgKey: "fam_grandparents" }, { before: "mother / father / brother", after: "Âm /ð/ êm dịu", why: "Không đọc là /d/ hay /z/!", svgKey: "fam_mother" }], notes: "Thời lượng: 5 phút." },
      { num: 3, tag: "Step 1 · 18'", title: "Family Flashcards Part 1 (Click thẻ để lật)", sub: "mother · father · grandparents", type: "flashcards", prompt: "Đọc to từng từ & mẫu câu giới thiệu:", items: [{ word: "mother", ipa: "/ˈmʌðər/", vi: "mẹ (mum)", svgKey: "fam_mother", pattern: "This is my mother.", fact: "My mother is very kind!" }, { word: "father", ipa: "/ˈfɑːðər/", vi: "bố (dad)", svgKey: "fam_father", pattern: "This is my father.", fact: "My father is tall and strong!" }, { word: "grandparents", ipa: "/ˈɡrænpeərənts/", vi: "ông bà", svgKey: "fam_grandparents", pattern: "These are my grandparents.", fact: "Grandfather + Grandmother = Grandparents!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Step 1 · 18'", title: "Family Flashcards Part 2 (Click thẻ để lật)", sub: "sister · brother · baby", type: "flashcards", prompt: "Tiếp tục đọc to 3 từ còn lại:", items: [{ word: "sister", ipa: "/ˈsɪstər/", vi: "chị / em gái", svgKey: "fam_sister", pattern: "This is my sister.", fact: "My sister is ten years old." }, { word: "brother", ipa: "/ˈbrʌðər/", vi: "anh / em trai", svgKey: "fam_brother", pattern: "This is my brother.", fact: "My brother likes football!" }, { word: "baby", ipa: "/ˈbeɪbi/", vi: "em bé", svgKey: "fam_baby", pattern: "Look! That is a cute baby.", fact: "The baby is one year old." }], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Step 2 · 14'", title: "Step 2: Ask, Answer & Combine!", sub: "Từ 2 câu hỏi ngắn ➔ Ghép câu giới thiệu gia đình", type: "sentence_builder", svgKey: "fam_mother", q1: "Who is this?", a1: "This is my mother.", q2: "Is she happy?", a2: "Yes, she is happy.", combined: "This is my mother. She is happy!", ruleHint: "Dùng ‘He’ cho nam (father, brother) và ‘She’ cho nữ (mother, sister)!", notes: "Thời lượng: 7 phút." },
      { num: 6, tag: "Step 2 · 14'", title: "Step 2: Pair Talk – Introduce Your Family", sub: "Thực hành giới thiệu theo cặp với 4 bức ảnh", type: "grammar_pairs", patterns: [{ q: "Father: Who is this? He/She?", a: "This is my father. He is tall." }, { q: "Sister: Who is this? He/She?", a: "This is my sister. She is ten." }, { q: "Brother: Who is this? He/She?", a: "This is my brother. He is eight." }, { q: "Baby: Who is this?", a: "This is my baby brother/sister. So cute!" }], tip: "Bạn A chỉ ảnh hỏi ‘Who is this?’, bạn B trả lời trọn 2 câu!", notes: "Thời lượng: 7 phút." },
      { num: 7, tag: "Step 3 · 16'", title: "Step 3: Stand Up & Repeat After Teacher!", sub: "Đứng lên đọc to 4 mẫu câu giới thiệu gia đình", type: "patterns", banner: "🧍 STAND UP! Say the Family Sentences Proudly!", cards: [{ svgKey: "fam_mother", label: "Pattern 1", text: "“This is my mother.”", bg: "#FCE7F3" }, { svgKey: "fam_father", label: "Pattern 2", text: "“He is my father.”", bg: "#E0F2FE" }, { svgKey: "fam_sister", label: "Pattern 3", text: "“She is my sister.”", bg: "#FEF9C3" }, { svgKey: "fam_baby", label: "Pattern 4", text: "“I love my family!”", bg: "#DCFCE7" }], bankTitle: "More Family Words:", bank: ["grandfather", "grandmother", "grandparents", "brother", "friend"], notes: "Thời lượng: 16 phút." },
      { num: 8, tag: "Step 4 · 7'", title: "Step 4: Plural Teaser & Full Sentences", sub: "Làm quen số nhiều danh từ gia đình & sửa câu cụt", type: "error_doctor", items: [{ wrong: "“Mother!”", right: "“This is my mother.”", explain: "Luôn nói đủ cả câu!" }, { wrong: "“Father is happy.” (chỉ tay vào mẹ)", right: "“She is happy.”", explain: "Mẹ là nữ dùng ‘She’, bố là nam dùng ‘He’!" }, { wrong: "“I have two sister.”", right: "“I have two sisters.”", explain: "2 chị/em gái thêm -s: sisters!" }], notes: "Thời lượng: 7 phút." },
      { num: 9, tag: "Wrap-up · 5'", title: "Wrap-up & Homework (Lesson 11)", sub: "Tổng kết 6 từ gia đình & chuẩn bị Lesson 12", type: "wrapup", takeaways: ["6 Words: mother, father, sister, brother, grandparents, baby", "Use ‘He’ for boys/men & ‘She’ for girls/women", "Speak in FULL sentences!"], hw: "Dán hoặc vẽ ảnh gia đình vào vở và ghi tên tiếng Anh từng thành viên.", nextTitle: "Lesson 12: Unit 3 Grammar & Common English pp. 23–38", nextPreview: "This is my… · He/She is… · How old is…? · Singular & Plural nouns!", notes: "Thời lượng: 5 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 12: UNIT 3 - GRAMMAR & COMMON ENGLISH PP. 23-38 (60 MINUTES)
  // ==========================================================================
  {
    id: 12,
    code: "Lesson 12",
    unitGroup: "Unit 3 – Family and friends",
    unit: "Unit 3 – Family and friends",
    title: "Lesson 12: Unit 3 – Grammar (He/She, How old is…?) & Common English pp. 23–38",
    subtitle: "This is my…, He/She is…, How old is…? + Danh từ số ít/nhiều Common English tr. 23–38",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Danh từ (Singular and Plural nouns) – Sách Common English từ trang 23–38",
    objectives: {
      knowledge: [
        "Dùng chính xác 'This is my…', 'He is… / She is…', và hỏi–đáp tuổi người khác: 'How old is your sister? – She is ten years old.'",
        "Nắm quy tắc Danh từ số ít & số nhiều theo sách Common English tr. 23–38 (+s, danh từ tận cùng -s/-x/-ch/-sh thêm -es như box ➔ boxes, phụ âm + y đổi thành -ies như baby ➔ babies).",
      ],
      skills: ["Phân biệt He/She nhanh, hỏi-đáp tuổi thành viên gia đình và biến đổi đúng danh từ số nhiều."],
      attitude: "Cẩn thận kiểm tra đuôi danh từ trước khi thêm -s, -es hoặc -ies.",
    },
    materials: ["Slide đồng bộ Lesson 12 (9 slides)", "Sách bổ trợ Common English tr. 23–38"],
    boardPlan: [
      "TRÁI (He vs She & How old is…?): He = Nam (father, brother) | She = Nữ (mother, sister) | How old is ___? ➔ He/She is ___.",
      "GIỮA (Common English tr. 23–38): +s (sisters, books) | +es (boxes, buses) | y ➔ ies (babies, families)",
      "PHẢI (Doctor Check): two babys ❌ ➔ two babies ✅ | She is my brother ❌ ➔ He is my brother ✅",
    ],
    anticipatedProblems: [
      { problem: "HS nhầm lẫn viết 'two babys' hoặc 'two familys'", solution: "Dạy mẹo vui: phụ âm + y (baby, family) bỏ y hóa phép thành -ies; nguyên âm + y (boy ➔ boys) giữ nguyên y + s!" },
      { problem: "Dùng lẫn lộn 'He' và 'She' khi nói nhanh", solution: "Luyện trò chơi đứng/ngồi nhanh với ảnh nam/nữ." },
    ],
    homework: "Hoàn thành bài tập trong sách Common English tr. 23–38 và viết 4 câu giới thiệu tên, tuổi của 2 người thân trong nhà.",
    stages: [
      { stage: "1. Warm-up: He or She Flash Game", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Chiếu hình các thành viên gia đình để HS hô thật nhanh 'HE!' hoặc 'SHE!' kèm câu 'This is my…'", studentActivity: "Phản xạ nhanh phân biệt He/She.", notes: "Làm nóng cho cấu trúc trọng tâm." },
      { stage: "2. Grammar 1: This is my…, He/She is…, How old is…?", minutes: 14, slides: "3–4", color: "#EA580C", teacherActivity: "Dạy cách chuyển từ 'How old are you?' (hỏi bạn) sang 'How old is he/she/your sister?' (hỏi người thứ 3). Thực hành hỏi–đáp về tuổi gia đình.", studentActivity: "Luyện cặp hỏi và trả lời tuổi thành viên gia đình.", notes: "CCQ: 'Do we say: How old is your brother? or How old are your brother?'" },
      { stage: "3. Grammar 2: Singular & Plural Nouns (Common English pp. 23–38)", minutes: 16, slides: "5–6", color: "#7C3AED", teacherActivity: "Dạy 3 nhóm quy tắc số nhiều trong Common English tr. 23–38: 1) Thêm -s (sisters, books); 2) Tận cùng s/x/ch/sh thêm -es (box ➔ boxes, bus ➔ buses); 3) Phụ âm + y ➔ -ies (baby ➔ babies, family ➔ families).", studentActivity: "Phân loại từ mẫu và làm bài tập biến đổi số nhiều.", notes: "Liên hệ so sánh với boy ➔ boys." },
      { stage: "4. Guided Practice: Quizzes & Grammar Doctor", minutes: 16, slides: "7–8", color: "#15803D", teacherActivity: "Cho HS làm Quiz chọn He/She/How old (8') và sửa lỗi Grammar Doctor với danh từ số nhiều Common English tr. 23–38 (8').", studentActivity: "Chọn đáp án tương tác và giải thích lý do sửa lỗi.", notes: "Khen thưởng đội đạt điểm tuyệt đối." },
      { stage: "5. Wrap-up & Homework", minutes: 8, slides: "9", color: "#475569", teacherActivity: "Tổng kết 2 điểm ngữ pháp trọng tâm và giao BTVN sách Common English tr. 23–38.", studentActivity: "Nhắc lại quy tắc -s/-es/-ies và ghi BTVN.", notes: "Tổng thời lượng: 6 + 14 + 16 + 16 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 3 – Grammar & Common English", sub: "Lesson 12: He/She, How old is…? & Plural Nouns pp. 23–38 (60 phút)", type: "cover", heroImg: "/assets/hero_u3_family.jpg", bullets: ["This is my… · He is… / She is… · How old is…?", "Danh từ Số ít & Số nhiều (Common English tr. 23–38)", "Quy tắc -s · -es (boxes) · -ies (babies)"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Quick Flash: HE or SHE?", sub: "Phân biệt nhanh đại từ nhân xưng cho từng thành viên", type: "interactive_quiz", mode: "choice", options: ["He", "She"], prompt: "Chọn He hoặc She:", items: [{ prompt: "1. My father ➔ ___ is tall.", answer: "He", full: "He is tall.", reason: "father = nam" }, { prompt: "2. My mother ➔ ___ is kind.", answer: "She", full: "She is kind.", reason: "mother = nữ" }, { prompt: "3. My sister Anna ➔ ___ is ten.", answer: "She", full: "She is ten.", reason: "sister = nữ" }, { prompt: "4. My brother Ben ➔ ___ is eight.", answer: "He", full: "He is eight.", reason: "brother = nam" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Grammar 1 · 14'", title: "Ask & Answer: How Old Is…?", sub: "Hỏi tuổi của người thân & bạn bè", type: "grammar_pairs", patterns: [{ q: "Who is this? (Anh/em trai)", a: "This is my brother. He is Ben." }, { q: "How old is your brother?", a: "He is eight years old." }, { q: "How old is your sister?", a: "She is ten years old." }, { q: "How old is your baby?", a: "He/She is one year old!" }], tip: "1 tuổi dùng ‘year’ (không có -s); từ 2 tuổi trở lên dùng ‘years’!", notes: "Thời lượng: 8 phút." },
      { num: 4, tag: "Grammar 1 · 14'", title: "Pair Mini-Talk: About My Family", sub: "Thực hành hỏi–đáp theo cặp về gia đình thật", type: "mingle", steps: ["Step 1: ‘Have you got a sister or brother?’", "Step 2: ‘What’s his/her name?’", "Step 3: ‘How old is he/she?’", "Step 4: Say ‘Thank you!’"], dialogue: ["A: Have you got a sister?", "B: Yes! Her name is Mai.", "A: How old is she?", "B: She is ten years old!"], notes: "Thời lượng: 6 phút." },
      { num: 5, tag: "Grammar 2 · 16'", title: "Common English pp. 23–38: Plural Nouns!", sub: "3 quy tắc biến đổi Danh từ Số ít sang Số nhiều", type: "grammar_visual", svgKey: "fam_baby", leftTitle: "RULE 1 (+s) & RULE 2 (+es)", leftBody: "+s: sister ➔ sisters, friend ➔ friends | +es (sau s, x, ch, sh): box ➔ boxes, bus ➔ buses", leftNote: "Nghe thấy âm cuối -x/-s/-ch/-sh nhớ thêm -es!", rightTitle: "RULE 3 (Phụ âm + y ➔ -ies)", rightBody: "baby ➔ babies  |  family ➔ families  (Còn nguyên âm + y: boy ➔ boys!)", rightNote: "Sách bổ trợ Common English – trang 23–38!", trapTitle: "So sánh nhanh 2 nhóm hay nhầm:", traps: [{ before: "1 baby (b + y)", after: "2 babies", why: "‘b’ là phụ âm ➔ bỏ y thêm -ies!", svgKey: "fam_baby" }, { before: "1 boy (o + y)", after: "2 boys", why: "‘o’ là nguyên âm ➔ giữ y thêm -s!", svgKey: "fam_brother" }], notes: "Thời lượng: 10 phút." },
      { num: 6, tag: "Grammar 2 · 16'", title: "Plural Drill: Change to Plural!", sub: "Biến đổi đúng các từ trong Common English tr. 23–38", type: "interactive_quiz", mode: "ex3", prompt: "Kiểm tra dạng số nhiều đúng:", items: [{ prompt: "1 sister ➔ 2 ___", full: "two sisters", reason: "+s" }, { prompt: "1 friend ➔ 3 ___", full: "three friends", reason: "+s" }, { prompt: "1 box ➔ 2 ___", full: "two boxes", reason: "tận cùng -x ➔ +es" }, { prompt: "1 bus ➔ 4 ___", full: "four buses", reason: "tận cùng -s ➔ +es" }, { prompt: "1 baby ➔ 2 ___", full: "two babies", reason: "phụ âm + y ➔ -ies" }, { prompt: "1 family ➔ 3 ___", full: "three families", reason: "phụ âm + y ➔ -ies" }, { prompt: "1 boy ➔ 2 ___", full: "two boys", reason: "nguyên âm o + y ➔ +s" }, { prompt: "1 child ➔ 2 ___ (bonus!)", full: "two children", reason: "bất quy tắc đặc biệt!" }], notes: "Thời lượng: 6 phút." },
      { num: 7, tag: "Practice · 16'", title: "Fill the Gap: He / She / is / are!", sub: "Chọn từ đúng để hoàn thành 4 câu Unit 3", type: "interactive_quiz", mode: "fill", prompt: "Điền vào chỗ trống:", items: [{ prompt: "1. This is my grandfather. ___ is 65.", full: "He", reason: "grandfather = nam", svgKey: "fam_grandparents" }, { prompt: "2. How old ___ your mother?", full: "is", reason: "chủ ngữ số ít ‘your mother’", svgKey: "fam_mother" }, { prompt: "3. There are two ___ in the room. (baby)", full: "babies", reason: "b + y ➔ babies", svgKey: "fam_baby" }, { prompt: "4. I have got two ___. (box)", full: "boxes", reason: "tận cùng x ➔ boxes", svgKey: "obj_bag" }], notes: "Thời lượng: 8 phút." },
      { num: 8, tag: "Practice · 16'", title: "Grammar Doctor: Common English pp. 23–38", sub: "Tìm và sửa 4 lỗi sai thường gặp", type: "error_doctor", items: [{ wrong: "I can see two babys.", right: "I can see two babies.", explain: "baby (phụ âm + y) ➔ babies" }, { wrong: "How old are your sister?", right: "How old is your sister?", explain: "1 chị/em gái dùng ‘is’!" }, { wrong: "Three boxs are on the table.", right: "Three boxes are on the table.", explain: "box tận cùng -x phải thêm -es!" }, { wrong: "This is my father. She is 38.", right: "This is my father. He is 38.", explain: "father là nam dùng ‘He’!" }], notes: "Thời lượng: 8 phút." },
      { num: 9, tag: "Wrap-up · 8'", title: "Wrap-up & Homework (Lesson 12)", sub: "Tổng kết He/She, How old is…? & Common English tr. 23–38", type: "wrapup", takeaways: ["This is my… | He/She is… | How old is…? (1 year vs 2+ years)", "Common English pp. 23–38: +s · +es (boxes) · -ies (babies)"], hw: "Hoàn thành bài tập trong sách Common English tr. 23–38 và viết 4 câu về tuổi của 2 người thân trong gia đình.", nextTitle: "Lesson 13: Unit 3 – 4 Integrated Skills", nextPreview: "Listening (family info) · Speaking · Reading · Writing!", notes: "Thời lượng: 8 phút." },
    ],
  },
];

module.exports = LESSONS_PART2;
