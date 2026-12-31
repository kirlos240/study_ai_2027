/* =====================================================================
   Automata & Complexity Study Hub (AI 311) — Complete Bilingual Dataset
   Dr. Mahmoud Emam · Menoufia Univ. Faculty of AI · BY Kerolos Tadros
   ===================================================================== */
window.STUDY_DATA = {
  "course": {
    "code": "AI 311",
    "title": "Introduction to Automata & Complexity Theory",
    "titleAr": "مقدمة في الأوتوماتا ونظرية التعقيد",
    "instructor": "Dr. Mahmoud Emam",
    "faculty": "Faculty of Artificial Intelligence · Menoufia University"
  },
  "finalBlueprint": {
    "titleEn": "🎯 AI 311 Final Exam Blueprint — Verified from Dr. Mahmoud Emam's Audio Recordings (Lec 1–9)",
    "titleAr": "🎯 خريطة امتحان الفاينال المضمونة — مؤكدة من تفريغ جميع ريكوردات د. محمود إمام (م1 – م9)",
    "audioNoteEn": "<strong>1) Turing Machines = EXCLUDED (Read-Only)!</strong> Confirmed verbatim in Lec 9 [83:35]: <em>'محاضرة Turing Machine هرفعها Read Only ومش معانا في الامتحان'</em>.<br><strong>2) Hybrid Format (50 Marks — Lec 1 [06:45]):</strong> Electronic MCQ + Paper/Written (drawing automata, tables, derivations &amp; parse trees).<br><strong>3) Guaranteed Essay Question Shape (Lec 8 [62:10] &amp; Lec 9 [77:58]):</strong> One simple RE/Language (like <code>a*b*</code>) with 5–6 connected sub-parts: Set Notation (6 strings) → Pattern in words → Draw NFA &amp; DFA → Extract Regular Grammar → NFA Trace + Leftmost Derivation + Parse Tree on accepted &amp; rejected strings!<br><strong>4) Algorithm Rules:</strong> For Subset Construction, <strong>Transition Table FIRST</strong> is strongly preferred (Lec 5 [32:45]); for FA→RE memorize <strong>ONE formula</strong> <code>new(i,j)=old(i,j)+old(i,k)·old(k,k)*·old(k,j)</code> &amp; delete dead states first (Lec 7 [71:38]); Type 0/1 &amp; CFG→RG are out of scope (Lec 8 [71:15])!",
    "audioNoteAr": "<strong>1) محاضرة Turing Machine ملغية (Read-Only فقط — ريكورد م9 [83:35])!</strong> وآخر محاضرة مقررة هي م9 (PDA).<br><strong>2) نظام الفاينال (50 درجة — م1 [06:45]):</strong> هجين = MCQ إلكتروني + مقالي ورقي (رسم آلات وجداول واشتقاقات).<br><strong>3) نموذج السؤال المقالي المضمون (م8 [62:10] وم9 [77:58]):</strong> يديك تعبير زي <code>a*b*</code> ويطلب 5–6 أجزاء (Set Notation + وصف النمط + رسم NFA و DFA + استخراج RG + تتبع كلمة مقبولة وأخرى مرفوضة بالاشتقاق وشجرة التحليل!).<br><strong>4) قواعد الحل المفضلة:</strong> في Subset Construction اعمل <strong>الجدول الأول</strong> (م5 [32:45])، في FA→RE احفظ القانون الواحد بس واحذف الـ Dead States الأول (م7 [71:38])، و Type 0/1 وتحويل CFG→RG مش معانا (م8 [71:15])!",
    "expectedEssays": [
      {
        "num": 1,
        "titleEn": "DFA Design & Complement (Mid 1 Q1–Q3)",
        "titleAr": "تصميم DFA والمكملة و Dead State",
        "lessonId": "lec3"
      },
      {
        "num": 2,
        "titleEn": "NFA / NFA-λ → DFA (Table Method!)",
        "titleAr": "تحويل NFA و NFA-λ بالجدول و λ-closure",
        "lessonId": "lec4"
      },
      {
        "num": 3,
        "titleEn": "RE ↔ FA (4 Rules & State Elimination)",
        "titleAr": "تحويل RE→FA و State Elimination",
        "lessonId": "lec6"
      },
      {
        "num": 4,
        "titleEn": "5-Part Essay: RE → FA → RG → Parse Tree",
        "titleAr": "السؤال المقالي 5 أجزاء (a*b* · aab / aba)",
        "lessonId": "lec7"
      },
      {
        "num": 5,
        "titleEn": "NPDA Design & Stack Trace (aⁿbⁿ, vvᴿ, Sheet 8)",
        "titleAr": "تصميم PDA وتتبع الـ Stack (5 عمليات + 3 شروط)",
        "lessonId": "lec8"
      }
    ]
  },
  "lectures": [
    {
      "id": "lec1",
      "kind": "lecture",
      "badge": "Lecture 1 · Ch. 1",
      "shortTitle": "Lec 1: Math Preliminaries",
      "shortTitleAr": "م1: الأساسيات الرياضية",
      "title": "Lecture 1 — Mathematical Preliminaries (Sets, Relations, Functions, Graphs & Trees)",
      "titleAr": "المحاضرة الأولى — الأساسيات الرياضية (المجموعات، العلاقات، الدوال، الرسوم البيانية والأشجار)",
      "summary": "Course grading (100 marks), Sets, Power Set (2^n), Cartesian Product, Relations (2^(mn), Equivalence), Functions (1-to-1, Onto, Bijective) & Graphs/Trees.",
      "summaryAr": "توزيع درجات المادة (100 درجة) + المجموعات ومجموعة القوى 2^n والضرب الديكارتي والعلاقات والدوال والـ Graphs والـ Trees.",
      "sources": [
        "Automata_Ai311_Lecture_1.pdf (55p)",
        "Lec1 Automata.aac (69:24)",
        "Sec1 (1).pptx"
      ],
      "tags": [
        "Sets",
        "Power Set",
        "Cartesian",
        "Relations",
        "Equivalence",
        "Bijective",
        "Graphs",
        "Trees",
        "JFLAP"
      ],
      "blocks": [
        {
          "title": "🎙️ Course Grading, Syllabus & Audio Announcements (Lec 1 [00:00–13:12])",
          "titleAr": "🎙️ توزيع الدرجات وخريطة المنهج وتنبيهات ريكورد المحاضرة الأولى",
          "en": "From Dr. Mahmoud Emam's Lecture 1 recording: Automata Theory turns computational problems into <strong>Formal Languages</strong> and models them as abstract mathematical machines (state diagrams).",
          "ar": "من ريكورد المحاضرة الأولى لدكتور محمود إمام: علم الأوتوماتا بيحوّل المشاكل الحسابية إلى <strong>لغات رسمية (Formal Languages)</strong> ويمثّلها بنماذج رياضية مجردة (State Diagrams).",
          "table": {
            "headers": [
              "Component · البند",
              "Marks · الدرجات",
              "Format & Notes · النظام والملاحظات"
            ],
            "rows": [
              [
                "<strong>Final Exam</strong>",
                "<strong>50 Marks</strong>",
                "Hybrid: Electronic MCQ + Paper/Written (drawing automata & derivations). <strong>Turing Machines = Read-Only / Excluded!</strong>"
              ],
              [
                "<strong>Midterm 1</strong>",
                "<strong>20 Marks</strong>",
                "Hybrid: Electronic MCQ + Paper/Written (Ch. 1–3 up to Subset Construction)."
              ],
              [
                "<strong>Midterm 2</strong>",
                "<strong>10 Marks</strong>",
                "Electronic MCQ only (25–30 Qs, ~30–35 min — Lec 8 [74:42])."
              ],
              [
                "<strong>Quiz</strong>",
                "<strong>5 Marks</strong>",
                "End-of-term short quiz."
              ],
              [
                "<strong>Practical / Section Work</strong>",
                "<strong>15 Marks</strong>",
                "Sections with TA (Eng. Heba / Eng. Sara): assignments, quizzes, oral/practical."
              ],
              [
                "<strong>JFLAP Bonus [06:05]</strong>",
                "<strong>Bonus!</strong>",
                "Solving assignments with the <strong>JFLAP</strong> simulator earns bonus marks over handwritten/Word submissions!"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "🎯 Exam Proof Shortcut (Lec 1 Audio [40:50–42:41])",
            "en": "Dr. Emam explicitly confirmed that set & Cartesian identities (like <code>A × (B ∩ C) = (A × B) ∩ (A × C)</code>) do <strong>NOT</strong> require abstract formal proofs — verifying them with a <strong>concrete numeric/letter example</strong> gets full marks!",
            "ar": "د. إمام أكد في الريكورد [40:50] إن إثبات قوانين المجموعات والضرب الديكارتي <strong>مش محتاج برهان نظري معقد</strong> — يكفي إثباتها بمثال عملي بسيط بالأرقام أو الحروف!"
          }
        },
        {
          "title": "1. Sets, Cardinality, Partitions & Power Set P(A)",
          "titleAr": "1. المجموعات، الحجم (Cardinality)، التجزئة (Partition)، ومجموعة القوى P(A)",
          "points": [
            {
              "head": "Set Basics & ℕ Convention (Audio [13:13–24:10])",
              "en": "Unordered collection of <strong>distinct</strong> elements: <code>{b, a} = {a, b}</code>. Empty set <code>∅</code> has <code>|∅| = 0</code>; Singleton has size 1. <strong>Course convention:</strong> Dr. Emam defines natural numbers starting at zero: <code>ℕ = {0, 1, 2, 3, ...}</code>.",
              "ar": "المجموعة تجمع غير مرتب لعناصر <strong>غير مكررة</strong> (<code>{b,a} = {a,b}</code>). المجموعة الفارغة <code>∅</code> حجمها 0. <strong>اتفاق المنهج:</strong> الدكتور عرّف الأعداد الطبيعية <code>ℕ</code> شاملة الصفر <code>{0,1,2,...}</code>."
            },
            {
              "head": "Subsets, Operations & De Morgan's Laws",
              "en": "<code>A ⊆ B</code> (subset), <code>A ⊂ B</code> (proper subset: <code>A ⊆ B</code> and <code>A ≠ B</code>). Operations: Union <code>A ∪ B</code>, Intersection <code>A ∩ B</code>, Difference <code>A − B</code> (in A, NOT in B — non-commutative!), Complement <code>A' = U − A</code>. De Morgan: <code>A − (B ∪ C) = (A − B) ∩ (A − C)</code>.",
              "ar": "المجموعة الجزئية <code>⊆</code> والجزئية الفعلية <code>⊂</code>. العمليات: الاتحاد <code>∪</code>، التقاطع <code>∩</code>، الفرق <code>A−B</code> (موجود في A ومش في B — غير تبادلي!)، والمكملة <code>A' = U − A</code>."
            },
            {
              "head": "Disjoint Sets & Valid Set Partition",
              "en": "Two sets are disjoint iff <code>A ∩ B = ∅</code>. A collection of blocks <code>S = {B₁, B₂, ...}</code> is a <strong>valid partition</strong> of <code>A</code> iff: (1) every block is non-empty, (2) blocks are pairwise disjoint (<code>Bᵢ ∩ Bⱼ = ∅</code>), and (3) their union equals <code>A</code> (<code>⋃ Bᵢ = A</code>).",
              "ar": "تكون التجزئة <code>S</code> صحيحة للمجموعة <code>A</code> إذا تحقق 3 شروط: (1) كل مجموعة جزئية غير فارغة، (2) لا يوجد تقاطع بين أي مجموعتين، (3) اتحادهم يساوي <code>A</code> بالكامل."
            },
            {
              "head": "Power Set P(A) = 2ᴬ — Core Foundation for NFA → DFA!",
              "en": "The set of ALL subsets of <code>A</code> (including <code>∅</code> and <code>A</code> itself). If <code>|A| = n</code>, then <code>|P(A)| = 2ⁿ</code>. Example: for <code>{a,b,c}</code>, <code>|P| = 2³ = 8</code> (listed by size 0, 1, 2, 3). <strong>Later in Ch. 3:</strong> NFA transitions return elements of <code>2^Q</code>!",
              "ar": "مجموعة القوى <code>P(A)</code> هي مجموعة كل المجموعات الجزئية لـ <code>A</code> (بما فيها <code>∅</code> و<code>A</code>). عدد عناصرها دائماً <code>2ⁿ</code>. <strong>مهم جداً:</strong> ده أساس تحويل NFA إلى DFA في شابتر 3!"
            }
          ],
          "formulas": [
            {
              "label": "Essential Counting Formulas (Practice Sheet Q1 & Q2!)",
              "html": "|P(A)| = 2<sup>|A|</sup> &nbsp;&nbsp;|&nbsp;&nbsp; |A × B| = |A| · |B| &nbsp;&nbsp;|&nbsp;&nbsp; #Relations(A → B) = 2<sup>|A|·|B|</sup> &nbsp;&nbsp;|&nbsp;&nbsp; A × ∅ = ∅",
              "ar": "قوانين العد المضمونة في الامتحان: عدد عناصر Power Set هو 2^n، عدد الأزواج المرتبة هو m×n، وعدد العلاقات الممكنة هو 2^(m×n)."
            }
          ]
        },
        {
          "title": "2. Cartesian Product, Relations & Functions (Audio [30:33–65:15])",
          "titleAr": "2. الضرب الديكارتي، العلاقات (8 أنواع)، والدوال (Injective / Surjective / Bijective)",
          "points": [
            {
              "head": "Cartesian Product A × B (Non-Commutative!)",
              "en": "<code>A × B = {(a, b) | a ∈ A, b ∈ B}</code>. Order matters: <code>(a,b) = (c,d) ⇔ a=c ∧ b=d</code>, so <code>A × B ≠ B × A</code> (when <code>A ≠ B</code>), even though <code>|A × B| = |B × A|</code>. 3-way product <code>A × B × C</code> yields triples (length 3, visualized as a tree — Audio [36:05]).",
              "ar": "الضرب الديكارتي <code>A × B</code> غير تبادلي (<code>A×B ≠ B×A</code>) لأن الترتيب في الزوج المرتب مهم، لكن عدد العناصر متساوي <code>|A|·|B|</code>. ولو ضربنا 3 مجموعات الناتج ثلاثيات (طول 3 فقط)."
            },
            {
              "head": "Relation Types & Equivalence Relation (Practice Q11!)",
              "en": "A relation <code>R ⊆ A × B</code> can be shown in 5 ways: Roster, Set-builder, Arrow diagram, Table, or Lattice. Key properties on set <code>A</code>: <strong>Reflexive</strong> (<code>(x,x) ∈ R ∀x</code>), <strong>Symmetric</strong> (<code>(x,y) ∈ R ⇒ (y,x) ∈ R</code>), <strong>Transitive</strong> (<code>(x,y),(y,z) ∈ R ⇒ (x,z) ∈ R</code>). All 3 together = <strong>Equivalence Relation</strong>!",
              "ar": "العلاقة مجموعة جزئية من <code>A×B</code>. تكون <strong>علاقة تكافؤ (Equivalence)</strong> لو تحققت الـ 3 خواص معاً: انعكاسية (كل عنصر مع نفسه) + تماثلية (لو (x,y) موجودة يبقى (y,x) موجودة) + متعدية (لو (x,y) و(y,z) يبقى (x,z))."
            },
            {
              "head": "Functions: Domain vs Codomain vs Range & 3 Key Types",
              "en": "<strong>Every function is a relation, not every relation is a function!</strong> Each input in Domain <code>A</code> must map to <strong>EXACTLY ONE</strong> output in Codomain <code>B</code>. <em>C++ Analogy [54:34]:</em> in <code>int f(int x)</code>, parameter = Domain, return type = Codomain, actual outputs = Range (<code>Range ⊆ Codomain</code>).<br>• <strong>Injective (1-to-1):</strong> <code>f(a)=f(b) ⇒ a=b</code> (no two inputs share an output).<br>• <strong>Surjective (Onto):</strong> <code>Range = Codomain</code> (every <code>y ∈ B</code> is hit).<br>• <strong>Bijective (Invertible):</strong> Both Injective AND Surjective (e.g., linear <code>f(x)=2x+7</code> on <code>ℝ→ℝ</code>).",
              "ar": "<strong>كل دالة علاقة وليس كل علاقة دالة!</strong> كل عنصر في المجال له صورة <strong>واحدة فقط</strong>. (تشبيه C++ من الريكورد: في <code>int f(int x)</code> المدخل هو Domain ونوع الإرجاع Codomain والقيم الفعلية Range).<br>• <strong>Injective (واحد لواحد):</strong> مفيش مدخلين ليهم نفس الناتج.<br>• <strong>Surjective (شاملة):</strong> المدى يساوي المجال المقابل بالكامل.<br>• <strong>Bijective (تقابل):</strong> الاتنين معاً (قابلة للعكس، زي الدالة الخطية <code>2x+7</code>)."
            }
          ]
        },
        {
          "title": "3. Graphs & Trees Quick Reference (Audio [65:20–69:00])",
          "titleAr": "3. الرسوم البيانية (Graphs) والأشجار (Trees)",
          "en": "Graph <code>G = (V, E, γ)</code> where <code>V</code> = vertices, <code>E</code> = edges, <code>γ</code> = endpoint mapping. <strong>Exam Trap [67:09]:</strong> A <strong>self-loop contributes 2</strong> to a vertex's degree! An isolated vertex has degree 0.<br>• <strong>Walk:</strong> vertices & edges may repeat.<br>• <strong>Path:</strong> NO repeated vertices or edges.<br>• <strong>Circuit / Cycle:</strong> starts and ends at the same vertex, no repeated edges/intermediate vertices.<br>• <strong>Tree:</strong> connected, acyclic graph (no circuits); directed trees track <em>indegree</em> & <em>outdegree</em>.",
          "ar": "الرسم <code>G=(V,E,γ)</code>. <strong>فخ مهم في الريكورد [67:09]:</strong> الـ <strong>Self-loop بيتحسب بدرجة 2</strong> مش 1! والرأس المعزول درجته 0.<br>• <strong>Walk:</strong> يسمح بتكرار الرؤوس والحواف.<br>• <strong>Path:</strong> ممنوع تكرار الرؤوس أو الحواف.<br>• <strong>Circuit:</strong> مسار مغلق يبدأ وينتهي بنفس الرأس بدون تكرار حواف.<br>• <strong>Tree:</strong> جراف متصل وخالي من الدورات (Acyclic)."
        }
      ],
      "quiz": [
        {
          "q": "If set A has 5 elements (e.g., C = {p,q,r,s,t}), what is the cardinality of its Power Set |P(A)|?",
          "qAr": "إذا كانت المجموعة A تحتوي على 5 عناصر، فكم عدد عناصر مجموعة القوى |P(A)|؟",
          "options": [
            "25",
            "10",
            "32",
            "5"
          ],
          "correct": 2,
          "expEn": "|P(A)| = 2^|A| = 2^5 = 32 subsets (including ∅ and A itself).",
          "expAr": "قانون مجموعة القوى |P(A)| = 2^n = 2^5 = 32 مجموعة جزئية.",
          "level": "easy"
        },
        {
          "q": "If |A| = 3 and |B| = 4, how many total relations from A to B exist?",
          "qAr": "إذا كان |A| = 3 و |B| = 4، فما العدد الكلي للعلاقات الممكنة من A إلى B؟",
          "options": [
            "4096",
            "81",
            "12",
            "64"
          ],
          "correct": 0,
          "expEn": "|A × B| = 3 × 4 = 12 pairs, and every subset of A × B is a relation → 2^12 = 4096.",
          "expAr": "عدد الأزواج المرتبة 3×4 = 12، وكل مجموعة جزئية منهم تمثل علاقة ← 2^12 = 4096.",
          "level": "medium"
        },
        {
          "q": "In an undirected graph G = (V, E, γ), how much does a self-loop on vertex v contribute to deg(v)?",
          "qAr": "في الجراف غير الموجّه، بكم يُحسب الـ self-loop في درجة الرأس deg(v)؟",
          "options": [
            "0",
            "1",
            "2",
            "Depends on |V|"
          ],
          "correct": 2,
          "expEn": "Dr. Emam explicitly emphasized in Lec 1 [67:09]: each self-loop has both ends on v, so it adds 2 to deg(v).",
          "expAr": "د. إمام أكد في ريكورد م1 [67:09]: الـ self-loop طرفاه عند نفس الرأس فيضيف 2 لدرجته.",
          "level": "trap"
        },
        {
          "q": "Which statement about Cartesian Product A × B is ALWAYS true for non-empty sets A ≠ B?",
          "qAr": "أي عبارة عن الضرب الديكارتي A × B صحيحة دائماً لمجموعتين غير فارغتين A ≠ B؟",
          "options": [
            "A × ∅ = A",
            "A × B = B × A",
            "|A × B| = |B × A| but A × B ≠ B × A",
            "|A × B| = |A| + |B|"
          ],
          "correct": 2,
          "expEn": "Cartesian product is NOT commutative (order of pairs matters), though both have size |A|·|B|. Also A × ∅ = ∅.",
          "expAr": "الضرب الديكارتي غير تبادلي (A×B ≠ B×A) لكن لهما نفس عدد العناصر |A|·|B|.",
          "level": "medium"
        },
        {
          "q": "Let A = {1,2,3} and R = {(1,1), (2,2), (3,3), (1,2), (2,1)}. What type of relation is R?",
          "qAr": "للمجموعة A={1,2,3} والعلاقة R={(1,1),(2,2),(3,3),(1,2),(2,1)}، ما نوع هذه العلاقة؟",
          "options": [
            "Symmetric and Transitive only",
            "Equivalence Relation (Reflexive, Symmetric & Transitive)",
            "Not Reflexive",
            "Reflexive only"
          ],
          "correct": 1,
          "expEn": "All (x,x) exist (Reflexive), (1,2)↔(2,1) (Symmetric), and (1,2)+(2,1)→(1,1) & (2,1)+(1,2)→(2,2) both exist (Transitive) → Equivalence!",
          "expAr": "تحقق الانعكاسية والتماثل والتعدي معاً، فهي علاقة تكافؤ (Equivalence Relation) — شيت 1 سؤال 8.",
          "level": "medium"
        },
        {
          "q": "For f: ℝ → ℝ defined by f(x) = 3x − 5, which classification is exact?",
          "qAr": "للدالة f: ℝ → ℝ حيث f(x) = 3x − 5، أي تصنيف صحيح؟",
          "options": [
            "Injective only",
            "Bijective (both Injective & Surjective)",
            "Not a function",
            "Surjective only"
          ],
          "correct": 1,
          "expEn": "3a−5 = 3b−5 ⇒ a=b (Injective), and for every y ∈ ℝ, x = (y+5)/3 ∈ ℝ gives f(x)=y (Surjective) → Bijective!",
          "expAr": "الدالة الخطية ax+b (مع a≠0) من ℝ إلى ℝ دائماً 1-to-1 و Onto يعني Bijective (شيت 1 سؤال 11).",
          "level": "easy"
        }
      ]
    },
    {
      "id": "lec2",
      "kind": "lecture",
      "badge": "Lecture 2 · Ch. 2a",
      "shortTitle": "Lec 2: ToC, Automata & Strings",
      "shortTitleAr": "م2: نظرية الحساب والأبجديات والسلاسل",
      "title": "Lecture 2 — Theory of Computation, Automata Models, Alphabets, Strings & Closures",
      "titleAr": "المحاضرة الثانية — نظرية الحساب، أنواع الأوتوماتا، الأبجدية Σ والسلاسل وعمليات الإغلاق",
      "summary": "3 Pillars of ToC, 3 Automata Models (Memory = States vs Stack vs RAM), Graphical FA notation, Number FA, Alphabets Σ, λ empty string, Σ* vs Σ+.",
      "summaryAr": "أركان نظرية الحساب الثلاثة + أنواع الأوتوماتا حسب الذاكرة + قواعد رسم الـ FA + الأبجدية Σ والكلمة الفارغة λ وفرق Σ* عن Σ+.",
      "sources": [
        "Automata_Ai311_Lecture_2.pdf (69p)",
        "Lec2 Automata.aac (73:06)"
      ],
      "tags": [
        "ToC",
        "Complexity",
        "Computability",
        "Automata",
        "Alphabet",
        "Sigma*",
        "Sigma+",
        "Lambda"
      ],
      "blocks": [
        {
          "title": "1. Theory of Computation & The 3 Automata Models (Audio [00:00–28:08])",
          "titleAr": "1. أركان نظرية الحساب الثلاثة ونماذج الأوتوماتا حسب الذاكرة",
          "en": "Every branch of Theory of Computation answers one unifying question (Lec 2 [09:54]): <em>\"What are the fundamental capabilities and limitations of computers?\"</em> The 3 main automata models are strictly distinguished by their <strong>memory</strong>.",
          "ar": "نظرية الحساب بالكامل بتجاوب على سؤال واحد [09:54]: «ما هي القدرات والحدود الأساسية لأجهزة الكمبيوتر؟» ونماذج الأوتوماتا الثلاثة بتتفرق عن بعضها بنوع <strong>الذاكرة</strong> فقط.",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Theory of Computation: 3 Pillars &amp; 3 Automata Models (Lec 2)\">\n  <defs>\n    <marker id=\"arr-toc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-toc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-toc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-toc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-toc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Theory of Computation: 3 Pillars &amp; 3 Automata Models (Lec 2)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">How Memory Defines Computational Power — Dr. Mahmoud Emam (TM = Read-Only / Excluded from Final)</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Row 1: 3 Pillars -->\n  <rect x=\"28\" y=\"68\" width=\"214\" height=\"72\" rx=\"10\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n  <text x=\"135\" y=\"91\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">1. Automata Theory</text>\n  <text x=\"135\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text)\">Abstract math models &amp; languages</text>\n  <text x=\"135\" y=\"127\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text-soft)\">Problem → Formal Language → FA</text>\n\n  <rect x=\"263\" y=\"68\" width=\"214\" height=\"72\" rx=\"10\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.6\"/>\n  <text x=\"370\" y=\"91\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--teal)\">2. Computability Theory</text>\n  <text x=\"370\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text)\">Solvable vs. Unsolvable</text>\n  <text x=\"370\" y=\"127\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text-soft)\">Can a computer solve it at all?</text>\n\n  <rect x=\"498\" y=\"68\" width=\"214\" height=\"72\" rx=\"10\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.6\"/>\n  <text x=\"605\" y=\"91\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--warn)\">3. Complexity Theory</text>\n  <text x=\"605\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text)\">Easy (P) vs. Hard (NP / NP-C)</text>\n  <text x=\"605\" y=\"127\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text-soft)\">How much time &amp; space?</text>\n\n  <!-- Row 2: 3 Automata Models by Memory -->\n  <rect x=\"28\" y=\"164\" width=\"210\" height=\"104\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"133\" y=\"188\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--success)\">Finite Automaton (FA)</text>\n  <text x=\"133\" y=\"209\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--text)\">Memory: Finite States ONLY</text>\n  <text x=\"133\" y=\"229\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text-muted)\">No external temporary storage</text>\n  <text x=\"133\" y=\"250\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary)\">Recognizes: Regular (Type 3)</text>\n\n  <line x1=\"238\" y1=\"216\" x2=\"262\" y2=\"216\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-toc)\"/>\n\n  <rect x=\"266\" y=\"164\" width=\"210\" height=\"104\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--primary)\" stroke-width=\"1.8\"/>\n  <text x=\"371\" y=\"188\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--primary)\">Pushdown Automaton</text>\n  <text x=\"371\" y=\"209\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--text)\">Memory: Infinite STACK (LIFO)</text>\n  <text x=\"371\" y=\"229\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text-muted)\">NFA-λ + Push / Pop stack</text>\n  <text x=\"371\" y=\"250\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary)\">Recognizes: CFL (Type 2)</text>\n\n  <line x1=\"476\" y1=\"216\" x2=\"500\" y2=\"216\" stroke=\"var(--text-soft)\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arr-toc)\"/>\n\n  <rect x=\"504\" y=\"164\" width=\"208\" height=\"104\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border-strong)\" stroke-width=\"1.6\" stroke-dasharray=\"6,4\"/>\n  <text x=\"608\" y=\"188\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text-muted)\">Turing Machine (TM)</text>\n  <text x=\"608\" y=\"209\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--text-muted)\">Memory: RAM / Infinite Tape</text>\n  <text x=\"608\" y=\"229\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text-soft)\">Read/Write anywhere (Type 0)</text>\n  <text x=\"608\" y=\"250\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"var(--danger)\">Read-Only · NOT in Final!</text>\n\n</svg>",
            "caption": "Theory of Computation 3 Pillars & 3 Automata Models by Memory (Note: Turing Machine is Read-Only / Excluded from Final!)"
          }
        },
        {
          "title": "2. Graphical Notation & String Acceptance Rules (Audio [28:08–55:55])",
          "titleAr": "2. رموز الرسم البياني للـ FA وقواعد قبول أو رفض السلاسل",
          "points": [
            {
              "head": "Core Visual Components (Must-Know Checklist [43:30])",
              "en": "• <strong>State (Configuration):</strong> Single circle (<code>q0, q1, ...</code>). Must be <strong>finite</strong> so computation uses fixed resources [28:28].<br>• <strong>Start / Initial State:</strong> <strong>EXACTLY ONE</strong> per machine, marked by an incoming arrow.<br>• <strong>Accept / Final State:</strong> <strong>Double circle</strong> (at least one in Dr. Emam's convention [31:03]; can be multiple!).<br>• <strong>Transition:</strong> Directed labeled arrow; comma <code>0, 1</code> means <code>0 OR 1</code> [40:40].",
              "ar": "• <strong>الحالة (State):</strong> دائرة مفردة وعددها لازم يكون محدود.<br>• <strong>حالة البداية:</strong> حالة <strong>واحدة فقط</strong> بسهم داخل عليها.<br>• <strong>حالة القبول (Final):</strong> <strong>دائرتين داخل بعض</strong> (ممكن واحدة أو أكتر).<br>• <strong>الانتقال:</strong> سهم موجّه، والفاصلة <code>0, 1</code> معناها <code>0 أو 1</code>."
            },
            {
              "head": "Real-World Analogies & Number FA Edge Cases [44:16–54:51]",
              "en": "• <strong>Elevator Analogy (Board Verbal [44:16]):</strong> Floors 0→1→2→3→4→5 are sequential states; opening at floor 5 is the accept state.<br>• <strong>Number FA Trap [49:47–50:37]:</strong> Accepts <code>2.5</code>, <code>+3.64</code>, AND <code>.3</code> (leading dot without 0!), while rejecting bare <code>.</code> and <code>+.</code>.<br>• <strong>Don't Stop Mid-String Trap [53:22]:</strong> Passing through a double-circle state before the string finishes does NOT accept it — ONLY the final state after reading the <strong>last character</strong> decides accept/reject!",
              "ar": "• <strong>تشبيه الأسانسير [44:16]:</strong> الأدوار حالات متتالية والتوقف في الدور المطلوب هو حالة القبول.<br>• <strong>فخ آلة الأرقام [49:47]:</strong> تقبل <code>.3</code> (زي 0.3) لكن ترفض <code>.</code> أو <code>+.</code> لوحدهم!<br>• <strong>فخ التوقف المبكر [53:22]:</strong> المرور على حالة قبول في نص الكلمة لا يعني قبولها — العبرة بالحالة اللي بتقف عندها بعد <strong>آخر حرف</strong>."
            }
          ],
          "callout": {
            "type": "exam",
            "title": "🎯 Bidirectional Exam Format (Lec 2 Audio [40:00–40:34])",
            "en": "Dr. Emam stresses the entire course revolves around two opposite exam tasks: <strong>(1) Language → Design FA</strong>, and <strong>(2) Given FA diagram → Find L(M) or test strings</strong>.",
            "ar": "د. إمام أكد في الريكورد [40:00] إن كل الامتحان بيدور حول اتجاهين عكس بعض: <strong>(1) يديك لغة ويطلب تصميم الآلة</strong>، أو <strong>(2) يديك رسمة آلة ويطلب اللغة أو اختبار كلمات عليها</strong>."
          }
        },
        {
          "title": "3. Alphabets Σ, Strings, Empty String λ & Closures Σ*, Σ+ (Audio [55:57–72:48])",
          "titleAr": "3. الأبجدية Σ والسلاسل والكلمة الفارغة λ وعمليات الإغلاق Σ* و Σ+",
          "table": {
            "headers": [
              "Concept · المفهوم",
              "Notation · الرمز",
              "Definition & Key Trap · التعريف وأهم فخ"
            ],
            "rows": [
              [
                "<strong>Alphabet</strong>",
                "<code>Σ</code> (always capital!)",
                "Non-empty <strong>finite</strong> set of symbols (e.g., <code>{0,1}</code>, <code>{a,b,c}</code>). Fixed symbol all course [57:12]."
              ],
              [
                "<strong>Empty String</strong>",
                "<code>λ</code> (or <code>ε</code>)",
                "String of length 0 (<code>|λ| = 0</code>). Dr. Emam uses <strong>λ</strong> (some books/Lec 9 slides use <strong>ε</strong> — identical!)."
              ],
              [
                "<strong>Length &amp; Reverse</strong>",
                "<code>|w|</code>, <code>wᴿ</code>",
                "Number of symbols in <code>w</code>; reverse flips order with <code>|wᴿ| = |w|</code>."
              ],
              [
                "<strong>Concatenation</strong>",
                "<code>uv</code> or <code>u·v</code>",
                "<strong>NOT commutative!</strong> <code>xy ≠ yx</code> in general [69:17], though <code>|xy| = |yx|</code> and <code>uλ = λu = u</code>."
              ],
              [
                "<strong>Powers of Σ</strong>",
                "<code>Σᵏ</code>",
                "All strings of length <strong>EXACTLY k</strong> (<code>Σ⁰ = {λ}</code>, <code>|Σᵏ| = |Σ|ᵏ</code>)."
              ],
              [
                "<strong>Kleene Closure</strong>",
                "<code>Σ*</code>",
                "<code>Σ⁰ ∪ Σ¹ ∪ Σ² ∪ ...</code> — ALL strings over Σ <strong>INCLUDING λ</strong> (infinite set!)."
              ],
              [
                "<strong>Positive Closure</strong>",
                "<code>Σ⁺</code>",
                "<code>Σ* − {λ} = Σ¹ ∪ Σ² ∪ ...</code> — ALL <strong>non-empty</strong> strings (EXCLUDES λ!)."
              ],
              [
                "<strong>Formal Language</strong>",
                "<code>L ⊆ Σ*</code>",
                "Any subset of <code>Σ*</code> (can be empty <code>∅</code>, finite, or infinite)."
              ]
            ]
          },
          "callout": {
            "type": "warn",
            "title": "⚠️ Empty Set ∅ vs Empty String {λ} — #1 Exam Trap!",
            "en": "<code>∅</code> is the empty language (0 strings: <code>|∅| = 0</code>). <code>{λ}</code> is a language containing 1 string (the empty string: <code>|{λ}| = 1</code>). Therefore <code>∅ ≠ {λ}</code>, and crucially <code>∅* = {λ}</code>!",
            "ar": "<code>∅</code> لغة فارغة (صفر كلمات)، بينما <code>{λ}</code> لغة بها كلمة واحدة طولها صفر! إذن <code>∅ ≠ {λ}</code>، والأهم: <code>∅* = {λ}</code>!"
          }
        }
      ],
      "quiz": [
        {
          "q": "Which branch of Theory of Computation classifies problems strictly as solvable vs. unsolvable (without measuring speed)?",
          "qAr": "أي فرع من نظرية الحساب يصنّف المشاكل إلى قابلة للحل أو غير قابلة للحل فقط؟",
          "options": [
            "Complexity Theory",
            "Automata Theory",
            "Lexical Theory",
            "Computability Theory"
          ],
          "correct": 3,
          "expEn": "Computability Theory = solvable vs unsolvable; Complexity Theory = easy (P) vs hard (NP); Automata Theory = abstract models (Lec 2 [10:22–13:14]).",
          "expAr": "Computability تقسم المشاكل لقابل/غير قابل للحل، بينما Complexity تقسمها لسهل وصعب.",
          "level": "easy"
        },
        {
          "q": "What external temporary memory differentiates a Finite Automaton (FA), Pushdown Automaton (PDA), and Turing Machine (TM)?",
          "qAr": "ما نوع الذاكرة الذي يفرق بين FA و PDA و Turing Machine؟",
          "options": [
            "Stack / States / Queue",
            "All three use a Stack",
            "States only / Stack / RAM (Tape)",
            "RAM / Stack / States"
          ],
          "correct": 2,
          "expEn": "FA = finite states only (no external memory); PDA = Stack (LIFO); TM = RAM / infinite tape (Lec 2 [54:56]).",
          "expAr": "الـ FA تعتمد على الحالات فقط، والـ PDA تضيف Stack، والـ TM تضيف ذاكرة شبيهة بالـ RAM.",
          "level": "easy"
        },
        {
          "q": "What is the EXACT difference between Kleene closure Σ* and Positive closure Σ⁺?",
          "qAr": "ما الفرق الدقيق بين Σ* و Σ⁺؟",
          "options": [
            "Σ* includes the empty string λ, whereas Σ⁺ = Σ* − {λ} excludes λ",
            "Σ* is finite while Σ⁺ is infinite",
            "Σ⁺ includes λ while Σ* excludes λ",
            "They are identical"
          ],
          "correct": 0,
          "expEn": "Σ* = Σ⁰ ∪ Σ¹ ∪ ... includes λ; Σ⁺ = Σ¹ ∪ Σ² ∪ ... excludes λ (Lec 2 [71:43]).",
          "expAr": "Σ* تشمل الكلمة الفارغة λ (طول ≥ 0)، أما Σ⁺ تستبعد λ (طول ≥ 1).",
          "level": "easy"
        },
        {
          "q": "For Σ = {a, b, c}, how many strings belong to Σ²?",
          "qAr": "للأبجدية Σ = {a, b, c}، كم عدد الكلمات الموجودة في Σ²؟",
          "options": [
            "6",
            "3",
            "9",
            "8"
          ],
          "correct": 2,
          "expEn": "|Σ²| = |Σ|² = 3² = 9 strings of length exactly 2: {aa, ab, ac, ba, bb, bc, ca, cb, cc} (Lec 2 [60:00]).",
          "expAr": "عدد الكلمات ذات الطول 2 بالضبط = 3² = 9 كلمات.",
          "level": "easy"
        },
        {
          "q": "In a Finite Automaton, if a string passes through an accept state at step 2 of 5, but finishes step 5 in a non-accept state, is it accepted?",
          "qAr": "إذا مرّت الكلمة بحالة قبول عند الحرف الثاني من 5 حروف، ثم انتهت في حالة غير قبول، هل تُقبل؟",
          "options": [
            "Yes, once accepted it stays accepted",
            "Only if λ is in L",
            "No — ONLY the state after consuming the entire string determines acceptance",
            "Only if it is a DFA"
          ],
          "correct": 2,
          "expEn": "Dr. Emam explicitly warned in Lec 2 [53:22] (tracing 0111 vs 01110): never stop early — acceptance depends strictly on the state after the LAST character!",
          "expAr": "د. إمام حذر في الريكورد [53:22]: العبرة بالحالة النهائية بعد قراءة آخر حرف في الكلمة فقط.",
          "level": "trap"
        },
        {
          "q": "Which statement about string concatenation is TRUE?",
          "qAr": "أي عبارة عن دمج السلاسل (Concatenation) صحيحة؟",
          "options": [
            "Not commutative in general (xy ≠ yx), and |xy| = |x| + |y|",
            "|uᴿ| = |u| − 1",
            "Always commutative: xy = yx",
            "uλ = λ for every string u"
          ],
          "correct": 0,
          "expEn": "Concatenation is non-commutative ('ab' ≠ 'ba'), λ is the identity (uλ = λu = u), and lengths add: |xy| = |x| + |y| (Lec 2 [68:55–69:48]).",
          "expAr": "الدمج غير تبادلي (xy ≠ yx)، و λ عنصر محايد (uλ = u)، والطول يساوي مجموع الطولين.",
          "level": "medium"
        }
      ]
    },
    {
      "id": "lec3",
      "kind": "lecture",
      "badge": "Lecture 3 · Ch. 2b",
      "shortTitle": "Lec 3: Formal Languages & DFA",
      "shortTitleAr": "م3: اللغات الرسمية و الـ DFA",
      "title": "Lecture 3 — Language Operations, Formal DFA 5-Tuple & 7 Facts in Designing DFAs",
      "titleAr": "المحاضرة الثالثة — عمليات اللغات، التعريف الرسمي للـ DFA (الخماسي)، و7 قواعد لتصميم الـ DFA",
      "summary": "Language operations (Union, Concatenation, L*, Complement), DFA 5-tuple A=(Q, Σ, δ, q0, F), 7 Design Facts, Dead/Trap states, Mid 1 Q1–Q4 worked examples.",
      "summaryAr": "عمليات اللغات + التعريف الخماسي للـ DFA + قواعد التصميم السبعة + حالة المصيدة (Dead State) + كل أمثلة ميدتيرم 1.",
      "sources": [
        "Automata_Ai311_Lecture_3.pdf (43p)",
        "Lec3 Automata.aac (78:38)",
        "Midterm 1 (10/08/2026)"
      ],
      "tags": [
        "DFA",
        "5-Tuple",
        "Dead State",
        "Complement",
        "bb",
        "{ab, aba}",
        "Midterm 1"
      ],
      "blocks": [
        {
          "title": "1. Formal Definition of a DFA (Midterm 1 Q4 — 5 Marks!)",
          "titleAr": "1. التعريف الرسمي للـ DFA (جاء حرفياً في ميدتيرم 1 سؤال 4 بـ 5 درجات!)",
          "en": "A <strong>Deterministic Finite Automaton (DFA)</strong> is a <strong>5-tuple</strong> <code>M = (Q, Σ, δ, q₀, F)</code> where every state has <strong>EXACTLY ONE</strong> outgoing transition for <strong>EACH</strong> symbol in <code>Σ</code> (total outgoing edges per state = <code>|Σ|</code>, total edges in machine = <code>|Q| × |Σ|</code>, NO <code>λ</code>-moves!).",
          "ar": "الآلة المحدودة الحتمية <strong>DFA</strong> تُعرَّف بخماسي <code>M = (Q, Σ, δ, q₀, F)</code> بحيث يخرج من كل حالة سهم <strong>واحد فقط</strong> لكل رمز في الأبجدية <code>Σ</code> (ممنوع التكرار، ممنوع النقص، وممنوع انتقالات <code>λ</code>!).",
          "table": {
            "headers": [
              "Tuple Element",
              "Formal Meaning · المعنى الرسمي",
              "Exam Check · نقطة الامتحان"
            ],
            "rows": [
              [
                "<code>Q</code>",
                "Finite non-empty set of states",
                "Must be finite! (Infinite states ⇒ NOT regular)."
              ],
              [
                "<code>Σ</code>",
                "Finite non-empty input alphabet",
                "No <code>λ</code> allowed as a DFA transition label."
              ],
              [
                "<code>δ</code>",
                "Transition function: <code>δ: Q × Σ → Q</code>",
                "Returns a <strong>SINGLE state</strong> (contrast NFA: <code>→ 2^Q</code>!)."
              ],
              [
                "<code>q₀</code>",
                "Initial / Start state (<code>q₀ ∈ Q</code>)",
                "<strong>Exactly ONE</strong> start state."
              ],
              [
                "<code>F</code>",
                "Set of accepting / final states (<code>F ⊆ Q</code>)",
                "String <code>w</code> accepted iff <code>δ*(q₀, w) ∈ F</code>; rejected iff <code>δ*(q₀, w) ∉ F</code>."
              ]
            ]
          }
        },
        {
          "title": "2. The 7 Facts in Designing a DFA & Complement Shortcut",
          "titleAr": "2. القواعد السبعة الذهبية لتصميم الـ DFA وحيلة المكملة (Complement)",
          "points": [
            {
              "head": "Step-by-Step DFA Design Recipe (Lec 3 + Lec 4)",
              "en": "1. <strong>Build the Minimum-Condition Spine first</strong> (shortest string(s) accepted by <code>L</code>).<br>2. Check whether <code>λ ∈ L</code> — if YES, make <code>q₀ ∈ F</code>!<br>3. For EVERY state and EVERY symbol <code>a ∈ Σ</code>, add the missing transition.<br>4. <strong>Check existing states FIRST</strong> before creating a dead/trap state (e.g., in 'contains bb', reading <code>a</code> at <code>q1</code> resets to <code>q0</code>, NOT a dead state!).<br>5. If a string can <em>never</em> be salvaged (like <code>b...</code> for <code>{ab, aba}</code>), send it to <strong>ONE shared dead/trap state</strong> with self-loops on ALL symbols in <code>Σ</code>!",
              "ar": "1. <strong>ارسم أقصر مسار يحقق الشرط أولاً (Spine)</strong>.<br>2. لو الكلمة الفارغة <code>λ</code> مقبولة اجعل <code>q₀</code> حالة قبول.<br>3. كمّل كل الرموز الخارجة من كل حالة.<br>4. <strong>جرّب الرجوع لحالة موجودة أولاً</strong> قبل ما تعمل Dead State!<br>5. لو الكلمة استحالة تتقبل أبداً، ابعتها لـ <strong>Dead State واحدة مشتركة</strong> عليها loop لكل رموز <code>Σ</code>."
            },
            {
              "head": "🔥 DFA Complement Shortcut (Midterm 1 Q3!)",
              "en": "To build a DFA for the <strong>complement</strong> <code>L̄ = Σ* − L</code> (e.g. <em>does NOT contain bb</em> from <em>contains bb</em>): take the <strong>COMPLETE DFA</strong> for <code>L</code>, keep all states and arrows 100% identical, and simply <strong>flip Final ↔ Non-Final</strong> (<code>F' = Q − F</code>)! <strong>Warning (Lec 8 [67:22]):</strong> Works ONLY on a complete DFA, NEVER on an NFA!",
              "ar": "لبناء مكملة لغة (مثل «لا تحتوي على bb» من «تحتوي على bb»): خُد الـ <strong>DFA الكاملة</strong> زي ما هي بالظبط، واقلب بس حالات القبول <code>F' = Q − F</code>! <strong>تحذير مهم:</strong> الحيلة دي تشتغل على DFA كاملة فقط، أبداً مش على NFA!"
            }
          ],
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 366\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Midterm 1 Q3 &amp; Lec 3 Ex. 2–3: Contains 'bb' vs. Does NOT Contain 'bb'\">\n  <defs>\n    <marker id=\"arr-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"362\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Midterm 1 Q3 &amp; Lec 3 Ex. 2–3: Contains 'bb' vs. Does NOT Contain 'bb'</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">DFA Complement Rule: Identical transitions — simply flip Final (F) ↔ Non-Final (Q − F)!</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- TOP: Contains bb -->\n  <text x=\"36\" y=\"76\" text-anchor=\"start\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">A) Contains 'bb':  F = {q2}</text>\n  <line x1=\"96\" y1=\"152\" x2=\"125\" y2=\"152\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-bbc)\"/>\n  <text x=\"108\" y=\"144\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"150\" cy=\"152\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"150\" y=\"157\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"355\" cy=\"152\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"355\" y=\"157\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"560\" cy=\"152\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"560\" cy=\"152\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"560\" y=\"157\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <path d=\"M 140 131 C 124 90, 176 90, 160 129\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"150\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <path d=\"M 550 131 C 534 90, 586 90, 570 129\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.9\" marker-end=\"url(#arr-g-bbc)\"/>\n  <text x=\"560\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--success)\">a, b</text>\n  <path d=\"M 171 145 Q 252 124 332 145\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"252\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n  <path d=\"M 334 160 Q 252 180 173 160\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-bbc)\"/>\n  <text x=\"252\" y=\"186\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">a</text>\n  <line x1=\"377\" y1=\"152\" x2=\"535\" y2=\"152\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"456\" y=\"142\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n\n  <line x1=\"30\" y1=\"204\" x2=\"710\" y2=\"204\" stroke=\"var(--border)\" stroke-width=\"1\" stroke-dasharray=\"5,4\"/>\n\n  <!-- BOTTOM: Does NOT contain bb -->\n  <text x=\"36\" y=\"226\" text-anchor=\"start\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">B) Does NOT Contain 'bb' (Complement):  F = {q0, q1}  (q2 becomes Dead State!)</text>\n  <line x1=\"96\" y1=\"304\" x2=\"125\" y2=\"304\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-bbc)\"/>\n  <text x=\"108\" y=\"296\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"150\" cy=\"304\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"150\" cy=\"304\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"150\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"355\" cy=\"304\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"355\" cy=\"304\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"355\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"560\" cy=\"304\" r=\"22\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"560\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <path d=\"M 140 283 C 124 242, 176 242, 160 281\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"150\" y=\"248\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <path d=\"M 550 283 C 534 242, 586 242, 570 281\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.9\" marker-end=\"url(#arr-r-bbc)\"/>\n  <text x=\"560\" y=\"248\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a, b</text>\n  <path d=\"M 171 297 Q 252 276 332 297\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"252\" y=\"280\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n  <path d=\"M 334 312 Q 252 332 173 312\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-bbc)\"/>\n  <text x=\"252\" y=\"338\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">a</text>\n  <line x1=\"377\" y1=\"304\" x2=\"535\" y2=\"304\" stroke=\"var(--danger)\" stroke-width=\"2\" marker-end=\"url(#arr-r-bbc)\"/>\n  <text x=\"456\" y=\"294\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n\n</svg>",
            "caption": "Midterm 1 Q3 (5 Marks) & Lec 3 Ex. 2–3: Contains 'bb' vs Does NOT Contain 'bb' — identical arrows, flipped accept states!"
          }
        },
        {
          "title": "3. Classic Finite-Language DFA: L = {ab, aba} & Lec 3 Audio Traps ([00:00–78:38])",
          "titleAr": "3. مثال اللغة المنتهية L = {ab, aba} وأهم فخاخ ريكورد المحاضرة الثالثة",
          "en": "When a language contains ONLY specific finite words like <code>{ab, aba}</code>, ANY extra symbol after the longest valid word must immediately go to the dead state <code>q4</code> (nicknamed <em>'dumb state / التربة'</em> by Dr. Emam at [52:00])! Total states = 5 (<code>q0, q1, q2(F), q3(F), q4(dead)</code>).",
          "ar": "لما تكون اللغة منتهية زي <code>{ab, aba}</code>، أي حرف زيادة أو غلط يروح فوراً لـ Dead State واحدة <code>q4</code> (الدكتور سماها في الريكورد «التربة / dumb state» [52:00]!). العدد الكلي = 5 حالات.",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 680 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"DFA Recognizing Exact Finite Language L = {ab, aba} (Midterm 1 Q1 · Lec 3 Ex. 4)\">\n  <defs>\n    <marker id=\"arr-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"676\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"340\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">DFA Recognizing Exact Finite Language L = {ab, aba} (Midterm 1 Q1 · Lec 3 Ex. 4)</text>\n  <text x=\"340\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Minimum Spine q0 → q1 → q2(F) → q3(F) + Single Shared Dead/Trap State q4</text>\n  <line x1=\"24\" y1=\"54\" x2=\"656\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <line x1=\"56\" y1=\"120\" x2=\"85\" y2=\"120\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-ababa)\"/>\n  <text x=\"68\" y=\"112\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"110\" cy=\"120\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"110\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"255\" cy=\"120\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"255\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"405\" cy=\"120\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"405\" cy=\"120\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"405\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <circle cx=\"560\" cy=\"120\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"560\" cy=\"120\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"560\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q3</text>\n  <circle cx=\"330\" cy=\"232\" r=\"22\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"330\" y=\"237\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q4</text>\n\n  <!-- Spine transitions -->\n  <line x1=\"132\" y1=\"120\" x2=\"230\" y2=\"120\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-ababa)\"/>\n  <text x=\"181\" y=\"111\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">a</text>\n\n  <line x1=\"277\" y1=\"120\" x2=\"380\" y2=\"120\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-ababa)\"/>\n  <text x=\"328\" y=\"111\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">b</text>\n\n  <line x1=\"427\" y1=\"120\" x2=\"535\" y2=\"120\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-ababa)\"/>\n  <text x=\"481\" y=\"111\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">a</text>\n\n  <!-- Transitions to Dead State q4 -->\n  <line x1=\"127\" y1=\"135\" x2=\"306\" y2=\"223\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n\n  <line x1=\"268\" y1=\"139\" x2=\"316\" y2=\"212\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"279\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a</text>\n\n  <line x1=\"392\" y1=\"139\" x2=\"344\" y2=\"212\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"382\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n\n  <line x1=\"543\" y1=\"135\" x2=\"354\" y2=\"223\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"466\" y=\"193\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a, b</text>\n\n  <!-- Dead state loop on right -->\n  <path d=\"M 351 224 C 396 208, 396 256, 351 240\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"406\" y=\"237\" text-anchor=\"start\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a, b (Trap)</text>\n\n</svg>",
            "caption": "Exact 5-state DFA for L = {ab, aba} — Midterm 1 Q1 (3 Marks) & Lec 3 Ex. 4."
          },
          "callout": {
            "type": "warn",
            "title": "🎙️ Lec 3 Audio — 5 Student Traps Caught Live on Board ([37:00–78:38])",
            "en": "• <strong>Incoming vs. Outgoing [37:00]:</strong> Only <strong>outgoing</strong> arrows per state must equal <code>|Σ|</code> — incoming count does not matter!<br>• <strong>Comma Label [37:15]:</strong> Edge labeled <code>0, 1</code> means two transitions (<code>0 OR 1</code>), NOT consuming 2 chars at once.<br>• <strong>'Ends in 00' Bug [66:17]:</strong> Putting <code>q2 —1→ q1</code> falsely accepts <code>0010</code> — MUST reset to <code>q0</code> (<code>q2 —1→ q0</code>)!<br>• <strong>Table Accept Star [47:20]:</strong> <code>*q2</code> in a table means double circle in the diagram.<br>• <strong>Dead State Loop [78:25]:</strong> Always put self-loops for ALL <code>Σ</code> on <code>q_dead</code>, or it is NOT a valid DFA!",
            "ar": "• <strong>الأسهم الخارجة فقط [37:00]:</strong> شرط الـ DFA على عدد الأسهم <strong>الخارجة</strong> من كل حالة (= <code>|Σ|</code>) وليس الداخلة!<br>• <strong>فخ «ينتهي بـ 00» [66:17]:</strong> لو رجّعت <code>q2</code> على <code>1</code> إلى <code>q1</code> هيقبل <code>0010</code> غلط — لازم يرجع لـ <code>q0</code>!<br>• <strong>فخ Dead State [78:25]:</strong> إوعى تنسى اللوب لكل حروف <code>Σ</code> على الحالة الميتة، وإلا تفقد شرط الـ DFA!"
          }
        }
      ],
      "quiz": [
        {
          "q": "In the formal 5-tuple of a DFA M = (Q, Σ, δ, q0, F), what is the exact signature of δ?",
          "qAr": "في التعريف الخماسي للـ DFA، ما هي الصيغة الدقيقة لدالة الانتقال δ؟",
          "options": [
            "δ: Q × Σ → Q",
            "δ: Q × (Σ ∪ {λ}) → 2^Q",
            "δ: Q × Σ × Γ → Q × Γ*",
            "δ: Q × Σ → 2^Q"
          ],
          "correct": 0,
          "expEn": "A DFA transitions deterministically from (state, symbol) to a SINGLE state in Q: δ: Q × Σ → Q.",
          "expAr": "في الـ DFA دالة الانتقال تُرجع حالة واحدة فقط في Q: δ: Q × Σ → Q.",
          "level": "easy"
        },
        {
          "q": "What is the minimum number of states (including the dead/trap state) in a DFA over {0, 1} accepting all strings that start with '1'?",
          "qAr": "ما أقل عدد حالات (شامل الـ Trap State) في DFA على {0,1} يقبل كل السلاسل التي تبدأ بـ 1؟",
          "options": [
            "4",
            "3",
            "2",
            "1"
          ],
          "correct": 1,
          "expEn": "Practice Sheet Q6: q0 (start) —1→ q1 (accept, loop 0,1), q0 —0→ q2 (trap, loop 0,1) → 3 states total.",
          "expAr": "شيت التدريب س6: 3 حالات: q0 بداية، q1 قبول عند 1 (loop 0,1)، و q2 مصيدة عند 0 (loop 0,1).",
          "level": "easy"
        },
        {
          "q": "How do you obtain a DFA for L̄ (does NOT contain 'bb') from the complete 3-state DFA for L (contains 'bb')?",
          "qAr": "كيف نحصل على DFA لـ «لا يحتوي على bb» من الـ DFA الكامل لـ «يحتوي على bb»؟",
          "options": [
            "Add a λ-transition from q2 to q0",
            "Reverse all arrow directions",
            "Remove the self-loops",
            "Keep all transitions identical and flip Final ↔ Non-Final states (F' = Q − F)"
          ],
          "correct": 3,
          "expEn": "For any complete DFA, complementing F → Q − F yields the exact complement DFA (F={q2} becomes F'={q0, q1} — Midterm 1 Q3!).",
          "expAr": "لأي DFA مكتمل، قلب حالات القبول (F' = Q − F) يعطيك الـ DFA المكمل فوراً (ميدتيرم 1 س3).",
          "level": "medium"
        },
        {
          "q": "A DFA has |Q| = 5 states and |Σ| = 2 symbols. Exactly how many labeled transition arrows must exist in total?",
          "qAr": "إذا كان لدينا DFA به 5 حالات وأبجدية من رمزين، فكم عدد الانتقالات (الأسهم المفردة) الكلي؟",
          "options": [
            "5",
            "10",
            "7",
            "32"
          ],
          "correct": 1,
          "expEn": "Every state must have exactly |Σ| outgoing transitions, so total transitions = |Q| × |Σ| = 5 × 2 = 10.",
          "expAr": "كل حالة يخرج منها |Σ| انتقال، فالمجموع = 5 × 2 = 10 انتقالات.",
          "level": "easy"
        },
        {
          "q": "What is the minimum number of states in a DFA over {a, b} accepting strings containing the substring 'aba'?",
          "qAr": "ما أقل عدد حالات في DFA على {a,b} يقبل السلاسل التي تحتوي على 'aba'؟",
          "options": [
            "4",
            "8",
            "3",
            "5"
          ],
          "correct": 0,
          "expEn": "Practice Sheet Q23: 4 states tracking matched prefix length: q0 (none), q1 ('a'), q2 ('ab'), q3 ('aba' — final, loop a,b).",
          "expAr": "شيت التدريب س23: 4 حالات لتتبع طول المطابقة: لا شيء ← a ← ab ← aba (قبول). (طول النمط + 1).",
          "level": "medium"
        },
        {
          "q": "Can you complement a language by simply flipping accept/non-accept states on an NFA?",
          "qAr": "هل يمكن الحصول على مكملة لغة بقلب حالات القبول مباشرة على NFA؟",
          "options": [
            "No — flipping F ↔ Q−F ONLY works on a complete DFA, NOT an NFA!",
            "Only if |F| = 1",
            "Only if the NFA has no λ-moves",
            "Yes, always"
          ],
          "correct": 0,
          "expEn": "Because an NFA can take multiple branches (some accepting, some not) or get stuck (missing transitions), flipping F breaks complementation — convert to a complete DFA first! (Lec 8 [67:22])",
          "expAr": "لا! قلب حالات القبول يشتغل فقط على DFA مكتمل، لأن الـ NFA له مسارات متعددة وانتقالات ناقصة (ريكورد م8 [67:22]).",
          "level": "trap"
        }
      ]
    },
    {
      "id": "lec4",
      "kind": "lecture",
      "badge": "Lectures 4 & 5 · Ch. 3",
      "shortTitle": "Lecs 4–5: NFA & Subset Constr.",
      "shortTitleAr": "م4 و 5: الـ NFA والتحويل لـ DFA",
      "title": "Lectures 4 & 5 — Regular Languages, NFA, NFA-λ & Subset Construction (NFA → DFA)",
      "titleAr": "المحاضرتان 4 و 5 — اللغات المنتظمة، الـ NFA والـ NFA-λ، وخوارزمية Subset Construction",
      "summary": "Regular vs Non-Regular proof, NFA 5-tuple (δ → 2^Q), 4 NFA indicators, Backtracking efficiency, Subset Construction Table Method (Dr. Emam's #1 preference!) + 7 Board Traps.",
      "summaryAr": "إثبات اللغة المنتظمة + خماسي الـ NFA + الـ 4 علامات للتمييز عن الـ DFA + خوارزمية Subset Construction بطريقة الجدول المفضلة للدكتور + 7 فخاخ سبورة.",
      "sources": [
        "Automata_Ai311_Lecture_45.pdf (44p)",
        "Lec4 Automata.aac (88:01)",
        "Lecture 5 Automata.aac (41:36)"
      ],
      "tags": [
        "NFA",
        "Power Set",
        "Backtracking",
        "Subset Construction",
        "Trap State",
        "Midterm 1 Cutoff"
      ],
      "blocks": [
        {
          "title": "1. Regular Languages & NFA 5-Tuple vs DFA (Lec 4 [31:51–73:02])",
          "titleAr": "1. اللغات المنتظمة والفرق الجوهري بين الـ DFA والـ NFA",
          "points": [
            {
              "head": "When is a Language Regular? (2 Equivalent Criteria)",
              "en": "(1) There exists a DFA (or NFA) recognizing <code>L</code>; OR (2) <code>L</code> can be built from primitives using Union, Concatenation & Kleene Star. <strong>Non-regular intuition [58:36]:</strong> <code>{aⁿbⁿ | n ≥ 0}</code> needs unbounded memory to count arbitrary <code>n</code>, impossible for finite <code>|Q|</code>!",
              "ar": "تكون اللغة منتظمة لو قدرنا نبنيلها DFA أو NFA (أو RE أو RG). <strong>ليه <code>aⁿbⁿ</code> مش منتظمة؟</strong> لأن <code>n</code> غير محدودة وتحتاج عدد لا نهائي من الحالات وده يخالف شرط الـ Finite!"
            },
            {
              "head": "4 Indicators to Distinguish NFA from DFA (Exam Favorite!)",
              "en": "Every DFA is an NFA, but <strong>NOT</strong> every NFA is a DFA. A machine is an NFA (not DFA) if ANY of these 4 occurs:<br>1. <strong>Multiple transitions</strong> on the same symbol from one state.<br>2. <strong>Missing transition</strong> (no outgoing edge for some symbol <code>a ∈ Σ</code>).<br>3. Presence of any <strong><code>λ</code>-transition</strong> (or non-empty <code>λ</code> column).<br>4. Transition table contains a <strong>set of &gt;1 state</strong> or <strong><code>∅</code></strong> (since <code>δ: Q × Σ → 2^Q</code>).",
              "ar": "كل DFA هي NFA لكن العكس غير صحيح. بنعرف إن الرسمة أو الجدول NFA بأي علامة من 4: (1) أكتر من سهم بنفس الحرف من نفس الحالة، (2) حرف ناقص مش خارج من حالة، (3) وجود سهم <code>λ</code>، (4) وجود مجموعة من عدة حالات أو <code>∅</code> في الجدول."
            },
            {
              "head": "Efficiency: Why DFA is Faster than NFA (Lec 5 [00:40–03:40])",
              "en": "Both recognize the <strong>EXACT same class of languages</strong> (Regular Languages). NFA is easier to design & uses fewer states, while <strong>DFA is faster/more efficient</strong> because NFA requires <strong>backtracking</strong> for two reasons: (1) multiple next states on one symbol, and (2) multiple <code>λ</code>-transitions.",
              "ar": "الاثنين ليهم نفس القوة تماماً (اللغات المنتظمة)، لكن الـ NFA أسهل في التصميم وأقل في الحالات، بينما الـ <strong>DFA أسرع</strong> لأن الـ NFA بيضطر يعمل <strong>Backtracking</strong> بسبب تعدد المسارات وانتقالات <code>λ</code>."
            }
          ]
        },
        {
          "title": "2. Subset Construction Algorithm (NFA → DFA) — Dr. Emam's Exact Method",
          "titleAr": "2. خوارزمية Subset Construction — طريقة الجدول المفضلة لدكتور محمود إمام",
          "formulas": [
            {
              "label": "Subset Construction Transition Formula (Lec 4 [73:02] & Lec 5 [09:50])",
              "html": "Start: {q₀} &nbsp;|&nbsp; T<sub>D</sub>({s₁, s₂, …, sₙ}, a) = T<sub>N</sub>(s₁, a) ∪ T<sub>N</sub>(s₂, a) ∪ … ∪ T<sub>N</sub>(sₙ, a) &nbsp;|&nbsp; |Q<sub>D</sub>| ≤ 2<sup>|Q<sub>N</sub>|</sup>",
              "ar": "البداية {q₀} ← لكل حالة مجموعة ولكل حرف a اعمل اتحاد انتقالات عناصرها ← أي حالة فيها حالة قبول واحدة على الأقل من الـ NFA تبقى حالة قبول في الـ DFA ← الحد الأقصى لعدد الحالات 2^n."
            }
          ],
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 306\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Subset Construction: NFA → Equivalent DFA (Lec 4 Ex. 18)\">\n  <defs>\n    <marker id=\"arr-sub\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-sub\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-sub\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-sub\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-sub\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"302\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Subset Construction: NFA → Equivalent DFA (Lec 4 Ex. 18)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">TD({s1..sn}, a) = ∪ TN(si, a) · Accept state iff subset contains ≥1 NFA final state · Include ∅ trap!</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Left box: NFA -->\n  <rect x=\"20\" y=\"66\" width=\"320\" height=\"222\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.2\"/>\n  <text x=\"180\" y=\"88\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">Input NFA (3 states, F = {2})</text>\n  <line x1=\"40\" y1=\"194\" x2=\"69\" y2=\"194\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-sub)\"/>\n  <text x=\"52\" y=\"186\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"92\" cy=\"194\" r=\"20\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"92\" y=\"199\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">0</text>\n  <circle cx=\"205\" cy=\"162\" r=\"20\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"205\" y=\"167\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">1</text>\n  <circle cx=\"288\" cy=\"224\" r=\"20\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"288\" cy=\"224\" r=\"15\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"288\" y=\"229\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">2</text>\n  <line x1=\"111\" y1=\"188\" x2=\"183\" y2=\"168\" stroke=\"var(--text)\" stroke-width=\"1.8\" marker-end=\"url(#arr-sub)\"/>\n  <text x=\"142\" y=\"169\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n  <line x1=\"112\" y1=\"199\" x2=\"265\" y2=\"221\" stroke=\"var(--text)\" stroke-width=\"1.8\" marker-end=\"url(#arr-sub)\"/>\n  <text x=\"186\" y=\"226\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n  <path d=\"M 195 143 C 179 102, 231 102, 215 141\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-sub)\"/>\n  <text x=\"205\" y=\"108\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b</text>\n  <line x1=\"221\" y1=\"174\" x2=\"270\" y2=\"210\" stroke=\"var(--teal)\" stroke-width=\"1.8\" marker-end=\"url(#arr-t-sub)\"/>\n  <text x=\"256\" y=\"186\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b</text>\n\n  <!-- Big arrow -->\n  <line x1=\"348\" y1=\"178\" x2=\"386\" y2=\"178\" stroke=\"var(--primary)\" stroke-width=\"3\" marker-end=\"url(#arr-p-sub)\"/>\n\n  <!-- Right box: Equivalent DFA -->\n  <rect x=\"394\" y=\"66\" width=\"326\" height=\"222\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--success)\" stroke-width=\"1.4\"/>\n  <text x=\"557\" y=\"88\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--success)\">Equivalent DFA (F' = {{1,2}})</text>\n  <line x1=\"418\" y1=\"174\" x2=\"447\" y2=\"174\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-sub)\"/>\n  <text x=\"430\" y=\"166\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"472\" cy=\"174\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"472\" y=\"179\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">{0}</text>\n  <circle cx=\"630\" cy=\"174\" r=\"26\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"630\" cy=\"174\" r=\"21\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"630\" y=\"179\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--text)\">{1,2}</text>\n  <circle cx=\"550\" cy=\"254\" r=\"20\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"550\" y=\"259\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">∅</text>\n  <line x1=\"494\" y1=\"174\" x2=\"601\" y2=\"174\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-sub)\"/>\n  <text x=\"548\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n  <path d=\"M 620 149 C 604 108, 656 108, 640 147\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.9\" marker-end=\"url(#arr-g-sub)\"/>\n  <text x=\"630\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--success)\">b</text>\n  <line x1=\"487\" y1=\"191\" x2=\"533\" y2=\"237\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-sub)\"/>\n  <text x=\"498\" y=\"225\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n  <line x1=\"612\" y1=\"194\" x2=\"567\" y2=\"237\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-sub)\"/>\n  <text x=\"602\" y=\"225\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a</text>\n  <path d=\"M 570 247 C 612 234, 612 274, 570 261\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-sub)\"/>\n  <text x=\"618\" y=\"258\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--danger)\">a, b</text>\n\n</svg>",
            "caption": "Lec 4 Worked Ex. 18: 3-State NFA → 3-State Equivalent DFA via Subset Construction (with ∅ Trap State)."
          },
          "callout": {
            "type": "exam",
            "title": "🎙️ Lec 5 Audio — Professor's Preference & 7 Board Traps ([14:00–41:27])",
            "en": "• <strong>STRONGLY PREFERRED METHOD [32:45]:</strong> Build the <strong>Transition Table FIRST</strong>, then draw the DFA diagram! Dr. Emam said: <em>\"Direct drawing is error-prone; the Table method is super clear and safe.\"</em><br>• <strong>7 Traps Caught on Board:</strong> (1) Always wrap subset states in curly braces <code>{ }</code>; (2) Sanity-check <code>|Q_D| ≤ 2^|Q_N|</code>; (3) Include <code>∅</code> as a Trap row looping to <code>∅</code> on ALL symbols; (4) NEVER put <code>λ</code> in DFA columns; (5) Row order doesn't matter, never duplicate a row; (6) Mark every row containing an NFA accept state with <code>*</code>/<code>+</code> and double circle; (7) You may rename subsets to <code>A, B, C...</code> when drawing!",
            "ar": "• <strong>الطريقة المفضلة للدكتور في الامتحان [32:45]:</strong> اعمل <strong>جدول الانتقالات الأول</strong> وبعدين ارسم الـ DFA منه (قال: «أنا ما بفضلش الرسم المباشر عشان بيحصل فيه أخطاء، طريقة الـ Table واضحة وسهلة جداً»)!<br>• <strong>7 فخاخ نبه عليهم:</strong> (1) اكتب الأقواس <code>{ }</code>، (2) اتأكد إن العدد <code>≤ 2^n</code>، (3) ما تنساش حالة المصيدة <code>∅</code>، (4) ممنوع وجود عمود <code>λ</code> في الـ DFA، (5) لا تكرر صفاً، (6) ما تنساش الدايرتين على كل حالة فيها Final، (7) مسموح تسمية الحالات <code>A, B, C</code> في الرسم النهائي."
          }
        }
      ],
      "quiz": [
        {
          "q": "An NFA has 4 states. What is the MAXIMUM number of states the equivalent DFA built by subset construction can have?",
          "qAr": "إذا كان لدينا NFA مكون من 4 حالات، فما أقصى عدد حالات ممكن للـ DFA المكافئ؟",
          "options": [
            "8",
            "4",
            "16",
            "24"
          ],
          "correct": 2,
          "expEn": "Practice Sheet Q16: DFA states are subsets of Q (elements of 2^Q), so max states = 2^n = 2^4 = 16.",
          "expAr": "شيت التدريب س16: حالات الـ DFA مجموعات جزئية من Q، فأقصى عدد هو 2^4 = 16 حالة.",
          "level": "easy"
        },
        {
          "q": "Which statement comparing DFA and NFA is TRUE?",
          "qAr": "أي عبارة تقارن بين الـ DFA والـ NFA صحيحة؟",
          "options": [
            "NFAs recognize strictly more languages than DFAs",
            "Every DFA is an NFA, and both recognize the exact same class of Regular Languages",
            "DFAs require backtracking so they are slower than NFAs",
            "NFAs must include a dead/trap state"
          ],
          "correct": 1,
          "expEn": "Every DFA is a restricted NFA, both recognize exactly Regular Languages, and DFA is faster (no backtracking — Lec 4 [64:36] & Lec 5 [01:30]).",
          "expAr": "كل DFA هي NFA والاثنان يقبلان نفس فئة اللغات المنتظمة بالضبط، لكن الـ DFA أسرع بدون Backtracking.",
          "level": "easy"
        },
        {
          "q": "In Subset Construction, when is a composite DFA state {q0, q2, q3} marked as an accepting (final) state?",
          "qAr": "في Subset Construction، متى تكون الحالة المركبة {q0, q2, q3} حالة قبول؟",
          "options": [
            "Only if ALL of q0, q2, q3 are final in the NFA",
            "Only if q0 is final",
            "If AT LEAST ONE of q0, q2, q3 is final in the NFA",
            "Only if it has a self-loop"
          ],
          "correct": 2,
          "expEn": "A subset state S is accepting in the DFA iff S ∩ F_N ≠ ∅ (contains at least one NFA accept state).",
          "expAr": "تكون حالة قبول إذا احتوت على حالة قبول واحدة على الأقل من الـ NFA.",
          "level": "easy"
        },
        {
          "q": "What happens to the empty set ∅ state when it appears during Subset Construction?",
          "qAr": "ماذا يحدث لحالة المجموعة الفارغة ∅ عند ظهورها في Subset Construction؟",
          "options": [
            "It becomes a final state",
            "It is deleted immediately",
            "It acts as a Trap/Dead state with transitions looping back to ∅ on EVERY symbol in Σ",
            "It becomes the start state"
          ],
          "correct": 2,
          "expEn": "Dr. Emam stressed in Lec 5 [28:16 & 38:06]: ∅ MUST be included as a trap/dump state looping to ∅ on all symbols of Σ.",
          "expAr": "تُضاف كحالة مصيدة (Trap State) كل أسهمها ترجع لـ ∅ على كل حروف الأبجدية (ريكورد م5 [28:16]).",
          "level": "medium"
        },
        {
          "q": "An NFA for 'the 3rd symbol from the end is 0' over {0,1} has 4 states. What is the MINIMUM number of states of an equivalent DFA?",
          "qAr": "آلة NFA لـ «الرمز الثالث من النهاية هو 0» على {0,1} بها 4 حالات. ما أقل عدد حالات لـ DFA مكافئ لها؟",
          "options": [
            "8",
            "6",
            "4",
            "16"
          ],
          "correct": 0,
          "expEn": "Practice Sheet Q24: To remember the last k=3 binary symbols, a DFA must distinguish 2^3 = 8 combinations! (Don't confuse with the upper bound 2^4 = 16!)",
          "expAr": "شيت التدريب س24: لمعرفة آخر 3 خانات ثنائية يلزم 2^3 = 8 حالات بالظبط (لا تخلط بينها وبين الحد الأقصى العام 2^4=16!).",
          "level": "trap"
        },
        {
          "q": "Which of the following is NOT one of the two reasons Dr. Emam gave for NFA being less efficient than DFA?",
          "qAr": "أي مما يلي ليس من السببين اللذين ذكرهما الدكتور لبطء الـ NFA مقارنة بالـ DFA؟",
          "options": [
            "Having an infinite stack to push and pop",
            "Exploring failing branches before finding an accepting path",
            "Backtracking due to multiple transitions on the same symbol",
            "Backtracking due to multiple λ-transitions"
          ],
          "correct": 0,
          "expEn": "NFA has NO stack (only PDA has a stack!). NFA is slower strictly due to backtracking from multiple next states and λ-transitions (Lec 5 [01:30]).",
          "expAr": "الـ NFA ليس لديه Stack أصلاً (ده خاص بالـ PDA فقط)!",
          "level": "medium"
        }
      ]
    },
    {
      "id": "lec5",
      "kind": "lecture",
      "badge": "Lecture 6 · Ch. 4",
      "shortTitle": "Lec 6: NFA-λ→DFA & Intro RE",
      "shortTitleAr": "م6: تحويل NFA-λ ومقدمة RE",
      "title": "Lecture 6 — Transforming NFA-λ to DFA (λ-Closure) & Introduction to Regular Expressions",
      "titleAr": "المحاضرة السادسة — تحويل NFA-λ إلى DFA باستخدام λ-Closure ومقدمة التعبيرات المنتظمة (RE)",
      "summary": "NFA-λ → DFA Subset Construction with λ-closure (pre- & post-λ trap!), RE primitives & operators, Precedence (* > . > +|), (a*b*)* = (a+b)* vs a*b* ≠ (ab)*.",
      "summaryAr": "خوارزمية تحويل NFA-λ إلى DFA بالـ λ-closure + تعريف التعبيرات المنتظمة + أولوية العمليات (* ثم . ثم +) + فخ a*b* ≠ (ab)*.",
      "sources": [
        "Automata_Ai311_Lecture_6.pdf (32p)",
        "Lecture 5 Audio [33:36–41:27]",
        "Lec7 Audio Recap [00:00–19:07]"
      ],
      "tags": [
        "NFA-λ",
        "λ-closure",
        "Regular Expressions",
        "Precedence",
        "Kleene Star",
        "Sheet 4 Q3"
      ],
      "blocks": [
        {
          "title": "1. NFA-λ → DFA Algorithm Using λ-Closure (Slides 14–22)",
          "titleAr": "1. خوارزمية تحويل NFA-λ إلى DFA باستخدام إغلاق لمضه (λ-Closure)",
          "en": "<strong>Definition of <code>λ(q)</code> (or <code>ε-closure(q)</code>):</strong> The set of ALL states reachable from <code>q</code> using <strong>0 or more</strong> <code>λ</code>-transitions. <strong>ALWAYS includes <code>q</code> itself!</strong> (Practice Sheet Q17!).",
          "ar": "<strong>تعريف <code>λ(q)</code> (إغلاق لمضه):</strong> كل الحالات اللي تقدر توصلها من <code>q</code> باستخدام <strong>صفر أو أكتر</strong> من أسهم <code>λ</code>. <strong>لا تنسَ أبداً إدراج الحالة <code>q</code> نفسها!</strong> (شيت التدريب س17).",
          "formulas": [
            {
              "label": "NFA-λ to DFA Subset Construction (Lec 6 Slide 14)",
              "html": "Start State = λ({s}) &nbsp;&nbsp;|&nbsp;&nbsp; T<sub>D</sub>({s₁,…,sₙ}, a) = λ(T<sub>N</sub>(s₁, a)) ∪ … ∪ λ(T<sub>N</sub>(sₙ, a))",
              "ar": "حالة البداية = إغلاق λ لحالة البداية ← ولكل حالة مجموعة ولكل حرف a ∈ Σ نتحرك بـ a ثم نأخذ إغلاق λ للناتج (وكمان لو فيه λ قبل a بنكون بالفعل ضمينا الحالة في المجموعة!)."
            }
          ],
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"NFA-λ → DFA via λ-Closure (Lec 5 Ex. 2 · Lec 6 Ex. 2 · Sheet 4 Q3 · Sheet 6 Q6)\">\n  <defs>\n    <marker id=\"arr-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">NFA-λ → DFA via λ-Closure (Lec 5 Ex. 2 · Lec 6 Ex. 2 · Sheet 4 Q3 · Sheet 6 Q6)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Trap Warning: q1 —λ→ q2 gives δ*(q0, a) = {q1, q2} AND δ*(q1, b) = {q0} (pre- &amp; post-λ closure!)</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Left: NFA-lambda -->\n  <rect x=\"20\" y=\"66\" width=\"326\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.2\"/>\n  <text x=\"183\" y=\"88\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">NFA-λ M  (F = {q1})</text>\n  <line x1=\"36\" y1=\"168\" x2=\"65\" y2=\"168\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-nfal)\"/>\n  <text x=\"48\" y=\"160\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"88\" cy=\"168\" r=\"20\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"88\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"195\" cy=\"168\" r=\"20\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"195\" cy=\"168\" r=\"15\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"195\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"300\" cy=\"168\" r=\"20\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"300\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <line x1=\"108\" y1=\"168\" x2=\"172\" y2=\"168\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"140\" y=\"159\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n  <path d=\"M 185 149 C 169 108, 221 108, 205 147\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"195\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <line x1=\"215\" y1=\"168\" x2=\"277\" y2=\"168\" stroke=\"var(--warn)\" stroke-width=\"2.2\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"246\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n  <path d=\"M 294 188 Q 195 246 95 190\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-nfal)\"/>\n  <text x=\"195\" y=\"236\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b</text>\n\n  <line x1=\"354\" y1=\"168\" x2=\"390\" y2=\"168\" stroke=\"var(--primary)\" stroke-width=\"3\" marker-end=\"url(#arr-p-nfal)\"/>\n\n  <!-- Right: DFA M' -->\n  <rect x=\"398\" y=\"66\" width=\"322\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--success)\" stroke-width=\"1.4\"/>\n  <text x=\"559\" y=\"88\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--success)\">DFA M'  (No λ edges!)</text>\n  <line x1=\"422\" y1=\"152\" x2=\"451\" y2=\"152\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-nfal)\"/>\n  <text x=\"434\" y=\"144\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"476\" cy=\"152\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"476\" y=\"157\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--text)\">{q0}</text>\n  <circle cx=\"636\" cy=\"152\" r=\"28\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"636\" cy=\"152\" r=\"23\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"636\" y=\"157\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">{q1,q2}</text>\n  <circle cx=\"535\" cy=\"236\" r=\"20\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"535\" y=\"241\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">∅</text>\n  <path d=\"M 498 145 Q 553 128 606 144\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"553\" y=\"131\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n  <path d=\"M 608 162 Q 553 178 500 160\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"2\" marker-end=\"url(#arr-t-nfal)\"/>\n  <text x=\"553\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b</text>\n  <path d=\"M 626 125 C 610 84, 662 84, 646 123\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.9\" marker-end=\"url(#arr-g-nfal)\"/>\n  <text x=\"636\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--success)\">a</text>\n  <line x1=\"489\" y1=\"170\" x2=\"521\" y2=\"218\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-nfal)\"/>\n  <text x=\"492\" y=\"205\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n  <path d=\"M 555 229 C 598 216, 598 256, 555 243\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-nfal)\"/>\n  <text x=\"603\" y=\"240\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--danger)\">a, b (Trap)</text>\n\n</svg>",
            "caption": "THE #1 MOST REPEATED MACHINE IN THE COURSE: Lec 5 Ex. 2 = Lec 6 Ex. 2 = Sheet 4 Q3 = Sheet 6 Q6!"
          },
          "callout": {
            "type": "warn",
            "title": "⚠️ Two Classic λ-Closure Traps (Caught Live in Lec 5 Audio [35:36 & 39:51])",
            "en": "In the machine above (<code>q0 —a→ q1*(a) —λ→ q2 —b→ q0</code>):<br>1. <strong>Post-transition λ-closure:</strong> From <code>q0</code> on <code>a</code> you hit <code>q1</code>, which immediately reaches <code>q2</code> via <code>λ</code> ⇒ <code>δ*(q0, a) = {q1, q2}</code> (NOT just <code>{q1}</code>!).<br>2. <strong>Pre-transition λ-closure:</strong> From <code>{q1, q2}</code> on <code>b</code>, <code>q2</code> goes to <code>q0</code> (and <code>q1 —λ→ q2 —b→ q0</code>) ⇒ <code>T_D({q1, q2}, b) = {q0}</code> (NOT <code>∅</code>!).<br>3. <strong>Slide 13 Typo Alert:</strong> In Lec 6 Slide 13 table, <code>{q21}</code> is a printed typo for <code>{q2}</code> (confirmed on Lec 5 audio [20:10])!",
            "ar": "في الآلة المتكررة أعلاه (م5 وم6 وشيت 4 س3 وشيت 6 س6):<br>1. <strong>لا تنسَ الـ λ بعد الحرف:</strong> من <code>q0</code> على <code>a</code> نصل لـ <code>q1</code> ومنها بـ <code>λ</code> لـ <code>q2</code> ← الناتج <code>{q1, q2}</code>.<br>2. <strong>لا تنسَ الحركة من <code>q2</code> على <code>b</code>:</strong> ترجع لـ <code>{q0}</code> مش <code>∅</code>.<br>3. <strong>تصحيح خطأ مطبعي في سلايد 13:</strong> القيمة <code>{q21}</code> في الجدول خطأ مطبعي وصوابها <code>{q2}</code>!"
          }
        },
        {
          "title": "2. Regular Expressions (RE): Formal Definition, L(R) & Precedence",
          "titleAr": "2. التعبيرات المنتظمة (RE): التعريف الرسمي واللغة L(R) وأولوية العمليات",
          "points": [
            {
              "head": "Primitive & Recursive RE Rules (Slides 24–27)",
              "en": "• <strong>Primitives:</strong> <code>∅</code> (<code>L(∅) = ∅</code>), <code>λ</code> (<code>L(λ) = {λ}</code>), and any <code>a ∈ Σ</code> (<code>L(a) = {a}</code>).<br>• <strong>Operators:</strong> Union <code>R + S</code> (or <code>R | S</code>) ⇒ <code>L(R) ∪ L(S)</code>; Concatenation <code>R · S</code> ⇒ <code>L(R)L(S)</code>; Kleene Star <code>R*</code> ⇒ <code>(L(R))*</code>.<br>• <strong>Invalid RE Example:</strong> <code>(a + b +)</code> is NOT a valid RE (dangling operator!).",
              "ar": "• <strong>الأساسيات:</strong> <code>∅</code> (لغة فارغة)، <code>λ</code> (الكلمة الفارغة)، وأي حرف <code>a ∈ Σ</code>.<br>• <strong>العمليات:</strong> الاتحاد <code>+</code> أو <code>|</code>، الدمج <code>.</code>، والنجمة <code>*</code> (صفر أو أكثر). مثال غير صحيح: <code>(a+b+)</code>."
            },
            {
              "head": "Operator Precedence (Highest → Lowest) — Left Associative!",
              "en": "<strong>1. Kleene Star <code>*</code> (Highest)</strong> → <strong>2. Concatenation <code>·</code> (Middle)</strong> → <strong>3. Union <code>+</code> / <code>|</code> (Lowest)</strong>.<br>Example: <code>a | b*c</code> means <code>a | ((b*)c)</code> — NOT <code>(a|b)*c</code>! And <code>a | a*b = {a, b, ab, aab, aaab, ...}</code>.",
              "ar": "<strong>ترتيب الأولوية:</strong> 1️⃣ النجمة <code>*</code> (الأعلى) ← 2️⃣ الدمج <code>·</code> ← 3️⃣ الاتحاد <code>+</code> أو <code>|</code> (الأقل). مثال: <code>a + b*c</code> تعني <code>a + ((b*)c)</code>."
            },
            {
              "head": "🔥 GOLDEN IDENTITIES vs TRAPS (Practice Q26 & Lec 7 [10:29])",
              "en": "• <strong><code>(a*b*)* = (a + b)*</code> (TRUE!):</strong> Repeating <code>a*b*</code> lets you mix <code>a</code>'s and <code>b</code>'s in ANY order!<br>• <strong><code>a*b* ≠ (ab)*</code> (CRITICAL!):</strong> <code>a*b*</code> has <code>aabb</code> (NOT in <code>(ab)*</code>), while <code>(ab)*</code> has <code>abab</code> (NOT in <code>a*b*</code>)!<br>• <strong>Slide 30 Errata:</strong> <code>1(0+1)*0</code> starts with <code>1</code> and ends with <code>0</code> (do NOT confuse with <code>(0+1)*0</code> which only means 'ends with 0'!).",
              "ar": "• <strong><code>(a*b*)* = (a + b)*</code> (متكافئان تماماً — شيت التدريب س26!)</strong>.<br>• <strong><code>a*b* ≠ (ab)*</code> (تحذير الدكتور في الريكورد!):</strong> الأولى فيها <code>aabb</code> والتانية فيها <code>abab</code>!<br>• <strong>تنبيه سلايد 30:</strong> <code>1(0+1)*0</code> تبدأ بـ 1 وتنتهي بـ 0."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "In an ε-NFA, there are ε-transitions q0 → q1 and q1 → q2 (and no others). What is λ-closure(q0)?",
          "qAr": "في ε-NFA توجد انتقالات ε من q0 إلى q1 ومن q1 إلى q2 فقط. ما هو إغلاق λ(q0)؟",
          "options": [
            "{q1, q2}",
            "{q0}",
            "{q0, q1}",
            "{q0, q1, q2}"
          ],
          "correct": 3,
          "expEn": "Practice Sheet Q17: λ-closure ALWAYS includes the starting state itself plus all states reachable via ≥1 λ-moves → {q0, q1, q2}.",
          "expAr": "شيت التدريب س17: إغلاق λ يشمل الحالة نفسها وكل حالة يمكن الوصول لها بانتقالات λ ← {q0, q1, q2}.",
          "level": "easy"
        },
        {
          "q": "What is the operator precedence order in Regular Expressions from HIGHEST to LOWEST?",
          "qAr": "ما ترتيب أولوية العمليات في التعبيرات المنتظمة (RE) من الأعلى إلى الأقل؟",
          "options": [
            "Kleene Star (*) > Concatenation (·) > Union (+ / |)",
            "Union (+) > Concatenation (·) > Kleene Star (*)",
            "All operators have equal precedence",
            "Concatenation (·) > Kleene Star (*) > Union (+)"
          ],
          "correct": 0,
          "expEn": "Kleene Star (*) binds tightest, then Concatenation (·), then Union (+ or |) lowest (Lec 6 Slide 29).",
          "expAr": "الأولوية: النجمة (*) أعلى، ثم الدمج (·)، ثم الاتحاد (+ أو |) الأقل.",
          "level": "easy"
        },
        {
          "q": "Which regular expression is equivalent to (a + b)*?",
          "qAr": "أي تعبير منتظم مكافئ تماماً لـ (a + b)*؟",
          "options": [
            "(a*b*)*",
            "a*b*",
            "(ab)*",
            "a* + b*"
          ],
          "correct": 0,
          "expEn": "Practice Sheet Q26: (a*b*)* generates every possible string over {a, b} (including 'ba', 'aba', etc.), whereas a*b* cannot generate 'ba'.",
          "expAr": "شيت التدريب س26: (a*b*)* مكافئ لـ (a+b)* لأن النجمة الخارجية تسمح بتكرار b ثم a بأي ترتيب.",
          "level": "medium"
        },
        {
          "q": "Why is a*b* NOT equal to (ab)*?",
          "qAr": "لماذا a*b* لا يساوي (ab)*؟",
          "options": [
            "Because a*b* contains 'aabb' (and 'a', 'b') which are NOT in (ab)*, while (ab)* contains 'abab' which is NOT in a*b*",
            "Because a*b* excludes λ",
            "They actually ARE equal",
            "Because (ab)* is non-regular"
          ],
          "correct": 0,
          "expEn": "Dr. Emam explicitly flagged this in Lec 7 [10:29] as 'نوت مهمة جداً': a*b* = {a^m b^n}, while (ab)* = {λ, ab, abab, ...}.",
          "expAr": "نوت مهمة جداً في ريكورد م7 [10:29]: a*b* تحتوي على aabb و a و b فقط، بينما (ab)* تكرر الزوج ab ككتلة واحدة مثل abab.",
          "level": "medium"
        },
        {
          "q": "In Lec 6 Ex. 2 (q0 —a→ q1*(a) —λ→ q2 —b→ q0), what is T_D({q1, q2}, b) in the equivalent DFA?",
          "qAr": "في مثال 2 م6 (و شيت 4 س3): ما قيمة T_D({q1, q2}, b) في الـ DFA المكافئ؟",
          "options": [
            "{q0}",
            "{q0, q1}",
            "{q1, q2}",
            "∅"
          ],
          "correct": 0,
          "expEn": "From q2 on b we move to q0 (and from q1 via λ to q2 then b to q0); λ({q0}) = {q0} (Lec 5 Audio [39:51] trap!).",
          "expAr": "من q2 على b نصل لـ q0 (وكذلك من q1 عبر λ ثم b)، وبما أن λ({q0}) = {q0} فالناتج {q0}!",
          "level": "trap"
        },
        {
          "q": "Which regular expression describes ALL strings over {0, 1} beginning with 0 and ending with 1?",
          "qAr": "أي تعبير منتظم يصف كل السلاسل الثنائية التي تبدأ بـ 0 وتنتهي بـ 1؟",
          "options": [
            "0(0+1)*1",
            "0(0+1)*",
            "0*1*",
            "(0+1)*01"
          ],
          "correct": 0,
          "expEn": "Practice Sheet Q8: Fix leading 0, allow any middle string (0+1)*, and fix trailing 1 → 0(0+1)*1.",
          "expAr": "شيت التدريب س8: نثبت 0 في البداية و 1 في النهاية وفي النص (0+1)* ← 0(0+1)*1.",
          "level": "easy"
        }
      ]
    },
    {
      "id": "lec6",
      "kind": "lecture",
      "badge": "Lecture 7 · Ch. 5",
      "shortTitle": "Lec 7: RE ↔ FA Algorithms",
      "shortTitleAr": "م7: التحويل بين RE و FA",
      "title": "Lecture 7 — RE Algebraic Laws, Top-Down RE → FA & State Elimination FA → RE",
      "titleAr": "المحاضرة السابعة — قوانين جبر الـ RE، والتحويل Top-Down من RE→FA و State Elimination من FA→RE",
      "summary": "RE identities, non-regular aⁿbⁿ, Dr. Emam's 4-Rule Top-Down RE→FA (NOT Thompson's!), State Elimination single master formula, dead-state shortcut & ∅*=λ errata!",
      "summaryAr": "قوانين الـ RE + طريقة د. إمام Top-Down لتحويل RE→FA (4 قواعد) + قانون State Elimination الواحد الموحد لتحويل FA→RE + تنبيه ∅*=λ!",
      "sources": [
        "Automata_Ai311_Lecture_7.pdf (40p)",
        "Lec7 Automata.aac (79:25)"
      ],
      "tags": [
        "RE to FA",
        "FA to RE",
        "State Elimination",
        "Algebraic Laws",
        "∅* = λ",
        "Assignment 9 Q11"
      ],
      "blocks": [
        {
          "title": "1. RE Algebraic Laws, Equivalence & Slide/Audio Errata (Audio [19:08–33:58])",
          "titleAr": "1. القوانين الجبرية وتكافؤ التعبيرات المنتظمة (مع تنبيهات هامة من الريكورد!)",
          "points": [
            {
              "head": "Worked Simplification (Slide 16 · Audio [21:00–24:32])",
              "en": "Simplify <code>a(ba | ca) | (ac | ab)a</code>:<br>1. Distribute (keep side order!): <code>(aba | aca) | (aca | aba)</code><br>2. Commutativity &amp; Idempotence (<code>r | r = r</code>): <code>aba | aca</code><br>3. Factor <code>a</code> on left and <code>a</code> on right: <strong><code>a(b | c)a</code></strong>!",
              "ar": "تبسيط <code>a(ba|ca)|(ac|ab)a</code>: وزّع مع الحفاظ على جهة اليمين واليسار ← <code>aba|aca|aca|aba</code> ← احذف المكرر ← خد <code>a</code> عامل مشترك يمين وشمال ← <strong><code>a(b|c)a</code></strong>!"
            },
            {
              "head": "Distinct REs Can Define the SAME Language! (Classic T/F [32:18])",
              "en": "<code>r₁ = r₂ ⇔ L(r₁) = L(r₂)</code>. Example: <code>a + b</code> and <code>b + a</code>, or <code>(a+b)*</code> and <code>(a*b*)*</code> are different expressions denoting the exact same language!",
              "ar": "هل كل تعبيرين منتظمين مختلفين يعبران عن لغتين مختلفتين؟ <strong>لا!</strong> مثلاً <code>a+b</code> و <code>b+a</code> و <code>(a*b*)*</code> و <code>(a+b)*</code> يعطوا نفس اللغة."
            }
          ],
          "callout": {
            "type": "warn",
            "title": "🚨 CRITICAL Math Alert — ∅* = {λ} (NOT ∅!) & Slide 12 Typo",
            "en": "• <strong>MUST KNOW (Practice Sheet Q25 &amp; Sheet 7 Q7!):</strong> <strong><code>∅* = {λ}</code></strong> (because 0 repetitions always gives <code>λ</code>!). By contrast, <code>r · ∅ = ∅</code>, <code>r + ∅ = r</code>, and <code>r · λ = r</code>.<br>• <em>Audio Slip Note [71:54]:</em> On Slide 36 (<code>∅ + λ·∅*·a = a</code>), Dr. Emam verbally misspoke '<code>∅* = ∅</code>' — remember mathematically it equals <strong><code>λ</code></strong>, which is WHY <code>λ·∅*·a = λ·λ·a = a</code>!<br>• <strong>Slide 12 Typo [17:04]:</strong> Slide writes <code>L((a+b)*) = {a,b,aa,...}</code> missing <code>λ</code> — Dr. Emam caught and corrected this live!",
            "ar": "• <strong>قاعدة امتحانية حاسمة (شيت التدريب س25 وشيت 7 س7!):</strong> <strong><code>∅* = {λ}</code></strong> وليس <code>∅</code>! أما في الضرب <code>r · ∅ = ∅</code> وفي الجمع <code>r + ∅ = r</code>.<br>• <strong>تصحيح زلة لسان [71:54]:</strong> في سلايد 36، السبب إن <code>λ·∅*·a = a</code> هو إن <code>∅* = λ</code>!<br>• <strong>تصحيح سلايد 12 [17:04]:</strong> السلايد نسيت <code>λ</code> في <code>L((a+b)*)</code> والدكتور صححها بنفسه."
          }
        },
        {
          "title": "2. Algorithm 1: Dr. Emam's Top-Down RE → FA (4 Rules — Audio [34:00–51:00])",
          "titleAr": "2. الخوارزمية الأولى: تحويل RE → FA بطريقة التفكيك من أعلى لأسفل (4 قواعد)",
          "en": "Dr. Emam called RE↔FA <strong>\"the most important part of Lecture 7\" [34:08]</strong>. Start with a single edge <code>S —[R]→ F</code> and repeatedly apply the 4 rules until every edge is a single alphabet symbol or <code>λ</code> (result is an <strong>NFA-λ</strong>). <strong>Trap [40:36]:</strong> In Rule 4 (<code>r*</code>), ALWAYS insert isolated intermediate state <code>k</code> with <code>i —λ→ k —λ→ j</code> and loop <code>k —r→ k</code>; do NOT skip <code>k</code>! And for <code>(ab)*</code> [46:48], split loop <code>k —ab→ k</code> into a 2-state cycle <code>k —a→ m —b→ k</code>!",
          "ar": "الدكتور قال عليها <strong>«ده أهم جزء في محاضرة النهاردة» [34:08]</strong>. بنبدأ بسهم واحد <code>S —[R]→ F</code> ونفككه بالـ 4 قواعد لحد ما كل سهم يبقى حرف واحد أو <code>λ</code> (الناتج NFA-λ). <strong>فخ [40:36]:</strong> في قاعدة النجمة <code>r*</code> لازم تضيف الحالة الوسيطة <code>k</code> بسهمين <code>λ</code>، وفي <code>(ab)*</code> فكك اللوب <code>k—ab→k</code> لدورة من حالتين <code>k—a→m—b→k</code>!",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 326\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dr. Emam's Top-Down RE → FA Algorithm: 4 Edge-Decomposition Rules (Lec 7)\">\n  <defs>\n    <marker id=\"arr-r2f\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-r2f\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-r2f\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-r2f\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-r2f\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"322\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Dr. Emam's Top-Down RE → FA Algorithm: 4 Edge-Decomposition Rules (Lec 7)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Start with S —[R]→ F and expand until every edge has a single letter a ∈ Σ or λ (Output = NFA-λ)</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Rule 1 -->\n  <rect x=\"24\" y=\"68\" width=\"336\" height=\"104\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.3\"/>\n  <text x=\"40\" y=\"90\" font-size=\"12\" font-weight=\"800\" fill=\"var(--danger)\">Rule 1: Empty Set ∅ (Delete Edge)</text>\n  <circle cx=\"66\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"66\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"156\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"156\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <line x1=\"83\" y1=\"134\" x2=\"136\" y2=\"134\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-r2f)\"/>\n  <text x=\"110\" y=\"126\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">∅</text>\n  <text x=\"196\" y=\"139\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"var(--primary)\">⇒</text>\n  <circle cx=\"236\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"236\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"320\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"320\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <text x=\"278\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-soft)\">(erased)</text>\n\n  <!-- Rule 2 -->\n  <rect x=\"380\" y=\"68\" width=\"336\" height=\"104\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.3\"/>\n  <text x=\"396\" y=\"90\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">Rule 2: Union r + s (Parallel Edges)</text>\n  <circle cx=\"422\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"422\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"512\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"512\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <line x1=\"439\" y1=\"134\" x2=\"492\" y2=\"134\" stroke=\"var(--text)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r2f)\"/>\n  <text x=\"466\" y=\"125\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">r + s</text>\n  <text x=\"550\" y=\"139\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"var(--primary)\">⇒</text>\n  <circle cx=\"592\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"592\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"682\" cy=\"134\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"682\" y=\"139\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <path d=\"M 607 125 Q 637 104 667 125\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"1.8\" marker-end=\"url(#arr-p-r2f)\"/>\n  <text x=\"637\" y=\"111\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">r</text>\n  <path d=\"M 607 143 Q 637 164 667 143\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.8\" marker-end=\"url(#arr-t-r2f)\"/>\n  <text x=\"637\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">s</text>\n\n  <!-- Rule 3 -->\n  <rect x=\"24\" y=\"186\" width=\"336\" height=\"108\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.3\"/>\n  <text x=\"40\" y=\"208\" font-size=\"12\" font-weight=\"800\" fill=\"var(--teal)\">Rule 3: Concatenation r · s (Insert State m)</text>\n  <circle cx=\"60\" cy=\"252\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"60\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"138\" cy=\"252\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"138\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <line x1=\"77\" y1=\"252\" x2=\"118\" y2=\"252\" stroke=\"var(--text)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r2f)\"/>\n  <text x=\"98\" y=\"243\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">r · s</text>\n  <text x=\"172\" y=\"257\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"var(--primary)\">⇒</text>\n  <circle cx=\"208\" cy=\"252\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"208\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"272\" cy=\"252\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"272\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">m</text>\n  <circle cx=\"336\" cy=\"252\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"336\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <line x1=\"225\" y1=\"252\" x2=\"252\" y2=\"252\" stroke=\"var(--teal)\" stroke-width=\"1.8\" marker-end=\"url(#arr-t-r2f)\"/>\n  <text x=\"239\" y=\"243\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">r</text>\n  <line x1=\"289\" y1=\"252\" x2=\"316\" y2=\"252\" stroke=\"var(--teal)\" stroke-width=\"1.8\" marker-end=\"url(#arr-t-r2f)\"/>\n  <text x=\"303\" y=\"243\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">s</text>\n\n  <!-- Rule 4 -->\n  <rect x=\"380\" y=\"186\" width=\"336\" height=\"122\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.3\"/>\n  <text x=\"396\" y=\"206\" font-size=\"12\" font-weight=\"800\" fill=\"var(--warn)\">Rule 4: Kleene Star r* (Isolated k + λ Edges)</text>\n  <circle cx=\"416\" cy=\"272\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"416\" y=\"277\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"492\" cy=\"272\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"492\" y=\"277\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <line x1=\"433\" y1=\"272\" x2=\"472\" y2=\"272\" stroke=\"var(--text)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r2f)\"/>\n  <text x=\"453\" y=\"263\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--warn)\">r*</text>\n  <text x=\"524\" y=\"277\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"var(--primary)\">⇒</text>\n  <circle cx=\"560\" cy=\"272\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"560\" y=\"277\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">i</text>\n  <circle cx=\"624\" cy=\"272\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"624\" y=\"277\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">k</text>\n  <circle cx=\"688\" cy=\"272\" r=\"17\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"688\" y=\"277\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">j</text>\n  <line x1=\"577\" y1=\"272\" x2=\"604\" y2=\"272\" stroke=\"var(--warn)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r2f)\"/>\n  <text x=\"591\" y=\"264\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--warn)\">λ</text>\n  <line x1=\"641\" y1=\"272\" x2=\"668\" y2=\"272\" stroke=\"var(--warn)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r2f)\"/>\n  <text x=\"655\" y=\"264\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--warn)\">λ</text>\n  <path d=\"M 616 256 C 604 228, 644 228, 632 256\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"1.8\" marker-end=\"url(#arr-p-r2f)\"/>\n  <text x=\"624\" y=\"232\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">r</text>\n\n</svg>",
            "caption": "Dr. Mahmoud Emam's Exact 4 Top-Down RE → FA Rules (Lec 7 Slides 20–27)."
          }
        },
        {
          "title": "3. Algorithm 2: FA → RE State Elimination (Audio [51:00–78:22])",
          "titleAr": "3. الخوارزمية الثانية: تحويل FA → RE بحذف الحالات (State Elimination)",
          "formulas": [
            {
              "label": "THE ONE MASTER FORMULA TO MEMORIZE (Lec 7 Audio [71:38 & 75:38])",
              "html": "new(i, j) = old(i, j) + old(i, k) · (old(k, k))* · old(k, j)",
              "ar": "نصيحة الدكتور [71:38]: «احفظ القانون العام الواحد ده بس» وعوّض بـ ∅ عن أي سهم غير موجود! ولا تنسَ: احذف الـ Dead States الأول فوراً بدون حسابات!"
            }
          ],
          "points": [
            {
              "head": "Exact 6-Step Procedure + Exam Shortcuts",
              "en": "1. Add new start <code>S —λ→ old_start</code> (<code>S</code> has no incoming edges).<br>2. Add single new final <code>F</code> with <code>old_final —λ→ F</code> from ALL old final states, and <strong>UNMARK all old final states [53:35]</strong>!<br>3. Merge parallel edges <code>a, b</code> into <code>a + b</code>.<br>4. <strong>Exam Shortcut [68:15]:</strong> Delete any <strong>dead/trap state</strong> FIRST (no outgoing edge to other states ⇒ zero effect!).<br>5. Eliminate remaining intermediate states <code>k</code> one by one using <code>new(i,j) = old(i,j) + old(i,k)·old(k,k)*·old(k,j)</code>.<br>6. The single remaining edge <code>new(S, F)</code> is the final Regular Expression!",
              "ar": "1. أضف بداية جديدة <code>S —λ→</code>.<br>2. أضف نهاية جديدة <code>F</code> بأسهم <code>λ</code> من كل النهايات القديمة <strong>وشيل الدائرة المزدوجة من كل النهايات القديمة [53:35]</strong>.<br>3. ادمج الأسهم المتوازية بـ <code>+</code>.<br>4. <strong>اختصار الامتحان [68:15]:</strong> احذف أي Dead State الأول فوراً!<br>5. احذف الحالات الوسيطة واحدة تلو الأخرى بالقانون الموحد.<br>6. التعبير المتبقي على السهم <code>(S, F)</code> هو الحل النهائي!"
            }
          ],
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 316\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"FA → RE State Elimination Algorithm (Lec 7 Slides 33–37)\">\n  <defs>\n    <marker id=\"arr-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"312\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">FA → RE State Elimination Algorithm (Lec 7 Slides 33–37)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Formula: new(i,j) = old(i,j) + old(i,k)·old(k,k)*·old(k,j)  |  Shortcut: Delete Dead State 2 First!</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Step 1: Normalized with S, F, dead state 2 -->\n  <text x=\"34\" y=\"76\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">Step 1–3: Add S (λ→0), add single F (1→λ), merge (a,b → a+b), then DROP Dead State 2:</text>\n  <line x1=\"41\" y1=\"154\" x2=\"70\" y2=\"154\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-f2r)\"/>\n  <text x=\"53\" y=\"146\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"92\" cy=\"154\" r=\"19\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"92\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <circle cx=\"222\" cy=\"154\" r=\"19\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"222\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">0</text>\n  <circle cx=\"372\" cy=\"154\" r=\"19\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"372\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">1</text>\n  <circle cx=\"512\" cy=\"154\" r=\"19\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"512\" cy=\"154\" r=\"14\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"512\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">F</text>\n  <circle cx=\"295\" cy=\"244\" r=\"19\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"295\" y=\"249\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">2</text>\n\n  <line x1=\"111\" y1=\"154\" x2=\"200\" y2=\"154\" stroke=\"var(--warn)\" stroke-width=\"2\" marker-end=\"url(#arr-f2r)\"/>\n  <text x=\"156\" y=\"145\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n\n  <line x1=\"241\" y1=\"154\" x2=\"350\" y2=\"154\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-f2r)\"/>\n  <text x=\"296\" y=\"145\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n\n  <path d=\"M 362 136 C 346 95, 398 95, 382 134\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"1.9\" marker-end=\"url(#arr-p-f2r)\"/>\n  <text x=\"372\" y=\"101\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a + b</text>\n\n  <line x1=\"391\" y1=\"154\" x2=\"490\" y2=\"154\" stroke=\"var(--warn)\" stroke-width=\"2\" marker-end=\"url(#arr-f2r)\"/>\n  <text x=\"441\" y=\"145\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n\n  <line x1=\"234\" y1=\"170\" x2=\"281\" y2=\"227\" stroke=\"var(--danger)\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\" marker-end=\"url(#arr-r-f2r)\"/>\n  <text x=\"247\" y=\"207\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n  <text x=\"330\" y=\"249\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"var(--danger)\">✕ Dead State (no exit → delete!)</text>\n\n  <!-- Step 2: Final Result -->\n  <rect x=\"546\" y=\"106\" width=\"174\" height=\"184\" rx=\"10\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"1.6\"/>\n  <text x=\"633\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">Eliminate 0, then 1:</text>\n  <text x=\"633\" y=\"152\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text)\">new(S,1) = ∅ + λ·∅*·a</text>\n  <text x=\"633\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--primary)\">= a  (since ∅* = λ!)</text>\n  <text x=\"633\" y=\"192\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text)\">new(S,F) = ∅ + a(a+b)*λ</text>\n  <circle cx=\"580\" cy=\"244\" r=\"16\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"580\" y=\"249\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <circle cx=\"686\" cy=\"244\" r=\"16\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"686\" cy=\"244\" r=\"11\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"686\" y=\"249\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">F</text>\n  <line x1=\"596\" y1=\"244\" x2=\"667\" y2=\"244\" stroke=\"var(--success)\" stroke-width=\"2\" marker-end=\"url(#arr-g-f2r)\"/>\n  <text x=\"633\" y=\"230\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">a(a+b)*</text>\n\n</svg>",
            "caption": "Lec 7 Slides 33–37: State Elimination deleting Dead State 2 first → eliminates 0 & 1 → yields a(a+b)*."
          }
        }
      ],
      "quiz": [
        {
          "q": "Let L1 = {a} and L2 = ∅. What is L1 · L2* ∪ L1* ?",
          "qAr": "إذا كانت L1 = {a} و L2 = ∅، فما ناتج L1 · L2* ∪ L1* ؟",
          "options": [
            "a*",
            "{λ}",
            "{a}",
            "∅"
          ],
          "correct": 0,
          "expEn": "Practice Sheet Q25: L2* = ∅* = {λ}! So L1·L2* = {a}·{λ} = {a}. Then {a} ∪ a* = a*!",
          "expAr": "شيت التدريب س25: لأن ∅* = {λ} ← إذن L1·L2* = {a} ← واتحاد {a} مع a* يعطي a*!",
          "level": "trap"
        },
        {
          "q": "Let L1 = ∅ and L2 = {a}. What is L1 · L2* ∪ L1* ?",
          "qAr": "إذا كانت L1 = ∅ و L2 = {a}، فما ناتج L1 · L2* ∪ L1* ؟",
          "options": [
            "{λ}",
            "{λ, a}",
            "a*",
            "∅"
          ],
          "correct": 0,
          "expEn": "Sheet 7 Q7: ∅ · a* = ∅ (annihilator!), while L1* = ∅* = {λ}. Thus ∅ ∪ {λ} = {λ}!",
          "expAr": "شيت 7 س7: ∅ · a* = ∅، بينما ∅* = {λ}، إذن الاتحاد يساوي {λ}!",
          "level": "trap"
        },
        {
          "q": "In the FA → RE State Elimination algorithm, when eliminating intermediate state k, what is new(i, j)?",
          "qAr": "في خوارزمية State Elimination لتحويل FA إلى RE، ما هو القانون الموحد عند حذف الحالة k؟",
          "options": [
            "old(i, j) · old(i, k) + old(k, j)",
            "old(i, j) + old(k, i) · old(k, j)",
            "old(i, k) + old(k, k)* + old(k, j)",
            "old(i, j) + old(i, k) · (old(k, k))* · old(k, j)"
          ],
          "correct": 3,
          "expEn": "Dr. Emam advised in Lec 7 [71:38]: memorize ONLY this single master formula and plug ∅ for any missing edge!",
          "expAr": "القانون الموحد: السهم المباشر القديم + (الدخول لـ k) · (لوب k نجمة) · (الخروج من k).",
          "level": "easy"
        },
        {
          "q": "What is the result of simplifying the RE: a(ba | ca) | (ac | ab)a ?",
          "qAr": "ما ناتج تبسيط التعبير المنتظم a(ba | ca) | (ac | ab)a ؟",
          "options": [
            "a(bc)a",
            "(ab | ac)*",
            "(a|b|c)a",
            "a(b | c)a"
          ],
          "correct": 3,
          "expEn": "Lec 7 Slide 16: Distribute → (aba | aca) | (aca | aba) → drop duplicates → aba | aca → factor → a(b | c)a.",
          "expAr": "سلايد 16 م7: بعد التوزيع وحذف المكرر وأخذ a عامل مشترك يميناً ويساراً الناتج a(b|c)a.",
          "level": "medium"
        },
        {
          "q": "In Dr. Emam's FA → RE algorithm, which type of state can be deleted immediately with ZERO algebra?",
          "qAr": "في خوارزمية FA → RE، أي نوع من الحالات يمكن حذفه فوراً بدون أي معادلات؟",
          "options": [
            "Any state with a self-loop",
            "A non-final dead/trap state with no outgoing edges to other states",
            "The start state S",
            "The final state F"
          ],
          "correct": 1,
          "expEn": "Lec 7 [68:15]: A non-final dead state has old(k, j) = ∅ for every j ≠ k, so eliminating it adds ∅ to all edges — delete it first!",
          "expAr": "الحالة الميتة (Dead State) ليس لها مخرج لأي حالة أخرى (old(k,j)=∅) فنحذفها أول خطوة لتوفير الوقت.",
          "level": "medium"
        },
        {
          "q": "In Top-Down RE → FA conversion of (ab)*, after applying Rule 4 (S —λ→ k —λ→ F with loop k —[ab]→ k), how must you expand loop k —[ab]→ k?",
          "qAr": "في تحويل (ab)* من RE إلى FA، بعد تطبيق قاعدة النجمة وعمل اللوب k —[ab]→ k، كيف نفكك هذا اللوب؟",
          "options": [
            "Replace it with a linear chain λ → a → b → λ",
            "Split into parallel edges a and b",
            "Delete state k",
            "Insert a new state m forming a 2-state cycle: k —a→ m —b→ k"
          ],
          "correct": 3,
          "expEn": "Lec 7 Audio [46:48–48:20] trap: Apply Rule 3 with i = j = k so k —a→ m —b→ k loops back cleanly for (ab)*!",
          "expAr": "فخ ريكورد م7 [46:48]: نطبق قاعدة الدمج مع i=j=k فنضيف حالة m ونعمل دورة k—a→m—b→k.",
          "level": "hard"
        }
      ]
    },
    {
      "id": "lec7",
      "kind": "lecture",
      "badge": "Lecture 8 · Ch. 6",
      "shortTitle": "Lec 8: Grammars, Chomsky & CFG",
      "shortTitleAr": "م8: القواعد و Chomsky والـ CFG",
      "title": "Lecture 8 — Formal Grammars, Derivations, Parse Trees, Chomsky Hierarchy, FA ⇔ RG & CFG",
      "titleAr": "المحاضرة الثامنة — القواعد الرسمية، الاشتقاق وشجر التحليل، هرم تشومسكي، التحويل FA ⇔ RG، و CFG",
      "summary": "Grammar 4-tuple G=(V, Σ, P, S), Leftmost derivations & Parse Trees, Chomsky Types 0–3 (focus Type 2 & 3!), FA ⇔ RG (confirmed came on last term's exam!), CFG examples.",
      "summaryAr": "رباعي القواعد G=(V,Σ,P,S) + شجرة الاشتقاق + هرم تشومسكي (التركيز على Type 2 و 3 فقط!) + تحويل FA ⇔ RG (جاء في امتحان الترم اللي فات!) + أمثلة CFG.",
      "sources": [
        "Automata_Ai311_Lecture_8.pdf (26p)",
        "Lecture 8 Automata.aac (75:46)"
      ],
      "tags": [
        "Formal Grammar",
        "4-Tuple",
        "Parse Tree",
        "Chomsky Hierarchy",
        "Regular Grammar",
        "FA to RG",
        "CFG"
      ],
      "blocks": [
        {
          "title": "1. Formal Grammar 4-Tuple, Derivations & Parse Trees (Audio [00:00–56:08])",
          "titleAr": "1. التعريف الرباعي للقواعد G = (V, Σ, P, S) والاشتقاق وشجر التحليل",
          "points": [
            {
              "head": "4-Tuple G = (V, Σ, P, S) & Mandatory Constraints",
              "en": "• <code>V</code>: Finite set of variables (non-terminals, uppercase like <code>S, A, B</code>).<br>• <code>Σ</code> (or <code>T</code>): Finite set of terminals (lowercase/symbols) with <strong><code>V ∩ Σ = ∅</code></strong>!<br>• <code>P</code>: Production rules <code>α → β</code> where <strong><code>α ≠ λ</code></strong> (LHS cannot be empty!).<br>• <code>S ∈ V</code>: Start variable (every derivation MUST begin from <code>S</code> — Audio [34:40]).",
              "ar": "• <code>V</code>: المتغيرات (حروف كبيرة)، <code>Σ</code> أو <code>T</code>: الرموز النهائية، بشرط <strong><code>V ∩ Σ = ∅</code></strong>.<br>• <code>P</code>: قواعد الإنتاج <code>α → β</code> بشرط <strong><code>α ≠ λ</code></strong>.<br>• <code>S ∈ V</code>: رمز البداية (أي اشتقاق لازم يبدأ من <code>S</code> فقط!)."
            },
            {
              "head": "Parse (Derivation) Tree & Equivalent Grammars",
              "en": "• <strong>Parse Tree:</strong> Root = <code>S</code>, interior nodes ∈ <code>V</code>, leaves ∈ <code>Σ ∪ {λ}</code>; reading leaves left-to-right yields the string! For a <strong>rejected string</strong> (like <code>aba</code> in <code>a*b*</code>), show the derivation/tree getting <strong>stuck</strong> [64:38].<br>• <strong>Equivalent Grammars:</strong> <code>G₁ ≡ G₂ ⇔ L(G₁) = L(G₂)</code> (e.g., <code>S→aAb|λ, A→aAb|λ</code> ≡ <code>S→aSb|λ</code> for <code>{aⁿbⁿ | n ≥ 0}</code>).",
              "ar": "• <strong>شجرة الاشتقاق:</strong> الجذر هو <code>S</code>، العقد الداخلية متغيرات، والأوراق رموز نهائية (قراءتها من اليسار لليمين تعطي الكلمة). ولإثبات رفض كلمة، وضّح إن الاشتقاق يقف مسدوداً (Stuck)!<br>• <strong>تكافؤ القواعد:</strong> قاعدتان متكافئتان لو ولّدا نفس اللغة <code>L(G₁) = L(G₂)</code>."
            }
          ]
        },
        {
          "title": "2. Chomsky Hierarchy (Types 0–3) & Syllabus Focus (Audio [57:04–74:41])",
          "titleAr": "2. هرم تشومسكي (أنواع 0–3) ونطاق المنهج المطلوب",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 315\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chomsky Hierarchy of Formal Languages &amp; Grammars (Lec 8)\">\n  <defs>\n    <marker id=\"arr-chom\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-chom\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-chom\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-chom\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-chom\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"311\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Chomsky Hierarchy of Formal Languages &amp; Grammars (Lec 8)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Type 3 (Regular) ⊂ Type 2 (Context-Free) ⊂ Type 1 (Context-Sensitive) ⊂ Type 0 (Unrestricted)</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Nested ellipses on left -->\n  <ellipse cx=\"220\" cy=\"186\" rx=\"194\" ry=\"112\" fill=\"var(--surface-alt)\" stroke=\"var(--border-strong)\" stroke-width=\"2\" stroke-dasharray=\"6,3\"/>\n  <ellipse cx=\"220\" cy=\"198\" rx=\"158\" ry=\"88\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.8\"/>\n  <ellipse cx=\"220\" cy=\"212\" rx=\"122\" ry=\"64\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2\"/>\n  <ellipse cx=\"220\" cy=\"228\" rx=\"84\" ry=\"38\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n\n  <text x=\"220\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--text-muted)\">Type 0 · Unrestricted (TM — Read-Only)</text>\n  <text x=\"220\" y=\"131\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--warn)\">Type 1 · Context-Sensitive (LBA)</text>\n  <text x=\"220\" y=\"170\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">Type 2 · Context-Free (CFG / PDA)</text>\n  <text x=\"220\" y=\"224\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">Type 3 · Regular</text>\n  <text x=\"220\" y=\"241\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--text)\">(DFA / NFA / RE / RG)</text>\n\n  <!-- Right summary cards -->\n  <rect x=\"432\" y=\"72\" width=\"286\" height=\"52\" rx=\"8\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"1.4\"/>\n  <text x=\"444\" y=\"92\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--success)\">Type 3 (RG): A → w | wB</text>\n  <text x=\"444\" y=\"111\" font-size=\"10.5\" fill=\"var(--text)\">Machine: FA (DFA/NFA) · Ex: a*b*, bb</text>\n\n  <rect x=\"432\" y=\"132\" width=\"286\" height=\"52\" rx=\"8\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.4\"/>\n  <text x=\"444\" y=\"152\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--primary)\">Type 2 (CFG): A → β  (A ∈ V)</text>\n  <text x=\"444\" y=\"171\" font-size=\"10.5\" fill=\"var(--text)\">Machine: NPDA · Ex: aⁿbⁿ, wwᴿ, C++/Java</text>\n\n  <rect x=\"432\" y=\"192\" width=\"286\" height=\"52\" rx=\"8\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.4\"/>\n  <text x=\"444\" y=\"212\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--warn)\">Type 1 (CSG): |α| ≤ |β|</text>\n  <text x=\"444\" y=\"231\" font-size=\"10.5\" fill=\"var(--text)\">No shrinking rules · Ex: aⁿbⁿcⁿ</text>\n\n  <rect x=\"432\" y=\"252\" width=\"286\" height=\"48\" rx=\"8\" fill=\"var(--surface-alt)\" stroke=\"var(--border-strong)\" stroke-width=\"1.4\"/>\n  <text x=\"444\" y=\"272\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--text-muted)\">Type 0 (Unrestricted): α → β (α ≠ λ)</text>\n  <text x=\"444\" y=\"290\" font-size=\"10.5\" fill=\"var(--text-soft)\">Machine: Turing Machine (Excluded)</text>\n\n</svg>",
            "caption": "Chomsky Hierarchy: Every Type 3 (Regular) grammar is Type 2 (CFG), NOT vice versa!"
          },
          "callout": {
            "type": "exam",
            "title": "🎙️ Lec 8 Audio Syllabus Cutoff ([57:04, 71:15, 74:02])",
            "en": "• <strong>In Syllabus (Core Exam Focus):</strong> <strong>Type 3 (Regular Grammars / FA)</strong> and <strong>Type 2 (Context-Free Grammars / PDA)</strong>!<br>• <strong>NOT in Syllabus:</strong> Deep Type 0 / Type 1 constructions AND <strong>CFG → RG conversion algorithms [71:15]</strong> are excluded — know only the Chomsky hierarchy classification table!",
            "ar": "• <strong>المقرر والأساسي في الامتحان:</strong> <strong>Type 3 (RG)</strong> و <strong>Type 2 (CFG)</strong> فقط!<br>• <strong>غير مقرر [71:15]:</strong> تفاصيل Type 0 و Type 1 وخوارزميات تحويل CFG إلى RG مش معانا — اعرف بس تعريف وترتيب هرم تشومسكي!"
          }
        },
        {
          "title": "3. FA ⇔ Regular Grammar Conversion (🔥 Confirmed Past Exam Question!)",
          "titleAr": "3. التحويل بين الـ FA والـ Regular Grammar (🔥 الدكتور أكد إنه جاء في امتحان الترم اللي فات!)",
          "en": "In Lec 8 Audio <strong>[62:10–62:13]</strong>, Dr. Emam explicitly revealed that the <code>FA → RG + Leftmost Derivation + Parse Tree</code> example for <code>a*b*</code> (testing <code>aab</code> &amp; <code>aba</code>) <strong>came in last term's exam</strong> — and in Lec 9 [77:58] he confirmed this exact 5–6 part format is the <strong>Final Exam Essay Blueprint</strong>!<br><strong>3-Line Conversion Rule:</strong> (1) Every state <code>qᵢ</code> becomes a variable (start state = <code>S</code>). (2) Every arrow <code>qᵢ —a→ qⱼ</code> becomes rule <code>qᵢ → a qⱼ</code>. (3) Every <strong>accept state</strong> <code>q_f ∈ F</code> gets <code>q_f → λ</code>!",
          "ar": "في ريكورد م8 <strong>[62:10]</strong> الدكتور قال صراحةً إن مثال <code>FA → RG</code> مع الاشتقاق وشجرة التحليل لكلمتي <code>aab</code> و <code>aba</code> <strong>جاء في امتحان الترم اللي فات</strong>، وفي م9 أكد إنه نموذج السؤال المقالي في الفاينال!<br><strong>قاعدة التحويل في 3 سطور:</strong> (1) كل حالة تبقى متغير، (2) كل سهم <code>qᵢ —a→ qⱼ</code> يبقى قاعدة <code>qᵢ → a qⱼ</code>، (3) كل <strong>حالة قبول</strong> ضيف لها <code>| λ</code>!",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 295\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Final Essay Blueprint: FA ⇔ Regular Grammar &amp; Parse Tree for a*b* (Lec 8 Ex. 1 · Ass #10)\">\n  <defs>\n    <marker id=\"arr-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"291\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Final Essay Blueprint: FA ⇔ Regular Grammar &amp; Parse Tree for a*b* (Lec 8 Ex. 1 · Ass #10)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">States → Non-terminals (q0→S, q1→B) · Transitions → Rules · Accept states → add | λ</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Left: FA -->\n  <rect x=\"20\" y=\"68\" width=\"236\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.2\"/>\n  <text x=\"138\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">1. NFA / FA for a*b*</text>\n  <line x1=\"32\" y1=\"174\" x2=\"61\" y2=\"174\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-farg)\"/>\n  <text x=\"44\" y=\"166\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"88\" cy=\"174\" r=\"24\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"88\" cy=\"174\" r=\"19\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"88\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"var(--text)\">q0 (S)</text>\n  <circle cx=\"202\" cy=\"174\" r=\"24\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"202\" cy=\"174\" r=\"19\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"202\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"var(--text)\">q1 (B)</text>\n  <path d=\"M 78 151 C 62 110, 114 110, 98 149\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-farg)\"/>\n  <text x=\"88\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <path d=\"M 192 151 C 176 110, 228 110, 212 149\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-farg)\"/>\n  <text x=\"202\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">b</text>\n  <line x1=\"112\" y1=\"174\" x2=\"175\" y2=\"174\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-farg)\"/>\n  <text x=\"144\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n  <text x=\"138\" y=\"254\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text-soft)\">F = {q0, q1} → both have λ</text>\n\n  <!-- Middle: Regular Grammar & Leftmost Derivation -->\n  <rect x=\"270\" y=\"68\" width=\"222\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--primary)\" stroke-width=\"1.3\"/>\n  <text x=\"381\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">2. Regular Grammar (RG)</text>\n  <text x=\"286\" y=\"118\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">S → aS | bB | λ</text>\n  <text x=\"286\" y=\"140\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">B → bB | λ</text>\n  <line x1=\"284\" y1=\"154\" x2=\"478\" y2=\"154\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  <text x=\"286\" y=\"175\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--success)\">✓ Leftmost Derivation (aab):</text>\n  <text x=\"286\" y=\"195\" font-size=\"11\" fill=\"var(--text)\">S ⇒ aS ⇒ aaS ⇒ aabB ⇒ aab</text>\n  <text x=\"286\" y=\"222\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--danger)\">✕ Stuck on 'aba':</text>\n  <text x=\"286\" y=\"242\" font-size=\"11\" fill=\"var(--text)\">S ⇒ aS ⇒ abB (no rule B→a!)</text>\n  <text x=\"286\" y=\"262\" font-size=\"10.5\" fill=\"var(--danger)\">⇒ 'aba' is REJECTED</text>\n\n  <!-- Right: Parse Tree for aab -->\n  <rect x=\"506\" y=\"68\" width=\"214\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--success)\" stroke-width=\"1.3\"/>\n  <text x=\"613\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">3. Parse Tree (aab)</text>\n  <!-- Level 0: S -->\n  <circle cx=\"600\" cy=\"112\" r=\"13\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n  <text x=\"600\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <!-- Level 1: a, S -->\n  <line x1=\"592\" y1=\"123\" x2=\"564\" y2=\"144\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <line x1=\"608\" y1=\"123\" x2=\"628\" y2=\"144\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"556\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">a</text>\n  <circle cx=\"634\" cy=\"154\" r=\"13\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n  <text x=\"634\" y=\"158\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <!-- Level 2: a, S -->\n  <line x1=\"626\" y1=\"165\" x2=\"598\" y2=\"186\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <line x1=\"642\" y1=\"165\" x2=\"660\" y2=\"186\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"590\" y=\"198\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">a</text>\n  <circle cx=\"666\" cy=\"196\" r=\"13\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n  <text x=\"666\" y=\"200\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <!-- Level 3: b, B -->\n  <line x1=\"658\" y1=\"207\" x2=\"634\" y2=\"226\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <line x1=\"674\" y1=\"207\" x2=\"686\" y2=\"226\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"626\" y=\"238\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">b</text>\n  <circle cx=\"690\" cy=\"236\" r=\"13\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.6\"/>\n  <text x=\"690\" y=\"240\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">B</text>\n  <!-- Level 4: lambda -->\n  <line x1=\"690\" y1=\"249\" x2=\"690\" y2=\"262\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"690\" y=\"272\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n\n</svg>",
            "caption": "Lec 8 Ex. 1 & Assignment #10: FA ⇔ Regular Grammar + Leftmost Derivation & Parse Tree for 'aab' (Accepted) vs 'aba' (Rejected)."
          }
        }
      ],
      "quiz": [
        {
          "q": "In a Formal Grammar G = (V, Σ, P, S), which condition MUST hold between variables V and terminals Σ?",
          "qAr": "في القاعدة الرسمية G = (V, Σ, P, S)، ما الشرط الإجباري بين V و Σ؟",
          "options": [
            "V = Σ",
            "|V| = |Σ|",
            "V ∩ Σ = ∅ (disjoint)",
            "V ⊆ Σ"
          ],
          "correct": 2,
          "expEn": "Variables and terminals must be completely disjoint (V ∩ Σ = ∅), and the LHS of every rule cannot be λ (Lec 8 [02:22]).",
          "expAr": "المتغيرات والرموز النهائية لازم يكون تقاطعهم فاي (V ∩ Σ = ∅).",
          "level": "easy"
        },
        {
          "q": "Consider the grammar S → aS | b. Which string is generated by it?",
          "qAr": "للقاعدة S → aS | b، أي كلمة من التالية يتم توليدها؟",
          "options": [
            "ba",
            "bb",
            "aab",
            "abb"
          ],
          "correct": 2,
          "expEn": "Practice Sheet Q10: S ⇒ aS ⇒ aaS ⇒ aab! General language is a*b (zero or more a's followed by exactly one b).",
          "expAr": "شيت التدريب س10: S ⇒ aS ⇒ aaS ⇒ aab (اللغة هي a*b، تنتهي بحرف b واحد فقط).",
          "level": "easy"
        },
        {
          "q": "The CFG with productions S → aSb | ab generates which language?",
          "qAr": "قاعدة CFG ذات القواعد S → aSb | ab تولّد أي لغة؟",
          "options": [
            "{(ab)ⁿ | n ≥ 1}",
            "{aⁿbⁿ | n ≥ 1}",
            "{aⁿbⁿ | n ≥ 0}",
            "{aⁿbᵐ | n, m ≥ 1}"
          ],
          "correct": 1,
          "expEn": "Practice Sheet Q19: Base rule is ab (NOT λ!), so n starts at 1: {aⁿbⁿ | n ≥ 1}.",
          "expAr": "شيت التدريب س19: لأن قاعدة الإيقاف هي ab وليست λ، إذن n يبدأ من 1 ← {aⁿbⁿ | n ≥ 1}.",
          "level": "medium"
        },
        {
          "q": "In the Chomsky Hierarchy, which inclusion is TRUE?",
          "qAr": "في هرم تشومسكي، أي علاقة احتواء صحيحة؟",
          "options": [
            "CFG corresponds to Finite Automata",
            "Regular languages are Type 0",
            "Every Context-Free language (Type 2) is Regular (Type 3)",
            "Every Regular language (Type 3) is Context-Free (Type 2)"
          ],
          "correct": 3,
          "expEn": "Type 3 (Regular / FA) ⊂ Type 2 (CFG / PDA) ⊂ Type 1 (CSG) ⊂ Type 0 (Unrestricted / TM).",
          "expAr": "كل لغة منتظمة (Type 3) هي بالضرورة خالية من السياق (Type 2)، وليس العكس!",
          "level": "easy"
        },
        {
          "q": "Consider the CFG: S → aSb | SS | ε. Which string is NOT generated by this grammar?",
          "qAr": "للقاعدة S → aSb | SS | ε، أي كلمة لا يمكن توليدها؟",
          "options": [
            "aabb",
            "aababb",
            "abab",
            "abba"
          ],
          "correct": 3,
          "expEn": "Practice Sheet Q28: This generates balanced parentheses ('a'='(', 'b'=')'). In 'abba', prefix 'abb' has more b's than a's (closing before opening) → IMPOSSIBLE!",
          "expAr": "شيت التدريب س28: دي لغة الأقواس المتوازنة؛ في abba البادئة abb فيها b أكتر من a فمستحيل تتولد!",
          "level": "hard"
        },
        {
          "q": "Why is the grammar E → E + T | T, T → T * F | F, F → (E) | a NOT a Regular Grammar (Type 3)?",
          "qAr": "لماذا قاعدة التعبيرات الحسابية E → E+T | T ليست Regular Grammar (Type 3)؟",
          "options": [
            "Because it has no λ rule",
            "Because rules like E → E + T have TWO non-terminals on the RHS (violating A → w | wB)",
            "Because it uses the '+' symbol",
            "Because its start symbol is E instead of S"
          ],
          "correct": 1,
          "expEn": "Lec 8 Slide 19: Type 3 allows at most ONE non-terminal at the right end (A → w or A → wB). E → E+T has two non-terminals → Type 2 (CFG), NOT Type 3!",
          "expAr": "سلايد 19 م8: القاعدة المنتظمة تسمح بمتغير واحد فقط في أقصى اليمين، أما E→E+T فيها متغيرين فهي CFG وليست RG.",
          "level": "medium"
        }
      ]
    },
    {
      "id": "lec8",
      "kind": "lecture",
      "badge": "Lecture 9 · Ch. 7 (Final)",
      "shortTitle": "Lec 9: Pushdown Automata (PDA)",
      "shortTitleAr": "م9: الـ PDA (آخر محاضرة!)",
      "title": "Lecture 9 (Final Exam Cutoff!) — Context-Free Languages & Pushdown Automata (PDA / NPDA)",
      "titleAr": "المحاضرة التاسعة (آخر محاضرة في المنهج!) — اللغات الخالية من السياق والـ Pushdown Automata",
      "summary": "PDA 7-tuple (Q, Σ, Γ, δ, q0, Z/$, F), 5 Core Stack Operations ('من أول هنا ده المهم'), 3 Mandatory Accept Conditions, NPDA > DPDA, aⁿbⁿ & Palindromes vvᴿ, Final Exam Blueprint & Turing Machine EXCLUDED!",
      "summaryAr": "سباعي الـ PDA + الـ 5 عمليات الأساسية على الـ Stack + شروط القبول الـ 3 + تفوق NPDA على DPDA + أمثلة aⁿbⁿ و vvᴿ + خريطة الفاينال + إلغاء Turing Machine!",
      "sources": [
        "Automata_Ai311_Lecture_910.pdf (50p)",
        "Lecture 9 Automata.aac (83:48)"
      ],
      "tags": [
        "PDA",
        "NPDA",
        "DPDA",
        "Stack",
        "7-Tuple",
        "aⁿbⁿ",
        "Palindrome",
        "Final Blueprint",
        "TM Excluded"
      ],
      "blocks": [
        {
          "title": "🚨 FINAL EXAM ANNOUNCEMENTS FROM LECTURE 9 AUDIO ([74:39–83:48])",
          "titleAr": "🚨 إعلانات الفاينال المؤكدة من ريكورد المحاضرة التاسعة (الأخيرة!)",
          "callout": {
            "type": "exam",
            "title": "📢 Verbatim Announcement on Turing Machines ([83:35–83:46])",
            "en": "Dr. Mahmoud Emam explicitly announced at the end of Lecture 9: <strong>\"The next lecture (Turing Machine) will be uploaded as Read-Only ONLY — it is NOT included in the Final Exam!\"</strong> Lecture 9 (PDA/NPDA) is the <strong>exact end of the exam syllabus</strong>.",
            "ar": "د. محمود إمام أعلن نصاً في نهاية المحاضرة التاسعة [83:35]: <strong>«المحاضرة اللي جاية بتاعة Turing Machine أنا هرفعها على المنصة Read Only بس... مش معانا في الامتحان.»</strong> إذن محاضرة 9 (PDA) هي <strong>آخر محاضرة مقررة في الفاينال</strong>!"
          },
          "points": [
            {
              "head": "🎯 Guaranteed Essay Question Structure ([74:39 & 77:58])",
              "en": "Dr. Emam explicitly showed the essay format: given ONE simple RE (e.g., <code>a*b*</code>), answer <strong>5–6 connected sub-parts</strong>: (1) Set notation (up to 6 strings), (2) Pattern in words, (3) Draw NFA &amp; DFA, (4) Find Regular Grammar, (5) Trace NFA computation + Leftmost Derivation + Parse Tree on accepted &amp; rejected strings (<code>aab</code>, <code>aba</code>)!",
              "ar": "الدكتور عرض شكل السؤال المقالي للفاينال [77:58]: يديك تعبير بسيط زي <code>a*b*</code> ويطلب 5 أو 6 أجزاء: (1) أول 6 كلمات في Set Notation، (2) وصف النمط بالكلمات، (3) رسم NFA و DFA، (4) استخراج الـ RG، (5) تتبع الكلمات <code>aab</code> و <code>aba</code> مع الاشتقاق وشجرة التحليل!"
            },
            {
              "head": "🎁 5-Mark Bonus Trick Question ([75:32–77:38])",
              "en": "For the FINITE language <code>L = {a, ab, abb, abbb}</code>, students fell into the trap of answering <code>ab*</code> (which is infinite!). Exact answer: RE = <strong><code>a ∪ ab ∪ abb ∪ abbb</code></strong>, Grammar = <strong><code>S → a | ab | abb | abbb</code></strong>!",
              "ar": "سؤال بونص بـ 5 درجات في المحاضرة [75:32]: للغة المنتهية <code>{a, ab, abb, abbb}</code> إوعى تكتب <code>ab*</code> (دي لا نهائية!) — الإجابة الصحيحة <strong><code>a ∪ ab ∪ abb ∪ abbb</code></strong> فقط!"
            }
          ]
        },
        {
          "title": "1. PDA 7-Tuple, Generators vs Recognizers & The 5 Core Stack Operations",
          "titleAr": "1. التعريف السباعي للـ PDA والـ 5 عمليات الأساسية على الـ Stack («من أول هنا ده المهم!»)",
          "en": "A <strong>Pushdown Automaton (PDA)</strong> = <strong>NFA-λ + Infinite Stack (LIFO)</strong>. Formal <strong>7-tuple</strong>: <code>M = (Q, Σ, Γ, δ, q₀, Z, F)</code> — extends FA's 5-tuple by adding <strong>Stack Alphabet <code>Γ</code></strong> and <strong>Stack Start/Bottom Symbol <code>Z</code> (or <code>$</code>)</strong>! Remember: <strong>CFG generates</strong> CFLs; <strong>NPDA recognizes</strong> CFLs. Unlike FA (where DFA ≡ NFA), <strong>NPDA is STRICTLY MORE POWERFUL than DPDA</strong> (<code>vvᴿ</code> needs NPDA; <code>wcwᴿ</code> works on DPDA!).",
          "ar": "الـ <strong>PDA</strong> عبارة عن <strong>NFA-λ + Stack لا نهائي</strong>. تعريفه <strong>سباعي</strong> <code>(Q, Σ, Γ, δ, q₀, Z, F)</code> بإضافة أبجدية الستاك <code>Γ</code> ورمز قاع الستاك <code>Z</code> أو <code>$</code>. تذكر: الـ CFG <strong>تولّد</strong> اللغة والـ PDA <strong>تتعرف</strong> عليها، والـ <strong>NPDA أقوى فعلياً من الـ DPDA</strong>!",
          "table": {
            "headers": [
              "Transition Label (a, b → c)",
              "Operation · العملية",
              "Effect on Input &amp; Stack · التأثير (Audio [38:37])"
            ],
            "rows": [
              [
                "<code>a, b → c</code>",
                "<strong>Replace</strong>",
                "Read <code>a</code> from input, Pop <code>b</code> from top of stack, Push <code>c</code>."
              ],
              [
                "<code>a, ε → c</code>",
                "<strong>Push</strong>",
                "Read <code>a</code> from input, pop NOTHING, Push <code>c</code> onto stack."
              ],
              [
                "<code>a, b → ε</code>",
                "<strong>Pop</strong>",
                "Read <code>a</code> from input, Pop <code>b</code> from stack, push NOTHING."
              ],
              [
                "<code>a, ε → ε</code>",
                "<strong>No Stack Op</strong>",
                "Read <code>a</code> from input, leave stack untouched (used for <code>cⁿ</code> in <code>aᵐbᵐcⁿ</code>!)."
              ],
              [
                "<code>ε, $ → $</code>",
                "<strong>Empty-Stack Check</strong>",
                "Consume NO input, verify bottom marker <code>$</code> is on top, leave <code>$</code> &amp; move to accept!"
              ]
            ]
          }
        },
        {
          "title": "2. Worked NPDA #1: L = {aⁿbⁿ | n ≥ 0} & The 3 Mandatory Accept Conditions",
          "titleAr": "2. مثال NPDA الأول: L = {aⁿbⁿ | n ≥ 0} وشروط القبول الثلاثة الإجبارية",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"NPDA #1: L(M) = { aⁿbⁿ | n ≥ 0 }  (Lec 9 Slides 19–34 · CFG: S → aSb | λ)\">\n  <defs>\n    <marker id=\"arr-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">NPDA #1: L(M) = { aⁿbⁿ | n ≥ 0 }  (Lec 9 Slides 19–34 · CFG: S → aSb | λ)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Edge format: input, pop → push  |  Trap: Do NOT put 'a,ε→a' loop directly on accept state q0!</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <line x1=\"34\" y1=\"172\" x2=\"63\" y2=\"172\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-pda1)\"/>\n  <text x=\"46\" y=\"164\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"88\" cy=\"172\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"88\" cy=\"172\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"88\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"248\" cy=\"172\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"248\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"418\" cy=\"172\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"418\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <circle cx=\"578\" cy=\"172\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"578\" cy=\"172\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"578\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q3</text>\n\n  <line x1=\"110\" y1=\"172\" x2=\"223\" y2=\"172\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-pda1)\"/>\n  <text x=\"166\" y=\"162\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--warn)\">ε, ε → ε</text>\n\n  <path d=\"M 238 151 C 222 110, 274 110, 258 149\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"1.9\" marker-end=\"url(#arr-p-pda1)\"/>\n  <text x=\"248\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a, ε → a  (Push)</text>\n\n  <line x1=\"270\" y1=\"172\" x2=\"393\" y2=\"172\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-pda1)\"/>\n  <text x=\"331\" y=\"162\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--teal)\">b, a → ε</text>\n\n  <path d=\"M 408 151 C 392 110, 444 110, 428 149\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-pda1)\"/>\n  <text x=\"418\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b, a → ε  (Pop)</text>\n\n  <line x1=\"440\" y1=\"172\" x2=\"553\" y2=\"172\" stroke=\"var(--success)\" stroke-width=\"2\" marker-end=\"url(#arr-g-pda1)\"/>\n  <text x=\"496\" y=\"162\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--success)\">ε, $ → $</text>\n\n  <!-- Visual Stack on right -->\n  <text x=\"676\" y=\"84\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--primary)\">Stack (aaabbb)</text>\n  <rect x=\"646\" y=\"96\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.4\"/>\n  <text x=\"676\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">a</text>\n  <rect x=\"646\" y=\"128\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.4\"/>\n  <text x=\"676\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">a</text>\n  <rect x=\"646\" y=\"160\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.4\"/>\n  <text x=\"676\" y=\"178\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">a</text>\n  <rect x=\"646\" y=\"192\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.6\"/>\n  <text x=\"676\" y=\"210\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--warn)\">$</text>\n\n  <!-- Bottom 3 conditions banner -->\n  <rect x=\"28\" y=\"232\" width=\"684\" height=\"42\" rx=\"8\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"1.2\"/>\n  <text x=\"370\" y=\"250\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--success)\">3 Mandatory PDA Accept Conditions (Lec 9 [63:41]):</text>\n  <text x=\"370\" y=\"266\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text)\">(1) Input completely consumed  +  (2) Stack empty (only $ remains)  +  (3) End in an accept state (q0 or q3)</text>\n\n</svg>",
            "caption": "Lec 9 Slides 19–34: NPDA for aⁿbⁿ (n ≥ 0). Trap [55:06]: NEVER put 'a,ε→a' loop on accept state q0 (would wrongly accept 'a', 'aa'!)."
          }
        },
        {
          "title": "3. Worked NPDA #2: Even Palindromes {v vᴿ | v ∈ {a, b}*}",
          "titleAr": "3. مثال NPDA الثاني: الـ Palindromes الزوجية {v vᴿ}",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"NPDA #2: Even Palindromes L(M) = { v vᴿ | v ∈ {a,b}* }  (Lec 9 Slides 35–48)\">\n  <defs>\n    <marker id=\"arr-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">NPDA #2: Even Palindromes L(M) = { v vᴿ | v ∈ {a,b}* }  (Lec 9 Slides 35–48)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">CFG: S → aSa | bSb | λ  |  Nondeterministic ε-move guesses exact midpoint (accepts 'abba', rejects 'abbb' &amp; 'abbba')</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <line x1=\"72\" y1=\"178\" x2=\"101\" y2=\"178\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-pda2)\"/>\n  <text x=\"84\" y=\"170\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"126\" cy=\"178\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"126\" y=\"183\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"366\" cy=\"178\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"366\" y=\"183\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"596\" cy=\"178\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"596\" cy=\"178\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"596\" y=\"183\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n\n  <!-- q0 push loop (2 lines cleanly above loop) -->\n  <path d=\"M 116 157 C 98 112, 154 112, 136 155\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arr-p-pda2)\"/>\n  <text x=\"126\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--primary)\">a, ε → a</text>\n  <text x=\"126\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--primary)\">b, ε → b</text>\n  <text x=\"126\" y=\"75\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--text-soft)\">1. Push v on stack</text>\n\n  <!-- Midpoint guess -->\n  <line x1=\"148\" y1=\"178\" x2=\"341\" y2=\"178\" stroke=\"var(--warn)\" stroke-width=\"2.2\" marker-end=\"url(#arr-pda2)\"/>\n  <text x=\"245\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--warn)\">ε, ε → ε</text>\n  <text x=\"245\" y=\"198\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--warn)\">2. Guess middle of input</text>\n\n  <!-- q1 pop loop -->\n  <path d=\"M 356 157 C 338 112, 394 112, 376 155\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"2\" marker-end=\"url(#arr-t-pda2)\"/>\n  <text x=\"366\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--teal)\">a, a → ε</text>\n  <text x=\"366\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--teal)\">b, b → ε</text>\n  <text x=\"366\" y=\"75\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--text-soft)\">3. Pop &amp; match vᴿ</text>\n\n  <!-- Accept check -->\n  <line x1=\"388\" y1=\"178\" x2=\"571\" y2=\"178\" stroke=\"var(--success)\" stroke-width=\"2.2\" marker-end=\"url(#arr-g-pda2)\"/>\n  <text x=\"480\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">ε, $ → $</text>\n  <text x=\"480\" y=\"198\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--success)\">4. Empty stack → Accept!</text>\n\n  <!-- Bottom note -->\n  <rect x=\"28\" y=\"232\" width=\"684\" height=\"42\" rx=\"8\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.2\"/>\n  <text x=\"370\" y=\"250\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--warn)\">Why NPDA is Strictly Stronger than DPDA:</text>\n  <text x=\"370\" y=\"266\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text)\">Even palindrome vvᴿ has NO center marker → requires Nondeterminism! (Odd wcwᴿ has marker 'c' → DPDA works!)</text>\n\n</svg>",
            "caption": "Lec 9 Slides 35–48: Even Palindrome NPDA — accepts 'abba', rejects 'abbb' (mismatch) AND rejects odd 'abbba'!"
          }
        }
      ],
      "quiz": [
        {
          "q": "The class of languages accepted by Pushdown Automata (NPDAs) is EXACTLY the class of:",
          "qAr": "فئة اللغات التي تقبلها آلات الـ Pushdown Automata هي بالضبط:",
          "options": [
            "Regular languages only",
            "Finite languages only",
            "All decidable languages",
            "Context-free languages"
          ],
          "correct": 3,
          "expEn": "Practice Sheet Q9: NPDA ≡ Context-Free Languages (Type 2 in Chomsky Hierarchy).",
          "expAr": "شيت التدريب س9: الـ PDA تكافئ بالضبط اللغات الخالية من السياق (Context-Free Languages).",
          "level": "easy"
        },
        {
          "q": "Which two elements are added to the FA 5-tuple to form the PDA 7-tuple M = (Q, Σ, Γ, δ, q0, Z, F)?",
          "qAr": "ما العنصران اللذان يُضافان لخماسي الـ FA لتكوين سباعي الـ PDA؟",
          "options": [
            "Tape alphabet and Blank symbol",
            "Dead state and λ-closure",
            "Stack alphabet Γ and initial stack symbol Z (or $)",
            "Production rules P and Start variable S"
          ],
          "correct": 2,
          "expEn": "Lec 9 [34:23]: PDA extends (Q, Σ, δ, q0, F) with Γ (stack alphabet) and Z/$ (stack bottom/start symbol).",
          "expAr": "ريكورد م9 [34:23]: نضيف أبجدية الستاك Γ ورمز قاع الستاك Z (أو $).",
          "level": "easy"
        },
        {
          "q": "In a PDA for L = {aᵐbᵐcⁿ | m, n ≥ 1}, what is the exact role of the stack?",
          "qAr": "في PDA يقبل اللغة {aᵐbᵐcⁿ | m,n ≥ 1}، ما هو دور الـ Stack؟",
          "options": [
            "Counting all three symbols simultaneously",
            "Matching a's with c's",
            "Matching a's with b's; the c's are read without stack operations",
            "Matching b's with c's"
          ],
          "correct": 2,
          "expEn": "Practice Sheet Q20 & Sheet 8 Q6: Push on a, pop on b, then read c's using (c, ε → ε) without touching the stack!",
          "expAr": "شيت التدريب س20 وشيت 8 س6: الـ Stack يطابق a مع b فقط، أما c فتُقرأ بدون أي عمليات على الـ Stack.",
          "level": "medium"
        },
        {
          "q": "To build a PDA for L = {a²ⁿbⁿ | n ≥ 1}, which stack strategy is correct?",
          "qAr": "لبناء PDA للغة {a²ⁿbⁿ | n ≥ 1}، ما هي استراتيجية الـ Stack الصحيحة؟",
          "options": [
            "Push nothing for a, pop two symbols per b",
            "Push one symbol per a, pop one symbol per b",
            "Push two symbols per a, pop one symbol per b",
            "Push one symbol per a, pop two symbols per b"
          ],
          "correct": 3,
          "expEn": "Practice Sheet Q29 & Sheet 8 Q5: There are TWICE as many a's as b's, so push 1 symbol per a and pop 2 symbols per b! (Contrast aⁿb²ⁿ: push 2 per a, pop 1 per b!)",
          "expAr": "شيت التدريب س29 وشيت 8 س5: عدد الـ a ضعف الـ b، فنعمل Push لواحد لكل a و Pop لاتنين لكل b!",
          "level": "trap"
        },
        {
          "q": "In the Lec 9 NPDA for {aⁿbⁿ | n ≥ 0}, why must we move from accept state q0 via (ε, ε → ε) to a non-accepting state q1 BEFORE pushing a's?",
          "qAr": "في PDA اللغة {aⁿbⁿ | n ≥ 0}، لماذا ننتقل من q0 إلى q1 (غير قبول) قبل وضع اللوب (a, ε → a)؟",
          "options": [
            "Because q0 cannot have self-loops",
            "Because q0 is a dead state",
            "Putting (a, ε → a) directly on accept state q0 would wrongly accept 'a', 'aa', etc.",
            "To push $ onto the stack"
          ],
          "correct": 2,
          "expEn": "Lec 9 Audio [55:06–56:20] classic trap: q0 is accepting ONLY for λ (n=0). Leaving q0 immediately prevents accepting strings of only a's!",
          "expAr": "فخ ريكورد م9 [55:06]: q0 حالة قبول لـ λ فقط؛ لو حطينا عليها لوب a كانت هتقبل a و aa غلط!",
          "level": "trap"
        },
        {
          "q": "What did Dr. Mahmoud Emam officially announce in Lecture 9 Audio [83:35] regarding Turing Machines?",
          "qAr": "ماذا أعلن د. محمود إمام رسمياً في نهاية ريكورد المحاضرة التاسعة بخصوص Turing Machine؟",
          "options": [
            "It is 50% of the final exam",
            "It replaces PDA in the final",
            "It will be uploaded as Read-Only and is NOT included in the Final Exam",
            "It is required for Midterm 2 only"
          ],
          "correct": 2,
          "expEn": "Verbatim Lec 9 [83:35]: 'المحاضرة اللي جاية بتاعة Turing Machine أنا هرفعها على المنصة بس هي Read Only بس... مش معانا في الامتحان.'",
          "expAr": "نصاً في ريكورد م9 [83:35]: محاضرة Turing Machine للـ Read Only فقط ومش داخلة في الامتحان!",
          "level": "easy"
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "sh1",
      "kind": "section",
      "badge": "Sheet 1 · Ch. 1",
      "shortTitle": "Sheet 1: Sets, Relations & Graphs",
      "shortTitleAr": "شيت 1: المجموعات والعلاقات والرسوم",
      "title": "Official Sheet 1 (12 Solved Problems) — Sets, Power Set, Relations, Functions & Graphs",
      "titleAr": "حل الشيت الأول بالكامل (12 مسألة) — المجموعات، مجموعة القوى، العلاقات، الدوال، والجراف",
      "summary": "Every single question Q1–Q12 of Sheet 1 solved step-by-step (with Dr. Emam's 0 ∈ ℕ convention noted on Q1!).",
      "summaryAr": "حل جميع مسائل شيت 1 من السؤال 1 إلى 12 بالخطوات مع تنبيه 0 ∈ ℕ في السؤال الأول.",
      "sources": [
        "Sheet 1 (2).pdf",
        "Sec1 (1).pptx"
      ],
      "tags": [
        "Sheet 1",
        "Power Set",
        "De Morgan",
        "Partition",
        "Equivalence",
        "Bijective",
        "Graph"
      ],
      "blocks": [
        {
          "title": "Part A — Sets, Power Set, De Morgan & Partitions (Q1 – Q6)",
          "titleAr": "الجزء الأول — المجموعات، مجموعة القوى، دي مورجان، والتجزئة (س1 – س6)",
          "table": {
            "headers": [
              "Q#",
              "Problem · السؤال",
              "Exact Model Solution · الحل النموذجي"
            ],
            "rows": [
              [
                "<strong>Q1</strong>",
                "<code>A = {x ∈ ℕ | x is even and x < 12}</code>. Roster form &amp; <code>|A|</code>?",
                "Under Dr. Emam's Lec 1 convention (<code>0 ∈ ℕ</code>): <strong><code>A = {0, 2, 4, 6, 8, 10}</code>, <code>|A| = 6</code></strong>.<br><em>(Note: If ℕ excludes 0: <code>{2, 4, 6, 8, 10}</code>, <code>|A| = 5</code> — state your ℕ assumption clearly!)</em>"
              ],
              [
                "<strong>Q2</strong>",
                "<code>B = {a, b, c, d}</code>. Find <code>P(B)</code> and verify count.",
                "<code>|P(B)| = 2⁴ = 16</code> subsets:<br>Size 0: <code>∅</code> · Size 1: <code>{a},{b},{c},{d}</code> · Size 2: <code>{a,b},{a,c},{a,d},{b,c},{b,d},{c,d}</code> · Size 3: <code>{a,b,c},{a,b,d},{a,c,d},{b,c,d}</code> · Size 4: <code>{a,b,c,d}</code>."
              ],
              [
                "<strong>Q3</strong>",
                "<code>U={1..10}, A={1..5}, B={3..7}</code>. Find <code>∪, ∩, −, A'</code>.",
                "• <code>A ∪ B = {1,2,3,4,5,6,7}</code><br>• <code>A ∩ B = {3,4,5}</code><br>• <code>A − B = {1,2}</code><br>• <code>A' = U − A = {6,7,8,9,10}</code>."
              ],
              [
                "<strong>Q4</strong>",
                "Verify <code>A − (B ∪ C) = (A − B) ∩ (A − C)</code> for <code>A={1,2,3,4}, B={2,3}, C={3,4,5}</code>.",
                "• LHS: <code>B ∪ C = {2,3,4,5}</code> ⇒ <code>A − (B∪C) = {1}</code>.<br>• RHS: <code>A − B = {1,4}</code>, <code>A − C = {1,2}</code> ⇒ <code>{1,4} ∩ {1,2} = {1}</code>.<br>• <strong>LHS = RHS = {1} ✓ Verified!</strong>"
              ],
              [
                "<strong>Q5</strong>",
                "Is <code>S = {{1,3}, {2,4,5}}</code> a valid partition of <code>A = {1,2,3,4,5}</code>?",
                "<strong>YES!</strong> (1) Both blocks are non-empty; (2) <code>{1,3} ∩ {2,4,5} = ∅</code> (disjoint); (3) <code>{1,3} ∪ {2,4,5} = {1,2,3,4,5} = A</code>."
              ],
              [
                "<strong>Q6</strong>",
                "<code>A={1,2}, B={x,y,z}</code>. Find <code>A×B</code>, <code>B×A</code>, equal?, cardinalities.",
                "• <code>A×B = {(1,x),(1,y),(1,z),(2,x),(2,y),(2,z)}</code><br>• <code>B×A = {(x,1),(x,2),(y,1),(y,2),(z,1),(z,2)}</code><br>• <strong>NOT equal</strong> (<code>(1,x) ≠ (x,1)</code>), both have cardinality <code>|A×B| = |B×A| = 2×3 = 6</code>."
              ]
            ]
          }
        },
        {
          "title": "Part B — Relations, Functions & Graphs (Q7 – Q12)",
          "titleAr": "الجزء الثاني — العلاقات، الدوال، والجراف (س7 – س12)",
          "table": {
            "headers": [
              "Q#",
              "Problem · السؤال",
              "Exact Model Solution · الحل النموذجي"
            ],
            "rows": [
              [
                "<strong>Q7</strong>",
                "<code>|A|=3, |B|=4</code>. Total relations from A to B?",
                "<code>|A×B| = 12</code> ⇒ total relations = <strong><code>2¹² = 4096</code></strong>."
              ],
              [
                "<strong>Q8</strong>",
                "<code>A={1,2,3}</code>, <code>R={(1,1),(2,2),(3,3),(1,2),(2,1)}</code>. Classify R.",
                "• <strong>Reflexive:</strong> Yes (<code>(1,1),(2,2),(3,3)</code>).<br>• <strong>Symmetric:</strong> Yes (<code>(1,2) ↔ (2,1)</code>).<br>• <strong>Transitive:</strong> Yes (<code>(1,2),(2,1)→(1,1)</code> &amp; <code>(2,1),(1,2)→(2,2)</code>).<br>• ⇒ <strong>Equivalence Relation ✓</strong>."
              ],
              [
                "<strong>Q9</strong>",
                "Function from <code>X={1,2,3,4}</code> to <code>X</code>? Case A vs Case B.",
                "• <strong>Case A:</strong> <code>{(2,3),(1,4),(2,1),(3,2),(4,4)}</code> ⇒ <strong>NOT a function!</strong> Input <code>2</code> maps to two outputs (<code>3</code> and <code>1</code>).<br>• <strong>Case B:</strong> <code>{(3,1),(4,1),(1,1),(2,1)}</code> ⇒ <strong>YES, a Constant Function!</strong> Every input has exactly one output (<code>1</code>)."
              ],
              [
                "<strong>Q10</strong>",
                "<code>f: {a,b,c} → {1,2,3,4}</code>, <code>f(a)=4, f(b)=2, f(c)=1</code>. Injective? Bijective?",
                "• <strong>Injective (1-to-1): YES</strong> (all outputs 4, 2, 1 are distinct).<br>• <strong>Surjective (Onto): NO</strong> (<code>3 ∈ Codomain</code> has no pre-image!).<br>• ⇒ <strong>NOT Bijective!</strong>"
              ],
              [
                "<strong>Q11</strong>",
                "<code>f: ℝ → ℝ</code>, <code>f(x) = 3x − 5</code>. Classify.",
                "• <strong>Injective:</strong> <code>3a−5=3b−5 ⇒ a=b</code> ✓<br>• <strong>Surjective:</strong> <code>∀y∈ℝ, x=(y+5)/3 ∈ ℝ</code> gives <code>f(x)=y</code> ✓<br>• ⇒ <strong>Bijective (Invertible) ✓</strong>."
              ],
              [
                "<strong>Q12</strong>",
                "Graph <code>V={v1..v4}</code>, <code>e1={v1,v2}, e2={v2,v3}, e3={v3,v4}, e4={v4,v1}</code>.",
                "• It is a <strong>4-cycle (square C₄)</strong>: <code>v1 — v2 — v3 — v4 — v1</code>.<br>• <strong>Degrees:</strong> <code>deg(v1)=deg(v2)=deg(v3)=deg(v4)=2</code>.<br>• <strong>Circuit? YES:</strong> <code>v1 → v2 → v3 → v4 → v1</code> (closed, no repeated edges!)."
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "In Sheet 1 Q9 Case B: f = {(3,1), (4,1), (1,1), (2,1)} on X = {1,2,3,4}. Is f a valid function?",
          "qAr": "في شيت 1 س9 (الحالة B): f = {(3,1),(4,1),(1,1),(2,1)}، هل هي دالة صحيحة؟",
          "options": [
            "No, because 1 is repeated as an output",
            "Yes — it is a valid constant function (every input has exactly one output)",
            "Yes — it is a bijective function",
            "No, because 2 does not map to 2"
          ],
          "correct": 1,
          "expEn": "Multiple inputs CAN share the same output (constant function); only one input mapping to two DIFFERENT outputs violates the function rule!",
          "expAr": "نعم دالة ثابتة صحيحة! الممنوع فقط إن نفس المدخل يطلع منه مخرجين مختلفين.",
          "level": "trap"
        },
        {
          "q": "In Sheet 1 Q10: f: {a,b,c} → {1,2,3,4} with f(a)=4, f(b)=2, f(c)=1. Why is f NOT bijective?",
          "qAr": "في شيت 1 س10: لماذا الدالة f ليست Bijective؟",
          "options": [
            "It is not surjective because element 3 in the codomain has no pre-image",
            "It is not injective",
            "Because a maps to 4",
            "It is not a function"
          ],
          "correct": 0,
          "expEn": "Every input maps to a distinct output (Injective ✓), but 3 ∈ {1,2,3,4} is never hit (Not Surjective ✗) → Not Bijective.",
          "expAr": "هي 1-to-1 بالفعل لكنها ليست Onto لأن العنصر 3 في المجال المقابل ليس له أصل.",
          "level": "medium"
        },
        {
          "q": "For a valid partition S of set A, which condition is REQUIRED?",
          "qAr": "لكي تكون S تجزئة صحيحة (Valid Partition) للمجموعة A، ما الشرط المطلوب؟",
          "options": [
            "Each block must have equal size",
            "All blocks are non-empty, pairwise disjoint, and their union equals A",
            "Blocks may overlap if their union is A",
            "One block must be ∅"
          ],
          "correct": 1,
          "expEn": "Sheet 1 Q5: Non-empty blocks + pairwise disjoint + union equals A.",
          "expAr": "مجموعات غير فارغة + غير متقاطعة + اتحادها يساوي A بالكامل.",
          "level": "easy"
        },
        {
          "q": "In Sheet 1 Q12, what is the degree of each vertex in the 4-cycle graph C₄?",
          "qAr": "في شيت 1 س12، ما درجة كل رأس في الجراف الرباعي المغلق C₄؟",
          "options": [
            "3",
            "1",
            "2",
            "4"
          ],
          "correct": 2,
          "expEn": "Each of v1, v2, v3, v4 touches exactly 2 edges → degree 2 for every vertex.",
          "expAr": "كل رأس متصل بحافتين بالضبط ← الدرجة = 2 لكل رأس.",
          "level": "easy"
        },
        {
          "q": "For A = {2, 4, 6, 8} and B = {4, 8, 10}, what is A − B?",
          "qAr": "إذا كان A={2,4,6,8} و B={4,8,10}، فما ناتج A − B؟",
          "options": [
            "{2, 4, 6, 8, 10}",
            "{4, 8}",
            "{2, 6}",
            "{10}"
          ],
          "correct": 2,
          "expEn": "Practice Sheet Q3: Keep elements in A that are NOT in B → remove 4 and 8 → {2, 6}.",
          "expAr": "شيت التدريب س3: العناصر الموجودة في A وغير الموجودة في B هي {2, 6}.",
          "level": "easy"
        }
      ]
    },
    {
      "id": "sh2",
      "kind": "section",
      "badge": "Sheet 2 · Ch. 2",
      "shortTitle": "Sheet 2: DFA Constructions (15 Qs)",
      "shortTitleAr": "شيت 2: تصميم وتحليل الـ DFA",
      "title": "Official Sheet 2 (All 15 Problems Solved — Including Visual Diagrams Q4, Q6, Q12 & Q15!)",
      "titleAr": "حل الشيت الثاني بالكامل (15 مسألة شاملة كل الرسومات والجداول و Q15!)",
      "summary": "Complete DFA designs & language identification for all 15 questions of Sheet 2, including visual graphs Q4, Q6, Q12 and binary divisibility by 99,999 (Q15).",
      "summaryAr": "حل جميع الـ 15 مسألة في شيت 2 بما فيها قراءة رسومات Q4 و Q6 وجدول Q12 وقاعدة القسمة على 99,999 (Q15).",
      "sources": [
        "Sheet 2.pdf (3p — visually verified!)"
      ],
      "tags": [
        "Sheet 2",
        "DFA",
        "Even/Odd b",
        "No aabb",
        "Divisible by k",
        "Visual Diagrams"
      ],
      "blocks": [
        {
          "title": "Sheet 2 Solutions: Q1 – Q8 (Including Visual Diagrams Q4 & Q6)",
          "titleAr": "حلول شيت 2: من س1 إلى س8 (شامل قراءة رسومات س4 و س6)",
          "table": {
            "headers": [
              "Q#",
              "Problem · السؤال",
              "Exact DFA States / Language · الحل النموذجي"
            ],
            "rows": [
              [
                "<strong>Q1</strong>",
                "DFA for all strings over {0,1} starting with <code>0</code>.",
                "3 states: <code>→q0 —0→ q1*(loop 0,1)</code>, <code>q0 —1→ q2_dead(loop 0,1)</code>."
              ],
              [
                "<strong>Q2</strong>",
                "DFA for all strings over {0,1} of length <strong>exactly 2</strong>.",
                "4 states: <code>→q0 —0,1→ q1 —0,1→ q2* —0,1→ q3_dead(loop 0,1)</code>."
              ],
              [
                "<strong>Q3</strong>",
                "DFA that does <strong>NOT</strong> contain substring <code>aabb</code>.",
                "5 states (complement of 'contains aabb'): <code>F = {q0, q1, q2, q3}</code>, dead state <code>q4</code>! Transitions: <code>q0(b→q0, a→q1)</code>, <code>q1(a→q2, b→q0)</code>, <code>q2(a→q2, b→q3)</code>, <code>q3(a→q1, b→q4)</code>, <code>q4(a,b→q4)</code>."
              ],
              [
                "<strong>Q4 (Visual!)</strong>",
                "Recognize language of diagram: <code>→A(1→B, 0→C)</code>, <code>B(loop 1, 0→D*)</code>, <code>C(1→E*)</code>.",
                "Two accepting paths: <code>A—0→C—1→E*</code> gives <code>01</code>; <code>A—1→B(loop 1)—0→D*</code> gives <code>1⁺0</code>.<br><strong><code>L = {01} ∪ {1ⁿ0 | n ≥ 1} = 01 + 1⁺0</code></strong>!"
              ],
              [
                "<strong>Q5</strong>",
                "FA over {a,b} containing three consecutive <code>a</code>'s (<code>aaa</code>).",
                "4 states: <code>→q0(b→q0, a→q1)</code>, <code>q1(b→q0, a→q2)</code>, <code>q2(b→q0, a→q3*)</code>, <code>q3*(a,b→q3*)</code>."
              ],
              [
                "<strong>Q6 (Visual!)</strong>",
                "Recognize language of diagram: <code>→A —a→ B —b→ C(b→B, c→D*)</code>.",
                "One <code>a</code>, then <code>b</code> to <code>C</code>, then 0 or more <code>bb</code> cycles (<code>C→B→C</code>), then <code>c</code>.<br><strong><code>L = ab(bb)*c = {a b^(2n+1) c | n ≥ 0}</code></strong> (odd number of <code>b</code>'s between <code>a</code> and <code>c</code>!)."
              ],
              [
                "<strong>Q7</strong>",
                "DFA for <strong>odd</strong> number of <code>b</code>'s and any <code>a</code>'s.",
                "2 states: <code>→q_even(a→q_even, b→q_odd)</code>, <code>q_odd*(a→q_odd, b→q_even)</code>."
              ],
              [
                "<strong>Q8</strong>",
                "DFA for <strong>at least two</strong> <code>a</code>'s (Practice Sheet Q13!).",
                "3 states: <code>→q0(b→q0, a→q1)</code>, <code>q1(b→q1, a→q2*)</code>, <code>q2*(a,b→q2*)</code>."
              ]
            ]
          }
        },
        {
          "title": "Sheet 2 Solutions: Q9 – Q15 (Including Q12 Table & Q15 Remainder Rule!)",
          "titleAr": "حلول شيت 2: من س9 إلى س15 (شامل جدول س12 وقاعدة البواقي في س15!)",
          "table": {
            "headers": [
              "Q#",
              "Problem · السؤال",
              "Exact Solution · الحل النموذجي"
            ],
            "rows": [
              [
                "<strong>Q9 &amp; Q11</strong>",
                "DFA for <strong>at most two consecutive <code>b</code>'s</strong> (= does NOT contain <code>bbb</code>).",
                "4 states (complement of <code>bbb</code>): <code>F = {q0, q1, q2}</code>, dead <code>q3</code>! <code>q0(a→q0, b→q1)</code>, <code>q1(a→q0, b→q2)</code>, <code>q2(a→q0, b→q3)</code>, <code>q3(a,b→q3)</code>."
              ],
              [
                "<strong>Q10</strong>",
                "DFA for <strong>even</strong> number of <code>b</code>'s (includes 0 <code>b</code>'s = <code>λ</code>!).",
                "2 states: <code>→q_even*(a→q_even, b→q_odd)</code>, <code>q_odd(a→q_odd, b→q_even)</code>."
              ],
              [
                "<strong>Q12 (Visual!)</strong>",
                "Table: <code>→q1(0→q1, 1→q2)</code>, <code>q2*(0→q3, 1→q2)</code>, <code>q3(0→q2, 1→q2)</code>.",
                "Must see at least one <code>1</code> to leave <code>q1</code>. After the last <code>1</code> (at <code>q2*</code>), each <code>0</code> toggles <code>q2* ↔ q3</code> (even vs odd trailing zeros).<br><strong><code>L = strings with ≥1 '1' and an EVEN number of trailing '0's!</code></strong> (<code>0*1(1 + 00 + 01)*</code>)."
              ],
              [
                "<strong>Q13</strong>",
                "<code>→q1(0→q1, 1→q2)</code>, <code>q2*(0→q1, 1→q2)</code>. Find <code>L(M)</code>.",
                "Reading <code>1</code> always goes to <code>q2*</code>; reading <code>0</code> always goes to <code>q1</code>.<br><strong><code>L(M) = (0+1)*1</code></strong> (all binary strings ending with <code>1</code>!)."
              ],
              [
                "<strong>Q14</strong>",
                "DFA for <code>L = {aⁿb | n ≥ 0}</code>.",
                "3 states: <code>→q0(a→q0, b→q1*)</code>, <code>q1*(a,b→q2_dead)</code>, <code>q2_dead(a,b→q2_dead)</code>."
              ],
              [
                "<strong>Q15 (Trap!)</strong>",
                "Binary strings divisible by <strong>99,999</strong>. Minimum DFA states?",
                "<strong>99,999 states!</strong> General Rule (also Practice Sheet Q21 for mod 7!): A DFA tracking binary divisibility by <code>k</code> needs <strong><code>k</code> remainder states</strong> <code>{0, 1, ..., k−1}</code> with <code>δ(r, x) = (2r + x) mod k</code> and accept state <code>r = 0</code>!"
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "What is the minimum number of states in a DFA accepting binary numbers divisible by 7?",
          "qAr": "ما أقل عدد حالات في DFA يقبل الأعداد الثنائية القابلة للقسمة على 7؟",
          "options": [
            "7",
            "8",
            "3",
            "14"
          ],
          "correct": 0,
          "expEn": "Practice Sheet Q21 & Sheet 2 Q15: Track remainders {0, 1, 2, 3, 4, 5, 6} mod 7 with δ(r, x) = (2r+x) mod 7 → exactly 7 states!",
          "expAr": "شيت التدريب س21 وشيت 2 س15: كل باقي قسمة من 0 إلى 6 يحتاج حالة ← 7 حالات بالضبط.",
          "level": "medium"
        },
        {
          "q": "In Sheet 2 Q6 (A—a→B—b→C, C—b→B, C—c→D*), which string is ACCEPTED?",
          "qAr": "في رسمة شيت 2 س6 (A—a→B—b→C, C—b→B, C—c→D*)، أي كلمة مقبولة؟",
          "options": [
            "abbc",
            "ac",
            "abbbbc",
            "abbbc"
          ],
          "correct": 3,
          "expEn": "Path A→B takes 'a', B→C takes 1 'b', each C→B→C adds 2 'b's, C→D takes 'c' → odd count of b's: abbbc (3 b's) is accepted!",
          "expAr": "تقبل a متبوعة بعدد فردي من b ثم c ← abbbc (ثلاثة b) مقبولة.",
          "level": "medium"
        },
        {
          "q": "How many minimum states does a DFA over {a,b} need to accept 'at least two a's' (Sheet 2 Q8 / Practice Q13)?",
          "qAr": "ما أقل عدد حالات لـ DFA على {a,b} يقبل «حرفين a على الأقل»؟",
          "options": [
            "4",
            "2",
            "3",
            "5"
          ],
          "correct": 2,
          "expEn": "Count states: 0 a's (q0), 1 a (q1), ≥2 a's (q2*, loop a,b) → 3 states! General rule for 'at least k': k+1 states.",
          "expAr": "نحتاج 3 حالات: صفر a، واحد a، واثنين فأكثر (قبول). القاعدة العامة لـ at least k هي k+1 حالة.",
          "level": "easy"
        },
        {
          "q": "In Sheet 2 Q10 (even number of b's), is the empty string λ accepted?",
          "qAr": "في شيت 2 س10 (عدد زوجي من حرف b)، هل تُقبل الكلمة الفارغة λ؟",
          "options": [
            "Yes — 0 is an even number, so start state q_even is also an accept state",
            "Depends on the alphabet",
            "No — at least two b's are required",
            "Only if there is at least one a"
          ],
          "correct": 0,
          "expEn": "Zero b's is even! So start state q_even MUST be a final state (double circle).",
          "expAr": "نعم! الصفر عدد زوجي، لذلك حالة البداية q_even هي نفسها حالة القبول.",
          "level": "trap"
        },
        {
          "q": "What language does the DFA in Sheet 2 Q13 (q1(0→q1, 1→q2), q2*(0→q1, 1→q2)) accept?",
          "qAr": "ما اللغة التي يقبلها الـ DFA في شيت 2 س13؟",
          "options": [
            "Strings ending with 1",
            "Strings containing 01",
            "Strings with even 1's",
            "Strings starting with 1"
          ],
          "correct": 0,
          "expEn": "From ANY state, input 1 lands in final state q2* and input 0 lands in q1 → depends purely on last symbol → ends with 1!",
          "expAr": "من أي حالة: قراءة 1 توديك لحالة القبول q2* وقراءة 0 توديك لـ q1 ← الكلمات المنتهية بـ 1.",
          "level": "easy"
        }
      ]
    },
    {
      "id": "sh3",
      "kind": "section",
      "badge": "Sheet 3 · Ch. 3",
      "shortTitle": "Sheet 3: NFA & Subset Constr. (18 Qs)",
      "shortTitleAr": "شيت 3: الـ NFA والتحويل لـ DFA",
      "title": "Official Sheet 3 (All 18 Problems Solved — NFA Design & NFA → DFA Conversions)",
      "titleAr": "حل الشيت الثالث بالكامل (18 مسألة) — تصميم الـ NFA والتحويل إلى DFA بالجدول",
      "summary": "All 18 questions of Sheet 3 solved: NFA constructions (Q1–Q10), visual Q11, and full Subset Construction tables for Q12–Q18 (including 2nd-last=1 and visual Q17).",
      "summaryAr": "حل الـ 18 مسألة في شيت 3 بالكامل: تصميم الـ NFA (س1–10) + رسمة س11 + جداول Subset Construction (س12–18).",
      "sources": [
        "Sheet 3.pdf (3p — visually verified!)"
      ],
      "tags": [
        "Sheet 3",
        "NFA Design",
        "Subset Construction",
        "3rd from end",
        "2nd last is 1"
      ],
      "blocks": [
        {
          "title": "Part A — NFA Constructions & Visual Q11 (Q1 – Q11)",
          "titleAr": "الجزء الأول — تصميم الـ NFA ورسمة س11 (س1 – س11)",
          "table": {
            "headers": [
              "Q#",
              "Language · اللغة",
              "Minimal NFA Construction · التصميم"
            ],
            "rows": [
              [
                "<strong>Q1</strong>",
                "Ends with <code>0</code>",
                "<code>→q0(loop 0,1) —0→ q1*</code> (2 states)."
              ],
              [
                "<strong>Q2</strong>",
                "Starts with <code>0</code>",
                "<code>→q0 —0→ q1*(loop 0,1)</code> (2 states — no dead state needed in NFA!)."
              ],
              [
                "<strong>Q3</strong>",
                "Length 2 over <code>{0,1}</code>",
                "<code>→q0 —0,1→ q1 —0,1→ q2*</code> (3 states)."
              ],
              [
                "<strong>Q4</strong>",
                "Contains <code>0</code>",
                "<code>→q0(loop 0,1) —0→ q1*(loop 0,1)</code> (2 states)."
              ],
              [
                "<strong>Q5</strong>",
                "Starts with <code>01</code>",
                "<code>→q0 —0→ q1 —1→ q2*(loop 0,1)</code> (3 states)."
              ],
              [
                "<strong>Q6</strong>",
                "Contains <code>01</code>",
                "<code>→q0(loop 0,1) —0→ q1 —1→ q2*(loop 0,1)</code> (3 states)."
              ],
              [
                "<strong>Q7</strong>",
                "Ends with <code>11</code>",
                "<code>→q0(loop 0,1) —1→ q1 —1→ q2*</code> (3 states)."
              ],
              [
                "<strong>Q8</strong>",
                "<strong>1 in 3rd position from end</strong>",
                "4-state NFA: <code>→q0(loop 0,1) —1→ q1 —0,1→ q2 —0,1→ q3*</code>! (Minimum DFA needs <code>2³ = 8</code> states!)."
              ],
              [
                "<strong>Q9</strong>",
                "Contains <code>abac</code> over <code>{a,b,c}</code>",
                "5-state NFA: <code>→q0(loop a,b,c) —a→ q1 —b→ q2 —a→ q3 —c→ q4*(loop a,b,c)</code>."
              ],
              [
                "<strong>Q10</strong>",
                "Ends in <code>1</code> AND does NOT contain <code>00</code>",
                "<code>→q0(loop 1) —0→ q1 —1→ q0</code>, plus branch <code>q0 —1→ q2*</code> (or simply make <code>q0</code> non-final and add <code>q_acc*</code> reached on <code>1</code>: <code>→q0(1→q2*, 0→q1)</code>, <code>q1(1→q2*)</code>, <code>q2*(1→q2*, 0→q1)</code> — 3-state clean NFA/DFA!)."
              ],
              [
                "<strong>Q11 (Visual!)</strong>",
                "Table: <code>q0(0→{q0,q1}, 1→{q0,q2})</code>, <code>q1(0→q3)</code>, <code>q2(1→q3)</code>, <code>q3*(0,1→q3)</code>",
                "Accepts all strings over <code>{0,1}</code> <strong>containing <code>00</code> OR <code>11</code></strong>: <code>(0+1)*(00 + 11)(0+1)*</code>."
              ]
            ]
          }
        },
        {
          "title": "Part B — NFA → DFA Subset Construction Solutions (Q12 – Q18)",
          "titleAr": "الجزء الثاني — تحويل الـ NFA إلى DFA بالجدول (س12 – س18)",
          "table": {
            "headers": [
              "Q#",
              "Given NFA · الـ NFA المعطى",
              "Resulting Equivalent DFA Table · جدول الـ DFA الناتج"
            ],
            "rows": [
              [
                "<strong>Q12</strong>",
                "Ends with <code>0</code>: <code>q0(0→{q0,q1}, 1→{q0})</code>, <code>q1*</code>",
                "2 DFA states: <code>→{q0}(0→{q0,q1}, 1→{q0})</code>; <code>{q0,q1}*(0→{q0,q1}, 1→{q0})</code>."
              ],
              [
                "<strong>Q13</strong>",
                "<code>A(a→{A,B}, b→{C})</code>, <code>B(a→{A}, b→{B})</code>, <code>C*(a→∅, b→{A,B})</code>",
                "Reachable states: <code>→{A}(a→{A,B}, b→{C})</code>; <code>{A,B}(a→{A,B}, b→{B,C})</code>; <code>{C}*(a→∅, b→{A,B})</code>; <code>{B,C}*(a→{A}, b→{A,B})</code>; <code>∅(a,b→∅)</code> (5 reachable DFA states, 2 final: <code>{C}, {B,C}</code>!)."
              ],
              [
                "<strong>Q14</strong>",
                "Ends with <code>01</code>: <code>q0(0→{q0,q1}, 1→{q0})</code>, <code>q1(1→{q2})</code>, <code>q2*</code>",
                "3 DFA states: <code>→{q0}(0→{q0,q1}, 1→{q0})</code>; <code>{q0,q1}(0→{q0,q1}, 1→{q0,q2})</code>; <code>{q0,q2}*(0→{q0,q1}, 1→{q0})</code>."
              ],
              [
                "<strong>Q15 (Practice Q22!)</strong>",
                "<strong>2nd last symbol is <code>1</code></strong>: 3-state NFA <code>q0(0,1→q0; 1→q1)</code>, <code>q1(0,1→q2*)</code>",
                "<strong>4 DFA states</strong> (<code>2² = 4</code>!): <code>→{q0}(0→{q0}, 1→{q0,q1})</code>; <code>{q0,q1}(0→{q0,q2}, 1→{q0,q1,q2})</code>; <code>{q0,q2}*(0→{q0}, 1→{q0,q1})</code>; <code>{q0,q1,q2}*(0→{q0,q2}, 1→{q0,q1,q2})</code>."
              ],
              [
                "<strong>Q16 (Visual!)</strong>",
                "<code>→q0(a→{q0,q1}, b→{q1})</code>, <code>q1*(a→∅, b→{q0,q1})</code>",
                "3 DFA states: <code>→{q0}(a→{q0,q1}, b→{q1})</code>; <code>{q0,q1}*(a→{q0,q1}, b→{q0,q1})</code>; <code>{q1}*(a→∅, b→{q0,q1})</code>; <code>∅(a,b→∅)</code> (4 states with trap)."
              ],
              [
                "<strong>Q17 (Visual!)</strong>",
                "<code>→q0(loop a, a→q1)</code>, <code>q1(loop b, b→q2*)</code>",
                "4 DFA states: <code>→{q0}(a→{q0,q1}, b→∅)</code>; <code>{q0,q1}(a→{q0,q1}, b→{q1,q2})</code>; <code>{q1,q2}*(a→∅, b→{q1,q2})</code>; <code>∅(a,b→∅)</code>. Language = <code>a⁺b⁺</code>!"
              ],
              [
                "<strong>Q18</strong>",
                "NFA for <code>{ab, ba}</code> → DFA",
                "NFA: <code>q0—a→q1—b→q3*</code> &amp; <code>q0—b→q2—a→q3*</code>. Equivalent DFA: <code>→{q0}(a→{q1}, b→{q2})</code>; <code>{q1}(a→∅, b→{q3})</code>; <code>{q2}(a→{q3}, b→∅)</code>; <code>{q3}*(a,b→∅)</code>; <code>∅(a,b→∅)</code> (5 states!)."
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "What is the minimum number of states in a DFA over {0, 1} accepting strings whose SECOND symbol from the end is 1 (Sheet 3 Q15 / Practice Q22)?",
          "qAr": "ما أقل عدد حالات لـ DFA على {0,1} يقبل السلاسل التي يكون الرمز الثاني من النهاية فيها 1؟",
          "options": [
            "2",
            "8",
            "4",
            "3"
          ],
          "correct": 2,
          "expEn": "Practice Sheet Q22 & Sheet 3 Q15: Must remember the last 2 binary symbols (00, 01, 10, 11) → 2² = 4 states!",
          "expAr": "شيت التدريب س22 وشيت 3 س15: لازم نحتفظ بآخر رمزين ← 2² = 4 حالات بالضبط!",
          "level": "medium"
        },
        {
          "q": "What language does the NFA in Sheet 3 Q11 accept?",
          "qAr": "ما اللغة التي يقبلها الـ NFA في شيت 3 س11؟",
          "options": [
            "Strings starting with 01",
            "Strings containing 00 or 11",
            "Strings ending in 00 or 11",
            "Strings with alternating 0 and 1"
          ],
          "correct": 1,
          "expEn": "q0 loops on 0,1; reads 00 via q1→q3* or 11 via q2→q3*, then q3* loops on 0,1 → contains 00 or 11!",
          "expAr": "يحتوي على 00 أو 11 في أي مكان في الكلمة.",
          "level": "medium"
        },
        {
          "q": "In Sheet 3 Q17 (q0(a)→q1(b)→q2*), what language is recognized by the equivalent DFA?",
          "qAr": "في شيت 3 س17، ما اللغة التي تقبلها الآلة المكافئة؟",
          "options": [
            "a*b*",
            "a⁺b⁺ (one or more a's followed by one or more b's)",
            "ab*",
            "(ab)*"
          ],
          "correct": 1,
          "expEn": "At least one 'a' is needed to enter q1, and at least one 'b' is needed to reach q2* → a⁺b⁺!",
          "expAr": "يلزم على الأقل a واحدة للوصول لـ q1 وعلى الأقل b واحدة للوصول لـ q2* ← a⁺b⁺.",
          "level": "medium"
        },
        {
          "q": "How many states does the minimal NFA for '1 in the 3rd position from the end' (Sheet 3 Q8) require?",
          "qAr": "كم عدد حالات أقل NFA للغة «الرمز الثالث من النهاية هو 1» (شيت 3 س8)؟",
          "options": [
            "16",
            "4",
            "8",
            "3"
          ],
          "correct": 1,
          "expEn": "NFA needs only k+1 = 4 states (q0 loop 0,1 —1→ q1 —0,1→ q2 —0,1→ q3*), whereas the equivalent DFA needs 2³ = 8 states!",
          "expAr": "الـ NFA يحتاج 4 حالات فقط (k+1)، بينما الـ DFA المكافئ يحتاج 8 حالات (2^k)!",
          "level": "easy"
        },
        {
          "q": "In Sheet 3 Q13 (NFA {A, B, C} with F={C}), how many states in the equivalent DFA are accepting (final)?",
          "qAr": "في شيت 3 س13، كم عدد حالات القبول في الـ DFA المكافئ؟",
          "options": [
            "3",
            "4",
            "1 ({C} only)",
            "2 ({C} and {B, C})"
          ],
          "correct": 3,
          "expEn": "Reachable subsets are {A}, {A,B}, {C}, {B,C}, ∅. Exactly two subsets contain C: {C} and {B, C}.",
          "expAr": "المجموعات القابلة للوصول التي تحتوي على C هما حالتان فقط: {C} و {B, C}.",
          "level": "hard"
        }
      ]
    },
    {
      "id": "sh4",
      "kind": "section",
      "badge": "Sheet 4 · Ch. 4",
      "shortTitle": "Sheet 4: ε-NFA→DFA & DFAs (10 Qs)",
      "shortTitleAr": "شيت 4: تحويل ε-NFA وتصميم DFAs",
      "title": "Official Sheet 4 (All 10 Problems Solved — ε-NFA → NFA → DFA & Parity DFAs)",
      "titleAr": "حل الشيت الرابع بالكامل (10 مسائل) — تحويل ε-NFA إلى DFA و DFA الزوجي (even a's & even b's)",
      "summary": "Full visual solutions to Q1–Q3 (ε-NFA → NFA → DFA), Q4–Q7 (including 4-state Even a's & Even b's!), Q8 errata table, Q9 & Q10.",
      "summaryAr": "حل كل مسائل شيت 4 بالرسومات: تحويلات Q1–Q3 (بما فيها الآلة الشهيرة Q3!) + الـ 4-state DFA لزوجي a وزوجي b + تنبيه جدول Q8.",
      "sources": [
        "Sheet 4.pdf (2p — visually verified!)"
      ],
      "tags": [
        "Sheet 4",
        "ε-NFA",
        "λ-closure",
        "Even a Even b",
        "Exactly two 0s"
      ],
      "blocks": [
        {
          "title": "Sheet 4 Visual Conversions (Q1 – Q3) & DFA/NFA Constructions (Q4 – Q10)",
          "titleAr": "حلول شيت 4 بالكامل (س1 – س10 مع تنبيهات الأخطاء المطبعية)",
          "table": {
            "headers": [
              "Q#",
              "Problem · السؤال",
              "Exact Model Solution · الحل النموذجي"
            ],
            "rows": [
              [
                "<strong>Q1 (Visual!)</strong>",
                "<code>→A(loop 0) —ε→ B(loop 1) —ε→ C*(loop 0,1)</code>. Convert to NFA &amp; DFA.",
                "• <strong>Closures:</strong> <code>λ(A)={A,B,C}</code>, <code>λ(B)={B,C}</code>, <code>λ(C)={C}</code>.<br>• <strong>Direct DFA (Subset Construction):</strong> Start <code>S₀ = {A,B,C}*</code>! On <code>0</code>: <code>λ(T(A,0)∪T(C,0)) = λ({A,C}) = {A,B,C}*</code>. On <code>1</code>: <code>λ(T(B,1)∪T(C,1)) = λ({B,C}) = {B,C}*</code>. From <code>{B,C}*</code>: on <code>0</code> → <code>{C}*</code>; on <code>1</code> → <code>{B,C}*</code>. From <code>{C}*</code>: on <code>0,1</code> → <code>{C}*</code>.<br>• <em>Notice EVERY state is final! Language = <code>(0+1)*</code>!</em>"
              ],
              [
                "<strong>Q2 (Visual!)</strong>",
                "<code>→A —0→ B(loop 1) —ε→ C(loop 0) —1→ D*</code>. Convert ε-NFA to NFA.",
                "• <strong>Closures:</strong> <code>λ(A)={A}</code>, <code>λ(B)={B,C}</code>, <code>λ(C)={C}</code>, <code>λ(D)={D}</code>.<br>• <strong>Equivalent NFA (<code>δ'(q,a) = λ(δ(λ(q),a))</code>):</strong><br>&nbsp;&nbsp;<code>A(0→{B,C}, 1→∅)</code> · <code>B(0→{C}, 1→{B,C,D})</code> · <code>C(0→{C}, 1→{D})</code> · <code>D*(0→∅, 1→∅)</code>.<br>• Language = <code>0 1* 0* 1</code>."
              ],
              [
                "<strong>Q3 (Visual!)</strong>",
                "<code>→q0 —a→ q1*(loop a) —ε→ q2 —b→ q0</code>. Convert to DFA.",
                "<strong>Identical to Lec 5 Ex. 2 &amp; Lec 6 Ex. 2!</strong><br>3 DFA states: <code>→{q0}(a→{q1,q2}, b→∅)</code>; <code>{q1,q2}*(a→{q1,q2}, b→{q0})</code>; <code>∅(a,b→∅)</code>!"
              ],
              [
                "<strong>Q4</strong>",
                "DFA for strings with <strong>'0' only</strong> over <code>{0,1}</code>.",
                "<code>→q0 —0→ q1*(loop 0)</code>, <code>q0,q1 —1→ q_dead(loop 0,1)</code> (accepts <code>0⁺</code>; make <code>q0*</code> too if <code>λ</code> included → <code>0*</code>)."
              ],
              [
                "<strong>Q5 (Ambiguity!)</strong>",
                "DFA for strings with '0' and '1' only over <code>{0,1}</code>.",
                "• Interpretation 1 (any string over {0,1}): 1 state <code>→q0*(loop 0,1)</code>.<br>• Interpretation 2 (contains BOTH at least one 0 AND at least one 1): 4 states <code>q0(neither)</code>, <code>q1(saw 0)</code>, <code>q2(saw 1)</code>, <code>q3*(saw both, loop 0,1)</code>!"
              ],
              [
                "<strong>Q6</strong>",
                "DFA accepting strings containing <strong>exactly two '0's</strong>.",
                "4 states: <code>→q0(1→q0, 0→q1)</code>, <code>q1(1→q1, 0→q2*)</code>, <code>q2*(1→q2*, 0→q3_dead)</code>, <code>q3_dead(0,1→q3_dead)</code>."
              ],
              [
                "<strong>Q7 (Classic!)</strong>",
                "DFA for <strong>even # of a's AND even # of b's</strong>.",
                "<strong>4-state 2×2 Parity Grid!</strong> States: <code>EE*</code> (start &amp; final), <code>OE</code>, <code>EO</code>, <code>OO</code>.<br>• On <code>a</code>: flip 1st letter (<code>EE↔OE</code>, <code>EO↔OO</code>).<br>• On <code>b</code>: flip 2nd letter (<code>EE↔EO</code>, <code>OE↔OO</code>)."
              ],
              [
                "<strong>Q8 (Errata!)</strong>",
                "Draw NFA from table (row <code>q1</code> has <code>ε</code> in column <code>1</code>!).",
                "Draw states <code>→q0, q1, q2, q3*</code> with arrows from table. <em>Sheet Errata:</em> the <code>ε</code> in cell <code>(q1, 1)</code> means <strong>no transition (∅)</strong>!"
              ],
              [
                "<strong>Q9</strong>",
                "NFA: <strong>3rd symbol from right is always <code>0</code></strong> (Practice Q24!).",
                "4 states: <code>→q0(loop 0,1) —0→ q1 —0,1→ q2 —0,1→ q3*</code>."
              ],
              [
                "<strong>Q10</strong>",
                "NFA over {a,b} that does <strong>NOT</strong> contain <code>bb</code>.",
                "3 states (same as Mid 1 Q3b DFA!): <code>→q0*(loop a, b→q1*)</code>, <code>q1*(a→q0*)</code> (in NFA you may omit the <code>b</code> edge from <code>q1*</code>!)."
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "How many minimum states does a DFA over {a, b} need to accept strings with an EVEN number of a's AND an EVEN number of b's (Sheet 4 Q7)?",
          "qAr": "ما أقل عدد حالات لـ DFA يقبل عدد زوجي من a وعدد زوجي من b معاً (شيت 4 س7)؟",
          "options": [
            "2",
            "3",
            "6",
            "4"
          ],
          "correct": 3,
          "expEn": "Four parity pairs: (Even,Even)* [start & final], (Odd,Even), (Even,Odd), (Odd,Odd) → 2 × 2 = 4 states!",
          "expAr": "4 حالات تمثل كل احتمالات الزوجي/الفردي لـ a و b معاً: EE*, OE, EO, OO.",
          "level": "medium"
        },
        {
          "q": "In Sheet 4 Q1 (A(loop 0) —ε→ B(loop 1) —ε→ C*(loop 0,1)), what is λ-closure(A)?",
          "qAr": "في شيت 4 س1، ما هو إغلاق λ(A)؟",
          "options": [
            "{B, C}",
            "{A}",
            "{A, B}",
            "{A, B, C}"
          ],
          "correct": 3,
          "expEn": "From A you can reach B via ε and C via ε→ε, so λ(A) = {A, B, C} (which immediately makes the DFA start state accepting!).",
          "expAr": "من A نصل لـ B ثم C بانتقالات ε ← إغلاقها {A, B, C}.",
          "level": "easy"
        },
        {
          "q": "How many minimum states does a DFA over {0, 1} need to accept strings containing EXACTLY two 0's (Sheet 4 Q6)?",
          "qAr": "ما أقل عدد حالات لـ DFA يقبل السلاسل التي تحتوي على صفرين بالضبط (شيت 4 س6)؟",
          "options": [
            "5",
            "4",
            "2",
            "3"
          ],
          "correct": 1,
          "expEn": "4 states: q0 (0 zeros), q1 (1 zero), q2* (2 zeros — final), q3 (≥3 zeros — dead state).",
          "expAr": "4 حالات: صفر أصفار ← صفر واحد ← صفرين (قبول) ← 3 فأكثر (Dead State).",
          "level": "easy"
        },
        {
          "q": "In Sheet 4 Q8's transition table, an 'ε' appears inside the column for input symbol '1' at state q1. How should it be read?",
          "qAr": "في جدول شيت 4 س8 يظهر الرمز ε داخل عمود الحرف 1 عند الحالة q1؛ كيف يُقرأ؟",
          "options": [
            "As a λ-transition to q3",
            "As an accept marker",
            "As a self-loop on q1",
            "As a sheet typo meaning NO transition (∅)"
          ],
          "correct": 3,
          "expEn": "Input columns list target states (subsets of Q); 'ε' in a symbol column is a common table typo for '—' / ∅ (no move).",
          "expAr": "خطأ مطبعي شائع في الشيت بمعنى لا يوجد انتقال (∅).",
          "level": "trap"
        },
        {
          "q": "In Sheet 4 Q2 (A—0→B(loop 1)—ε→C(loop 0)—1→D*), what Regular Expression represents its language?",
          "qAr": "في شيت 4 س2، ما التعبير المنتظم الذي يمثل لغة هذه الآلة؟",
          "options": [
            "(0+1)*01",
            "0*1*0*1*",
            "01*0*1",
            "0101"
          ],
          "correct": 2,
          "expEn": "Read 0 (A→B), loop 1* on B, free ε to C, loop 0* on C, read 1 (C→D*) → 0 1* 0* 1.",
          "expAr": "نقرأ 0 ثم أي عدد من 1 ثم انتقال ε ثم أي عدد من 0 ثم 1 ← 01*0*1.",
          "level": "medium"
        }
      ]
    },
    {
      "id": "sh5",
      "kind": "section",
      "badge": "Sheet 5 · Ch. 5",
      "shortTitle": "Sheet 5: Regular Expressions (10 Qs)",
      "shortTitleAr": "شيت 5: التعبيرات المنتظمة والتحويل",
      "title": "Official Sheet 5 (All 10 Problems Solved — Writing REs, FA → RE & RE → FA)",
      "titleAr": "حل الشيت الخامس بالكامل (10 مسائل) — كتابة الـ RE وتحويلات FA→RE و RE→FA",
      "summary": "Every problem Q1–Q10 of Sheet 5 solved cleanly: sets to RE, Σ={a,b,c} patterns, strings of length <4, visual FA→RE (Q5–Q7), and RE→FA (Q8–Q10).",
      "summaryAr": "حل جميع مسائل شيت 5 (س1–س10): تحويل اللغات إلى RE + استخراج الكلمات الأقصر من 4 + حل رسومات Q5 و Q6 و Q7 + تحويلات Q8–Q10.",
      "sources": [
        "Sheet 5.pdf (3p — visually verified!)"
      ],
      "tags": [
        "Sheet 5",
        "RE Design",
        "No runs > 2",
        "FA to RE",
        "RE to FA"
      ],
      "blocks": [
        {
          "title": "Part A — Describing Languages as Regular Expressions (Q1 – Q4)",
          "titleAr": "الجزء الأول — كتابة التعبيرات المنتظمة واستخراج الكلمات (س1 – س4)",
          "table": {
            "headers": [
              "Q#",
              "Language / Task · المطلوب",
              "Exact Regular Expression / Answer · الحل"
            ],
            "rows": [
              [
                "<strong>Q1</strong>",
                "a) {0,1,2} · b) {λ,ab} · c) {abb,a,b,bba} · d) {λ,0,00,...} · e) {1,11,111,...} · f) start &amp; end with <code>a</code> · g) {b²,b⁵,b⁸,...} · h) start 0 end 1",
                "a) <code>0+1+2</code> · b) <code>λ+ab</code> · c) <code>abb+a+b+bba</code> · d) <code>0*</code> · e) <code>11*</code> (or <code>1⁺</code>) · f) <code>a + a(a+b)*a</code> <em>(note single <code>'a'</code>!)</em> · g) <code>bb(bbb)*</code> · h) <code>0(0+1)*1</code>."
              ],
              [
                "<strong>Q2 (Σ={a,b,c})</strong>",
                "a) Exactly one <code>a</code><br>b) At most three <code>a</code>'s<br>c) No runs of <code>a</code>'s longer than 2 (no <code>aaa</code>)",
                "a) <strong><code>(b+c)*a(b+c)*</code></strong> (Practice Q14!)<br>b) <code>(b+c)*(a+λ)(b+c)*(a+λ)(b+c)*(a+λ)(b+c)*</code><br>c) <strong><code>(λ+a+aa)((b+c)(b+c)*(a+aa))*(b+c)*</code></strong> or cleanly <strong><code>(b+c+ab+ac+aab+aac)*(λ+a+aa)</code></strong>!"
              ],
              [
                "<strong>Q3</strong>",
                "All strings of length <code>&lt; 4</code> in <code>L((a+b)* b (a+ab)*)</code>",
                "Must contain at least one <code>b</code> and end in <code>(a+ab)*</code>:<br>• Len 1: <code>b</code><br>• Len 2: <code>ab, bb, ba</code><br>• Len 3: <code>aab, abb, bab, bbb, aba, bba, baa, bab</code> (deduped: <strong><code>{b, ab, ba, bb, aab, aba, abb, baa, bab, bba, bbb}</code></strong> — all strings of len 1–3 with ≥1 <code>b</code>!)."
              ],
              [
                "<strong>Q4 (Σ={a,b})</strong>",
                "a) Length = 2 · b) Length ≥ 2 · c) Length ≤ 2",
                "a) <code>(a+b)(a+b)</code><br>b) <code>(a+b)(a+b)(a+b)*</code><br>c) <code>λ + a + b + (a+b)(a+b)</code> (or <code>(λ+a+b)(λ+a+b)</code>)."
              ]
            ]
          }
        },
        {
          "title": "Part B — Visual FA → RE (Q5 – Q7) & RE → FA Conversions (Q8 – Q10)",
          "titleAr": "الجزء الثاني — تحويل الرسومات إلى RE (س5–س7) وتحويل RE إلى FA (س8–س10)",
          "table": {
            "headers": [
              "Q#",
              "Diagram / RE · المسألة",
              "Step-by-Step Solution · الحل"
            ],
            "rows": [
              [
                "<strong>Q5 (Visual!)</strong>",
                "NFA: <code>→q1(loop a) —a→ q2(loop b, b→q1) —a→ q3*(b→q2)</code>",
                "Eliminate <code>q1</code> first: <code>q1</code> loop <code>a*</code>, <code>q2—b→q1—a→q2</code> adds loop <code>ba*a</code> to <code>q2</code>.<br>From <code>S</code> to <code>q2</code>: <code>a*a = a⁺</code>. Total loop on <code>q2</code> = <code>(b + ba*a + ab)*</code>.<br>Final RE: <strong><code>a*a (b + ba*a + ab)* a</code></strong>!"
              ],
              [
                "<strong>Q6 (Visual!)</strong>",
                "DFA: <code>→q1*(a→q2, b→q3)</code>, <code>q2(b→q1, a→q4_dead)</code>, <code>q3(a→q1, b→q4_dead)</code>",
                "Delete dead state <code>q4</code> immediately! Only cycles from <code>q1*</code> back to <code>q1*</code> are <code>q1—a→q2—b→q1</code> (<code>ab</code>) and <code>q1—b→q3—a→q1</code> (<code>ba</code>).<br><strong><code>RE = (ab + ba)*</code></strong>!"
              ],
              [
                "<strong>Q7 (Visual!)</strong>",
                "DFA: <code>→q1*(loop 0, 1→q2*)</code>, <code>q2*(loop 1, 0→q3_dead)</code>",
                "Delete dead state <code>q3</code>! Can stop at <code>q1*</code> (<code>0*</code>) or move via <code>1</code> to <code>q2*</code> (<code>0*11*</code>). Combined: <code>0* + 0*11* = </code><strong><code>0*1*</code></strong>!"
              ],
              [
                "<strong>Q8</strong>",
                "RE → FA for: a) <code>a+b</code> · b) <code>ab</code> · c) <code>a*</code> · d) <code>ba*b</code> · e) <code>(a+b)c</code> · f) <code>a(bc)*</code>",
                "Apply Dr. Emam's 4 Top-Down rules from <code>S —[R]→ F</code>:<br>d) <code>S—b→q1—λ→k(loop a)—λ→q2—b→F</code>.<br>e) <code>S—a,b→q1—c→F</code>.<br>f) <code>S—a→q1—λ→k—λ→F</code> with cycle <code>k—b→m—c→k</code>."
              ],
              [
                "<strong>Q9 &amp; Q10</strong>",
                "Q9: <code>(a|b)*(abb | a⁺b)</code><br>Q10: <code>10 + (0 + 11)0*1</code>",
                "<strong>Q9:</strong> <code>S—λ→k(loop a,b)—λ→m</code>, then two parallel branches to <code>F</code>: top <code>m—a→p1—b→p2—b→F</code> and bottom <code>m—a→r1(loop a)—b→F</code>.<br><strong>Q10:</strong> Parallel from <code>S</code> to <code>F</code>: top <code>S—1→q1—0→F</code>; bottom <code>S—0→q3</code> &amp; <code>S—1→q2—1→q3</code>, then <code>q3—λ→k(loop 0)—λ→q4—1→F</code>."
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "Which Regular Expression describes all strings over {a, b} beginning and ending with 'a' (including the single-character string 'a')?",
          "qAr": "أي تعبير منتظم يصف كل السلاسل على {a,b} التي تبدأ وتنتهي بـ a (شاملاً الحرف الواحد 'a')؟",
          "options": [
            "a(a+b)*a",
            "a*b*a*",
            "(a+b)*a",
            "a + a(a+b)*a"
          ],
          "correct": 3,
          "expEn": "Sheet 5 Q1f trap: a(a+b)*a requires length ≥ 2 (misses 'a'); adding 'a +' includes length 1!",
          "expAr": "فخ شيت 5 س1f: التعبير a(a+b)*a يشترط طول ≥ 2 وينسى الكلمة 'a'، فنكتب a + a(a+b)*a!",
          "level": "trap"
        },
        {
          "q": "What Regular Expression describes the language {b², b⁵, b⁸, b¹¹, ...} (Sheet 5 Q1g)?",
          "qAr": "ما التعبير المنتظم للغة {b², b⁵, b⁸, ...} (شيت 5 س1g)؟",
          "options": [
            "(bb)*bbb",
            "b²b*",
            "bb(bbb)*",
            "b*(bbb)*"
          ],
          "correct": 2,
          "expEn": "Starts at 2 b's and jumps by +3 each time → bb(bbb)*.",
          "expAr": "تبدأ بحرفين b وتزيد 3 حروف في كل مرة ← bb(bbb)*.",
          "level": "medium"
        },
        {
          "q": "Using State Elimination on Sheet 5 Q6 (q1* with a→q2→b→q1 and b→q3→a→q1, dead q4), what is the exact RE?",
          "qAr": "باستخدام State Elimination على رسمة شيت 5 س6، ما هو التعبير المنتظم الصحيح؟",
          "options": [
            "(ab + ba)*",
            "ab + ba",
            "a*b*",
            "(a+b)*"
          ],
          "correct": 0,
          "expEn": "After dropping dead state q4, only two cycles return to start-final state q1*: 'ab' and 'ba' → (ab + ba)*!",
          "expAr": "بعد حذف الحالة الميتة q4، يوجد دورتان فقط تعودان لـ q1* هما ab و ba ← (ab + ba)*.",
          "level": "medium"
        },
        {
          "q": "What is the exact RE for Sheet 5 Q7 (q1*(loop 0) —1→ q2*(loop 1), 0→q3_dead)?",
          "qAr": "ما التعبير المنتظم لرسمة شيت 5 س7؟",
          "options": [
            "01*",
            "0*1*",
            "0⁺1⁺",
            "(0+1)*"
          ],
          "correct": 1,
          "expEn": "Both q1 and q2 are final, q3 is a dead trap for any 0 after 1 → zero or more 0's followed by zero or more 1's = 0*1*!",
          "expAr": "الحالتان q1 و q2 قبول و q3 ميتة لأي 0 بعد الـ 1 ← الناتج 0*1*.",
          "level": "easy"
        },
        {
          "q": "Which Regular Expression generates ALL strings over {a, b} of length AT MOST 2 (Sheet 5 Q4c)?",
          "qAr": "أي تعبير منتظم يولّد كل السلاسل على {a,b} بطول 2 على الأكثر (شيت 5 س4c)؟",
          "options": [
            "(λ + a + b)(λ + a + b)",
            "(a+b)(a+b)(a+b)*",
            "(a+b)(a+b)",
            "(a+b)*"
          ],
          "correct": 0,
          "expEn": "(λ+a+b)(λ+a+b) expands to λ (len 0), a,b (len 1), and aa,ab,ba,bb (len 2)!",
          "expAr": "التعبير (λ+a+b)(λ+a+b) يولّد طول 0 (λ) وطول 1 وطول 2 فقط.",
          "level": "medium"
        }
      ]
    },
    {
      "id": "sh6",
      "kind": "section",
      "badge": "Sheet 6 · Ch. 5",
      "shortTitle": "Sheet 6: FA → RE Practice (6 Qs)",
      "shortTitleAr": "شيت 6: تحويل FA إلى RE",
      "title": "Official Sheet 6 (All 6 Visual FA → RE Problems Solved Step-by-Step)",
      "titleAr": "حل الشيت السادس بالكامل (كل الـ 6 مسائل تحويل FA → RE بالـ State Elimination)",
      "summary": "Complete State Elimination derivations for all 6 visual automata in Sheet 6 (Q1–Q3 from Sheet 5 + Q4–Q6 from Sheet 4!).",
      "summaryAr": "حل جميع مسائل شيت 6 الستة باستخدام خوارزمية State Elimination (لاحظ إن س1–3 من شيت 5 وس4–6 من شيت 4!).",
      "sources": [
        "Sheet 6.pdf (2p — visually verified!)"
      ],
      "tags": [
        "Sheet 6",
        "FA to RE",
        "State Elimination",
        "Dead State"
      ],
      "blocks": [
        {
          "title": "All 6 Visual FA → RE Derivations (Sheet 6 Q1 – Q6)",
          "titleAr": "حل كل الـ 6 رسومات في شيت 6 بخوارزمية State Elimination",
          "table": {
            "headers": [
              "Q#",
              "Automaton Description · وصف الآلة",
              "State Elimination Result · التعبير المنتظم الناتج"
            ],
            "rows": [
              [
                "<strong>Q1</strong>",
                "Same NFA as Sheet 5 Q5: <code>→q1(a)—a→q2(b, b→q1)—a→q3*(b→q2)</code>",
                "<strong><code>a*a (b + ba*a + ab)* a</code></strong> (eliminate <code>q1</code> then <code>q3/q2</code>)."
              ],
              [
                "<strong>Q2</strong>",
                "Same DFA as Sheet 5 Q6: <code>→q1* ↔ q2 (a,b)</code>, <code>q1* ↔ q3 (b,a)</code>, dead <code>q4</code>",
                "Drop dead <code>q4</code> → eliminate <code>q2, q3</code> → <strong><code>(ab + ba)*</code></strong>."
              ],
              [
                "<strong>Q3</strong>",
                "Same DFA as Sheet 5 Q7: <code>→q1*(0)—1→q2*(1)—0→q3_dead</code>",
                "Drop dead <code>q3</code> → <code>0* + 0*11*</code> = <strong><code>0*1*</code></strong>."
              ],
              [
                "<strong>Q4</strong>",
                "Same ε-NFA as Sheet 4 Q1: <code>→A(loop 0)—ε→B(loop 1)—ε→C*(loop 0,1)</code>",
                "Eliminate <code>A</code> then <code>B</code> then <code>C</code>: <code>0* · λ · 1* · λ · (0+1)* = 0*1*(0+1)* = </code><strong><code>(0 + 1)*</code></strong>!"
              ],
              [
                "<strong>Q5</strong>",
                "Same ε-NFA as Sheet 4 Q2: <code>→A—0→B(loop 1)—ε→C(loop 0)—1→D*</code>",
                "Linear chain with loops on <code>B</code> and <code>C</code>: <strong><code>0 1* 0* 1</code></strong>!"
              ],
              [
                "<strong>Q6</strong>",
                "Same NFA-λ as Lec 5/6 Ex. 2 &amp; Sheet 4 Q3: <code>→q0—a→q1*(loop a)—ε→q2—b→q0</code>",
                "Eliminate <code>q2</code>: <code>q1 —λ·b→ q0</code> becomes edge <code>q1 —b→ q0</code>.<br>Eliminate <code>q0</code>: <code>S—λ→q0—a→q1</code> gives <code>S—a→q1</code>, and <code>q1—b→q0—a→q1</code> adds loop <code>ba</code> to <code>q1</code>! Total loop on <code>q1</code> = <code>(a + ba)*</code>.<br>Eliminate <code>q1</code>: <strong><code>a (a + ba)*</code></strong> (all non-empty strings starting with <code>a</code> and containing NO <code>bb</code>, ending in <code>a</code>!)."
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "Using State Elimination on Sheet 6 Q6 (q0 —a→ q1*(loop a) —λ→ q2 —b→ q0), what is the exact RE?",
          "qAr": "بتطبيق State Elimination على شيت 6 س6 (وهي نفسها مثال م5 وم6)، ما هو التعبير المنتظم؟",
          "options": [
            "a*b*a",
            "a(a + ba)*",
            "(ab)*a",
            "a(a + b)*"
          ],
          "correct": 1,
          "expEn": "Eliminating q2 gives q1—b→q0; eliminating q0 gives S—a→q1 and adds cycle q1—ba→q1 to q1's 'a' loop → a(a + ba)*!",
          "expAr": "بعد حذف q2 ثم q0 يتجمع على q1 لوبين هما a و ba مع بداية a ← a(a + ba)*!",
          "level": "hard"
        },
        {
          "q": "In Sheet 6 Q4 (A(loop 0) —ε→ B(loop 1) —ε→ C*(loop 0,1)), what simplified language does 0*1*(0+1)* equal?",
          "qAr": "في شيت 6 س4، ما التبسيط المكافئ للتعبير 0*1*(0+1)*؟",
          "options": [
            "01*",
            "0*1*",
            "0* + 1*",
            "(0 + 1)*"
          ],
          "correct": 3,
          "expEn": "Since 0* and 1* can both choose λ, 0*1*(0+1)* contains (0+1)* and is a subset of (0+1)* → equals (0+1)*!",
          "expAr": "بما أن 0* و 1* يمكن اختيارهما λ فالتعبير يولّد كل السلاسل الممكنة ← (0 + 1)*.",
          "level": "medium"
        },
        {
          "q": "When converting a DFA with 2 final states to a Regular Expression via State Elimination, what is Step 2?",
          "qAr": "عند تحويل DFA بها حالتا قبول إلى RE بـ State Elimination، ما هي الخطوة الثانية؟",
          "options": [
            "Create ONE new final state F with λ-edges from BOTH old final states, and unmark the old finals",
            "Keep both states as final",
            "Delete one of the final states",
            "Merge them into q0"
          ],
          "correct": 0,
          "expEn": "Always create a single new final state F with no outgoing edges, link all old finals via λ to F, and unmark the old finals (Lec 7 [53:35]).",
          "expAr": "نضيف حالة نهاية واحدة F بأسهم λ من كل النهايات القديمة ونلغي علامة النهاية من الحالات القديمة.",
          "level": "easy"
        },
        {
          "q": "Using State Elimination on Practice Sheet Q30 (→q1(a→q2, b→q1), q2*(a→q2, b→q1)), what is the language?",
          "qAr": "بتطبيق State Elimination على Practice Sheet س30 (q1(a→q2,b→q1), q2*(a→q2,b→q1))، ما هي اللغة؟",
          "options": [
            "(a+b)*b",
            "(a+b)*a",
            "a(a+b)*",
            "b*a"
          ],
          "correct": 1,
          "expEn": "Practice Sheet Q30: Every 'a' enters q2* and every 'b' returns to q1 → strings ending with 'a' = (a+b)*a!",
          "expAr": "شيت التدريب س30: أي a توديك لـ q2* وأي b ترجعك لـ q1 ← الكلمات المنتهية بـ a وهي (a+b)*a.",
          "level": "medium"
        },
        {
          "q": "In Sheet 6 Q5 (A—0→B(loop 1)—ε→C(loop 0)—1→D*), which string is REJECTED?",
          "qAr": "في شيت 6 س5 (التعبير 0 1* 0* 1)، أي كلمة مرفوضة؟",
          "options": [
            "0001",
            "011001",
            "01",
            "01010"
          ],
          "correct": 3,
          "expEn": "L = 0 1* 0* 1 must end in '1', so '01010' (ends in '0') is rejected!",
          "expAr": "اللغة 01*0*1 لازم تنتهي بـ 1، إذن 01010 مرفوضة.",
          "level": "easy"
        }
      ]
    },
    {
      "id": "sh7",
      "kind": "section",
      "badge": "Sheet 7 · Ch. 6",
      "shortTitle": "Sheet 7: Grammars & Trees (12 Qs)",
      "shortTitleAr": "شيت 7: القواعد وشجر الاشتقاق",
      "title": "Official Sheet 7 (All 12 Problems Solved — Grammars, MCQs, Derivation Trees & Errata)",
      "titleAr": "حل الشيت السابع بالكامل (12 مسألة — لاحظ عدم وجود س6 في الشيت!) مع كل تنبيهات الأخطاء",
      "summary": "Complete solutions for Q1–Q5 & Q7–Q13 of Sheet 7 (no Q6 in PDF!), including visual Q5 DFA, Q7 ∅* trap, Q10–Q13 full derivation trees & errata on Q4 and Q9.",
      "summaryAr": "حل كامل لجميع مسائل شيت 7 من س1 إلى س13 (بدون س6 المفقود في الملف الأصلي) مع رسمة س5 وفخ ∅* في س7 وأشجار الاشتقاق في س10–13.",
      "sources": [
        "Sheet 7.pdf (3p — visually verified!)"
      ],
      "tags": [
        "Sheet 7",
        "CFG",
        "Derivation Tree",
        "CSG",
        "Errata Q4 & Q9"
      ],
      "blocks": [
        {
          "title": "Part A — Grammars & MCQs (Q1 – Q9; Note: PDF skips Q6!)",
          "titleAr": "الجزء الأول — القواعد وأسئلة الاختياري (س1 – س9، ملاحظة: س6 غير موجود بالشيت)",
          "table": {
            "headers": [
              "Q#",
              "Problem · السؤال",
              "Exact Model Solution &amp; Errata · الحل النموذجي"
            ],
            "rows": [
              [
                "<strong>Q1</strong>",
                "<code>G=({S,A,B},{a,b},S,{S→AB, A→a, B→b})</code>. Accepted strings?",
                "Only ONE derivation: <code>S ⇒ AB ⇒ aB ⇒ ab</code> ⇒ <strong><code>L(G) = {ab}</code></strong>."
              ],
              [
                "<strong>Q2</strong>",
                "<code>S → aAb, aA → aaAb, A → ε</code>. Find <code>L(G)</code> &amp; type.",
                "<code>S ⇒ aAb ⇒ aaAbb ⇒ ... ⇒ aⁿAbⁿ ⇒ aⁿbⁿ</code> (<code>n ≥ 1</code>).<br><strong><code>L(G) = {aⁿbⁿ | n ≥ 1}</code></strong>. Note rule <code>aA → aaAb</code> has 2 symbols on LHS (Context-Sensitive / Type 1 grammar, even though the language is CFL!)."
              ],
              [
                "<strong>Q3</strong>",
                "<code>S → AB, A → aA|a, B → bB|b</code>. Find <code>L(G)</code>.",
                "<code>A</code> generates <code>a⁺</code>, <code>B</code> generates <code>b⁺</code> ⇒ <strong><code>L(G) = {aᵐbⁿ | m, n ≥ 1} = a⁺b⁺</code></strong>."
              ],
              [
                "<strong>Q4 (Errata!)</strong>",
                "Sheet claims <code>S → aAb, A → aAb | ε</code> generates 'equal # of a's and b's'.",
                "<strong>⚠️ Sheet Errata:</strong> This CFG actually generates <strong><code>{aⁿbⁿ | n ≥ 1}</code></strong> (all <code>a</code>'s strictly BEFORE all <code>b</code>'s — does NOT generate <code>ba</code> or <code>abba</code>!)."
              ],
              [
                "<strong>Q5 (Visual!)</strong>",
                "DFA: <code>→q0(1→q1, 0→q2*)</code>, <code>q1(1→q1, 0→q2*)</code>, <code>q2*(0,1→q2*)</code>. Which is FALSE?",
                "DFA accepts all strings with <strong>at least one <code>0</code></strong> (<code>1*0(0+1)*</code>).<br>• (a) True (complement <code>1*</code> is regular ⇒ also context-free!).<br>• (b) True (<code>11*0+0 = 1*0</code>, and <code>(0+1)*0*1* = (0+1)*</code>).<br>• <strong>(c) FALSE!</strong> (<code>11</code> has length 2 but is rejected; <code>0</code> has length 1 and is accepted!)"
              ],
              [
                "<strong>Q7 (Trap!)</strong>",
                "<code>L1 = ∅, L2 = {a}</code>. Find <code>L1·L2* ∪ L1*</code>.",
                "<code>∅ · a* = ∅</code>, and <code>∅* = {λ}</code> ⇒ <code>∅ ∪ {λ} = </code><strong><code>(a) {ε} / {λ}</code></strong>!"
              ],
              [
                "<strong>Q8</strong>",
                "Language of <code>(0+1)* 0 (0+1)* 0 (0+1)*</code>?",
                "<strong>(c) Set of all strings containing AT LEAST TWO 0's!</strong> (Not necessarily consecutive!)."
              ],
              [
                "<strong>Q9 (Errata!)</strong>",
                "<code>L = {ab, aa, baa}</code>. Which string is in <code>L*</code>? (Sheet typo says 'in L')",
                "Factor each option into <code>{ab, aa, baa}</code>:<br>• a) <code>ab|aa|baa|ab|aa</code> ✓ (<strong>IN L*!</strong>)<br>• b) <code>aa|aa|baa|aa</code> ✓ (<strong>IN L*!</strong>)<br>• c) ends in <code>aaab</code> → no block ends in single <code>b</code> after <code>aaa</code> except <code>ab</code> leaving <code>baa|aa|ab|aa|a|b</code> — stuck! (<strong>NOT in L*</strong>)<br>• d) <code>baa|aa|ab|aa</code> ✓ (<strong>IN L*!</strong>). <em>Check: a, b, d are in L*; c fails!</em>"
              ]
            ]
          }
        },
        {
          "title": "Part B — CFG Derivation Trees & L(G) (Q10 – Q13)",
          "titleAr": "الجزء الثاني — شجر الاشتقاق واستخراج اللغة (س10 – س13)",
          "table": {
            "headers": [
              "Q#",
              "Grammar &amp; Target · القاعدة والمطلوب",
              "Leftmost Derivation &amp; L(G) · الاشتقاق واللغة"
            ],
            "rows": [
              [
                "<strong>Q10</strong>",
                "<code>S→aAB, A→Bba, B→bB|c</code>. Derive <code>w = acbabc</code>.",
                "<code>S ⇒ aAB ⇒ aBbaB ⇒ acbaB ⇒ acbabB ⇒ acbabc</code>!<br>Tree: <code>S</code> splits into <code>(a, A, B)</code>; <code>A</code>→<code>(B→c, b, a)</code>; right <code>B</code>→<code>(b, B→c)</code>. Leaves left-to-right = <code>a c b a b c</code> ✓!"
              ],
              [
                "<strong>Q11</strong>",
                "<code>S→a | aAS, A→bS</code>. Derive <code>w = abaabaa</code>.",
                "<code>S ⇒ aAS ⇒ abSS ⇒ abaS ⇒ abaaAS ⇒ abaabSS ⇒ abaabaS ⇒ abaabaa</code>! ✓"
              ],
              [
                "<strong>Q12</strong>",
                "<code>S→aA, A→bS | b</code>. Find <code>L(G)</code> &amp; tree.",
                "<code>S ⇒ aA ⇒ ab</code>; <code>S ⇒ aA ⇒ abS ⇒ abaA ⇒ abab</code>.<br><strong><code>L(G) = {(ab)ⁿ | n ≥ 1} = (ab)⁺</code></strong> (also Type 3 Regular!)."
              ],
              [
                "<strong>Q13</strong>",
                "<code>S→aS | aA, A→bA | b</code>. Find <code>L(G)</code> &amp; tree.",
                "<code>S</code> emits ≥1 <code>a</code> before switching to <code>A</code>; <code>A</code> emits ≥1 <code>b</code>.<br><strong><code>L(G) = {aᵐbⁿ | m, n ≥ 1} = a⁺b⁺</code></strong> (Type 3 Regular!)."
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "Which language over {0, 1} is described by (0+1)* 0 (0+1)* 0 (0+1)* (Sheet 7 Q8)?",
          "qAr": "أي لغة على {0,1} يصفها التعبير (0+1)*0(0+1)*0(0+1)* (شيت 7 س8)؟",
          "options": [
            "Strings containing at most two 0's",
            "Strings containing the substring 00",
            "Strings starting and ending with 0",
            "Strings containing AT LEAST two 0's"
          ],
          "correct": 3,
          "expEn": "Sheet 7 Q8: Two mandatory 0's with arbitrary (0+1)* before, between, and after them → at least two 0's (not necessarily adjacent!).",
          "expAr": "شيت 7 س8: وجود صفرين إجباريين بينهم وقبلهم وبعدهم أي سلاسل ← صفران على الأقل (مش شرط متتاليين!).",
          "level": "easy"
        },
        {
          "q": "In Sheet 7 Q5, why is statement (a) 'Complement of L(A) is context-free' TRUE?",
          "qAr": "في شيت 7 س5، لماذا العبارة (a) «مكملة L(A) هي لغة خالية من السياق» صحيحة؟",
          "options": [
            "Because DFA has a stack",
            "Because all languages are context-free",
            "It is actually false",
            "Because L(A) is accepted by a DFA ⇒ Regular ⇒ its complement is Regular ⇒ every Regular language is Context-Free!"
          ],
          "correct": 3,
          "expEn": "Regular languages are closed under complementation, and Type 3 (Regular) ⊂ Type 2 (Context-Free)!",
          "expAr": "مكملة أي لغة منتظمة هي لغة منتظمة، وكل لغة منتظمة هي بالضرورة Context-Free!",
          "level": "hard"
        },
        {
          "q": "What language is generated by S → aA, A → bS | b (Sheet 7 Q12)?",
          "qAr": "ما اللغة المولَّدة من القاعدة S → aA, A → bS | b (شيت 7 س12)؟",
          "options": [
            "(ab)⁺ = {(ab)ⁿ | n ≥ 1}",
            "(ab)*",
            "a⁺b⁺",
            "a*b*"
          ],
          "correct": 0,
          "expEn": "S always emits 'a' followed by A; A emits 'b' and either stops or returns to S → ab, abab, ababab, ... = (ab)⁺!",
          "expAr": "تنتج ab ثم تتكرر abab وهكذا (بدون λ) ← (ab)⁺.",
          "level": "easy"
        },
        {
          "q": "In Sheet 7 Q2 (S → aAb, aA → aaAb, A → ε), why is the grammar Type 1 (CSG) rather than Type 2 (CFG)?",
          "qAr": "في شيت 7 س2، لماذا القاعدة ليست CFG (Type 2)؟",
          "options": [
            "Because the rule aA → aaAb has TWO symbols on the LHS (requires context 'a' next to A)",
            "Because it generates aⁿbⁿ",
            "Because it has ε",
            "Because it has two variables"
          ],
          "correct": 0,
          "expEn": "In a CFG (Type 2), the LHS of EVERY rule must be a SINGLE non-terminal variable (A → β). Having 'aA' on the LHS makes it Context-Sensitive!",
          "expAr": "في الـ CFG الطرف الأيسر لازم يكون متغير واحد فقط، ووجود aA في اليسار يخليها Context-Sensitive.",
          "level": "medium"
        },
        {
          "q": "What language is generated by S → aS | aA, A → bA | b (Sheet 7 Q13)?",
          "qAr": "ما اللغة المولَّدة من شيت 7 س13 (S→aS|aA, A→bA|b)؟",
          "options": [
            "(a+b)⁺",
            "{aⁿbⁿ | n ≥ 1}",
            "a*b*",
            "{aᵐbⁿ | m, n ≥ 1} = a⁺b⁺"
          ],
          "correct": 3,
          "expEn": "S generates 1 or more a's independently of A generating 1 or more b's → a⁺b⁺.",
          "expAr": "تنتج واحدة فأكثر من a ثم واحدة فأكثر من b بأعداد مستقلة ← a⁺b⁺.",
          "level": "easy"
        }
      ]
    },
    {
      "id": "sh8",
      "kind": "section",
      "badge": "Sheet 8 · Ch. 7",
      "shortTitle": "Sheet 8: All 7 PDA Designs",
      "shortTitleAr": "شيت 8: كل مسائل الـ PDA السبعة",
      "title": "Official Sheet 8 (All 7 Pushdown Automata Constructions Solved Step-by-Step)",
      "titleAr": "حل الشيت الثامن بالكامل (جميع مسائل تصميم الـ PDA الـ 7 بخطوات Push و Pop)",
      "summary": "Every single PDA in Sheet 8 solved cleanly using Dr. Emam's exact (input, pop → push) notation: 0ⁿ1ⁿ, wwᴿ, aⁿbᵐaⁿ, aⁿb²ⁿ, a²ⁿbⁿ, aᵐbᵐcⁿ & odd wcwᴿ.",
      "summaryAr": "حل الـ 7 مسائل كاملة في شيت 8 بنفس رموز د. إمام (input, pop → push): 0ⁿ1ⁿ و wwᴿ و aⁿbᵐaⁿ و aⁿb²ⁿ و a²ⁿbⁿ و aᵐbᵐcⁿ و wcwᴿ.",
      "sources": [
        "Sheet 8.pdf (1p)",
        "Automata_Ai311_Lecture_910.pdf"
      ],
      "tags": [
        "Sheet 8",
        "PDA",
        "0ⁿ1ⁿ",
        "wwᴿ",
        "wcwᴿ",
        "aⁿb²ⁿ",
        "a²ⁿbⁿ",
        "aᵐbᵐcⁿ"
      ],
      "blocks": [
        {
          "title": "All 7 Official Sheet 8 PDA Designs (Dr. Emam's Notation: input, pop → push)",
          "titleAr": "حلول جميع مسائل شيت 8 الـ 7 برموز الدكتور (المدخل، الحذف ← الإضافة)",
          "en": "<strong>Golden PDA Design Recipe:</strong> (1) Identify which two parts have linked counts/mirroring; (2) Push during Part 1; (3) Ignore any independent middle/trailing part with <code>x, ε → ε</code>; (4) Pop during Part 2; (5) Finish with empty-stack check <code>ε, $ → $</code> to accept state!",
          "ar": "<strong>وصفة تصميم أي PDA:</strong> (1) حدد الجزئين المرتبطين ببعض في العدد أو العكس، (2) اعمل Push في الجزء الأول، (3) أي جزء مستقل سيبه بـ <code>x, ε → ε</code>، (4) اعمل Pop في الجزء الثاني، (5) اختم بفحص قاع الستاك <code>ε, $ → $</code> لحالة القبول!",
          "table": {
            "headers": [
              "Q#",
              "Language · اللغة",
              "Stack Strategy &amp; Exact PDA Transitions · التصميم الكامل"
            ],
            "rows": [
              [
                "<strong>Q1</strong>",
                "<code>L = {0ⁿ1ⁿ | n ≥ 0}</code>",
                "<strong>Push 0, Pop on 1 (same as Lec 9 <code>aⁿbⁿ</code>!):</strong><br><code>→q0* —ε,ε→ε→ q1</code> · <code>q1(0,ε→0)</code> · <code>q1 —1,0→ε→ q2</code> · <code>q2(1,0→ε)</code> · <code>q2 —ε,$→$→ q3*</code>."
              ],
              [
                "<strong>Q2</strong>",
                "Even Palindromes <code>{w wᴿ | w ∈ (a+b)⁺}</code>",
                "<strong>Same as Lec 9 Ex. 2 (n ≥ 1 so push ≥1 char before guessing midpoint!):</strong><br><code>→q0 —a,ε→a ; b,ε→b→ q1</code> · <code>q1(a,ε→a ; b,ε→b)</code> · <code>q1 —ε,ε→ε→ q2</code> (guess mid) · <code>q2(a,a→ε ; b,b→ε)</code> · <code>q2 —ε,$→$→ q3*</code>."
              ],
              [
                "<strong>Q3</strong>",
                "<code>L = {aⁿbᵐaⁿ | m, n ≥ 1}</code>",
                "<strong>Push 1st <code>a</code>'s, IGNORE middle <code>b</code>'s, Pop on 2nd <code>a</code>'s!</strong><br><code>→q0 —a,ε→a→ q1</code> · <code>q1(a,ε→a)</code> · <code>q1 —b,ε→ε→ q2</code> · <code>q2(b,ε→ε)</code> · <code>q2 —a,a→ε→ q3</code> · <code>q3(a,a→ε)</code> · <code>q3 —ε,$→$→ q4*</code>."
              ],
              [
                "<strong>Q4</strong>",
                "<code>L = {aⁿb²ⁿ | n ≥ 1}</code>",
                "<strong>Push TWO <code>a</code>'s per <code>a</code>, Pop ONE <code>a</code> per <code>b</code>!</strong><br><code>→q0 —a,ε→aa→ q1</code> · <code>q1(a,ε→aa)</code> · <code>q1 —b,a→ε→ q2</code> · <code>q2(b,a→ε)</code> · <code>q2 —ε,$→$→ q3*</code>.<br><em>(In single-push step form: push <code>a</code> to helper state then <code>ε,ε→a</code> back!)</em>"
              ],
              [
                "<strong>Q5 (Practice Q29!)</strong>",
                "<code>L = {a²ⁿbⁿ | n ≥ 1}</code>",
                "<strong>Push ONE <code>a</code> per <code>a</code>, Pop TWO <code>a</code>'s per <code>b</code>!</strong><br><code>→q0 —a,ε→a→ q1</code> · <code>q1(a,ε→a)</code> · <code>q1 —b,a→ε→ q2</code> · <code>q2 —ε,a→ε→ q3</code> (2nd pop!) · <code>q3 —b,a→ε→ q2</code> · <code>q3 —ε,$→$→ q4*</code>."
              ],
              [
                "<strong>Q6 (Practice Q20!)</strong>",
                "<code>L = {aᵐbᵐcⁿ | m, n ≥ 1}</code>",
                "<strong>Match <code>a</code>'s with <code>b</code>'s; read <code>c</code>'s with NO stack op!</strong><br><code>→q0 —a,ε→a→ q1</code> · <code>q1(a,ε→a)</code> · <code>q1 —b,a→ε→ q2</code> · <code>q2(b,a→ε)</code> · <code>q2 —c,$→$→ q3*</code> · <code>q3*(c,ε→ε)</code>."
              ],
              [
                "<strong>Q7 (Errata: 'dd' = Odd!)</strong>",
                "Odd Palindromes <code>{w c wᴿ | w ∈ (a+b)⁺}</code>",
                "<strong>Deterministic (DPDA works thanks to center marker <code>c</code>!):</strong><br><code>→q0 —a,ε→a ; b,ε→b→ q1</code> · <code>q1(a,ε→a ; b,ε→b)</code> · <code>q1 —c,ε→ε→ q2</code> (exact middle!) · <code>q2(a,a→ε ; b,b→ε)</code> · <code>q2 —ε,$→$→ q3*</code>."
              ]
            ]
          }
        }
      ],
      "quiz": [
        {
          "q": "For Sheet 8 Q4: L = {aⁿb²ⁿ | n ≥ 1}, which stack strategy is correct?",
          "qAr": "لشيت 8 س4: اللغة {aⁿb²ⁿ | n ≥ 1}، ما استراتيجية الـ Stack الصحيحة؟",
          "options": [
            "Push one per a, pop one per b",
            "Ignore a's and push b's",
            "Push TWO symbols per a, pop ONE symbol per b",
            "Push ONE symbol per a, pop TWO symbols per b"
          ],
          "correct": 2,
          "expEn": "Since there are TWICE as many b's as a's, pushing 2 symbols for each 'a' lets each 'b' pop 1 symbol cleanly!",
          "expAr": "لأن عدد الـ b ضعف الـ a، نعمل Push لرمزين لكل a و Pop لرمز واحد لكل b!",
          "level": "trap"
        },
        {
          "q": "In Sheet 8 Q3: L = {aⁿbᵐaⁿ | m, n ≥ 1}, what does the PDA do while reading the middle b's?",
          "qAr": "في شيت 8 س3: اللغة {aⁿbᵐaⁿ | m,n ≥ 1}، ماذا تفعل الآلة أثناء قراءة حروف b في المنتصف؟",
          "options": [
            "Reads b's without modifying the stack (b, ε → ε)",
            "Pushes b onto the stack",
            "Pops a from the stack",
            "Switches to a dead state"
          ],
          "correct": 0,
          "expEn": "Since m is independent of n, b's leave the stack untouched so the second block of a's can pop the first block of a's!",
          "expAr": "لأن m مستقل عن n، نقرأ الـ b بدون تعديل الـ Stack (b, ε → ε) عشان الـ a التانية تطابق الأولى.",
          "level": "medium"
        },
        {
          "q": "Why can L = {w c wᴿ | w ∈ (a+b)⁺} (Sheet 8 Q7) be recognized by a DETERMINISTIC PDA (DPDA), unlike {w wᴿ}?",
          "qAr": "لماذا تقبل اللغة {w c wᴿ} بواسطة DPDA حتمي بعكس {w wᴿ}؟",
          "options": [
            "Because w is finite",
            "Because it does not use a stack",
            "Because it is a regular language",
            "Because the center marker 'c' tells the PDA the exact midpoint without guessing!"
          ],
          "correct": 3,
          "expEn": "With marker 'c', the machine transitions deterministically on (c, ε → ε) from push-phase to pop-phase; without 'c' ({wwᴿ}), it MUST guess nondeterministically!",
          "expAr": "وجود الحرف الفاصل c يحدد منتصف الكلمة بدقة بدون تخمين، فتشتغل بـ DPDA حتمي!",
          "level": "hard"
        },
        {
          "q": "Which string belongs to L = {aⁿbᵐaⁿ | m, n ≥ 1} (Sheet 8 Q3)?",
          "qAr": "أي كلمة تنتمي للغة {aⁿbᵐaⁿ | m, n ≥ 1} (شيت 8 س3)؟",
          "options": [
            "aabba",
            "aa",
            "b",
            "aabbaa"
          ],
          "correct": 3,
          "expEn": "n = 2 a's on left, m = 2 b's in middle, n = 2 a's on right → 'aabbaa' has n=2≥1, m=2≥1 ✓! ('aa' has m=0; 'aabba' has 2≠1).",
          "expAr": "aabbaa فيها a مرتين في الأول ومرتين في الآخر و b في النص (n=2, m=2 ≥ 1).",
          "level": "easy"
        },
        {
          "q": "In Sheet 8 Q2 ({w wᴿ | w ∈ (a+b)⁺}), is the empty string λ accepted?",
          "qAr": "في شيت 8 س2: {w wᴿ | w ∈ (a+b)⁺}، هل الكلمة الفارغة λ مقبولة؟",
          "options": [
            "Yes, because wᴿ = λ",
            "Yes, always",
            "Only if the stack starts empty",
            "No — w ∈ (a+b)⁺ requires |w| ≥ 1 (non-empty!)"
          ],
          "correct": 3,
          "expEn": "Watch the '+' superscript! (a+b)⁺ excludes λ, unlike Lec 9's {vvᴿ | v ∈ {a,b}*} which includes λ!",
          "expAr": "انتبه للأس (+) في (a+b)⁺! ده يستبعد λ ويشترط طول w ≥ 1 على الأقل.",
          "level": "trap"
        }
      ]
    }
  ],
  "questionBank": [
    {
      "id": "mid1-q1",
      "source": "Midterm 1 (10/08/2026) — Q1",
      "examGroup": "Midterm 1 (10/08/2026)",
      "lecture": "Lec 3: DFA Design",
      "type": "DFA Design",
      "topic": "Finite Language {ab, aba}",
      "shortLabel": "DFA recognizing L = {ab, aba}",
      "level": "easy",
      "question": "Construct a DFA that recognizes the exact finite language <code>L = {ab, aba}</code> over <code>Σ = {a, b}</code>.",
      "questionAr": "صمّم DFA يقبل اللغة المنتهية <code>L = {ab, aba}</code> بالضبط على الأبجدية <code>Σ = {a, b}</code>.",
      "answer": "<p><strong>5-State DFA:</strong> <code>Q = {q0, q1, q2, q3, q4}</code>, start <code>q0</code>, <code>F = {q2, q3}</code>, dead/trap state <code>q4</code>.</p><p><strong>Transitions:</strong> <code>q0(a→q1, b→q4)</code> · <code>q1(a→q4, b→q2)</code> · <code>q2*(a→q3, b→q4)</code> · <code>q3*(a,b→q4)</code> · <code>q4(a,b→q4)</code>.</p><div class='diagram-box'><svg viewBox=\"0 0 680 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"DFA Recognizing Exact Finite Language L = {ab, aba} (Midterm 1 Q1 · Lec 3 Ex. 4)\">\n  <defs>\n    <marker id=\"arr-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-ababa\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"676\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"340\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">DFA Recognizing Exact Finite Language L = {ab, aba} (Midterm 1 Q1 · Lec 3 Ex. 4)</text>\n  <text x=\"340\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Minimum Spine q0 → q1 → q2(F) → q3(F) + Single Shared Dead/Trap State q4</text>\n  <line x1=\"24\" y1=\"54\" x2=\"656\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <line x1=\"56\" y1=\"120\" x2=\"85\" y2=\"120\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-ababa)\"/>\n  <text x=\"68\" y=\"112\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"110\" cy=\"120\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"110\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"255\" cy=\"120\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"255\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"405\" cy=\"120\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"405\" cy=\"120\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"405\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <circle cx=\"560\" cy=\"120\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"560\" cy=\"120\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"560\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q3</text>\n  <circle cx=\"330\" cy=\"232\" r=\"22\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"330\" y=\"237\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q4</text>\n\n  <!-- Spine transitions -->\n  <line x1=\"132\" y1=\"120\" x2=\"230\" y2=\"120\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-ababa)\"/>\n  <text x=\"181\" y=\"111\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">a</text>\n\n  <line x1=\"277\" y1=\"120\" x2=\"380\" y2=\"120\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-ababa)\"/>\n  <text x=\"328\" y=\"111\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">b</text>\n\n  <line x1=\"427\" y1=\"120\" x2=\"535\" y2=\"120\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-ababa)\"/>\n  <text x=\"481\" y=\"111\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">a</text>\n\n  <!-- Transitions to Dead State q4 -->\n  <line x1=\"127\" y1=\"135\" x2=\"306\" y2=\"223\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n\n  <line x1=\"268\" y1=\"139\" x2=\"316\" y2=\"212\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"279\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a</text>\n\n  <line x1=\"392\" y1=\"139\" x2=\"344\" y2=\"212\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"382\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n\n  <line x1=\"543\" y1=\"135\" x2=\"354\" y2=\"223\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"466\" y=\"193\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a, b</text>\n\n  <!-- Dead state loop on right -->\n  <path d=\"M 351 224 C 396 208, 396 256, 351 240\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-ababa)\"/>\n  <text x=\"406\" y=\"237\" text-anchor=\"start\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a, b (Trap)</text>\n\n</svg></div>",
      "answerAr": "<p>نبني المسار الأساسي <code>q0 —a→ q1 —b→ q2* —a→ q3*</code> ثم نوجه كل الانتقالات الخاطئة أو الإضافية إلى <strong>Dead State واحدة مشتركة <code>q4</code></strong> عليها loop لـ <code>a, b</code>.</p>",
      "marks": "3 Marks",
      "freq": "Actual Mid 1 + Lec 3 Ex. 4"
    },
    {
      "id": "mid1-q2",
      "source": "Midterm 1 (10/08/2026) — Q2",
      "examGroup": "Midterm 1 (10/08/2026)",
      "lecture": "Lec 3: DFA Analysis",
      "type": "Language Recognition",
      "topic": "DFA for 00(0+1)*",
      "shortLabel": "Language accepted by DFA q0-0→q1-0→q2*(0,1)",
      "level": "easy",
      "question": "What is the language accepted by the following automaton? (Also Assignment #5 Q2)<div class='diagram-box'><svg viewBox=\"0 0 640 275\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Midterm 1 Q2 &amp; Assignment #5 Q2 — DFA Recognizing L = 00(0+1)*\">\n  <defs>\n    <marker id=\"arr-m1q2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-m1q2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-m1q2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-m1q2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-m1q2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"636\" height=\"271\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Midterm 1 Q2 &amp; Assignment #5 Q2 — DFA Recognizing L = 00(0+1)*</text>\n  <text x=\"320\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">All binary strings starting with '00' (d is the Dead/Trap state)</text>\n  <line x1=\"24\" y1=\"54\" x2=\"616\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <line x1=\"71\" y1=\"118\" x2=\"100\" y2=\"118\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-m1q2)\"/>\n  <text x=\"83\" y=\"110\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"125\" cy=\"118\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"125\" y=\"123\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"310\" cy=\"118\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"310\" y=\"123\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"495\" cy=\"118\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"495\" cy=\"118\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"495\" y=\"123\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <circle cx=\"218\" cy=\"224\" r=\"22\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"218\" y=\"229\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">d</text>\n\n  <line x1=\"147\" y1=\"118\" x2=\"285\" y2=\"118\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-m1q2)\"/>\n  <text x=\"216\" y=\"108\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">0</text>\n\n  <line x1=\"332\" y1=\"118\" x2=\"470\" y2=\"118\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-m1q2)\"/>\n  <text x=\"401\" y=\"108\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">0</text>\n\n  <path d=\"M 485 97 C 469 56, 521 56, 505 95\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.9\" marker-end=\"url(#arr-g-m1q2)\"/>\n  <text x=\"495\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--success)\">0, 1</text>\n\n  <line x1=\"140\" y1=\"136\" x2=\"201\" y2=\"205\" stroke=\"var(--danger)\" stroke-width=\"1.9\" marker-end=\"url(#arr-r-m1q2)\"/>\n  <text x=\"155\" y=\"180\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">1</text>\n\n  <line x1=\"295\" y1=\"136\" x2=\"235\" y2=\"205\" stroke=\"var(--danger)\" stroke-width=\"1.9\" marker-end=\"url(#arr-r-m1q2)\"/>\n  <text x=\"281\" y=\"180\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">1</text>\n\n  <path d=\"M 239 216 C 284 200, 284 248, 239 232\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-m1q2)\"/>\n  <text x=\"294\" y=\"229\" text-anchor=\"start\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">0, 1 (Dead Trap)</text>\n\n</svg></div>",
      "questionAr": "ما هي اللغة التي تقبلها الآلة الموضحة في الرسم؟ (جاءت في ميدتيرم 1 س2 و Assignment #5 س2)",
      "answer": "<p><strong>Answer:</strong> The set of all binary strings over <code>{0, 1}</code> that <strong>start with <code>00</code></strong>!</p><p>• <strong>Regular Expression:</strong> <code>00(0 + 1)*</code><br>• <strong>Set Builder:</strong> <code>L(M) = {00w | w ∈ {0, 1}*}</code><br>• <strong>Check:</strong> Any <code>1</code> in position 1 or 2 sends the machine permanently into trap state <code>d</code>; once <code>00</code> is read, <code>q2*</code> loops on <code>0, 1</code> forever.</p>",
      "answerAr": "<p><strong>الإجابة:</strong> جميع السلاسل الثنائية التي <strong>تبدأ بـ <code>00</code></strong>:<br>التعبير المنتظم: <code>00(0 + 1)*</code> — لأن أي <code>1</code> في أول خانتين يروح لحالة المصيدة <code>d</code>، وبعد قراءة <code>00</code> نصل لـ <code>q2*</code> ونبقى فيها للأبد.</p>",
      "marks": "2 Marks",
      "freq": "Actual Mid 1 + Ass #5 Q2"
    },
    {
      "id": "mid1-q3",
      "source": "Midterm 1 (10/08/2026) — Q3",
      "examGroup": "Midterm 1 (10/08/2026)",
      "lecture": "Lec 3: DFA Complement",
      "type": "DFA Design",
      "topic": "Contains bb vs No bb",
      "shortLabel": "DFA containing 'bb' AND DFA NOT containing 'bb'",
      "level": "medium",
      "question": "1) Design a DFA over <code>{a, b}</code> accepting all strings that <strong>contain</strong> the substring <code>bb</code>.<br>2) Design a DFA over <code>{a, b}</code> accepting all strings that <strong>do NOT contain</strong> <code>bb</code>.",
      "questionAr": "1) صمّم DFA يقبل كل السلاسل التي <strong>تحتوي على <code>bb</code></strong>.<br>2) صمّم DFA يقبل كل السلاسل التي <strong>لا تحتوي على <code>bb</code></strong>.",
      "answer": "<p><strong>Part 1 (Contains <code>bb</code>):</strong> <code>Q={q0, q1, q2}</code>, <code>F = {q2}</code>. <code>q0(a→q0, b→q1)</code>, <code>q1(a→q0, b→q2)</code>, <code>q2*(a,b→q2)</code>.<br><strong>Part 2 (Does NOT contain <code>bb</code> — Complement Trick!):</strong> Keep ALL states &amp; arrows 100% identical, simply flip final states to <strong><code>F' = {q0, q1}</code></strong> (now <code>q2</code> is a dead state!).</p><div class='diagram-box'><svg viewBox=\"0 0 740 366\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Midterm 1 Q3 &amp; Lec 3 Ex. 2–3: Contains 'bb' vs. Does NOT Contain 'bb'\">\n  <defs>\n    <marker id=\"arr-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-bbc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"362\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Midterm 1 Q3 &amp; Lec 3 Ex. 2–3: Contains 'bb' vs. Does NOT Contain 'bb'</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">DFA Complement Rule: Identical transitions — simply flip Final (F) ↔ Non-Final (Q − F)!</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- TOP: Contains bb -->\n  <text x=\"36\" y=\"76\" text-anchor=\"start\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">A) Contains 'bb':  F = {q2}</text>\n  <line x1=\"96\" y1=\"152\" x2=\"125\" y2=\"152\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-bbc)\"/>\n  <text x=\"108\" y=\"144\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"150\" cy=\"152\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"150\" y=\"157\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"355\" cy=\"152\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"355\" y=\"157\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"560\" cy=\"152\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"560\" cy=\"152\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"560\" y=\"157\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <path d=\"M 140 131 C 124 90, 176 90, 160 129\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"150\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <path d=\"M 550 131 C 534 90, 586 90, 570 129\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.9\" marker-end=\"url(#arr-g-bbc)\"/>\n  <text x=\"560\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--success)\">a, b</text>\n  <path d=\"M 171 145 Q 252 124 332 145\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"252\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n  <path d=\"M 334 160 Q 252 180 173 160\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-bbc)\"/>\n  <text x=\"252\" y=\"186\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">a</text>\n  <line x1=\"377\" y1=\"152\" x2=\"535\" y2=\"152\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"456\" y=\"142\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n\n  <line x1=\"30\" y1=\"204\" x2=\"710\" y2=\"204\" stroke=\"var(--border)\" stroke-width=\"1\" stroke-dasharray=\"5,4\"/>\n\n  <!-- BOTTOM: Does NOT contain bb -->\n  <text x=\"36\" y=\"226\" text-anchor=\"start\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">B) Does NOT Contain 'bb' (Complement):  F = {q0, q1}  (q2 becomes Dead State!)</text>\n  <line x1=\"96\" y1=\"304\" x2=\"125\" y2=\"304\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-bbc)\"/>\n  <text x=\"108\" y=\"296\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"150\" cy=\"304\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"150\" cy=\"304\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"150\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"355\" cy=\"304\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"355\" cy=\"304\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"355\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"560\" cy=\"304\" r=\"22\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"560\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <path d=\"M 140 283 C 124 242, 176 242, 160 281\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"150\" y=\"248\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <path d=\"M 550 283 C 534 242, 586 242, 570 281\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.9\" marker-end=\"url(#arr-r-bbc)\"/>\n  <text x=\"560\" y=\"248\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">a, b</text>\n  <path d=\"M 171 297 Q 252 276 332 297\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-bbc)\"/>\n  <text x=\"252\" y=\"280\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n  <path d=\"M 334 312 Q 252 332 173 312\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-bbc)\"/>\n  <text x=\"252\" y=\"338\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">a</text>\n  <line x1=\"377\" y1=\"304\" x2=\"535\" y2=\"304\" stroke=\"var(--danger)\" stroke-width=\"2\" marker-end=\"url(#arr-r-bbc)\"/>\n  <text x=\"456\" y=\"294\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n\n</svg></div>",
      "answerAr": "<p>نرسم أولاً DFA «يحتوي على <code>bb</code>» (<code>F = {q2}</code>). وللحصول على «لا يحتوي على <code>bb</code>» نستخدم <strong>حيلة المكملة (Complement Trick)</strong>: نترك كل الأسهم كما هي تماماً ونقلب حالات القبول إلى <strong><code>F' = {q0, q1}</code></strong>!</p>",
      "marks": "5 Marks",
      "freq": "Actual Mid 1 + Lec 3 + Sheet 4 Q10"
    },
    {
      "id": "mid1-q4",
      "source": "Midterm 1 (10/08/2026) — Q4",
      "examGroup": "Midterm 1 (10/08/2026)",
      "lecture": "Lec 2–3: Formal Definitions",
      "type": "Theory & Tuple",
      "topic": "Formal Language & DFA 5-Tuple",
      "shortLabel": "Define formal language, DFA 5-tuple & acceptance",
      "level": "easy",
      "question": "Define a <strong>Formal Language</strong>, give the formal <strong>5-tuple definition of a DFA</strong>, and explain exactly how a DFA <strong>accepts or rejects</strong> an input string <code>w</code>.",
      "questionAr": "عرّف <strong>اللغة الرسمية</strong>، واكتب <strong>التعريف الخماسي الرسمي للـ DFA</strong>، واشرح متى تقبل الآلة الكلمة ومتى ترفضها.",
      "answer": "<p><strong>1. Formal Language:</strong> Given a finite non-empty alphabet <code>Σ</code>, a formal language <code>L</code> is any subset of <code>Σ*</code> (<code>L ⊆ Σ*</code>).</p><p><strong>2. DFA 5-Tuple:</strong> <code>M = (Q, Σ, δ, q₀, F)</code> where:<br>• <code>Q</code>: finite non-empty set of states<br>• <code>Σ</code>: finite non-empty input alphabet<br>• <code>δ: Q × Σ → Q</code>: deterministic transition function (exactly 1 transition per symbol per state)<br>• <code>q₀ ∈ Q</code>: unique start state<br>• <code>F ⊆ Q</code>: set of accepting/final states.</p><p><strong>3. Accepting / Rejecting:</strong> Starting at <code>q₀</code>, read <code>w = a₁a₂…aₙ</code> symbol-by-symbol following <code>δ</code>. After reading the <strong>entire</strong> string:<br>• <strong>Accepted</strong> iff <code>δ*(q₀, w) ∈ F</code> (ends in a double-circle accept state).<br>• <strong>Rejected</strong> iff <code>δ*(q₀, w) ∉ F</code>.</p>",
      "answerAr": "<p><strong>1. اللغة الرسمية:</strong> أي مجموعة جزئية <code>L ⊆ Σ*</code>.<br><strong>2. خماسي الـ DFA:</strong> <code>(Q, Σ, δ, q₀, F)</code> مع <code>δ: Q × Σ → Q</code>.<br><strong>3. القبول والرفض:</strong> نبدأ من <code>q₀</code> ونقرأ الكلمة حرفاً حرفاً حتى نهايتها؛ <strong>تُقبل</strong> إذا انتهينا في حالة تنتمي لـ <code>F</code>، و<strong>تُرفض</strong> غير ذلك.</p>",
      "marks": "5 Marks",
      "freq": "Actual Mid 1 Q4"
    },
    {
      "id": "fin-essay-abstar",
      "source": "Final Essay Blueprint (Lec 9 [77:58] · Ass #10 Part B)",
      "examGroup": "Final Essay Blueprint & Assignments",
      "lecture": "Lec 8–9: FA ⇔ RG & Parse Tree",
      "type": "Full 6-Part Essay",
      "topic": "a*b* Complete Pipeline",
      "shortLabel": "GUARANTEED FINAL ESSAY SHAPE: a*b* (Set, Pattern, NFA, DFA, RG, Parse Trees)",
      "level": "hard",
      "question": "For the regular expression <strong><code>a*b*</code></strong>:<br>(a) Write in set notation (up to 6 strings).<br>(b) Describe the pattern in words.<br>(c) Draw the NFA.<br>(d) Find the Regular Grammar (RG).<br>(e) Show NFA computation, Leftmost Derivation, and Parse Trees for <code>aab</code> and <code>aba</code>.<br>(f) Draw the equivalent DFA.",
      "questionAr": "للتعبير المنتظم <strong><code>a*b*</code></strong> (نموذج السؤال المقالي للفاينال من ريكورد م8 و م9!):<br>(a) اكتب 6 كلمات في Set Notation · (b) وصف النمط · (c) رسم NFA · (d) استخراج RG · (e) تتبع واشتقاق وشجرة تحليل لـ <code>aab</code> و <code>aba</code> · (f) رسم DFA.",
      "answer": "<p><strong>(a) Set Notation (6 strings):</strong> <code>L(a*b*) = {λ, a, b, ab, aab, abb, ...}</code> <em>(Trap from Lec 9 [79:15]: Do NOT write only {λ, ab, aabb} — counts of a &amp; b are independent!)</em></p><p><strong>(b) Pattern:</strong> Zero or more <code>a</code>'s followed by zero or more <code>b</code>'s (equivalently: no <code>a</code> ever appears after a <code>b</code>).</p><p><strong>(c) NFA (2 states):</strong> <code>→q0*(loop a) —b→ q1*(loop b)</code> (<code>F = {q0, q1}</code>).</p><p><strong>(d) Regular Grammar (RG):</strong> Map <code>q0 → S</code>, <code>q1 → B</code> (both final ⇒ both get <code>| λ</code>):<br><strong><code>S → aS | bB | λ</code></strong> and <strong><code>B → bB | λ</code></strong>.</p><p><strong>(e) Computations &amp; Leftmost Derivations:</strong><br>• <strong><code>aab</code> (ACCEPTED):</strong> NFA: <code>q0 —a→ q0 —a→ q0 —b→ q1* ∈ F</code> ✓. Leftmost: <code>S ⇒ aS ⇒ aaS ⇒ aabB ⇒ aab</code>.<br>• <strong><code>aba</code> (REJECTED):</strong> NFA: <code>q0 —a→ q0 —b→ q1 —a→ stuck!</code> ✕. Derivation: <code>S ⇒ aS ⇒ abB</code> (no rule for <code>B</code> generating <code>a</code>!).</p><p><strong>(f) Equivalent DFA (3 states):</strong> Add dead state <code>q2</code> with <code>q1* —a→ q2(loop a,b)</code>!</p><div class='diagram-box'><svg viewBox=\"0 0 740 295\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Final Essay Blueprint: FA ⇔ Regular Grammar &amp; Parse Tree for a*b* (Lec 8 Ex. 1 · Ass #10)\">\n  <defs>\n    <marker id=\"arr-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-farg\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"291\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">Final Essay Blueprint: FA ⇔ Regular Grammar &amp; Parse Tree for a*b* (Lec 8 Ex. 1 · Ass #10)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">States → Non-terminals (q0→S, q1→B) · Transitions → Rules · Accept states → add | λ</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Left: FA -->\n  <rect x=\"20\" y=\"68\" width=\"236\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.2\"/>\n  <text x=\"138\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">1. NFA / FA for a*b*</text>\n  <line x1=\"32\" y1=\"174\" x2=\"61\" y2=\"174\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-farg)\"/>\n  <text x=\"44\" y=\"166\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"88\" cy=\"174\" r=\"24\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"88\" cy=\"174\" r=\"19\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"88\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"var(--text)\">q0 (S)</text>\n  <circle cx=\"202\" cy=\"174\" r=\"24\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"202\" cy=\"174\" r=\"19\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"202\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"var(--text)\">q1 (B)</text>\n  <path d=\"M 78 151 C 62 110, 114 110, 98 149\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-farg)\"/>\n  <text x=\"88\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <path d=\"M 192 151 C 176 110, 228 110, 212 149\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-farg)\"/>\n  <text x=\"202\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">b</text>\n  <line x1=\"112\" y1=\"174\" x2=\"175\" y2=\"174\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-farg)\"/>\n  <text x=\"144\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">b</text>\n  <text x=\"138\" y=\"254\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text-soft)\">F = {q0, q1} → both have λ</text>\n\n  <!-- Middle: Regular Grammar & Leftmost Derivation -->\n  <rect x=\"270\" y=\"68\" width=\"222\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--primary)\" stroke-width=\"1.3\"/>\n  <text x=\"381\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">2. Regular Grammar (RG)</text>\n  <text x=\"286\" y=\"118\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">S → aS | bB | λ</text>\n  <text x=\"286\" y=\"140\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">B → bB | λ</text>\n  <line x1=\"284\" y1=\"154\" x2=\"478\" y2=\"154\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  <text x=\"286\" y=\"175\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--success)\">✓ Leftmost Derivation (aab):</text>\n  <text x=\"286\" y=\"195\" font-size=\"11\" fill=\"var(--text)\">S ⇒ aS ⇒ aaS ⇒ aabB ⇒ aab</text>\n  <text x=\"286\" y=\"222\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--danger)\">✕ Stuck on 'aba':</text>\n  <text x=\"286\" y=\"242\" font-size=\"11\" fill=\"var(--text)\">S ⇒ aS ⇒ abB (no rule B→a!)</text>\n  <text x=\"286\" y=\"262\" font-size=\"10.5\" fill=\"var(--danger)\">⇒ 'aba' is REJECTED</text>\n\n  <!-- Right: Parse Tree for aab -->\n  <rect x=\"506\" y=\"68\" width=\"214\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--success)\" stroke-width=\"1.3\"/>\n  <text x=\"613\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">3. Parse Tree (aab)</text>\n  <!-- Level 0: S -->\n  <circle cx=\"600\" cy=\"112\" r=\"13\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n  <text x=\"600\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <!-- Level 1: a, S -->\n  <line x1=\"592\" y1=\"123\" x2=\"564\" y2=\"144\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <line x1=\"608\" y1=\"123\" x2=\"628\" y2=\"144\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"556\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">a</text>\n  <circle cx=\"634\" cy=\"154\" r=\"13\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n  <text x=\"634\" y=\"158\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <!-- Level 2: a, S -->\n  <line x1=\"626\" y1=\"165\" x2=\"598\" y2=\"186\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <line x1=\"642\" y1=\"165\" x2=\"660\" y2=\"186\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"590\" y=\"198\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">a</text>\n  <circle cx=\"666\" cy=\"196\" r=\"13\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.6\"/>\n  <text x=\"666\" y=\"200\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <!-- Level 3: b, B -->\n  <line x1=\"658\" y1=\"207\" x2=\"634\" y2=\"226\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <line x1=\"674\" y1=\"207\" x2=\"686\" y2=\"226\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"626\" y=\"238\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">b</text>\n  <circle cx=\"690\" cy=\"236\" r=\"13\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.6\"/>\n  <text x=\"690\" y=\"240\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">B</text>\n  <!-- Level 4: lambda -->\n  <line x1=\"690\" y1=\"249\" x2=\"690\" y2=\"262\" stroke=\"var(--text)\" stroke-width=\"1.5\"/>\n  <text x=\"690\" y=\"272\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n\n</svg></div>",
      "answerAr": "<p><strong>ده أهم سؤال مقالي في المنهج كله!</strong> د. إمام أكد في م8 [62:10] إنه جاء في امتحان الترم اللي فات، وفي م9 [77:58] قال «ده شكل سؤال مقالي ممكن يجي في الفاينال بـ 5 أو 6 أجزاء»:<br>لاحظ إن القاعدة الصحيحة تماماً هي <code>S → aS | bB | λ</code> و <code>B → bB | λ</code>، وللـ DFA بنضيف Dead State <code>q2</code> لما ييجي <code>a</code> بعد <code>b</code>.</p>",
      "marks": "Final Essay Blueprint!",
      "freq": "Came Last Term + Lec 9 [77:58]"
    },
    {
      "id": "rec-lec9-bonus",
      "source": "Lec 9 Audio [75:32] & Ass #10 Part A (5-Mark Bonus!)",
      "examGroup": "Recording Board Examples",
      "lecture": "Lec 8–9: Finite Language Trap",
      "type": "RE & Grammar Trick",
      "topic": "Finite {a, ab, abb, abbb}",
      "shortLabel": "5-Mark Bonus Trick: RE & Grammar for {a, ab, abb, abbb}",
      "level": "trap",
      "question": "Find a Regular Expression AND a Grammar for:<br>1) <code>L₁ = {a, ab, abb, abbb}</code><br>2) <code>L₂ = {λ, a, aa, ..., aⁿ, ...}</code>",
      "questionAr": "أوجد التعبير المنتظم والقاعدة (Grammar) لكل من:<br>1) <code>{a, ab, abb, abbb}</code> (سؤال البونص 5 درجات في م9!)<br>2) <code>{λ, a, aa, ..., aⁿ, ...}</code>",
      "answer": "<p><strong>1) <code>L₁ = {a, ab, abb, abbb}</code> (FINITE — only 4 strings!):</strong><br>• <strong>RE:</strong> <strong><code>a + ab + abb + abbb</code></strong> (or <code>a(λ + b + bb + bbb)</code>). <strong>TRAP:</strong> NEVER write <code>ab*</code> — that is INFINITE!<br>• <strong>Grammar:</strong> <code>S → a | ab | abb | abbb</code> (Type 3 Regular).</p><p><strong>2) <code>L₂ = {λ, a, aa, ...}</code> (INFINITE):</strong><br>• <strong>RE:</strong> <strong><code>a*</code></strong><br>• <strong>Grammar:</strong> <code>S → aS | λ</code>.</p>",
      "answerAr": "<p><strong>فخ البونص بـ 5 درجات [75:32]:</strong> اللغة الأولى <strong>منتهية (4 كلمات فقط!)</strong> — أغلب الطلبة وقعوا وكتبوا <code>ab*</code>! الإجابة الصح <strong><code>a + ab + abb + abbb</code></strong> والقاعدة <code>S → a | ab | abb | abbb</code>.</p>",
      "marks": "5-Mark Bonus!",
      "freq": "Lec 9 Audio [75:32]"
    },
    {
      "id": "rec-lec5-ex1",
      "source": "Lec 5 Audio [13:35] · Lec 6 Slide 13",
      "examGroup": "Recording Board Examples",
      "lecture": "Lecs 4–6: Subset Construction",
      "type": "NFA → DFA Table",
      "topic": "7-State Subset Construction",
      "shortLabel": "Convert 3-state NFA {q0,q1,q2} (F={q1}) to DFA via Table Method",
      "level": "hard",
      "question": "Convert the NFA <code>Q={q0,q1,q2}, Σ={0,1}, start=q0, F={q1}</code> with <code>q0(0→{q0,q1}, 1→{q1})</code>, <code>q1(0→{q2}, 1→{q2})</code>, <code>q2(0→∅, 1→{q2})</code> to an equivalent DFA using Dr. Emam's preferred <strong>Transition Table Method</strong>.",
      "questionAr": "حوّل الـ NFA المعطى في م5 وم6 سلايد 13 إلى DFA مكافئ باستخدام <strong>طريقة الجدول المفضلة للدكتور</strong>.",
      "answer": "<p><strong>Max States Check:</strong> <code>|2^Q| = 2³ = 8</code> (actual reachable = <strong>7 states</strong>; <code>{q0,q2}</code> unreachable).</p><div class='table-wrap'><table class='study-table'><thead><tr><th>Accept?</th><th>DFA State</th><th>On 0</th><th>On 1</th></tr></thead><tbody><tr><td>Start</td><td><code>{q0}</code></td><td><code>{q0, q1}</code></td><td><code>{q1}</code></td></tr><tr><td>★ Final</td><td><code>{q1}</code></td><td><code>{q2}</code></td><td><code>{q2}</code></td></tr><tr><td>—</td><td><code>{q2}</code></td><td><code>∅</code></td><td><code>{q2}</code> <em>(fixes slide typo {q21}!)</em></td></tr><tr><td>★ Final</td><td><code>{q0, q1}</code></td><td><code>{q0, q1, q2}</code></td><td><code>{q1, q2}</code></td></tr><tr><td>★ Final</td><td><code>{q1, q2}</code></td><td><code>{q2}</code></td><td><code>{q2}</code></td></tr><tr><td>★ Final</td><td><code>{q0, q1, q2}</code></td><td><code>{q0, q1, q2}</code></td><td><code>{q1, q2}</code></td></tr><tr><td>Trap</td><td><code>∅</code></td><td><code>∅</code></td><td><code>∅</code></td></tr></tbody></table></div>",
      "answerAr": "<p>لاحظ تصحيح الخطأ المطبعي في سلايد 13 (<code>{q21}</code> صوابها <code>{q2}</code> كما حلها الدكتور على السبورة في م5 [20:10]!). وأي صف فيه <code>q1</code> يصبح حالة قبول (4 حالات قبول + حالة المصيدة <code>∅</code>).</p>",
      "freq": "Lec 5 Full Board Walkthrough"
    },
    {
      "id": "rec-lec6-ex2",
      "source": "Lec 5 Ex. 2 · Lec 6 Ex. 2 · Sheet 4 Q3 · Sheet 6 Q6",
      "examGroup": "Recording Board Examples",
      "lecture": "Lecs 5–6: NFA-λ → DFA",
      "type": "NFA-λ → DFA + RE",
      "topic": "The Most Repeated NFA-λ!",
      "shortLabel": "Convert NFA-λ (q0-a→q1*(a)-λ→q2-b→q0) to DFA AND find its RE",
      "level": "hard",
      "question": "Given the NFA-λ <code>→q0 —a→ q1*(loop a) —λ→ q2 —b→ q0</code>:<br>1) Convert it to an equivalent DFA via <code>λ</code>-closure.<br>2) Find its equivalent Regular Expression via State Elimination.",
      "questionAr": "للآلة الأكثر تكراراً في المنهج (م5 وم6 وشيت 4 س3 وشيت 6 س6):<br>1) حوّلها إلى DFA باستخدام <code>λ-closure</code>.<br>2) أوجد التعبير المنتظم لها بـ State Elimination.",
      "answer": "<p><strong>Part 1 — Subset Construction with λ-Closure:</strong><br>• Start: <code>λ({q0}) = {q0}</code>.<br>• <code>T_D({q0}, a) = λ({q1}) = {q1, q2}*</code> · <code>T_D({q0}, b) = ∅</code>.<br>• <code>T_D({q1, q2}, a) = λ({q1}) ∪ ∅ = {q1, q2}*</code> · <code>T_D({q1, q2}, b) = ∅ ∪ λ({q0}) = {q0}</code>.<br>• <code>T_D(∅, a) = T_D(∅, b) = ∅</code> (Trap State).</p><div class='diagram-box'><svg viewBox=\"0 0 740 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"NFA-λ → DFA via λ-Closure (Lec 5 Ex. 2 · Lec 6 Ex. 2 · Sheet 4 Q3 · Sheet 6 Q6)\">\n  <defs>\n    <marker id=\"arr-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-nfal\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">NFA-λ → DFA via λ-Closure (Lec 5 Ex. 2 · Lec 6 Ex. 2 · Sheet 4 Q3 · Sheet 6 Q6)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Trap Warning: q1 —λ→ q2 gives δ*(q0, a) = {q1, q2} AND δ*(q1, b) = {q0} (pre- &amp; post-λ closure!)</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Left: NFA-lambda -->\n  <rect x=\"20\" y=\"66\" width=\"326\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--border)\" stroke-width=\"1.2\"/>\n  <text x=\"183\" y=\"88\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--primary)\">NFA-λ M  (F = {q1})</text>\n  <line x1=\"36\" y1=\"168\" x2=\"65\" y2=\"168\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-nfal)\"/>\n  <text x=\"48\" y=\"160\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"88\" cy=\"168\" r=\"20\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"88\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"195\" cy=\"168\" r=\"20\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"195\" cy=\"168\" r=\"15\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"195\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"300\" cy=\"168\" r=\"20\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"300\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <line x1=\"108\" y1=\"168\" x2=\"172\" y2=\"168\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"140\" y=\"159\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n  <path d=\"M 185 149 C 169 108, 221 108, 205 147\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.9\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"195\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text)\">a</text>\n  <line x1=\"215\" y1=\"168\" x2=\"277\" y2=\"168\" stroke=\"var(--warn)\" stroke-width=\"2.2\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"246\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n  <path d=\"M 294 188 Q 195 246 95 190\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-nfal)\"/>\n  <text x=\"195\" y=\"236\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b</text>\n\n  <line x1=\"354\" y1=\"168\" x2=\"390\" y2=\"168\" stroke=\"var(--primary)\" stroke-width=\"3\" marker-end=\"url(#arr-p-nfal)\"/>\n\n  <!-- Right: DFA M' -->\n  <rect x=\"398\" y=\"66\" width=\"322\" height=\"206\" rx=\"10\" fill=\"var(--surface-alt)\" stroke=\"var(--success)\" stroke-width=\"1.4\"/>\n  <text x=\"559\" y=\"88\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"var(--success)\">DFA M'  (No λ edges!)</text>\n  <line x1=\"422\" y1=\"152\" x2=\"451\" y2=\"152\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-nfal)\"/>\n  <text x=\"434\" y=\"144\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"476\" cy=\"152\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"476\" y=\"157\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--text)\">{q0}</text>\n  <circle cx=\"636\" cy=\"152\" r=\"28\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"636\" cy=\"152\" r=\"23\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"636\" y=\"157\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">{q1,q2}</text>\n  <circle cx=\"535\" cy=\"236\" r=\"20\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"535\" y=\"241\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">∅</text>\n  <path d=\"M 498 145 Q 553 128 606 144\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-nfal)\"/>\n  <text x=\"553\" y=\"131\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n  <path d=\"M 608 162 Q 553 178 500 160\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"2\" marker-end=\"url(#arr-t-nfal)\"/>\n  <text x=\"553\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b</text>\n  <path d=\"M 626 125 C 610 84, 662 84, 646 123\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.9\" marker-end=\"url(#arr-g-nfal)\"/>\n  <text x=\"636\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--success)\">a</text>\n  <line x1=\"489\" y1=\"170\" x2=\"521\" y2=\"218\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-nfal)\"/>\n  <text x=\"492\" y=\"205\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n  <path d=\"M 555 229 C 598 216, 598 256, 555 243\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"1.8\" marker-end=\"url(#arr-r-nfal)\"/>\n  <text x=\"603\" y=\"240\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--danger)\">a, b (Trap)</text>\n\n</svg></div><p><strong>Part 2 — State Elimination (Sheet 6 Q6):</strong> Eliminate <code>q2</code> → edge <code>q1 —b→ q0</code>. Eliminate <code>q0</code> → <code>S —a→ q1</code> + loop <code>ba</code> on <code>q1</code>. Total loop on <code>q1</code> = <code>(a + ba)*</code>. Final RE: <strong><code>a(a + ba)*</code></strong>!</p>",
      "answerAr": "<p><strong>الآلة دي اتكررت 4 مرات في المنهج والشيتات!</strong> ركّز على فخّين: (1) بعد قراءة <code>a</code> من <code>q0</code> لازم تعمل <code>λ-closure</code> فتوصل لـ <code>{q1, q2}</code>، (2) عند <code>b</code> من <code>{q1, q2}</code> بترجع لـ <code>{q0}</code> مش <code>∅</code>! والـ RE بتاعها <strong><code>a(a + ba)*</code></strong>.</p>",
      "freq": "Repeated 4× (Lec 5, Lec 6, Sh4 Q3, Sh6 Q6)"
    },
    {
      "id": "asg9-q11",
      "source": "Assignment #9 — Q11 (Lec 7 Slide 39)",
      "examGroup": "Final Essay Blueprint & Assignments",
      "lecture": "Lec 7: FA → RE State Elimination",
      "type": "FA → RE (4-State DFA)",
      "topic": "4-State DFA → (a+b)*abb",
      "shortLabel": "Transform the 4-state DFA (Assignment #9 Q11) into a Regular Expression",
      "level": "hard",
      "question": "Transform the 4-state DFA from Assignment #9 Q11 into a Regular Expression using State Elimination:<br><code>→0(b→0, a→1)</code>, <code>1(a→1, b→2)</code>, <code>2(a→1, b→3)</code>, <code>3*(a→1, b→0)</code>.",
      "questionAr": "حوّل الـ DFA ذو الـ 4 حالات في Assignment #9 س11 (آخر مسألة في م7) إلى Regular Expression بخوارزمية State Elimination.",
      "answer": "<p><strong>Step 1 (Add S &amp; F):</strong> Add <code>S —λ→ 0</code> and <code>3 —λ→ F</code> (unmark 3).</p><p><strong>Step 2 (Eliminate state 2):</strong> Only incoming is <code>1 —b→ 2</code>; outgoing are <code>2 —a→ 1</code> and <code>2 —b→ 3</code>:<br>• New loop on <code>1</code>: <code>a + ba</code>.<br>• New edge <code>1 → 3</code>: <code>bb</code>.</p><p><strong>Step 3 (Eliminate state 3):</strong> Incoming <code>1 —bb→ 3</code>; outgoing <code>3 —a→ 1</code>, <code>3 —b→ 0</code>, <code>3 —λ→ F</code>:<br>• New loop on <code>1</code>: <code>a + ba + bba</code>.<br>• New edge <code>1 → 0</code>: <code>bbb</code>.<br>• New edge <code>1 → F</code>: <code>bb</code>.</p><p><strong>Step 4 (Eliminate state 0):</strong> <code>S—λ→0</code>, loop <code>0—b→0</code>, <code>0—a→1</code>, <code>1—bbb→0</code>:<br>• <code>S → 1</code>: <code>b*a</code>.<br>• New loop on <code>1</code>: <code>a + ba + bba + bbb b* a = (a + ba + bba + bbb b* a)</code> = all ways to return to <code>1</code>.<br>• Actually simplify via recognition check: notice state <code>0</code>=seen nothing, <code>1</code>=ends in <code>a</code>, <code>2</code>=ends in <code>ab</code>, <code>3*</code>=ends in <code>abb</code>!<br>• <strong>Simplified Exact RE: <code>(a + b)* abb</code></strong> (all strings ending with <code>abb</code>)!</p>",
      "answerAr": "<p>بعد حذف الحالات بالترتيب <code>2 ← 3 ← 0 ← 1</code> والتبسيط (أو بملاحظة معنى الحالات: 0=بداية، 1=انتهى بـ a، 2=انتهى بـ ab، 3*=انتهى بـ abb) نجد إن اللغة هي كل السلاسل المنتهية بـ <code>abb</code> ← التعبير الأبسط: <strong><code>(a + b)* abb</code></strong>!</p>",
      "freq": "Lec 7 Flagged Key Practice Problem!"
    },
    {
      "id": "rec-lec7-refa",
      "source": "Lec 7 Slides 24–27 & 33–37 (Audio [41:54–75:38])",
      "examGroup": "Recording Board Examples",
      "lecture": "Lec 7: RE ↔ FA Algorithms",
      "type": "RE → FA & FA → RE",
      "topic": "a*+ab, (ab)* & a(a+b)*",
      "shortLabel": "Dr. Emam's Worked RE→FA (a*+ab, (ab)*) & FA→RE (a(a+b)*)",
      "level": "medium",
      "question": "1) Convert <code>a* + ab</code> and <code>(ab)*</code> to FA using Dr. Emam's 4 Top-Down rules.<br>2) Convert the DFA <code>→0(a→1*, b→2_dead)</code>, <code>1*(a,b→1*)</code>, <code>2(a,b→2)</code> to RE using State Elimination.",
      "questionAr": "1) حوّل <code>a* + ab</code> و <code>(ab)*</code> إلى FA بالقواعد الأربع.<br>2) حوّل الـ DFA ذو الـ 3 حالات في م7 سلايد 33 إلى RE بالـ State Elimination.",
      "answer": "<p><strong>1a) <code>a* + ab</code>:</strong> Start <code>S —[a*+ab]→ F</code> → Rule 2 (parallel <code>a*</code> and <code>ab</code>) → Rule 3 on bottom (<code>S—a→q1—b→F</code>) → Rule 4 on top (<code>S—λ→k(loop a)—λ→F</code>).</p><p><strong>1b) <code>(ab)*</code>:</strong> Start <code>S —[(ab)*]→ F</code> → Rule 4 (<code>S—λ→k—λ→F</code> with loop <code>k—[ab]→k</code>) → Rule 3 on self-loop inserts <code>m</code> forming a <strong>2-state cycle</strong> <code>k —a→ m —b→ k</code>!</p><p><strong>2) FA → RE:</strong> Add <code>S—λ→0</code> and <code>1—λ→F</code>, merge <code>a,b → a+b</code>, <strong>delete dead state 2 first!</strong> Eliminate <code>0</code>: <code>∅ + λ·∅*·a = a</code> (since <code>∅* = λ</code>!). Eliminate <code>1</code>: <code>∅ + a(a+b)*λ = </code><strong><code>a(a+b)*</code></strong>!</p><div class='diagram-box'><svg viewBox=\"0 0 740 316\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"FA → RE State Elimination Algorithm (Lec 7 Slides 33–37)\">\n  <defs>\n    <marker id=\"arr-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-f2r\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"312\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">FA → RE State Elimination Algorithm (Lec 7 Slides 33–37)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Formula: new(i,j) = old(i,j) + old(i,k)·old(k,k)*·old(k,j)  |  Shortcut: Delete Dead State 2 First!</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <!-- Step 1: Normalized with S, F, dead state 2 -->\n  <text x=\"34\" y=\"76\" font-size=\"12\" font-weight=\"800\" fill=\"var(--primary)\">Step 1–3: Add S (λ→0), add single F (1→λ), merge (a,b → a+b), then DROP Dead State 2:</text>\n  <line x1=\"41\" y1=\"154\" x2=\"70\" y2=\"154\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-f2r)\"/>\n  <text x=\"53\" y=\"146\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"92\" cy=\"154\" r=\"19\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"92\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <circle cx=\"222\" cy=\"154\" r=\"19\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"222\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">0</text>\n  <circle cx=\"372\" cy=\"154\" r=\"19\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"372\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">1</text>\n  <circle cx=\"512\" cy=\"154\" r=\"19\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"512\" cy=\"154\" r=\"14\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"512\" y=\"159\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">F</text>\n  <circle cx=\"295\" cy=\"244\" r=\"19\" fill=\"var(--danger-soft)\" stroke=\"var(--danger)\" stroke-width=\"2.2\"/>\n  <text x=\"295\" y=\"249\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">2</text>\n\n  <line x1=\"111\" y1=\"154\" x2=\"200\" y2=\"154\" stroke=\"var(--warn)\" stroke-width=\"2\" marker-end=\"url(#arr-f2r)\"/>\n  <text x=\"156\" y=\"145\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n\n  <line x1=\"241\" y1=\"154\" x2=\"350\" y2=\"154\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-f2r)\"/>\n  <text x=\"296\" y=\"145\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a</text>\n\n  <path d=\"M 362 136 C 346 95, 398 95, 382 134\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"1.9\" marker-end=\"url(#arr-p-f2r)\"/>\n  <text x=\"372\" y=\"101\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a + b</text>\n\n  <line x1=\"391\" y1=\"154\" x2=\"490\" y2=\"154\" stroke=\"var(--warn)\" stroke-width=\"2\" marker-end=\"url(#arr-f2r)\"/>\n  <text x=\"441\" y=\"145\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--warn)\">λ</text>\n\n  <line x1=\"234\" y1=\"170\" x2=\"281\" y2=\"227\" stroke=\"var(--danger)\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\" marker-end=\"url(#arr-r-f2r)\"/>\n  <text x=\"247\" y=\"207\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--danger)\">b</text>\n  <text x=\"330\" y=\"249\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"var(--danger)\">✕ Dead State (no exit → delete!)</text>\n\n  <!-- Step 2: Final Result -->\n  <rect x=\"546\" y=\"106\" width=\"174\" height=\"184\" rx=\"10\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"1.6\"/>\n  <text x=\"633\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">Eliminate 0, then 1:</text>\n  <text x=\"633\" y=\"152\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text)\">new(S,1) = ∅ + λ·∅*·a</text>\n  <text x=\"633\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--primary)\">= a  (since ∅* = λ!)</text>\n  <text x=\"633\" y=\"192\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--text)\">new(S,F) = ∅ + a(a+b)*λ</text>\n  <circle cx=\"580\" cy=\"244\" r=\"16\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"580\" y=\"249\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">S</text>\n  <circle cx=\"686\" cy=\"244\" r=\"16\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"686\" cy=\"244\" r=\"11\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"686\" y=\"249\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"var(--text)\">F</text>\n  <line x1=\"596\" y1=\"244\" x2=\"667\" y2=\"244\" stroke=\"var(--success)\" stroke-width=\"2\" marker-end=\"url(#arr-g-f2r)\"/>\n  <text x=\"633\" y=\"230\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">a(a+b)*</text>\n\n</svg></div>",
      "answerAr": "<p>في <code>(ab)*</code> احذر تفرد اللوب لخط مستقيم (م7 [46:48]) — لازم يبقى دورة من حالتين <code>k —a→ m —b→ k</code>! وفي State Elimination احذف الحالة الميتة <code>2</code> أول خطوة فتتحل في خطوتين وتطلع <strong><code>a(a+b)*</code></strong>.</p>",
      "freq": "Lec 7 Core Worked Examples"
    },
    {
      "id": "asg3-q1-q2",
      "source": "Assignments #3 & #4 (Lec 3 Slides 41–42)",
      "examGroup": "Final Essay Blueprint & Assignments",
      "lecture": "Lec 3: DFA & L*",
      "type": "Assignments #3 & #4",
      "topic": "L*, DFA Table & 4 DFA Designs",
      "shortLabel": "Solve Assignments #3 & #4 (Q1–Q7: L*, Table Trace, wb, λ or ends in 0, 2nd=b, ≤3 a's)",
      "level": "medium",
      "question": "1) If <code>L = {a, ab}</code>, which of <code>{bb, aaa, λ}</code> is NOT in <code>L*</code>?<br>2) DFA table <code>q0*(0→q2, 1→q1), q1(0→q3, 1→q0), q2(0→q0, 1→q3), q3(0→q1, 1→q2)</code>: test <code>w = 110101</code> and <code>u = 01101</code>.<br>3) Design DFAs for: (Q4) <code>{wb | w ∈ {a}*}</code>, (Q5) <code>λ</code> or ends in <code>0</code>, (Q6) <code>b</code> as 2nd letter, (Q7) at most 3 <code>a</code>'s.",
      "questionAr": "حل تمارين Assignments #3 & #4 (س1 إلى س7 من محاضرة 3).",
      "answer": "<p><strong>Q1:</strong> <code>bb ∉ L*</code> (every string in <code>L={a,ab}</code> starts with <code>a</code>, so no string in <code>L*</code> can start with <code>b</code>! Meanwhile <code>aaa = a·a·a ∈ L*</code> and <code>λ ∈ L*</code>).</p><p><strong>Q2:</strong> Note this DFA accepts <strong>even # of 0's AND even # of 1's</strong> (<code>q0*</code> = EE)!<br>• <code>w = 110101</code> (two 0's, four 1's → both even): <code>q0→q1→q0→q2→q3→q1→q0*</code> ⇒ <strong>ACCEPTED ✓</strong>!<br>• <code>u = 01101</code> (two 0's, three 1's → odd 1's): <code>q0→q2→q3→q2→q0→q1</code> ⇒ <strong>REJECTED ✕</strong>!</p><p><strong>Q4 (<code>a*b</code>):</strong> <code>→q0(a→q0, b→q1*)</code>, <code>q1*(a,b→q_dead)</code>.<br><strong>Q5 (<code>λ</code> or ends in 0):</strong> 2 states: <code>→q0*(0→q0*, 1→q1)</code>, <code>q1(0→q0*, 1→q1)</code>.<br><strong>Q6 (2nd letter is <code>b</code>):</strong> 4 states: <code>→q0 —a,b→ q1 —b→ q2*(loop a,b)</code>, <code>q1 —a→ q_dead(loop a,b)</code>.<br><strong>Q7 (At most 3 <code>a</code>'s):</strong> 5 states: <code>→q0*→q1*→q2*→q3*</code> on <code>a</code> (each loops on <code>b</code>), <code>q3* —a→ q4_dead(loop a,b)</code>.</p>",
      "answerAr": "<p>في س1: <code>bb</code> لا تنتمي لـ <code>L*</code> لأن كل كلمة في <code>L</code> تبدأ بـ <code>a</code>. وفي س2 الجدول ده بيقبل عدد زوجي من الأصفار وعدد زوجي من الوحايد معاً (<code>110101</code> مقبولة و<code>01101</code> مرفوضة).</p>",
      "freq": "Lec 3 Official Assignments"
    },
    {
      "id": "asg7-all",
      "source": "Assignment #7 (Lec 6 Slide 31)",
      "examGroup": "Final Essay Blueprint & Assignments",
      "lecture": "Lec 6: NFA & L*",
      "type": "Assignment #7 (Q1–Q4)",
      "topic": "NFA a+, L* Errata & Language Equation",
      "shortLabel": "Solve Assignment #7 Q1–Q4 (including Q3 Two-Answer Errata & Q4 Finding L)",
      "level": "trap",
      "question": "1) Language of NFA <code>→q0(loop a) —a→ q1*</code>?<br>2) <code>L={a,ab}</code>: which is NOT in <code>L*</code>? (a. <code>bb</code>, b. <code>aaa</code>, c. <code>λ</code>)<br>3) <code>L={ab, bb}</code>: which is NOT in <code>L*</code>? (a. <code>abab</code>, b. <code>abbb</code>, c. <code>bbb</code>, d. <code>bbba</code>)<br>4) Find <code>L</code> in: <code>{a, ab, λ} · L = {b, ab, ba, aba, abb, abba}</code>.",
      "questionAr": "حل Assignment #7 بالكامل (م6 سلايد 31 — شامل تنبيه س3 ومعادلة اللغات س4).",
      "answer": "<p><strong>Q1:</strong> At least one <code>a</code> ⇒ <strong><code>a⁺ = {a, aa, aaa, ...}</code></strong>.<br><strong>Q2:</strong> <strong><code>a. bb</code></strong>.<br><strong>Q3 (⚠️ Slide Errata!):</strong> Every string in <code>{ab, bb}*</code> has <strong>even length</strong> AND <strong>ends in <code>b</code></strong>! Thus <strong>BOTH <code>c. bbb</code> (odd length 3) AND <code>d. bbba</code> (ends in <code>a</code>)</strong> are NOT in <code>L*</code>!<br><strong>Q4:</strong> Since <code>λ ∈ {a, ab, λ}</code>, every string in <code>L</code> must appear unchanged in the RHS! Testing <strong><code>b. L = {b, ba}</code></strong>: <code>a·{b,ba}={ab,aba}</code>, <code>ab·{b,ba}={abb,abba}</code>, <code>λ·{b,ba}={b,ba}</code> → Union = exact RHS ✓! Answer: <strong><code>b. L = {b, ba}</code></strong>.</p>",
      "answerAr": "<p>تنبيه مهم على س3: في السلايد اختيارين غلط مع بعض (<code>bbb</code> طوله فردي و<code>bbba</code> آخره <code>a</code> الاتنين مش في <code>L*</code>). وفي س4 لأن <code>λ</code> موجودة في المجموعة الأولى، نختار <strong><code>L = {b, ba}</code></strong> ونتأكد بالضرب.</p>",
      "freq": "Lec 6 Official Assignment"
    },
    {
      "id": "asg8-all",
      "source": "Assignments #8 & #9 (Lec 7 Slides 38–39, Q1–Q10)",
      "examGroup": "Final Essay Blueprint & Assignments",
      "lecture": "Lec 7: Regular Expressions",
      "type": "RE Construction (10 Qs)",
      "topic": "Writing REs for 10 Languages",
      "shortLabel": "Solve Assignments #8 & #9 Q1–Q10 (Exactly 1 a, ≥1 a, 3rd letter is b, etc.)",
      "level": "medium",
      "question": "Find Regular Expressions for:<br>1) Exactly one <code>a</code> over <code>{a,b,c}</code> · 2) Exactly one <code>a</code> over <code>{a,b}</code> · 3) At least one <code>a</code> over <code>{a,b,c}</code> · 4) <code>{λ, a, b, ca, bc, cca, bcc, ...}</code> · 5) <code>{awa | w∈{a,b}*}</code> · 6) <code>{abw | w∈{a,b}*}</code> · 7) <code>{a,b,c,d}</code> · 8) <code>{wba | w∈{a,b}*}</code> · 9) <code>b</code> as 3rd letter over <code>{a,b}</code> · 10) Language of <code>a(a+b)</code>.",
      "questionAr": "أوجد التعبير المنتظم لكل اللغات الـ 10 في Assignments #8 & #9 (م7 سلايد 38–39).",
      "answer": "<p>1) <code>(b+c)* a (b+c)*</code> (Practice Q14!)<br>2) <code>b* a b*</code><br>3) <code>(a+b+c)* a (a+b+c)*</code><br>4) <strong><code>λ + c*a + bc*</code></strong> (generates <code>λ</code>, <code>a, ca, cca...</code>, and <code>b, bc, bcc...</code>!)<br>5) <code>a(a+b)*a</code><br>6) <code>ab(a+b)*</code><br>7) <code>a + b + c + d</code><br>8) <code>(a+b)*ba</code><br>9) <strong><code>(a+b)(a+b) b (a+b)*</code></strong> (2 arbitrary chars, then <code>b</code> at pos 3, then anything!)<br>10) <code>L(a(a+b)) = {aa, ab}</code>.</p>",
      "answerAr": "<p>إجابات سريعة ومركّزة لكل الـ 10 نقط في أسايمنت 8 و 9 — ركّز على رقم 4 (<code>λ + c*a + bc*</code>) ورقم 9 (الحرف التالت <code>b</code>: أول حرفين <code>(a+b)(a+b)</code> ثم <code>b</code> ثم <code>(a+b)*</code>).</p>",
      "freq": "Lec 7 Official Assignments"
    },
    {
      "id": "rec-lec8-expr",
      "source": "Lec 8 Audio [18:18–44:25] (Board Derivations)",
      "examGroup": "Recording Board Examples",
      "lecture": "Lec 8: Grammars & Parse Trees",
      "type": "CFG Derivations",
      "topic": "Arithmetic a*a+a, Identifier acm23 & abbbc",
      "shortLabel": "Derive a*a+a (E,T,F), acm23 (I,L,D) & abbbc (S→aBc)",
      "level": "medium",
      "question": "1) Using <code>E→E+T|T, T→T*F|F, F→(E)|a</code>, derive <code>a*a+a</code>.<br>2) Using Identifier grammar <code>I→L|ID|IL, L→a..z, D→0..9</code>, derive <code>acm23</code> and explain why <code>23acm</code> is rejected.<br>3) Using <code>S→aBc, B→bB|λ</code>, find <code>L(G)</code> and derive <code>abbbc</code>.",
      "questionAr": "1) اشتق <code>a*a+a</code> من قاعدة التعبيرات الحسابية.<br>2) اشتق <code>acm23</code> من قاعدة المتغيرات ووضّح سبب رفض <code>23acm</code>.<br>3) أوجد اللغة واشتق <code>abbbc</code> من <code>S→aBc, B→bB|λ</code>.",
      "answer": "<p><strong>1) <code>a*a+a</code>:</strong> <code>E ⇒ E+T ⇒ T+T ⇒ T*F+T ⇒ F*F+T ⇒ a*F+T ⇒ a*a+T ⇒ a*a+F ⇒ a*a+a</code> ✓.</p><p><strong>2) <code>acm23</code>:</strong> <code>I ⇒ ID ⇒ IDD ⇒ ILDD ⇒ ILLDD ⇒ LLLDD ⇒* acm23</code> ✓. <code>23acm</code> is rejected because every derivation from <code>I</code> must start leftmost with <code>L</code> (a letter, never a digit <code>D</code>!).</p><p><strong>3) <code>S→aBc, B→bB|λ</code>:</strong> <code>L(G) = a b* c</code>. Derivation: <code>S ⇒ aBc ⇒ abBc ⇒ abbBc ⇒ abbbBc ⇒ abbbc</code> ✓.</p>",
      "answerAr": "<p>كل الثلاث أمثلة حلّهم الدكتور خطوة بخطوة على السبورة في م8 — لاحظ إن في قاعدة المتغيرات <code>I</code> لازم دايماً يبدأ بحرف <code>L</code> مش رقم <code>D</code>.</p>",
      "freq": "Lec 8 Audio Board Examples"
    },
    {
      "id": "rec-lec8-bb-rg",
      "source": "Lec 8 Audio [66:53–70:52] (Slide 21)",
      "examGroup": "Recording Board Examples",
      "lecture": "Lec 8: FA ⇔ RG",
      "type": "NFA/DFA → RE & RG",
      "topic": "Contains 'bb' in 4 Representations!",
      "shortLabel": "Represent 'Contains bb' as NFA, DFA, RE & Regular Grammar",
      "level": "medium",
      "question": "For the language <code>L = strings over {a,b} containing 'bb'</code>, show ALL FOUR equivalent representations (NFA, DFA, RE, and Regular Grammar from both NFA &amp; DFA).",
      "questionAr": "للغة «السلاسل التي تحتوي على <code>bb</code>»، اعرض الـ 4 تمثيلات المتكافئة: NFA و DFA و RE و Regular Grammar.",
      "answer": "<p><strong>1) From NFA:</strong> <code>→q0(a,b→q0; b→q1) —b→ q2*(a,b→q2*)</code><br>• RE: <code>(a + b)* bb (a + b)*</code><br>• RG: <code>q0 → a q0 | b q0 | b q1</code> · <code>q1 → b q2</code> · <code>q2 → a q2 | b q2 | λ</code>.</p><p><strong>2) From DFA:</strong> <code>→q0(a→q0, b→q1)</code>, <code>q1(a→q0, b→q2*)</code>, <code>q2*(a,b→q2*)</code><br>• RE: <code>(a + ba)* bb (a + b)*</code><br>• RG: <code>q0 → a q0 | b q1</code> · <code>q1 → a q0 | b q2</code> · <code>q2 → a q2 | b q2 | λ</code>.</p>",
      "answerAr": "<p>مقارنة رائعة بتوضح إزاي نفس اللغة بتتكتب بأربع طرق متكافئة (لاحظ إن <code>q2</code> هي حالة القبول الوحيدة فبنضيف لها <code>| λ</code> فقط!).</p>",
      "freq": "Lec 8 Slide 21"
    },
    {
      "id": "rec-lec9-pda1",
      "source": "Lec 9 Slides 19–34 (Audio [46:20–64:28])",
      "examGroup": "Recording Board Examples",
      "lecture": "Lec 9: Pushdown Automata",
      "type": "NPDA Design & Trace",
      "topic": "NPDA for aⁿbⁿ (n ≥ 0) + aaabbb / aab",
      "shortLabel": "Design CFG & NPDA for {aⁿbⁿ | n ≥ 0} and trace aaabbb (accept) & aab (reject)",
      "level": "hard",
      "question": "1) Write CFGs for <code>{aⁿbⁿ | n ≥ 0}</code> AND <code>{aⁿbⁿ | n ≥ 1}</code>.<br>2) Construct the 4-state NPDA for <code>{aⁿbⁿ | n ≥ 0}</code>.<br>3) Trace <code>aaabbb</code> and <code>aab</code>, and list the <strong>3 mandatory PDA acceptance conditions</strong>.",
      "questionAr": "1) اكتب CFG لـ <code>aⁿbⁿ</code> لحالتي <code>n ≥ 0</code> و <code>n ≥ 1</code>.<br>2) صمّم الـ NPDA.<br>3) تتبع <code>aaabbb</code> و <code>aab</code> واذكر شروط قبول الـ PDA الثلاثة.",
      "answer": "<p><strong>1) CFGs:</strong> <code>n ≥ 0</code>: <code>S → aSb | λ</code> · <code>n ≥ 1</code>: <code>S → aSb | ab</code>.</p><div class='diagram-box'><svg viewBox=\"0 0 740 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"NPDA #1: L(M) = { aⁿbⁿ | n ≥ 0 }  (Lec 9 Slides 19–34 · CFG: S → aSb | λ)\">\n  <defs>\n    <marker id=\"arr-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-pda1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">NPDA #1: L(M) = { aⁿbⁿ | n ≥ 0 }  (Lec 9 Slides 19–34 · CFG: S → aSb | λ)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">Edge format: input, pop → push  |  Trap: Do NOT put 'a,ε→a' loop directly on accept state q0!</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <line x1=\"34\" y1=\"172\" x2=\"63\" y2=\"172\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-pda1)\"/>\n  <text x=\"46\" y=\"164\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"88\" cy=\"172\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"88\" cy=\"172\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"88\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"248\" cy=\"172\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"248\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"418\" cy=\"172\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"418\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n  <circle cx=\"578\" cy=\"172\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"578\" cy=\"172\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"578\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q3</text>\n\n  <line x1=\"110\" y1=\"172\" x2=\"223\" y2=\"172\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-pda1)\"/>\n  <text x=\"166\" y=\"162\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--warn)\">ε, ε → ε</text>\n\n  <path d=\"M 238 151 C 222 110, 274 110, 258 149\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"1.9\" marker-end=\"url(#arr-p-pda1)\"/>\n  <text x=\"248\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary)\">a, ε → a  (Push)</text>\n\n  <line x1=\"270\" y1=\"172\" x2=\"393\" y2=\"172\" stroke=\"var(--text)\" stroke-width=\"2\" marker-end=\"url(#arr-pda1)\"/>\n  <text x=\"331\" y=\"162\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--teal)\">b, a → ε</text>\n\n  <path d=\"M 408 151 C 392 110, 444 110, 428 149\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"1.9\" marker-end=\"url(#arr-t-pda1)\"/>\n  <text x=\"418\" y=\"116\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--teal)\">b, a → ε  (Pop)</text>\n\n  <line x1=\"440\" y1=\"172\" x2=\"553\" y2=\"172\" stroke=\"var(--success)\" stroke-width=\"2\" marker-end=\"url(#arr-g-pda1)\"/>\n  <text x=\"496\" y=\"162\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--success)\">ε, $ → $</text>\n\n  <!-- Visual Stack on right -->\n  <text x=\"676\" y=\"84\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--primary)\">Stack (aaabbb)</text>\n  <rect x=\"646\" y=\"96\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.4\"/>\n  <text x=\"676\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">a</text>\n  <rect x=\"646\" y=\"128\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.4\"/>\n  <text x=\"676\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">a</text>\n  <rect x=\"646\" y=\"160\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"1.4\"/>\n  <text x=\"676\" y=\"178\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--text)\">a</text>\n  <rect x=\"646\" y=\"192\" width=\"60\" height=\"28\" rx=\"4\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.6\"/>\n  <text x=\"676\" y=\"210\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--warn)\">$</text>\n\n  <!-- Bottom 3 conditions banner -->\n  <rect x=\"28\" y=\"232\" width=\"684\" height=\"42\" rx=\"8\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"1.2\"/>\n  <text x=\"370\" y=\"250\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--success)\">3 Mandatory PDA Accept Conditions (Lec 9 [63:41]):</text>\n  <text x=\"370\" y=\"266\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text)\">(1) Input completely consumed  +  (2) Stack empty (only $ remains)  +  (3) End in an accept state (q0 or q3)</text>\n\n</svg></div><p><strong>2) Traces:</strong><br>• <code>aaabbb</code>: <code>q0 —ε,ε→ε→ q1</code> → push <code>a,a,a</code> (stack <code>aaa$</code>) → 1st <code>b</code> pops <code>a</code> to <code>q2</code> → remaining two <code>b</code>'s pop <code>a,a</code> (stack <code>$</code>) → <code>ε,$→$</code> to <code>q3*</code> ⇒ <strong>ACCEPTED ✓</strong>.<br>• <code>aab</code>: pushes <code>a,a</code> → pops one <code>a</code> at <code>q2</code> → input ends at non-accept state <code>q2</code> with <code>a</code> left on stack ⇒ <strong>REJECTED ✕</strong>.</p><p><strong>3) 3 Mandatory PDA Accept Conditions [63:41]:</strong> (1) Input fully consumed, (2) Stack empty (only <code>$</code>), (3) Machine ends in an accept state.</p>",
      "answerAr": "<p><strong>فخ مهم نبه عليه الدكتور [55:06]:</strong> ممنوع تحط لوب <code>a,ε→a</code> على حالة البداية والقبول <code>q0</code> مباشرة، عشان ما تقبلش كلمات زي <code>a</code> و<code>aa</code>! لازم تخرج من <code>q0</code> بـ <code>ε,ε→ε</code> إلى <code>q1</code> الأول.</p>",
      "freq": "Lec 9 Core Exam Example"
    },
    {
      "id": "rec-lec9-pda2",
      "source": "Lec 9 Slides 35–48 (Audio [64:29–74:34])",
      "examGroup": "Recording Board Examples",
      "lecture": "Lec 9: Pushdown Automata",
      "type": "NPDA Design & Trace",
      "topic": "Even Palindromes {v vᴿ} + abba / abbb",
      "shortLabel": "Design CFG & NPDA for Even Palindromes {v vᴿ} and trace abba, abbb & abbba",
      "level": "hard",
      "question": "Construct the CFG and 3-state NPDA for even-length palindromes <code>L = {v vᴿ | v ∈ {a, b}*}</code>. Trace <code>abba</code>, <code>abbb</code>, and explain what happens on odd-length <code>abbba</code>.",
      "questionAr": "صمّم الـ CFG والـ NPDA للـ Palindromes الزوجية <code>{v vᴿ}</code>، وتتبع <code>abba</code> و<code>abbb</code>، ووضّح مصير الكلمة الفردية <code>abbba</code>.",
      "answer": "<p><strong>CFG:</strong> <code>S → aSa | bSb | λ</code> (Even palindromes only; add <code>| a | b</code> for all palindromes including odd).</p><div class='diagram-box'><svg viewBox=\"0 0 740 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"NPDA #2: Even Palindromes L(M) = { v vᴿ | v ∈ {a,b}* }  (Lec 9 Slides 35–48)\">\n  <defs>\n    <marker id=\"arr-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--text)\"/>\n    </marker>\n    <marker id=\"arr-p-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--primary)\"/>\n    </marker>\n    <marker id=\"arr-t-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--teal)\"/>\n    </marker>\n    <marker id=\"arr-r-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--danger)\"/>\n    </marker>\n    <marker id=\"arr-g-pda2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"var(--success)\"/>\n    </marker>\n  </defs>\n  <rect x=\"2\" y=\"2\" width=\"736\" height=\"286\" rx=\"12\" fill=\"var(--surface)\" stroke=\"var(--border)\" stroke-width=\"1.5\"/>\n  <text x=\"370\" y=\"26\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\">NPDA #2: Even Palindromes L(M) = { v vᴿ | v ∈ {a,b}* }  (Lec 9 Slides 35–48)</text>\n  <text x=\"370\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-soft)\">CFG: S → aSa | bSb | λ  |  Nondeterministic ε-move guesses exact midpoint (accepts 'abba', rejects 'abbb' &amp; 'abbba')</text>\n  <line x1=\"24\" y1=\"54\" x2=\"716\" y2=\"54\" stroke=\"var(--border)\" stroke-width=\"1\"/>\n  \n  <line x1=\"72\" y1=\"178\" x2=\"101\" y2=\"178\" stroke=\"var(--primary)\" stroke-width=\"2.2\" marker-end=\"url(#arr-p-pda2)\"/>\n  <text x=\"84\" y=\"170\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary)\">start</text>\n  <circle cx=\"126\" cy=\"178\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"126\" y=\"183\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q0</text>\n  <circle cx=\"366\" cy=\"178\" r=\"22\" fill=\"var(--primary-soft)\" stroke=\"var(--primary)\" stroke-width=\"2.2\"/>\n  <text x=\"366\" y=\"183\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q1</text>\n  <circle cx=\"596\" cy=\"178\" r=\"22\" fill=\"var(--success-soft)\" stroke=\"var(--success)\" stroke-width=\"2.2\"/>\n  <circle cx=\"596\" cy=\"178\" r=\"17\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"1.8\"/>\n  <text x=\"596\" y=\"183\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"var(--text)\">q2</text>\n\n  <!-- q0 push loop (2 lines cleanly above loop) -->\n  <path d=\"M 116 157 C 98 112, 154 112, 136 155\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" marker-end=\"url(#arr-p-pda2)\"/>\n  <text x=\"126\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--primary)\">a, ε → a</text>\n  <text x=\"126\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--primary)\">b, ε → b</text>\n  <text x=\"126\" y=\"75\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--text-soft)\">1. Push v on stack</text>\n\n  <!-- Midpoint guess -->\n  <line x1=\"148\" y1=\"178\" x2=\"341\" y2=\"178\" stroke=\"var(--warn)\" stroke-width=\"2.2\" marker-end=\"url(#arr-pda2)\"/>\n  <text x=\"245\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--warn)\">ε, ε → ε</text>\n  <text x=\"245\" y=\"198\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--warn)\">2. Guess middle of input</text>\n\n  <!-- q1 pop loop -->\n  <path d=\"M 356 157 C 338 112, 394 112, 376 155\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"2\" marker-end=\"url(#arr-t-pda2)\"/>\n  <text x=\"366\" y=\"108\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--teal)\">a, a → ε</text>\n  <text x=\"366\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--teal)\">b, b → ε</text>\n  <text x=\"366\" y=\"75\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--text-soft)\">3. Pop &amp; match vᴿ</text>\n\n  <!-- Accept check -->\n  <line x1=\"388\" y1=\"178\" x2=\"571\" y2=\"178\" stroke=\"var(--success)\" stroke-width=\"2.2\" marker-end=\"url(#arr-g-pda2)\"/>\n  <text x=\"480\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"var(--success)\">ε, $ → $</text>\n  <text x=\"480\" y=\"198\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--success)\">4. Empty stack → Accept!</text>\n\n  <!-- Bottom note -->\n  <rect x=\"28\" y=\"232\" width=\"684\" height=\"42\" rx=\"8\" fill=\"var(--warn-soft)\" stroke=\"var(--warn)\" stroke-width=\"1.2\"/>\n  <text x=\"370\" y=\"250\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"var(--warn)\">Why NPDA is Strictly Stronger than DPDA:</text>\n  <text x=\"370\" y=\"266\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--text)\">Even palindrome vvᴿ has NO center marker → requires Nondeterminism! (Odd wcwᴿ has marker 'c' → DPDA works!)</text>\n\n</svg></div><p><strong>Traces:</strong><br>• <strong><code>abba</code>:</strong> Push <code>a</code>, push <code>b</code> (stack <code>ba$</code>) → guess middle via <code>ε,ε→ε</code> to <code>q1</code> → pop <code>b</code> on <code>b</code>, pop <code>a</code> on <code>a</code> → <code>ε,$→$</code> to <code>q2*</code> ⇒ <strong>ACCEPTED ✓</strong>.<br>• <strong><code>abbb</code>:</strong> After pushing <code>a,b</code> and popping <code>b</code>, remaining input is <code>b</code> while stack top is <code>a</code> → no transition ⇒ <strong>REJECTED ✕</strong>.<br>• <strong><code>abbba</code> (odd length = 5):</strong> <strong>REJECTED ✕</strong> by this machine (only accepts even lengths!).</p>",
      "answerAr": "<p>الآلة دي بتعتمد على <strong>اللاحتمية (Nondeterminism)</strong> عشان تخمن منتصف الكلمة بانتقال <code>ε,ε→ε</code> لأن مفيش علامة وسطية زي <code>c</code>، وهي تقبل الأطوال الزوجية فقط (<code>abbba</code> مرفوضة!).</p>",
      "freq": "Lec 9 Core Exam Example"
    },
    {
      "id": "sh1-prob",
      "source": "Sheet 1 (Q4, Q7, Q8, Q10, Q11, Q12)",
      "examGroup": "Sheet 1",
      "lecture": "Lec 1: Math Preliminaries",
      "type": "Math Pack",
      "topic": "De Morgan, 2^(mn), Equivalence, Bijective & C4",
      "shortLabel": "Sheet 1 Core Exam Pack (De Morgan, Relations Count, Equivalence, Bijective, Graph C4)",
      "level": "easy",
      "question": "Solve key Sheet 1 problems:<br>• Q7: Total relations from A (|A|=3) to B (|B|=4).<br>• Q8: Check if <code>R={(1,1),(2,2),(3,3),(1,2),(2,1)}</code> on <code>{1,2,3}</code> is an Equivalence relation.<br>• Q10–Q11: Classify <code>f:{a,b,c}→{1,2,3,4}</code> (a→4,b→2,c→1) and <code>g(x)=3x−5</code> on <code>ℝ→ℝ</code>.<br>• Q12: Degrees &amp; circuit in 4-cycle <code>C₄</code>.",
      "questionAr": "حل أهم مسائل شيت 1 (عدد العلاقات، علاقة التكافؤ، تصنيف الدوال، ودرجات الجراف C4).",
      "answer": "<p>• <strong>Q7:</strong> <code>2^(3×4) = 2¹² = 4096</code>.<br>• <strong>Q8:</strong> Reflexive ✓ + Symmetric ✓ + Transitive ✓ ⇒ <strong>Equivalence Relation ✓</strong>.<br>• <strong>Q10:</strong> Injective ✓, NOT Surjective (3 unmapped) ⇒ NOT Bijective.<br>• <strong>Q11:</strong> <code>3x−5</code> is Injective ✓ &amp; Surjective ✓ ⇒ <strong>Bijective ✓</strong>.<br>• <strong>Q12:</strong> Every vertex has degree 2; contains circuit <code>v1→v2→v3→v4→v1</code>.</p>",
      "answerAr": "<p>• س7: <code>2^12 = 4096</code> علاقة.<br>• س8: علاقة تكافؤ لأنها انعكاسية ومتماثلة ومتعدية.<br>• س10: واحد لواحد فقط وليست شاملة (العنصر 3 بدون أصل).<br>• س11: دالة خطية على ℝ ← Bijective.<br>• س12: درجة كل رأس = 2 وبها دورة مغلقة.</p>"
    },
    {
      "id": "sh2-prob",
      "source": "Sheet 2 (Visual Q4, Q6, Q12 & Q15)",
      "examGroup": "Sheet 2",
      "lecture": "Lec 3: DFA Analysis & Design",
      "type": "Visual DFAs & Divisibility",
      "topic": "01+1+0, ab(bb)*c, Even Trailing 0s & Mod 99,999",
      "shortLabel": "Solve the 4 trickiest problems in Sheet 2 (Q4, Q6, Q12, Q15)",
      "level": "hard",
      "question": "1) Q4: Language of <code>→A(1→B(loop 1)→0→D*, 0→C→1→E*)</code>.<br>2) Q6: Language of <code>→A—a→B—b→C(b→B, c→D*)</code>.<br>3) Q12: Language of <code>→q1(0→q1, 1→q2), q2*(0→q3, 1→q2), q3(0→q2, 1→q2)</code>.<br>4) Q15: Minimum DFA states for binary numbers divisible by 99,999.",
      "questionAr": "حل أصعب 4 مسائل في شيت 2 (الرسومات Q4 و Q6 والجدول Q12 وسؤال القسمة على 99,999).",
      "answer": "<p>1) <strong>Q4:</strong> <code>01 + 1⁺0</code>.<br>2) <strong>Q6:</strong> <code>ab(bb)*c</code> (odd number of <code>b</code>'s between <code>a</code> and <code>c</code>).<br>3) <strong>Q12:</strong> Binary strings containing ≥1 <code>1</code> AND ending with an <strong>even number of <code>0</code>'s</strong> after the last <code>1</code>.<br>4) <strong>Q15:</strong> <strong>99,999 states</strong> (one state per remainder <code>0 .. 99,998</code> using <code>δ(r, x) = (2r + x) mod k</code>!).</p>",
      "answerAr": "<p>1) <code>01 + 1⁺0</code> · 2) <code>ab(bb)*c</code> (عدد فردي من b) · 3) بها 1 على الأقل وتنتهي بعدد زوجي من الأصفار · 4) <strong>99,999 حالة</strong> (قاعدة البواقي <code>mod k</code>).</p>"
    },
    {
      "id": "sh3-prob",
      "source": "Sheet 3 (Q8, Q13, Q15 & Q17)",
      "examGroup": "Sheet 3",
      "lecture": "Lecs 4–5: NFA & Subset Constr.",
      "type": "NFA → DFA Tables",
      "topic": "3rd-from-end, Q13 Table & 2nd-last=1",
      "shortLabel": "Solve key Sheet 3 conversions (Q8, Q13, Q15 2nd-last=1, Q17)",
      "level": "hard",
      "question": "1) Q8: NFA for <code>1</code> in 3rd position from end (and min DFA states).<br>2) Q13: Subset Construction for <code>A(a→{A,B}, b→{C}), B(a→{A}, b→{B}), C*(b→{A,B})</code>.<br>3) Q15: NFA &amp; equivalent 4-state DFA for <strong>2nd last symbol = 1</strong>.",
      "questionAr": "حل أهم تحويلات شيت 3 (س8، جدول س13، وس15 الرمز قبل الأخير = 1).",
      "answer": "<p>1) <strong>Q8:</strong> 4-state NFA <code>q0(0,1)—1→q1—0,1→q2—0,1→q3*</code> (Min DFA = <code>2³ = 8</code> states!).<br>2) <strong>Q13:</strong> 5 reachable DFA states: <code>→{A}(a→{A,B}, b→{C})</code>, <code>{A,B}(a→{A,B}, b→{B,C})</code>, <code>{C}*(a→∅, b→{A,B})</code>, <code>{B,C}*(a→{A}, b→{A,B})</code>, <code>∅(a,b→∅)</code>.<br>3) <strong>Q15:</strong> 3-state NFA → <strong>4-state DFA</strong>: <code>→{q0}</code>, <code>{q0,q1}</code>, <code>{q0,q2}*</code>, <code>{q0,q1,q2}*</code> (remembering last 2 bits = <code>2² = 4</code> states!).</p>",
      "answerAr": "<p>تذكر القاعدة الذهبية للامتحان: معرفة الرمز رقم <code>k</code> من النهاية على <code>{0,1}</code> يحتاج <code>k+1</code> حالة في الـ NFA لكنه يحتاج <strong><code>2ᵏ</code> حالة في الـ DFA</strong>!</p>"
    },
    {
      "id": "sh4-prob",
      "source": "Sheet 4 (Q1, Q2 & Q7 Parity DFA)",
      "examGroup": "Sheet 4",
      "lecture": "Lec 6: ε-NFA & Parity DFA",
      "type": "ε-NFA → DFA & 4-State Parity",
      "topic": "Sheet 4 Q1, Q2 & Even a's Even b's",
      "shortLabel": "Solve Sheet 4 Q1 (ε-NFA), Q2 (ε-NFA) & Q7 (Even a's AND Even b's)",
      "level": "medium",
      "question": "1) Q1: Convert <code>→A(0)—ε→B(1)—ε→C*(0,1)</code> to DFA.<br>2) Q2: Convert <code>→A—0→B(1)—ε→C(0)—1→D*</code> to NFA.<br>3) Q7: Construct DFA for even # of <code>a</code>'s AND even # of <code>b</code>'s.",
      "questionAr": "حل شيت 4 س1 و س2 (تحويل ε-NFA) وس7 (عدد زوجي من a وعدد زوجي من b معاً).",
      "answer": "<p>1) <strong>Q1:</strong> <code>λ(A)={A,B,C}*</code>, <code>λ(B)={B,C}*</code>, <code>λ(C)={C}*</code>. DFA: <code>{A,B,C}*(0→{A,B,C}, 1→{B,C})</code>, <code>{B,C}*(0→{C}, 1→{B,C})</code>, <code>{C}*(0,1→{C})</code> → <code>L=(0+1)*</code>.<br>2) <strong>Q2:</strong> NFA without ε: <code>A(0→{B,C})</code>, <code>B(0→{C}, 1→{B,C,D})</code>, <code>C(0→{C}, 1→{D})</code>, <code>D*</code> → <code>L=01*0*1</code>.<br>3) <strong>Q7:</strong> 4 states <code>{EE*, OE, EO, OO}</code>; <code>a</code> flips 1st parity, <code>b</code> flips 2nd parity!</p>",
      "answerAr": "<p>س7 مسألة كلاسيكية جداً: شبكة 2×2 فيها 4 حالات <code>EE*</code> (بداية وقبول)، <code>OE</code>، <code>EO</code>، <code>OO</code> — كل <code>a</code> تقلب خانة الـ a وكل <code>b</code> تقلب خانة الـ b!</p>"
    },
    {
      "id": "sh5-6-prob",
      "source": "Sheets 5 & 6 (Q5/Q1, Q6/Q2, Q7/Q3 & No Runs > 2)",
      "examGroup": "Sheet 5",
      "lecture": "Lec 7: RE ↔ FA",
      "type": "RE & State Elimination",
      "topic": "No aaa, (ab+ba)* & 0*1*",
      "shortLabel": "Solve key RE & State Elimination problems from Sheets 5 & 6",
      "level": "hard",
      "question": "1) Sheet 5 Q2c: RE over <code>{a,b,c}</code> with NO runs of <code>a</code>'s longer than 2 (no <code>aaa</code>).<br>2) Sheet 5 Q6 / Sheet 6 Q2: State Elimination on <code>→q1* ↔ q2 (a,b)</code>, <code>q1* ↔ q3 (b,a)</code>, dead <code>q4</code>.<br>3) Sheet 5 Q7 / Sheet 6 Q3: State Elimination on <code>→q1*(0)—1→q2*(1)—0→q3_dead</code>.",
      "questionAr": "حل أهم مسائل شيت 5 و 6 (ممنوع 3 a متتالية + تحويل الرسومات إلى RE).",
      "answer": "<p>1) <strong>No <code>aaa</code>:</strong> Any block of 0, 1, or 2 <code>a</code>'s before each <code>b</code> or <code>c</code>, plus optional trailing 0–2 <code>a</code>'s: <strong><code>(b + c + ab + ac + aab + aac)*(λ + a + aa)</code></strong>!<br>2) <strong>Sheet 5 Q6 / Sh 6 Q2:</strong> Drop dead <code>q4</code> → two cycles <code>ab</code> and <code>ba</code> on <code>q1*</code> ⇒ <strong><code>(ab + ba)*</code></strong>.<br>3) <strong>Sheet 5 Q7 / Sh 6 Q3:</strong> Drop dead <code>q3</code> ⇒ <code>0* + 0*11* = </code><strong><code>0*1*</code></strong>.</p>",
      "answerAr": "<p>في «ممنوع <code>aaa</code>» كل <code>b</code> أو <code>c</code> يسبقها 0 أو 1 أو 2 من <code>a</code> على الأكثر، وفي الآخر نسمح بـ <code>(λ + a + aa)</code>.</p>"
    },
    {
      "id": "sh7-prob",
      "source": "Sheet 7 (Q5, Q7, Q10 & Q11)",
      "examGroup": "Sheet 7",
      "lecture": "Lec 8: Grammars & Trees",
      "type": "CFG & Derivation Trees",
      "topic": "Sheet 7 Visual DFA + Derivation Trees",
      "shortLabel": "Solve Sheet 7 Q10 (acbabc) & Q11 (abaabaa) Derivation Trees",
      "level": "medium",
      "question": "1) Q10: <code>S→aAB, A→Bba, B→bB|c</code> — obtain the derivation tree for <code>w = acbabc</code>.<br>2) Q11: <code>S→a | aAS, A→bS</code> — obtain the derivation tree for <code>w = abaabaa</code>.",
      "questionAr": "أوجد الاشتقاق وشجرة التحليل لـ <code>acbabc</code> (شيت 7 س10) و <code>abaabaa</code> (شيت 7 س11).",
      "answer": "<p><strong>1) Q10 (<code>acbabc</code>):</strong> <code>S ⇒ aAB ⇒ aBbaB ⇒ acbaB ⇒ acbabB ⇒ acbabc</code> ✓.<br><strong>2) Q11 (<code>abaabaa</code>):</strong> <code>S ⇒ aAS ⇒ abSS ⇒ abaS ⇒ abaaAS ⇒ abaabSS ⇒ abaabaS ⇒ abaabaa</code> ✓.</p>",
      "answerAr": "<p>ابدأ دايماً من <code>S</code> وفك المتغير الأيسر أولاً (Leftmost Derivation) ثم ارسم الشجرة بحيث أوراقها من اليسار لليمين تعطي الكلمة بالظبط.</p>"
    },
    {
      "id": "sh8-prob",
      "source": "Sheet 8 (All 7 PDA Designs: Q1–Q7)",
      "examGroup": "Sheet 8",
      "lecture": "Lec 9: Pushdown Automata",
      "type": "PDA Constructions",
      "topic": "aⁿbᵐaⁿ, aⁿb²ⁿ, a²ⁿbⁿ, aᵐbᵐcⁿ & wcwᴿ",
      "shortLabel": "Master Comparison Table of ALL 7 Sheet 8 PDA Stack Strategies",
      "level": "hard",
      "question": "Summarize the exact Push/Pop stack strategies for all 7 languages in Sheet 8: (1) <code>0ⁿ1ⁿ</code>, (2) <code>wwᴿ (w∈(a+b)⁺)</code>, (3) <code>aⁿbᵐaⁿ</code>, (4) <code>aⁿb²ⁿ</code>, (5) <code>a²ⁿbⁿ</code>, (6) <code>aᵐbᵐcⁿ</code>, (7) <code>w c wᴿ</code>.",
      "questionAr": "قارن ولخّص استراتيجية الـ Stack لكل الـ 7 لغات في شيت 8 (مهم جداً للـ MCQ والمقالي!).",
      "answer": "<p>• <strong>Q1 <code>0ⁿ1ⁿ</code>:</strong> Push <code>0</code>, pop <code>0</code> on <code>1</code>.<br>• <strong>Q2 <code>wwᴿ</code> (non-empty):</strong> Push ≥1 char, guess midpoint <code>ε,ε→ε</code>, pop matching reverse (NPDA!).<br>• <strong>Q3 <code>aⁿbᵐaⁿ</code>:</strong> Push 1st <code>a</code>'s, <strong>ignore <code>b</code>'s (<code>b,ε→ε</code>)</strong>, pop <code>a</code> on 2nd <code>a</code>'s.<br>• <strong>Q4 <code>aⁿb²ⁿ</code>:</strong> <strong>Push TWO <code>a</code>'s per <code>a</code></strong>, pop ONE <code>a</code> per <code>b</code>.<br>• <strong>Q5 <code>a²ⁿbⁿ</code>:</strong> <strong>Push ONE <code>a</code> per <code>a</code></strong>, pop TWO <code>a</code>'s per <code>b</code> (Practice Q29!).<br>• <strong>Q6 <code>aᵐbᵐcⁿ</code>:</strong> Push <code>a</code>, pop on <code>b</code>, <strong>read <code>c</code>'s without touching stack (<code>c,ε→ε</code>)</strong> (Practice Q20!).<br>• <strong>Q7 <code>w c wᴿ</code>:</strong> Push <code>w</code>, see marker <code>c</code> (<code>c,ε→ε</code> — NO guessing!), pop <code>wᴿ</code> (DPDA!).</p>",
      "answerAr": "<p>احفظ الفرق بين <code>aⁿb²ⁿ</code> (Push اتنين لكل a، و Pop واحد لكل b) و <code>a²ⁿbⁿ</code> (Push واحد لكل a، و Pop اتنين لكل b) عشان بيجوا كفخ مباشر في الامتحان (Practice Q29)!</p>",
      "freq": "High-Yield PDA Exam Pack"
    }
  ],
  "extraMcqs": [
    {
      "id": "pr-01",
      "unit": "Lec 1: Math Preliminaries",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q1",
      "q": "If C = {p, q, r, s, t}, how many elements does the power set P(C) have?",
      "qAr": "إذا كانت C = {p, q, r, s, t}، فكم عدد عناصر مجموعة القوى P(C)؟",
      "options": [
        "32",
        "25",
        "10",
        "5"
      ],
      "correct": 0,
      "expEn": "|P(C)| = 2^|C| = 2^5 = 32.",
      "expAr": "عدد عناصر مجموعة القوى = 2^5 = 32 عنصراً (شيت التدريب س1)."
    },
    {
      "id": "pr-02",
      "unit": "Lec 1: Math Preliminaries",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q2",
      "q": "If |A| = 2 and |B| = 5, how many different relations from A to B are possible?",
      "qAr": "إذا كان |A| = 2 و |B| = 5، فكم عدد العلاقات المختلفة الممكنة من A إلى B؟",
      "options": [
        "1024",
        "32",
        "10",
        "100"
      ],
      "correct": 0,
      "expEn": "|A × B| = 2 × 5 = 10 pairs, so total relations = 2^10 = 1024.",
      "expAr": "عدد الأزواج = 10، إذن عدد العلاقات = 2^10 = 1024 (شيت التدريب س2)."
    },
    {
      "id": "pr-03",
      "unit": "Lec 1: Math Preliminaries",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q3",
      "q": "Let U = {1, 2, …, 10}, A = {2, 4, 6, 8} and B = {4, 8, 10}. What is A − B?",
      "qAr": "للمجموعات U={1..10} و A={2,4,6,8} و B={4,8,10}، ما ناتج A − B؟",
      "options": [
        "{4, 8}",
        "{2, 6}",
        "{2, 4, 6, 8, 10}",
        "{10}"
      ],
      "correct": 1,
      "expEn": "Elements in A not in B: remove 4 and 8 → {2, 6}.",
      "expAr": "العناصر الموجودة في A وغير الموجودة في B هي {2, 6} (شيت التدريب س3)."
    },
    {
      "id": "pr-04",
      "unit": "Lec 1: Math Preliminaries",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q4",
      "q": "Let f: ℝ → ℝ be defined by f(x) = 2x + 7. The function f is:",
      "qAr": "الدالة f: ℝ → ℝ المعرَّفة بـ f(x) = 2x + 7 تكون:",
      "options": [
        "Injective only",
        "Neither injective nor surjective",
        "Bijective",
        "Surjective only"
      ],
      "correct": 2,
      "expEn": "Linear function ax + b (a ≠ 0) on ℝ → ℝ is both 1-to-1 and Onto → Bijective!",
      "expAr": "الدالة الخطية ax+b (مع a≠0) على ℝ دائماً Injective و Surjective يعني Bijective (شيت التدريب س4)."
    },
    {
      "id": "pr-05",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q5",
      "q": "Which of the following is NOT part of the formal definition of a DFA M = (Q, Σ, δ, q0, F)?",
      "qAr": "أي مما يلي ليس جزءاً من التعريف الرسمي للـ DFA؟",
      "options": [
        "Transition function",
        "Set of final states",
        "Start state",
        "Stack alphabet"
      ],
      "correct": 3,
      "expEn": "Stack alphabet Γ belongs to Pushdown Automata (PDA 7-tuple), NOT DFA!",
      "expAr": "أبجدية الستاك Γ تخص الـ PDA فقط ولا توجد في الـ DFA (شيت التدريب س5)."
    },
    {
      "id": "pr-06",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q6",
      "q": "What is the minimum number of states (including the dead/trap state) in a DFA over {0, 1} that accepts all strings starting with '1'?",
      "qAr": "ما أقل عدد حالات (شامل الـ Trap State) في DFA على {0,1} يقبل السلاسل التي تبدأ بـ '1'؟",
      "options": [
        "2",
        "1",
        "4",
        "3"
      ],
      "correct": 3,
      "expEn": "3 states: q0 (start), q1* (accept after leading 1, loops 0,1), q2 (trap after leading 0, loops 0,1).",
      "expAr": "3 حالات: البداية + حالة القبول بعد 1 + حالة المصيدة بعد 0 (شيت التدريب س6)."
    },
    {
      "id": "pr-07",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q7",
      "q": "Which regular expression describes the set {ε, 0, 00, 000, …}?",
      "qAr": "أي تعبير منتظم يصف المجموعة {ε, 0, 00, 000, …}؟",
      "options": [
        "0+",
        "0*",
        "(00)*",
        "00*"
      ],
      "correct": 1,
      "expEn": "0* (Kleene star) generates zero or more 0's, including the empty string ε/λ.",
      "expAr": "النجمة 0* تشمل صفر أو أكثر من الأصفار بما فيها الكلمة الفارغة (شيت التدريب س7)."
    },
    {
      "id": "pr-08",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q8",
      "q": "Which regular expression describes all strings over {0, 1} that begin with 0 and end with 1?",
      "qAr": "أي تعبير منتظم يصف كل السلاسل على {0,1} التي تبدأ بـ 0 وتنتهي بـ 1؟",
      "options": [
        "0*1*",
        "0(0+1)*",
        "(0+1)*01",
        "0(0+1)*1"
      ],
      "correct": 3,
      "expEn": "Fix 0 at the start, allow (0+1)* in the middle, and fix 1 at the end → 0(0+1)*1.",
      "expAr": "تثبيت 0 في البداية و 1 في النهاية مع (0+1)* في الوسط ← 0(0+1)*1 (شيت التدريب س8)."
    },
    {
      "id": "pr-09",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q9",
      "q": "The class of languages accepted by pushdown automata (PDAs) is exactly the class of:",
      "qAr": "فئة اللغات التي تقبلها آلات الـ Pushdown Automata هي بالضبط:",
      "options": [
        "All decidable languages",
        "Context-free languages",
        "Finite languages only",
        "Regular languages only"
      ],
      "correct": 1,
      "expEn": "PDAs (specifically NPDAs) recognize exactly Context-Free Languages (CFLs, Type 2).",
      "expAr": "آلات الـ PDA تقبل بالضبط فئة اللغات الخالية من السياق CFL (شيت التدريب س9)."
    },
    {
      "id": "pr-10",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q10",
      "q": "Consider the grammar S → aS | b. Which of the following strings is generated by it?",
      "qAr": "للقاعدة S → aS | b، أي كلمة من التالية يتم توليدها؟",
      "options": [
        "abb",
        "bb",
        "ba",
        "aab"
      ],
      "correct": 3,
      "expEn": "S ⇒ aS ⇒ aaS ⇒ aab! Every generated string has the form aⁿb (n ≥ 0).",
      "expAr": "S ⇒ aS ⇒ aaS ⇒ aab، والشكل العام aⁿb (شيت التدريب س10)."
    },
    {
      "id": "pr-11",
      "unit": "Lec 1: Math Preliminaries",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q11",
      "q": "Let A = {1, 2, 3} and R = {(1,1), (2,2), (3,3), (1,2), (2,3)}. The relation R is:",
      "qAr": "للمجموعة A={1,2,3} والعلاقة R={(1,1),(2,2),(3,3),(1,2),(2,3)}، تكون R:",
      "options": [
        "Reflexive and transitive but not symmetric",
        "Symmetric and transitive",
        "An equivalence relation",
        "Reflexive only"
      ],
      "correct": 3,
      "expEn": "Reflexive ✓ ((1,1),(2,2),(3,3)); NOT Symmetric ((2,1) missing); NOT Transitive ((1,2)&(2,3) exist but (1,3) is missing!) → Reflexive only!",
      "expAr": "انعكاسية فقط! ليست متماثلة لغياب (2,1)، وليست متعدية لغياب (1,3) (شيت التدريب س11)."
    },
    {
      "id": "pr-12",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q12",
      "q": "A DFA over {0, 1} has start state q1 and final state q2, with q1(0→q2, 1→q1) and q2(0→q2, 1→q1). Which language does it accept?",
      "qAr": "آلة DFA بدايتها q1 ونهايتها q2، عند 0 تذهب لـ q2 وعند 1 تذهب لـ q1 من أي حالة. ما اللغة؟",
      "options": [
        "Strings that start with 0",
        "Strings that end with 0",
        "Strings with an even number of 0's",
        "Strings that contain at least one 0"
      ],
      "correct": 1,
      "expEn": "Every '0' enters final q2 and every '1' enters q1 → final state depends solely on the last symbol → strings ending with 0!",
      "expAr": "أي 0 يوديك لـ q2* وأي 1 يوديك لـ q1 ← السلاسل المنتهية بـ 0 (شيت التدريب س12)."
    },
    {
      "id": "pr-13",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q13",
      "q": "What is the minimum number of states in a DFA over {a, b} that accepts all strings containing at least two a's?",
      "qAr": "ما أقل عدد حالات لـ DFA على {a,b} يقبل كل السلاسل التي تحتوي على حرفين a على الأقل؟",
      "options": [
        "5",
        "3",
        "4",
        "2"
      ],
      "correct": 1,
      "expEn": "3 states: 0 a's (q0), 1 a (q1), ≥2 a's (q2* final, loops on a,b).",
      "expAr": "3 حالات: صفر a، واحد a، واتنين فأكثر (قبول) (شيت التدريب س13)."
    },
    {
      "id": "pr-14",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q14",
      "q": "Which regular expression describes all strings over Σ = {a, b, c} that contain exactly one 'a'?",
      "qAr": "أي تعبير منتظم يصف كل السلاسل على {a,b,c} التي تحتوي على حرف 'a' واحد بالضبط؟",
      "options": [
        "(b+c)*a",
        "(a+b+c)*a(a+b+c)*",
        "(b+c)*a(b+c)*",
        "a(b+c)*"
      ],
      "correct": 2,
      "expEn": "Allow only b's and c's before and after the single mandatory 'a' → (b+c)*a(b+c)*.",
      "expAr": "نمنع a قبل وبعد الحرف الوحيد الثابت ← (b+c)*a(b+c)* (شيت التدريب س14)."
    },
    {
      "id": "pr-15",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q15",
      "q": "Which regular expression describes all strings over {0, 1} that end with 11?",
      "qAr": "أي تعبير منتظم يصف كل السلاسل على {0,1} التي تنتهي بـ 11؟",
      "options": [
        "1*1*",
        "(0+1)*11",
        "11(0+1)*",
        "(0+1)*1"
      ],
      "correct": 1,
      "expEn": "Any binary prefix (0+1)* followed by fixed suffix 11 → (0+1)*11.",
      "expAr": "أي بادئة ثنائية ثم 11 في الآخر ← (0+1)*11 (شيت التدريب س15)."
    },
    {
      "id": "pr-16",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q16",
      "q": "An NFA has 4 states. In the worst case, the equivalent DFA built by subset construction can have at most how many states?",
      "qAr": "آلة NFA بها 4 حالات. في أسوأ حالة، كم أقصى عدد حالات في الـ DFA المكافئ؟",
      "options": [
        "16",
        "8",
        "4",
        "24"
      ],
      "correct": 0,
      "expEn": "Worst-case subset construction states = |P(Q)| = 2^n = 2^4 = 16.",
      "expAr": "الحد الأقصى = 2^4 = 16 حالة (شيت التدريب س16)."
    },
    {
      "id": "pr-17",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q17",
      "q": "In an ε-NFA, there are ε-transitions q0 → q1 and q1 → q2 (and no others). What is ε-closure(q0)?",
      "qAr": "في ε-NFA توجد انتقالات ε من q0→q1 ومن q1→q2 فقط. ما هو ε-closure(q0)؟",
      "options": [
        "{q0, q1, q2}",
        "{q1, q2}",
        "{q0}",
        "{q0, q1}"
      ],
      "correct": 0,
      "expEn": "Always includes q0 itself plus all states reachable via 0 or more ε-moves → {q0, q1, q2}.",
      "expAr": "يشمل q0 نفسها وكل حالة تصلها بـ ε ← {q0, q1, q2} (شيت التدريب س17)."
    },
    {
      "id": "pr-18",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "practice",
      "level": "easy",
      "kind": "mcq",
      "tag": "Official Practice Q18",
      "q": "Which of the following strings belongs to L(a(a+b)*b)?",
      "qAr": "أي كلمة من التالية تنتمي إلى L(a(a+b)*b)؟",
      "options": [
        "ba",
        "a",
        "bb",
        "aab"
      ],
      "correct": 3,
      "expEn": "Must begin with 'a' and end with 'b' → 'aab' matches!",
      "expAr": "لازم تبدأ بـ a وتنتهي بـ b ← الكلمة aab صحيحة (شيت التدريب س18)."
    },
    {
      "id": "pr-19",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q19",
      "q": "The CFG with productions S → aSb | ab generates:",
      "qAr": "قاعدة CFG ذات القواعد S → aSb | ab تولّد اللغة:",
      "options": [
        "{aⁿbⁿ | n ≥ 0}",
        "{aⁿbᵐ | n, m ≥ 1}",
        "{(ab)ⁿ | n ≥ 1}",
        "{aⁿbⁿ | n ≥ 1}"
      ],
      "correct": 3,
      "expEn": "Smallest derived string is ab (n=1), then aabb (n=2), aaabbb (n=3)... → {aⁿbⁿ | n ≥ 1}.",
      "expAr": "أصغر كلمة هي ab (مفيش λ)، إذن n ≥ 1 ← {aⁿbⁿ | n ≥ 1} (شيت التدريب س19)."
    },
    {
      "id": "pr-20",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q20",
      "q": "In a PDA that accepts {aᵐbᵐcⁿ | m, n ≥ 1}, what is the role of the stack?",
      "qAr": "في PDA يقبل اللغة {aᵐbᵐcⁿ | m, n ≥ 1}، ما هو دور الـ Stack؟",
      "options": [
        "Counting all three symbols",
        "Matching a's with b's; the c's are read without stack operations",
        "Matching a's with c's",
        "Matching b's with c's"
      ],
      "correct": 1,
      "expEn": "m links a's and b's (push a, pop on b); n is independent so c's are read via (c, ε → ε) without touching the stack!",
      "expAr": "الـ Stack يطابق a مع b فقط، وتُقرأ c بدون عمليات على الـ Stack (شيت التدريب س20)."
    },
    {
      "id": "pr-21",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "practice",
      "level": "hard",
      "kind": "mcq",
      "tag": "Official Practice Q21",
      "q": "Let L be the set of binary strings that, read as binary numbers, are divisible by 7. What is the minimum number of states in a DFA for L?",
      "qAr": "ما أقل عدد حالات في DFA يقبل الأعداد الثنائية القابلة للقسمة على 7؟",
      "options": [
        "7",
        "3",
        "14",
        "8"
      ],
      "correct": 0,
      "expEn": "7 remainder states {0, 1, 2, 3, 4, 5, 6} mod 7 with δ(r, x) = (2r + x) mod 7!",
      "expAr": "نحتاج 7 حالات لتمثيل بواقي القسمة من 0 إلى 6 على 7 (شيت التدريب س21)."
    },
    {
      "id": "pr-22",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "practice",
      "level": "hard",
      "kind": "mcq",
      "tag": "Official Practice Q22",
      "q": "What is the minimum number of states in a DFA over {0, 1} that accepts strings whose SECOND symbol from the end is 1?",
      "qAr": "ما أقل عدد حالات في DFA على {0,1} يقبل السلاسل التي يكون الرمز الثاني من النهاية فيها 1؟",
      "options": [
        "8",
        "4",
        "2",
        "3"
      ],
      "correct": 1,
      "expEn": "Must remember the last 2 binary bits ({00, 01, 10, 11}) → 2² = 4 states!",
      "expAr": "نحتاج 2² = 4 حالات لتمييز آخر رمزين (شيت التدريب س22)."
    },
    {
      "id": "pr-23",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q23",
      "q": "What is the minimum number of states in a DFA over {a, b} that accepts strings containing the substring 'aba'?",
      "qAr": "ما أقل عدد حالات في DFA على {a,b} يقبل السلاسل التي تحتوي على 'aba'؟",
      "options": [
        "8",
        "4",
        "5",
        "3"
      ],
      "correct": 1,
      "expEn": "4 states for matched prefix progress: '' (q0), 'a' (q1), 'ab' (q2), 'aba' (q3* final).",
      "expAr": "4 حالات: لا شيء ← a ← ab ← aba (شيت التدريب س23)."
    },
    {
      "id": "pr-24",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "practice",
      "level": "trap",
      "kind": "mcq",
      "tag": "Official Practice Q24",
      "q": "An NFA for 'the third symbol from the end is 0' over {0, 1} has 4 states. What is the minimum number of states of an equivalent DFA?",
      "qAr": "آلة NFA لـ «الرمز الثالث من النهاية هو 0» بها 4 حالات. ما أقل عدد حالات لـ DFA مكافئ؟",
      "options": [
        "8",
        "4",
        "6",
        "16"
      ],
      "correct": 0,
      "expEn": "Must distinguish all 2³ = 8 possibilities for the last 3 bits (do NOT confuse with the generic 2⁴ = 16 upper bound!).",
      "expAr": "2³ = 8 حالات لمعرفة آخر 3 رموز ثنائية (لا تخلط مع 2⁴=16!) (شيت التدريب س24)."
    },
    {
      "id": "pr-25",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "practice",
      "level": "trap",
      "kind": "mcq",
      "tag": "Official Practice Q25",
      "q": "Let L1 = {a} and L2 = ∅. What is L1 · L2* ∪ L1* ?",
      "qAr": "إذا كان L1 = {a} و L2 = ∅، فما ناتج L1 · L2* ∪ L1* ؟",
      "options": [
        "{a}",
        "∅",
        "a*",
        "{ε}"
      ],
      "correct": 2,
      "expEn": "Key identity: ∅* = {λ}! So L1·L2* = {a}·{λ} = {a}, and {a} ∪ a* = a*!",
      "expAr": "لأن ∅* = {λ} ← إذن L1·L2* = {a} ← واتحادها مع a* يعطي a* (شيت التدريب س25)."
    },
    {
      "id": "pr-26",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q26",
      "q": "Which regular expression is equivalent to (a + b)*?",
      "qAr": "أي تعبير منتظم مكافئ تماماً لـ (a + b)*؟",
      "options": [
        "a* + b*",
        "a*b*",
        "(a*b*)*",
        "(ab)*"
      ],
      "correct": 2,
      "expEn": "Outer Kleene star on (a*b*)* lets you alternate a's and b's freely in any order = (a+b)*!",
      "expAr": "(a*b*)* يولّد كل السلاسل على {a,b} بأي ترتيب (شيت التدريب س26)."
    },
    {
      "id": "pr-27",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q27",
      "q": "Which of the following languages over {a, b} is NOT regular?",
      "qAr": "أي لغة من التالية على {a,b} ليست منتظمة (NOT Regular)؟",
      "options": [
        "All strings whose number of a's is a multiple of 3",
        "{w wᴿ | w ∈ {a, b}*}",
        "All strings containing 'aba'",
        "All strings of even length"
      ],
      "correct": 1,
      "expEn": "{wwᴿ} requires unbounded memory (a Stack) to compare the reversed second half with the first half → Context-Free, NOT Regular!",
      "expAr": "لغة الـ Palindromes {wwᴿ} تحتاج ذاكرة غير محدودة (Stack) فليست منتظمة (شيت التدريب س27)."
    },
    {
      "id": "pr-28",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "practice",
      "level": "hard",
      "kind": "mcq",
      "tag": "Official Practice Q28",
      "q": "Consider the grammar S → aSb | SS | ε. Which of the following strings is NOT generated by it?",
      "qAr": "للقاعدة S → aSb | SS | ε، أي كلمة لا يمكن توليدها؟",
      "options": [
        "aabb",
        "abba",
        "abab",
        "aababb"
      ],
      "correct": 1,
      "expEn": "Balanced parentheses ('a'='(', 'b'=')'): in 'abba', prefix 'abb' has more b's than a's → impossible!",
      "expAr": "في abba البادئة abb فيها b أكثر من a فتكسر شرط الأقواس المتوازنة (شيت التدريب س28)."
    },
    {
      "id": "pr-29",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "practice",
      "level": "trap",
      "kind": "mcq",
      "tag": "Official Practice Q29",
      "q": "To build a PDA for {a²ⁿbⁿ | n ≥ 1}, which stack strategy is correct?",
      "qAr": "لبناء PDA للغة {a²ⁿbⁿ | n ≥ 1}، ما استراتيجية الـ Stack الصحيحة؟",
      "options": [
        "Push one symbol per a, pop two symbols per b",
        "Push nothing for a, pop two symbols per b",
        "Push one symbol per a, pop one symbol per b",
        "Push two symbols per a, pop one symbol per b"
      ],
      "correct": 0,
      "expEn": "Count of a's is 2× count of b's → Push 1 per a, Pop 2 per b!",
      "expAr": "عدد الـ a ضعف الـ b، فنعمل Push لواحد لكل a و Pop لاتنين لكل b (شيت التدريب س29)."
    },
    {
      "id": "pr-30",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "practice",
      "level": "medium",
      "kind": "mcq",
      "tag": "Official Practice Q30",
      "q": "A DFA has start state q1 and final state q2, with q1(a→q2, b→q1) and q2(a→q2, b→q1). Using state elimination, L(M) is:",
      "qAr": "DFA بدايته q1 ونهايته q2 مع الانتقالات q1(a→q2, b→q1) و q2(a→q2, b→q1). ما لغته؟",
      "options": [
        "b*a",
        "a(a+b)*",
        "(a+b)*b",
        "(a+b)*a"
      ],
      "correct": 3,
      "expEn": "Reading 'a' from either state goes to accept state q2; 'b' goes to q1 → strings ending with 'a' = (a+b)*a!",
      "expAr": "أي a توديك لـ q2* وأي b ترجعك لـ q1 ← السلاسل المنتهية بـ a وهي (a+b)*a (شيت التدريب س30)."
    },
    {
      "id": "aud-01",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 9 Audio [83:35]",
      "q": "According to Dr. Mahmoud Emam's final lecture announcement, what is the status of Turing Machines in the AI 311 Final Exam?",
      "qAr": "حسب إعلان د. محمود إمام في نهاية ريكورد المحاضرة التاسعة، ما وضع Turing Machine في الفاينال؟",
      "options": [
        "Replaces Regular Expressions",
        "Read-Only only — NOT included in the Final Exam",
        "MCQ only",
        "Core essay question (20 marks)"
      ],
      "correct": 1,
      "expEn": "Lec 9 Audio [83:35]: 'محاضرة Turing Machine أنا هرفعها على المنصة بس هي Read Only بس... مش معانا في الامتحان.'",
      "expAr": "أعلنها صراحةً في ريكورد م9 [83:35]: Turing Machine للـ Read Only فقط ومش داخلة في الفاينال!"
    },
    {
      "id": "aud-02",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 9 Audio [75:32]",
      "q": "Dr. Emam offered a 5-mark bonus for the RE of finite language L = {a, ab, abb, abbb}. What is the EXACT answer?",
      "qAr": "سؤال البونص بـ 5 درجات في م9: ما التعبير المنتظم الدقيق للغة المنتهية L = {a, ab, abb, abbb}؟",
      "options": [
        "ab+",
        "a + ab + abb + abbb",
        "ab*",
        "(a+b)*"
      ],
      "correct": 1,
      "expEn": "ab* is INFINITE! Because L has only 4 strings, the exact RE is finite union a + ab + abb + abbb!",
      "expAr": "إوعى تختار ab* لأنها لا نهائية — اللغة دي 4 كلمات بس فإجابتها a + ab + abb + abbb!"
    },
    {
      "id": "aud-03",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "recording",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 5 Audio [32:45]",
      "q": "When solving NFA → DFA Subset Construction on the exam, which method did Dr. Mahmoud Emam strongly prefer?",
      "qAr": "عند حل تحويل NFA إلى DFA في الامتحان، أي طريقة فضّلها د. محمود إمام بشدة في م5؟",
      "options": [
        "Converting to a Turing Machine first",
        "Skipping the ∅ state",
        "Building the Transition Table FIRST, then drawing the DFA diagram from it",
        "Direct graphical guessing without a table"
      ],
      "correct": 2,
      "expEn": "Lec 5 [32:45]: 'الطريقة بتاعة الـ Table بتبقى واضحة وسهلة جداً؛ الطريقة المباشرة ممكن يحصل فيها أخطاء.'",
      "expAr": "الدكتور أكد إن بناء جدول الانتقالات أولاً ثم الرسم منه أوضح وأقل أخطاءً بكثير!"
    },
    {
      "id": "aud-04",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 7 Audio [40:36]",
      "q": "In Dr. Emam's Top-Down RE → FA Rule 4 for r*, why must you insert a new intermediate state k (i —λ→ k —λ→ j with loop k —r→ k) instead of putting loop r directly on j?",
      "qAr": "في قاعدة النجمة r* لتحويل RE→FA، لماذا يجب إضافة الحالة الوسيطة k بسهمين λ بدلاً من وضع اللوب على j مباشرة؟",
      "options": [
        "To eliminate all λ-edges",
        "Because j cannot have self-loops",
        "Skipping k breaks correctness when j has other incoming/outgoing edges!",
        "To double the number of final states"
      ],
      "correct": 2,
      "expEn": "Lec 7 [40:36]: Isolating the loop on intermediate state k prevents interference with parallel or incoming transitions at i and j.",
      "expAr": "عزل اللوب على حالة وسيطة k يمنع تداخله مع الأسهم التانية الداخلة أو الخارجة من i و j!"
    },
    {
      "id": "aud-05",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 7 Audio [17:04]",
      "q": "Which string was accidentally omitted by the printed typo on Lec 7 Slide 12 when listing L((a+b)*)?",
      "qAr": "ما الكلمة التي سقطت سهواً في سلايد 12 م7 عند كتابة L((a+b)*) وصححها الدكتور في الريكورد؟",
      "options": [
        "ab",
        "bb",
        "λ (the empty string)",
        "aaa"
      ],
      "correct": 2,
      "expEn": "Lec 7 [17:04]: Slide 12 printed {a, b, aa, ab, ...} missing λ; Kleene star ALWAYS includes λ (length 0)!",
      "expAr": "السلايد نسيت الكلمة الفارغة λ والدكتور صححها في الريكورد [17:04] لأن النجمة تشمل λ دائماً!"
    },
    {
      "id": "aud-06",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "recording",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 8 Audio [62:10]",
      "q": "Which specific Lecture 8 problem did Dr. Emam reveal actually came on last term's exam?",
      "qAr": "أي مثال في المحاضرة الثامنة صرّح الدكتور إنه جاء بالفعل في امتحان الترم اللي فات؟",
      "options": [
        "Turing Machine for aⁿbⁿcⁿ",
        "Converting Type 0 to Type 1",
        "Converting the 2-state FA for a*b* to Regular Grammar + leftmost derivation & parse trees for aab and aba",
        "CFG-to-RG conversion algorithm"
      ],
      "correct": 2,
      "expEn": "Lec 8 Audio [62:10]: Literally the FA→RG + leftmost derivation + parse tree on aab (accepted) & aba (rejected)!",
      "expAr": "مثال تحويل FA لـ a*b* إلى Regular Grammar مع الاشتقاق وشجرة التحليل لـ aab و aba (م8 [62:10])."
    },
    {
      "id": "aud-07",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "recording",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 8 Audio [71:15]",
      "q": "Which grammar conversion / Chomsky topics did Dr. Emam confirm are OUT OF SCOPE in Lecture 8?",
      "qAr": "ما الموضوعات التي أكد الدكتور في م8 أنها غير مقررة علينا؟",
      "options": [
        "Chomsky Types 0 & 1 constructions and CFG → RG conversion algorithms",
        "Parse trees and leftmost derivations",
        "FA ⇔ RG conversion",
        "Context-Free Grammars (Type 2)"
      ],
      "correct": 0,
      "expEn": "Lec 8 [57:04, 71:15, 74:02]: Exam focuses strictly on Type 3 (RG) and Type 2 (CFG); CFG→RG algorithms & deep Type 0/1 are excluded.",
      "expAr": "الامتحان يركز على Type 2 (CFG) و Type 3 (RG) فقط؛ وتحويل CFG→RG وتفاصيل Type 0/1 غير مقررة."
    },
    {
      "id": "aud-08",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "hard",
      "kind": "mcq",
      "tag": "Lec 9 Audio [63:41]",
      "q": "In Dr. Emam's Lecture 9, ALL THREE conditions must hold simultaneously for a PDA to accept a string. Which list is complete?",
      "qAr": "حسب م9 [63:41]، ما هي الشروط الثلاثة الإجبارية مجتمعةً لقبول كلمة في الـ PDA؟",
      "options": [
        "At least 5 push operations executed",
        "Input consumed + Stack empty ($) + End in an accept state",
        "Only end in an accept state (stack can have symbols left)",
        "Only stack empty (input can have symbols left)"
      ],
      "correct": 1,
      "expEn": "Lec 9 [63:41]: (1) Input fully consumed, (2) Stack emptied back to $, AND (3) Current state ∈ F!",
      "expAr": "الثلاثة معاً: استهلاك كل المدخل + تفريغ الستاك حتى $ + الوقوف في حالة قبول!"
    },
    {
      "id": "aud-09",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 9 Audio [38:37]",
      "q": "In PDA transition notation (a, b → c) marked 'من أول هنا ده المهم' by Dr. Emam, what does (a, ε → c) perform?",
      "qAr": "في رموز انتقال الـ PDA (a, b → c)، ماذا تفعل العملية (a, ε → c)؟",
      "options": [
        "Replace 'a' with 'c' on the tape",
        "Check if stack is empty",
        "Read input 'a', pop nothing, and PUSH 'c' onto the stack",
        "Pop c from stack"
      ],
      "correct": 2,
      "expEn": "Left of arrow = (input, pop); right of arrow = push. Pop = ε means pop nothing → pure PUSH of 'c'!",
      "expAr": "قبل السهم (قراءة من المدخل، Pop) وبعد السهم (Push) ← هنا Pop = ε إذن دي عملية Push صافية لـ c!"
    },
    {
      "id": "aud-10",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 9 Audio [42:10]",
      "q": "In PDA transition notation, what does (ε, $ → $) accomplish?",
      "qAr": "في رموز انتقال الـ PDA، ما وظيفة الانتقال (ε, $ → $)؟",
      "options": [
        "Pushes $ onto input",
        "Checks that the stack is empty (only bottom marker $ remains) without consuming input, then leaves $ intact",
        "Consumes one character from input",
        "Deletes the bottom marker $ permanently"
      ],
      "correct": 1,
      "expEn": "Empty-stack check: consumes no input (ε), verifies $ is at top of stack, keeps $ on stack, and moves to accept state!",
      "expAr": "فحص فراغ الستاك: لا يستهلك من المدخل ويتأكد إن القاع $ هو الموجود فقط ثم ينتقل لحالة القبول!"
    },
    {
      "id": "aud-11",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 9 Audio [72:32]",
      "q": "On the Lecture 9 Even-Palindrome NPDA for {v vᴿ}, what happens when running the odd-length palindrome 'abbba'?",
      "qAr": "على آلة الـ Palindrome في محاضرة 9 ({v vᴿ})، ماذا يحدث عند إدخال الكلمة الفردية 'abbba'؟",
      "options": [
        "Accepted because it reads the same backwards",
        "Accepted only if q0 is final",
        "Rejected — the lecture's {vvᴿ} NPDA accepts ONLY even-length palindromes!",
        "Stack overflows"
      ],
      "correct": 2,
      "expEn": "Lec 9 [72:32]: {vvᴿ} matches every pushed char with a popped char, so length must be 2|v| (even!). 'abbba' (len 5) is rejected!",
      "expAr": "آلة {vvᴿ} في المحاضرة تقبل الأطوال الزوجية فقط، فالكلمة الفردية abbba تُرفض!"
    },
    {
      "id": "aud-12",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 9 Audio [29:37]",
      "q": "How does the computational power of DPDA compare to NPDA?",
      "qAr": "كيف تقارن قوة الـ DPDA بقوة الـ NPDA؟",
      "options": [
        "DPDA is more powerful than NPDA",
        "Both recognize only Regular Languages",
        "NPDA is STRICTLY MORE POWERFUL than DPDA (some CFLs like {vvᴿ} have no DPDA!)",
        "DPDA and NPDA have identical power (just like DFA ≡ NFA)"
      ],
      "correct": 2,
      "expEn": "CRITICAL contrast: DFA ≡ NFA, BUT DPDA ⊂ NPDA strictly! Even palindromes {vvᴿ} require nondeterminism (NPDA)!",
      "expAr": "فرق جوهري مهم جداً: في الـ FA الاتنين متكافئين (DFA ≡ NFA)، لكن في الـ PDA الـ NPDA أقوى فعلياً من الـ DPDA!"
    },
    {
      "id": "aud-13",
      "unit": "Lec 2: ToC, Automata & Strings",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 2 Audio [49:47]",
      "q": "On the Lecture 2 Signed/Unsigned Number FA, which of these inputs is ACCEPTED?",
      "qAr": "على آلة الأرقام في المحاضرة الثانية، أي من المدخلات التالية يُقبل؟",
      "options": [
        ".3 (dot followed by digit 3)",
        "3..5",
        ". (a lone dot)",
        "+. (sign and dot only)"
      ],
      "correct": 0,
      "expEn": "Lec 2 [49:47–50:37]: Dr. Emam explicitly traced that '.' and '+.' land in non-accepting q1 (rejected), whereas '.3' (= 0.3) reaches accept state q4!",
      "expAr": "في ريكورد م2 [50:23] الدكتور تتبّعهم: '.' و '+.' مرفوضين، بينما '.3' مقبولة لأنها تكافئ 0.3!"
    },
    {
      "id": "aud-14",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 3 Audio [66:17]",
      "q": "In the 3-state DFA for binary strings ENDING in '00' (q0 →0→ q1 →0→ q2*), where MUST q2* go on input '1'?",
      "qAr": "في DFA الكلمات المنتهية بـ '00' (q0—0→q1—0→q2*)، إلى أين يجب أن تذهب q2* عند قراءة '1'؟",
      "options": [
        "Go back to q1",
        "Stay at q2*",
        "Reset back to q0",
        "Go to a dead state"
      ],
      "correct": 2,
      "expEn": "Lec 3 [66:17] live trap: Going to q1 would wrongly accept '0010'! A '1' breaks all trailing 0's, so you MUST reset all the way to q0!",
      "expAr": "فخ ريكورد م3 [66:17]: لو راحت لـ q1 هتقبل 0010 غلط — أي 1 يكسر الأصفار المتتالية فلازم ترجع لـ q0!"
    },
    {
      "id": "aud-15",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "recording",
      "level": "easy",
      "kind": "mcq",
      "tag": "Lec 3 Audio [37:00]",
      "q": "When checking if a state diagram is a valid DFA over Σ, which arrows per state MUST equal |Σ|?",
      "qAr": "عند فحص هل الرسمة DFA صحيحة، أي أسهم عند كل حالة يجب أن يساوي عددها |Σ|؟",
      "options": [
        "Incoming arrows",
        "Both incoming and outgoing arrows",
        "Self-loops only",
        "Outgoing arrows"
      ],
      "correct": 3,
      "expEn": "Lec 3 [37:00]: ONLY outgoing arrows from each state must be exactly |Σ| (one per symbol); incoming count can be 0, 1, or many!",
      "expAr": "الشرط على الأسهم الخارجة فقط من كل حالة (واحد لكل رمز في Σ)، أما الداخلة فلا يُشترط فيها عدد!"
    },
    {
      "id": "aud-16",
      "unit": "Lec 1: Math Preliminaries",
      "category": "recording",
      "level": "easy",
      "kind": "mcq",
      "tag": "Lec 1 Audio [06:05]",
      "q": "Which software simulator did Dr. Mahmoud Emam recommend for bonus marks on automata assignments?",
      "qAr": "ما البرنامج الذي نصح به د. محمود إمام لحل الأسايمنت للحصول على بونص؟",
      "options": [
        "Proteus",
        "JFLAP",
        "AutoCAD",
        "MATLAB"
      ],
      "correct": 1,
      "expEn": "Lec 1 [06:05] & Lec 7 [79:00]: JFLAP is the recommended automata simulator for assignments.",
      "expAr": "برنامج JFLAP هو المحاكي الرسمي للأوتوماتا اللي عليه بونص في الأسايمنت (م1 وم4 وم7)."
    },
    {
      "id": "aud-17",
      "unit": "Lec 1: Math Preliminaries",
      "category": "recording",
      "level": "easy",
      "kind": "mcq",
      "tag": "Lec 1 Audio [06:45]",
      "q": "In the AI 311 100-mark grading breakdown announced in Lecture 1, how many marks are allocated to the Final Exam?",
      "qAr": "في توزيع درجات المادة (100 درجة) في م1، كم درجة للامتحان النهائي (Final)؟",
      "options": [
        "40 marks",
        "60 marks",
        "50 marks (Hybrid MCQ + Written)",
        "70 marks"
      ],
      "correct": 2,
      "expEn": "Lec 1 [06:45]: Final 50 + Midterm 1 (20) + Midterm 2 (10) + Quiz (5) + Practical/Section (15) = 100 marks.",
      "expAr": "50 درجة للفاينال + 20 ميد1 + 10 ميد2 + 5 كويز + 15 عملي/سكشن = 100 درجة."
    },
    {
      "id": "aud-18",
      "unit": "Lec 2: ToC, Automata & Strings",
      "category": "recording",
      "level": "easy",
      "kind": "mcq",
      "tag": "Lec 2 Audio [59:21]",
      "q": "What symbol does Dr. Mahmoud Emam use consistently for the empty string throughout Lectures 2–8?",
      "qAr": "ما الرمز الذي يلتزم به د. محمود إمام للكلمة الفارغة طوال المحاضرات؟",
      "options": [
        "ω",
        "∅",
        "λ (lambda) — identical to ε in textbook diagrams",
        "δ"
      ],
      "correct": 2,
      "expEn": "Dr. Emam uses λ throughout the course, and notes in Lec 2 [59:21] & Lec 9 [35:53] that ε in external books/Lec 9 diagrams means the exact same thing.",
      "expAr": "يلتزم الدكتور برمز λ (لمضه)، وهو مطابق تماماً لرمز ε الموجود في بعض الكتب ورسومات م9."
    },
    {
      "id": "aud-19",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "recording",
      "level": "trap",
      "kind": "mcq",
      "tag": "Lec 5 Audio [20:30]",
      "q": "A student converts a 3-state NFA to a DFA using Subset Construction and gets 9 distinct rows in their table. What does that immediately prove?",
      "qAr": "طالب حوّل NFA مكون من 3 حالات إلى DFA فطلعله 9 صفوف مختلفة في الجدول. ماذا يثبت ذلك فوراً؟",
      "options": [
        "There is definitely an error/duplicate because a 3-state NFA can yield AT MOST 2³ = 8 DFA states!",
        "The 9th state is the start state",
        "It is valid if there are λ-moves",
        "The NFA was non-regular"
      ],
      "correct": 0,
      "expEn": "Lec 5 [20:30]: Since Q_D ⊆ 2^Q, |Q_D| ≤ 2^|Q| = 2³ = 8 ALWAYS! Getting 9 rows guarantees a mistake.",
      "expAr": "ريكورد م5 [20:30]: أقصى عدد حالات ممكن هو 2³ = 8؛ ظهور 9 صفوف يثبت وجود خطأ أو تكرار فوراً!"
    },
    {
      "id": "aud-20",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "recording",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 7 Audio [05:39]",
      "q": "What Regular Expression is recognized by a 1-state automaton whose single state is BOTH start and final with NO transitions?",
      "qAr": "ما التعبير المنتظم لآلة بها حالة واحدة هي البداية والنهاية معاً بدون أي أسهم؟",
      "options": [
        "(a+b)*",
        "∅",
        "a*",
        "λ (accepts {λ} only)"
      ],
      "correct": 3,
      "expEn": "Lec 7 [05:39]: Starting and finishing on the final state with 0 chars read accepts ONLY the empty string {λ} → RE = λ! (If it were NOT final, RE = ∅!)",
      "expAr": "تقبل الكلمة الفارغة فقط بدون قراءة أي حرف ← {λ} يعني RE = λ! (ولو لم تكن حالة قبول كانت ∅)."
    },
    {
      "id": "ex-01",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "past-exam",
      "level": "easy",
      "kind": "mcq",
      "tag": "Midterm 1 Q1",
      "q": "How many states (including the single shared dead state) does the minimal DFA for L = {ab, aba} over {a, b} have?",
      "qAr": "كم عدد حالات أقل DFA للغة L = {ab, aba} (شامل الـ Dead State الواحدة المشتركة)؟",
      "options": [
        "3",
        "6",
        "4",
        "5"
      ],
      "correct": 3,
      "expEn": "Midterm 1 Q1: q0 —a→ q1 —b→ q2* —a→ q3*, plus 1 shared dead state q4 → 5 states total.",
      "expAr": "ميدتيرم 1 س1: 4 حالات للمسار (q0,q1,q2*,q3*) + حالة ميتة واحدة q4 = 5 حالات."
    },
    {
      "id": "ex-02",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "past-exam",
      "level": "easy",
      "kind": "mcq",
      "tag": "Midterm 1 Q2",
      "q": "Which Regular Expression matches the DFA from Midterm 1 Q2 (q0—0→q1—0→q2*(loop 0,1), and 1→dead d)?",
      "qAr": "أي تعبير منتظم يطابق آلة ميدتيرم 1 سؤال 2؟",
      "options": [
        "00*",
        "00(0+1)*",
        "0(0+1)*0",
        "(0+1)*00"
      ],
      "correct": 1,
      "expEn": "Strings must start with '00' followed by any binary suffix → 00(0+1)*.",
      "expAr": "السلاسل تبدأ بـ 00 ثم أي حروف ← 00(0+1)*."
    },
    {
      "id": "ex-03",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "Midterm 1 Q3",
      "q": "In Midterm 1 Q3b (DFA over {a,b} that does NOT contain 'bb'), which states belong to the accepting set F?",
      "qAr": "في ميدتيرم 1 س3b (DFA لا يحتوي على 'bb')، ما هي مجموعة حالات القبول F؟",
      "options": [
        "{q0}",
        "{q0, q1}",
        "{q2}",
        "{q0, q1, q2}"
      ],
      "correct": 1,
      "expEn": "Complement of 'contains bb' (F={q2}) gives F' = {q0, q1}; q2 becomes the dead trap state once 'bb' is seen!",
      "expAr": "مكملة «يحتوي على bb» تعطي F' = {q0, q1} وتتحول q2 لحالة ميتة."
    },
    {
      "id": "ex-04",
      "unit": "Lec 2: ToC, Automata & Strings",
      "category": "past-exam",
      "level": "easy",
      "kind": "mcq",
      "tag": "Lec 3 Ass #3 Q1",
      "q": "If L = {a, ab}, which of the following strings is NOT in L* ?",
      "qAr": "إذا كانت L = {a, ab}، أي كلمة من التالية لا تنتمي إلى L* ؟",
      "options": [
        "bb",
        "aaa",
        "aab",
        "λ"
      ],
      "correct": 0,
      "expEn": "Every non-empty word in L* must begin with 'a' (since all words in L start with 'a'); 'bb' starts with 'b' → NOT in L*!",
      "expAr": "كل كلمة في L تبدأ بـ a، فمستحيل تتولد كلمة تبدأ بـ b مثل bb!"
    },
    {
      "id": "ex-05",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "past-exam",
      "level": "hard",
      "kind": "mcq",
      "tag": "Lec 6 Ass #7 Q4",
      "q": "Solve for language L: {a, ab, λ} · L = {b, ab, ba, aba, abb, abba}.",
      "qAr": "أوجد اللغة L التي تحقق المعادلة: {a, ab, λ} · L = {b, ab, ba, aba, abb, abba}.",
      "options": [
        "L = {a, ba}",
        "L = {b, ba}",
        "L = {ba, λ}",
        "L = {a, b}"
      ],
      "correct": 1,
      "expEn": "Assignment #7 Q4: Because λ is in the first set, L must be a subset of RHS; checking L = {b, ba} produces all 6 RHS strings exactly!",
      "expAr": "Assignment #7 س4: لأن λ موجودة في المجموعة الأولى، بتجربة L={b, ba} ينتج الطرف الأيمن الـ 6 كلمات بالظبط!"
    },
    {
      "id": "ex-06",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 7 Ass #8 Q4",
      "q": "Which Regular Expression generates the language {λ, a, b, ca, bc, cca, bcc, ccca, bccc, ...}?",
      "qAr": "أي تعبير منتظم يولّد اللغة {λ, a, b, ca, bc, cca, bcc, ...}؟",
      "options": [
        "(a+b+c)*",
        "λ + c*a + bc*",
        "(c+a+b)*",
        "c*ab*"
      ],
      "correct": 1,
      "expEn": "Assignment #8 Q4: λ OR zero-or-more c's followed by 'a' (c*a) OR 'b' followed by zero-or-more c's (bc*)!",
      "expAr": "Assignment #8 س4: إما λ، أو c*a (a مسبوقة بأي عدد من c)، أو bc* (b متبوعة بأي عدد من c)."
    },
    {
      "id": "ex-07",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 7 Ass #9 Q9",
      "q": "Which Regular Expression describes all strings over {a, b} whose 3rd letter from the left is 'b'?",
      "qAr": "أي تعبير منتظم يصف كل السلاسل على {a,b} التي يكون حرفها الثالث من اليسار هو 'b'؟",
      "options": [
        "(a+b)(a+b)b(a+b)*",
        "(a+b)*b(a+b)(a+b)",
        "(a+b)*b*",
        "aab(a+b)*"
      ],
      "correct": 0,
      "expEn": "Assignment #9 Q9: Exactly 2 arbitrary letters (a+b)(a+b), then fixed 'b' in position 3, then any suffix (a+b)*!",
      "expAr": "أول حرفين اختياريين (a+b)(a+b)، ثم الحرف الثالث ثابت b، ثم أي باقي (a+b)*."
    },
    {
      "id": "ex-08",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "past-exam",
      "level": "hard",
      "kind": "mcq",
      "tag": "Lec 7 Ass #9 Q11",
      "q": "What simplified language is recognized by the 4-state DFA in Assignment #9 Q11 (0(b→0,a→1), 1(a→1,b→2), 2(a→1,b→3*), 3*(a→1,b→0))?",
      "qAr": "ما التعبير المنتظم المبسط للـ DFA ذي الـ 4 حالات في Assignment #9 س11؟",
      "options": [
        "a*b*abb",
        "(a+b)*abb",
        "(a+b)*aba",
        "abb(a+b)*"
      ],
      "correct": 1,
      "expEn": "States track matched suffix of 'abb': 0(none), 1(ends 'a'), 2(ends 'ab'), 3*(ends 'abb') → (a+b)*abb!",
      "expAr": "الحالات تتتبع نهاية الكلمة بـ abb ← التعبير المبسط هو (a+b)*abb!"
    },
    {
      "id": "ex-09",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 8 Slide 11",
      "q": "In the identifier grammar I → L | ID | IL, L → a..z, D → 0..9, why is '23acm' REJECTED?",
      "qAr": "في قاعدة المتغيرات I → L | ID | IL، لماذا يُرفض المعرّف '23acm'؟",
      "options": [
        "It is too long",
        "Lowercase letters are disallowed",
        "Digits are not in the alphabet",
        "Every derivation from I starts leftmost with a letter L (cannot begin with a digit D)"
      ],
      "correct": 3,
      "expEn": "Lec 8 [28:50]: Left-recursion I → ID | IL always terminates at the leftmost position with I → L (a letter!).",
      "expAr": "لأن أقصى اليسار في أي اشتقاق من I ينتهي بـ L (حرف) ولا يمكن أن يبدأ برقم D."
    },
    {
      "id": "ex-10",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "past-exam",
      "level": "easy",
      "kind": "mcq",
      "tag": "Lec 8 Slide 23",
      "q": "Which CFG generates ALL palindromes (both even and odd length, including λ) over {a, b}?",
      "qAr": "أي قاعدة CFG تولّد جميع الـ Palindromes (الزوجية والفردية شاملة λ) على {a,b}؟",
      "options": [
        "S → aSb | λ",
        "S → aSa | bSb | λ",
        "S → aSa | bSb | a | b | λ",
        "S → aS | bS | λ"
      ],
      "correct": 2,
      "expEn": "Lec 8 Slide 23: Adding '| a | b' handles odd-length center symbols, while '| λ' handles even-length palindromes!",
      "expAr": "سلايد 23 م8: نضيف | a | b للزوجي والفردي معاً (بدونها تتولد الزوجية فقط)."
    },
    {
      "id": "ex-11",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "Lec 9 Slide 10",
      "q": "Which pair correctly matches Grammar vs. Automaton roles?",
      "qAr": "أي عبارة تصف الفرق بين دور الـ Grammar ودور الـ Automaton بدقة؟",
      "options": [
        "Both only generate strings",
        "Grammar GENERATES strings in a language; Automaton RECOGNIZES (accepts/rejects) strings",
        "Only Turing Machines recognize strings",
        "Grammar recognizes strings; Automaton generates strings"
      ],
      "correct": 1,
      "expEn": "Lec 9 [15:40]: CFG = Generator; PDA = Recognizer (and FA recognizes what RG generates).",
      "expAr": "القواعد (Grammar) هي مولّدات (Generators)، والآلات (Automata) هي متعرفات (Recognizers)."
    },
    {
      "id": "ex-12",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "past-exam",
      "level": "easy",
      "kind": "mcq",
      "tag": "Lec 8 Slide 24",
      "q": "Which Chomsky grammar type is used in compilers to define programming language syntax (C++, Java) vs. lexical tokens?",
      "qAr": "أي نوع من قواعد تشومسكي يُستخدم في الـ Compilers لتعريف نحو لغات البرمجة (Syntax) مقابل الكلمات المعجمية (Tokens)؟",
      "options": [
        "Type 0 for syntax, Type 1 for tokens",
        "Type 3 for syntax; Type 2 for tokens",
        "Type 2 (CFG) for syntax parsing; Type 3 (RG / FA) for lexical tokens",
        "Type 1 for both"
      ],
      "correct": 2,
      "expEn": "Lec 8 Slide 24 & Audio [58:10]: Type 2 (CFG) defines programming language syntax (parsing); Type 3 (RG/FA) handles lexical analysis (tokens).",
      "expAr": "Type 2 (CFG) للتحليل النحوي للغات البرمجة (C++/Java)، و Type 3 (RG/FA) للـ Lexical Tokens."
    },
    {
      "id": "ex-13",
      "unit": "Lec 2: ToC, Automata & Strings",
      "category": "past-exam",
      "level": "easy",
      "kind": "mcq",
      "tag": "Ch. 2 Basics",
      "q": "For alphabet Σ = {0, 1}, how many strings of length AT MOST 3 exist in Σ*?",
      "qAr": "للأبجدية Σ = {0, 1}، كم عدد الكلمات التي طولها 3 على الأكثر (≤ 3)؟",
      "options": [
        "15",
        "14",
        "8",
        "16"
      ],
      "correct": 0,
      "expEn": "|Σ⁰| + |Σ¹| + |Σ²| + |Σ³| = 1 + 2 + 4 + 8 = 15 (don't forget λ of length 0!).",
      "expAr": "مجموع الأطوال 0، 1، 2، 3 = 1 + 2 + 4 + 8 = 15 كلمة (لا تنسَ λ!)."
    },
    {
      "id": "ex-14",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "past-exam",
      "level": "trap",
      "kind": "mcq",
      "tag": "Non-Regular Languages",
      "q": "Which of the following languages is REGULAR (can be accepted by a DFA)?",
      "qAr": "أي لغة من التالية منتظمة (Regular — يمكن بناء DFA لها)؟",
      "options": [
        "{aⁿb aⁿ | n ≥ 0}",
        "{aⁿbⁿcⁿ | n ≥ 0}",
        "{aⁿbⁿ | 0 ≤ n ≤ 100}",
        "{aⁿbⁿ | n ≥ 0}"
      ],
      "correct": 2,
      "expEn": "CRITICAL TRAP: ANY FINITE language (bounded n ≤ 100!) is ALWAYS Regular! Only UNBOUNDED n ≥ 0 makes aⁿbⁿ non-regular!",
      "expAr": "فخ عبقري: أي لغة منتهية (n ≤ 100) هي دائماً منتظمة Regular! اللي مش منتظمة هي فقط n غير المحدودة (n ≥ 0)!"
    },
    {
      "id": "ex-15",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "RE Equivalence",
      "q": "Which string distinguishes L(a*b*) from L((ab)*)?",
      "qAr": "أي كلمة تفرّق بين L(a*b*) و L((ab)*)؟",
      "options": [
        "λ (in both)",
        "aabb (in a*b*, NOT in (ab)*)",
        "ab (in both)",
        "ba (in neither)"
      ],
      "correct": 1,
      "expEn": "λ and ab belong to both, 'ba' belongs to neither, whereas 'aabb' ∈ a*b* but 'aabb' ∉ (ab)*!",
      "expAr": "الكلمة aabb تنتمي لـ a*b* ولا تنتمي لـ (ab)*! (بينما λ و ab في الاتنين)."
    },
    {
      "id": "ex-16",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "RE Precedence",
      "q": "By standard RE operator precedence, the expression a + b·c* is equivalent to:",
      "qAr": "حسب أولوية عمليات الـ RE، التعبير a + b·c* يكافئ:",
      "options": [
        "((a + b)·c)*",
        "a + ((b·c)*)",
        "a + (b·(c*))",
        "(a + b)·(c*)"
      ],
      "correct": 2,
      "expEn": "Star (*) binds first to c → c*, then concat b·(c*), then union a + (b·(c*))!",
      "expAr": "النجمة أولاً على c فقط، ثم الضرب مع b، ثم الجمع مع a ← a + (b·(c*))."
    },
    {
      "id": "ex-17",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "DFA Minimization Logic",
      "q": "What is the minimum number of states in a DFA over {a, b} accepting {aⁿ | n ≥ 0, n ≠ 4} over Σ = {a} (Lec 4 Ex. 7)?",
      "qAr": "كم عدد حالات الـ DFA للغة {aⁿ | n ≥ 0, n ≠ 4} على الأبجدية Σ = {a} (م4 مثال 7)؟",
      "options": [
        "6",
        "4",
        "Infinite",
        "5"
      ],
      "correct": 0,
      "expEn": "Lec 4 [37:45]: q0*(0)→q1*(1)→q2*(2)→q3*(3)→q4(4, non-accept!)→q5*(≥5, loop a) → 6 states!",
      "expAr": "6 حالات: q0*, q1*, q2*, q3* (قبول) ← q4 (رفض للعدد 4) ← q5* (قبول مع loop للأعداد ≥ 5)!"
    },
    {
      "id": "ex-18",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "Grammar Classification",
      "q": "Which production rule violates Context-Free Grammar (Type 2) requirements?",
      "qAr": "أي قاعدة إنتاج تخالف شروط القاعدة الخالية من السياق CFG (Type 2)؟",
      "options": [
        "aA → aaAb",
        "A → BC",
        "S → aSb",
        "S → λ"
      ],
      "correct": 0,
      "expEn": "Type 2 (CFG) requires the LHS to be a SINGLE non-terminal variable (A ∈ V). 'aA → aaAb' (Sheet 7 Q2) has 2 symbols on LHS → Type 1 (CSG)!",
      "expAr": "قاعدة aA → aaAb فيها رمزين في الطرف الأيسر وده يخالف شرط الـ CFG (متغير واحد فقط في اليسار)!"
    },
    {
      "id": "ex-19",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "FA → RG Rule",
      "q": "When converting an FA to a Right-Linear Regular Grammar, what rule is added for every accepting state q_f ∈ F?",
      "qAr": "عند تحويل FA إلى Regular Grammar، ما القاعدة التي تُضاف لكل حالة قبول q_f ∈ F؟",
      "options": [
        "q_f → ∅",
        "q_f → S",
        "λ → q_f",
        "q_f → λ"
      ],
      "correct": 3,
      "expEn": "Every transition q_i —a→ q_j gives q_i → a q_j, and every final state q_f ∈ F adds termination rule q_f → λ!",
      "expAr": "نضيف قاعدة الإيقاف q_f → λ لكل حالة قبول في الآلة."
    },
    {
      "id": "ex-20",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "past-exam",
      "level": "hard",
      "kind": "mcq",
      "tag": "RE Identities",
      "q": "What does the concatenation R · ∅ evaluate to for ANY Regular Expression R?",
      "qAr": "ما ناتج دمج أي تعبير منتظم R مع المجموعة الفارغة ∅ (أي R · ∅)؟",
      "options": [
        "∅ (empty language)",
        "R*",
        "{λ}",
        "R"
      ],
      "correct": 0,
      "expEn": "∅ is the annihilator for concatenation (no way to pick a string from ∅), so R · ∅ = ∅ · R = ∅! (Contrast R + ∅ = R and ∅* = {λ}!)",
      "expAr": "∅ هي العنصر الماص في الضرب (الدمج) ← R · ∅ = ∅ دائماً! (عكس الجمع R + ∅ = R وعكس ∅* = {λ})."
    },
    {
      "id": "ex-21",
      "unit": "Lec 1: Math Preliminaries",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "Tree Definition",
      "q": "What is the exact graph-theoretic definition of a Tree (Lec 1)?",
      "qAr": "ما هو التعريف الرياضي الدقيق للشجرة (Tree) في محاضرة 1؟",
      "options": [
        "A graph where every vertex has degree 3",
        "Any graph with self-loops",
        "A disconnected graph with circuits",
        "A connected graph with NO cycles (acyclic)"
      ],
      "correct": 3,
      "expEn": "Lec 1 [68:15]: A Tree is a connected, acyclic graph (no cycles/circuits).",
      "expAr": "الشجرة هي جراف متصل وخالٍ تماماً من الدورات (Connected & Acyclic)."
    },
    {
      "id": "ex-22",
      "unit": "Lec 1: Math Preliminaries",
      "category": "past-exam",
      "level": "easy",
      "kind": "mcq",
      "tag": "Walk vs Path vs Circuit",
      "q": "In a graph, a sequence of vertices/edges where NO vertices and NO edges are repeated is called a:",
      "qAr": "في الجراف، المسار الذي لا تتكرر فيه الرؤوس ولا الحواف يُسمى:",
      "options": [
        "Circuit",
        "Walk",
        "Loop",
        "Path"
      ],
      "correct": 3,
      "expEn": "Sec 1 Slides 29–31: Walk = repeats allowed; Path = NO repeated vertices or edges; Circuit = closed with no repeated edges.",
      "expAr": "الـ Path يمنع تكرار الرؤوس والحواف، أما الـ Walk فيسمح بالتكرار، والـ Circuit مغلق."
    },
    {
      "id": "ex-23",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "RE → FA Output",
      "q": "What type of automaton is directly produced by Dr. Emam's 4-rule Top-Down RE → FA algorithm?",
      "qAr": "ما نوع الآلة التي تنتج مباشرة من خوارزمية تحويل RE → FA ذات القواعد الأربع؟",
      "options": [
        "Always a minimal DFA",
        "A Pushdown Automaton",
        "A Turing Machine",
        "An NFA (typically an NFA-λ)"
      ],
      "correct": 3,
      "expEn": "Lec 7 [48:55]: Rule 4 introduces λ-edges and Rule 2 creates parallel branches, producing an NFA-λ (convert via Subset Construction if a DFA is requested).",
      "expAr": "تنتج NFA-λ بسبب وجود أسهم λ والأسهم المتوازية (م7 [48:55])."
    },
    {
      "id": "ex-24",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "past-exam",
      "level": "medium",
      "kind": "mcq",
      "tag": "DFA Complement Closure",
      "q": "If L is a Regular Language, which of the following is ALWAYS Regular as well?",
      "qAr": "إذا كانت L لغة منتظمة (Regular)، فأي مما يلي يكون دائماً لغة منتظمة أيضاً؟",
      "options": [
        "Only L*",
        "Complement L̄, Union, Concatenation, and Kleene Star L* (Regular languages are closed under all of them!)",
        "Only finite subsets of L",
        "None of the above"
      ],
      "correct": 1,
      "expEn": "Regular languages are closed under Union, Intersection, Concatenation, Kleene Star, and Complementation!",
      "expAr": "اللغات المنتظمة مغلقة تحت الاتحاد والتقاطع والدمج والنجمة والمكملة."
    },
    {
      "id": "ex-25",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "past-exam",
      "level": "hard",
      "kind": "mcq",
      "tag": "Non-CFL Preview",
      "q": "Which language requires matching THREE independent counts simultaneously and is NOT even Context-Free (Type 1 CSG, not PDA)?",
      "qAr": "أي لغة تتطلب مطابقة 3 عدّادات معاً في آن واحد ولا تستطيع حتى الـ PDA قبولها (ليست Context-Free)؟",
      "options": [
        "{aⁿbⁿ | n ≥ 0}",
        "{aⁿbⁿcⁿ | n ≥ 0}",
        "{w wᴿ | w ∈ {a, b}*}",
        "{aᵐbᵐcⁿ | m, n ≥ 1}"
      ],
      "correct": 1,
      "expEn": "A single Stack can match 2 counts (like aⁿbⁿ or aᵐbᵐcⁿ where c is free), but CANNOT match 3 equal counts aⁿbⁿcⁿ → Type 1 (Context-Sensitive)!",
      "expAr": "الـ Stack الواحد يطابق عدّادين بس، لكن 3 عدّادات متساوية مثل aⁿbⁿcⁿ تحتاج Type 1 وليست CFL!"
    },
    {
      "id": "tf-01",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: Every Deterministic Finite Automaton (DFA) is also a valid Nondeterministic Finite Automaton (NFA).",
      "qAr": "صح أم خطأ: كل آلة DFA هي في نفس الوقت آلة NFA صحيحة.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! DFA is a restricted special case of NFA where every transition set has size 1 (Lec 4 [64:36]).",
      "expAr": "صح! كل DFA هي NFA لكن العكس غير صحيح."
    },
    {
      "id": "tf-02",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: NFAs can recognize strictly more languages than DFAs.",
      "qAr": "صح أم خطأ: تستطيع الـ NFA التعرّف على لغات أكثر من الـ DFA.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Every NFA (and NFA-λ) can be converted into an equivalent DFA via Subset Construction — both recognize ONLY Regular Languages!",
      "expAr": "خطأ! الاثنان لهما نفس القوة بالضبط (اللغات المنتظمة فقط)."
    },
    {
      "id": "tf-03",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "trap",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: Deterministic PDAs (DPDA) and Nondeterministic PDAs (NPDA) have the EXACT same recognition power.",
      "qAr": "صح أم خطأ: الـ DPDA والـ NPDA لهما نفس القوة تماماً (مثل الـ DFA والـ NFA).",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Unlike DFA ≡ NFA, NPDA is STRICTLY more powerful than DPDA (e.g., even palindromes {vvᴿ} need NPDA — Lec 9 [29:37])!",
      "expAr": "خطأ كبير! بعكس الـ FA، الـ NPDA أقوى فعلياً من الـ DPDA (مثل {vvᴿ})."
    },
    {
      "id": "tf-04",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "recording",
      "level": "medium",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: Two different Regular Expressions ALWAYS represent two different languages.",
      "qAr": "صح أم خطأ: أي تعبيرين منتظمين مختلفين في الشكل يمثلان دائماً لغتين مختلفتين.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Lec 7 [32:18]: Distinct REs like (a+b)* and (a*b*)*, or a+b and b+a, define the EXACT same language!",
      "expAr": "خطأ! تعبيرات مختلفة مثل (a+b)* و (a*b*)* تعبر عن نفس اللغة تماماً."
    },
    {
      "id": "tf-05",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "recording",
      "level": "trap",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: For the empty language ∅, its Kleene closure satisfies ∅* = ∅.",
      "qAr": "صح أم خطأ: للغة الفارغة ∅، إغلاق كلين يساوي ∅* = ∅.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! ∅* = ∅⁰ ∪ ∅¹ ∪ ... = {λ} (NOT ∅!). Tested in Practice Sheet Q25 and Sheet 7 Q7!",
      "expAr": "خطأ فخ امتحان! ∅* = {λ} وليس ∅! (مختبرة في شيت التدريب س25 وشيت 7 س7)."
    },
    {
      "id": "tf-06",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "recording",
      "level": "medium",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: The regular expressions a*b* and (ab)* represent the exact same language.",
      "qAr": "صح أم خطأ: التعبيران a*b* و (ab)* يمثلان نفس اللغة بالضبط.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Lec 7 [10:29]: aabb ∈ a*b* but ∉ (ab)*; abab ∈ (ab)* but ∉ a*b*!",
      "expAr": "خطأ! aabb موجودة في الأولى ومش في التانية، و abab في التانية ومش في الأولى."
    },
    {
      "id": "tf-07",
      "unit": "Lec 6: NFA-λ→DFA & Intro RE",
      "category": "recording",
      "level": "medium",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: The regular expressions (a*b*)* and (a + b)* represent the exact same language.",
      "qAr": "صح أم خطأ: التعبيران (a*b*)* و (a + b)* يمثلان نفس اللغة بالضبط.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! Lec 6 Slide 30 & Practice Sheet Q26: Both generate Σ* over {a, b}.",
      "expAr": "صح! كلاهما يولّد كل السلاسل الممكنة على {a, b}."
    },
    {
      "id": "tf-08",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: Every Regular Language (Type 3) is also a Context-Free Language (Type 2).",
      "qAr": "صح أم خطأ: كل لغة منتظمة (Type 3) هي أيضاً لغة خالية من السياق (Type 2).",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! Chomsky Hierarchy: Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0 (Lec 8 Slide 22).",
      "expAr": "صح! اللغات المنتظمة مجموعة جزئية من اللغات الخالية من السياق."
    },
    {
      "id": "tf-09",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: Every Context-Free Language (Type 2) is also a Regular Language (Type 3).",
      "qAr": "صح أم خطأ: كل لغة خالية من السياق (Type 2) هي أيضاً لغة منتظمة (Type 3).",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Counterexample: {aⁿbⁿ | n ≥ 0} and {wwᴿ} are Context-Free but NOT Regular!",
      "expAr": "خطأ! مثال مضاد: aⁿbⁿ والـ Palindromes خالية من السياق وليست منتظمة."
    },
    {
      "id": "tf-10",
      "unit": "Lec 2: ToC, Automata & Strings",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: String concatenation is commutative (uv = vu for all strings u, v).",
      "qAr": "صح أم خطأ: عملية دمج السلاسل (Concatenation) عملية تبادلية (uv = vu).",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Lec 2 [69:17]: 'ab' ≠ 'ba', though |uv| = |vu|.",
      "expAr": "خطأ! الدمج غير تبادلي (ab ≠ ba) رغم تساوي الطول."
    },
    {
      "id": "tf-11",
      "unit": "Lec 1: Math Preliminaries",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: Every function from A to B is a relation from A to B, and every relation is a function.",
      "qAr": "صح أم خطأ: كل دالة هي علاقة، وكل علاقة هي دالة.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Every function IS a relation, but NOT every relation is a function (a relation can map one input to multiple outputs — Lec 1 [48:49]).",
      "expAr": "خطأ! كل دالة علاقة، لكن ليس كل علاقة دالة!"
    },
    {
      "id": "tf-12",
      "unit": "Lec 1: Math Preliminaries",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: For any set C, the Cartesian product C × ∅ equals ∅.",
      "qAr": "صح أم خطأ: لأي مجموعة C، حاصل الضرب الديكارتي C × ∅ يساوي ∅.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! There are no elements in ∅ to form ordered pairs with, so |C × ∅| = |C|·0 = 0 ⇒ ∅.",
      "expAr": "صح! لا يمكن تكوين أي زوج مرتب مع المجموعة الفارغة، فالناتج ∅."
    },
    {
      "id": "tf-13",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "recording",
      "level": "medium",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: A valid DFA can contain λ-transitions as long as there is only one λ-edge per state.",
      "qAr": "صح أم خطأ: يمكن للـ DFA أن يحتوي على انتقالات λ طالما لا يوجد أكثر من سهم λ واحد لكل حالة.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! DFAs NEVER allow λ-transitions — any λ-transition immediately makes the machine an NFA-λ (Lec 3 [32:30]).",
      "expAr": "خطأ! الـ DFA يمنع انتقالات λ نهائياً — وجود أي λ يحوّلها لـ NFA-λ فوراً!"
    },
    {
      "id": "tf-14",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "recording",
      "level": "trap",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: Flipping final and non-final states (F' = Q − F) on an NFA ALWAYS produces an automaton accepting the complement language L̄.",
      "qAr": "صح أم خطأ: قلب حالات القبول والرفض على الـ NFA يعطي دائماً آلة تقبل اللغة المكملة L̄.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Flipping accept/reject states works ONLY on a COMPLETE DFA, NEVER directly on an NFA (Lec 8 [67:22])!",
      "expAr": "خطأ فخ امتحان! قلب حالات القبول يعمل على DFA مكتمل فقط، وليس على NFA!"
    },
    {
      "id": "tf-15",
      "unit": "Lecs 4–5: NFA & Subset Constr.",
      "category": "recording",
      "level": "medium",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: When converting an NFA-λ to a DFA, λ must appear as a column in the resulting DFA transition table.",
      "qAr": "صح أم خطأ: عند تحويل NFA-λ إلى DFA، يجب وجود عمود λ في جدول الـ DFA الناتج.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Lec 5 [33:48]: The resulting DFA table has columns ONLY for real alphabet symbols in Σ, NEVER λ!",
      "expAr": "خطأ! جدول الـ DFA الناتج فيه حروف الأبجدية Σ فقط ولا يحتوي على λ أبداً!"
    },
    {
      "id": "tf-16",
      "unit": "Lec 8: Grammars, Chomsky & CFG",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: In a Formal Grammar G = (V, Σ, P, S), the left-hand side α of a production rule α → β can be the empty string λ.",
      "qAr": "صح أم خطأ: في القواعد الرسمية، يمكن أن يكون الطرف الأيسر لقاعدة الإنتاج α → β هو الكلمة الفارغة λ.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Lec 8 [02:22]: α ∈ (V ∪ Σ)⁺ cannot be λ (only the RHS β can be λ!).",
      "expAr": "خطأ! الطرف الأيسر α ممنوع يكون λ (الطرف الأيمن β فقط هو اللي ممكن يكون λ)."
    },
    {
      "id": "tf-17",
      "unit": "Lec 9: Pushdown Automata (PDA)",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: A Pushdown Automaton (PDA) can recognize every Regular Language in addition to Context-Free Languages.",
      "qAr": "صح أم خطأ: تستطيع الـ PDA التعرّف على كل اللغات المنتظمة بالإضافة إلى اللغات الخالية من السياق.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! Lec 9 [09:20]: Regular ⊂ CFL, so a PDA can accept any regular language simply by never using its stack!",
      "expAr": "صح! لأن اللغات المنتظمة مجموعة جزئية من CFL فالـ PDA تقدر تقبلها كلها (بتجاهل الستاك)."
    },
    {
      "id": "tf-18",
      "unit": "Lec 7: RE ↔ FA Algorithms",
      "category": "recording",
      "level": "medium",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: In FA → RE State Elimination, the order in which you eliminate intermediate states changes the language of the final Regular Expression.",
      "qAr": "صح أم خطأ: في State Elimination، تغيير ترتيب حذف الحالات الوسيطة يغيّر اللغة النهائية الناتجة.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Lec 7 [56:45]: Different elimination orders may produce differently-written REs, but they ALWAYS denote the EXACT same language L(M)!",
      "expAr": "خطأ! ممكن شكل التعبير يختلف قليلاً لكنه يمثل نفس اللغة L(M) بالضبط في كل الحالات."
    },
    {
      "id": "tf-19",
      "unit": "Lec 3: Formal Languages & DFA",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: A Finite Automaton can have multiple accepting (final) states, and its start state q0 can also be an accepting state.",
      "qAr": "صح أم خطأ: يمكن للـ FA أن يكون له عدة حالات قبول، ويمكن أن تكون حالة البداية q0 نفسها حالة قبول.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! There is strictly ONE start state, while F can have multiple states — and q0 ∈ F whenever λ ∈ L (Lec 4 [16:00])!",
      "expAr": "صح! حالة البداية واحدة فقط، أما حالات القبول فممكن متعددة، و q0 تكون قبول لو λ في اللغة."
    },
    {
      "id": "tf-20",
      "unit": "Lec 2: ToC, Automata & Strings",
      "category": "recording",
      "level": "easy",
      "kind": "tf",
      "tag": "True / False",
      "q": "True or False: The empty language ∅ and the language {λ} are identical.",
      "qAr": "صح أم خطأ: اللغة الفارغة ∅ واللغة {λ} متطابقتان تماماً.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! |∅| = 0 (contains zero strings), while |{λ}| = 1 (contains one string of length 0)!",
      "expAr": "خطأ! |∅| = 0 (مفيهاش ولا كلمة)، بينما |{λ}| = 1 (فيها كلمة واحدة طولها صفر)."
    }
  ],
  "flashcards": [
    {
      "id": "fc-01",
      "cat": "math",
      "tag": "Lec 1 · Power Set",
      "qEn": "Formula for |P(A)| (Power Set size) when |A| = n?",
      "qAr": "قانون عدد عناصر مجموعة القوى |P(A)|؟",
      "aEn": "<code>|P(A)| = 2ⁿ</code> (includes <code>∅</code> and <code>A</code>). Ex: n=5 → 32.",
      "aAr": "<code>2ⁿ</code> شاملة <code>∅</code> و <code>A</code>. مثال: n=5 يعطي 32."
    },
    {
      "id": "fc-02",
      "cat": "math",
      "tag": "Lec 1 · Relations",
      "qEn": "How many relations exist from set A (size m) to set B (size n)?",
      "qAr": "كم عدد العلاقات الممكنة من A (حجم m) إلى B (حجم n)؟",
      "aEn": "<code>2^(m × n)</code> because every subset of <code>A × B</code> is a relation! Ex: m=2, n=5 → <code>2¹⁰ = 1024</code>.",
      "aAr": "<code>2^(m×n)</code> لأن كل مجموعة جزئية من الضرب الديكارتي علاقة! مثال: 2×5 يعطي 1024."
    },
    {
      "id": "fc-03",
      "cat": "math",
      "tag": "Lec 1 · Equivalence",
      "qEn": "What 3 properties define an Equivalence Relation?",
      "qAr": "ما الشروط الثلاثة لعلاقة التكافؤ (Equivalence Relation)؟",
      "aEn": "<strong>Reflexive</strong> (x,x) + <strong>Symmetric</strong> (x,y)⇒(y,x) + <strong>Transitive</strong> (x,y),(y,z)⇒(x,z).",
      "aAr": "انعكاسية + تماثلية + متعدية معاً."
    },
    {
      "id": "fc-04",
      "cat": "math",
      "tag": "Lec 1 · Functions",
      "qEn": "Distinguish Injective, Surjective & Bijective functions.",
      "qAr": "فرّق بين Injective و Surjective و Bijective.",
      "aEn": "• <strong>Injective (1-to-1):</strong> distinct inputs → distinct outputs.<br>• <strong>Surjective (Onto):</strong> Range = Codomain.<br>• <strong>Bijective:</strong> Both (invertible!).",
      "aAr": "• Injective: كل مخرج له مدخل واحد.<br>• Surjective: المدى = المجال المقابل.<br>• Bijective: الاثنين معاً."
    },
    {
      "id": "fc-05",
      "cat": "math",
      "tag": "Lec 1 · Partition",
      "qEn": "3 conditions for S to be a valid Partition of set A?",
      "qAr": "ما الشروط الثلاثة لكي تكون S تجزئة صحيحة للمجموعة A؟",
      "aEn": "1) Every block non-empty · 2) Pairwise disjoint (<code>Bᵢ∩Bⱼ=∅</code>) · 3) Union equals <code>A</code>.",
      "aAr": "1) لا توجد مجموعة فارغة · 2) لا يوجد تقاطع · 3) اتحادهم يساوي A بالكامل."
    },
    {
      "id": "fc-06",
      "cat": "math",
      "tag": "Lec 1 · Graph Trap",
      "qEn": "How much does a self-loop add to vertex degree deg(v)?",
      "qAr": "بكم يُحسب الـ self-loop في درجة الرأس deg(v)؟",
      "aEn": "<strong>+2</strong> (both endpoints touch v — Lec 1 Audio [67:09]!).",
      "aAr": "<strong>+2</strong> (لأن طرفي الحافة على نفس الرأس — م1 [67:09]!)."
    },
    {
      "id": "fc-07",
      "cat": "math",
      "tag": "Lec 1 · Tree",
      "qEn": "Exact definition of a Tree & Walk vs Path vs Circuit?",
      "qAr": "تعريف الشجرة والفرق بين Walk و Path و Circuit؟",
      "aEn": "• <strong>Tree:</strong> Connected &amp; acyclic.<br>• <strong>Walk:</strong> repeats OK · <strong>Path:</strong> NO repeats · <strong>Circuit:</strong> closed, no repeated edges.",
      "aAr": "• الشجرة: جراف متصل بلا دورات.<br>• Walk يسمح بالتكرار · Path يمنع التكرار · Circuit مغلق."
    },
    {
      "id": "fc-08",
      "cat": "math",
      "tag": "Lec 1 · Grading",
      "qEn": "AI 311 100-Mark Split & Turing Machine Final Scope?",
      "qAr": "توزيع الـ 100 درجة وموقف Turing Machine في الفاينال؟",
      "aEn": "Final <strong>50</strong> (Hybrid) + Mid1 <strong>20</strong> + Mid2 <strong>10</strong> + Quiz <strong>5</strong> + Practical <strong>15</strong>. <strong>Turing Machines = Read-Only / EXCLUDED!</strong>",
      "aAr": "50 فاينال + 20 ميد1 + 10 ميد2 + 5 كويز + 15 عملي. <strong>Turing Machine ملغي (Read-Only)!</strong>"
    },
    {
      "id": "fc-09",
      "cat": "fa",
      "tag": "Lec 2 · ToC Pillars",
      "qEn": "What are the 3 pillars of Theory of Computation?",
      "qAr": "ما هي أركان نظرية الحساب الثلاثة؟",
      "aEn": "1) <strong>Automata</strong> (models) · 2) <strong>Computability</strong> (solvable vs unsolvable) · 3) <strong>Complexity</strong> (easy P vs hard NP).",
      "aAr": "1) الأوتوماتا (نماذج) · 2) القابلية للحساب (قابل/غير قابل للحل) · 3) التعقيد (سهل/صعب)."
    },
    {
      "id": "fc-10",
      "cat": "fa",
      "tag": "Lec 2 · Memory",
      "qEn": "Memory type of FA vs PDA vs Turing Machine?",
      "qAr": "نوع الذاكرة في FA و PDA و Turing Machine؟",
      "aEn": "<strong>FA:</strong> Finite states only · <strong>PDA:</strong> Infinite Stack (LIFO) · <strong>TM:</strong> RAM / infinite tape (Read-Only).",
      "aAr": "FA: حالات محدودة فقط · PDA: Stack · TM: RAM (ملغي)."
    },
    {
      "id": "fc-11",
      "cat": "fa",
      "tag": "Lec 2 · Closures",
      "qEn": "Exact difference between Σ* and Σ⁺ (and ∅ vs {λ})?",
      "qAr": "الفرق بين Σ* و Σ⁺ وبين ∅ و {λ}؟",
      "aEn": "<code>Σ*</code> includes <code>λ</code>; <code>Σ⁺ = Σ* − {λ}</code> excludes <code>λ</code>. Also <code>|∅|=0 ≠ |{λ}|=1</code>!",
      "aAr": "Σ* تشمل λ، أما Σ⁺ تستبعدها. واللغة الفارغة ∅ حجمها 0 أما {λ} حجمها 1."
    },
    {
      "id": "fc-12",
      "cat": "fa",
      "tag": "Lec 3 · DFA 5-Tuple",
      "qEn": "Formal 5-tuple of DFA vs NFA?",
      "qAr": "التعريف الخماسي للـ DFA مقابل الـ NFA؟",
      "aEn": "Both are <code>(Q, Σ, δ, q₀, F)</code>, differing ONLY in <code>δ</code>:<br>• DFA: <code>δ: Q × Σ → Q</code><br>• NFA: <code>δ: Q × Σ → 2^Q</code>!",
      "aAr": "نفس الخماسي (Q, Σ, δ, q₀, F) والفرق في δ فقط: الـ DFA ترجع حالة واحدة Q، والـ NFA ترجع مجموعة جزئية 2^Q!"
    },
    {
      "id": "fc-13",
      "cat": "fa",
      "tag": "Lec 3 · Complement",
      "qEn": "How to build DFA for L̄ (e.g., 'no bb') from complete DFA for L?",
      "qAr": "كيف تبني مكملة DFA (مثل «لا يحتوي على bb»)؟",
      "aEn": "Keep ALL states &amp; arrows identical; flip <code>F' = Q − F</code>! (Works ONLY on complete DFA, NEVER on NFA!)",
      "aAr": "اترك كل الأسهم كما هي واقلب حالات القبول F' = Q − F (للـ DFA الكامل فقط!)."
    },
    {
      "id": "fc-14",
      "cat": "fa",
      "tag": "Lec 4 · 4 NFA Signs",
      "qEn": "What 4 indicators prove a machine is an NFA (not DFA)?",
      "qAr": "ما العلامات الـ 4 التي تثبت إن الآلة NFA وليست DFA؟",
      "aEn": "1) &gt;1 arrow for same symbol · 2) Missing symbol arrow · 3) Any <code>λ</code>-edge · 4) Table cell with &gt;1 state or <code>∅</code>.",
      "aAr": "1) تكرار نفس الحرف · 2) حرف ناقص · 3) سهم λ · 4) خلية بها عدة حالات أو ∅."
    },
    {
      "id": "fc-15",
      "cat": "fa",
      "tag": "Lec 5 · Efficiency",
      "qEn": "Why is DFA faster than NFA (2 backtracking reasons)?",
      "qAr": "ليه الـ DFA أسرع من الـ NFA (سببا الـ Backtracking)؟",
      "aEn": "NFA must backtrack because of: (1) multiple next states on one symbol, and (2) multiple <code>λ</code>-transitions.",
      "aAr": "الـ NFA يعمل Backtracking بسبب تعدد الحالات التالية وانتقالات λ."
    },
    {
      "id": "fc-16",
      "cat": "fa",
      "tag": "Lec 5 · Subset Formula",
      "qEn": "Subset Construction formula & max state bound?",
      "qAr": "قانون Subset Construction والحد الأقصى لعدد الحالات؟",
      "aEn": "<code>T_D({s₁..sₙ}, a) = ∪ T_N(sᵢ, a)</code>; accept iff subset contains ≥1 NFA final; max states = <strong><code>2^|Q|</code></strong>.",
      "aAr": "اتحاد انتقالات عناصر المجموعة، وقبول لو فيها Final واحد على الأقل، وأقصى عدد حالات <code>2^n</code>."
    },
    {
      "id": "fc-17",
      "cat": "fa",
      "tag": "Lec 6 · λ-Closure",
      "qEn": "How does NFA-λ → DFA differ from NFA → DFA?",
      "qAr": "كيف يختلف تحويل NFA-λ → DFA عن NFA → DFA؟",
      "aEn": "Start = <code>λ({s})</code>, and <code>T_D(S, a) = ∪ λ(T_N(sᵢ, a))</code>! Always include each state in its own closure; NEVER put <code>λ</code> column in DFA!",
      "aAr": "البداية λ({s})، وبعد كل حركة على حرف a ناخد λ-closure للناتج — وممنوع عمود λ في الـ DFA!"
    },
    {
      "id": "fc-18",
      "cat": "fa",
      "tag": "Practice Q21 / Sh2 Q15",
      "qEn": "Min DFA states for binary numbers divisible by k (e.g. 7 or 99,999)?",
      "qAr": "أقل عدد حالات لـ DFA للأعداد الثنائية القابلة للقسمة على k؟",
      "aEn": "<strong><code>k</code> states</strong> (remainders <code>0 .. k−1</code>, with <code>δ(r,x) = (2r+x) mod k</code>, accept <code>r=0</code>)!",
      "aAr": "<strong>k حالة</strong> تمثل البواقي من 0 إلى k−1 بقانون <code>(2r+x) mod k</code>!"
    },
    {
      "id": "fc-19",
      "cat": "fa",
      "tag": "Practice Q22 & Q24",
      "qEn": "Min DFA states for 'k-th symbol from the end is 1' over {0,1}?",
      "qAr": "أقل عدد حالات لـ DFA لـ «الرمز رقم k من النهاية هو 1» على {0,1}؟",
      "aEn": "<strong><code>2ᵏ</code> states</strong>! (k=2 → 4 states; k=3 → 8 states! Contrast NFA: only <code>k+1</code> states!).",
      "aAr": "<strong><code>2ᵏ</code> حالة في الـ DFA</strong> (للثاني=4، للثالث=8)، مقابل <code>k+1</code> حالة فقط في الـ NFA!"
    },
    {
      "id": "fc-20",
      "cat": "fa",
      "tag": "Sheet 4 Q7",
      "qEn": "Min DFA states for 'even a's AND even b's'?",
      "qAr": "أقل عدد حالات لـ DFA لـ «عدد زوجي من a وعدد زوجي من b»؟",
      "aEn": "<strong>4 states</strong> (2×2 parity grid: <code>EE*</code> start/final, <code>OE</code>, <code>EO</code>, <code>OO</code>).",
      "aAr": "<strong>4 حالات</strong> (شبكة زوجي/فردي: EE*, OE, EO, OO)."
    },
    {
      "id": "fc-21",
      "cat": "re",
      "tag": "Lec 6 · Precedence",
      "qEn": "Operator precedence in Regular Expressions (Highest → Lowest)?",
      "qAr": "ترتيب أولوية عمليات التعبيرات المنتظمة؟",
      "aEn": "1) <strong>Kleene Star <code>*</code></strong> → 2) <strong>Concatenation <code>·</code></strong> → 3) <strong>Union <code>+</code> / <code>|</code></strong>.",
      "aAr": "1) النجمة <code>*</code> ← 2) الدمج <code>·</code> ← 3) الاتحاد <code>+</code> أو <code>|</code>."
    },
    {
      "id": "fc-22",
      "cat": "re",
      "tag": "Lec 7 · ∅* Trap!",
      "qEn": "Evaluate ∅*, R·∅, R+∅, and R·λ!",
      "qAr": "احسب قيمة ∅* و R·∅ و R+∅ و R·λ!",
      "aEn": "• <strong><code>∅* = {λ}</code></strong> (NOT ∅!)<br>• <code>R · ∅ = ∅</code><br>• <code>R + ∅ = R</code><br>• <code>R · λ = R</code>.",
      "aAr": "<strong><code>∅* = {λ}</code></strong> (فخ امتحان!) · <code>R·∅ = ∅</code> · <code>R+∅ = R</code> · <code>R·λ = R</code>."
    },
    {
      "id": "fc-23",
      "cat": "re",
      "tag": "Lec 6–7 · Identities",
      "qEn": "Compare (a*b*)* vs (a+b)* AND a*b* vs (ab)*!",
      "qAr": "قارن بين (a*b*)* مع (a+b)* وبين a*b* مع (ab)*!",
      "aEn": "• <strong><code>(a*b*)* = (a + b)*</code></strong> (EQUAL!)<br>• <strong><code>a*b* ≠ (ab)*</code></strong> (<code>aabb</code> vs <code>abab</code>!).",
      "aAr": "<strong>(a*b*)* = (a+b)*</strong> متساويان، أما <strong>a*b* ≠ (ab)*</strong> مختلفان تماماً!"
    },
    {
      "id": "fc-24",
      "cat": "re",
      "tag": "Lec 7 · RE → FA",
      "qEn": "Dr. Emam's 4 Top-Down RE → FA rules from S —[R]→ F?",
      "qAr": "قواعد د. إمام الـ 4 لتحويل RE → FA؟",
      "aEn": "1) <code>∅</code>: delete edge · 2) <code>r+s</code>: parallel edges · 3) <code>r·s</code>: insert state <code>m</code> · 4) <code>r*</code>: <code>i—λ→k(loop r)—λ→j</code>!",
      "aAr": "1) حذف ∅ · 2) توازي للجمع · 3) حالة وسطية m للدمج · 4) حالة k معزولة بسهمين λ ولوب r للنجمة!"
    },
    {
      "id": "fc-25",
      "cat": "re",
      "tag": "Lec 7 · State Elim.",
      "qEn": "THE single State Elimination formula to memorize (FA → RE)?",
      "qAr": "قانون State Elimination الواحد الموحد لتحويل FA → RE؟",
      "aEn": "<strong><code>new(i,j) = old(i,j) + old(i,k) · (old(k,k))* · old(k,j)</code></strong> (missing edge = <code>∅</code>!).",
      "aAr": "السهم المباشر + (دخول k) · (لوب k نجمة) · (خروج من k)."
    },
    {
      "id": "fc-26",
      "cat": "re",
      "tag": "Lec 7 · Shortcut",
      "qEn": "What are Steps 1–3 & the #1 time-saving shortcut in FA → RE?",
      "qAr": "أول 3 خطوات وأهم اختصار في FA → RE؟",
      "aEn": "Add <code>S—λ→start</code>, add 1 <code>F</code> with <code>old_finals—λ→F</code> (unmark old finals!), merge parallel edges with <code>+</code>, and <strong>DELETE DEAD STATES FIRST</strong>!",
      "aAr": "أضف S و F واحدة والغي النهايات القديمة وادمج المتوازي بـ + و<strong>احذف أي Dead State الأول</strong>!"
    },
    {
      "id": "fc-27",
      "cat": "re",
      "tag": "Sheet 5 Q1f & Q2a",
      "qEn": "RE for (1) start & end with 'a' over {a,b}, (2) exactly one 'a' over {a,b,c}?",
      "qAr": "التعبير المنتظم لـ (1) يبدأ وينتهي بـ a، و(2) حرف a واحد فقط؟",
      "aEn": "1) <code>a + a(a+b)*a</code> (includes single <code>'a'</code>!)<br>2) <code>(b+c)* a (b+c)*</code>.",
      "aAr": "1) <code>a + a(a+b)*a</code> (عشان تشمل الحرف a لوحده!) · 2) <code>(b+c)*a(b+c)*</code>."
    },
    {
      "id": "fc-28",
      "cat": "re",
      "tag": "Lec 9 · Bonus Trap",
      "qEn": "RE for finite language {a, ab, abb, abbb}?",
      "qAr": "التعبير المنتظم للغة المنتهية {a, ab, abb, abbb}؟",
      "aEn": "<strong><code>a + ab + abb + abbb</code></strong> — NEVER <code>ab*</code> (infinite!).",
      "aAr": "<strong><code>a + ab + abb + abbb</code></strong> — إوعى تكتب <code>ab*</code>!"
    },
    {
      "id": "fc-29",
      "cat": "cfg",
      "tag": "Lec 8 · 4-Tuple",
      "qEn": "Formal 4-tuple of a Grammar G & its 2 mandatory rules?",
      "qAr": "التعريف الرباعي للقاعدة G وشرطاها الأساسيان؟",
      "aEn": "<code>G = (V, Σ, P, S)</code> with <strong><code>V ∩ Σ = ∅</code></strong> and LHS <strong><code>α ≠ λ</code></strong>!",
      "aAr": "<code>G = (V, Σ, P, S)</code> بشرط <code>V ∩ Σ = ∅</code> والطرف الأيسر ممنوع يكون λ."
    },
    {
      "id": "fc-30",
      "cat": "cfg",
      "tag": "Lec 8 · Chomsky",
      "qEn": "List all 4 Chomsky Hierarchy types & their matching machines!",
      "qAr": "اذكر مستويات هرم تشومسكي الـ 4 والآلة المقابلة لكل نوع!",
      "aEn": "• <strong>Type 3 (RG):</strong> FA · <strong>Type 2 (CFG):</strong> PDA · <strong>Type 1 (CSG):</strong> LBA · <strong>Type 0 (Unrestricted):</strong> TM. (<code>T3 ⊂ T2 ⊂ T1 ⊂ T0</code>).",
      "aAr": "Type 3 (FA) ⊂ Type 2 (PDA) ⊂ Type 1 (LBA) ⊂ Type 0 (TM)."
    },
    {
      "id": "fc-31",
      "cat": "cfg",
      "tag": "Lec 8 · Type 3 RG",
      "qEn": "Exact production forms allowed in a Regular Grammar (Type 3)?",
      "qAr": "شكل قواعد الإنتاج المسموح بها في الـ Regular Grammar (Type 3)؟",
      "aEn": "<code>A → w</code> or <code>A → wB</code> (at most ONE variable on the right end!). Rules like <code>S→aSb</code> or <code>E→E+T</code> are NOT Type 3.",
      "aAr": "<code>A → w</code> أو <code>A → wB</code> (متغير واحد فقط على أقصى اليمين)."
    },
    {
      "id": "fc-32",
      "cat": "cfg",
      "tag": "Lec 8 · FA → RG",
      "qEn": "3-line recipe to convert any FA to an equivalent Regular Grammar?",
      "qAr": "وصفة تحويل أي FA إلى Regular Grammar في 3 سطور؟",
      "aEn": "1) States → variables (start=<code>S</code>) · 2) Arrow <code>qᵢ—a→qⱼ</code> → <code>qᵢ → a qⱼ</code> · 3) Every final state <code>q_f ∈ F</code> adds <code>| λ</code>!",
      "aAr": "1) كل حالة متغير · 2) كل سهم قاعدة <code>qᵢ → a qⱼ</code> · 3) كل حالة قبول تضيف <code>| λ</code>!"
    },
    {
      "id": "fc-33",
      "cat": "cfg",
      "tag": "Lec 8 · CFG aⁿbⁿ",
      "qEn": "CFG for {aⁿbⁿ | n ≥ 0} vs {aⁿbⁿ | n ≥ 1}?",
      "qAr": "قاعدة CFG للغة {aⁿbⁿ} لحالتي n ≥ 0 و n ≥ 1؟",
      "aEn": "• <code>n ≥ 0</code>: <code>S → aSb | λ</code><br>• <code>n ≥ 1</code>: <code>S → aSb | ab</code> (Practice Q19!).",
      "aAr": "لحالة <code>n ≥ 0</code> ننهي بـ <code>λ</code>، ولحالة <code>n ≥ 1</code> ننهي بـ <code>ab</code>!"
    },
    {
      "id": "fc-34",
      "cat": "cfg",
      "tag": "Lec 8 · Palindromes",
      "qEn": "CFG for even palindromes vs ALL palindromes over {a,b}?",
      "qAr": "قاعدة CFG للـ Palindromes الزوجية مقابل كل الـ Palindromes؟",
      "aEn": "• Even: <code>S → aSa | bSb | λ</code><br>• All (even+odd): <code>S → aSa | bSb | a | b | λ</code>.",
      "aAr": "الزوجية تنتهي بـ λ فقط؛ وكلها (زوجي وفردي) نضيف لها | a | b."
    },
    {
      "id": "fc-35",
      "cat": "cfg",
      "tag": "Practice Q28",
      "qEn": "What language does S → aSb | SS | ε generate?",
      "qAr": "ما اللغة التي تولدها القاعدة S → aSb | SS | ε؟",
      "aEn": "<strong>Balanced parentheses</strong> (<code>a</code>='(', <code>b</code>=')'): equal total a's &amp; b's AND every prefix has <code>#a ≥ #b</code> (rejects <code>abba</code>!).",
      "aAr": "الأقواس المتوازنة: عدد a يساوي b وفي كل بادئة <code>#a ≥ #b</code> (ترفض abba!)."
    },
    {
      "id": "fc-36",
      "cat": "cfg",
      "tag": "Lec 8 · Rejected",
      "qEn": "How do you prove a string is REJECTED by a Grammar / Parse Tree?",
      "qAr": "كيف تثبت أن كلمة مرفوضة بواسطة Grammar / Parse Tree؟",
      "aEn": "Show that every valid derivation gets <strong>stuck</strong> (no matching rule exists for the next terminal — e.g., <code>aba</code> stuck at <code>abB</code>!).",
      "aAr": "أظهر أن الاشتقاق يقف مسدوداً (Stuck) بدون قاعدة متاحة لإكمال الكلمة!"
    },
    {
      "id": "fc-37",
      "cat": "pda",
      "tag": "Lec 9 · 7-Tuple",
      "qEn": "Formal 7-tuple of a Pushdown Automaton (PDA)?",
      "qAr": "التعريف السباعي للـ Pushdown Automaton؟",
      "aEn": "<code>M = (Q, Σ, Γ, δ, q₀, Z, F)</code> — adds stack alphabet <code>Γ</code> and initial stack bottom marker <code>Z</code> (or <code>$</code>) to FA's 5-tuple!",
      "aAr": "نفس خماسي الـ FA مع إضافة أبجدية الستاك <code>Γ</code> ورمز قاع الستاك <code>Z</code> (أو <code>$</code>)."
    },
    {
      "id": "fc-38",
      "cat": "pda",
      "tag": "Lec 9 · 5 Stack Ops",
      "qEn": "What do the 5 PDA transition forms (a, b → c) mean?",
      "qAr": "معاني الـ 5 عمليات الأساسية على الـ Stack في الـ PDA؟",
      "aEn": "1) <code>a,b→c</code> Replace · 2) <code>a,ε→c</code> Push · 3) <code>a,b→ε</code> Pop · 4) <code>a,ε→ε</code> No stack op · 5) <code>ε,$→$</code> Empty-stack check!",
      "aAr": "1) استبدال · 2) Push · 3) Pop · 4) بدون تعديل للستاك · 5) فحص فراغ الستاك عند $."
    },
    {
      "id": "fc-39",
      "cat": "pda",
      "tag": "Lec 9 · 3 Conditions",
      "qEn": "What are the 3 MANDATORY conditions for a PDA to accept a string?",
      "qAr": "ما الشروط الـ 3 الإجبارية لقبول كلمة في الـ PDA؟",
      "aEn": "1) Input fully consumed · 2) Stack empty (only <code>$</code>) · 3) Machine ends in an accept state <code>∈ F</code>!",
      "aAr": "1) قراءة كل المدخل · 2) فراغ الستاك حتى $ · 3) الوقوف في حالة قبول!"
    },
    {
      "id": "fc-40",
      "cat": "pda",
      "tag": "Lec 9 · DPDA vs NPDA",
      "qEn": "Are DPDA and NPDA equal in power? Give an example!",
      "qAr": "هل الـ DPDA و الـ NPDA متساويان في القوة؟ اذكر مثالاً!",
      "aEn": "<strong>NO!</strong> <code>DPDA ⊂ NPDA</code> strictly: <code>{w c wᴿ}</code> has a DPDA (marker <code>c</code>), whereas <code>{w wᴿ}</code> requires NPDA!",
      "aAr": "<strong>لا!</strong> الـ NPDA أقوى فعلياً: <code>wcwᴿ</code> يشتغل بـ DPDA (بسبب c)، لكن <code>wwᴿ</code> يحتاج NPDA!"
    },
    {
      "id": "fc-41",
      "cat": "pda",
      "tag": "Lec 9 · q0 Loop Trap",
      "qEn": "In the aⁿbⁿ (n ≥ 0) PDA, why can't you put (a, ε → a) directly on start-accept state q0?",
      "qAr": "لماذا ممنوع وضع لوب (a, ε → a) مباشرة على q0 في PDA لغة aⁿbⁿ؟",
      "aEn": "Because <code>q0</code> is accepting ONLY for <code>λ</code>; looping on <code>q0</code> would wrongly accept <code>'a', 'aa', ...</code>! Leave <code>q0</code> via <code>ε,ε→ε</code> to <code>q1</code> first!",
      "aAr": "لأن q0 حالة قبول لـ λ فقط، واللوب عليها هيقبل a و aa غلط! لازم ننتقل لـ q1 غير القبول أولاً."
    },
    {
      "id": "fc-42",
      "cat": "pda",
      "tag": "Sheet 8 Q4 vs Q5",
      "qEn": "Compare PDA stack strategies for aⁿb²ⁿ vs a²ⁿbⁿ!",
      "qAr": "قارن بين استراتيجية الستاك في aⁿb²ⁿ و a²ⁿbⁿ!",
      "aEn": "• <strong><code>aⁿb²ⁿ</code>:</strong> Push <strong>2</strong> per <code>a</code>, Pop <strong>1</strong> per <code>b</code>.<br>• <strong><code>a²ⁿbⁿ</code> (Practice Q29):</strong> Push <strong>1</strong> per <code>a</code>, Pop <strong>2</strong> per <code>b</code>!",
      "aAr": "في <code>aⁿb²ⁿ</code> اعمل Push لاتنين لكل a و Pop لواحد لكل b؛ وفي <code>a²ⁿbⁿ</code> اعمل Push لواحد لكل a و Pop لاتنين لكل b!"
    },
    {
      "id": "fc-43",
      "cat": "pda",
      "tag": "Sheet 8 Q3 & Q6",
      "qEn": "How does a PDA handle independent parts in aᵐbᵐcⁿ and aⁿbᵐaⁿ?",
      "qAr": "كيف يتعامل الـ PDA مع الجزء المستقل في aᵐbᵐcⁿ و aⁿbᵐaⁿ؟",
      "aEn": "Read the independent letters with <strong>NO stack operation</strong>: <code>c, ε → ε</code> (in <code>aᵐbᵐcⁿ</code>) or <code>b, ε → ε</code> (in <code>aⁿbᵐaⁿ</code>)!",
      "aAr": "نقرأ الرمز المستقل بدون لمس الستاك: <code>(c, ε → ε)</code> أو <code>(b, ε → ε)</code>!"
    },
    {
      "id": "fc-44",
      "cat": "pda",
      "tag": "Lec 9 · Final Essay",
      "qEn": "What are the 5–6 sub-parts of Dr. Emam's Final Exam Essay Blueprint?",
      "qAr": "ما الأجزاء الـ 5–6 في نموذج السؤال المقالي للفاينال (م9 [77:58])؟",
      "aEn": "Given an RE (like <code>a*b*</code>): 1) Set notation (6 strings) · 2) Pattern in words · 3) NFA &amp; DFA · 4) Regular Grammar · 5) NFA trace + Leftmost derivation + Parse trees for accepted &amp; rejected strings!",
      "aAr": "1) Set Notation (6 كلمات) · 2) وصف النمط · 3) رسم NFA و DFA · 4) استخراج RG · 5) تتبع واشتقاق وشجرة تحليل لكلمة مقبولة ومرفوضة!"
    }
  ],
  "cheatsheet": [
    {
      "id": "cs-tuples",
      "short": "1. All Formal Tuples",
      "title": "1. Master Table of All Formal Tuples (DFA · NFA · Grammar · PDA)",
      "titleAr": "1. جدول كل التعريفات الرسمية (الخماسي والرباعي والسباعي)",
      "en": "Know the exact tuple size and what changes from one model to the next (Practice Q5 & Midterm 1 Q4!).",
      "ar": "احفظ عدد عناصر كل نموذج والفرق الدقيق بين دالة الانتقال δ في كل واحد (بتتكرر في الـ MCQ والمقالي!).",
      "extraHtml": "<div class=\"table-wrap\"><table class=\"study-table\">\n          <thead><tr><th>Model</th><th>Tuple</th><th>Added / Distinguishing Element</th><th>Language Class</th></tr></thead>\n          <tbody>\n            <tr><td><strong>DFA</strong></td><td>5-tuple <code>(Q, Σ, δ, q₀, F)</code></td><td><code>δ: Q × Σ → Q</code> (1 state, NO <code>λ</code>)</td><td>Regular (Type 3)</td></tr>\n            <tr><td><strong>NFA</strong></td><td>5-tuple <code>(Q, Σ, δ, q₀, F)</code></td><td><code>δ: Q × Σ → 2^Q</code> (subset / Power Set)</td><td>Regular (Type 3)</td></tr>\n            <tr><td><strong>NFA-λ</strong></td><td>5-tuple <code>(Q, Σ, δ, q₀, F)</code></td><td><code>δ: Q × (Σ ∪ {λ}) → 2^Q</code></td><td>Regular (Type 3)</td></tr>\n            <tr><td><strong>Grammar</strong></td><td>4-tuple <code>(V, Σ, P, S)</code></td><td><code>V ∩ Σ = ∅</code>, rules <code>α → β</code> (<code>α ≠ λ</code>)</td><td>Chomsky Types 0–3</td></tr>\n            <tr><td><strong>PDA</strong></td><td>7-tuple <code>(Q, Σ, Γ, δ, q₀, Z, F)</code></td><td>Adds Stack Alphabet <code>Γ</code> &amp; bottom marker <code>Z</code> (<code>$</code>)</td><td>Context-Free (Type 2)</td></tr>\n          </tbody></table></div>"
    },
    {
      "id": "cs-math",
      "short": "2. Math & Counting",
      "title": "2. Chapter 1 Counting Formulas, Relations, Functions & Graphs",
      "titleAr": "2. قوانين العد والعلاقات والدوال والجراف (شابتر 1)",
      "en": "• <code>|P(A)| = 2^|A|</code> · <code>|A × B| = |A|·|B|</code> · <code>A × B ≠ B × A</code> · <code>A × ∅ = ∅</code>.<br>• <strong>Total Relations A → B:</strong> <code>2^(|A|·|B|)</code>.<br>• <strong>Equivalence:</strong> Reflexive + Symmetric + Transitive.<br>• <strong>Bijective:</strong> Injective (1-to-1) + Surjective (Onto, Range = Codomain).<br>• <strong>Graph:</strong> Self-loop adds <strong>+2</strong> to degree! Tree = connected &amp; acyclic.",
      "ar": "• مجموعة القوى <code>2^n</code> · عدد العلاقات <code>2^(m×n)</code> · الضرب الديكارتي غير تبادلي.<br>• التكافؤ = انعكاسية + تماثلية + متعدية · التقابل (Bijective) = واحد لواحد + شاملة.<br>• في الجراف: الـ self-loop يُحسب بـ <strong>+2</strong> في الدرجة!"
    },
    {
      "id": "cs-strings",
      "short": "3. Strings & Closures",
      "title": "3. Alphabets Σ, λ, Closures & Critical Empty-Set Rules",
      "titleAr": "3. الأبجدية Σ والكلمة الفارغة λ وقوانين ∅ الحاسمة",
      "en": "• <code>Σ⁰ = {λ}</code> · <code>|Σᵏ| = |Σ|ᵏ</code> · <code>Σ* = Σ⁰ ∪ Σ¹ ∪ ...</code> (includes <code>λ</code>) · <code>Σ⁺ = Σ* − {λ}</code> (excludes <code>λ</code>).<br>• Concatenation is <strong>NOT commutative</strong> (<code>uv ≠ vu</code>), <code>uλ = λu = u</code>, <code>|uv| = |u| + |v|</code>.<br>• <strong>🔥 CRITICAL:</strong> <code>∅ ≠ {λ}</code> · <strong><code>∅* = {λ}</code></strong> · <code>R · ∅ = ∅</code> · <code>R + ∅ = R</code> · <code>R · λ = R</code>!",
      "ar": "• <code>Σ*</code> تشمل <code>λ</code> و <code>Σ⁺</code> تستبعدها · الدمج غير تبادلي.<br>• <strong>🔥 قانون فخ امتحان:</strong> <strong><code>∅* = {λ}</code></strong> (مش ∅!)، أما <code>R·∅ = ∅</code> و <code>R+∅ = R</code>!"
    },
    {
      "id": "cs-dfa",
      "short": "4. DFA & State Bounds",
      "title": "4. DFA Rules, Complement Trick & Minimum-State Formulas",
      "titleAr": "4. قواعد تصميم الـ DFA وحيلة المكملة وقوانين أقل عدد حالات",
      "en": "• Every DFA state has <strong>EXACTLY <code>|Σ|</code> outgoing edges</strong> (including the shared dead/trap state!).<br>• <strong>Complement Trick:</strong> On a COMPLETE DFA only, flip <code>F' = Q − F</code>!<br>• <strong>Minimum DFA States Formulas (Practice Sheet!):</strong><br>&nbsp;&nbsp;- Contains substring of length <code>k</code> (e.g. <code>aba</code>): <strong><code>k + 1</code> states</strong> (4 for <code>aba</code>).<br>&nbsp;&nbsp;- At least <code>k</code> occurrences of a symbol: <strong><code>k + 1</code> states</strong> (3 for ≥2 <code>a</code>'s).<br>&nbsp;&nbsp;- Binary divisible by <code>k</code> (e.g. 7 or 99,999): <strong><code>k</code> states</strong> (remainders <code>0..k−1</code>).<br>&nbsp;&nbsp;- <code>k</code>-th symbol from end is <code>0/1</code> over <code>{0,1}</code>: <strong><code>2ᵏ</code> states</strong> (4 for 2nd, 8 for 3rd; NFA = <code>k+1</code>!).<br>&nbsp;&nbsp;- Even <code>a</code>'s AND even <code>b</code>'s: <strong><code>4</code> states</strong>.",
      "ar": "• كل حالة في الـ DFA يخرج منها <code>|Σ|</code> أسهم بالضبط · قلب القبول للمكملة يشتغل على DFA مكتمل فقط.<br>• <strong>قوانين أقل عدد حالات (شيت التدريب!):</strong> يحتوي نمط طوله k ← <code>k+1</code> · على الأقل k مرات ← <code>k+1</code> · القسمة على k ← <code>k</code> · الرمز k من النهاية ← <code>2ᵏ</code> في الـ DFA (و <code>k+1</code> في الـ NFA)!"
    },
    {
      "id": "cs-subset",
      "short": "5. Subset Construction",
      "title": "5. Subset Construction (NFA & NFA-λ → DFA) — Table Method!",
      "titleAr": "5. خوارزمية Subset Construction (طريقة الجدول المفضلة للدكتور)",
      "en": "• <strong>NFA → DFA:</strong> Start <code>{s}</code>; <code>T_D({s₁..sₙ}, a) = ∪ T_N(sᵢ, a)</code>.<br>• <strong>NFA-λ → DFA:</strong> Start <code>λ({s})</code>; <code>T_D({s₁..sₙ}, a) = ∪ λ(T_N(sᵢ, a))</code>.<br>• <strong>Accepting:</strong> Any subset containing ≥1 NFA final state.<br>• <strong>Sanity Checks:</strong> Wrap states in <code>{ }</code>, include <code>∅</code> trap row looping to <code>∅</code>, NO <code>λ</code> column in DFA, total rows <strong><code>≤ 2^|Q|</code></strong>!",
      "ar": "• ابدأ بالجدول أولاً (م5 [32:45])، اكتب الحالات داخل <code>{ }</code>، ضع صف المصيدة <code>∅</code>، ممنوع عمود <code>λ</code>، واتأكد إن عدد الصفوف <code>≤ 2^n</code>!"
    },
    {
      "id": "cs-re",
      "short": "6. RE ↔ FA Algorithms",
      "title": "6. Regular Expressions, Precedence & RE ↔ FA Conversion",
      "titleAr": "6. التعبيرات المنتظمة وخوارزميات RE→FA و State Elimination",
      "en": "• <strong>Precedence:</strong> <code>*</code> &gt; <code>·</code> &gt; <code>+ / |</code>. Identities: <code>(a*b*)* = (a+b)*</code>, <strong><code>a*b* ≠ (ab)*</code></strong>!<br>• <strong>Top-Down RE → FA (4 rules from <code>S—[R]→F</code>):</strong> (1) <code>∅</code> delete; (2) <code>r+s</code> parallel; (3) <code>r·s</code> insert state <code>m</code>; (4) <code>r*</code> insert <code>k</code> with <code>i—λ→k(loop r)—λ→j</code>.<br>• <strong>FA → RE State Elimination:</strong> Add <code>S—λ→start</code> &amp; single <code>F</code> (unmark old finals!), merge parallel edges with <code>+</code>, <strong>delete dead states first</strong>, then apply:<br><strong><code>new(i, j) = old(i, j) + old(i, k) · (old(k, k))* · old(k, j)</code></strong>!",
      "ar": "• الأولوية: النجمة ← الدمج ← الجمع. وركز: <code>(a*b*)*=(a+b)*</code> لكن <code>a*b*≠(ab)*</code>.<br>• في FA→RE احفظ القانون الواحد بس <code>new(i,j)=old(i,j)+old(i,k)·old(k,k)*·old(k,j)</code> واحذف أي Dead State الأول!"
    },
    {
      "id": "cs-chomsky",
      "short": "7. Chomsky & FA⇔RG",
      "title": "7. Chomsky Hierarchy (Types 0–3) & FA ⇔ Regular Grammar",
      "titleAr": "7. هرم تشومسكي والتحويل FA ⇔ Regular Grammar",
      "en": "• <strong>Type 3 (RG):</strong> <code>A → w | wB</code> ↔ FA (DFA/NFA/RE) — Lexical analysis.<br>• <strong>Type 2 (CFG):</strong> <code>A → β</code> (single variable on LHS!) ↔ NPDA — Syntax parsing.<br>• <strong>Type 1 (CSG):</strong> <code>|α| ≤ |β|</code> ↔ LBA (out of deep scope).<br>• <strong>Type 0 (Unrestricted):</strong> <code>α → β</code> ↔ TM (Excluded/Read-Only!).<br>• <strong>FA → RG Recipe:</strong> State→Variable, <code>qᵢ—a→qⱼ</code> ⇒ <code>qᵢ→a qⱼ</code>, every final <code>q_f</code> adds <code>| λ</code>!",
      "ar": "• <code>Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0</code> (الامتحان على Type 2 و 3 فقط!).<br>• تحويل FA → RG: كل حالة متغير، كل سهم <code>qᵢ—a→qⱼ</code> يبقى قاعدة <code>qᵢ → a qⱼ</code>، وكل حالة قبول تضيف <code>| λ</code>."
    },
    {
      "id": "cs-pda",
      "short": "8. NPDA & Stack Ops",
      "title": "8. Pushdown Automata: 5 Stack Ops, 3 Accept Conditions & Sheet 8 Recipes",
      "titleAr": "8. الـ PDA: الـ 5 عمليات الأساسية وشروط القبول الـ 3 وملخص شيت 8",
      "en": "• <strong>5 Core Operations (<code>input, pop → push</code>):</strong> Replace <code>a,b→c</code> · Push <code>a,ε→c</code> · Pop <code>a,b→ε</code> · No-op <code>a,ε→ε</code> · Empty-check <code>ε,$→$</code>.<br>• <strong>3 Mandatory Accept Conditions:</strong> (1) Input fully consumed + (2) Stack at <code>$</code> + (3) End in accept state.<br>• <strong>DPDA ⊂ NPDA:</strong> <code>wcwᴿ</code> = DPDA; <code>vvᴿ</code> = NPDA!<br>• <strong>Sheet 8 Quick Cheat:</strong> <code>aⁿb²ⁿ</code> (push 2, pop 1) · <code>a²ⁿbⁿ</code> (push 1, pop 2) · <code>aᵐbᵐcⁿ</code> (ignore <code>c</code>) · <code>aⁿbᵐaⁿ</code> (ignore <code>b</code>).",
      "ar": "• العمليات الخمس: استبدال · Push · Pop · تجاهل الستاك · فحص $.<br>• شروط القبول الـ 3: استهلاك المدخل + فراغ الستاك عند $ + الوقوف في حالة قبول.<br>• <code>aⁿb²ⁿ</code> (Push اتنين/Pop واحد) عكس <code>a²ⁿbⁿ</code> (Push واحد/Pop اتنين)!"
    },
    {
      "id": "cs-errata",
      "short": "9. Course Errata & Audio Alerts",
      "title": "9. Verified Slide/Sheet Errata & Audio Exam Rules (Don't Lose Easy Marks!)",
      "titleAr": "9. تصحيحات أخطاء السلايدات والشيتات وتنبيهات الريكوردات",
      "en": "• <strong>Turing Machines = EXCLUDED (Read-Only)</strong> per Lec 9 Audio [83:35].<br>• <strong>Lec 6 Slide 13:</strong> Table entry <code>{q21}</code> is a typo for <code>{q2}</code>.<br>• <strong>Lec 7 Slide 12:</strong> <code>L((a+b)*)</code> printed missing <code>λ</code> (corrected on audio).<br>• <strong>Lec 7 Audio [71:54]:</strong> Mathematically <code>∅* = {λ}</code> (NOT <code>∅</code>!).<br>• <strong>Lec 6 Ass #7 Q3:</strong> For <code>{ab, bb}*</code>, BOTH <code>bbb</code> and <code>bbba</code> are NOT in <code>L*</code>.<br>• <strong>Sheet 4 Q8:</strong> <code>ε</code> in symbol column <code>1</code> means <code>∅</code> (no transition).<br>• <strong>Sheet 7 Q4:</strong> <code>S→aAb, A→aAb|ε</code> generates <code>aⁿbⁿ (n≥1)</code>, NOT arbitrary equal <code>a,b</code>; Q9 means <code>L*</code> (and no Q6 exists).<br>• <strong>Sheet 8 Q7:</strong> 'dd Palindromes' = typo for <strong>Odd Palindromes</strong> (<code>wcwᴿ</code>).",
      "ar": "• <strong>Turing Machine ملغي (Read-Only)</strong> بنص ريكورد م9 [83:35].<br>• سلايد 13 م6: <code>{q21}</code> صوابها <code>{q2}</code> · سلايد 12 م7: أضف <code>λ</code> · القانون الصحيح <strong><code>∅* = {λ}</code></strong>.<br>• شيت 4 س8: <code>ε</code> في عمود 1 معناها لا انتقال · شيت 7 س4 يولّد <code>aⁿbⁿ</code> فقط وس9 يقصد <code>L*</code> · شيت 8 س7 يقصد Odd Palindromes."
    }
  ]
};
