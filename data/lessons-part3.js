"use strict";

const { PRESENTATION_RUBRIC } = require("./curriculum-meta");

const LESSONS_PART3 = [
  // ==========================================================================
  // LESSON 13: UNIT 3 - 4 SKILLS (60 MINUTES)
  // ==========================================================================
  {
    id: 13,
    code: "Lesson 13",
    unitGroup: "Unit 3 – Family and friends",
    unit: "Unit 3 – Family and friends",
    title: "Lesson 13: Unit 3 – 4 Integrated Skills (Family Info & Descriptions)",
    subtitle: "Listening (family info) · Speaking (introduce family) · Reading (picture match) · Writing (short descriptions)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Tranh Gia đình chuẩn số liệu tuổi (Ben 8, Anna 10, Baby Lily 1, Mum 36, Dad 38, Grandpa 65)",
    objectives: {
      knowledge: ["Tổng hợp từ vựng gia đình, He/She, How old is…? và danh từ số nhiều trong 4 kỹ năng chuẩn Starters."],
      skills: [
        "Listening: Nghe thông tin tên, tuổi, quan hệ gia đình.",
        "Speaking: Giới thiệu gia đình qua tranh bằng câu đầy đủ.",
        "Reading: Đọc mô tả nối đúng thành viên / phân biệt Yes-No.",
        "Writing: Viết đoạn mô tả ngắn (3–4 câu) về 1 người thân.",
      ],
      attitude: "Lắng nghe kỹ thông tin về tên, tuổi (1 vs nhiều năm) và tự tin giới thiệu người thân.",
    },
    materials: ["Slide đồng bộ Lesson 13 (9 slides)", "Phiếu 4 kỹ năng Unit 3"],
    boardPlan: [
      "GIỮA: Tranh Gia đình (Grandpa 65 · Grandma 63 · Dad 38 · Mum 36 · Anna 10 · Ben 8 · Baby Lily 1)",
      "TRÁI (Speaking): Who is this? | How old is he/she?",
      "PHẢI (Writing Frame): This is my ___. He/She is ___ years old. He/She is ___.",
    ],
    anticipatedProblems: [
      { problem: "HS nhầm 'one years old' khi nói về em bé 1 tuổi", solution: "Nhắc 1 tuổi không có -s: 'Baby Lily is one year old.'" },
    ],
    homework: "Chuẩn bị cho Lesson 14 (Presentation): Dán/vẽ ảnh gia đình và chuẩn bị từ khóa về 3 thành viên (tên, tuổi, tính cách/sở thích).",
    stages: [
      { stage: "1. Warm-up: Family Age Guess", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Đọc 3 câu đố về thành viên trong tranh Gia đình để HS đoán nhanh tên & tuổi.", studentActivity: "Đoán nhanh bằng câu đầy đủ ('He is Ben. He is eight years old!').", notes: "Ôn lại số đếm 1–20 kết hợp tuổi." },
      { stage: "2. Skill 1 – Listening: Family Info", minutes: 14, slides: "3–4", color: "#1E3A8A", teacherActivity: "Chiếu Tranh Gia đình chuẩn. Đọc chậm 2 lần 4 đoạn mô tả tên, tuổi, đặc điểm. HS nghe và kiểm tra đáp án.", studentActivity: "Nghe tập trung, nối/ghi đúng tên và tuổi từng người.", notes: "Audio Script ẩn với HS cho tới khi GV mở." },
      { stage: "3. Skill 2 – Speaking: Introduce Family in Pairs", minutes: 14, slides: "5–6", color: "#15803D", teacherActivity: "Chia cặp đóng vai chỉ tranh gia đình hỏi 'Who is this? How old is he/she?', sau đó mời 3 cặp lên trình diễn.", studentActivity: "Thực hành nói theo cặp và trước lớp bằng câu đầy đủ.", notes: "Chú ý phát âm /ð/ ở mother, father, brother." },
      { stage: "4. Skill 3 – Reading: Picture Match & YES/NO", minutes: 11, slides: "7", color: "#EA580C", teacherActivity: "HS đọc 6 câu đối chiếu Tranh Gia đình chuẩn, chọn YES/NO và sửa miệng các câu sai.", studentActivity: "Đọc kỹ tuổi và vai vế trước khi chọn YES/NO.", notes: "Đáp án: 1.YES, 2.NO (Ben is 8), 3.YES, 4.NO (Baby Lily is 1), 5.YES, 6.NO (Grandpa is 65)." },
      { stage: "5. Skill 4 – Writing: Unscramble & Short Descriptions", minutes: 11, slides: "8", color: "#7C3AED", teacherActivity: "HS giải 4 từ xáo trộn và viết 3–4 câu ngắn mô tả 1 thành viên gia đình theo khung chuẩn.", studentActivity: "Viết sạch đẹp vào phiếu/vở và đọc to cho bạn nghe.", notes: "Kiểm tra He/She & year/years." },
      { stage: "6. Prep Lesson 14 & Homework", minutes: 4, slides: "9", color: "#475569", teacherActivity: "Giao nhiệm vụ chuẩn bị ảnh/tranh gia đình cho buổi thuyết trình Lesson 14.", studentActivity: "Ghi nhớ BTVN.", notes: "Tổng thời lượng: 6 + 14 + 14 + 11 + 11 + 4 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 3 – 4 Integrated Skills", sub: "Lesson 13: Listening · Speaking · Reading · Writing (60 phút)", type: "cover", heroImg: "/assets/hero_u3_family.jpg", bullets: ["Listening: Family info (names & ages)", "Speaking: Introduce your family members", "Reading (Picture Match) & Writing (Short Descriptions)"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Family Riddles: Who Am I?", sub: "Nghe gợi ý đoán nhanh thành viên gia đình", type: "riddles", items: [{ title: "Riddle 1", clue: "I am a boy. I am eight years old. I like football!", answer: "He is brother Ben (8)!", svgKey: "fam_brother", bg: "#E0F2FE" }, { title: "Riddle 2", clue: "I am a girl. I am ten years old. I have long hair!", answer: "She is sister Anna (10)!", svgKey: "fam_sister", bg: "#FCE7F3" }, { title: "Riddle 3", clue: "I am very small! I am only one year old!", answer: "She is baby Lily (1)!", svgKey: "fam_baby", bg: "#FEF9C3" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Listening · 14'", title: "Listening: Meet Ben’s Family!", sub: "Nghe giáo viên đọc 4 đoạn giới thiệu tên & tuổi", type: "scene_listening", sceneKey: "family_scene", items: [{ id: 1, target: "Ben (Brother)", script: "Hi! My name is Ben. I am eight years old. I have a happy family!", answer: "Ben · 8 years old" }, { id: 2, target: "Anna (Sister)", script: "This is my sister Anna. She is ten years old. She is very kind.", answer: "Anna · 10 years old" }, { id: 3, target: "Baby Lily", script: "Look at the cute baby! Her name is Lily. She is one year old.", answer: "Baby Lily · 1 year old" }, { id: 4, target: "Mum & Dad", script: "This is my mother, 36, and my father, 38. And my grandfather is 65!", answer: "Mum 36 · Dad 38 · Grandpa 65" }], notes: "Thời lượng: 9 phút." },
      { num: 4, tag: "Listening · 14'", title: "Listening Check: Introduce Each Person!", sub: "Nói trọn câu giới thiệu thông tin bạn vừa nghe", type: "grammar_pairs", patterns: [{ q: "Who is the boy?", a: "This is Ben. He is eight years old." }, { q: "Who is the big sister?", a: "This is Anna. She is ten years old." }, { q: "Who is the baby?", a: "This is baby Lily. She is one year old." }, { q: "Who is the old man?", a: "This is grandfather. He is sixty-five." }], tip: "Kiểm tra lại cách dùng ‘He’ và ‘She’!", notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Speaking · 14'", title: "Speaking: Ask & Answer About Family!", sub: "Thực hành theo cặp với Tranh Gia đình chuẩn", type: "scene_speaking", sceneKey: "family_scene", questions: [{ tag: "Q1", q: "Who is this?", a: "This is [Ben’s mother / sister / grandfather]." }, { tag: "Q2", q: "How old is he / she?", a: "He / She is [number] years old." }, { tag: "Q3", q: "How many people are in the family?", a: "There are seven people (including two grandparents)!" }], roleA: ["Who is this?", "How old is Anna?", "How old is baby Lily?"], roleB: ["This is Ben’s father.", "She is ten years old.", "She is one year old!"], notes: "Thời lượng: 8 phút." },
      { num: 6, tag: "Speaking · 14'", title: "Speaking Spotlight: Family Interview", sub: "Mời các cặp giới thiệu gia đình trước lớp", type: "rehearsal_stage", stageBanner: "🎙️ FAMILY INTERVIEW SPOTLIGHT", leftTitle: "Examiner Prompts:", leftItems: ["• Point to the mother!", "• How old is Ben?", "• Have you got a sister or brother?"], rightTitle: "Full-Sentence Answers:", rightItems: ["• Here she is! This is Ben’s mother.", "• He is eight years old.", "• Yes, I have! / No, I haven’t."], notes: "Thời lượng: 6 phút." },
      { num: 7, tag: "Reading · 11'", title: "Reading: Look at the Family Picture. YES or NO!", sub: "Đọc kỹ thông tin tên, tuổi & vai vế trên tranh", type: "scene_yesno", sceneKey: "family_scene", items: [{ id: 1, stmt: "There is a baby in the family.", answer: "yes", correction: "YES — Có 1 em bé (Baby Lily, 1 tuổi)." }, { id: 2, stmt: "Ben is ten years old.", answer: "no", correction: "NO — Ben is EIGHT (8) years old. Anna is 10." }, { id: 3, stmt: "There are two grandparents in the picture.", answer: "yes", correction: "YES — Có cả ông (65) và bà (63)." }, { id: 4, stmt: "The baby is five years old.", answer: "no", correction: "NO — Baby Lily is ONE (1) year old." }, { id: 5, stmt: "Anna is Ben’s sister.", answer: "yes", correction: "YES — Anna (10) là chị gái của Ben." }, { id: 6, stmt: "Grandfather is thirty-eight years old.", answer: "no", correction: "NO — Father is 38; Grandfather is 65!" }], notes: "Thời lượng: 11 phút." },
      { num: 8, tag: "Writing · 11'", title: "Writing: Unscramble & Short Family Bio", sub: "Sắp xếp từ và viết mô tả ngắn về người thân", type: "writing_tasks", sceneKey: "family_scene", unscramble: [{ scrambled: "m – o – t – e – h – r", answer: "mother", svgKey: "fam_mother" }, { scrambled: "f – a – h – t – e – r", answer: "father", svgKey: "fam_father" }, { scrambled: "s – i – t – e – r – s", answer: "sister", svgKey: "fam_sister" }, { scrambled: "b – a – y – b", answer: "baby", svgKey: "fam_baby" }], countOrWrite: [{ prompt: "1. This is my __________. (mẹ)", answer: "This is my mother." }, { prompt: "2. She is __________ years old. (36)", answer: "She is thirty-six years old." }, { prompt: "3. This is my __________. He is 8.", answer: "This is my brother. He is 8." }], notes: "Thời lượng: 11 phút." },
      { num: 9, tag: "Wrap-up · 4'", title: "Ready for Lesson 14: My Lovely Family!", sub: "Chuẩn bị cho ngày thuyết trình Unit 3", type: "wrapup", takeaways: ["Hoàn thành cả 4 kỹ năng Unit 3 – Family and friends", "Phân biệt rõ He/She và 1 year vs 2+ years"], hw: "Chuẩn bị ảnh hoặc tranh vẽ gia đình gồm 3+ thành viên (kèm tên và tuổi) để buổi sau thuyết trình ‘My Lovely Family’!", nextTitle: "Lesson 14: Unit 3 Presentation – My Lovely Family", nextPreview: "Thuyết trình giới thiệu gia đình yêu thương!", notes: "Thời lượng: 4 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 14: UNIT 3 - PRESENTATION (60 MINUTES)
  // ==========================================================================
  {
    id: 14,
    code: "Lesson 14",
    unitGroup: "Unit 3 – Family and friends",
    unit: "Unit 3 – Family and friends",
    title: "Lesson 14: Unit 3 – Presentation: My Lovely Family",
    subtitle: "Thuyết trình giới thiệu Gia đình (Tên, tuổi, số thành viên & câu đầy đủ)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Khung bài nói 5 bước · Cue Card · Rubric 12 sao",
    objectives: {
      knowledge: ["Vận dụng từ vựng gia đình, đại từ He/She, This is my… và cấu trúc tuổi để giới thiệu 3+ thành viên gia đình."],
      skills: ["Nói mạch lạc 45 giây trước lớp; lắng nghe tên/tuổi người thân trong bài của bạn."],
      attitude: "Thể hiện tình cảm yêu thương gia đình và lắng nghe tôn trọng bạn bè.",
    },
    materials: ["Slide đồng bộ Lesson 14 (8 slides)", "Ảnh/Tranh gia đình & Cue Card", "Bảng Rubric 12 sao"],
    boardPlan: ["TRÁI: 5-Step Family Frame", "GIỮA: He/She & Age Reminder (1 year vs 2+ years)", "PHẢI: Mini Star Stage Scoreboard"],
    anticipatedProblems: [
      { problem: "HS nhầm 'He' và 'She' khi đổi từ bố sang mẹ", solution: "Nhắc nhanh trước khi lên bảng: Father/Brother = He, Mother/Sister = She." },
    ],
    homework: "Ôn lại bài thuyết trình cho gia đình nghe và xem trước 7 từ vựng đồ ăn cho Lesson 15 (Unit 4: banana, apple, mango, rice, bread, beans, fish).",
    stages: [
      { stage: "1. Warm-up & Family Cheer", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Luyện giọng 3 cấp độ với câu 'I love my family! They are wonderful!'", studentActivity: "Đứng dậy khởi động giọng nói và vỗ tay.", notes: "Tạo không khí ấm áp, tự tin." },
      { stage: "2. Model Talk & 5-Step Frame", minutes: 10, slides: "3–4", color: "#EA580C", teacherActivity: "Chiếu khung 5 bước và GV nói mẫu bài giới thiệu 3–4 thành viên gia đình trong 45 giây.", studentActivity: "Quan sát mẫu và điền thử thông tin gia đình mình.", notes: "Nhấn mạnh câu kết 'I love my family!'" },
      { stage: "3. Cue Card Prep & Pair Rehearsal", minutes: 12, slides: "5", color: "#7C3AED", teacherActivity: "HS viết từ khóa tên & tuổi của 3 người thân lên Cue Card (6') rồi luyện nói theo cặp (6').", studentActivity: "Thực hành nói 2 lượt với bạn bên cạnh.", notes: "GV kiểm tra nhanh lỗi He/She." },
      { stage: "4. ESmart-Learning Mini Star Stage & Peer Check", minutes: 24, slides: "6", color: "#15803D", teacherActivity: "Mời từng HS lên sân khấu giới thiệu gia đình mình (45s/bạn). Hỏi lại lớp: 'How many people are in Hoa’s family?'. Chấm Rubric.", studentActivity: "Thuyết trình tự tin và làm Star Listener cổ vũ bạn.", notes: "Ghi nhận sao cho từng HS." },
      { stage: "5. Rubric Feedback & Unit 4 Preview", minutes: 8, slides: "7–8", color: "#475569", teacherActivity: "Tổng kết sao Rubric, tích I Can Unit 3 và hé lộ Unit 4 – Food.", studentActivity: "Nhận sao và ghi BTVN.", notes: "Tổng thời lượng: 6 + 10 + 12 + 24 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 3 – Presentation Day!", sub: "Lesson 14: My Lovely Family (60 phút)", type: "cover", heroImg: "/assets/hero_u3_family.jpg", bullets: ["Tự hào giới thiệu gia đình của em bằng tiếng Anh!", "Sử dụng đúng This is my… / He-She is… / Age", "Chinh phục 12-Star Speaker Unit 3!"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Voice Warm-up: Family Cheer!", sub: "Luyện giọng to – rõ – truyền cảm", type: "voice_warmup", levels: [{ label: "Whisper 🤫", text: "“This is my lovely family.”", bg: "#E0F2FE", bd: "#0284C7" }, { label: "Friendly 😊", text: "“There are four people in my family!”", bg: "#FEF9C3", bd: "#EA580C" }, { label: "12-STAR SPEAKER! 🌟", text: "“I LOVE MY FAMILY SO MUCH!”", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Model · 10'", title: "5-Step ‘My Lovely Family’ Frame", sub: "Khung thuyết trình chuẩn Unit 3", type: "speech_frame", defaultVars: { name: "Nam", age: "eight", item1: "my mother (36) and my father (38)", item2: "my little sister (5)" }, frame: [{ step: "1. Greet", template: "Hello everyone! My name is ___. I’m ___ years old.", example: "Hello everyone! My name is Nam. I’m eight years old." }, { step: "2. Count", template: "There are [number] people in my family.", example: "There are four people in my family." }, { step: "3. Parents", template: "This is my mother/father. She/He is ___ years old.", example: "This is my mother. She is 36. This is my father. He is 38." }, { step: "4. Siblings", template: "And this is my sister/brother/baby. She/He is ___.", example: "And this is my little sister. She is 5 years old!" }, { step: "5. End", template: "I love my family! Thank you for listening!", example: "I love my family! Thank you for listening!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Model · 10'", title: "Teacher’s Model Family Talk", sub: "Nghe giáo viên làm mẫu giới thiệu tranh gia đình", type: "model_talk", heroImg: "/assets/hero_u3_family.jpg", label: "🎤 TEACHER’S MODEL TALK", lines: ["“Hello everyone! My name is Nam. I’m eight years old.", "Today I want to talk about my lovely family. There are four people in my family.", "Look! This is my mother. She is 36 years old and very kind.", "This is my father. He is 38 years old. And this is my little sister. She is five!", "I love my family! Thank you for listening!”"], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Prep & Pair · 12'", title: "Cue Card Prep & Pair Rehearsal", sub: "6 phút ghi từ khóa + 6 phút luyện tập theo cặp", type: "rehearsal_stage", stageBanner: "📝 CHECK ‘HE’ & ‘SHE’ ON YOUR CUE CARD!", leftTitle: "My Family Cue Card (6'):", leftItems: ["• Total people: _____", "• Person 1: [Mother/Father] – Age ___", "• Person 2: [Sister/Brother/Baby] – Age ___", "⚠️ Chỉ ghi tên & tuổi (từ khóa)!"], rightTitle: "Pair Rehearsal (6'):", rightItems: ["1) Point to each person in your picture.", "2) Practise all 5 steps clearly (2x).", "3) Partner checks: ✓ He/She  ✓ years old!"], notes: "Thời lượng: 12 phút." },
      { num: 6, tag: "Present · 24'", title: "ESmart-Learning Mini Star Stage: My Lovely Family!", sub: "Từng bạn tự tin giới thiệu gia đình — Cả lớp cổ vũ!", type: "rehearsal_stage", stageBanner: "🌟 MINI STAR STAGE · MY LOVELY FAMILY 🌟", leftTitle: "Speaker Checklist:", leftItems: ["• Smile & look at your friends", "• Point to each family member", "• Speak in FULL sentences!"], rightTitle: "Star Listener Check:", rightItems: ["• How many people are in your friend’s family?", "• How old is their brother/sister?", "• Clap loudly when finished!"], notes: "Thời lượng: 24 phút." },
      { num: 7, tag: "Feedback · 8'", title: "Unit 3 Presentation Rubric (12 Stars)", sub: "Chấm điểm 4 tiêu chí & Trao sao khen thưởng", type: "rubric_interactive", rubric: PRESENTATION_RUBRIC, notes: "Thời lượng: 5 phút." },
      { num: 8, tag: "Wrap-up · 8'", title: "Unit 3 Complete! Next: Unit 4 – Food!", sub: "Chuẩn bị bước vào thế giới ẩm thực ngon lành", type: "wrapup", takeaways: ["I can name 6 family words & use He/She correctly", "I can present ‘My Lovely Family’ with confidence!"], hw: "Kể lại bài giới thiệu cho bố mẹ nghe và xem trước 7 từ đồ ăn Unit 4: banana, apple, mango, rice, bread, beans, fish.", nextTitle: "Lesson 15: Unit 4 – Food!", nextPreview: "banana · apple · mango · rice · bread · beans · fish", notes: "Thời lượng: 3 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 15: UNIT 4 - FOOD VOCABULARY (60 MINUTES)
  // ==========================================================================
  {
    id: 15,
    code: "Lesson 15",
    unitGroup: "Unit 4 – Food",
    unit: "Unit 4 – Food",
    title: "Lesson 15: Unit 4 – Food: Vocabulary & Sentence Building",
    subtitle: "banana, apple, mango, rice, bread, beans, fish + Quy trình 4 bước",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Áp dụng quy trình 4 bước Cột F cho chủ đề Đồ ăn",
    objectives: {
      knowledge: [
        "Thuộc nghĩa và phát âm 7 từ vựng đồ ăn Unit 4: banana, apple, mango, rice, bread, beans, fish.",
        "Kết hợp màu sắc & sở thích để nói câu hoàn chỉnh ('This is a yellow banana.', 'I like red apples.', 'I eat white rice.').",
      ],
      skills: ["Nghe bài hát đồ ăn, đọc flashcards & bestflashcard, ghép câu từ 2 câu hỏi và đứng lên đọc mẫu."],
      attitude: "Hình thành thói quen ăn uống lành mạnh và nói đầy đủ cả câu.",
    },
    materials: ["Slide đồng bộ Lesson 15 (9 slides)", "Flashcards 7 món ăn & bài hát Do You Like Broccoli/Fruit Song", "Web bestflashcard"],
    boardPlan: [
      "TRÁI (7 Food Words): banana, apple, mango, rice, bread, beans, fish",
      "GIỮA (Step 2 Builder): What food is this? + What colour is it? ➔ This is a yellow banana.",
      "PHẢI (Step 3 Patterns): It is a red apple. | I like mangoes. | I can see white rice.",
    ],
    anticipatedProblems: [
      { problem: "HS thêm 'a' trước 'rice' hoặc 'bread' ('a rice', 'a bread')", solution: "Lưu ý sớm: rice, bread, beans (số nhiều) không dùng 'a/an' trực tiếp — dùng 'some rice / white rice' (sẽ học kỹ ở L16)." },
      { problem: "Phát âm thiếu âm cuối /z/ ở 'beans' và /s/ ở 'rice'", solution: "Luyện kéo dài âm cuối rõ ràng theo nhịp tay." },
    ],
    homework: "Vẽ thực đơn bữa trưa yêu thích gồm ít nhất 4 món trong 7 từ đã học và viết tên tiếng Anh dưới mỗi món.",
    stages: [
      { stage: "1. Step 1: Intro Vocabulary (Fruit/Food Song & bestflashcard)", minutes: 18, slides: "1–4", color: "#EA580C", teacherActivity: "Bật bài hát 'Yummy Food Song' (4'). Liên hệ hộp cơm trưa hằng ngày ('What do you eat for lunch?'). Dạy 7 từ Unit 4 qua flashcards & bestflashcard (14').", studentActivity: "Hát theo nhịp và đọc to 7 tên món ăn + màu sắc.", notes: "Phân biệt 'fish' trong Unit 1 (con cá bơi) và Unit 4 (món cá trên đĩa!)." },
      { stage: "2. Step 2: Q&A & Sentence Building", minutes: 14, slides: "5–6", color: "#0284C7", teacherActivity: "Hỏi Q1: 'What food is this?' & Q2: 'What colour is the banana?' ➔ ghép: 'This is a yellow banana.' Luyện cặp với apple, mango, bread, beans.", studentActivity: "Trả lời 2 câu tách lẻ rồi ghép câu hoàn chỉnh theo cặp.", notes: "Chú ý 'an apple' vs 'a mango'." },
      { stage: "3. Step 3: Stand Up & Repeat Patterns", minutes: 16, slides: "7", color: "#15803D", teacherActivity: "GV làm mẫu 4 mẫu câu về món ăn và yêu cầu cả lớp ĐỨNG LÊN đọc lặp lại rõ ràng rồi thay thế món ăn.", studentActivity: "Đứng dậy đọc to đồng thanh và thi đua giữa các nhóm.", notes: "Nhấn mạnh ngữ điệu vui vẻ khi nói 'Yummy!'" },
      { stage: "4. Step 4: Extension (Countable vs Uncountable Teaser)", minutes: 7, slides: "8", color: "#7C3AED", teacherActivity: "Hé lộ Exercise 3 đồ ăn: 1 banana ➔ 3 bananas, 1 mango ➔ 2 mangoes (+es), còn rice/bread/fish không thêm -s!", studentActivity: "Quan sát sự khác biệt giữa trái cây đếm được và cơm/bánh mì.", notes: "Chuẩn bị trực tiếp cho Lesson 16 (Common English pp. 38–54)." },
      { stage: "5. Wrap-up & Homework", minutes: 5, slides: "9", color: "#475569", teacherActivity: "Chơi 'Yummy or Yucky?' nhanh với 7 món, trao sao và giao BTVN.", studentActivity: "Phản xạ nhanh sở thích và ghi BTVN.", notes: "Tổng thời lượng: 18 + 14 + 16 + 7 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Step 1 · 18'", title: "Unit 4 – Yummy Food!", sub: "Lesson 15: Food Vocabulary & Sentence Building (60 phút)", type: "cover", heroImg: "/assets/hero_u4_food.jpg", bullets: ["7 Words: banana, apple, mango, rice, bread, beans, fish", "Quy trình 4 bước Cột F (Song – Facts – Ghép câu – Đứng lên đọc)", "Golden Rule: Always speak in FULL sentences!"], notes: "Thời lượng: 3 phút." },
      { num: 2, tag: "Step 1 · 18'", title: "Yummy Food Song & Lunch Facts!", sub: "Khám phá bữa ăn ngon mỗi ngày quanh em", type: "grammar_visual", svgKey: "food_rice", leftTitle: "Healthy Fruit (Trái cây):", leftBody: "banana (vàng) · apple (đỏ/xanh) · mango (vàng cam)", leftNote: "Fruit gives us vitamins to stay strong!", rightTitle: "Lunch Dishes (Món chính):", rightBody: "rice (cơm trắng) · bread (bánh mì) · beans (đậu xanh) · fish (cá)", rightNote: "In Vietnam, we eat rice and fish almost every day!", trapTitle: "Chú ý từ quen mà mới:", traps: [{ before: "Unit 1: fish", after: "An orange fish swims!", why: "Con cá đang bơi trong hồ", svgKey: "animal_fish" }, { before: "Unit 4: fish", after: "Yummy fish for lunch!", why: "Món cá trên đĩa ăn", svgKey: "food_fish" }], notes: "Thời lượng: 5 phút." },
      { num: 3, tag: "Step 1 · 18'", title: "Food Flashcards Part 1 (Fruits – Click để lật)", sub: "banana · apple · mango", type: "flashcards", prompt: "Đọc to từng loại quả + mạo từ a/an:", items: [{ word: "banana", ipa: "/bəˈnɑːnə/", vi: "quả chuối", svgKey: "food_banana", pattern: "This is a yellow banana.", fact: "Monkeys love yellow bananas!" }, { word: "apple", ipa: "/ˈæpl/", vi: "quả táo", svgKey: "food_apple", pattern: "It is a red apple. / an apple.", fact: "Remember: an apple (starts with ‘a’)!" }, { word: "mango", ipa: "/ˈmæŋɡəʊ/", vi: "quả xoài", svgKey: "food_mango", pattern: "This is an orange mango.", fact: "Mangoes are sweet and juicy!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Step 1 · 18'", title: "Food Flashcards Part 2 (Dishes – Click để lật)", sub: "rice · bread · beans · fish", type: "flashcards", prompt: "Đọc to 4 món ăn chính (chú ý âm cuối):", items: [{ word: "rice", ipa: "/raɪs/", vi: "cơm / gạo", svgKey: "food_rice", pattern: "I eat white rice.", fact: "Say ‘rice’ (not ‘a rice’)!" }, { word: "bread", ipa: "/bred/", vi: "bánh mì", svgKey: "food_bread", pattern: "I like fresh bread.", fact: "Say ‘bread’ (not ‘a bread’)!" }, { word: "beans", ipa: "/biːnz/", vi: "đậu / đỗ", svgKey: "food_beans", pattern: "These are green beans.", fact: "Usually plural with -s: beans!" }, { word: "fish", ipa: "/fɪʃ/", vi: "món cá", svgKey: "food_fish", pattern: "I like fish for lunch!", fact: "Plural stays ‘fish’ (no -s)!" }], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Step 2 · 14'", title: "Step 2: Ask, Answer & Combine!", sub: "Hỏi 2 câu tách lẻ ➔ Ghép câu mô tả đồ ăn", type: "sentence_builder", svgKey: "food_banana", q1: "What food is this?", a1: "It is a banana.", q2: "What colour is the banana?", a2: "The banana is yellow.", combined: "This is a yellow banana.", ruleHint: "Nhớ: ‘It is an apple.’ nhưng ‘It is a red apple.’ (chữ ‘r’ là phụ âm)!", notes: "Thời lượng: 7 phút." },
      { num: 6, tag: "Step 2 · 14'", title: "Step 2: Pair Talk – What Is on the Table?", sub: "Luyện hỏi-đáp theo cặp với 4 món ăn", type: "grammar_pairs", patterns: [{ q: "Apple: What is it? What colour?", a: "This is a red apple." }, { q: "Mango: What is it? What colour?", a: "This is an orange mango." }, { q: "Beans: What are they?", a: "They are green beans." }, { q: "Rice: What is this?", a: "It is white rice. Yummy!" }], tip: "Không nói cộc lốc ‘Banana!’ — hãy nói trọn câu nhé!", notes: "Thời lượng: 7 phút." },
      { num: 7, tag: "Step 3 · 16'", title: "Step 3: Stand Up & Speak with Patterns!", sub: "Đứng lên đọc đồng thanh 4 mẫu câu Unit 4", type: "patterns", banner: "🧍 STAND UP! Say the Yummy Food Patterns!", cards: [{ svgKey: "food_banana", label: "Pattern 1", text: "“This is a yellow banana.”", bg: "#FEF9C3" }, { svgKey: "food_apple", label: "Pattern 2", text: "“It is a red apple.”", bg: "#FEE2E2" }, { svgKey: "food_rice", label: "Pattern 3", text: "“I like white rice.”", bg: "#E0F2FE" }, { svgKey: "food_beans", label: "Pattern 4", text: "“I can see green beans.”", bg: "#DCFCE7" }], bankTitle: "Swap & Speak:", bank: ["orange mango", "fresh bread", "yummy fish", "red apples"], notes: "Thời lượng: 16 phút." },
      { num: 8, tag: "Step 4 · 7'", title: "Step 4: Plural Teaser & Full Sentences", sub: "Làm quen danh từ đếm được vs không đếm được & sửa câu cụt", type: "error_doctor", items: [{ wrong: "“Apple!”", right: "“It is a red apple.”", explain: "Luôn nói đủ cả câu!" }, { wrong: "“I like a rice.”", right: "“I like white rice.”", explain: "Cơm (rice) không dùng ‘a/an’!" }, { wrong: "“Two mango.”", right: "“I can see two mangoes.”", explain: "Từ tận cùng -o thêm -es: mangoes!" }], notes: "Thời lượng: 7 phút." },
      { num: 9, tag: "Wrap-up · 5'", title: "Wrap-up & Homework (Lesson 15)", sub: "Tổng kết 7 món ăn & chuẩn bị Lesson 16", type: "wrapup", takeaways: ["7 Food words: banana, apple, mango, rice, bread, beans, fish", "Never put ‘a’ before rice or bread!", "Always speak in FULL sentences!"], hw: "Vẽ thực đơn bữa trưa yêu thích gồm ít nhất 4 món và viết tên tiếng Anh dưới mỗi hình.", nextTitle: "Lesson 16: Unit 4 Grammar & Common English pp. 38–54", nextPreview: "I like / don’t like… · Would you like…? · Singular & Plural nouns!", notes: "Thời lượng: 5 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 16: UNIT 4 - GRAMMAR & COMMON ENGLISH PP. 38-54 (60 MINUTES)
  // ==========================================================================
  {
    id: 16,
    code: "Lesson 16",
    unitGroup: "Unit 4 – Food",
    unit: "Unit 4 – Food",
    title: "Lesson 16: Unit 4 – Grammar (Like / Would you like) & Common English pp. 38–54",
    subtitle: "I like/don’t like…, Would you like…? + Danh từ số ít/nhiều Common English tr. 38–54",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Danh từ (Singular and Plural nouns) – Sách Common English từ trang 38–54",
    objectives: {
      knowledge: [
        "Nói về sở thích ăn uống: 'I like bananas / rice.', 'I don’t like beans.'",
        "Mời và đáp lịch sự: 'Would you like an apple / some bread? – Yes, please! / No, thank you.'",
        "Hoàn thiện kiến thức Danh từ số ít & số nhiều theo sách Common English tr. 38–54 (bananas, apples, mangoes vs rice, bread, fish).",
      ],
      skills: ["Thực hành hội thoại mời đồ ăn lịch sự và chia đúng dạng danh từ số nhiều/không đếm được."],
      attitude: "Biết nói cảm ơn và mời lịch sự bằng tiếng Anh ('Yes, please! / No, thank you.').",
    },
    materials: ["Slide đồng bộ Lesson 16 (9 slides)", "Sách bổ trợ Common English tr. 38–54"],
    boardPlan: [
      "TRÁI (Likes): I like + [apples / rice]. | I don’t like + [beans / fish].",
      "GIỮA (Polite Offer): Would you like [a banana / some rice]? ➔ Yes, please! / No, thank you.",
      "PHẢI (Common English tr. 38–54): banana ➔ bananas | mango ➔ mangoes | rice, bread, fish (NO -s!)",
    ],
    anticipatedProblems: [
      { problem: "HS trả lời 'I like banana.' (thiếu -s khi nói thích chung chung)", solution: "Nhấn mạnh quy tắc: nói thích trái cây đếm được luôn dùng số nhiều ('I like bananas / apples / mangoes')." },
      { problem: "Viết 'rices' hoặc 'breads' vì thói quen thêm -s", solution: "Nhắc nhóm đồ ăn không đếm được ở Common English tr. 38–54 không thêm -s." },
    ],
    homework: "Hoàn thành bài tập trong sách Common English tr. 38–54 và viết 4 câu 'I like… / I don’t like…'.",
    stages: [
      { stage: "1. Warm-up: Yummy vs Yucky Hands", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Hô tên các món ăn Unit 4; HS giơ 2 tay tim nếu thích ('I like…!') hoặc khoanh tay lắc đầu ('I don’t like…!').", studentActivity: "Phản xạ nhanh kết hợp biểu cảm vui nhộn.", notes: "Khởi động cấu trúc like/don't like." },
      { stage: "2. Grammar 1: I like / don’t like… & Would you like…?", minutes: 14, slides: "3–4", color: "#EA580C", teacherActivity: "Dạy 2 mẫu câu chính và cách đáp lịch sự 'Yes, please! / No, thank you.' Tổ chức mini role-play 'In the Café / Picnic'.", studentActivity: "Luyện cặp mời bạn ăn trái cây/món ăn và đáp lại lịch sự.", notes: "Chú ý dùng danh từ số nhiều sau 'I like' với đồ đếm được." },
      { stage: "3. Grammar 2: Singular & Plural Nouns (Common English pp. 38–54)", minutes: 16, slides: "5–6", color: "#7C3AED", teacherActivity: "Dạy nội dung Common English tr. 38–54: phân biệt danh từ đếm được thêm -s/-es (bananas, apples, mangoes, tomatoes) và danh từ không đếm được/giữ nguyên (rice, bread, fish).", studentActivity: "Làm bài phân loại Countable vs Uncountable và chuyển số nhiều.", notes: "Đặc biệt lưu ý mango ➔ mangoes (+es)." },
      { stage: "4. Guided Practice: Interactive Quizzes & Grammar Doctor", minutes: 16, slides: "7–8", color: "#15803D", teacherActivity: "Cho HS làm bài chọn 'a/an/some' hoặc dạng số nhiều đúng (8') và chữa 4 câu lỗi Grammar Doctor (8').", studentActivity: "Bấm chọn đáp án và sửa lỗi sai bằng tiếng Việt/Anh.", notes: "Củng cố chắc chắn trước khi sang 4 kỹ năng Lesson 17." },
      { stage: "5. Wrap-up & Homework", minutes: 8, slides: "9", color: "#475569", teacherActivity: "Tổng kết cấu trúc Unit 4 và giao BTVN sách Common English tr. 38–54.", studentActivity: "Đọc đồng thanh mẫu câu mời lịch sự và ghi BTVN.", notes: "Tổng thời lượng: 6 + 14 + 16 + 16 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 4 – Grammar & Common English", sub: "Lesson 16: Like / Would you like…? & Nouns pp. 38–54 (60 phút)", type: "cover", heroImg: "/assets/hero_u4_food.jpg", bullets: ["I like… / I don’t like… (Sở thích ăn uống)", "Would you like…? ➔ Yes, please! / No, thank you.", "Danh từ số ít/nhiều (Common English tr. 38–54)"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Yummy or Yucky? Express Yourself!", sub: "Nói nhanh sở thích của em với 4 món quen thuộc", type: "flashcards", prompt: "Đọc to câu ‘I like…’ hoặc ‘I don’t like…’:", items: [{ word: "bananas", ipa: "/bəˈnɑːnəz/", vi: "những quả chuối", svgKey: "food_banana", pattern: "I like yellow bananas!", fact: "Use plural -s with ‘I like’!" }, { word: "apples", ipa: "/ˈæplz/", vi: "những quả táo", svgKey: "food_apple", pattern: "I like red apples!", fact: "Use plural -s with ‘I like’!" }, { word: "beans", ipa: "/biːnz/", vi: "đậu xanh", svgKey: "food_beans", pattern: "I don’t like beans. / I like beans.", fact: "Always plural: beans!" }, { word: "rice", ipa: "/raɪs/", vi: "cơm trắng", svgKey: "food_rice", pattern: "I like white rice!", fact: "Uncountable: NO -s!" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Grammar 1 · 14'", title: "Ask Politely: Would You Like…?", sub: "Cách mời đồ ăn & đáp lại lịch sự chuẩn Cambridge Starters", type: "grammar_pairs", patterns: [{ q: "Would you like a banana?", a: "Yes, please! Thank you." }, { q: "Would you like an apple?", a: "No, thank you. I like mangoes!" }, { q: "Would you like some rice?", a: "Yes, please! I love rice." }, { q: "Do you like fish?", a: "Yes, I do! / No, I don’t." }], tip: "Luôn nói ‘Yes, please!’ hoặc ‘No, thank you.’ — rất lịch sự!", notes: "Thời lượng: 8 phút." },
      { num: 4, tag: "Grammar 1 · 14'", title: "Mini Café Role-Play!", sub: "Thực hành mời bạn ăn uống theo cặp", type: "mingle", steps: ["Step 1: ‘Hello! Would you like ___?’", "Step 2: ‘Yes, please! / No, thank you.’", "Step 3: ‘What do you like?’", "Step 4: ‘I like ___!’"], dialogue: ["A: Would you like an orange mango?", "B: Yes, please! I like mangoes.", "A: Would you like some beans?", "B: No, thank you. I don’t like beans."], notes: "Thời lượng: 6 phút." },
      { num: 5, tag: "Grammar 2 · 16'", title: "Common English pp. 38–54: Food Nouns!", sub: "Danh từ đếm được (+s / +es) vs Không đếm được (Không -s)", type: "grammar_visual", svgKey: "food_mango", leftTitle: "COUNTABLE (+s / +es)", leftBody: "banana ➔ bananas · apple ➔ apples · mango ➔ mangoes (+es!)", leftNote: "Dùng ‘a/an’ cho số 1; thêm -s/-es cho 2+!", rightTitle: "UNCOUNTABLE / NO -s", rightBody: "rice · bread · fish (Không thêm ‘a/an’, không thêm -s! Dùng ‘some rice’)", rightNote: "Sách bổ trợ Common English – trang 38–54!", trapTitle: "Chú ý đặc biệt từ ‘mango’:", traps: [{ before: "1 mango", after: "2 mangoes (+es!)", why: "Tận cùng bằng -o thường thêm -es!", svgKey: "food_mango" }, { before: "rice & bread", after: "some rice / some bread", why: "Không nói a rice / rices!", svgKey: "food_bread" }], notes: "Thời lượng: 10 phút." },
      { num: 6, tag: "Grammar 2 · 16'", title: "Exercise Drill: Common English pp. 38–54", sub: "Kiểm tra số nhiều & lượng từ của 7 món ăn", type: "interactive_quiz", mode: "ex3", prompt: "Kiểm tra cách viết đúng:", items: [{ prompt: "1 banana ➔ 3 ___", full: "three bananas", reason: "+s" }, { prompt: "1 apple ➔ 2 ___", full: "two apples", reason: "+s" }, { prompt: "1 mango ➔ 2 ___", full: "two mangoes", reason: "tận cùng -o ➔ +es!" }, { prompt: "rice ➔ ___ rice", full: "some rice", reason: "không đếm được (NO -s)" }, { prompt: "bread ➔ ___ bread", full: "some bread", reason: "không đếm được (NO -s)" }, { prompt: "1 fish ➔ 2 ___", full: "two fish", reason: "ngoại lệ giữ nguyên!" }], notes: "Thời lượng: 6 phút." },
      { num: 7, tag: "Practice · 16'", title: "Choose the Right Word!", sub: "Chọn dạng đúng cho 6 câu Unit 4", type: "interactive_quiz", mode: "choice", options: ["a / an", "some / -s"], prompt: "Chọn đáp án đúng cho mỗi câu:", items: [{ prompt: "1. Would you like ___ apple? (an / some)", answer: "a / an", full: "an apple", reason: "1 quả táo dùng an" }, { prompt: "2. I like ___! (banana / bananas)", answer: "some / -s", full: "bananas", reason: "Nói thích chung chung dùng số nhiều!" }, { prompt: "3. Would you like ___ bread? (a / some)", answer: "some / -s", full: "some bread", reason: "bread không đếm được" }, { prompt: "4. I have got ___ yellow mango. (a / some)", answer: "a / an", full: "a yellow mango", reason: "1 quả xoài vàng" }], notes: "Thời lượng: 8 phút." },
      { num: 8, tag: "Practice · 16'", title: "Grammar Doctor: Fix 4 Food Sentences!", sub: "Chữa bệnh ngữ pháp Common English tr. 38–54", type: "error_doctor", items: [{ wrong: "I like mango and apple.", right: "I like mangoes and apples.", explain: "Sau ‘I like’ nói chung dùng danh từ số nhiều!" }, { wrong: "Would you like a rice?", right: "Would you like some rice?", explain: "rice không đếm được, không dùng ‘a’!" }, { wrong: "There are two mangos.", right: "There are two mangoes.", explain: "mango ➔ mangoes (+es)!" }, { wrong: "I like two breads.", right: "I like bread. / some bread.", explain: "bread không thêm -s!" }], notes: "Thời lượng: 8 phút." },
      { num: 9, tag: "Wrap-up · 8'", title: "Wrap-up & Homework (Lesson 16)", sub: "Tổng kết Unit 4 Grammar & Common English tr. 38–54", type: "wrapup", takeaways: ["I like + plural / uncountable | I don’t like…", "Would you like…? ➔ Yes, please! / No, thank you.", "Common English pp. 38–54: bananas, mangoes (+es) vs rice, bread, fish"], hw: "Hoàn thành bài tập còn lại trong Common English tr. 38–54 và viết 4 câu ‘I like… / I don’t like…’.", nextTitle: "Lesson 17: Unit 4 – 4 Integrated Skills", nextPreview: "Listening (food choice) · Speaking · Reading · Writing!", notes: "Thời lượng: 8 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 17: UNIT 4 - 4 SKILLS (60 MINUTES)
  // ==========================================================================
  {
    id: 17,
    code: "Lesson 17",
    unitGroup: "Unit 4 – Food",
    unit: "Unit 4 – Food",
    title: "Lesson 17: Unit 4 – 4 Integrated Skills (Food Choice & Lunchbox)",
    subtitle: "Listening (food choice) · Speaking (likes/dislikes) · Reading (matching) · Writing (answers)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Tranh Bàn ăn Picnic chuẩn số lượng (3 bananas, 2 apples, 2 mangoes, 1 rice, 1 bread, green beans, 1 fish)",
    objectives: {
      knowledge: ["Vận dụng từ vựng 7 món ăn, sở thích like/don't like, Would you like…? và số lượng trong 4 kỹ năng Starters."],
      skills: [
        "Listening: Nghe lựa chọn món ăn yêu thích của các bạn nhỏ.",
        "Speaking: Hỏi–đáp về đồ ăn thích/không thích và mời bạn.",
        "Reading: Đọc đối chiếu tranh chọn YES/NO & nối món ăn.",
        "Writing: Sắp xếp chữ cái và viết câu trả lời ngắn chính xác.",
      ],
      attitude: "Lịch sự khi hỏi–đáp về đồ ăn và cẩn thận khi đếm số lượng.",
    },
    materials: ["Slide đồng bộ Lesson 17 (9 slides) với Tranh Bàn ăn Picnic chuẩn", "Phiếu bài tập 4 kỹ năng Unit 4"],
    boardPlan: [
      "GIỮA: Tranh Bàn ăn Picnic (3 yellow bananas, 2 red apples, 2 orange mangoes, 1 white rice bowl, 1 bread loaf, green beans, 1 fish)",
      "TRÁI (Speaking): Do you like ___? | Would you like ___?",
      "PHẢI (Writing): Yes, I do. / No, I don’t. | 3 bananas, 2 apples, 2 mangoes",
    ],
    anticipatedProblems: [
      { problem: "HS trả lời 'Yes, I like.' cho câu hỏi 'Do you like apples?'", solution: "Sửa dứt khoát theo chuẩn Starters: 'Do you like…? ➔ Yes, I DO! / No, I DON’T!'" },
    ],
    homework: "Chuẩn bị bài thuyết trình Lesson 18: Vẽ hộp cơm trưa mơ ước ('My Favourite Food / Lunchbox') với 3–4 món ăn và chuẩn bị từ khóa.",
    stages: [
      { stage: "1. Warm-up: Food Riddles", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Đọc 3 câu đố về trái cây và món ăn (banana, apple, rice) để cả lớp đoán tên.", studentActivity: "Giơ tay trả lời trọn vẹn cả câu.", notes: "Khởi động phản xạ nghe." },
      { stage: "2. Skill 1 – Listening: Food Choice", minutes: 14, slides: "3–4", color: "#1E3A8A", teacherActivity: "Chiếu Tranh Bàn ăn Picnic chuẩn. Đọc chậm 2 lần 4 đoạn hội thoại lựa chọn món ăn. HS nghe và kiểm tra đáp án.", studentActivity: "Nghe lựa chọn món ăn thích/không thích và đối chiếu trên tranh.", notes: "Script ẩn cho tới khi GV mở." },
      { stage: "3. Skill 2 – Speaking: Likes, Dislikes & Offers", minutes: 14, slides: "5–6", color: "#15803D", teacherActivity: "Chia cặp hỏi–đáp 'Do you like…? Would you like…?' dựa trên tranh Picnic (8'), sau đó mời 3 cặp lên thực hành (6').", studentActivity: "Hỏi–đáp tự nhiên bằng 'Yes, I do / No, I don’t' và 'Yes, please!'.", notes: "Sửa lỗi 'Yes, I like' ngay khi nghe thấy." },
      { stage: "4. Skill 3 – Reading: Matching & YES/NO", minutes: 11, slides: "7", color: "#EA580C", teacherActivity: "HS đọc 6 câu mô tả số lượng và món ăn trên bàn Picnic, chọn YES/NO và sửa miệng các câu sai.", studentActivity: "Đếm kỹ 3 bananas, 2 apples, 2 mangoes trước khi chọn.", notes: "Đáp án: 1.YES, 2.NO (2 apples), 3.YES, 4.NO (green beans), 5.YES, 6.NO (1 fish)." },
      { stage: "5. Skill 4 – Writing: Unscramble & Short Answers", minutes: 11, slides: "8", color: "#7C3AED", teacherActivity: "HS giải 4 từ xáo trộn (banana, mango, bread, beans) và viết câu trả lời ngắn chuẩn Starters.", studentActivity: "Viết sạch đẹp đúng chính tả vào phiếu/vở.", notes: "Kiểm tra chữ cái đầu và -es ở mangoes." },
      { stage: "6. Prep Lesson 18 & Homework", minutes: 4, slides: "9", color: "#475569", teacherActivity: "Giao nhiệm vụ vẽ 'My Favourite Food' chuẩn bị thuyết trình Lesson 18.", studentActivity: "Ghi BTVN.", notes: "Tổng thời lượng: 6 + 14 + 14 + 11 + 11 + 4 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 4 – 4 Integrated Skills", sub: "Lesson 17: Listening · Speaking · Reading · Writing (60 phút)", type: "cover", heroImg: "/assets/hero_u4_food.jpg", bullets: ["Listening: Food choices on the picnic table", "Speaking: Likes, dislikes & polite offers", "Reading (Matching/Yes-No) & Writing (Short answers)"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Food Riddles: What Am I?", sub: "Nghe gợi ý đoán tên món ăn bằng câu đầy đủ", type: "riddles", items: [{ title: "Riddle 1", clue: "I am long and yellow. Monkeys love eating me!", answer: "It is a yellow banana!", svgKey: "food_banana", bg: "#FEF9C3" }, { title: "Riddle 2", clue: "I am round and red. I start with letter A!", answer: "It is a red apple!", svgKey: "food_apple", bg: "#FEE2E2" }, { title: "Riddle 3", clue: "I am small and white in a bowl. You eat me every day!", answer: "It is white rice!", svgKey: "food_rice", bg: "#E0F2FE" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Listening · 14'", title: "Listening: What Do They Choose?", sub: "Nghe 4 lựa chọn món ăn tại bàn tiệc Picnic (2 lần)", type: "scene_listening", sceneKey: "food_scene", items: [{ id: 1, target: "Minh’s fruit", script: "Would you like an apple, Minh? – No, thank you. I’d like three yellow bananas, please!", answer: "3 yellow bananas" }, { id: 2, target: "Lan’s choice", script: "Do you like mangoes, Lan? – Yes, I do! Look, there are two orange mangoes on the table.", answer: "2 orange mangoes" }, { id: 3, target: "Tom’s lunch", script: "What would you like for lunch, Tom? – I’d like white rice and one fish, please!", answer: "white rice + 1 fish" }, { id: 4, target: "Mai’s plate", script: "Would you like some bread and green beans? – Yes, please! I love bread and beans!", answer: "bread + green beans" }], notes: "Thời lượng: 9 phút." },
      { num: 4, tag: "Listening · 14'", title: "Listening Check: Say Full Sentences!", sub: "Đọc lại lựa chọn của 4 bạn nhỏ", type: "grammar_pairs", patterns: [{ q: "1. What would Minh like?", a: "Minh would like three yellow bananas." }, { q: "2. Does Lan like mangoes?", a: "Yes, she does! She likes orange mangoes." }, { q: "3. What would Tom like?", a: "Tom would like white rice and fish." }, { q: "4. What does Mai like?", a: "Mai likes bread and green beans." }], tip: "Kiểm tra lại dạng số nhiều của bananas & mangoes!", notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Speaking · 14'", title: "Speaking: Likes, Dislikes & Picnic Offers", sub: "Thực hành hỏi–đáp theo cặp với Bàn ăn Picnic", type: "scene_speaking", sceneKey: "food_scene", questions: [{ tag: "Q1", q: "Do you like [apples / beans / fish]?", a: "Yes, I do! / No, I don’t." }, { tag: "Q2", q: "Would you like [a banana / some bread]?", a: "Yes, please! / No, thank you." }, { tag: "Q3", q: "How many mangoes can you see?", a: "I can see two orange mangoes." }], roleA: ["Do you like bananas?", "Would you like some rice?", "How many apples are on the plate?"], roleB: ["Yes, I do! I love bananas.", "Yes, please! Thank you.", "There are two red apples!"], notes: "Thời lượng: 8 phút." },
      { num: 6, tag: "Speaking · 14'", title: "Speaking Spotlight: Picnic Café", sub: "3 cặp lên bảng đóng vai phục vụ và khách hàng nhí", type: "rehearsal_stage", stageBanner: "🎙️ PICNIC CAFÉ SPEAKING SHOW", leftTitle: "Waiter / Waitress:", leftItems: ["• Hello! Welcome to our picnic!", "• What would you like?", "• Would you like some green beans?"], rightTitle: "Customer (Full Sentences!):", rightItems: ["• Hello! I’d like a red apple, please.", "• Yes, please! / No, thank you.", "• I like fish and white rice!"], notes: "Thời lượng: 6 phút." },
      { num: 7, tag: "Reading · 11'", title: "Reading: Look at the Picnic Table. YES or NO!", sub: "Đếm kỹ số lượng & màu sắc món ăn trên bàn", type: "scene_yesno", sceneKey: "food_scene", items: [{ id: 1, stmt: "There are three yellow bananas on the table.", answer: "yes", correction: "YES — Có đúng 3 quả chuối vàng ở bên trái." }, { id: 2, stmt: "I can see four red apples on the plate.", answer: "no", correction: "NO — Chỉ có HAI (2) quả táo đỏ!" }, { id: 3, stmt: "There is a bowl of white rice in the middle.", answer: "yes", correction: "YES — Có 1 bát cơm trắng ở giữa bàn." }, { id: 4, stmt: "The beans in the bowl are red.", answer: "no", correction: "NO — Đậu có màu XANH LÁ (green beans)." }, { id: 5, stmt: "There are two orange mangoes on the table.", answer: "yes", correction: "YES — Có 2 quả xoài cam." }, { id: 6, stmt: "There are three fish on the plate.", answer: "no", correction: "NO — Chỉ có MỘT (1) con cá trên đĩa." }], notes: "Thời lượng: 11 phút." },
      { num: 8, tag: "Writing · 11'", title: "Writing: Unscramble & Short Answers", sub: "Hoàn thành chính tả món ăn & trả lời câu hỏi ngắn", type: "writing_tasks", sceneKey: "food_scene", unscramble: [{ scrambled: "b – a – n – a – n – a", answer: "banana", svgKey: "food_banana" }, { scrambled: "m – a – n – g – o", answer: "mango", svgKey: "food_mango" }, { scrambled: "b – r – e – a – d", answer: "bread", svgKey: "food_bread" }, { scrambled: "b – e – a – n – s", answer: "beans", svgKey: "food_beans" }], countOrWrite: [{ prompt: "1. How many bananas? ➔ ______ ______", answer: "three bananas (3 bananas)" }, { prompt: "2. Do you like apples? ➔ Yes, I ______.", answer: "Yes, I do." }, { prompt: "3. Would you like some bread? ➔ Yes, ______.", answer: "Yes, please." }], notes: "Thời lượng: 11 phút." },
      { num: 9, tag: "Wrap-up · 4'", title: "Ready for Lesson 18: My Favourite Food!", sub: "Chuẩn bị tranh cho ngày thuyết trình Unit 4", type: "wrapup", takeaways: ["Hoàn thành cả 4 kỹ năng Unit 4 – Food", "Nhớ đáp ‘Yes, I do / No, I don’t’ và ‘Yes, please!’"], hw: "Vẽ hộp cơm trưa ‘My Favourite Lunchbox’ gồm 3–4 món yêu thích để buổi sau thuyết trình!", nextTitle: "Lesson 18: Unit 4 Presentation – My Favourite Food", nextPreview: "Chia sẻ thực đơn yêu thích & chấm 12 sao!", notes: "Thời lượng: 4 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 18: UNIT 4 - PRESENTATION (60 MINUTES)
  // ==========================================================================
  {
    id: 18,
    code: "Lesson 18",
    unitGroup: "Unit 4 – Food",
    unit: "Unit 4 – Food",
    title: "Lesson 18: Unit 4 – Presentation: My Favourite Food & Lunchbox",
    subtitle: "Thuyết trình tổng hợp từ vựng đồ ăn, sở thích & lịch sự mời bạn",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Khung bài nói 5 bước · Cue Card · Rubric 12 sao",
    objectives: {
      knowledge: ["Vận dụng từ vựng đồ ăn, màu sắc, I like / don't like và số nhiều chính xác trong bài nói."],
      skills: ["Thuyết trình 45 giây trước lớp về thực đơn yêu thích; lắng nghe và hỏi đáp ngắn."],
      attitude: "Tự tin chia sẻ thói quen ăn uống lành mạnh và khen ngợi bạn bè.",
    },
    materials: ["Slide đồng bộ Lesson 18 (8 slides)", "Tranh vẽ Lunchbox & Cue Card", "Bảng Rubric 12 sao"],
    boardPlan: ["TRÁI: 5-Step Food Frame", "GIỮA: I like + plural / uncountable | Yummy!", "PHẢI: Mini Star Stage Scoreboard"],
    anticipatedProblems: [
      { problem: "HS quên -s sau danh từ trái cây khi nói 'I like...'", solution: "Đặt bảng nhắc nổi bật: 'I like bananas / apples / mangoes (with -s!) & rice / bread / fish (no -s!)'." },
    ],
    homework: "Chia sẻ thực đơn bằng tiếng Anh với bố mẹ và xem trước 7 từ trang phục cho Lesson 19 (Unit 5: T-shirt, jeans, dress, skirt, shoes, socks, hat).",
    stages: [
      { stage: "1. Warm-up & Yummy Voice Cheer", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Luyện giọng 3 cấp độ với câu 'Yummy, yummy! I love healthy food!'", studentActivity: "Đứng lên khởi động giọng và vỗ tay.", notes: "Tạo năng lượng tích cực." },
      { stage: "2. Model Talk & 5-Step Food Frame", minutes: 10, slides: "3–4", color: "#EA580C", teacherActivity: "Chiếu khung 5 bước và GV làm mẫu bài thuyết trình về hộp cơm trưa trong 45 giây.", studentActivity: "Lắng nghe mẫu và chuẩn bị ý tưởng của mình.", notes: "Khuyến khích kết bài bằng lời mời vui 'Would you like a banana?'" },
      { stage: "3. Cue Card Prep & Pair Rehearsal", minutes: 12, slides: "5", color: "#7C3AED", teacherActivity: "HS viết từ khóa lên Cue Card (6') và luyện nói theo cặp (6').", studentActivity: "Tập nói với bạn cùng bàn 2 lượt.", notes: "Kiểm tra nhanh lỗi 'a rice / mangos'." },
      { stage: "4. ESmart-Learning Mini Star Stage & Peer Check", minutes: 24, slides: "6", color: "#15803D", teacherActivity: "Mời từng HS lên thuyết trình 45s. Hỏi lại lớp: 'What food does Minh like?'. Chấm nhanh Rubric 12 sao.", studentActivity: "Tự tin trình bày và làm Star Listener.", notes: "Tặng sticker sao khen ngợi." },
      { stage: "5. Rubric Feedback & Unit 5 Preview", minutes: 8, slides: "7–8", color: "#475569", teacherActivity: "Tổng kết sao Rubric và hé lộ chủ đề Unit 5 – I like clothes.", studentActivity: "Nhận sao và ghi BTVN.", notes: "Tổng thời lượng: 6 + 10 + 12 + 24 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 4 – Presentation Day!", sub: "Lesson 18: My Favourite Food & Lunchbox (60 phút)", type: "cover", heroImg: "/assets/hero_u4_food.jpg", bullets: ["Giới thiệu thực đơn yêu thích bằng tiếng Anh!", "Sử dụng đúng I like / don’t like & danh từ số nhiều", "Chinh phục 12-Star Speaker Unit 4!"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Voice Warm-up: Yummy Food Cheer!", sub: "Khởi động giọng nói to rõ tự tin", type: "voice_warmup", levels: [{ label: "Whisper 🤫", text: "“Yummy, yummy food!”", bg: "#E0F2FE", bd: "#0284C7" }, { label: "Friendly 😊", text: "“I like apples and white rice!”", bg: "#FEF9C3", bd: "#EA580C" }, { label: "12-STAR SPEAKER! 🌟", text: "“I LOVE HEALTHY FOOD!”", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Model · 10'", title: "5-Step ‘My Favourite Food’ Frame", sub: "Khung bài nói chuẩn Unit 4", type: "speech_frame", defaultVars: { name: "An", age: "eight", item1: "red apples and yellow bananas", item2: "white rice and fish for lunch" }, frame: [{ step: "1. Greet", template: "Hello everyone! My name is ___. I’m ___ years old.", example: "Hello everyone! My name is An. I’m eight years old." }, { step: "2. Topic", template: "Today I want to talk about my favourite food!", example: "Today I want to talk about my favourite food!" }, { step: "3. Like", template: "Look! I like [plural fruits] and [rice/bread/fish].", example: "Look! I like red apples and yellow bananas. I eat white rice and fish for lunch!" }, { step: "4. Offer", template: "I don’t like [food]. Would you like a/an ___?", example: "I don’t like beans. Would you like a sweet mango?" }, { step: "5. End", template: "Yummy! Thank you for listening!", example: "Yummy! Thank you for listening!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Model · 10'", title: "Teacher’s Model Lunchbox Talk", sub: "Nghe giáo viên làm mẫu bài nói 45 giây", type: "model_talk", heroImg: "/assets/hero_u4_food.jpg", label: "🎤 TEACHER’S MODEL TALK", lines: ["“Hello everyone! My name is An. I’m eight years old.", "Today I want to talk about my favourite food!", "Look at my lunchbox! I like red apples and yellow bananas.", "For lunch, I eat white rice and yummy fish. I don’t like beans.", "Would you like a sweet mango? Yummy! Thank you for listening!”"], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Prep & Pair · 12'", title: "Cue Card Prep & Pair Rehearsal", sub: "6 phút ghi từ khóa + 6 phút tập nói cùng bạn", type: "rehearsal_stage", stageBanner: "📝 CHECK PLURAL ‘-S’ AFTER ‘I LIKE’!", leftTitle: "Food Cue Card (6'):", leftItems: ["• Name & Age", "• 2+ Fruits I like (bananas, apples, mangoes)", "• 1 Lunch dish (rice / bread / fish)", "• 1 Food I don’t like"], rightTitle: "Pair Practice (6'):", rightItems: ["1) Hold up your food drawing.", "2) Speak all 5 steps loudly (2x).", "3) Partner answers your ‘Would you like…?’!"], notes: "Thời lượng: 12 phút." },
      { num: 6, tag: "Present · 24'", title: "ESmart-Learning Mini Star Stage: Yummy Showtime!", sub: "Từng bạn chia sẻ hộp cơm trưa mơ ước trước lớp", type: "rehearsal_stage", stageBanner: "🌟 MINI STAR STAGE · MY FAVOURITE FOOD 🌟", leftTitle: "Speaker Goal:", leftItems: ["• Smile & point to your food picture", "• Pronounce -s / -es clearly", "• Ask your friends: ‘Would you like…?’"], rightTitle: "Star Listener Check:", rightItems: ["• What fruit does your friend like?", "• Answer politely: ‘Yes, please! / No, thank you.’", "• Clap loudly at the end!"], notes: "Thời lượng: 24 phút." },
      { num: 7, tag: "Feedback · 8'", title: "Unit 4 Presentation Rubric (12 Stars)", sub: "Đánh giá 4 tiêu chí & Trao sao Unit 4", type: "rubric_interactive", rubric: PRESENTATION_RUBRIC, notes: "Thời lượng: 5 phút." },
      { num: 8, tag: "Wrap-up · 8'", title: "Unit 4 Complete! Next: Unit 5 – I Like Clothes!", sub: "Chuẩn bị bước vào Unit cuối cùng trước kỳ thi cuối khóa!", type: "wrapup", takeaways: ["I can name 7 food items & use countable/uncountable nouns", "I can talk about likes/dislikes and offer food politely!"], hw: "Kể lại thực đơn tiếng Anh cho bố mẹ nghe và xem trước 7 từ trang phục Unit 5: T-shirt, jeans, dress, skirt, shoes, socks, hat.", nextTitle: "Lesson 19: Unit 5 – I like clothes!", nextPreview: "T-shirt · jeans · dress · skirt · shoes · socks · hat", notes: "Thời lượng: 3 phút." },
    ],
  },
];

module.exports = LESSONS_PART3;
