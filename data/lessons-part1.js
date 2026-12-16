"use strict";

const { PRESENTATION_RUBRIC } = require("./curriculum-meta");

const LESSONS_PART1 = [
  // ==========================================================================
  // LESSON 1: HELLO! (60 MINUTES)
  // ==========================================================================
  {
    id: 1,
    code: "Lesson 1",
    unitGroup: "Hello!",
    unit: "Hello!",
    title: "Lesson 1: Hello! – Xin chào & Làm quen lớp học",
    subtitle: "Names, Numbers 1–20, Alphabet A–Z, Colours & Classroom Objects",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Khởi động 4 kỹ năng & My Star ID Card",
    objectives: {
      knowledge: [
        "Nhận biết và phát âm chuẩn bảng chữ cái A–Z, số đếm 1–20, 8 màu sắc cơ bản (red, blue, yellow, green, orange, pink, black, white) và 6 đồ dùng học tập (book, pen, pencil, bag, ruler, desk).",
        "Nắm vững mẫu câu làm quen: 'My name is…', 'I’m…', 'How old are you? – I’m ___ years old.'",
      ],
      skills: [
        "Listening: Nghe và ghi đúng tên, tuổi, đồ vật và màu sắc từ 3 hội thoại chào hỏi ngắn.",
        "Speaking: Tự tin di chuyển phỏng vấn bạn mới và giới thiệu bản thân bằng câu đầy đủ.",
        "Reading & Writing: Đọc đánh vần nối từ/số và tự hoàn thành thẻ tên học viên 'My Star ID Card'.",
      ],
      attitude: "Hào hứng tham gia hoạt động tập thể, hình thành thói quen luôn nói thành câu đầy đủ ngay từ buổi đầu tiên.",
    },
    materials: [
      "Slide trình chiếu đồng bộ Lesson 1 (11 slides)",
      "Thẻ đồ dùng học tập & bảng màu sắc thực tế quanh lớp",
      "Phiếu 'My Star ID Card' cho mỗi học sinh",
      "Loa phát nhạc Hello Song & Alphabet Song",
    ],
    boardPlan: [
      "TRÁI (Vocabulary): Alphabet A–Z | Numbers 1–20 | 8 Colours | 6 Objects: book, pen, pencil, bag, ruler, desk",
      "GIỮA (Grammar Box): What’s your name? ➔ My name is ___ / I’m ___. | How old are you? ➔ I’m ___ years old.",
      "PHẢI (Scoreboard & Rule): Team Tiger ★ vs Team Panda ★ | Golden Rule: Always speak in FULL sentences!",
    ],
    anticipatedProblems: [
      { problem: "HS trả lời cụt lốc tên hoặc tuổi ('Minh!', 'Eight!')", solution: "GV gõ nhịp 4 phách để HS nói trọn câu: 'I’m – eight – years – old!'" },
      { problem: "Nhầm phát âm 13/15 hoặc các cặp chữ G/J, B/P", solution: "Chơi phản xạ 'Point & Slap' nhấn rõ âm cuối /n/ và /tiːn/." },
    ],
    homework: "1) Tô màu và hoàn thiện 'My Star ID Card'. 2) Tập nói to 3 câu giới thiệu bản thân trước gương ('Hello! My name is… I’m… years old. My bag is…').",
    stages: [
      { stage: "1. Warm-up & Class Rules", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Chào lớp bằng năng lượng tích cực, bật Hello Song (2'). Giới thiệu 3 quy tắc vàng ESmart-Learning (Eyes on teacher, Hands up, Full sentences!) và chia 2 đội thi đua sao.", studentActivity: "Vẫy tay chào GV, hát theo Hello Song và thực hành phản xạ '1-2-3 Eyes on me!'.", notes: "ICQ: 'When Teacher says 1-2-3 Eyes on me, what do you say?' ➔ '1-2 Eyes on you!'" },
      { stage: "2. Vocabulary: A–Z, 1–20, Colours & Objects", minutes: 14, slides: "3–5", color: "#EA580C", teacherActivity: "Ôn A–Z (nhấn G/J, B/P) & đếm 1–20 theo nhịp vỗ tay tăng dần (5'). Chơi 'Touch something red/blue!' ôn 8 màu (4'). Dạy 6 đồ dùng học tập bằng Listen–Point–Repeat (5').", studentActivity: "Đọc đồng thanh A–Z, đếm 1–20, chạm vào đồ vật đúng màu và chỉ vào sách/bút trên bàn.", notes: "CCQ: Giơ bút chì hỏi 'Is it a pen or a pencil?' ➔ 'It’s a pencil.'" },
      { stage: "3. Grammar & Speaking Mingle", minutes: 14, slides: "6–7", color: "#15803D", teacherActivity: "Dạy mẫu câu 'My name is… / I’m… / How old are you?' (5'). Làm mẫu với 1 HS, sau đó tổ chức 'Find 3 Friends Mingle' (6') và mời 4 HS lên bảng trình bày (3').", studentActivity: "Di chuyển phỏng vấn 3 người bạn bằng câu đầy đủ rồi đứng lên giới thiệu trước lớp.", notes: "Nhắc nhẹ nếu HS trả lời thiếu động từ: 'Full sentence, please!'" },
      { stage: "4. Skill 1 – Listening: Who Are They?", minutes: 7, slides: "8", color: "#1E3A8A", teacherActivity: "Đọc chậm rõ 3 đoạn Audio Script (Minh 8t blue bag; Lan 9t pink pencil; Tom 8t green book) 2 lần. Hướng dẫn HS nghe và kiểm tra đáp án trên màn hình.", studentActivity: "Nghe tập trung 2 lượt, điền Tên – Tuổi – Màu/Đồ vật và đọc lại câu trả lời.", notes: "Chỉ GV mới thấy Audio Script trước khi bấm mở đáp án cho HS." },
      { stage: "5. Skill 2 – Reading: Spell & Match", minutes: 7, slides: "9", color: "#7C3AED", teacherActivity: "Chiếu 4 câu đánh vần chữ cái & số đếm (B-O-O-K, 15, R-U-L-E-R, 20). Cho HS làm cá nhân 3', đổi vở kiểm tra và đọc to 4'.", studentActivity: "Đọc đánh vần và nối đúng từ/số, đọc to cả cụm đáp án.", notes: "Đáp án: 1. book, 2. fifteen, 3. ruler, 4. twenty." },
      { stage: "6. Skill 3 – Writing: My Star ID Card", minutes: 8, slides: "10", color: "#DB2777", teacherActivity: "Hướng dẫn viết thông tin cá nhân vào 'My Star ID Card' (Name, Age, Favourite colour, Classroom object). Đi quanh lớp sửa lỗi chính tả & viết hoa tên riêng.", studentActivity: "Viết hoàn chỉnh 4 câu vào thẻ ID Card và khoe với bạn bên cạnh.", notes: "Khích lệ HS trang trí ngôi sao lên góc thẻ." },
      { stage: "7. Wrap-up & Homework", minutes: 4, slides: "11", color: "#475569", teacherActivity: "Hỏi nhanh 2 HS trước khi kết thúc, tổng kết điểm sao 2 đội và giao BTVN.", studentActivity: "Đồng thanh 3 mẫu câu chào hỏi, nhận sao và ghi BTVN.", notes: "Tổng thời lượng: 6 + 14 + 14 + 7 + 7 + 8 + 4 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Hello! Welcome to Starter 1", sub: "ESmart-Learning · P2A Get Ready for Starters · Lesson 1 (60 phút)", type: "cover", heroImg: "/assets/hero_l1_classroom.jpg", bullets: ["Target: 8–9 tuổi | Pre A1 Starters Digital", "Names, Numbers 1–20, A–Z, Colours & Objects", "Golden Rule: Always speak in FULL sentences!"], notes: "Thời lượng: 2 phút. GV cười tươi chào lớp: 'Hello everyone! Welcome to ESmart-Learning English Starter 1!'" },
      { num: 2, tag: "Warm-up · 6'", title: "Let’s Sing & 3 Class Rules", sub: "Khởi động năng lượng & 3 quy tắc vàng lớp học", type: "rules", songBox: "Hello Song: 'Hello, hello, how are you? I’m good! I’m great! I’m wonderful!'", rules: [{ num: "Rule 1", title: "Eyes on Teacher", desc: "1-2-3 Eyes on me! ➔ 1-2 Eyes on you!", bg: "#E0F2FE", bd: "#0284C7" }, { num: "Rule 2", title: "Hands Up & Listen", desc: "Giơ tay đẹp khi muốn phát biểu", bg: "#FCE7F3", bd: "#DB2777" }, { num: "Rule 3", title: "Full Sentences!", desc: "Luôn nói đủ câu (không nói cộc lốc)", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 4 phút. Mở Hello Song và luyện phản xạ 1-2-3 Eyes on me!" },
      { num: 3, tag: "Vocabulary · 14'", title: "Alphabet A–Z & Numbers 1–20", sub: "5 nguyên âm được tô màu cam nổi bật (A-E-I-O-U)", type: "alphabet_numbers", notes: "Thời lượng: 5 phút. Đọc A–Z, lưu ý G/J, B/P. Đếm 1–20 theo nhịp vỗ tay to dần." },
      { num: 4, tag: "Vocabulary · 14'", title: "8 Rainbow Colours", sub: "Touch & Say: Chạm vào đồ vật cùng màu quanh lớp!", type: "colours", notes: "Thời lượng: 4 phút. Hô 'Touch something BLUE!' để cả lớp vận động nhẹ." },
      { num: 5, tag: "Vocabulary · 14'", title: "6 Classroom Objects", sub: "Listen, point to your desk, and repeat!", type: "flashcards", prompt: "Bấm thẻ để xem phiên âm IPA & câu mẫu đầy đủ:", items: [{ word: "book", ipa: "/bʊk/", vi: "quyển sách", svgKey: "obj_book", pattern: "It’s a blue book.", fact: "We read stories in a book!" }, { word: "pen", ipa: "/pen/", vi: "bút mực", svgKey: "obj_pen", pattern: "It’s a red pen.", fact: "Teachers write with a red pen." }, { word: "pencil", ipa: "/ˈpensl/", vi: "bút chì", svgKey: "obj_pencil", pattern: "It’s a yellow pencil.", fact: "You can erase pencil lines!" }, { word: "bag", ipa: "/bæɡ/", vi: "cặp sách", svgKey: "obj_bag", pattern: "It’s a green bag.", fact: "Put your books inside your bag." }, { word: "ruler", ipa: "/ˈruːlər/", vi: "thước kẻ", svgKey: "obj_ruler", pattern: "It’s a yellow ruler.", fact: "A ruler helps draw straight lines." }, { word: "desk", ipa: "/desk/", vi: "bàn học", svgKey: "obj_desk", pattern: "It’s an orange desk.", fact: "Sit nicely at your desk!" }], notes: "Thời lượng: 5 phút. CCQ: Giơ bút chì hỏi 'Is it a pen or a pencil?'" },
      { num: 6, tag: "Grammar · 14'", title: "Introduce Yourself!", sub: "Mẫu câu: My name is… / I’m… / How old are you?", type: "grammar_pairs", patterns: [{ q: "What’s your name?", a: "My name is Minh. / I’m Minh." }, { q: "How old are you?", a: "I’m eight years old." }, { q: "What colour is your bag?", a: "My bag is blue." }], tip: "Không trả lời 'Minh!' hay 'Eight!' — hãy nói trọn câu nhé!", notes: "Thời lượng: 6 phút. Gõ nhịp 4 phách để HS quen nhịp 'I’m – eight – years – old.'" },
      { num: 7, tag: "Speaking · 14'", title: "Pair & Mingle: Meet 3 Friends!", sub: "Đi quanh lớp phỏng vấn 3 người bạn mới", type: "mingle", steps: ["Step 1: Say ‘Hello! What’s your name?’", "Step 2: Ask ‘How old are you?’", "Step 3: Show 1 object: ‘Look! My ___ is ___.’", "Step 4: Say ‘Nice to meet you!’ and high-five!"], dialogue: ["A: Hello! What’s your name?", "B: My name is Lan. What’s your name?", "A: I’m Minh. How old are you?", "B: I’m eight years old.", "A: Look! My ruler is yellow.", "B: Nice to meet you!"], notes: "Thời lượng: 8 phút (6' mingle + 2' báo cáo trước lớp)." },
      { num: 8, tag: "Listening · 7'", title: "Listening: Who Are They?", sub: "Nghe giáo viên đọc 3 đoạn hội thoại và điền thông tin", type: "scene_listening", sceneKey: "l1_classroom_trio", items: [{ id: 1, target: "Audio 1 (Bag)", script: "Hello! My name is Minh. I’m eight years old. My bag is blue.", answer: "Minh · 8 years old · blue bag" }, { id: 2, target: "Audio 2 (Pencil)", script: "Hi! I’m Lan. I’m nine years old. Look! My pencil is pink.", answer: "Lan · 9 years old · pink pencil" }, { id: 3, target: "Audio 3 (Book)", script: "Hello! My name is Tom. I’m eight. I have a green book.", answer: "Tom · 8 years old · green book" }], notes: "Thời lượng: 7 phút. Đọc 2 lần, sau đó bấm Hiện đáp án cho HS kiểm tra." },
      { num: 9, tag: "Reading · 7'", title: "Reading: Spell & Match!", sub: "Đọc đánh vần chữ cái và số đếm để tìm từ đúng", type: "interactive_quiz", mode: "fill", prompt: "Đọc gợi ý và kiểm tra từ tương ứng:", items: [{ prompt: "1. B – O – O – K", full: "book", reason: "a blue book", svgKey: "obj_book" }, { prompt: "2. Number 15", full: "fifteen", reason: "10 + 5 = 15", svgKey: "obj_pen" }, { prompt: "3. R – U – L – E – R", full: "ruler", reason: "a yellow ruler", svgKey: "obj_ruler" }, { prompt: "4. Number 20", full: "twenty", reason: "after 19 is 20", svgKey: "obj_desk" }], notes: "Thời lượng: 7 phút. HS làm vào vở trước khi GV bấm hiện đáp án." },
      { num: 10, tag: "Writing · 8'", title: "Writing: My Star ID Card", sub: "Tự hoàn thành thẻ học viên Starter 1 của em", type: "writing_tasks", unscramble: [{ scrambled: "o – b – o – k", answer: "book", svgKey: "obj_book" }, { scrambled: "u – r – l – e – r", answer: "ruler", svgKey: "obj_ruler" }, { scrambled: "p – e – n – c – i – l", answer: "pencil", svgKey: "obj_pencil" }], countOrWrite: [{ prompt: "1. Hello! My name is ______________________.", answer: "My name is Minh." }, { prompt: "2. I’m _____________ years old.", answer: "I’m eight years old." }, { prompt: "3. My favourite colour is ________________.", answer: "My favourite colour is blue." }, { prompt: "4. Look! My __________ is __________.", answer: "Look! My bag is green." }], notes: "Thời lượng: 8 phút. Kiểm tra chính tả từng bàn." },
      { num: 11, tag: "Wrap-up · 4'", title: "Great Job Today! & Homework", sub: "Tổng kết Lesson 1 & Nhiệm vụ về nhà", type: "wrapup", takeaways: ["Alphabet A–Z & Numbers 1–20", "8 Colours & 6 Classroom Objects", "My name is… / I’m… / How old are you?"], hw: "Hoàn thiện trang trí My Star ID Card và luyện nói 3 câu giới thiệu bản thân trước gương.", nextTitle: "Lesson 2: Unit 1 – I love animals!", nextPreview: "9 farm animals: cat, dog, cow, duck, fish, bird, horse, goat, sheep", notes: "Thời lượng: 4 phút. Cộng sao 2 đội và khen ngợi lớp." },
    ],
  },

  // ==========================================================================
  // LESSON 2: UNIT 1 - ANIMAL VOCABULARY (60 MINUTES - COL F 4-STEP METHOD)
  // ==========================================================================
  {
    id: 2,
    code: "Lesson 2",
    unitGroup: "Unit 1 – I love animals",
    unit: "Unit 1 – I love animals",
    title: "Lesson 2: Unit 1 – Animal Vocabulary & Sentence Building",
    subtitle: "9 Farm Animals + Quy trình giảng dạy 4 bước chuẩn ESmart-Learning (Cột F)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Quy trình 4 bước Cột F (bestflashcard · Ghép câu · Đứng lên đọc · Exercise 3 teaser)",
    objectives: {
      knowledge: [
        "Thuộc nghĩa, phát âm và nhận diện 9 từ vựng động vật: cat, dog, cow, duck, fish, bird, horse, goat, sheep.",
        "Kết hợp màu sắc với tên động vật và sử dụng 4 mẫu câu chuẩn: 'It is a cat.', 'The cat is yellow.', 'It is a black bird.', 'I can see a brown horse.'",
        "Bước đầu nhận biết danh từ số ít – số nhiều (Exercise 3 extension).",
      ],
      skills: [
        "Thực hiện trọn vẹn quy trình 4 bước Cột F: Song/Facts/bestflashcard ➔ Hỏi-đáp 2 câu tách lẻ rồi ghép câu ➔ Đứng lên đọc lặp lại mẫu ➔ Mở rộng & luôn nói câu đầy đủ.",
      ],
      attitude: "Tự tin đứng dậy đọc lặp lại to rõ; tuân thủ nghiêm túc nguyên tắc nói đủ câu.",
    },
    materials: [
      "Slide đồng bộ Lesson 2 (11 slides)",
      "Mở web bestflashcard trên trình chiếu (Step 1)",
      "Audio tiếng kêu động vật & Phiếu mở rộng Exercise 3",
    ],
    boardPlan: [
      "TRÁI (9 Animals): cat, dog, cow, duck, fish, bird, horse, goat, sheep",
      "GIỮA (Step 2 Builder): What animal is this? + What color is the cat? ➔ This is a yellow cat.",
      "PHẢI (Step 3 Patterns): 1) It is a cat. | 2) The cat is yellow. | 3) It is a black bird. | 4) I can see a brown horse.",
    ],
    anticipatedProblems: [
      { problem: "HS đọc sót âm cuối /t/, /g/, /ʃ/ hoặc nhầm 'sheep' với 'ship'", solution: "GV kéo dài âm /iː/ ở 'sheep' và gõ tay theo âm cuối." },
      { problem: "HS trả lời cộc lốc ('Cat!', 'Yellow!')", solution: "Áp dụng Step 4: giơ 4 ngón tay đếm từ 'It – is – a – cat!' để HS luôn trả lời trọn câu." },
    ],
    homework: "Chép 9 từ vựng kèm tô màu đúng mẫu; quay video hoặc nói to 4 mẫu câu về 4 con vật yêu thích cho bố mẹ nghe.",
    stages: [
      { stage: "1. Step 1: Introduce Vocabulary (Song, Facts & bestflashcard)", minutes: 18, slides: "1–4", color: "#EA580C", teacherActivity: "Đúng Step 1 Cột F: Mở bài hát tiếng kêu động vật đoán chủ đề (4'). Liên hệ sự vật thực tế xung quanh ('Which animal gives us milk?'). Giới thiệu 9 từ + màu sắc qua flashcards & trang web bestflashcard (14').", studentActivity: "Hát, bắt chước tiếng kêu và cử chỉ 9 con vật; đọc đồng thanh – theo dãy – cá nhân trên bestflashcard/slide.", notes: "Chia 9 từ làm 2 cụm (5 từ + 4 từ) để HS 8–9 tuổi nhớ sâu ngay tại lớp." },
      { stage: "2. Step 2: Q&A & Sentence Building", minutes: 14, slides: "5–6", color: "#0284C7", teacherActivity: "Đúng Step 2 Cột F: Chiếu tranh hỏi Q1: 'What animal is this?' & Q2: 'What color is the cat?'. Hướng dẫn trả lời từng câu rồi ghép lại: 'This is a yellow cat.' Chia cặp luyện 4 con vật khác.", studentActivity: "Trả lời 2 câu tách lẻ rồi ghép thành câu hoàn chỉnh 'This is a [colour] [animal].' theo cặp.", notes: "CCQ: 'a cat yellow or a yellow cat?' ➔ Màu sắc đứng TRƯỚC!" },
      { stage: "3. Step 3: Stand Up & Practice Patterns", minutes: 16, slides: "7–8", color: "#15803D", teacherActivity: "Đúng Step 3 Cột F: GV làm mẫu chậm, rõ (có thể quay video mẫu nếu cần) 4 câu: 'It is a cat.', 'The cat is yellow.', 'It is a black bird.', 'I can see a brown horse.' Yêu cầu cả lớp ĐỨNG LÊN đọc lặp lại và thi thay thế từ mới.", studentActivity: "Đứng dậy ngay ngắn, đọc to đồng thanh 4 mẫu câu theo GV và thi đua theo nhóm bàn.", notes: "Chỉnh âm cuối /s/ trong 'horse' và /d/ trong 'bird'." },
      { stage: "4. Step 4: Extension (Ex 3 & Full Sentences)", minutes: 7, slides: "9–10", color: "#7C3AED", teacherActivity: "Đúng Step 4 Cột F: Giới thiệu Exercise 3 về danh từ số ít/số nhiều (1 cat ➔ 2 cats; hé lộ 2 fish / 3 sheep). Chốt quy tắc vàng: luôn nói ĐỦ CÂU qua thử thách sửa câu cụt.", studentActivity: "Quan sát số ít vs số nhiều và sửa các câu trả lời cụt thành câu đầy đủ.", notes: "Tạo bước đệm trực tiếp cho Lesson 3." },
      { stage: "5. Wrap-up & Homework", minutes: 5, slides: "11", color: "#475569", teacherActivity: "Chơi 'Flashcard Freeze' ôn cả 9 con vật, tổng kết sao và giao BTVN.", studentActivity: "Đọc nhanh 9 tên con vật + màu và ghi BTVN.", notes: "Tổng thời lượng: 18 + 14 + 16 + 7 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Step 1 · 18'", title: "Unit 1 – I Love Animals!", sub: "Lesson 2: Animal Vocabulary & 4-Step Method (60 phút)", type: "cover", heroImg: "/assets/hero_l2_farm.jpg", bullets: ["9 Animals: cat, dog, cow, duck, fish, bird, horse, goat, sheep", "Phương pháp 4 bước Cột F (bestflashcard · Ghép câu · Đứng lên đọc)", "Golden Rule: Always speak in FULL sentences!"], notes: "Thời lượng: 3 phút. Hỏi khởi động: 'What animals can you see on the farm?'" },
      { num: 2, tag: "Step 1 · 18'", title: "Step 1: Song, Facts Around Us & bestflashcard", sub: "Khởi động bằng tiếng kêu động vật và khám phá sự vật quanh em", type: "grammar_visual", svgKey: "animal_cat", leftTitle: "🎵 Animal Sounds Song", leftBody: "Meow (cat) · Woof (dog) · Moo (cow) · Quack (duck)", leftNote: "Nghe tiếng kêu, làm động tác và đoán tên con vật!", rightTitle: "💻 Facts & bestflashcard", rightBody: "Cows give milk · Fish live in water · Birds can fly · Sheep have wool", rightNote: "Mở web bestflashcard đọc chuẩn phát âm & màu sắc!", trapTitle: "4 bước chuẩn Cột F trong giáo án:", traps: [{ before: "Step 1", after: "Song + Facts + bestflashcard", why: "Giới thiệu từ vựng & màu", svgKey: "animal_cow" }, { before: "Step 2", after: "What animal? + What color?", why: "Ghép thành 'This is a yellow cat.'", svgKey: "animal_duck" }], notes: "Thời lượng: 5 phút. Cho HS đoán tiếng kêu trước khi mở flashcards." },
      { num: 3, tag: "Step 1 · 18'", title: "Step 1: Meet Farm Animals (Part 1)", sub: "cat · dog · cow · duck · fish (Click thẻ để lật)", type: "flashcards", prompt: "Đọc to từng con vật + màu sắc theo mẫu trên bestflashcard:", items: [{ word: "cat", ipa: "/kæt/", vi: "con mèo", svgKey: "animal_cat", pattern: "This is a yellow cat.", fact: "Cats say 'Meow!' and love sleeping." }, { word: "dog", ipa: "/dɒɡ/", vi: "con chó", svgKey: "animal_dog", pattern: "This is a brown dog.", fact: "Dogs say 'Woof!' and wag their tails." }, { word: "cow", ipa: "/kaʊ/", vi: "con bò sữa", svgKey: "animal_cow", pattern: "It is a black and white cow.", fact: "Cows say 'Moo!' and give us milk." }, { word: "duck", ipa: "/dʌk/", vi: "con vịt", svgKey: "animal_duck", pattern: "It is a yellow duck.", fact: "Ducks say 'Quack!' and swim in ponds." }, { word: "fish", ipa: "/fɪʃ/", vi: "con cá", svgKey: "animal_fish", pattern: "It is an orange fish.", fact: "Fish live in water. Plural: fish!" }], notes: "Thời lượng: 5 phút. Cho đọc đồng thanh, theo tổ và cá nhân." },
      { num: 4, tag: "Step 1 · 18'", title: "Step 1: Meet Farm Animals (Part 2)", sub: "bird · horse · goat · sheep (Click thẻ để lật)", type: "flashcards", prompt: "Luyện phát âm chuẩn âm cuối & kiểm tra nhanh màu sắc:", items: [{ word: "bird", ipa: "/bɜːd/", vi: "con chim", svgKey: "animal_bird", pattern: "It is a black bird.", fact: "Birds have wings and can fly!" }, { word: "horse", ipa: "/hɔːs/", vi: "con ngựa", svgKey: "animal_horse", pattern: "I can see a brown horse.", fact: "Horses can run very fast!" }, { word: "goat", ipa: "/ɡəʊt/", vi: "con dê", svgKey: "animal_goat", pattern: "It is a grey goat.", fact: "Goats have two horns and a beard." }, { word: "sheep", ipa: "/ʃiːp/", vi: "con cừu", svgKey: "animal_sheep", pattern: "I can see a white sheep.", fact: "Sheep have soft wool. Plural: sheep!" }], notes: "Thời lượng: 5 phút. Lưu ý phát âm dài hơi /ʃiːp/ ở 'sheep'." },
      { num: 5, tag: "Step 2 · 14'", title: "Step 2: Ask, Answer & Combine!", sub: "Từ 2 câu hỏi tách lẻ ➔ Ghép thành 1 câu hoàn chỉnh", type: "sentence_builder", svgKey: "animal_cat", q1: "What animal is this?", a1: "It is a cat.", q2: "What color is the cat?", a2: "The cat is yellow.", combined: "This is a yellow cat.", ruleHint: "Màu sắc luôn đứng TRƯỚC tên con vật: yellow + cat!", notes: "Thời lượng: 7 phút. Bấm từng bước 1-2-3 để HS nhìn thấy cách ghép ý." },
      { num: 6, tag: "Step 2 · 14'", title: "Step 2: Pair Practice – Build 4 Sentences", sub: "Luyện hỏi-đáp ghép câu theo cặp với 4 con vật", type: "grammar_pairs", patterns: [{ q: "Cow: What animal? / What colour?", a: "This is a black and white cow." }, { q: "Duck: What animal? / What colour?", a: "This is a yellow duck." }, { q: "Bird: What animal? / What colour?", a: "This is a black bird." }, { q: "Horse: What animal? / What colour?", a: "This is a brown horse." }], tip: "Bạn A hỏi 2 câu, bạn B trả lời rồi ghép thành 1 câu. Đổi vai sau 3 phút!", notes: "Thời lượng: 7 phút. Đi quanh lớp kiểm tra cặp." },
      { num: 7, tag: "Step 3 · 16'", title: "Step 3: Stand Up & Repeat After Teacher!", sub: "GV làm mẫu trước (có thể quay video) ➔ Cả lớp đứng lên đọc lặp lại", type: "patterns", banner: "🧍 EVERYONE STAND UP! Listen to Teacher & Repeat Loudly!", cards: [{ svgKey: "animal_cat", label: "Pattern 1", text: "“It is a cat.”", bg: "#E0F2FE" }, { svgKey: "animal_cat", label: "Pattern 2", text: "“The cat is yellow.”", bg: "#FEF9C3" }, { svgKey: "animal_bird", label: "Pattern 3", text: "“It is a black bird.”", bg: "#FCE7F3" }, { svgKey: "animal_horse", label: "Pattern 4", text: "“I can see a brown horse.”", bg: "#DCFCE7" }], bankTitle: "Swap & Speak Bank:", bank: ["brown dog", "black and white cow", "yellow duck", "orange fish", "grey goat", "white sheep"], notes: "Thời lượng: 9 phút. Bắt buộc cả lớp đứng dậy để tăng năng lượng và ghi nhớ." },
      { num: 8, tag: "Step 3 · 16'", title: "Step 3: Team Pattern Relay", sub: "Thay thế 5 con vật còn lại vào 4 mẫu câu chuẩn", type: "grammar_pairs", patterns: [{ q: "It is a / an _________.", a: "It is a yellow duck. / It is an orange fish." }, { q: "The _________ is _________.", a: "The dog is brown. / The goat is grey." }, { q: "I can see a [colour] _________.", a: "I can see a white sheep." }], tip: "Đội nào đọc đều, to và rõ âm cuối nhất sẽ nhận 2 sao!", notes: "Thời lượng: 7 phút." },
      { num: 9, tag: "Step 4 · 7'", title: "Step 4: Extension – Exercise 3 Teaser", sub: "Làm quen danh từ Số ít (1) và Số nhiều (2+)", type: "grammar_visual", svgKey: "animal_sheep", leftTitle: "Regular (+s)", leftBody: "1 cat ➔ 2 cats  |  1 cow ➔ 2 cows  |  1 horse ➔ 3 horses", leftNote: "Thêm -s khi có từ 2 con vật trở lên!", rightTitle: "Special Heroes (No -s)", rightBody: "1 fish ➔ 2 fish  |  1 sheep ➔ 3 sheep", rightNote: "Cất âm /s/ đi — fish & sheep giữ nguyên!", trapTitle: "Chuẩn bị trước Exercise 3 cho Lesson 3:", traps: [{ before: "1 dog", after: "2 dogs", why: "Thêm -s bình thường", svgKey: "animal_dog" }, { before: "1 sheep", after: "3 sheep", why: "Không thêm -s!", svgKey: "animal_sheep" }], notes: "Thời lượng: 4 phút." },
      { num: 10, tag: "Step 4 · 7'", title: "Golden Rule: Always Full Sentences!", sub: "Tuyệt đối không trả lời cụt hoặc thiếu thành phần", type: "error_doctor", items: [{ wrong: "“Dog!”", right: "“It is a brown dog.”", explain: "Luôn nói đủ chủ ngữ + động từ + mạo từ" }, { wrong: "“Yellow!”", right: "“The cat is yellow.”", explain: "Gắn màu sắc vào đúng con vật" }, { wrong: "“Black bird!”", right: "“I can see a black bird.”", explain: "Dùng mẫu câu 'I can see…' trọn vẹn" }], notes: "Thời lượng: 3 phút. GV nhấn nút Chữa bệnh cho từng câu cụt." },
      { num: 11, tag: "Wrap-up · 5'", title: "Wrap-up & Homework (Lesson 2)", sub: "Tổng kết 9 con vật & 4 mẫu câu vàng", type: "wrapup", takeaways: ["9 Farm Animals + Colours", "Combine: ‘This is a yellow cat.’", "4 Model Patterns + Always speak in FULL sentences!"], hw: "Chép 9 từ vựng + tô màu đúng mẫu; quay video hoặc đọc to 4 mẫu câu cho bố mẹ nghe.", nextTitle: "Lesson 3: Unit 1 – Grammar & Common English pp. 1–10", nextPreview: "When to say ‘a’ or ‘an’ & Exercise 3 Singular/Plural", notes: "Thời lượng: 5 phút. Trao sao đội thắng cuộc." },
    ],
  },

  // ==========================================================================
  // LESSON 3: UNIT 1 - GRAMMAR & COMMON ENGLISH PP. 1-10 (60 MINUTES)
  // ==========================================================================
  {
    id: 3,
    code: "Lesson 3",
    unitGroup: "Unit 1 – I love animals",
    unit: "Unit 1 – I love animals",
    title: "Lesson 3: Unit 1 – Grammar (a/an, Plural) & Common English pp. 1–10",
    subtitle: "It’s a/an…, Colours + Nouns, Singular/Plural & Bổ trợ Mạo từ Common English",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Mạo từ (When to say a or an) – Sách Common English từ trang 1–10",
    objectives: {
      knowledge: [
        "Phân biệt và sử dụng chính xác mạo từ 'a' (trước phụ âm) và 'an' (trước 5 nguyên âm A-E-I-O-U) theo sách bổ trợ Common English tr. 1–10.",
        "Áp dụng quy tắc 'a/an' khi có tính từ màu sắc đứng trước ('an orange fish' vs 'a yellow duck').",
        "Chuyển đổi thành thạo danh từ số ít sang số nhiều (+s) và ghi nhớ 2 ngoại lệ giữ nguyên (fish, sheep) qua Exercise 3.",
      ],
      skills: [
        "Phân loại nhanh từ vựng vào giỏ a/an, điền mạo từ vào câu đầy đủ và tự phát hiện – sửa lỗi ngữ pháp.",
      ],
      attitude: "Cẩn thận quan sát chữ cái ĐỨNG NGAY SAU khoảng trống trước khi chọn mạo từ.",
    },
    materials: [
      "Slide đồng bộ Lesson 3 (10 slides)",
      "Sách bổ trợ Common English (tr. 1–10: When to say a or an & Exercise 3)",
      "Đoàn tàu 5 nguyên âm Vowel Train (A-E-I-O-U)",
    ],
    boardPlan: [
      "TRÁI (Common English pp. 1–10): Vowel Train A-E-I-O-U ➔ AN | Phụ âm ➔ A",
      "GIỮA (Trap Rule): It’s + a/an + (colour) + animal (an orange fish vs a brown horse)",
      "PHẢI (Ex 3 Plural): 1 cat ➔ 2 cats (+s) | Ngoại lệ: 1 fish ➔ 2 fish | 1 sheep ➔ 3 sheep",
    ],
    anticipatedProblems: [
      { problem: "HS viết 'a orange fish' vì chỉ nhìn chữ 'fish' mà quên nhìn 'orange'", solution: "Yêu cầu HS khoanh chữ cái ĐỨNG NGAY SAU khoảng trống ('o' trong orange)." },
      { problem: "HS thêm -s thành 'two sheeps / fishs'", solution: "Thực hiện động tác 'Zip mouth!' khóa miệng không bật âm /s/ cho fish & sheep." },
    ],
    homework: "Hoàn thành bài tập còn lại trong Common English tr. 1–10 và viết 5 câu 'It’s a/an…' kèm tranh minh họa.",
    stages: [
      { stage: "1. Warm-up: Speed Say Full Sentences", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Chiếu 4 con vật yêu cầu HS nói thật nhanh trọn câu từ Lesson 2 ('It is a yellow cat.', 'It is an orange fish.').", studentActivity: "Giơ tay phản xạ nói cả câu đầy đủ để giành sao đầu giờ.", notes: "Củng cố thói quen Full Sentence." },
      { stage: "2. Grammar 1: When to say 'a' or 'an' (Common English pp. 1–10)", minutes: 12, slides: "3–4", color: "#EA580C", teacherActivity: "Chiếu Vowel Train A-E-I-O-U (mẹo UỂ OẢI). Giảng quy tắc sách Common English tr. 1–10 và nhấn mạnh bẫy tính từ màu sắc đứng trước ('an orange fish' vs 'a yellow cat').", studentActivity: "Đọc nhịp 5 toa tàu nguyên âm và lấy ngón tay chỉ chữ cái đứng ngay sau chỗ trống.", notes: "CCQ: 'In ___ orange fish, look at O or F?' ➔ 'O!'" },
      { stage: "3. Guided Practice: Sorting & Gap-fill (Common English Drills)", minutes: 16, slides: "5–6", color: "#15803D", teacherActivity: "Hoạt động 1 (8'): Interactive Sorting Race 8 cụm từ (a cat, an apple, an orange fish, a yellow duck, an elephant, an umbrella, an igloo, a brown horse). Hoạt động 2 (8'): Hoàn thành câu 'It’s a/an…' trích từ Common English tr. 1–10.", studentActivity: "Chọn a/an trực tiếp hoặc giơ thẻ A/AN, sau đó viết câu hoàn chỉnh vào vở và đọc to.", notes: "Bắt buộc HS giải thích lý do bằng chữ cái đầu." },
      { stage: "4. Grammar 2: Singular/Plural & Exercise 3", minutes: 16, slides: "7–8", color: "#7C3AED", teacherActivity: "Dạy quy tắc thêm -s (cats, dogs, cows, ducks, horses, goats, birds) và 2 ngoại lệ fish/sheep (6'). Làm trọn bảng Exercise 3 và đặt câu số nhiều kết hợp màu sắc (10').", studentActivity: "Đọc rõ âm cuối -s, làm động tác Zip mouth với fish/sheep và thi ghép câu số nhiều.", notes: "Nối tiếp Step 4 Extension ở Lesson 2." },
      { stage: "5. Grammar Doctor, Wrap-up & Homework", minutes: 10, slides: "9–10", color: "#475569", teacherActivity: "Chơi 'Grammar Doctor' sửa 4 câu lỗi kinh điển (6'), tổng kết bài & giao BTVN Common English tr. 1–10 (4').", studentActivity: "Xung phong chữa bệnh cho 4 câu sai, đọc to câu đúng và ghi BTVN.", notes: "Tổng thời lượng: 6 + 12 + 16 + 16 + 10 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 1 – Grammar & Common English", sub: "Lesson 3: It’s a/an…, Colours & Singular/Plural (60 phút)", type: "cover", heroImg: "/assets/hero_l3_park.jpg", bullets: ["Mạo từ: When to say ‘a’ or ‘an’ (Common English tr. 1–10)", "Bẫy màu sắc: an orange fish vs a brown horse", "Số nhiều Exercise 3: +s và ngoại lệ fish / sheep"], notes: "Thời lượng: 2 phút. Chiếu ảnh công viên và hỏi: 'What can you see in the park?'" },
      { num: 2, tag: "Warm-up · 6'", title: "Speed Say: Full Sentences!", sub: "Ôn nhanh 4 mẫu câu từ Lesson 2", type: "flashcards", prompt: "Nói thật nhanh cả câu đầy đủ khi GV chỉ vào từng hình:", items: [{ word: "yellow cat", ipa: "It is a yellow cat.", vi: "con mèo vàng", svgKey: "animal_cat", pattern: "It is a yellow cat.", fact: "Starts with y (consonant)" }, { word: "orange fish", ipa: "It is an orange fish.", vi: "con cá cam", svgKey: "animal_fish", pattern: "It is an orange fish.", fact: "Starts with o (vowel!)" }, { word: "black bird", ipa: "It is a black bird.", vi: "con chim đen", svgKey: "animal_bird", pattern: "It is a black bird.", fact: "Starts with b (consonant)" }, { word: "brown horse", ipa: "I can see a brown horse.", vi: "con ngựa nâu", svgKey: "animal_horse", pattern: "I can see a brown horse.", fact: "Starts with b (consonant)" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Grammar 1 · 12'", title: "Vowel Train: When to Say ‘a’ or ‘an’?", sub: "Sách bổ trợ Common English (trang 1–10)", type: "grammar_visual", svgKey: "vowel_train", leftTitle: "USE ‘AN’ BEFORE VOWELS (A-E-I-O-U)", leftBody: "an apple · an elephant · an igloo · an orange · an umbrella", leftNote: "Mẹo nhớ tiếng Việt: U – E – O – A – I (UỂ OẢI)", rightTitle: "USE ‘A’ BEFORE CONSONANTS", rightBody: "a cat · a dog · a cow · a duck · a bird · a horse · a goat · a sheep", rightNote: "Tất cả chữ cái còn lại dùng ‘a’!", trapTitle: "Bí quyết tránh bẫy Màu sắc + Động vật:", traps: [{ before: "a fish (f = phụ âm)", after: "an orange fish (o = nguyên âm!)", why: "Luôn nhìn chữ cái ĐỨNG NGAY SAU chỗ trống!", svgKey: "animal_fish" }, { before: "an animal (a = nguyên âm)", after: "a yellow cat (y = phụ âm!)", why: "Chữ ‘y’ trong yellow dùng ‘a’!", svgKey: "animal_cat" }], notes: "Thời lượng: 12 phút. GV giải thích kỹ 2 bẫy ở dưới." },
      { num: 4, tag: "Grammar 1 · 12'", title: "Spot the First Letter!", sub: "Nhìn chữ cái ngay sau chỗ trống trước khi chọn a hay an", type: "grammar_pairs", patterns: [{ q: "___ + apple", a: "an apple (‘a’ is a vowel!)" }, { q: "___ + orange fish", a: "an orange fish (‘o’ is a vowel!)" }, { q: "___ + yellow duck", a: "a yellow duck (‘y’ is a consonant!)" }, { q: "___ + brown horse", a: "a brown horse (‘b’ is a consonant!)" }], tip: "Quy tắc Common English tr. 1–10: Chỉ cần kiểm tra chữ cái ngay sau mạo từ!", notes: "Ôn nhanh 2' chuyển tiếp sang phần làm bài tập tương tác." },
      { num: 5, tag: "Practice · 16'", title: "Common English Drill: Sort ‘a’ or ‘an’!", sub: "Thử tài 8 cụm từ trích từ Common English tr. 1–10", type: "interactive_quiz", mode: "choice", options: ["a", "an"], prompt: "Bấm chọn ‘a’ hoặc ‘an’ cho từng cụm từ:", items: [{ prompt: "___ cat", answer: "a", full: "a cat", reason: "c = phụ âm" }, { prompt: "___ apple", answer: "an", full: "an apple", reason: "a = nguyên âm" }, { prompt: "___ orange fish", answer: "an", full: "an orange fish", reason: "o = nguyên âm đứng ngay sau!" }, { prompt: "___ yellow duck", answer: "a", full: "a yellow duck", reason: "y = phụ âm" }, { prompt: "___ elephant", answer: "an", full: "an elephant", reason: "e = nguyên âm" }, { prompt: "___ umbrella", answer: "an", full: "an umbrella", reason: "u = nguyên âm" }, { prompt: "___ igloo", answer: "an", full: "an igloo", reason: "i = nguyên âm" }, { prompt: "___ brown horse", answer: "a", full: "a brown horse", reason: "b = phụ âm" }], notes: "Thời lượng: 8 phút. Cho HS giơ tay chọn và đọc giải thích." },
      { num: 6, tag: "Practice · 16'", title: "Complete the Sentences: It’s a/an…", sub: "Viết vào vở và đọc to trọn câu", type: "interactive_quiz", mode: "fill", prompt: "Điền a / an vào chỗ trống:", items: [{ prompt: "1. It’s ___ orange fish.", full: "It’s an orange fish.", reason: "orange bắt đầu bằng o", svgKey: "animal_fish" }, { prompt: "2. It’s ___ brown dog.", full: "It’s a brown dog.", reason: "brown bắt đầu bằng b", svgKey: "animal_dog" }, { prompt: "3. It’s ___ yellow duck.", full: "It’s a yellow duck.", reason: "yellow bắt đầu bằng y", svgKey: "animal_duck" }, { prompt: "4. I can see ___ brown horse.", full: "I can see a brown horse.", reason: "brown bắt đầu bằng b", svgKey: "animal_horse" }], notes: "Thời lượng: 8 phút." },
      { num: 7, tag: "Grammar 2 · 16'", title: "Singular (1) vs. Plural (2+)", sub: "Quy tắc thêm -s và 2 siêu nhân đặc biệt: fish & sheep", type: "grammar_visual", svgKey: "animal_sheep", leftTitle: "REGULAR PLURALS: +s", leftBody: "1 cat ➔ 2 cats · 1 dog ➔ 3 dogs · cows · ducks · horses · goats · birds", leftNote: "Đọc rõ âm cuối /s/ hoặc /z/!", rightTitle: "SPECIAL HEROES: NO -s!", rightBody: "1 fish ➔ 2 fish (NOT fishes!)  |  1 sheep ➔ 3 sheep (NOT sheeps!)", rightNote: "🤐 Zip your mouth: NO /s/ sound!", trapTitle: "Ghép Số lượng + Màu sắc + Số nhiều:", traps: [{ before: "2 + black & white + cow", after: "I can see two black and white cows.", why: "Thêm -s vào cows", svgKey: "animal_cow" }, { before: "3 + white + sheep", after: "I can see three white sheep.", why: "sheep giữ nguyên!", svgKey: "animal_sheep" }], notes: "Thời lượng: 6 phút." },
      { num: 8, tag: "Grammar 2 · 16'", title: "Exercise 3: Count & Change to Plural!", sub: "Hoàn thành toàn bộ bảng chuyển đổi số nhiều Unit 1", type: "interactive_quiz", mode: "ex3", prompt: "Kiểm tra đáp án từng dòng trong Exercise 3:", items: [{ prompt: "a cat (×3)", full: "three cats", reason: "+s" }, { prompt: "a dog (×2)", full: "two dogs", reason: "+s" }, { prompt: "a cow (×2)", full: "two cows", reason: "+s" }, { prompt: "a duck (×4)", full: "four ducks", reason: "+s" }, { prompt: "a horse (×2)", full: "two horses", reason: "+s" }, { prompt: "a goat (×5)", full: "five goats", reason: "+s" }, { prompt: "a bird (×3)", full: "three birds", reason: "+s" }, { prompt: "a fish (×2)", full: "two fish", reason: "Giữ nguyên (NO -s)!" }, { prompt: "a sheep (×3)", full: "three sheep", reason: "Giữ nguyên (NO -s)!" }], notes: "Thời lượng: 10 phút." },
      { num: 9, tag: "Review · 10'", title: "Grammar Doctor: Fix the Mistakes!", sub: "Tìm và chữa bệnh cho 4 câu sai kinh điển", type: "error_doctor", items: [{ wrong: "It’s a orange fish.", right: "It’s an orange fish.", explain: "orange bắt đầu bằng nguyên âm ‘o’ ➔ dùng an" }, { wrong: "I can see two sheeps.", right: "I can see two sheep.", explain: "sheep giữ nguyên dạng số nhiều" }, { wrong: "It’s a yellow.", right: "It’s a yellow cat.", explain: "Phải có danh từ sau tính từ màu sắc" }, { wrong: "Three fishs are in the pond.", right: "Three fish are in the pond.", explain: "fish giữ nguyên dạng số nhiều" }], notes: "Thời lượng: 6 phút." },
      { num: 10, tag: "Wrap-up · 10'", title: "Wrap-up & Homework (Lesson 3)", sub: "Ghi nhớ mạo từ & số nhiều Unit 1", type: "wrapup", takeaways: ["AN + A/E/I/O/U | A + Phụ âm", "Luôn nhìn chữ cái ngay sau chỗ trống (an orange fish)", "Số nhiều +s | Ngoại lệ giữ nguyên: fish, sheep"], hw: "Hoàn thành phần còn lại trong Common English tr. 1–10 + viết 5 câu ‘It’s a/an…’ vào vở.", nextTitle: "Lesson 4: Unit 1 – 4 Integrated Skills", nextPreview: "Listening · Speaking · Reading (Yes/No) · Writing (Words & Numbers)", notes: "Thời lượng: 4 phút cuối." },
    ],
  },

  // ==========================================================================
  // LESSON 4: UNIT 1 - 4 INTEGRATED SKILLS (60 MINUTES)
  // ==========================================================================
  {
    id: 4,
    code: "Lesson 4",
    unitGroup: "Unit 1 – I love animals",
    unit: "Unit 1 – I love animals",
    title: "Lesson 4: Unit 1 – 4 Integrated Skills (Starters Format)",
    subtitle: "Listening (animal description) · Speaking · Reading (yes/no) · Writing (words & numbers)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Tranh Nông trại chuẩn số lượng (Pre A1 Starters Digital Format)",
    objectives: {
      knowledge: [
        "Tổng hợp từ vựng 9 con vật, màu sắc, số đếm và ngữ pháp a/an, số nhiều trong ngữ cảnh đề thi chuẩn Pre A1 Starters Digital.",
      ],
      skills: [
        "Listening: Nghe mô tả 4 khu vực trên tranh nông trại để xác định chính xác con vật, màu sắc và số lượng.",
        "Speaking: Thực hành hỏi–đáp theo cặp mô tả tranh chuẩn Starters.",
        "Reading: Đọc hiểu 6 nhận định và phân biệt chính xác YES / NO.",
        "Writing: Sắp xếp chữ cái thành từ đúng và viết số + danh từ số ít/nhiều.",
      ],
      attitude: "Bình tĩnh đếm kỹ từ trái sang phải, kiểm tra chính tả và hợp tác tốt với bạn.",
    },
    materials: [
      "Slide đồng bộ Lesson 4 (10 slides) có Tranh Nông trại chuẩn",
      "Phiếu bài tập 4 kỹ năng Lesson 4 & bút màu",
    ],
    boardPlan: [
      "GIỮA: Tranh Nông trại chuẩn (1 cat, 1 dog, 2 cows, 2 ducks, 1 fish, 1 bird, 1 horse, 1 goat, 3 sheep)",
      "TRÁI (Speaking): What animal is this? | What colour is it? | How many ___ can you see?",
      "PHẢI (Key Check): Reading: YES/NO | Writing: cat, dog, duck, fish, horse, sheep | 2 cows, 3 sheep...",
    ],
    anticipatedProblems: [
      { problem: "HS đếm vội dễ sót hoặc thêm -s vào sheep/fish", solution: "Dạy chiến thuật Starters: chỉ ngón tay đếm từ trái sang phải, gạch chân sheep/fish." },
      { problem: "Khi nói cặp, HS nói tắt 'Two cows!'", solution: "Bạn hỏi nhắc lại 'Full sentence, please!' ➔ 'I can see two cows.'" },
    ],
    homework: "Vẽ 1 bức tranh nhỏ gồm 2–3 con vật yêu thích (tô màu rõ) và ghi sẵn các từ khóa chuẩn bị cho buổi thuyết trình Lesson 5.",
    stages: [
      { stage: "1. Warm-up: Animal Riddles Game", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Đọc 3 câu đố tiếng Anh đơn giản để HS đoán tên con vật (duck, fish, sheep) bằng câu đầy đủ.", studentActivity: "Nghe gợi ý màu sắc/tiếng kêu/môi trường sống và đoán nhanh.", notes: "Khởi động kỹ năng nghe từ khóa." },
      { stage: "2. Skill 1 – Listening: Animal Description", minutes: 14, slides: "3–4", color: "#1E3A8A", teacherActivity: "Chiếu Tranh Nông trại chuẩn. Đọc chậm rõ 4 đoạn Audio Script mô tả 4 khu vực trên tranh (2 lần). Cho HS tick vào tranh và kiểm tra đáp án.", studentActivity: "Quan sát tranh, nghe kỹ 2 lần, đánh dấu con vật & số lượng rồi đọc lại câu trả lời.", notes: "Số lượng chuẩn: 1 yellow cat, 2 cows, 2 ducks + 1 fish, 1 black bird + 3 white sheep." },
      { stage: "3. Skill 2 – Speaking: Pair Farm Interview", minutes: 14, slides: "5–6", color: "#15803D", teacherActivity: "Làm mẫu hỏi–đáp theo 3 câu hỏi chuẩn Starters. Chia cặp thực hành 8', sau đó mời 3 cặp lên bảng trình diễn mô phỏng giám khảo Starters (6').", studentActivity: "Đóng vai A hỏi – B trả lời trọn câu theo tranh nông trại; 3 cặp lên trình diễn.", notes: "Tặng 2 sao cho cặp nói tự tin, đúng ngữ pháp." },
      { stage: "4. Skill 3 – Reading: Yes / No (6 câu)", minutes: 11, slides: "7–8", color: "#EA580C", teacherActivity: "Chiếu 6 câu định dạng Starters Part 2 cùng tranh nông trại. HS làm cá nhân 5', sau đó cùng chữa đáp án và sửa miệng 3 câu NO (6').", studentActivity: "Đếm kỹ từng con vật, viết/chọn YES hoặc NO và giải thích câu sai.", notes: "Đáp án: 1.YES, 2.NO (2 cows), 3.YES, 4.NO (black bird), 5.YES, 6.NO (1 horse)." },
      { stage: "5. Skill 4 – Writing: Unscramble & Count", minutes: 11, slides: "9", color: "#7C3AED", teacherActivity: "Cho HS giải 6 từ xáo trộn (5') và đếm viết words & numbers theo tranh nông trại (6'). Kiểm tra kỹ ngoại lệ sheep/fish.", studentActivity: "Viết vào phiếu cá nhân rồi lên bảng viết lại để kiểm tra chính tả.", notes: "Lưu ý: two cows, three sheep, two ducks, one horse, one fish." },
      { stage: "6. Prep for Lesson 5 & Homework", minutes: 4, slides: "10", color: "#475569", teacherActivity: "Hướng dẫn chi tiết cách vẽ tranh 2–3 con vật yêu thích chuẩn bị cho Presentation Day ở Lesson 5.", studentActivity: "Ghi nhớ mang tranh vẽ & bút màu vào buổi sau.", notes: "Tổng thời lượng: 6 + 14 + 14 + 11 + 11 + 4 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 1 – 4 Integrated Skills", sub: "Lesson 4: Listening · Speaking · Reading · Writing (60 phút)", type: "cover", heroImg: "/assets/hero_l2_farm.jpg", bullets: ["Listening: Animal description", "Speaking: Describe animals in pairs", "Reading (Yes/No) & Writing (Words & Numbers)"], notes: "Thời lượng: 2 phút. Giới thiệu 4 thử thách Starters hôm nay." },
      { num: 2, tag: "Warm-up · 6'", title: "Animal Riddles: Who Am I?", sub: "Nghe gợi ý và đoán tên con vật bằng câu đầy đủ", type: "riddles", items: [{ title: "Riddle 1", clue: "I am yellow. I can swim. I say ‘Quack, quack!’", answer: "It is a yellow duck!", svgKey: "animal_duck", bg: "#FEF9C3" }, { title: "Riddle 2", clue: "I am bright orange. I live in water. I have no legs!", answer: "It is an orange fish!", svgKey: "animal_fish", bg: "#E0F2FE" }, { title: "Riddle 3", clue: "I am soft and white. I say ‘Baa, baa!’", answer: "It is a white sheep!", svgKey: "animal_sheep", bg: "#DCFCE7" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Listening · 14'", title: "Listening: Look at the Farm & Tick!", sub: "Nghe giáo viên đọc 4 đoạn mô tả khu vực nông trại", type: "scene_listening", sceneKey: "farm_scene", items: [{ id: 1, target: "Next to the red barn", script: "Look next to the red barn! What animal is this? It is a yellow cat.", answer: "1 yellow cat" }, { id: 2, target: "On the left grass", script: "Look on the green grass on the left. How many cows can you see? I can see two black and white cows.", answer: "2 black-and-white cows" }, { id: 3, target: "In the blue pond", script: "Now look at the blue pond! There are two yellow ducks and one orange fish in the water.", answer: "2 yellow ducks + 1 orange fish" }, { id: 4, target: "Tree & right grass", script: "Look up in the big tree! I can see a black bird. And on the grass on the right, there are three white sheep!", answer: "1 black bird + 3 white sheep" }], notes: "Thời lượng: 9 phút. Đọc 2 lần chậm rõ trước khi bấm mở từng đáp án." },
      { num: 4, tag: "Listening · 14'", title: "Listening Spotlight: Say What You Heard!", sub: "Đọc lại 4 kết quả nghe thành câu hoàn chỉnh", type: "grammar_pairs", patterns: [{ q: "1. Next to the red barn", a: "There is a yellow cat next to the barn." }, { q: "2. On the left grass", a: "I can see two black and white cows." }, { q: "3. In the blue pond", a: "There are two yellow ducks and one orange fish." }, { q: "4. In the tree & right grass", a: "I can see a black bird and three white sheep." }], tip: "Kiểm tra lại bạn đã thêm -s cho cows/ducks và giữ nguyên fish/sheep chưa nhé!", notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Speaking · 14'", title: "Speaking: Describe the Farm in Pairs!", sub: "Hỏi – đáp theo 3 câu chuẩn Pre A1 Starters", type: "scene_speaking", sceneKey: "farm_scene", questions: [{ tag: "Question 1", q: "What animal is this?", a: "It is a [animal]." }, { tag: "Question 2", q: "What colour is it?", a: "It is [colour]. / The [animal] is [colour]." }, { tag: "Question 3", q: "How many ___ can you see?", a: "I can see [number] [animals]." }], roleA: ["Point to the yellow cat!", "What animal is this?", "How many sheep can you see?"], roleB: ["Here it is! This is a yellow cat.", "It is a brown horse. It is brown.", "I can see three white sheep!"], notes: "Thời lượng: 8 phút luyện cặp." },
      { num: 6, tag: "Speaking · 14'", title: "Speaking Spotlight: Mini Starters Interview", sub: "Mời các cặp lên bảng chỉ tranh hỏi – đáp trước lớp", type: "rehearsal_stage", stageBanner: "🎙️ MINI STARTERS SPEAKING STAGE", leftTitle: "Examiner Questions:", leftItems: ["1) Point to the brown dog!", "2) What colour is the bird?", "3) How many ducks can you see?", "4) What is your favourite animal here?"], rightTitle: "5-Star Answers:", rightItems: ["• Here it is! It’s next to the fence.", "• The bird on the tree is black.", "• I can see two yellow ducks.", "• My favourite animal is the brown horse!"], notes: "Thời lượng: 6 phút. Gọi 3 cặp tiêu biểu." },
      { num: 7, tag: "Reading · 11'", title: "Reading: Look and Read. Write YES or NO!", sub: "Định dạng Cambridge Starters Reading Part 2 (6 câu)", type: "scene_yesno", sceneKey: "farm_scene", items: [{ id: 1, stmt: "There is a yellow cat next to the barn.", answer: "yes", correction: "Đúng — 1 yellow cat sits next to the barn." }, { id: 2, stmt: "I can see three cows on the grass.", answer: "no", correction: "NO — There are TWO cows on the grass." }, { id: 3, stmt: "There is an orange fish in the pond.", answer: "yes", correction: "Đúng — 1 orange fish is in the pond." }, { id: 4, stmt: "The bird on the tree is yellow.", answer: "no", correction: "NO — The bird on the tree is BLACK." }, { id: 5, stmt: "There are three white sheep in the picture.", answer: "yes", correction: "Đúng — 3 white sheep on the right." }, { id: 6, stmt: "I can see two horses on the hill.", answer: "no", correction: "NO — There is ONE brown horse." }], notes: "Thời lượng: 6 phút làm + 5 phút sửa miệng câu NO (Slide 8 ôn lại)." },
      { num: 8, tag: "Reading · 11'", title: "Reading Check: Fix the ‘NO’ Sentences!", sub: "Đọc to câu đúng cho 3 nhận định sai", type: "error_doctor", items: [{ wrong: "I can see three cows on the grass.", right: "I can see two cows on the grass.", explain: "Đếm kỹ bên trái chỉ có 2 con bò sữa!" }, { wrong: "The bird on the tree is yellow.", right: "The bird on the tree is black.", explain: "Con chim đậu trên cành cây màu đen!" }, { wrong: "I can see two horses on the hill.", right: "I can see one brown horse on the hill.", explain: "Chỉ có 1 con ngựa nâu đang đứng!" }], notes: "Thời lượng: 5 phút (nằm trong 11' Reading)." },
      { num: 9, tag: "Writing · 11'", title: "Writing: Unscramble & Count (Words & Numbers)", sub: "Định dạng Starters Part 3 + Đếm số lượng trong tranh", type: "writing_tasks", sceneKey: "farm_scene", unscramble: [{ scrambled: "t – a – c", answer: "cat", svgKey: "animal_cat" }, { scrambled: "o – g – d", answer: "dog", svgKey: "animal_dog" }, { scrambled: "k – u – c – d", answer: "duck", svgKey: "animal_duck" }, { scrambled: "h – s – i – f", answer: "fish", svgKey: "animal_fish" }, { scrambled: "e – s – o – r – h", answer: "horse", svgKey: "animal_horse" }, { scrambled: "p – e – e – h – s", answer: "sheep", svgKey: "animal_sheep" }], countOrWrite: [{ prompt: "1. How many cows? ➔ _____ _____", answer: "two cows (2 cows)" }, { prompt: "2. How many sheep? ➔ _____ _____", answer: "three sheep (3 sheep)" }, { prompt: "3. How many ducks? ➔ _____ _____", answer: "two ducks (2 ducks)" }, { prompt: "4. How many horses? ➔ _____ _____", answer: "one horse (1 horse)" }, { prompt: "5. How many fish? ➔ _____ _____", answer: "one fish (1 fish)" }], notes: "Thời lượng: 11 phút. Cho HS làm vào vở/phiếu trước khi mở đáp án." },
      { num: 10, tag: "Wrap-up · 4'", title: "Ready for Lesson 5: Presentation Day!", sub: "Dặn dò chuẩn bị cho buổi thuyết trình tổng kết Unit 1", type: "wrapup", takeaways: ["Hoàn thành cả 4 kỹ năng chuẩn Cambridge Starters", "Nhớ đếm từ trái sang phải & kiểm tra sheep/fish"], hw: "Vẽ 1 bức tranh nhỏ 2–3 con vật yêu thích (tô màu đẹp) để buổi sau thuyết trình ‘My Favourite Animals’!", nextTitle: "Lesson 5: Presentation – My Favourite Animals", nextPreview: "Mini Star Stage & 12-Star Rubric!", notes: "Thời lượng: 4 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 5: UNIT 1 - PRESENTATION (60 MINUTES)
  // ==========================================================================
  {
    id: 5,
    code: "Lesson 5",
    unitGroup: "Unit 1 – I love animals",
    unit: "Unit 1 – I love animals",
    title: "Lesson 5: Unit 1 – Presentation: My Favourite Animals",
    subtitle: "Thuyết trình tổng hợp Hello! + Unit 1 & Chấm điểm Rubric 12 sao",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Khung bài nói 5 bước · Cue Card · Star Listener · Rubric 12 sao",
    objectives: {
      knowledge: [
        "Vận dụng trọn vẹn kiến thức Lessons 1–4: tự giới thiệu (Hello!), 9 động vật & màu sắc, mạo từ a/an và số ít/số nhiều.",
      ],
      skills: [
        "Trình bày bài thuyết trình 4–6 câu hoàn chỉnh (45 giây/HS) theo 5 bước rõ ràng trước lớp.",
        "Lắng nghe chủ động và đặt/trả lời câu hỏi về bài nói của bạn (Star Listener).",
      ],
      attitude: "Tự tin, mỉm cười, giao tiếp mắt tốt trên sân khấu mini và cổ vũ bạn bè.",
    },
    materials: [
      "Slide đồng bộ Lesson 5 (9 slides)",
      "Giấy A5/Cue Card & bút màu cho HS bổ sung tranh",
      "Bảng Rubric 12 sao & Sticker khen thưởng cuối Unit 1",
    ],
    boardPlan: [
      "TRÁI (5-Step Frame): 1) Greet | 2) Age | 3) Topic | 4) Describe 2–3 animals | 5) Thank you!",
      "GIỮA (4 Tips): Smile! | Loud Voice! | Point to Picture! | Full Sentences!",
      "PHẢI (Mini Star Stage): Danh sách HS & Sao ★ (Tối đa 12 ★)",
    ],
    anticipatedProblems: [
      { problem: "HS nhút nhát quên lời hoặc nhìn dí vào giấy", solution: "Cho cầm tranh chỉ vào con vật; GV đặt câu hỏi gợi ý nhẹ từ Step 2 ('What colour is it?')." },
      { problem: "Lớp đông khó đủ thời lượng cá nhân", solution: "Với 24' Stage time, mỗi bạn nói 45s (10–14 HS nói trọn vẹn; nếu >14 HS chia 8' nhóm bàn + 16' sân khấu chung)." },
    ],
    homework: "1) Dán tranh ở góc học tập và thuyết trình lại cho bố mẹ nghe. 2) Xem trước 8 từ Unit 2 – At home (sofa, table, bed, door, window, lamp, cupboard, clock).",
    stages: [
      { stage: "1. Warm-up & Voice Energizer", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Cho cả lớp đứng lên khởi động giọng nói theo 3 cấp độ âm lượng với câu 'Hello everyone! I love animals!' để giải tỏa tâm lý rụt rè.", studentActivity: "Đứng dậy luyện giọng 3 cấp độ và vỗ tay tạo khí thế ngày hội.", notes: "Tạo năng lượng tích cực ngay đầu giờ." },
      { stage: "2. Model Presentation & 4 Star Tips", minutes: 10, slides: "3–5", color: "#EA580C", teacherActivity: "Chiếu khung 5 bước (4'), GV làm mẫu bài nói 45 giây sinh động (3') và chốt 4 bí quyết 12-Star Speaker (3').", studentActivity: "Theo dõi GV làm mẫu và thực hành lắp thử tên/tuổi vào khung 5 bước.", notes: "CCQ: 'When you finish, what do you say?' ➔ 'Thank you for listening!'" },
      { stage: "3. Cue Card Prep & Pair Rehearsal", minutes: 12, slides: "6", color: "#7C3AED", teacherActivity: "Cho HS 6' ghi từ khóa lên Cue Card (cấm chép nguyên văn cả bài để tránh đọc vẹt) và 6' luyện cặp 2–3 lượt với bạn cùng bàn.", studentActivity: "Chuẩn bị từ khóa ngắn gọn và tập thuyết trình thử với bạn, nhận góp ý 👍.", notes: "GV kiểm tra nhanh lỗi a/an & sheep/fish trên Cue Card." },
      { stage: "4. ESmart-Learning Mini Star Stage & Peer Check", minutes: 24, slides: "7", color: "#15803D", teacherActivity: "Mời lần lượt từng HS lên sân khấu giơ tranh thuyết trình 45 giây/bạn. Sau mỗi bạn, hỏi lớp 1 câu Star Listener ('What animal does Minh like?'). GV chấm nhanh Rubric.", studentActivity: "Từng em tự tin lên trình bày 5 bước; cả lớp làm Star Listener lắng nghe và vỗ tay.", notes: "Ghi nhận 1 điểm khen cụ thể cho mỗi bạn." },
      { stage: "5. Rubric Feedback, I Can & Unit 2 Preview", minutes: 8, slides: "8–9", color: "#475569", teacherActivity: "Công bố sao theo Rubric 4 tiêu chí, trao sticker khen thưởng, hướng dẫn tự tích I Can Checklist và hé lộ Unit 2 – At home.", studentActivity: "Nhận sao, tự đánh giá 4 mục tiêu Unit 1 và ghi BTVN.", notes: "Tổng thời lượng: 6 + 10 + 12 + 24 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 1 – Presentation Day!", sub: "Lesson 5: My Favourite Animals (60 phút)", type: "cover", heroImg: "/assets/hero_l5_presentation.jpg", bullets: ["Tỏa sáng trên sân khấu mini ESmart-Learning!", "Kết hợp Hello! + Unit 1 – I love animals", "Chinh phục danh hiệu 12-Star Speaker!"], notes: "Thời lượng: 2 phút. Khen ngợi hành trình Unit 1 của cả lớp." },
      { num: 2, tag: "Warm-up · 6'", title: "Speaker Warm-up: Wake Up Your Voice!", sub: "Luyện âm lượng 3 cấp độ trước giờ lên sân khấu", type: "voice_warmup", levels: [{ label: "Level 1: Whisper 🤫", text: "“Hello everyone! I love animals.”", bg: "#E0F2FE", bd: "#0284C7" }, { label: "Level 2: Friendly 😊", text: "“Hello everyone! I love animals.”", bg: "#FEF9C3", bd: "#EA580C" }, { label: "Level 3: 12-STAR SPEAKER! 🌟", text: "“HELLO EVERYONE! I LOVE ANIMALS!”", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Model · 10'", title: "5-Step Presentation Frame", sub: "Khung bài thuyết trình kết hợp Lesson 1 & Unit 1", type: "speech_frame", defaultVars: { name: "Minh", age: "eight", item1: "a yellow cat", item2: "two white sheep" }, frame: [{ step: "1. Greet", template: "Hello everyone! My name is ______.", example: "Hello everyone! My name is Minh." }, { step: "2. Age", template: "I’m ______ years old.", example: "I’m eight years old." }, { step: "3. Topic", template: "Today I want to talk about my favourite animals.", example: "Today I want to talk about my favourite animals." }, { step: "4. Describe", template: "Look! This is a/an [colour] [animal]. I can see [number] [animals].", example: "Look! This is a yellow cat. I can see two white sheep!" }, { step: "5. End", template: "I love animals! Thank you for listening!", example: "I love animals! Thank you for listening!" }], notes: "Thời lượng: 4 phút. GV có thể gõ thử tên 1 bạn HS vào ô mẫu." },
      { num: 4, tag: "Model · 10'", title: "Teacher’s Model Presentation", sub: "Nghe giáo viên làm mẫu bài nói 45 giây chuẩn xác", type: "model_talk", heroImg: "/assets/hero_l5_presentation.jpg", label: "🎤 TEACHER’S MODEL TALK", lines: ["“Hello everyone! My name is Minh. I’m eight years old.", "Today I want to talk about my favourite animals.", "Look! This is a yellow cat. The cat is cute.", "It is an orange fish, and I can see two white sheep!", "I love animals! Thank you for listening!”"], notes: "Thời lượng: 3 phút." },
      { num: 5, tag: "Model · 10'", title: "4 Tips for a 12-Star Speaker!", sub: "Bí quyết đạt điểm tối đa cả 4 tiêu chí", type: "tips_grid", cards: [{ title: "Tip 1: Smile! 😊", desc: "Look at your friends and smile brightly.", bg: "#FEF9C3", bd: "#EA580C" }, { title: "Tip 2: Loud & Clear! 🔊", desc: "Speak loud enough so everyone can hear.", bg: "#E0F2FE", bd: "#0284C7" }, { title: "Tip 3: Point to Picture! 👉", desc: "Show and point to each animal as you talk.", bg: "#DCFCE7", bd: "#15803D" }, { title: "Tip 4: Full Sentences! ⭐", desc: "Always use a/an, colour + animal, and -s!", bg: "#FCE7F3", bd: "#DB2777" }], notes: "Thời lượng: 3 phút." },
      { num: 6, tag: "Prep & Pair · 12'", title: "Cue Card Prep & Pair Rehearsal", sub: "6 phút ghi từ khóa + 6 phút tập nói theo cặp", type: "rehearsal_stage", stageBanner: "📝 KEYWORDS ONLY — NO FULL PARAGRAPHS!", leftTitle: "My Cue Card (6'):", leftItems: ["• Name: ________  |  Age: ____", "• Animal 1: [colour] + [animal]", "• Animal 2: [number] + [colour] + [animals]", "⚠️ Không chép cả đoạn để đọc vẹt!"], rightTitle: "Pair Rehearsal (6'):", rightItems: ["1) Hold up your animal picture.", "2) Practise all 5 steps loudly (2–3x).", "3) Partner checks: ✓ a/an  ✓ colours  ✓ full sentences!"], notes: "Thời lượng: 12 phút." },
      { num: 7, tag: "Present · 24'", title: "ESmart-Learning Mini Star Stage & Star Listener", sub: "Mỗi bạn tỏa sáng 45 giây — Cả lớp làm khán giả 5 sao!", type: "rehearsal_stage", stageBanner: "🌟 ESmart-Learning MINI STAR STAGE · SHOWTIME! 🌟", leftTitle: "Speaker Checklist:", leftItems: ["1. Greet & Age", "2. Show Animals & Colours", "3. Thank Class loudly!"], rightTitle: "Star Listener Missions:", rightItems: ["👀 Eyes on your friend", "👂 Catch 2 details (Animal + Colour)", "👏 Big clap when your friend finishes!"], notes: "Thời lượng: 24 phút. Cho từng HS lên trình bày." },
      { num: 8, tag: "Feedback · 8'", title: "Unit 1 Presentation Rubric (12 Stars)", sub: "Chấm điểm 4 tiêu chí & Trao sao khen thưởng", type: "rubric_interactive", rubric: PRESENTATION_RUBRIC, notes: "Thời lượng: 5 phút. GV bấm chọn mức sao minh họa ngay trên bảng." },
      { num: 9, tag: "Wrap-up · 8'", title: "I Can Do It! & Next Stop: Unit 2", sub: "Tổng kết Unit 1 & Chuẩn bị Unit 2 – At home", type: "wrapup", takeaways: ["I can introduce my name & age in full sentences.", "I can name 9 farm animals & use a/an + plural nouns.", "I can present ‘My Favourite Animals’ proudly!"], hw: "Thuyết trình lại tranh cho bố mẹ nghe và xem trước 8 từ Unit 2 – At home (sofa, table, bed, door, window, lamp, cupboard, clock).", nextTitle: "Lesson 6: Unit 2 – At home!", nextPreview: "sofa · table · bed · door · window · lamp · cupboard · clock", notes: "Thời lượng: 3 phút cuối." },
    ],
  },

  // ==========================================================================
  // LESSON 6: UNIT 2 - AT HOME VOCABULARY (60 MINUTES)
  // ==========================================================================
  {
    id: 6,
    code: "Lesson 6",
    unitGroup: "Unit 2 – At home",
    unit: "Unit 2 – At home",
    title: "Lesson 6: Unit 2 – At Home: Vocabulary & Sentence Building",
    subtitle: "sofa, table, bed, door, window, lamp, cupboard, clock + Quy trình 4 bước",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Áp dụng quy trình 4 bước Cột F cho chủ đề Đồ đạc trong nhà",
    objectives: {
      knowledge: [
        "Nhận diện, phát âm và ghi nhớ nghĩa 8 từ vựng Unit 2: sofa, table, bed, door, window, lamp, cupboard, clock.",
        "Kết hợp tính từ màu sắc và kích thước (big/small) mô tả đồ đạc bằng câu hoàn chỉnh ('This is a green sofa.', 'The clock is round.').",
      ],
      skills: [
        "Nghe chỉ đồ vật, trả lời 2 câu hỏi tách lẻ rồi ghép câu, đứng lên đọc mẫu đồng thanh.",
      ],
      attitude: "Liên hệ quan sát ngôi nhà thân yêu của mình và nói trọn vẹn cả câu.",
    },
    materials: [
      "Slide đồng bộ Lesson 6 (9 slides)",
      "Flashcards 8 đồ đạc trong nhà + web bestflashcard",
      "Bài hát 'In My House Song'",
    ],
    boardPlan: [
      "TRÁI (8 Home Objects): sofa, table, bed, door, window, lamp, cupboard, clock",
      "GIỮA (Step 2 Builder): What is this? + What colour is it? ➔ This is a green sofa.",
      "PHẢI (Step 3 Patterns): It is a lamp. | The lamp is orange. | I can see a big wooden door.",
    ],
    anticipatedProblems: [
      { problem: "HS đọc sai từ 'cupboard' thành /kʌp-bɔːd/ (phát âm thừa chữ p)", solution: "Nhấn mạnh chữ 'p' câm: đọc chuẩn /ˈkʌbəd/ ('cúp-bợt') theo nhịp vỗ tay 2 âm tiết." },
      { problem: "Nhầm âm cuối /k/ của 'clock' và /d/ của 'bed'", solution: "Luyện đọc chậm kéo dài âm cuối và cho cả lớp đứng dậy đồng thanh." },
    ],
    homework: "Vẽ sơ đồ phòng ngủ/phòng khách của em và dán nhãn tiếng Anh cho ít nhất 5 đồ vật trong 8 từ đã học.",
    stages: [
      { stage: "1. Step 1: Intro Vocabulary (Song, Facts & bestflashcard)", minutes: 18, slides: "1–4", color: "#EA580C", teacherActivity: "Bật bài hát 'In My House' đoán đồ vật (3'). Liên hệ thực tế căn phòng lớp học ('Point to the door! Point to the window!'). Dạy 8 từ Unit 2 qua flashcards & bestflashcard (15').", studentActivity: "Chỉ vào cửa ra vào, cửa sổ thật trong lớp; đọc to 8 từ vựng theo 2 cụm (4 từ + 4 từ).", notes: "Đặc biệt sửa phát âm 'cupboard' /ˈkʌbəd/." },
      { stage: "2. Step 2: Q&A & Sentence Building", minutes: 14, slides: "5–6", color: "#0284C7", teacherActivity: "Chiếu tranh ghế sofa xanh, hỏi Q1: 'What is this?' & Q2: 'What colour is the sofa?' ➔ ghép: 'This is a green sofa.' Cho luyện theo cặp với table, bed, lamp, clock.", studentActivity: "Trả lời từng câu rồi ghép câu đầy đủ theo cặp.", notes: "Màu sắc luôn đứng trước danh từ đồ vật." },
      { stage: "3. Step 3: Stand Up & Repeat Patterns", minutes: 16, slides: "7", color: "#15803D", teacherActivity: "GV làm mẫu 4 mẫu câu về đồ vật trong nhà, sau đó yêu cầu cả lớp ĐỨNG LÊN đọc lặp lại rõ ràng và thi thay thế từ mới.", studentActivity: "Đứng dậy đọc to 4 mẫu câu theo GV và thi đua theo tổ.", notes: "Giúp HS phản xạ trôi chảy trước khi học giới từ vị trí ở Lesson 7." },
      { stage: "4. Step 4: Extension & Full Sentences", minutes: 7, slides: "8", color: "#7C3AED", teacherActivity: "Giới thiệu thêm số nhiều đồ vật (1 lamp ➔ 2 lamps, 1 clock ➔ 2 clocks) và sửa câu trả lời cụt ('Sofa!' ➔ 'It is a green sofa.').", studentActivity: "Thực hành chuyển số nhiều và sửa câu trả lời thiếu chủ ngữ.", notes: "Chuẩn bị ngữ liệu cho 'There is / There are' ở Lesson 7." },
      { stage: "5. Wrap-up & Homework", minutes: 5, slides: "9", color: "#475569", teacherActivity: "Chơi 'Touch & Say' nhanh với tranh phòng khách, cộng sao và giao BTVN.", studentActivity: "Chỉ nhanh đồ vật trên tranh nói trọn câu và ghi BTVN.", notes: "Tổng thời lượng: 18 + 14 + 16 + 7 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Step 1 · 18'", title: "Unit 2 – At Home!", sub: "Lesson 6: Household Vocabulary & Sentence Building (60 phút)", type: "cover", heroImg: "/assets/hero_u2_home.jpg", bullets: ["8 Words: sofa, table, bed, door, window, lamp, cupboard, clock", "Áp dụng quy trình 4 bước ESmart-Learning (Facts – Ghép câu – Đứng lên đọc)", "Golden Rule: Always speak in FULL sentences!"], notes: "Thời lượng: 3 phút. Chiếu ảnh phòng khách ấm cúng và hỏi HS thích đồ vật nào nhất." },
      { num: 2, tag: "Step 1 · 18'", title: "Look Around Us! Real Things in Class", sub: "Liên hệ đồ vật thật & Khởi động bài hát In My House", type: "grammar_visual", svgKey: "home_door", leftTitle: "In Our Classroom Now:", leftBody: "Look! There is a door, a window, a clock, and tables!", leftNote: "HS chỉ tay vào cửa ra vào, cửa sổ, đồng hồ thật trong lớp!", rightTitle: "At Home In Your Bedroom:", rightBody: "You sleep on a bed, sit on a sofa, turn on a lamp, and open a cupboard!", rightNote: "Đọc trên bestflashcard và bắt chước hành động từng từ!", trapTitle: "Chú ý phát âm đặc biệt:", traps: [{ before: "cup + board", after: "cupboard /ˈkʌbəd/", why: "Chữ ‘p’ là âm câm — đọc là ‘cúp-bợt’!", svgKey: "home_cupboard" }, { before: "c-l-o-c-k", after: "clock /klɒk/", why: "Bật rõ âm /k/ ở cuối từ!", svgKey: "home_clock" }], notes: "Thời lượng: 5 phút." },
      { num: 3, tag: "Step 1 · 18'", title: "Home Words Part 1 (Click thẻ để lật)", sub: "sofa · table · bed · door", type: "flashcards", prompt: "Đọc to từ vựng, màu sắc và câu mẫu:", items: [{ word: "sofa", ipa: "/ˈsəʊfə/", vi: "ghế sô-pha", svgKey: "home_sofa", pattern: "This is a green sofa.", fact: "We sit and watch TV on a sofa." }, { word: "table", ipa: "/ˈteɪbl/", vi: "cái bàn", svgKey: "home_table", pattern: "It is a brown table.", fact: "Put your books or food on the table." }, { word: "bed", ipa: "/bed/", vi: "cái giường", svgKey: "home_bed", pattern: "This is a blue bed.", fact: "We sleep on our soft bed at night." }, { word: "door", ipa: "/dɔːr/", vi: "cửa ra vào", svgKey: "home_door", pattern: "It is a wooden door.", fact: "Open and close the door gently!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Step 1 · 18'", title: "Home Words Part 2 (Click thẻ để lật)", sub: "window · lamp · cupboard · clock", type: "flashcards", prompt: "Luyện phát âm chuẩn (chú ý từ cupboard):", items: [{ word: "window", ipa: "/ˈwɪndəʊ/", vi: "cửa sổ", svgKey: "home_window", pattern: "I can see a big window.", fact: "Sunshine comes through the window." }, { word: "lamp", ipa: "/læmp/", vi: "đèn bàn", svgKey: "home_lamp", pattern: "It is an orange lamp.", fact: "Use a lamp when you read at night!" }, { word: "cupboard", ipa: "/ˈkʌbəd/", vi: "tủ đựng đồ", svgKey: "home_cupboard", pattern: "It is a big cupboard.", fact: "Keep toys and books inside the cupboard." }, { word: "clock", ipa: "/klɒk/", vi: "đồng hồ treo tường", svgKey: "home_clock", pattern: "The clock is white.", fact: "A clock tells us the time!" }], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Step 2 · 14'", title: "Step 2: Ask, Answer & Combine!", sub: "Hỏi 2 câu tách lẻ ➔ Ghép câu hoàn chỉnh", type: "sentence_builder", svgKey: "home_sofa", q1: "What is this?", a1: "It is a sofa.", q2: "What colour is the sofa?", a2: "The sofa is green.", combined: "This is a green sofa.", ruleHint: "Nhớ đặt màu sắc TRƯỚC danh từ: an orange lamp, a blue bed!", notes: "Thời lượng: 7 phút." },
      { num: 6, tag: "Step 2 · 14'", title: "Step 2: Pair Practice – Describe 4 Things", sub: "Luyện cặp với table, bed, lamp, clock", type: "grammar_pairs", patterns: [{ q: "Lamp: What is it? What colour?", a: "This is an orange lamp." }, { q: "Bed: What is it? What colour?", a: "This is a blue bed." }, { q: "Table: What is it? What colour?", a: "This is a brown table." }, { q: "Clock: What is it? What colour?", a: "This is a white clock." }], tip: "Chú ý ‘an orange lamp’ dùng ‘an’ vì orange bắt đầu bằng nguyên âm o!", notes: "Thời lượng: 7 phút." },
      { num: 7, tag: "Step 3 · 16'", title: "Step 3: Stand Up & Repeat Patterns!", sub: "Cả lớp đứng lên đọc đồng thanh theo mẫu giáo viên", type: "patterns", banner: "🧍 STAND UP! Say the Home Patterns Loud & Clear!", cards: [{ svgKey: "home_sofa", label: "Pattern 1", text: "“It is a green sofa.”", bg: "#DCFCE7" }, { svgKey: "home_lamp", label: "Pattern 2", text: "“It is an orange lamp.”", bg: "#FFEDD5" }, { svgKey: "home_bed", label: "Pattern 3", text: "“The bed is blue.”", bg: "#E0F2FE" }, { svgKey: "home_clock", label: "Pattern 4", text: "“I can see a white clock.”", bg: "#FEF9C3" }], bankTitle: "Swap More Items:", bank: ["brown table", "big cupboard", "sunny window", "wooden door"], notes: "Thời lượng: 16 phút." },
      { num: 8, tag: "Step 4 · 7'", title: "Step 4: Plural Check & Full Sentences", sub: "Số nhiều (+s) và sửa câu trả lời cụt", type: "error_doctor", items: [{ wrong: "“Sofa!”", right: "“It is a green sofa.”", explain: "Luôn nói đầy đủ cả câu!" }, { wrong: "“Two lamp.”", right: "“I can see two lamps.”", explain: "2 cái đèn cần thêm -s: lamps!" }, { wrong: "“It is a orange lamp.”", right: "“It is an orange lamp.”", explain: "‘orange’ bắt đầu bằng nguyên âm o ➔ an!" }], notes: "Thời lượng: 7 phút." },
      { num: 9, tag: "Wrap-up · 5'", title: "Wrap-up & Homework (Lesson 6)", sub: "Tổng kết 8 từ đồ đạc trong nhà", type: "wrapup", takeaways: ["8 Home words: sofa, table, bed, door, window, lamp, cupboard, clock", "Pronunciation hero: cupboard /ˈkʌbəd/", "Combine colour + object & speak in FULL sentences"], hw: "Vẽ sơ đồ căn phòng của em và viết tên tiếng Anh cho ít nhất 5 đồ vật.", nextTitle: "Lesson 7: Unit 2 – Grammar (Where is…? & Prepositions)", nextPreview: "There is/are · in / on / under / next to / between · Common English tr. 11–22", notes: "Thời lượng: 5 phút." },
    ],
  },
];

module.exports = LESSONS_PART1;
