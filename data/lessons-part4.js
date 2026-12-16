"use strict";

const { PRESENTATION_RUBRIC } = require("./curriculum-meta");

const LESSONS_PART4 = [
  // ==========================================================================
  // LESSON 19: UNIT 5 - CLOTHES VOCABULARY (60 MINUTES)
  // ==========================================================================
  {
    id: 19,
    code: "Lesson 19",
    unitGroup: "Unit 5 – I like clothes",
    unit: "Unit 5 – I like clothes",
    title: "Lesson 19: Unit 5 – I Like Clothes: Vocabulary & Sentence Building",
    subtitle: "T-shirt, jeans, dress, skirt, shoes, socks, hat + Quy trình 4 bước",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Áp dụng quy trình 4 bước Cột F cho chủ đề Trang phục & Màu sắc",
    objectives: {
      knowledge: [
        "Thuộc nghĩa, phát âm và nhận diện 7 từ trang phục: T-shirt, jeans, dress, skirt, shoes, socks, hat.",
        "Phân biệt trang phục số ít (a red T-shirt, a yellow hat, a pink dress) với trang phục luôn ở dạng cặp số nhiều (blue jeans, white socks, blue shoes).",
      ],
      skills: ["Nghe chỉ trang phục quanh lớp, hỏi–đáp ghép câu (Step 2) và đứng lên đọc mẫu đồng thanh (Step 3)."],
      attitude: "Tự tin miêu tả trang phục của mình và bạn bè bằng câu đầy đủ.",
    },
    materials: ["Slide đồng bộ Lesson 19 (9 slides)", "Flashcards trang phục & trang web bestflashcard", "Bài hát Put On Your Shoes"],
    boardPlan: [
      "TRÁI (Singular): a T-shirt, a dress, a skirt, a hat | (Pairs/Plural): jeans, shoes, socks",
      "GIỮA (Step 2 Builder): What is this? + What colour? ➔ This is a red T-shirt. | These are blue jeans.",
      "PHẢI (Step 3 Patterns): It is a pink dress. | They are white socks. | I like my yellow hat.",
    ],
    anticipatedProblems: [
      { problem: "HS viết/nói 'a jeans', 'a shoes', 'a socks'", solution: "Giải thích vui 'Đôi thì đi hai chiếc!' ➔ jeans (2 ống), shoes (2 chiếc), socks (2 chiếc) không dùng 'a' mà dùng 'They are blue jeans / white socks!'" },
    ],
    homework: "Chép 7 từ trang phục + vẽ trang phục yêu thích tô màu và viết 4 câu mô tả bên dưới.",
    stages: [
      { stage: "1. Step 1: Intro Vocabulary (Song, Class Facts & bestflashcard)", minutes: 18, slides: "1–4", color: "#EA580C", teacherActivity: "Bật bài hát 'Put On Your Shoes' (4'). Chỉ vào trang phục thật của HS trong lớp ('Look! Minh is wearing a T-shirt!'). Dạy 7 từ Unit 5 qua flashcards & bestflashcard (14').", studentActivity: "Chỉ vào áo, quần, giày, tất của mình và đọc to 7 từ vựng.", notes: "Chia rõ 4 từ số ít (T-shirt, dress, skirt, hat) và 3 từ cặp số nhiều (jeans, shoes, socks)." },
      { stage: "2. Step 2: Q&A & Sentence Building", minutes: 14, slides: "5–6", color: "#0284C7", teacherActivity: "Hỏi Q1: 'What is this / What are these?' & Q2: 'What colour is it / are they?' ➔ ghép: 'This is a red T-shirt.' / 'These are blue jeans.'", studentActivity: "Trả lời từng câu rồi ghép câu hoàn chỉnh theo cặp.", notes: "Phân biệt 'This is a…' vs 'These are…'." },
      { stage: "3. Step 3: Stand Up & Repeat Patterns", minutes: 16, slides: "7", color: "#15803D", teacherActivity: "GV làm mẫu 4 mẫu câu Unit 5, yêu cầu cả lớp ĐỨNG LÊN đọc lặp lại rõ ràng và chỉ vào trang phục tương ứng.", studentActivity: "Đứng dậy đọc to đồng thanh và thi đua theo dãy bàn.", notes: "Chú ý âm /ʃ/ trong T-shirt & shoes." },
      { stage: "4. Step 4: Extension (Pairs vs Singular) & Full Sentences", minutes: 7, slides: "8", color: "#7C3AED", teacherActivity: "Chơi sửa 3 câu lỗi kinh điển ('a jeans', 'a white socks', 'Hat!').", studentActivity: "Phát hiện lỗi sai về số ít/đôi và sửa thành câu đầy đủ.", notes: "Bước đệm cho Possessive Adjectives ở Lesson 20." },
      { stage: "5. Wrap-up & Homework", minutes: 5, slides: "9", color: "#475569", teacherActivity: "Chơi 'Stand Up If You Are Wearing…' (jeans / T-shirt / shoes), trao sao và giao BTVN.", studentActivity: "Đứng lên khi GV gọi đúng món đồ mình mặc và ghi BTVN.", notes: "Tổng thời lượng: 18 + 14 + 16 + 7 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Step 1 · 18'", title: "Unit 5 – I Like Clothes!", sub: "Lesson 19: Clothes Vocabulary & Sentence Building (60 phút)", type: "cover", heroImg: "/assets/hero_u5_clothes.jpg", bullets: ["7 Words: T-shirt, jeans, dress, skirt, shoes, socks, hat", "Phân biệt Trang phục 1 chiếc vs Đôi (jeans, shoes, socks)", "Golden Rule: Always speak in FULL sentences!"], notes: "Thời lượng: 3 phút." },
      { num: 2, tag: "Step 1 · 18'", title: "One Thing vs. A Pair (Đôi!)", sub: "Bí quyết dùng ‘It is a…’ vs ‘They are…’ cho trang phục", type: "grammar_visual", svgKey: "clo_jeans", leftTitle: "ONE ITEM (Số ít ➔ This is / It is a…)", leftBody: "a T-shirt · a dress · a skirt · a hat", leftNote: "Chỉ có 1 chiếc ➔ dùng ‘a’ và ‘is’!", rightTitle: "ALWAYS A PAIR! (Số nhiều ➔ These are / They are…)", rightBody: "blue jeans (2 ống) · blue shoes (2 chiếc) · white socks (2 chiếc)", rightNote: "KHÔNG dùng ‘a’ trước jeans, shoes, socks!", trapTitle: "So sánh nhanh ngay tại lớp:", traps: [{ before: "a T-shirt (1 chiếc áo)", after: "This is a red T-shirt.", why: "Dùng ‘a’ + ‘is’", svgKey: "clo_tshirt" }, { before: "shoes (1 đôi = 2 chiếc)", after: "These are blue shoes.", why: "Dùng ‘are’ (không dùng a)!", svgKey: "clo_shoes" }], notes: "Thời lượng: 5 phút." },
      { num: 3, tag: "Step 1 · 18'", title: "Clothes Flashcards Part 1 (Singular – Click lật)", sub: "T-shirt · dress · skirt · hat", type: "flashcards", prompt: "Đọc to 4 món đồ số ít + màu sắc:", items: [{ word: "T-shirt", ipa: "/ˈtiːʃɜːt/", vi: "áo phông", svgKey: "clo_tshirt", pattern: "This is a red T-shirt.", fact: "Capital T because it looks like letter T!" }, { word: "dress", ipa: "/dres/", vi: "váy liền", svgKey: "clo_dress", pattern: "It is a pink dress.", fact: "Plural: two dresses (+es)!" }, { word: "skirt", ipa: "/skɜːt/", vi: "chân váy", svgKey: "clo_skirt", pattern: "It is a green skirt.", fact: "Say /skɜːt/ clearly!" }, { word: "hat", ipa: "/hæt/", vi: "cái mũ", svgKey: "clo_hat", pattern: "This is a yellow sun hat.", fact: "Wear a hat on sunny days!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Step 1 · 18'", title: "Clothes Flashcards Part 2 (Pairs – Click lật)", sub: "jeans · shoes · socks", type: "flashcards", prompt: "Đọc to 3 món đồ dạng đôi (không dùng ‘a’!):", items: [{ word: "jeans", ipa: "/dʒiːnz/", vi: "quần bò", svgKey: "clo_jeans", pattern: "These are blue jeans.", fact: "2 legs ➔ always plural ‘jeans’!" }, { word: "shoes", ipa: "/ʃuːz/", vi: "đôi giày", svgKey: "clo_shoes", pattern: "These are blue shoes.", fact: "1 shoe + 1 shoe = a pair of shoes!" }, { word: "socks", ipa: "/sɒks/", vi: "đôi tất / vớ", svgKey: "clo_socks", pattern: "They are white socks.", fact: "Put on your socks before your shoes!" }], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Step 2 · 14'", title: "Step 2: Ask, Answer & Combine!", sub: "Hỏi 2 câu tách lẻ ➔ Ghép câu mô tả trang phục", type: "sentence_builder", svgKey: "clo_tshirt", q1: "What is this?", a1: "It is a T-shirt.", q2: "What colour is the T-shirt?", a2: "The T-shirt is red.", combined: "This is a red T-shirt!", ruleHint: "Với đồ dạng đôi hỏi: ‘What are these?’ ➔ ‘They are blue jeans.’", notes: "Thời lượng: 7 phút." },
      { num: 6, tag: "Step 2 · 14'", title: "Step 2: Pair Talk – Describe 4 Outfits", sub: "Luyện cặp mô tả màu sắc + trang phục", type: "grammar_pairs", patterns: [{ q: "Hat: What is it? Colour?", a: "This is a yellow hat." }, { q: "Skirt: What is it? Colour?", a: "It is a green skirt." }, { q: "Jeans: What are these?", a: "These are blue jeans." }, { q: "Socks: What are they?", a: "They are white socks." }], tip: "Kiểm tra cặp của bạn có nói nhầm ‘a jeans’ không nhé!", notes: "Thời lượng: 7 phút." },
      { num: 7, tag: "Step 3 · 16'", title: "Step 3: Stand Up & Repeat After Teacher!", sub: "Đứng lên chỉ vào trang phục và đọc to 4 mẫu câu", type: "patterns", banner: "🧍 STAND UP! Point & Say the Clothes Patterns!", cards: [{ svgKey: "clo_tshirt", label: "Pattern 1", text: "“This is a red T-shirt.”", bg: "#FEE2E2" }, { svgKey: "clo_jeans", label: "Pattern 2", text: "“These are blue jeans.”", bg: "#E0F2FE" }, { svgKey: "clo_dress", label: "Pattern 3", text: "“It is a pink dress.”", bg: "#FCE7F3" }, { svgKey: "clo_shoes", label: "Pattern 4", text: "“They are blue shoes.”", bg: "#DCFCE7" }], bankTitle: "Swap More Items:", bank: ["green skirt", "yellow hat", "white socks", "orange T-shirt"], notes: "Thời lượng: 16 phút." },
      { num: 8, tag: "Step 4 · 7'", title: "Step 4: Pairs Check & Full Sentences", sub: "Chữa 3 lỗi sai kinh điển về trang phục", type: "error_doctor", items: [{ wrong: "“It is a blue jeans.”", right: "“They are blue jeans.”", explain: "‘jeans’ luôn ở số nhiều, không dùng ‘a’ và ‘is’!" }, { wrong: "“Look! White socks!”", right: "“Look! They are white socks.”", explain: "Luôn nói đầy đủ cả câu!" }, { wrong: "“Two dress.”", right: "“I have got two dresses.”", explain: "dress tận cùng -ss thêm -es: dresses!" }], notes: "Thời lượng: 7 phút." },
      { num: 9, tag: "Wrap-up · 5'", title: "Wrap-up & Homework (Lesson 19)", sub: "Tổng kết 7 từ trang phục & chuẩn bị Lesson 20", type: "wrapup", takeaways: ["Singular (a + is): T-shirt, dress, skirt, hat", "Pairs (They are): jeans, shoes, socks", "Always speak in FULL sentences!"], hw: "Chép 7 từ trang phục + vẽ trang phục yêu thích tô màu và viết 4 câu mô tả bên dưới.", nextTitle: "Lesson 20: Unit 5 Grammar & Common English pp. 55–69", nextPreview: "I’m wearing… · He/She is wearing… · Possessive Adjectives (my, your, his, her)!", notes: "Thời lượng: 5 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 20: UNIT 5 - GRAMMAR & COMMON ENGLISH PP. 55-69 (60 MINUTES)
  // ==========================================================================
  {
    id: 20,
    code: "Lesson 20",
    unitGroup: "Unit 5 – I like clothes",
    unit: "Unit 5 – I like clothes",
    title: "Lesson 20: Unit 5 – Grammar (I’m wearing…) & Common English pp. 55–69",
    subtitle: "I’m wearing…, colours + Tính từ sở hữu (Possessive Adjectives) Common English tr. 55–69",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Tính từ sở hữu (Possessive Adjectives) – Sách Common English từ trang 55–69",
    objectives: {
      knowledge: [
        "Mô tả trang phục đang mặc bằng thì hiện tại tiếp diễn: 'I’m wearing a red T-shirt.', 'He/She is wearing…'",
        "Nắm vững và sử dụng đúng Tính từ sở hữu theo sách Common English tr. 55–69: my (của tôi), your (của bạn), his (của anh ấy), her (của cô ấy), our (của chúng tôi), their (của họ).",
      ],
      skills: ["Phân biệt đúng his vs her, hoàn thành bài tập Common English tr. 55–69 và mô tả trang phục của bạn cùng bàn."],
      attitude: "Quan sát tinh tế trang phục bạn bè đang mặc và nói lịch sự, đúng ngữ pháp.",
    },
    materials: ["Slide đồng bộ Lesson 20 (9 slides)", "Sách bổ trợ Common English tr. 55–69"],
    boardPlan: [
      "TRÁI (I’m wearing…): I am wearing + [a red T-shirt / blue jeans]. | He/She is wearing…",
      "GIỮA (Common English pp. 55–69): I ➔ my | you ➔ your | he ➔ his | she ➔ her | we ➔ our | they ➔ their",
      "PHẢI (Examples): His T-shirt is red. | Her skirt is green. | My shoes are blue.",
    ],
    anticipatedProblems: [
      { problem: "HS nhầm lẫn 'he/she' với 'his/her' ('He T-shirt is red' hoặc 'She is wearing his dress')", solution: "Quy tắc vàng: He/She đứng trước động từ (is); His/Her đứng trước ĐỒ VẬT (His T-shirt / Her dress)." },
      { problem: "HS nói 'I wearing...' (quên động từ to be 'am / ’m')", solution: "Nhấn mạnh dấu nối 'I’m-wearing' và 'He’s-wearing'!" },
    ],
    homework: "Hoàn thành bài tập còn lại trong sách Common English tr. 55–69 và viết 4 câu dùng my, his, her mô tả quần áo của em và 1 người bạn.",
    stages: [
      { stage: "1. Warm-up: Stand Up If You’re Wearing…", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "GV hô 'Stand up if you are wearing blue jeans / white socks / a T-shirt!' HS đứng lên nói 'I’m wearing…!'", studentActivity: "Lắng nghe, đứng lên và nói trọn câu về đồ mình đang mặc.", notes: "Giới thiệu tự nhiên cấu trúc I'm wearing." },
      { stage: "2. Grammar 1: I’m wearing… / He-She is wearing…", minutes: 14, slides: "3–4", color: "#EA580C", teacherActivity: "Dạy cấu trúc 'I’m wearing + [colour] + [clothes]' và 'He/She is wearing…'. Cho cặp hỏi–đáp về trang phục hôm nay.", studentActivity: "Mô tả trang phục của chính mình và bạn bên cạnh bằng câu đầy đủ.", notes: "Kiểm tra có đầy đủ 'am / is' trước 'wearing'." },
      { stage: "3. Grammar 2: Possessive Adjectives (Common English pp. 55–69)", minutes: 16, slides: "5–6", color: "#7C3AED", teacherActivity: "Dạy bảng Tính từ sở hữu theo sách Common English tr. 55–69 (I–my, you–your, he–his, she–her, we–our, they–their). Giải thích cặp dễ nhầm his/her + is/are.", studentActivity: "Đọc cặp đại từ–tính từ sở hữu và luyện đặt câu 'His ___ is… / Her ___ are…'.", notes: "Chú ý: Her socks ARE white (số nhiều dùng are!)." },
      { stage: "4. Guided Practice: Possessive Quiz & Grammar Doctor", minutes: 16, slides: "7–8", color: "#15803D", teacherActivity: "Cho HS làm Quiz chọn his/her/my/their (8') và chữa 4 câu lỗi Grammar Doctor Common English tr. 55–69 (8').", studentActivity: "Bấm chọn đáp án tương tác và giải thích lý do sửa lỗi.", notes: "Củng cố vững chắc trước bài 4 kỹ năng Lesson 21." },
      { stage: "5. Wrap-up & Homework", minutes: 8, slides: "9", color: "#475569", teacherActivity: "Tổng kết I'm wearing & Possessive Adjectives, giao BTVN sách Common English tr. 55–69.", studentActivity: "Nhắc lại bảng 6 tính từ sở hữu và ghi BTVN.", notes: "Tổng thời lượng: 6 + 14 + 16 + 16 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 5 – Grammar & Common English", sub: "Lesson 20: I’m wearing… & Possessive Adjectives pp. 55–69 (60 phút)", type: "cover", heroImg: "/assets/hero_u5_clothes.jpg", bullets: ["I’m wearing… / He-She is wearing… + colours", "Tính từ sở hữu: my, your, his, her, our, their (Common English tr. 55–69)", "Phân biệt is (1 món) vs are (đôi giày/quần/tất)"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "What Are You Wearing Today?", sub: "Chơi phản xạ nhanh nói về trang phục đang mặc", type: "flashcards", prompt: "Đứng dậy nếu em đang mặc món đồ này và nói ‘I’m wearing…’:", items: [{ word: "T-shirt", ipa: "I’m wearing a T-shirt.", vi: "áo phông", svgKey: "clo_tshirt", pattern: "I’m wearing a white/red T-shirt.", fact: "Remember ‘a’ before T-shirt!" }, { word: "jeans", ipa: "I’m wearing jeans.", vi: "quần bò", svgKey: "clo_jeans", pattern: "I’m wearing blue jeans.", fact: "NO ‘a’ before jeans!" }, { word: "shoes", ipa: "I’m wearing shoes.", vi: "đôi giày", svgKey: "clo_shoes", pattern: "I’m wearing blue shoes.", fact: "NO ‘a’ before shoes!" }, { word: "socks", ipa: "I’m wearing socks.", vi: "đôi tất", svgKey: "clo_socks", pattern: "I’m wearing white socks.", fact: "NO ‘a’ before socks!" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Grammar 1 · 14'", title: "Talk About Outfits: I’m / He’s / She’s Wearing…", sub: "Đừng quên động từ to be (’m / is) trước ‘wearing’!", type: "grammar_pairs", patterns: [{ q: "What are you wearing?", a: "I’m wearing a red T-shirt and blue jeans." }, { q: "What is he wearing? (Nam)", a: "He is wearing a red T-shirt and blue shoes." }, { q: "What is she wearing? (Mai)", a: "She is wearing a pink top, a green skirt, and a yellow hat!" }, { q: "What colour are her socks?", a: "Her socks are white." }], tip: "Tuyệt đối không bỏ quên ‘am / is’ (I wearing ❌ ➔ I’m wearing ✅)!", notes: "Thời lượng: 8 phút." },
      { num: 4, tag: "Grammar 1 · 14'", title: "Pair Check: Describe Your Partner!", sub: "Nhìn bạn bên cạnh và nói 2 câu về trang phục bạn mặc", type: "mingle", steps: ["Step 1: Look at your partner’s clothes.", "Step 2: Say ‘He/She is wearing…’", "Step 3: Describe the colours!", "Step 4: Partner says ‘Thank you!’"], dialogue: ["A: Look! Minh is wearing a blue T-shirt.", "A: He is wearing black shoes too!", "B: And Lan is wearing a pink dress and white socks!"], notes: "Thời lượng: 6 phút." },
      { num: 5, tag: "Grammar 2 · 16'", title: "Common English pp. 55–69: Possessive Adjectives", sub: "Tính từ sở hữu (của ai đó) luôn đứng TRƯỚC danh từ!", type: "grammar_visual", svgKey: "clo_hat", leftTitle: "SINGULAR OWNERS", leftBody: "I ➔ MY (của tôi) | You ➔ YOUR (của bạn) | He ➔ HIS (của anh ấy) | She ➔ HER (của cô ấy)", leftNote: "Ví dụ: My hat is yellow. / His T-shirt is red. / Her skirt is green.", rightTitle: "PLURAL OWNERS", rightBody: "We ➔ OUR (của chúng tôi) | They ➔ THEIR (của họ)", rightNote: "Sách bổ trợ Common English – trang 55–69!", trapTitle: "Chú ý ‘is’ vs ‘are’ đi cùng đồ vật:", traps: [{ before: "Her hat (1 chiếc mũ)", after: "Her hat IS yellow.", why: "1 món đồ dùng IS", svgKey: "clo_hat" }, { before: "His jeans (đôi/nhiều)", after: "His jeans ARE blue.", why: "jeans/shoes/socks dùng ARE!", svgKey: "clo_jeans" }], notes: "Thời lượng: 10 phút." },
      { num: 6, tag: "Grammar 2 · 16'", title: "Common English pp. 55–69: Matching Pairs", sub: "Ghi nhớ nhanh 6 cặp Đại từ ➔ Tính từ sở hữu", type: "interactive_quiz", mode: "ex3", prompt: "Kiểm tra bảng đối chiếu Common English tr. 55–69:", items: [{ prompt: "I (tôi) ➔ ___ bag", full: "my bag", reason: "của tôi" }, { prompt: "You (bạn) ➔ ___ pen", full: "your pen", reason: "của bạn" }, { prompt: "He (anh ấy) ➔ ___ T-shirt", full: "his T-shirt", reason: "của anh ấy" }, { prompt: "She (cô ấy) ➔ ___ dress", full: "her dress", reason: "của cô ấy" }, { prompt: "We (chúng tôi) ➔ ___ classroom", full: "our classroom", reason: "của chúng tôi" }, { prompt: "They (họ) ➔ ___ shoes", full: "their shoes", reason: "của họ" }], notes: "Thời lượng: 6 phút." },
      { num: 7, tag: "Practice · 16'", title: "Choose HIS or HER!", sub: "Chọn tính từ sở hữu đúng theo ảnh", type: "interactive_quiz", mode: "choice", options: ["his", "her"], prompt: "Chọn HIS (của nam) hay HER (của nữ):", items: [{ prompt: "1. Nam has a red T-shirt. ___ T-shirt is red.", answer: "his", full: "His T-shirt is red.", reason: "Nam = con trai ➔ his" }, { prompt: "2. Mai has a green skirt. ___ skirt is green.", answer: "her", full: "Her skirt is green.", reason: "Mai = con gái ➔ her" }, { prompt: "3. Look at the boy! ___ jeans are blue.", answer: "his", full: "His jeans are blue.", reason: "boy = nam ➔ his" }, { prompt: "4. Look at the girl! ___ hat is yellow.", answer: "her", full: "Her hat is yellow.", reason: "girl = nữ ➔ her" }], notes: "Thời lượng: 8 phút." },
      { num: 8, tag: "Practice · 16'", title: "Grammar Doctor: Common English pp. 55–69", sub: "Tìm và chữa bệnh 4 câu sai Unit 5", type: "error_doctor", items: [{ wrong: "I wearing a red T-shirt.", right: "I’m wearing a red T-shirt.", explain: "Thiếu động từ to be ‘am / ’m’ trước wearing!" }, { wrong: "He T-shirt is red.", right: "His T-shirt is red.", explain: "Đứng trước danh từ phải dùng tính từ sở hữu ‘His’!" }, { wrong: "Her shoes is blue.", right: "Her shoes are blue.", explain: "‘shoes’ là số nhiều nên phải dùng ‘are’!" }, { wrong: "Look at the girl! His dress is pink.", right: "Look at the girl! Her dress is pink.", explain: "Cô gái (girl) phải dùng ‘Her’!" }], notes: "Thời lượng: 8 phút." },
      { num: 9, tag: "Wrap-up · 8'", title: "Wrap-up & Homework (Lesson 20)", sub: "Tổng kết I’m wearing & Common English tr. 55–69", type: "wrapup", takeaways: ["I’m / He’s / She’s wearing + colour + clothes", "Possessive Adjectives (pp. 55–69): my, your, his, her, our, their", "jeans / shoes / socks go with ARE!"], hw: "Hoàn thành phần còn lại trong Common English tr. 55–69 và viết 4 câu dùng my/his/her tả trang phục.", nextTitle: "Lesson 21: Unit 5 – 4 Integrated Skills", nextPreview: "Listening (clothing description) · Speaking · Reading · Writing!", notes: "Thời lượng: 8 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 21: UNIT 5 - 4 SKILLS (60 MINUTES)
  // ==========================================================================
  {
    id: 21,
    code: "Lesson 21",
    unitGroup: "Unit 5 – I like clothes",
    unit: "Unit 5 – I like clothes",
    title: "Lesson 21: Unit 5 – 4 Integrated Skills (Outfits & Descriptions)",
    subtitle: "Listening (clothing description) · Speaking (what I’m wearing) · Reading (word choice) · Writing (sentences)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Tranh Trang phục chuẩn (Boy: red T-shirt, blue jeans, black shoes; Girl: pink dress, yellow hat, white socks)",
    objectives: {
      knowledge: ["Vận dụng trọn vẹn 7 từ trang phục, màu sắc, I’m/He-She is wearing và his/her trong 4 kỹ năng Starters."],
      skills: [
        "Listening: Nghe mô tả trang phục của 2 bạn nhỏ để xác định đúng màu & món đồ.",
        "Speaking: Mô tả bộ đồ em đang mặc và của bạn trên tranh.",
        "Reading: Đọc chọn từ đúng / Yes-No đối chiếu tranh.",
        "Writing: Sắp xếp chữ cái và viết câu hoàn chỉnh mô tả trang phục.",
      ],
      attitude: "Tỉ mỉ kiểm tra màu sắc, số nhiều (shoes/socks/jeans) và tính từ sở hữu (his/her).",
    },
    materials: ["Slide đồng bộ Lesson 21 (9 slides) với Tranh Trang phục chuẩn", "Phiếu 4 kỹ năng Unit 5"],
    boardPlan: [
      "GIỮA: Tranh Trang phục chuẩn (Boy Ben: red T-shirt, blue jeans, black shoes | Girl Lucy: pink dress, yellow hat, white socks, green skirt/bag)",
      "TRÁI (Speaking): What are you wearing? | What is Ben/Lucy wearing?",
      "PHẢI (Writing): Ben is wearing a red T-shirt and blue jeans. | Lucy’s hat is yellow.",
    ],
    anticipatedProblems: [
      { problem: "HS viết 'Ben is wearing red T-shirt' (thiếu mạo từ 'a')", solution: "Nhắc nguyên tắc: trang phục 1 chiếc (T-shirt, dress, skirt, hat) luôn có 'a'; đồ đôi (jeans, shoes, socks) không có 'a'." },
    ],
    homework: "Chuẩn bị cho Lesson 22 (Presentation): Chọn 1 bộ trang phục yêu thích (hoặc vẽ) để trình diễn ‘My Cool Outfit – Fashion Show’!",
    stages: [
      { stage: "1. Warm-up: Who Am I Wearing?", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Đọc 3 câu đố về trang phục (hat, jeans, shoes) để HS đoán tên món đồ bằng cả câu.", studentActivity: "Nghe gợi ý và đoán nhanh.", notes: "Khởi động phản xạ nghe từ khóa." },
      { stage: "2. Skill 1 – Listening: Clothing Description", minutes: 14, slides: "3–4", color: "#1E3A8A", teacherActivity: "Chiếu Tranh Trang phục chuẩn (Ben & Lucy). Đọc chậm 2 lần 4 đoạn mô tả trang phục & màu sắc. HS nghe và kiểm tra đáp án.", studentActivity: "Nghe kỹ 2 lần, ghi nhận trang phục của Ben và Lucy rồi đọc lại.", notes: "Script khớp 100% clothes_scene." },
      { stage: "3. Skill 2 – Speaking: What I’m Wearing", minutes: 14, slides: "5–6", color: "#15803D", teacherActivity: "Chia cặp hỏi–đáp về trang phục thật đang mặc hôm nay và trang phục trên tranh Ben & Lucy (8'), mời 3 cặp trình diễn (6').", studentActivity: "Thực hành nói trôi chảy ‘I’m wearing…’, ‘He/She is wearing…’.", notes: "Kiểm tra ‘a’ vs không ‘a’." },
      { stage: "4. Skill 3 – Reading: Word Choice & YES/NO", minutes: 11, slides: "7", color: "#EA580C", teacherActivity: "HS đọc 6 câu mô tả trang phục của Ben & Lucy, chọn YES/NO và sửa miệng câu sai.", studentActivity: "Quan sát kỹ màu mũ, váy, quần, giày trước khi chọn.", notes: "Đáp án: 1.YES, 2.NO (yellow hat), 3.YES, 4.NO (blue jeans), 5.YES, 6.NO (white socks)." },
      { stage: "5. Skill 4 – Writing: Unscramble & Outfit Sentences", minutes: 11, slides: "8", color: "#7C3AED", teacherActivity: "HS giải 4 từ xáo trộn và viết 3 câu hoàn chỉnh mô tả trang phục dùng ‘is wearing’ & ‘his/her’.", studentActivity: "Viết cẩn thận đúng chính tả vào phiếu/vở.", notes: "Kiểm tra chính tả jeans, shoes, T-shirt." },
      { stage: "6. Prep Lesson 22 & Homework", minutes: 4, slides: "9", color: "#475569", teacherActivity: "Dặn dò chuẩn bị trang phục hoặc tranh vẽ cho ngày hội Fashion Show Lesson 22.", studentActivity: "Ghi BTVN.", notes: "Tổng thời lượng: 6 + 14 + 14 + 11 + 11 + 4 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 5 – 4 Integrated Skills", sub: "Lesson 21: Listening · Speaking · Reading · Writing (60 phút)", type: "cover", heroImg: "/assets/hero_u5_clothes.jpg", bullets: ["Listening: Clothing description (Ben & Lucy)", "Speaking: What I’m wearing today", "Reading (Word choice / Yes-No) & Writing (Sentences)"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Clothes Riddles: Guess What!", sub: "Đoán tên trang phục qua 3 gợi ý", type: "riddles", items: [{ title: "Riddle 1", clue: "I am yellow. You wear me on your head in the sun!", answer: "It is a yellow hat!", svgKey: "clo_hat", bg: "#FEF9C3" }, { title: "Riddle 2", clue: "We are blue. You wear us on your two legs!", answer: "They are blue jeans!", svgKey: "clo_jeans", bg: "#E0F2FE" }, { title: "Riddle 3", clue: "We are a pair! You put us on before your shoes.", answer: "They are white socks!", svgKey: "clo_socks", bg: "#DCFCE7" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Listening · 14'", title: "Listening: What Are Ben & Lucy Wearing?", sub: "Nghe 4 đoạn mô tả trang phục trên tranh (2 lần)", type: "scene_listening", sceneKey: "clothes_scene", items: [{ id: 1, target: "Ben’s top", script: "Look at the boy! His name is Ben. He is wearing a bright red T-shirt.", answer: "Ben: red T-shirt" }, { id: 2, target: "Ben’s jeans & shoes", script: "Ben is also wearing blue jeans and black shoes.", answer: "Ben: blue jeans + black shoes" }, { id: 3, target: "Lucy’s dress & hat", script: "Now look at Lucy! She is wearing a pink dress and a yellow sun hat.", answer: "Lucy: pink dress + yellow hat" }, { id: 4, target: "Lucy’s socks & shoes", script: "Lucy has white socks and blue shoes. What a cool outfit!", answer: "Lucy: white socks + blue shoes" }], notes: "Thời lượng: 9 phút." },
      { num: 4, tag: "Listening · 14'", title: "Listening Check: Describe Both Friends!", sub: "Đọc lại trang phục của Ben & Lucy bằng câu đầy đủ", type: "grammar_pairs", patterns: [{ q: "What is Ben wearing?", a: "He is wearing a red T-shirt, blue jeans, and black shoes." }, { q: "What colour are Ben’s jeans?", a: "His jeans are blue." }, { q: "What is Lucy wearing?", a: "She is wearing a pink dress, a yellow hat, and white socks." }, { q: "What colour is Lucy’s hat?", a: "Her hat is yellow." }], tip: "Kiểm tra dùng đúng ‘His’ cho Ben và ‘Her’ cho Lucy!", notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Speaking · 14'", title: "Speaking: What Are You Wearing Today?", sub: "Hỏi–đáp theo cặp về bộ đồ em đang mặc & trên tranh", type: "scene_speaking", sceneKey: "clothes_scene", questions: [{ tag: "Q1", q: "What are you wearing today?", a: "I’m wearing [a blue T-shirt] and [black jeans]." }, { tag: "Q2", q: "What is Ben wearing?", a: "He is wearing a red T-shirt and blue jeans." }, { tag: "Q3", q: "What colour is Lucy’s dress?", a: "Her dress is pink!" }], roleA: ["What are you wearing today?", "What is Ben wearing?", "What colour are Lucy’s socks?"], roleB: ["I’m wearing a white T-shirt and blue jeans.", "He is wearing a red T-shirt and black shoes.", "Her socks are white!"], notes: "Thời lượng: 8 phút." },
      { num: 6, tag: "Speaking · 14'", title: "Speaking Spotlight: Fashion Reporter!", sub: "3 cặp lên bảng phỏng vấn như phóng viên nhí", type: "rehearsal_stage", stageBanner: "🎙️ FASHION REPORTER INTERVIEW", leftTitle: "Reporter Questions:", leftItems: ["• Hello! What are you wearing today?", "• What is your favourite colour?", "• Look at Lucy! What is she wearing?"], rightTitle: "Model Answers:", rightItems: ["• Today I’m wearing…", "• My favourite colour is…", "• She is wearing a pink dress and a yellow hat!"], notes: "Thời lượng: 6 phút." },
      { num: 7, tag: "Reading · 11'", title: "Reading: Look at the Picture. Write YES or NO!", sub: "Kiểm tra kỹ màu sắc & từng món đồ của Ben và Lucy", type: "scene_yesno", sceneKey: "clothes_scene", items: [{ id: 1, stmt: "Ben is wearing a red T-shirt.", answer: "yes", correction: "YES — Áo phông của Ben màu đỏ." }, { id: 2, stmt: "Lucy is wearing a blue hat.", answer: "no", correction: "NO — Mũ của Lucy màu VÀNG (yellow hat)." }, { id: 3, stmt: "Lucy’s dress is pink.", answer: "yes", correction: "YES — Váy của Lucy màu hồng." }, { id: 4, stmt: "Ben’s jeans are green.", answer: "no", correction: "NO — Quần jeans của Ben màu XANH DƯƠNG (blue)." }, { id: 5, stmt: "Ben is wearing black shoes.", answer: "yes", correction: "YES — Giày của Ben màu đen." }, { id: 6, stmt: "Lucy’s socks are red.", answer: "no", correction: "NO — Tất của Lucy màu TRẮNG (white socks)." }], notes: "Thời lượng: 11 phút." },
      { num: 8, tag: "Writing · 11'", title: "Writing: Unscramble & Write Sentences", sub: "Hoàn thành chính tả từ vựng & viết câu mô tả bộ đồ", type: "writing_tasks", sceneKey: "clothes_scene", unscramble: [{ scrambled: "r – e – d – s – s", answer: "dress", svgKey: "clo_dress" }, { scrambled: "j – e – n – a – s", answer: "jeans", svgKey: "clo_jeans" }, { scrambled: "s – h – e – o – s", answer: "shoes", svgKey: "clo_shoes" }, { scrambled: "s – k – i – t – r", answer: "skirt", svgKey: "clo_skirt" }], countOrWrite: [{ prompt: "1. Ben is wearing a ______ T-shirt.", answer: "red (Ben is wearing a red T-shirt.)" }, { prompt: "2. Lucy’s hat ______ yellow.", answer: "is (Lucy’s hat is yellow.)" }, { prompt: "3. Her socks ______ white.", answer: "are (Her socks are white.)" }], notes: "Thời lượng: 11 phút." },
      { num: 9, tag: "Wrap-up · 4'", title: "Ready for Lesson 22: Fashion Show!", sub: "Chuẩn bị bộ trang phục yêu thích cho buổi thuyết trình Unit 5", type: "wrapup", takeaways: ["Hoàn thành cả 4 kỹ năng Unit 5 – I like clothes", "Dùng đúng his/her, is/are và I’m wearing…"], hw: "Vẽ hoặc chọn 1 bộ trang phục yêu thích để buổi sau thuyết trình ‘My Cool Outfit – Fashion Show’!", nextTitle: "Lesson 22: Unit 5 Presentation – My Cool Outfit", nextPreview: "Fashion Show trên sân khấu mini & chấm 12 sao!", notes: "Thời lượng: 4 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 22: UNIT 5 - PRESENTATION (60 MINUTES)
  // ==========================================================================
  {
    id: 22,
    code: "Lesson 22",
    unitGroup: "Unit 5 – I like clothes",
    unit: "Unit 5 – I like clothes",
    title: "Lesson 22: Unit 5 – Presentation: My Cool Outfit (Fashion Show)",
    subtitle: "Thuyết trình trình diễn thời trang bằng tiếng Anh & Chấm Rubric 12 sao",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Khung bài nói 5 bước · Cue Card · Fashion Show Runway · Rubric 12 sao",
    objectives: {
      knowledge: ["Vận dụng từ vựng trang phục, màu sắc, I’m wearing… và tính từ sở hữu (my/his/her) để trình bày bộ trang phục."],
      skills: ["Tự tin trình diễn & thuyết trình 45 giây trên sàn diễn mini của lớp."],
      attitude: "Phong thái tự tin, vui tươi và cổ vũ nhiệt tình cho bạn.",
    },
    materials: ["Slide đồng bộ Lesson 22 (8 slides)", "Tranh trang phục / Cue Card & nhạc catwalk nhẹ", "Bảng Rubric 12 sao"],
    boardPlan: ["TRÁI: 5-Step Outfit Frame", "GIỮA: I’m wearing a [colour] [singular] & [colour] [jeans/shoes/socks]", "PHẢI: Fashion Show 12-Star Board"],
    anticipatedProblems: [
      { problem: "HS đọc 'I'm wearing a blue jeans' khi trình diễn", solution: "Nhắc lại quy tắc 'Pairs have NO a!' trước khi bước lên runway." },
    ],
    homework: "Ôn lại từ vựng và ngữ pháp của tất cả 5 Units (Hello! + Units 1–5) để chuẩn bị cho Lesson 23 (Practice Full Test 3)!",
    stages: [
      { stage: "1. Warm-up & Runway Confidence", minutes: 6, slides: "1–2", color: "#0284C7", teacherActivity: "Cho HS tập đi bước tự tin tại chỗ và nói to câu 'Look at my cool outfit! I’m wearing…'", studentActivity: "Luyện giọng to rõ và tạo dáng tự tin.", notes: "Tạo không khí Fashion Show hào hứng." },
      { stage: "2. Model Presentation & 5-Step Outfit Frame", minutes: 10, slides: "3–4", color: "#EA580C", teacherActivity: "Chiếu khung 5 bước và GV tự giới thiệu trang phục đang mặc làm mẫu trong 45 giây.", studentActivity: "Theo dõi mẫu và ghi chú phần trình bày của mình.", notes: "Nhấn mạnh kết hợp my + clothes." },
      { stage: "3. Cue Card Prep & Pair Rehearsal", minutes: 12, slides: "5", color: "#7C3AED", teacherActivity: "HS viết từ khóa 3 món đồ lên Cue Card (6') rồi tập thuyết trình cặp (6').", studentActivity: "Tập chỉ vào quần áo/tranh và nói 2 lượt cùng bạn.", notes: "Kiểm tra nhanh 'a' vs số nhiều." },
      { stage: "4. ESmart-Learning Mini Runway & Peer Check", minutes: 24, slides: "6", color: "#15803D", teacherActivity: "Mời từng HS bước lên sàn diễn mini trình bày 45 giây/bạn. Hỏi lớp: 'What is Nam wearing?'. Chấm Rubric 12 sao.", studentActivity: "Tự tin sải bước, tạo dáng và thuyết trình trọn 5 bước.", notes: "Vỗ tay cổ vũ mỗi bạn như show thực thụ." },
      { stage: "5. Rubric Feedback & Term Review Prep", minutes: 8, slides: "7–8", color: "#475569", teacherActivity: "Trao sao Rubric Unit 5, chúc mừng hoàn thành trọn 5 Units và dặn dò ôn thi Practice Test 3 (Lesson 23).", studentActivity: "Nhận sao và ghi BTVN.", notes: "Tổng thời lượng: 6 + 10 + 12 + 24 + 8 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 6'", title: "Unit 5 – Fashion Show Presentation!", sub: "Lesson 22: My Cool Outfit (60 phút)", type: "cover", heroImg: "/assets/hero_u5_clothes.jpg", bullets: ["Tỏa sáng trên sàn diễn thời trang mini ESmart-Learning!", "Kết hợp I’m wearing… + Colours + Possessive Adjectives", "Chinh phục 12-Star Speaker Unit 5!"], notes: "Thời lượng: 2 phút." },
      { num: 2, tag: "Warm-up · 6'", title: "Runway Voice Warm-up!", sub: "Khởi động giọng nói & phong thái siêu mẫu nhí", type: "voice_warmup", levels: [{ label: "Whisper 🤫", text: "“Look at my cool outfit!”", bg: "#E0F2FE", bd: "#0284C7" }, { label: "Friendly 😊", text: "“I’m wearing a bright T-shirt!”", bg: "#FEF9C3", bd: "#EA580C" }, { label: "12-STAR MODEL! 🌟", text: "“I LOVE MY CLOTHES! THANK YOU!”", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 4 phút." },
      { num: 3, tag: "Model · 10'", title: "5-Step ‘My Cool Outfit’ Frame", sub: "Khung bài nói chuẩn Unit 5", type: "speech_frame", defaultVars: { name: "Khoa", age: "nine", item1: "a red T-shirt and blue jeans", item2: "black shoes and a yellow hat" }, frame: [{ step: "1. Greet", template: "Hello everyone! My name is ___. I’m ___ years old.", example: "Hello everyone! My name is Khoa. I’m nine years old." }, { step: "2. Topic", template: "Today I want to show you my cool outfit!", example: "Today I want to show you my cool outfit!" }, { step: "3. Wearing", template: "Look! I’m wearing a [colour] [item] and [colour] [jeans/shoes].", example: "Look! I’m wearing a red T-shirt and blue jeans." }, { step: "4. Detail", template: "My [item] is [colour]. My [shoes/socks] are [colour]!", example: "My hat is yellow, and my shoes are black!" }, { step: "5. End", template: "I love my clothes! Thank you for watching!", example: "I love my clothes! Thank you for watching!" }], notes: "Thời lượng: 5 phút." },
      { num: 4, tag: "Model · 10'", title: "Teacher’s Model Runway Talk", sub: "Nghe giáo viên trình diễn mẫu", type: "model_talk", heroImg: "/assets/hero_u5_clothes.jpg", label: "🎤 TEACHER’S MODEL TALK", lines: ["“Hello everyone! My name is Khoa. I’m nine years old.", "Today I want to show you my cool outfit!", "Look! I’m wearing a red T-shirt and blue jeans.", "My favourite shoes are black, and I have a yellow hat too!", "I love my clothes! Thank you for listening!”"], notes: "Thời lượng: 5 phút." },
      { num: 5, tag: "Prep & Pair · 12'", title: "Cue Card Prep & Runway Rehearsal", sub: "6 phút ghi từ khóa + 6 phút tập trình diễn theo cặp", type: "rehearsal_stage", stageBanner: "📝 CHECK ‘I’M WEARING’ & ‘IS / ARE’!", leftTitle: "Outfit Cue Card (6'):", leftItems: ["• Name & Age", "• Top (T-shirt / dress) + colour", "• Bottom / Pairs (jeans / skirt / shoes / socks)", "⚠️ Không viết ‘a jeans’ hay ‘a shoes’!"], rightTitle: "Pair Rehearsal (6'):", rightItems: ["1) Point to each item you wear/drew.", "2) Practise all 5 steps loudly (2x).", "3) Partner claps & checks: ✓ I’m wearing… ✓ My…"], notes: "Thời lượng: 12 phút." },
      { num: 6, tag: "Present · 24'", title: "ESmart-Learning Mini Fashion Runway: Showtime!", sub: "Từng bạn tự tin bước lên sân khấu chia sẻ bộ đồ yêu thích!", type: "rehearsal_stage", stageBanner: "🌟 MINI FASHION SHOW · MY COOL OUTFIT 🌟", leftTitle: "Model Checklist:", leftItems: ["• Walk proudly & smile!", "• Point to your outfit / picture", "• Speak loudly in FULL sentences!"], rightTitle: "Audience Check:", rightItems: ["• What is your friend wearing?", "• What colour are their shoes/jeans?", "• Give a huge round of applause!"], notes: "Thời lượng: 24 phút." },
      { num: 7, tag: "Feedback · 8'", title: "Unit 5 Presentation Rubric (12 Stars)", sub: "Chấm điểm 4 tiêu chí & Trao sao Unit 5", type: "rubric_interactive", rubric: PRESENTATION_RUBRIC, notes: "Thời lượng: 5 phút." },
      { num: 8, tag: "Wrap-up · 8'", title: "All 5 Units Complete! Next: Practice Test 3", sub: "Chúc mừng hoàn thành toàn bộ bài mới của Starter 1!", type: "wrapup", takeaways: ["Hoàn thành xuất sắc toàn bộ Hello! + Units 1–5", "Tự tin thuyết trình 5 chủ đề bằng tiếng Anh chuẩn Pre-A1!"], hw: "Ôn lại từ vựng và ngữ pháp cả 5 Units (Animals, Home, Family, Food, Clothes) để buổi sau thi thử Practice Full Test 3!", nextTitle: "Lesson 23: Practice Full Test 3", nextPreview: "Comprehensive Units 1–5 Review & Flipbuilder Test 3!", notes: "Thời lượng: 3 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 23: PRACTICE FULL TEST 3 (60 MINUTES)
  // ==========================================================================
  {
    id: 23,
    code: "Lesson 23",
    unitGroup: "Practice & Final Tests",
    unit: "Practice test",
    title: "Lesson 23: Practice Full Test 3 (Comprehensive Units 1–5 Review)",
    subtitle: "Tổng ôn 5 Chủ đề & Thực hành Full Test 3 trên Flipbuilder (Pre A1 Starters)",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Bộ đề Flipbuilder: https://online.flipbuilder.com/sdtta/rubf/",
    objectives: {
      knowledge: ["Hệ thống hóa toàn bộ từ vựng (50–150 từ) & ngữ pháp từ Hello! đến Unit 5 (a/an, prepositions, He/She, like, I'm wearing, his/her, plural)."],
      skills: ["Làm trọn vẹn Practice Full Test 3 theo đúng áp lực thời gian và sửa triệt để các lỗi sai trước kỳ Final Test."],
      attitude: "Bình tĩnh, tự tin, rà soát bài cẩn thận trước khi nộp.",
    },
    materials: ["Slide đồng bộ Lesson 23 (8 slides)", "Link Flipbuilder: https://online.flipbuilder.com/sdtta/rubf/", "Phiếu trả lời Full Test 3"],
    boardPlan: [
      "TRÁI (5 Units Map): U1 Animals · U2 At home · U3 Family · U4 Food · U5 Clothes",
      "GIỮA (Test 3 Flow): Warm-up Quiz (10') ➔ Listening Test 3 (15') ➔ R&W Test 3 (20') ➔ Speaking Check (10') ➔ Error Review (5')",
      "PHẢI (Flipbuilder): https://online.flipbuilder.com/sdtta/rubf/",
    ],
    anticipatedProblems: [
      { problem: "HS bị quên kiến thức cũ của Unit 1 & 2 (đặc biệt giới từ & sheep/fish)", solution: "Cho làm Quick 5-Unit Lightning Quiz ở đầu giờ để kích hoạt lại toàn bộ trí nhớ." },
    ],
    homework: "Ôn lại các câu làm sai ở Full Test 3 và nghỉ ngơi thật tốt để buổi sau thi chính thức Lesson 24 (Final Test) đạt 15/15 khiên Cambridge!",
    stages: [
      { stage: "1. Warm-up: 5-Unit Super Quiz", minutes: 10, slides: "1–2", color: "#0284C7", teacherActivity: "Tổ chức trò chơi tổng ôn 5 câu hỏi đại diện cho 5 Units (Animals, Home, Family, Food, Clothes).", studentActivity: "Trả lời nhanh theo nhóm để kích hoạt toàn bộ từ vựng khóa học.", notes: "Ôn tập trực tiếp các bẫy kinh điển." },
      { stage: "2. Practice Test 3: Listening Section", minutes: 15, slides: "3–4", color: "#1E3A8A", teacherActivity: "Mở Flipbuilder (rubf) phần Full Test 3 Listening. Phát 2 lượt, nhắc kỹ chiến thuật nghe tên/số/màu sắc/vị trí và chữa đáp án.", studentActivity: "Làm bài Listening nghiêm túc trên phiếu và đối chiếu kết quả.", notes: "Kiểm tra lại viết hoa tên riêng." },
      { stage: "3. Practice Test 3: Reading & Writing Section", minutes: 20, slides: "5–6", color: "#EA580C", teacherActivity: "Cho HS làm trọn phần Reading & Writing của Test 3 (12') rồi chữa chi tiết từng phần Yes/No, Unscramble, Gap-fill (8').", studentActivity: "Hoàn thành bài đọc viết độc lập và tự sửa lỗi chính tả.", notes: "Lưu ý các bẫy a/an, -s/-es/-ies và is/are." },
      { stage: "4. Speaking Simulation: All 5 Topics", minutes: 10, slides: "7", color: "#15803D", teacherActivity: "Mô phỏng nhanh các câu hỏi cá nhân cuối bài thi Starters Speaking (tên, tuổi, gia đình, đồ ăn yêu thích, trang phục đang mặc).", studentActivity: "Phản xạ trả lời bằng câu đầy đủ trong 30 giây.", notes: "Khen ngợi sự trôi chảy so với Lesson 1." },
      { stage: "5. Final Exam Prep & Homework", minutes: 5, slides: "8", color: "#475569", teacherActivity: "Nhắc lịch thi Lesson 24, dặn HS chuẩn bị bút chì, tẩy, bút màu và chúc các em tự tin đạt kết quả cao.", studentActivity: "Ghi nhớ các lưu ý quan trọng cho buổi thi tổng kết.", notes: "Tổng thời lượng: 10 + 15 + 20 + 10 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Warm-up · 10'", title: "Practice Full Test 3 (Units 1–5)", sub: "Lesson 23: Tổng ôn toàn khóa Starter 1 (60 phút)", type: "cover", heroImg: "/assets/hero_l3_park.jpg", bullets: ["Tổng hợp kiến thức Hello! + Units 1–5", "Thực hành bộ đề Flipbuilder: Full Test 3", "Sửa triệt để các lỗi sai trước Final Test!"], notes: "Thời lượng: 3 phút." },
      { num: 2, tag: "Warm-up · 10'", title: "5-Unit Super Quiz!", sub: "Thử tài 5 câu đại diện cho cả 5 Units", type: "interactive_quiz", mode: "choice", options: ["A", "B"], prompt: "Chọn đáp án đúng cho mỗi câu:", items: [{ prompt: "1. (U1) Plural of ‘fish’? (A: two fish / B: two fishes)", answer: "A", full: "A: two fish", reason: "fish giữ nguyên!" }, { prompt: "2. (U2) The clock is ___ the window and door. (A: next to / B: between)", answer: "B", full: "B: between", reason: "giữa 2 vật dùng between!" }, { prompt: "3. (U3) Plural of ‘baby’? (A: two babys / B: two babies)", answer: "B", full: "B: two babies", reason: "phụ âm + y ➔ -ies!" }, { prompt: "4. (U4) Would you like some bread? (A: Yes, please! / B: Yes, I do.)", answer: "A", full: "A: Yes, please!", reason: "Đáp lại lời mời dùng Yes, please!" }, { prompt: "5. (U5) Look at Ben! ___ jeans are blue. (A: He / B: His)", answer: "B", full: "B: His jeans", reason: "Tính từ sở hữu đứng trước jeans!" }], notes: "Thời lượng: 7 phút." },
      { num: 3, tag: "Test 3 Guide · 15'", title: "Launch Practice Full Test 3 (Flipbuilder)", sub: "Thực hành đề thi thử số 3 chuẩn Cambridge Pre A1 Starters", type: "exam_guide", titleBadge: "Flipbuilder Practice Test 3", url: "https://online.flipbuilder.com/sdtta/rubf/", sections: [{ part: "Listening Test 3", time: "15 phút", focus: "Nghe tên, số đếm, đồ vật trong phòng, thức ăn & quần áo", tip: "Đọc trước tranh 15 giây trước khi băng chạy!" }, { part: "Reading & Writing Test 3", time: "20 phút", focus: "Tick/Cross, Yes/No, Unscramble, Gap-fill, 1-word answers", tip: "Kiểm tra chính tả từng chữ cái & số nhiều!" }, { part: "Speaking Test 3", time: "10 phút", focus: "Trả lời câu hỏi cá nhân qua 5 chủ đề đã học", tip: "Nói to, mỉm cười & trả lời ĐỦ CÂU!" }], sampleQs: [{ q: "Ready to open Full Test 3?", options: ["Listening First", "R&W Next"], answer: "Good luck!" }], notes: "Thời lượng: 5 phút chuẩn bị trước khi mở đề." },
      { num: 4, tag: "Listening · 15'", title: "Listening Checklist During Test 3", sub: "3 bước vàng để đạt trọn 5/5 khiên Listening", type: "tips_grid", cards: [{ title: "1. Look First 👀", desc: "Nhìn tranh và đoán sẵn từ vựng trước khi nghe!", bg: "#E0F2FE", bd: "#0284C7" }, { title: "2. Catch Keywords 👂", desc: "Bắt nhanh Tên riêng, Màu sắc, Số lượng và Giới từ!", bg: "#FEF9C3", bd: "#EA580C" }, { title: "3. Double-Check ✅", desc: "Dùng lượt nghe thứ 2 để kiểm tra lại đáp án!", bg: "#DCFCE7", bd: "#15803D" }, { title: "4. Stay Calm 😊", desc: "Lỡ 1 câu cứ bình tĩnh nghe tiếp câu sau ngay!", bg: "#FCE7F3", bd: "#DB2777" }], notes: "Thời lượng: 10 phút nghe bài Test 3." },
      { num: 5, tag: "Reading & Writing · 20'", title: "Reading & Writing: Top 4 Trap Checks", sub: "Kiểm tra nhanh trước khi hoàn thành Test 3", type: "error_doctor", items: [{ wrong: "Viết ‘an yellow cat’", right: "a yellow cat", explain: "Chữ ‘y’ đứng ngay sau mạo từ là phụ âm!" }, { wrong: "Viết ‘two sheeps’ / ‘two mangos’", right: "two sheep / two mangoes", explain: "Cẩn thận danh từ đặc biệt U1 & U4!" }, { wrong: "Quên kiểm tra chữ cái thừa khi Unscramble", right: "Đếm tổng số chữ cái đề cho = số chữ viết ra", explain: "Mẹo chống sót hoặc dư chữ trong Starters Part 3!" }, { wrong: "Điền 2–3 từ vào ô Part 5 (chỉ yêu cầu ONE WORD)", right: "Chỉ viết ĐÚNG 1 TỪ duy nhất!", explain: "Luôn đọc kỹ đề bài Part 5!" }], notes: "Thời lượng: 12 phút làm + 8 phút chữa lỗi." },
      { num: 6, tag: "Reading & Writing · 20'", title: "Mixed Unscramble & Count Challenge", sub: "Kiểm tra chéo từ vựng 5 chủ đề", type: "writing_tasks", unscramble: [{ scrambled: "g – o – t – a", answer: "goat", svgKey: "animal_goat" }, { scrambled: "u – c – p – o – b – a – r – d", answer: "cupboard", svgKey: "home_cupboard" }, { scrambled: "g – a – r – n – d – m – a", answer: "grandma", svgKey: "fam_grandparents" }, { scrambled: "j – e – n – a – s", answer: "jeans", svgKey: "clo_jeans" }], countOrWrite: [{ prompt: "1. What is the plural of ‘mango’?", answer: "mangoes" }, { prompt: "2. Complete: She ___ wearing a pink dress.", answer: "is" }, { prompt: "3. Complete: The clock is ___ the window and door.", answer: "between" }], notes: "Ôn bổ trợ ngay sau bài R&W." },
      { num: 7, tag: "Speaking · 10'", title: "Starters Speaking: Personal Questions", sub: "Luyện phản xạ 5 câu hỏi cá nhân cuối bài thi nói", type: "grammar_pairs", patterns: [{ q: "1. What’s your name? How old are you?", a: "My name is ___. I’m ___ years old." }, { q: "2. What’s your favourite animal?", a: "My favourite animal is a [yellow cat / brown horse]." }, { q: "3. How many people are in your family?", a: "There are [four] people in my family." }, { q: "4. What do you like eating? / What are you wearing?", a: "I like [apples and rice]. Today I’m wearing [a T-shirt and jeans]." }], tip: "Luôn nhìn thẳng giám khảo, cười tươi và trả lời ít nhất 1 câu đầy đủ!", notes: "Thời lượng: 10 phút." },
      { num: 8, tag: "Wrap-up · 5'", title: "Ready for Lesson 24: Final Test Day!", sub: "Chuẩn bị tâm thế tốt nhất cho kỳ thi tổng kết khóa Starter 1", type: "wrapup", takeaways: ["Đã hoàn thành Practice Full Test 3 qua cả 5 Units", "Nắm rõ toàn bộ chiến thuật tránh mất điểm Starters"], hw: "Xem lại những câu làm nhầm ở Test 3, chuẩn bị đầy đủ bút chì, tẩy và bút màu cho buổi thi tổng kết Lesson 24!", nextTitle: "Lesson 24: Final Test & Starters Celebration!", nextPreview: "Full Test 3, 4 · 1-on-1 Speaking · Graduation Certificates!", notes: "Thời lượng: 5 phút." },
    ],
  },

  // ==========================================================================
  // LESSON 24: FINAL TEST 3 & 4 (60 MINUTES)
  // ==========================================================================
  {
    id: 24,
    code: "Lesson 24",
    unitGroup: "Practice & Final Tests",
    unit: "Test",
    title: "Lesson 24: Final Test (Full Test 3, 4) & End-of-Term Celebration",
    subtitle: "Đánh giá tổng kết cuối khóa P2A Starter 1 · Flipbuilder Full Test 3, 4",
    durationMin: 60,
    ageLevel: "8–9 tuổi | P2A – Get Ready for Starter 1 (Pre-A1)",
    supplementary: "Bộ đề Flipbuilder: https://online.flipbuilder.com/sdtta/rubf/ (Khuyến nghị chấm chính thức bằng Full Test 4)",
    objectives: {
      knowledge: ["Đánh giá toàn diện năng lực Pre A1 Starters Digital sau 24 buổi học (Hello! + Units 1–5)."],
      skills: ["Hoàn thành độc lập 3 phần thi chuẩn Cambridge: Listening, Reading & Writing, và 1-on-1 Speaking."],
      attitude: "Trung thực, tự tin, bình tĩnh trong phòng thi và tự hào về thành quả học tập.",
    },
    materials: [
      "Slide đồng bộ Lesson 24 (8 slides)",
      "Bộ đề thi chính thức Flipbuilder (Full Test 4 / Test 3 review): https://online.flipbuilder.com/sdtta/rubf/",
      "Phiếu bài thi chính thức & Bút màu, bút chì, tẩy",
      "Giấy chứng nhận / Sticker chúc mừng hoàn thành P2A Starter 1",
    ],
    boardPlan: [
      "TRÁI (Exam Schedule 60'): 5' Setup & Rules ➔ 15' Listening ➔ 20' Reading & Writing ➔ 15' Speaking 1-on-1 ➔ 5' Celebration!",
      "GIỮA (Exam Rules): Quiet & Focused · Check Spelling · Write Clearly · Smile in Speaking!",
      "PHẢI (Next Level): P2A Starter 1 ➔ P2B Get Ready for Starter 2 (Units 6–10)!",
    ],
    anticipatedProblems: [
      { problem: "HS hồi hộp khi vào thi chính thức hoặc xoay sang hỏi bài bạn", solution: "Sắp xếp chỗ ngồi giãn cách, nhắc tinh thần tự lập ngay từ 5' đầu và khen động viên tâm lý." },
      { problem: "Lưu ý khung Excel: Lesson 23 đã luyện Full Test 3 và Lesson 24 ghi 'Full test 3,4'", solution: "GV dùng Full Test 4 làm bài kiểm tra đánh giá mới hoàn toàn và dùng phần chọn lọc Test 3 nếu cần bổ trợ/chấm lại." },
    ],
    homework: "Chúc mừng các em hoàn thành xuất sắc P2A – Get Ready for Starter 1! Hẹn gặp lại ở cấp độ tiếp theo: P2B – Get Ready for Starter 2 (Units 6–10)!",
    stages: [
      { stage: "1. Exam Setup, Seating & Rules", minutes: 5, slides: "1–2", color: "#0284C7", teacherActivity: "Ổn định chỗ ngồi thi nghiêm túc, phát giấy thi và bút màu. Nhắc quy chế phòng thi và khích lệ tinh thần các em.", studentActivity: "Kiểm tra bút chì, tẩy, bút màu và viết Họ Tên – Ngày thi lên phiếu.", notes: "Bật bộ đề Flipbuilder Test 4 sẵn sàng." },
      { stage: "2. Final Listening Exam", minutes: 15, slides: "3", color: "#1E3A8A", teacherActivity: "Tổ chức thi phần Listening (phát âm thanh chuẩn 2 lượt, không giải thích gợi ý đáp án trong lúc thi).", studentActivity: "Tập trung tuyệt đối lắng nghe và hoàn thành tất cả các phần Listening.", notes: "Thu hoặc giữ yên phiếu để sang phần R&W." },
      { stage: "3. Final Reading & Writing Exam", minutes: 20, slides: "4–5", color: "#EA580C", teacherActivity: "Phát hiệu lệnh bắt đầu 20 phút thi Reading & Writing. Quan sát phòng thi, báo mốc còn 5 phút để HS rà soát lỗi chính tả và thu bài.", studentActivity: "Làm bài độc lập, kiểm tra kỹ Yes/No, Unscramble và -s/-es trước khi nộp.", notes: "Thu toàn bộ bài thi giấy sau khi hết 20 phút." },
      { stage: "4. Final Speaking 1-on-1 Rotation", minutes: 15, slides: "6", color: "#15803D", teacherActivity: "Gọi lần lượt từng HS lên bàn giám khảo thi nói 1-on-1 (mỗi HS 1.5–2' qua 4 phần: chỉ tranh, đặt vật, trả lời 3 câu hỏi tranh & 2 câu cá nhân). Trong lúc chờ, các bạn khác làm hoạt động tô màu yên lặng.", studentActivity: "Từng em tự tin đối đáp 1-on-1 với giám khảo bằng câu đầy đủ.", notes: "Chấm điểm Speaking theo bảng khiên 1–5." },
      { stage: "5. Celebration, Feedback & P2B Roadmap", minutes: 5, slides: "7–8", color: "#475569", teacherActivity: "Chúc mừng cả lớp hoàn thành khóa P2A Get Ready for Starter 1, trao sticker khen thưởng và giới thiệu lộ trình lên P2B – Starter 2!", studentActivity: "Vỗ tay ăn mừng, nhận quà khen thưởng và ghi nhớ lộ trình lên lớp mới.", notes: "Tổng thời lượng: 5 + 15 + 20 + 15 + 5 = 60 phút." },
    ],
    slides: [
      { num: 1, tag: "Setup · 5'", title: "Final Test Day! (Full Test 3 & 4)", sub: "Lesson 24: Đánh giá tổng kết P2A – Get Ready for Starter 1 (60 phút)", type: "cover", heroImg: "/assets/hero_l5_presentation.jpg", bullets: ["Cambridge Pre A1 Starters Digital Assessment", "3 Parts: Listening (15') · Reading & Writing (20') · Speaking (15')", "You are ready — Do your very best! 🌟"], notes: "Thời lượng: 2 phút. Tạo tâm lý tự tin, không gây áp lực quá mức cho HS 8–9 tuổi." },
      { num: 2, tag: "Setup · 5'", title: "Exam Room Rules & Tools Check", sub: "Kiểm tra dụng cụ & 3 quy tắc phòng thi nghiêm túc", type: "rules", songBox: "Check your desk: 1 Pencil + 1 Eraser + Colour Pencils + Your Big Smile!", rules: [{ num: "Rule 1", title: "Do Your Own Work", desc: "Tự làm bài độc lập, không nhìn bài bạn", bg: "#E0F2FE", bd: "#0284C7" }, { num: "Rule 2", title: "Listen Quietly", desc: "Giữ im lặng tuyệt đối khi băng Listening chạy", bg: "#FEF9C3", bd: "#EA580C" }, { num: "Rule 3", title: "Check Everything", desc: "Kiểm tra lại tên, chính tả & số lượng trước khi nộp", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 3 phút." },
      { num: 3, tag: "Listening · 15'", title: "PART 1: FINAL LISTENING EXAM", sub: "15 phút · Nghe kỹ 2 lần qua Flipbuilder Full Test 4", type: "exam_guide", titleBadge: "Open Flipbuilder Final Test (rubf)", url: "https://online.flipbuilder.com/sdtta/rubf/", sections: [{ part: "Listening Exam (15')", time: "Play Audio 2x", focus: "GV mở phần Listening của Full Test 4 (và đối chiếu Test 3 nếu cần)", tip: "Học sinh giữ im lặng, tập trung nghe tên, màu sắc, số lượng & vị trí." }], sampleQs: [], notes: "Thời lượng: 15 phút thi Listening nghiêm túc." },
      { num: 4, tag: "Reading & Writing · 20'", title: "PART 2: READING & WRITING EXAM", sub: "20 phút · Làm bài độc lập & Kiểm tra chính tả cẩn thận", type: "exam_guide", titleBadge: "Reading & Writing Countdown (20')", url: "https://online.flipbuilder.com/sdtta/rubf/", sections: [{ part: "Reading & Writing (20')", time: "Individual Work", focus: "Hoàn thành đủ 5 phần của đề thi viết trên giấy / thiết bị", tip: "Nhớ kiểm tra chữ cái cuối -s/-es và các từ đặc biệt: sheep, fish, rice, bread, jeans!" }], sampleQs: [], notes: "Thời lượng: 15 phút làm bài tập trung." },
      { num: 5, tag: "Reading & Writing · 20'", title: "5-Minute Final Check!", sub: "Rà soát 4 điểm trước khi nộp bài Reading & Writing", type: "tips_grid", cards: [{ title: "1. Write Your Name ✍️", desc: "Đã viết rõ Họ & Tên lên tờ giấy thi chưa?", bg: "#E0F2FE", bd: "#0284C7" }, { title: "2. Count Again 🔢", desc: "Đếm lại lần nữa các câu YES / NO và câu số lượng!", bg: "#FEF9C3", bd: "#EA580C" }, { title: "3. Check Spelling 🔤", desc: "Đủ chữ cái? Không dư chữ khi Unscramble?", bg: "#DCFCE7", bd: "#15803D" }, { title: "4. Check Plurals ⭐", desc: "cats, boxes, babies, mangoes, fish, sheep!", bg: "#FCE7F3", bd: "#DB2777" }], notes: "Thời lượng: 5 phút cuối giờ thu bài." },
      { num: 6, tag: "Speaking · 15'", title: "PART 3: 1-ON-1 SPEAKING EXAM", sub: "Lần lượt từng học sinh lên bàn giám khảo thi Nói (~1.5–2'/bạn)", type: "rehearsal_stage", stageBanner: "🎙️ 1-ON-1 CAMBRIDGE STARTERS SPEAKING", leftTitle: "4 Speaking Tasks:", leftItems: ["1) Point to objects on the scene card", "2) Place small cards (in/on/under/next to)", "3) Answer 3 questions about the picture", "4) Answer 2 personal questions in FULL sentences!"], rightTitle: "Quiet Activity (While Waiting):", rightItems: ["• Tô màu bức tranh khen thưởng Starters", "• Đọc nhẩm lại bảng từ vựng Unit 1–5", "• Giữ trật tự cho bạn thi nói thật tốt!"], notes: "Thời lượng: 15 phút. GV chấm trực tiếp thang 5 khiên cho từng em." },
      { num: 7, tag: "Celebration · 5'", title: "CONGRATULATIONS, STARTER 1 GRADUATES!", sub: "Chúc mừng cả lớp hoàn thành xuất sắc 24 buổi P2A Starter 1!", type: "voice_warmup", levels: [{ label: "5 Units Mastered 🏆", text: "Hello! · Animals · At home · Family · Food · Clothes", bg: "#E0F2FE", bd: "#0284C7" }, { label: "150 Words & Grammar ⭐", text: "Full Sentences · Prepositions · Plurals · Presentations", bg: "#FEF9C3", bd: "#EA580C" }, { label: "PROUD OF YOU! 🎉", text: "YOU ARE PRE-A1 STARTERS CHAMPIONS!", bg: "#DCFCE7", bd: "#15803D" }], notes: "Thời lượng: 3 phút phát sticker / khen thưởng." },
      { num: 8, tag: "Wrap-up · 5'", title: "Next Adventure: P2B – Get Ready for Starter 2!", sub: "Hẹn gặp lại các em ở cấp độ tiếp theo (Units 6–10)", type: "wrapup", takeaways: ["Đã hoàn thành trọn vẹn 24 buổi P2A – Get Ready for Starter 1", "Sẵn sàng chinh phục chứng chỉ Pre A1 Starters Digital!"], hw: "Chúc mừng cả lớp! Hẹn gặp lại ở khóa P2B – Get Ready for Starter 2 (Unit 6: Look at us!, Unit 7: We love school!, Unit 8: In the playground, Unit 9: My hobbies, Unit 10: Your day).", nextTitle: "P2B – Get Ready for Starter 2 (Units 6–10)", nextPreview: "Unit 6 – Look at us! (head, hair, eyes, ears, mouth, arm, leg, hand)", notes: "Thời lượng: 2 phút cuối kết thúc khóa học." },
    ],
  },
];

module.exports = LESSONS_PART4;
